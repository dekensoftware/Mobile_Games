/* A small QR code maker (byte mode, medium error correction, versions 1–6: up to 106 characters),
   so the TV can show a code phones scan to open the game. */
function qrMatrix(text){
  const data=[...new TextEncoder().encode(text)];
  const V=[null,[26,10,1],[44,16,1],[70,26,1],[100,18,2],[134,24,2],[172,16,4]]; // total codewords, EC per block, blocks (level M)
  const AL=[null,[],[6,18],[6,22],[6,26],[6,30],[6,34]];
  let ver=1;for(;ver<=6;ver++){const [t,e,b]=V[ver];if(data.length+2<=t-e*b)break}
  if(ver>6)throw new Error('text too long for the QR code');
  const [total,ecn,nb]=V[ver],dcap=total-ecn*nb,n=17+4*ver;
  // the bit stream: byte mode, length, the bytes, terminator, padding
  const bits=[];const put=(v,l)=>{for(let i=l-1;i>=0;i--)bits.push(v>>i&1)};
  put(4,4);put(data.length,8);data.forEach(b=>put(b,8));
  for(let i=0;i<4&&bits.length<dcap*8;i++)bits.push(0);while(bits.length%8)bits.push(0);
  const cw=[];for(let i=0;i<bits.length;i+=8)cw.push(parseInt(bits.slice(i,i+8).join(''),2));
  for(let p=0;cw.length<dcap;p++)cw.push(p%2?0x11:0xEC);
  // Reed–Solomon error correction over GF(256)
  const EXP=new Array(512),LOG=new Array(256);for(let i=0,x=1;i<255;i++){EXP[i]=x;LOG[x]=i;x<<=1;if(x&256)x^=0x11D}for(let i=255;i<512;i++)EXP[i]=EXP[i-255];
  const mul=(a,b)=>a&&b?EXP[LOG[a]+LOG[b]]:0;
  let gen=[1];for(let i=0;i<ecn;i++){const g=new Array(gen.length+1).fill(0);gen.forEach((c,j)=>{g[j]^=c;g[j+1]^=mul(c,EXP[i])});gen=g}
  const rs=d=>{const r=d.concat(new Array(ecn).fill(0));for(let i=0;i<d.length;i++){const f=r[i];if(f)for(let j=0;j<gen.length;j++)r[i+j]^=mul(gen[j],f)}return r.slice(d.length)};
  const bl=dcap/nb,blocks=[],ecs=[];for(let i=0;i<nb;i++){const d=cw.slice(i*bl,(i+1)*bl);blocks.push(d);ecs.push(rs(d))}
  const seq=[];for(let i=0;i<bl;i++)blocks.forEach(b=>seq.push(b[i]));for(let i=0;i<ecn;i++)ecs.forEach(e=>seq.push(e[i]));
  // the grid: finder, timing and alignment patterns first
  const M=[...Array(n)].map(()=>new Array(n).fill(null));
  const finder=(r,c)=>{for(let i=-1;i<=7;i++)for(let j=-1;j<=7;j++){const y=r+i,x=c+j;if(y<0||x<0||y>=n||x>=n)continue;
    M[y][x]=(i>=0&&i<=6&&(j==0||j==6))||(j>=0&&j<=6&&(i==0||i==6))||(i>=2&&i<=4&&j>=2&&j<=4)?1:0}};
  finder(0,0);finder(0,n-7);finder(n-7,0);
  for(let i=8;i<n-8;i++){M[6][i]=M[i][6]=i%2?0:1}
  const al=AL[ver];for(const r of al)for(const c of al){if(M[r][c]!==null)continue;for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)M[r+i][c+j]=Math.max(Math.abs(i),Math.abs(j))!=1?1:0}
  M[n-8][8]=1; // the dark module
  const fmt=[];for(let i=0;i<9;i++){fmt.push([8,i],[i,8])} // reserve format areas
  for(let i=0;i<8;i++){fmt.push([8,n-1-i],[n-1-i,8])}
  const res=new Set(fmt.map(([r,c])=>r*n+c));res.forEach(k=>{const r=Math.floor(k/n),c=k%n;if(M[r][c]===null)M[r][c]=0});
  const isFn=[...Array(n)].map((_,r)=>M[r].map(v=>v!==null));
  // the data, in a zig-zag from the bottom right, with mask 0 (flip where row+column is even)
  const all=[];seq.forEach(b=>{for(let i=7;i>=0;i--)all.push(b>>i&1)});let k=0,up=true;
  for(let c=n-1;c>0;c-=2){if(c==6)c--;
    for(let t=0;t<n;t++){const r=up?n-1-t:t;for(const cc of [c,c-1]){if(isFn[r][cc])continue;let v=k<all.length?all[k]:0;k++;if((r+cc)%2==0)v^=1;M[r][cc]=v}}
    up=!up}
  // format information: level M, mask 0 (placed as the QR standard lays it out)
  const fd=(0<<3)|0;let rem=fd;for(let i=0;i<10;i++)rem=(rem<<1)^((rem>>>9)*0x537);const f=((fd<<10)|rem)^0x5412,fb=i=>f>>>i&1;
  for(let i=0;i<=5;i++)M[i][8]=fb(i);M[7][8]=fb(6);M[8][8]=fb(7);M[8][7]=fb(8);for(let i=9;i<15;i++)M[8][14-i]=fb(i);
  for(let i=0;i<8;i++)M[8][n-1-i]=fb(i);for(let i=8;i<15;i++)M[n-15+i][8]=fb(i);
  M[n-8][8]=1;
  return M;
}
function qrSvg(text,px=8){const M=qrMatrix(text),n=M.length,q=4,s=n+2*q;let p='';
  M.forEach((row,r)=>row.forEach((v,c)=>{if(v)p+=`M${c+q},${r+q}h1v1h-1z`}));
  return `<svg viewBox="0 0 ${s} ${s}" width="${s*px}" height="${s*px}" role="img" aria-label="QR code" shape-rendering="crispEdges"><rect width="${s}" height="${s}" fill="#fff"/><path d="${p}" fill="#000"/></svg>`}

