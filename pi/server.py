#!/usr/bin/env python3
"""Games server for the Raspberry Pi  (version 2)

This server knows nothing about any particular game. The TV page runs every
game; this server only
  * hands out the files in this folder (index.html and anything else you add),
  * passes messages between the TV and the phones, room by room,
  * keeps small saved things for the games (stats, word matches, saved tables),
  * keeps pictures the phones send (drawings), so messages stay small.

So a new game, or a change to a game, is only a new index.html (or other files)
dropped into this folder. Nothing here needs to change or restart for that.

Run by hand:  python3 server.py        (stop with Ctrl+C)
Phones open:  http://<pi address>:8090
The TV opens: http://<pi address>:8090/tv
Uses only what comes with Python; nothing to install.

---- For the page: what this server offers ----
GET  /info                 {"ip", "port", "version": 2, "features": [...]}
WS   /ws?room=R&id=I&role=tv|phone|watch
     A message (JSON text) with "all": true goes to every connection
     (the TV announcing its table). One with "to": "X" goes only to the
     connection(s) in the same room whose id is X. Anything else goes to
     everyone else in the same room. When someone connects or drops, the
     others in the room get {"_server": "joined"|"left", "id", "role"}.
GET  /data/a/b             a saved JSON value (404 if there is none)
PUT  /data/a/b             save a JSON value (POST works too); up to 1 MB
DELETE /data/a/b           forget it
GET  /data/a/              the names saved under a/
POST /blob                 a picture (png, jpeg, gif, webp; up to 3 MB)
                           -> {"url": "/blob/<name>"}; kept for 14 days
GET  /blob/<name>          the picture
Saved things live in the "data" folder next to this file.
"""
import asyncio, base64, hashlib, json, os, re, socket, mimetypes, time
from urllib.parse import unquote, parse_qs

VERSION = 2
PORT = int(os.environ.get("GAMES_PORT", "8090"))
HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, "data")
BLOBS = os.path.join(DATA, "_blobs")
WS_GUID = b"258EAFA5-E914-47DA-95CA-C5AB0DC85B11"
MAX_MSG = 4 << 20          # one WebSocket message
MAX_DATA = 1 << 20         # one saved value
MAX_BLOB = 3 << 20         # one picture
BLOB_DAYS = 14
NAME = re.compile(r"^[A-Za-z0-9_-]{1,64}$")
clients = {}               # writer -> {"room", "id", "role"}


# ---------------------------------------------------------------- HTTP
async def handle(reader, writer):
    try:
        head = await asyncio.wait_for(reader.readuntil(b"\r\n\r\n"), 20)
    except Exception:
        writer.close()
        return
    lines = head.decode("latin1").split("\r\n")
    try:
        method, target, _ = lines[0].split(" ", 2)
    except ValueError:
        writer.close()
        return
    headers = {}
    for line in lines[1:]:
        if ":" in line:
            k, v = line.split(":", 1)
            headers[k.strip().lower()] = v.strip()
    path, _, query = target.partition("?")
    path = unquote(path)
    try:
        if path == "/ws" and headers.get("upgrade", "").lower() == "websocket":
            return await websocket(reader, writer, headers, parse_qs(query))
        if path == "/info":
            return await reply_json(writer, {"ip": my_address(), "port": PORT, "version": VERSION,
                                             "features": ["rooms", "data", "blob", "presence"]})
        if path.startswith("/data/"):
            return await data(reader, writer, method, path[6:], headers)
        if path == "/blob" and method == "POST":
            return await blob_save(reader, writer, headers)
        if path.startswith("/blob/"):
            return await send_path(writer, method, os.path.join(BLOBS, path[6:]), BLOBS, cache=True)
        await send_file(writer, method, path)
    except (ConnectionError, asyncio.IncompleteReadError):
        pass
    except Exception as e:
        print("error:", e, flush=True)
        try:
            await reply(writer, "500 Server Error", b"Server error", "text/plain")
        except Exception:
            pass


async def reply(writer, status, body, ctype, cache=False):
    head = (f"HTTP/1.1 {status}\r\nContent-Type: {ctype}\r\nContent-Length: {len(body)}\r\n"
            f"Cache-Control: {'max-age=1209600, immutable' if cache else 'no-store'}\r\n"
            "Connection: close\r\n\r\n").encode()
    try:
        writer.write(head + body)
        await writer.drain()
    finally:
        writer.close()


async def reply_json(writer, obj, status="200 OK"):
    await reply(writer, status, json.dumps(obj).encode(), "application/json")


