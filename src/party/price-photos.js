/* ---------- Price Check: the photos. They come from Wikimedia Commons, where people share pictures that anybody may use, and sit in src/img/price, named after the thing. Things without one show their little picture instead.
   Each one has to be credited, so a new photo needs a line here: file | its title on Commons | who took it | license. They're shown under Help. Some are cropped, and all are made smaller. A photo of the closest model stands in where there wasn't one of the exact thing ---------- */
const PRC_PICS=@@PRCPICS@@;
const PRC_CREDIT=`3-in-1-juicer|Juicer 1 2022-03-25.jpeg|FASTILY|CC BY-SA 4.0
4k-dash-cam|Dual Dashboard Camera.jpg|Project Kei|CC BY-SA 4.0
75-inch-tcl-4k-tv|TCL TVs (2023-06-22).jpg|PaulGorduiz106|CC BY-SA 4.0
amazon-echo-dot-max-speaker|Amazon Echo Dot Max.jpg|TaurusEmerald|CC BY-SA 4.0
amazon-echo-studio-speaker|Amazon Echo Studio.jpg|TaurusEmerald|CC BY-SA 4.0
amazon-fire-tv-cube|Amazon Fire Cube with Alexa Voice Remote.jpg|TaurusEmerald|CC BY-SA 4.0
amazon-fire-tv-stick-hd|FireTV Stick 3rd Gen.jpg|JulianVilla26|CC BY-SA 4.0
apple-airpods-5|Fifth-generation AirPods in their charging case.jpg|Cheeseburgahhh|CC BY-SA 4.0
apple-airpods-max-headphones|Apple AirPods Max 5.jpg|SimonWaldherr|CC BY-SA 4.0
apple-airpods-pro-3|AirPods Pro 3 with case.jpg|Auggie G|CC BY 3.0
apple-airtag-one|Airtag - 1.jpg|KKPCW|CC BY-SA 4.0
apple-ipad-air-13-inch|IPad Air 5th Generation 2024.jpg|Captainmorlypogi1959|CC BY-SA 4.0
apple-macbook-air-laptop-13-inch|Macbook Air.png|嘉傑|CC BY-SA 4.0
apple-macbook-neo-laptop|MacBook Neo (256GB Citrus; 2026; Low angle; no background).png|RickyCourtney|CC BY-SA 4.0
apple-watch-series-12|Apple Watch Series 10.jpeg|KK IN HK|CC BY-SA 4.0
apple-wired-earpods|Apple EarPods (4930).jpg|Gregory Varnum|CC BY-SA 4.0
asics-gel-nimbus-running-shoes|Asics Gel-Cumulus 22.jpg|Petar Milošević|CC BY-SA 4.0
bacon-12-ounces|Raw bacon.jpg|ryan.dowd|CC BY-SA 2.0
bananagrams|Bananagrams-game.jpg|Evan-Amos|Public domain
beats-360-wireless-headphones|Beats Solo-2784.jpg|Raimond Spekking|CC BY-SA 4.0
big-and-tall-office-chair|Leather executive chair.jpg|Francis Flinch|CC0
big-mouth-billy-bass-singing-fish|Head of Fish.jpg|Toby Dylan from Cambridge, UK|CC BY-SA 2.0
bmw-x5|2024 BMW X5.jpg|Fields BMW Lakelands|CC BY 3.0
bose-quietcomfort-headphones|BOSE QC15 b.jpg|Johnmlow|CC BY-SA 4.0
bose-soundlink-flex-speaker|Bose SoundLink Flex Speaker.jpg|TaurusEmerald|CC BY-SA 4.0
butter-4-sticks|2019-11-28 14 27 10 A stick of butter laid out for Thanksgiving Dinner in the Parkway Village section of Ewing Township, Mercer County, New Jersey.jpg|Famartin|CC BY-SA 4.0
chevy-colorado-pickup|2026 Chevrolet Colorado WT, front left, 09-27-2025.jpg|MercurySable99|CC BY-SA 4.0
chevy-corvette|2023 Chevrolet Corvette Stingray coupe, front left, 06-06-2026.jpg|MercurySable99|CC BY-SA 4.0
chevy-silverado-pickup|2022 Chevrolet Silverado 1500 LT in Summit White, Front Left, 06-26-2022.jpg|Elise240SX|CC BY-SA 4.0
chicken-breast-1-pound|Pechugas de pollo.jpg|Juan Emilio Prades Bel|CC BY 4.0
countertop-ice-maker|AI-120S Portable-Ice-Maker.jpg|Air and Water, Inc|CC BY-SA 3.0
crock-pot-7-quarts|6 quart Crock Pot slow cooker.jpg|Your Best Digs|CC BY 2.0
cuisinart-cast-iron-dutch-oven|Lecreuset lamama-enzomari.JPG|FiveRings|CC BY-SA 3.0
de-longhi-espresso-machine-with-a-frother|De'Longhi espresso machines.png|Angela CoffeeRank|CC BY 2.0
dewalt-electric-sander|DeWalt DW421 unloaded.jpg|National Institute for Occupational Safety and Health|Public domain
dewalt-jobsite-table-saw|Dewalt trademard table-saw.png|Nanorb|CC0
dewalt-miter-saw|Dewalt Kappsäge mit Gestell.jpg|Leo Miregalitheo|CC BY-SA 4.0
dodge-durango-with-a-hemi|26 Dodge Durango GT Hemi.jpg|HJUdall|CC0
dyson-v10-cordless-vacuum|Dyson Cyclone V10 Absolute cordless stick vacuum.jpg|MattClayt|CC BY-SA 4.0
dyson-v9-cordless-vacuum|Dyson V8 handstick vacuum.jpg|Your Best Digs|CC BY 2.0
eggs-a-dozen|Packaging of eggs.JPG|JHistory|CC BY-SA 4.0
fujifilm-instax-mini-12-camera|Fujifilm Instax Mini 12 - Instant Film Camera (52950271338).jpg|Tony Webster|CC BY 2.0
gaming-chair-with-a-footrest|Gaming chair.jpg|Ndurliat|CC BY-SA 4.0
gmc-canyon-pickup|23 GMC Canyon Elevation.jpg|HJUdall|CC0
google-pixel-phone|Arrière du Google Pixel 10 Pro pierre de lune de 256 Go.jpg|Fabe56|CC BY-SA 4.0
ground-beef-1-pound|2018-04-22 Minced beef meat.jpg|Maksym Kozlenko|CC BY-SA 4.0
ground-coffee-12-ounces|Coffeebag(black)-250g.jpg|The Coffee|CC BY-SA 4.0
henckels-paring-knives-set-of-2|JA Henckels Twin Cuisine line peeling knife.JPG|WLU|Public domain
hoka-running-shoes|Hoka Bondi 8 - chalk violet.jpg|Ssu|CC BY-SA 4.0
honda-civic-hatchback|2022 Honda Civic Hatchback EX-L in Platinum White Pearl, front right (2).jpg|Mr.choppers|CC BY-SA 3.0
honda-civic-sedan|2022 Honda Civic LX Sedan, front right, 11-02-2022.jpg|MercurySable99|CC BY-SA 4.0
honda-civic-type-r|2024 Honda Civic Type R FL5 in Championship White, front left, 06-30-2024.jpg|Ethan Llamas|CC BY-SA 4.0
honda-passport|2026 Honda Passport RTL, front right, 06-07-2025.jpg|MercurySable99|CC BY-SA 4.0
honda-prelude|KLIMS 2024 Honda Prelude Concept 1.jpg|Liauzh|CC BY-SA 4.0
hp-stream-laptop-14-inch|HP Stream Laptop PC Model14-ax010nd, Hillegersberg, Rotterdam (2021) 01.jpg|Donald Trung Quoc Don|CC BY-SA 4.0
inflatable-t-rex-costume-for-adults|Figuro de dinosaŭro dur kajo de rivero Turo (Tjumeno).jpg|RG72|CC BY-SA 4.0
jeep-grand-wagoneer|2026 Jeep Grand Wagoneer 85th Anniversary Edition in High Gloss Black, front left, 2026-06-06.jpg|Elise240SX|CC BY-SA 4.0
jeep-wrangler|2025 Jeep Wrangler 2-Door Sport in Joose, front right, 2025-08-24.jpg|Elise240SX|CC BY-SA 4.0
keurig-k-express-coffee-maker|Keurig Coffee Machine.jpg|MarkBuckawicki|CC0
kia-telluride|2027 Kia Telluride S, front right, 06-21-2026.jpg|MercurySable99|CC BY-SA 4.0
kindle-paperwhite-signature-bundle|2023 Amazon Kindle Paperwhite (1).jpg|Jacek Halicki|CC BY-SA 4.0
kitchen-funnels-set-of-4|Kitchen Funnel.jpg|Donovan Govan|CC BY-SA 3.0
kitchen-scissors-pack-of-3|OXO Kitchen Scissors.jpg|TaurusEmerald|CC BY-SA 4.0
kitchenaid-artisan-stand-mixer|Green Apple KitchenAid.jpg|Amy|CC BY-SA 2.0
left-center-right-dice-game|Left Center Right.jpg|TaurusEmerald|CC BY-SA 4.0
magic-8-ball|Magic eight ball.png|MZMcBride at English Wikipedia|Public domain
megaphone|Etllrde.jpg|Audreyannguerard|CC BY-SA 4.0
men-s-levi-s-505-jeans|Levi's 501 black.jpg|Jeangagnon|CC BY-SA 4.0
nespresso-vertuo-pop-coffee-machine|Nespresso coffee machine makes espresso in a kitchen setting on a bright morning while other kitchen items are visible on the countertop.jpg|Shixart1985|CC BY 2.0
ninja-blendpro-blender-and-processor|Blender (49907001146).jpg|Ajay Suresh from New York, NY, USA|CC BY 2.0
ninja-iced-coffee-maker|Ninja Creami Ice Cream Maker.jpg|TaurusEmerald|CC BY-SA 4.0
nissan-frontier-pickup|2022 Nissan Frontier King Cab S in Super Black, Front Left, 09-16-2022.jpg|Elise240SX|CC BY-SA 4.0
nissan-rogue-hybrid|2026 Nissan Rogue Platinum in Two-Tone Boulder Grey, front right, 2025-11-21.jpg|Elise240SX|CC BY-SA 4.0
olive-oil-17-ounces|Aceite de oliva, botella, Olisone, virgen, España, 2015.JPG|Benjamín Núñez González|CC BY-SA 4.0
paper-plates-50|Paper plates - isolated.png|Alanthebox|CC0
pet-rock|PetRock Box.jpg|Hempdiddy|Public domain
philips-sonicare-9500-electric-toothbrush|Philips Sonicare 1100 Series Electric Toothbrush - 51967360632.jpg|electricteeth|CC BY 2.0
pineapple-corer|Ananasschneider 1 (fcm).jpg|Frank C. Müller, Baden-Baden|CC BY-SA 4.0
pork-chops-1-pound|Chef holding a wooden board with two raw seasoned pork chops.jpg|Shixart1985|CC BY 2.0
portable-phone-charger|Portable powerbanks 20180410.jpg|Santeri Viinamäki|CC BY-SA 4.0
refurbished-dell-desktop-computer|Dell OptiPlex 3060 SFF.jpg|TheDragonFire300|CC BY 4.0
roomba-robot-vacuum-and-mop|IRobot Roomba i7+.jpg|Auledas|CC BY-SA 4.0
rubber-horse-head-mask|Dívka s koněm.jpg|FilipMas|CC BY-SA 4.0
slinky|Silver Slinky Toy.jpg|Gotfryd, Bernard, photographer|Public domain
sonos-beam-soundbar|Sonos soundbar, 2021.jpg|Ssu|CC BY-SA 4.0
strawberries-1-pound|2019-09-21 aardbeien in bakje.jpg|Wouter Hagens|CC BY-SA 4.0
subaru-forester|25 Subaru Forester Premium.jpg|HJUdall|CC0
subaru-outback|2026 Subaru Outback Front Right Quater NYC 2025.png|Raszbeary|CC BY 4.0
sugar-4-pounds|Bowl of white sugar without background.jpg|Douglas P Perkins|CC BY 3.0
toilet-paper-12-mega-rolls|Hellä toilet paper (29771835048).jpg|Eric Fischer|CC BY 2.0
toyota-camry|Toyota Camry E in Emotional Red 01.jpg|Haysnawri10|CC BY-SA 4.0
trash-bags-40|Black garbage bag.jpg|Wiki Farazi|CC0
volkswagen-atlas|2024 Volkswagen Atlas SE, front left, 08-21-2026.jpg|BuickRiviera99|CC BY-SA 4.0
white-rice-5-pounds|Basmati Rice Bag (49906485468).jpg|Ajay Suresh from New York, NY, USA|CC BY 2.0
whole-milk-a-gallon|Bottle of milk.jpg|Rlsheehan|CC BY-SA 4.0`.split('\n').map(l=>l.split('|'));
const prcSlug=n=>n.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''),prcSeen={};
/* a thing's photo, or its little picture. In the one-file copy the photos are inside the page, and each is unpacked once instead of being repeated on every screen */
function prcPic(q){const k=prcSlug(q[0]);let u=PRC_PICS[k];if(!u)return q[1];if(u.startsWith('data:')){if(!prcSeen[k])try{const b=atob(u.split(',')[1]),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);prcSeen[k]=URL.createObjectURL(new Blob([a],{type:'image/jpeg'}))}catch(e){prcSeen[k]=u}u=prcSeen[k]}return`<img src="${u}" alt="" draggable="false">`}
const prcCredits=()=>`<details class="prccr"><summary>Photo credits</summary><p>Photos from Wikimedia Commons, made smaller and some cropped. Where there’s no photo of the exact thing, it’s the closest one.</p>${PRC_CREDIT.map(([,t,a,l])=>{const m=l.match(/^CC (BY(?:-SA)?) (\d\.\d)/),h=m?`https://creativecommons.org/licenses/${m[1].toLowerCase()}/${m[2]}/`:l=='CC0'?'https://creativecommons.org/publicdomain/zero/1.0/':'';return`<div><a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(t.replace(/ /g,'_'))}" target="_blank" rel="noopener">${escHtml(t.replace(/\.\w+$/,''))}</a>, ${escHtml(a)}, ${h?`<a href="${h}" target="_blank" rel="noopener">${l}</a>`:l}</div>`}).join('')}</details>`;
