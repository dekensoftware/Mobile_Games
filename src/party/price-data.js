/* ---------- Price Check: real things and what they cost, before any sale. Name | picture | price | a few words that help with the price (general ones, not the store's own).
   Most are what Amazon charged in December 2026. Amazon doesn't let programs read its pages, so these came from shopping articles that print its prices: Tom's Guide, Yahoo Shopping, Fox News deals, 9to5Toys, TrackPin, Eye on the Price, Masters of Gifts, Giftsicle, BuzzFeed, Mashed, inkl.
   Groceries are Walmart's (momanditoday.com). Cars are the starting price of a 2027 model without the delivery charge (nextcarreview.com, trimatlas.com). A few others are the maker's own price, or Costco's.
   To bring them up to date, change the numbers here and PRC_WHEN ---------- */
const PRC_WHEN='2026';
const PRC_DATA=`Apple AirPods Pro 3|🎧|249|Noise-canceling earbuds that also track your heart rate
Apple AirTag, one|📍|29|Coin-sized tracker for your keys, found with your phone
Apple MacBook Air laptop, 13-inch|💻|1299|Thin aluminum laptop with no fan
Apple 20-watt phone charger|🔌|19|Just the small white wall plug, no cord
Apple wired EarPods|🎧|19|Plain white earbuds with a cord
Bose QuietComfort headphones|🎧|359|Over-the-ear, wireless, noise-canceling
Bose SoundLink Flex speaker|🔊|159|Waterproof Bluetooth speaker you can hold in one hand
Amazon Fire TV Stick HD|📺|39|Plugs into the TV for streaming, with a remote
Amazon Fire TV Cube|📺|199|The top streaming box, works by voice
Amazon Echo Dot Max speaker|🔊|120|Small round Alexa speaker with bigger sound
Kindle Paperwhite Signature bundle|📖|249|The nicer e-reader, with a cover and a charging dock
Sonos Beam soundbar|🔊|499|The smaller soundbar, about two feet wide
75-inch TCL 4K TV|📺|2999|Over six feet corner to corner, smart TV
Tile trackers, pack of 4|📍|79|Little tags for keys, a wallet and bags
Blink video doorbell|🚪|79|Shows who’s at the door on your phone, runs on batteries
Portable phone charger|🔋|32|Pocket battery, good for a couple of charges
Fujifilm Instax Mini 12 camera|📸|106|Prints a tiny photo on the spot. Film is extra
Ring solar path light|💡|34|One motion-sensing yard light on a stake
Outdoor string lights|💡|47|Weatherproof bulbs to hang over a patio
KitchenAid Artisan stand mixer|🥣|499|5-quart steel bowl and metal body, with 3 beaters
Crock-Pot, 7 quarts|🍲|59|Basic slow cooker, feeds a big family
Ninja air fryer, 4 in 1|🍟|129|4-quart basket. Fries, roasts, reheats and dries
Ninja Blast portable blender|🥤|69|Single-cup blender you charge and carry
Ninja BlendPro blender and processor|🥤|199.99|Full-size blender that also chops
Keurig K-Express coffee maker|☕|109|Slim, one cup at a time from pods
Nespresso Vertuo Pop+ coffee machine|☕|179|Small and colorful, makes coffee and espresso from pods
De’Longhi espresso machine with a frother|☕|349.95|Uses ground coffee, with a steam wand for milk
Ninja iced coffee maker|🥤|129.99|Brews coffee hot or over ice
Countertop ice maker|🧊|109.98|Makes small ice cubes in minutes, no plumbing
Nonstick pots and pans, 16 pieces|🍳|99.99|Pots, pans, lids and utensils
Gotham Steel cookware, 20 pieces|🍳|399.95|Copper-colored nonstick pots, pans and bakeware
Cuisinart cast iron Dutch oven|🍲|129.95|Heavy enameled pot with a lid
Wüsthof knife set with a block, 18 pieces|🔪|904|German steel knives, scissors and a wood block
Henckels paring knives, set of 2|🔪|39.99|Two short knives for peeling and trimming
Dyson V9 cordless vacuum|🧹|599.99|Older stick vacuum that turns into a hand vacuum
Dyson V10 cordless vacuum|🧹|479.99|Stick vacuum, up to an hour on a charge
Shark Navigator upright vacuum|🧹|279.99|Plug-in upright with a canister that lifts off
Roomba robot vacuum and mop|🤖|320|Vacuums and mops floors by itself
Shark air purifier|💨|179.99|HEPA filter, for one good-sized room
Queen memory foam mattress topper|🛏️|129.99|A few inches of foam to go over a mattress
Clothes storage bins, pack of 6|📦|29.99|Folding fabric bins with zippers and handles
Linen curtains, 2 panels|🏠|70.99|A pair of light, see-through panels for one window
Kids’ comforter set|🛏️|35.99|Printed bedding for a kid’s bed
Gaming chair with a footrest|🪑|169.99|Racing style, leans way back
Three-shelf side table|🪑|41|Narrow little table that fits by a sofa
Stanley Quencher tumbler, 40 ounces|🥤|45|Steel cup with a handle and a straw
Ugg throw blanket|🧣|108|Very soft plush, sized for a couch
Bathroom rug|🛁|15|Soft, washable, doesn’t slip
Women’s fuzzy house slippers|🥿|36|Soft and warm, for around the house
Men’s Hanes hooded sweatshirt|🧥|27|Plain pullover, cotton blend
Men’s Levi’s 505 jeans|👖|75|Regular fit, straight leg
Men’s Columbia fleece jacket|🧥|65|Full zip, midweight
Women’s Carhartt waterproof jacket|🧥|99|Heavy-duty work coat
Men’s North Face puffer jacket|🧥|220|Warm, quilted, stuffed with insulation
Asics Gel-Nimbus running shoes|👟|165|The well-cushioned top of their running line
Women’s Skechers running shoes|👟|85|Light and cushioned, for every day
Touchscreen gloves|🧤|10|Knit winter gloves that work on a phone
Solo Stove Bonfire fire pit|🔥|349|Steel, 19 inches across, hardly any smoke
BowFlex adjustable dumbbells, a pair|🏋️|399|Turn a dial to change the weight, up to about 50 pounds each
DeWalt scroll saw, 20 inches|🛠️|551.17|Bench saw for curvy, detailed cuts
DeWalt electric sander|🔨|74|Hand-held, for smoothing wood
DeWalt jobsite table saw|🛠️|429|10-inch blade, made to carry around
Bissell CleanView upright vacuum|🧹|99.99|Basic bagless vacuum with a cord
Yodeling pickle|🥒|13.99|Plastic pickle. Push the button and it yodels
Big Mouth Billy Bass singing fish|🐟|52.99|Rubber fish on a plaque that turns its head and sings
Pet Rock|🗿|29.99|A rock in a cardboard carrier, with a manual
Horse head squirrel feeder|🐿️|21.03|Hangs outside. The squirrel looks like it’s wearing it
Unicorn head squirrel feeder|🦄|23.43|Same idea, with a horn
Rubber horse head mask|🐴|25.98|Full-head latex mask with a mane
Nicolas Cage sequin pillow cover|🛋️|13.99|Rub the sequins and his face appears. No pillow
Tiny rubber chickens, pack of 12|🐔|8.93|Each one stretches and fits on a finger
Screaming goat figure and book|🐐|7.96|Palm-sized goat that screams, and a mini book
Magic 8 Ball|🎱|9.99|Ask, shake, and read the answer
Empty prank gift boxes, set of 4|🎁|32|Boxes for silly products that don’t exist
Fake lottery tickets, pack of 8|🎟️|10.99|Every scratch-off looks like a big winner
Tiny hands for your fingertips, pack of 10|🖐️|9.99|Little rubber hands
Inflatable T. rex costume for adults|🦖|29.99|Battery fan keeps it blown up
Emotional support stuffed chicks|🐥|16.99|Little plush chicks
Punching bag for your desk|🥊|25.99|Small bag on a spring
Mini claw machine|🕹️|26.99|Tabletop arcade game to fill with little prizes
Duck night light, lying flat|🦆|16.99|Soft little duck that looks worn out
Megaphone|📢|12.99|Hand-held and battery powered
“World’s Okayest Employee” mug|☕|12.98|11-ounce ceramic coffee mug
Blanket that looks like a tortilla|🌯|13.99|Round, soft, big enough to wrap up in
Five-pound gummy bear|🐻|32.99|One giant gummy bear, not five pounds of little ones
Boxers with a fast food print|🩳|12.99|One pair
Toilet golf|⛳|15.99|Little putting green, putter, balls and a cup
Sheep that holds toilet paper|🐑|12.99|The rolls are its wool
Car clip for dipping sauce, pack of 2|🍟|9.99|Clips to a vent and holds a sauce cup
Bandages that look like bacon|🥓|9.99|Real bandages in strips of bacon
Toilet bowl night lights, pack of 2|🚽|13.78|They light up when you walk in
Snoop Dogg’s cookbook|📕|15.17|Hardcover, called From Crook to Cook
Throw Throw Burrito game|🌯|19.99|Card game with two squishy burritos to throw
Pie Face game|🥧|19.88|Turn the handle until it hits you with whipped cream
UNO Show ’Em No Mercy|🃏|9.58|The mean version, with Draw 10 cards
Bluetooth karaoke microphone|🎤|21.99|Wireless, with a speaker built in
Dog toy shaped like a wine bottle|🐶|11.45|Squeaky vinyl bottle with a joke label
Hot dog finger gloves|🌭|9.95|A pair of gloves with hot dogs for fingers
Dwight Schrute bobblehead|👓|20.99|From The Office
Poo-Pourri toilet spray|🚽|9.99|Small bottle. Spray before you go
Wall-mounted toilet timer|⏳|16.99|A few minutes, and then your time is up
Emergency underpants in a can|🩲|11.99|One stretchy pair packed in a tin
World’s smallest violin, on a keychain|🎻|6.99|Push the button and it plays a sad song
Fanny pack shaped like a dad’s belly|🎒|8.99|Hairy printed stomach with a zipper pocket
Dundie Award trophy|🏆|20.95|Copy of the one from The Office
Exploding Kittens card game|🐱|16.99|The original game, 2 to 5 players
Telestrations, 8 players|✏️|31.99|Draw-and-guess party game with 8 sketchbooks
Bananagrams|🍌|13.99|144 letter tiles in a banana pouch
“How to Tell If Your Cat Is Plotting to Kill You” book|🐈|9.99|Paperback of cat cartoons
“The Great Book of Dad Jokes”|📘|18.95|Paperback with hundreds of jokes
Bob Ross mug that changes with heat|🎨|19.95|Pour in something hot and the painting shows up
Mug with a donut hole|🍩|16.98|Ceramic mug with a place to keep a donut
Wine glass that holds a whole bottle|🍷|26.99|One very large stemmed glass
Homer Simpson Chia Pet|🌱|17.99|Clay head, seeds included. Grow him some hair
Bigfoot garden statue|🦶|21.99|For the yard, mid-stride
Magnet Pyramid fidget toy|🧲|19.79|Tiny magnetic pieces to stack and shape
LeapFrog 100 Words Book|📗|20.97|Touch the pictures and it says the words
Taco Cat Goat Cheese Pizza card game|🌮|9.97|Fast slap-the-pile game in a small box
Foam airplanes|✈️|7.95|Light gliders to throw by hand
Left Center Right dice game|🎲|8.97|3 dice and 24 chips in a tube
Shashibo magnetic puzzle cube|🧊|16.49|Folds into over 70 shapes, held by magnets
Kanoodle puzzle game|🧩|9.99|Pocket-sized, 12 pieces and 200 puzzles
Flip 7 card game|🃏|6.92|Press-your-luck party game, one deck
Slinky|🌀|3.59|The original metal one
Amazon Fire kids’ tablet|📱|129.99|Comes in a thick bumper case
Coca-Cola lip balm|💄|5.69|Tastes like soda
Phone case shaped like a frying pan|🍳|20.99|Silicone, with an egg and a handle
Screaming goat keychain|🐐|13.29|Squeeze it and it screams
Squishy chicken that lays an egg|🥚|4.99|Squeeze it and the egg pops out
Coin purse shaped like butter|🧈|12.99|Little pouch that looks like a stick of butter
Banana peel doorstop|🍌|11.45|Rubber peel that wedges under a door
Goose mittens|🦢|7.88|Knit pair, each hand is a goose
Tiny pigeon messenger for your desk|🐦|4.74|Small bird figure that holds a note
Opossum finger puppets, set of 3|🐭|8.53|Rubber opossums for your fingertips
Glow-in-the-dark gummy bear nail stickers|💅|6.99|Stick-on bears for your nails
Wind-up cat on a robot vacuum|🐈|10.18|Little plastic toy that rolls around
Cowboy hats for your straw, pack of 4|🤠|5.99|Tiny silicone hats that cap a straw
Edible bubbles|🧼|16.99|Flavored bubbles you can catch and eat
Vampire garlic crusher|🧛|19.95|Little Dracula that grinds garlic when you twist
Emergency googly eyes, tin of 150|👀|8.95|Stick-on eyes in different sizes
Candle that smells like tennis balls|🎾|42|For somebody who loves a freshly opened can
Paring knives, set of 8|🔪|4.99|Small, sharp and colorful
Mini egg frying pan|🍳|6.98|Nonstick, fits exactly one egg
Flexible cutting boards, set of 3|🥕|6.99|Thin plastic mats that bend to pour
Metal dish cloths|🧽|2.12|Woven wire cloths for scrubbing
Can strainer|🥫|2.88|Snaps on an open can to drain it
Chicken shredder|🍗|5.99|Two round pieces with spikes. Twist to shred
Kitchen funnels, set of 4|🧪|1.55|Plastic, nested from small to large
Magnetic measuring spoons|🥄|8.49|Double-ended steel spoons that stack together
Silicone spatulas, set of 5|🍰|6.99|Heatproof, different sizes
Glass oil sprayer|🍶|7.49|Refillable bottle that mists cooking oil
Kitchen scissors, pack of 3|✂️|6.60|Heavy-duty, with colored handles
Microwave splatter cover|🍝|12.99|Vented plastic dome that goes over a plate
Meat thermometer|🌡️|9.99|Digital, folds up, reads in seconds
Pineapple corer|🍍|7.99|Steel twist tool that cuts one long spiral
Avocado keeper|🥑|7.99|Holds the other half so it doesn’t turn brown
Taco cheese grater|🌮|6.95|A small grater shaped like a taco
Apple AirPods Max headphones|🎧|549|Over-the-ear, with aluminum cups
Apple AirPods 5|🎧|129|The regular earbuds, not the Pro ones
Apple Watch Series 12|⌚|399|Aluminum, with a sport band
Apple iPad Air, 13-inch|📱|949|The larger size. Pencil and keyboard are extra
Apple MacBook Neo laptop|💻|699|The lower-cost MacBook
Beats 360 wireless headphones|🎧|350|Over-the-ear, noise-canceling
Amazon Alexa Tablet 11|📱|320|11-inch screen, for shows and reading
Amazon Echo Studio speaker|🔊|220|Their biggest-sounding Alexa speaker
Insignia TV, 50-inch|📺|300|Best Buy’s store brand, 4K smart TV
Refurbished Dell desktop computer|🖥️|249.99|Used office computer, cleaned up and tested
HP Stream laptop, 14-inch|💻|235|Basic laptop for schoolwork and email
Withings ScanWatch Nova|⌚|599.95|Looks like a dive watch, tracks your health
Skylight digital family calendar|📅|299|Touchscreen for the wall or counter, shows everybody’s schedule
4K dash cam|🚗|179.99|Records the road ahead from your windshield
Therabody mini massager|💆|220|Palm-sized massage gun
Folding massage table|💆|139.99|Padded and portable, like a therapist’s
Walking pad treadmill|🚶|400|Flat, slides under a desk, walking speeds
Philips Sonicare 9500 electric toothbrush|🪥|279.99|Near the top of their line
Shark PowerPro cordless vacuum|🧹|310|Stick vacuum that turns into a hand vacuum
Shark air purifier, the bigger one|💨|250|HEPA filter, for a big open room
Ninja Flip air fryer toaster oven|🍞|250|Sits on the counter and flips up out of the way
Ninja Crispi glass air fryer|🍟|179|Cook, serve and store in the same glass dishes
3-in-1 juicer|🍊|200|Electric, for more than just oranges
Rubbermaid food containers, 44 pieces|🥡|130|That counts the lids
Car jump starter|🔋|120|Battery pack with clamps, so you don’t need another car
Craftsman brad nailer|🔨|159|For trim and light wood
Vevor thickness planer|🛠️|319.90|Bench machine that shaves boards to an even thickness
JBL concert speaker, just one|🔊|549|Big powered speaker for a band or a DJ
Lego Art Spider-Man set|🧱|349.99|Big wall display for grown-ups to build
Patio furniture set, 4 pieces|🌴|139.99|Seats and a small table for the porch
Big and tall camping cot|⛺|156.99|Folds up, extra wide and extra strong
Women’s North Face fleece jacket|🧥|110|Full zip, soft and light
Men’s Columbia rain jacket|🧥|125|Waterproof shell with a hood
11 pounds of vitamin B1 powder|💊|310.97|Enough for several lifetimes
Google Pixel phone|📱|863.39|Bought outright, no carrier plan
HexClad pots and pans set|🍳|999|The steel ones with the honeycomb pattern
Hoka running shoes|👟|175|Thick, soft soles
DeWalt miter saw|🪚|649|The big kind, for framing and trim
Special pillow for side sleepers|🛏️|189|Shaped to hold your neck up
Jumbo rectangle trampoline|🤸|1679.99|For the backyard, big enough for several kids
Hisense art TV, 75-inch|📺|2500|Hangs flat and shows paintings when it’s off
Chicken breast, 1 pound|🍗|4.64|Boneless and skinless
Ground beef, 1 pound|🥩|5.75|Regular ground beef
Bacon, 12 ounces|🥓|3.97|One regular package
Pork chops, 1 pound|🍖|4.58|A few chops, by the pound
Frozen chicken tenders, 2 pounds|🍗|11.47|Breaded and ready to bake
Eggs, a dozen|🥚|3.47|Large
Whole milk, a gallon|🥛|3.38|One plastic jug
Butter, 4 sticks|🧈|3.96|One pound, in a box
Greek yogurt, the big tub|🥣|4.97|Plain, 32 ounces
Apples, 3-pound bag|🍎|3.84|About 8 apples
Strawberries, 1 pound|🍓|3.47|One plastic box
White rice, 5 pounds|🍚|4.47|One bag, long grain
Sugar, 4 pounds|🍬|3.18|One bag, granulated
Olive oil, 17 ounces|🫒|4.97|One bottle, extra virgin
Ground coffee, 12 ounces|☕|5.97|One bag or can
Paper towels, 6 rolls|🧻|9.46|One wrapped package
Toilet paper, 12 mega rolls|🧻|9.98|One big package
Trash bags, 40|🗑️|7.44|Tall kitchen size, with drawstrings
Laundry detergent, 50 ounces|🧺|5.97|One jug of liquid
Paper plates, 50|🍽️|4.87|One package of dinner plates
Honda Civic sedan|🚗|24995|The basic one. Four doors, seats 5
Toyota Camry|🚗|29700|The basic one. A hybrid, seats 5
Subaru Forester|🚙|29995|The basic one. All-wheel drive, seats 5
Honda Civic hatchback|🚗|28195|The basic one. Rear hatch, seats 5
Subaru Outback|🚙|32995|The basic one. All-wheel drive, seats 5
Nissan Frontier pickup|🛻|32490|The basic one. A midsize truck
Chevy Colorado pickup|🛻|33500|The basic one. A midsize truck
Nissan Rogue Hybrid|🚙|35490|The basic one. A hybrid SUV
Jeep Wrangler|🚙|36635|The basic one. Two doors, four-wheel drive
Kia Telluride|🚙|39190|The basic one. Three rows
GMC Canyon pickup|🛻|39900|The basic one. A nicer midsize truck
Chevy Silverado pickup|🛻|41395|The basic one. A full-size truck
Volkswagen Atlas|🚙|41610|The basic one. Three rows
Honda Prelude|🚗|42400|A hybrid two-door sports coupe
Dodge Durango with a HEMI|🚙|43675|Three rows and a V8 engine
Honda Passport|🚙|45195|The basic one. V6, two rows
Honda Civic Type R|🏎️|48695|The race-ready Civic, with a stick shift and a big wing
Jeep Grand Wagoneer|🚙|64800|The basic one of their biggest, fanciest SUV
BMW X5|🚙|69800|The basic one. A luxury SUV with two rows
Chevy Corvette|🏎️|71000|The basic one. Two seats, with a V8 behind them
Big and tall office chair|🪑|314.52|Extra wide and extra strong`.split('\n').map(l=>{const [n,e,p,d]=l.split('|');return[n,e,+p,d]});