async def read_body(reader, headers, limit):
    n = int(headers.get("content-length", "0") or 0)
    if n <= 0 or n > limit:
        return None
    return await reader.readexactly(n)


async def send_file(writer, method, path):
    # /, /tv and anything ending in /tv all get the game page; the page itself decides how to look
    if path in ("/", "/index.html") or path.rstrip("/").endswith("/tv"):
        name = "index.html"
    else:
        name = path.lstrip("/")
    if name.split("/")[0] == "data":          # saved things only through /data/
        return await reply(writer, "404 Not Found", b"Not found", "text/plain")
    await send_path(writer, method, os.path.join(HERE, name), HERE)


async def send_path(writer, method, full, inside, cache=False):
    full = os.path.realpath(full)
    if not full.startswith(os.path.realpath(inside) + os.sep) or not os.path.isfile(full):
        return await reply(writer, "404 Not Found", b"Not found", "text/plain")
    with open(full, "rb") as f:
        body = f.read()
    ctype = mimetypes.guess_type(full)[0] or "application/octet-stream"
    if ctype.startswith("text/") or ctype.endswith("javascript") or ctype.endswith("json"):
        ctype += "; charset=utf-8"
    await reply(writer, "200 OK", b"" if method == "HEAD" else body, ctype, cache)


# ---------------------------------------------------------------- saved things
async def data(reader, writer, method, rest, headers):
    parts = [p for p in rest.split("/") if p]
    if not parts or len(parts) > 4 or not all(NAME.match(p) for p in parts) or parts[0].startswith("_"):
        return await reply_json(writer, {"error": "bad name"}, "400 Bad Request")
    folder = os.path.join(DATA, *parts)
    if rest.endswith("/"):                     # list what is saved under a folder
        names = []
        if os.path.isdir(folder):
            names = sorted(n[:-5] for n in os.listdir(folder) if n.endswith(".json"))
        return await reply_json(writer, names)
    file = folder + ".json"
    if method == "GET" or method == "HEAD":
        if not os.path.isfile(file):
            return await reply_json(writer, None, "404 Not Found")
        with open(file, "rb") as f:
            return await reply(writer, "200 OK", f.read(), "application/json")
    if method in ("PUT", "POST"):
        body = await read_body(reader, headers, MAX_DATA)
        if body is None:
            return await reply_json(writer, {"error": "empty or too big"}, "413 Too Large")
        try:
            json.loads(body.decode("utf-8"))
        except Exception:
            return await reply_json(writer, {"error": "not JSON"}, "400 Bad Request")
        os.makedirs(os.path.dirname(file), exist_ok=True)
        with open(file + ".tmp", "wb") as f:
            f.write(body)
        os.replace(file + ".tmp", file)
        return await reply_json(writer, {"ok": True})
    if method == "DELETE":
        if os.path.isfile(file):
            os.remove(file)
        return await reply_json(writer, {"ok": True})
    await reply_json(writer, {"error": "method"}, "405 Method Not Allowed")


async def blob_save(reader, writer, headers):
    body = await read_body(reader, headers, MAX_BLOB)
    if body is None:
        return await reply_json(writer, {"error": "empty or too big"}, "413 Too Large")
    kind = ("png" if body[:8] == b"\x89PNG\r\n\x1a\n" else "jpg" if body[:3] == b"\xff\xd8\xff" else
            "gif" if body[:4] == b"GIF8" else "webp" if body[:4] == b"RIFF" and body[8:12] == b"WEBP" else None)
    if not kind:
        return await reply_json(writer, {"error": "not a picture"}, "415 Unsupported")
    os.makedirs(BLOBS, exist_ok=True)
    name = hashlib.sha1(body).hexdigest() + "." + kind
    full = os.path.join(BLOBS, name)
    if not os.path.exists(full):
        with open(full + ".tmp", "wb") as f:
            f.write(body)
        os.replace(full + ".tmp", full)
    await reply_json(writer, {"url": "/blob/" + name})


async def tidy():
    """Old pictures are cleared out now and then so the drive doesn't fill up."""
    while True:
        try:
            cutoff = time.time() - BLOB_DAYS * 86400
            if os.path.isdir(BLOBS):
                for n in os.listdir(BLOBS):
                    f = os.path.join(BLOBS, n)
                    if os.path.getmtime(f) < cutoff:
                        os.remove(f)
        except Exception as e:
            print("tidy:", e, flush=True)
        await asyncio.sleep(6 * 3600)


# ---------------------------------------------------------------- WebSocket relay
def frame(op, data=b""):
    n = len(data)
    if n < 126:
        hdr = bytes([0x80 | op, n])
    elif n < 65536:
        hdr = bytes([0x80 | op, 126]) + n.to_bytes(2, "big")
    else:
        hdr = bytes([0x80 | op, 127]) + n.to_bytes(8, "big")
    return hdr + data


async def read_frame(reader):
    b1, b2 = await reader.readexactly(2)
    fin, op, n = b1 & 0x80, b1 & 0x0F, b2 & 0x7F
    if n == 126:
        n = int.from_bytes(await reader.readexactly(2), "big")
    elif n == 127:
        n = int.from_bytes(await reader.readexactly(8), "big")
    if n > MAX_MSG:
        raise ValueError("message too big")
    mask = await reader.readexactly(4) if b2 & 0x80 else b"\0\0\0\0"
    data = bytearray(await reader.readexactly(n))
    if b2 & 0x80 and n:                      # unmask all at once (much faster than byte by byte on a Pi)
        key = (mask * (n // 4 + 1))[:n]
        data = (int.from_bytes(data, "big") ^ int.from_bytes(key, "big")).to_bytes(n, "big")
    return fin, op, bytes(data)


def deliver(writer, raw):
    try:
        if writer.transport.get_write_buffer_size() > 8 << 20:   # a phone that stopped reading
            writer.close()
            return
        writer.write(raw)
    except Exception:
        clients.pop(writer, None)


def route(sender, text):
    me = clients.get(sender, {})
    raw = frame(1, text)
    try:
        msg = json.loads(text.decode("utf-8"))
    except Exception:
        msg = None
    if isinstance(msg, dict) and msg.get("all"):
        targets = [w for w in clients if w is not sender]
    elif isinstance(msg, dict) and msg.get("to"):
        targets = [w for w, c in clients.items() if c["room"] == me.get("room") and c["id"] == msg["to"] and w is not sender]
    else:
        targets = [w for w, c in clients.items() if c["room"] == me.get("room") and w is not sender]
    for w in targets:
        deliver(w, raw)


def presence(writer, what):
    c = clients.get(writer)
    if not c or not c["room"]:
        return
    raw = frame(1, json.dumps({"_server": what, "id": c["id"], "role": c["role"], "room": c["room"]}).encode())
    for w, o in list(clients.items()):
        if w is not writer and o["room"] == c["room"]:
            deliver(w, raw)


async def websocket(reader, writer, headers, q):
    key = headers.get("sec-websocket-key", "").encode()
    accept = base64.b64encode(hashlib.sha1(key + WS_GUID).digest()).decode()
    writer.write(("HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\n"
                  f"Sec-WebSocket-Accept: {accept}\r\n\r\n").encode())
    await writer.drain()
    one = lambda k: (q.get(k) or [""])[0][:40]
    clients[writer] = {"room": one("room"), "id": one("id"), "role": one("role") or "phone"}
    who = writer.get_extra_info("peername")
    c = clients[writer]
    print(f"connected {who[0] if who else '?'}  {c['role']} {c['room'] or '-'}  ({len(clients)} open)", flush=True)
    presence(writer, "joined")
    parts = []
    try:
        while True:
            fin, op, data = await read_frame(reader)
            if op == 8:                       # close
                break
            if op == 9:                       # ping
                writer.write(frame(10, data))
                continue
            if op in (1, 0):                  # text, or the rest of a long one
                parts.append(data)
                if fin:
                    route(writer, b"".join(parts))
                    parts = []
    except (asyncio.IncompleteReadError, ConnectionError, ValueError):
        pass
    finally:
        presence(writer, "left")
        clients.pop(writer, None)
        print(f"left      {who[0] if who else '?'}  {c['role']} {c['room'] or '-'}  ({len(clients)} open)", flush=True)
        try:
            writer.write(frame(8))
            writer.close()
        except Exception:
            pass


def my_address():
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("10.255.255.255", 1))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception:
        return "127.0.0.1"


async def main():
    server = await asyncio.start_server(handle, "0.0.0.0", PORT)
    asyncio.create_task(tidy())
    ip, name = my_address(), socket.gethostname()
    print(f"Games server {VERSION} running from {HERE}", flush=True)
    print(f"  Phones: http://{ip}:{PORT}   (or http://{name}.local:{PORT})", flush=True)
    print(f"  TV:     http://{ip}:{PORT}/tv", flush=True)
    async with server:
        await server.serve_forever()


if __name__ == "__main__":
    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        pass
