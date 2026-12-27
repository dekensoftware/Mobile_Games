/* Know It All: three believable wrong answers for every clue, in the same order as quiz-data.js. A line is a category; | goes between clues, and ; between the answers when they have commas or are three-digit numbers.
   Used by the four-choice game, and by computer players when they miss. */
const KA_WRONG=`Marseille,Brussels,Geneva|Kyoto,Seoul,Osaka|Dublin,Edinburgh,Vienna|Auckland,Christchurch,Hobart|Freetown,Accra,Libreville
Pup,Cub,Calf|Calf,Cub,Foal|Chick,Duckling,Poult|Swanling,Gosling,Squab|Leveret,Joey,Squab
Lungs,Liver,Brain|Liver,Lungs,Large intestine|Lungs,Tonsils,Adrenals|Tibia,Humerus,Spine|Trachea,Deltoid,Pectoral
Texas,California,Montana|Delaware,Connecticut,Hawaii|Kansas,Tennessee,Oklahoma|Florida,Alaska,Maryland|Florida,Washington,Vermont
Soup,Butter,Coffee|Tomato,Lime,Cucumber|Turmeric,Cumin,Curry powder|Habanero,Poblano,Serrano|Julienne,Al dente,Sous vide
Venus,Mars,Pluto|Venus,Jupiter,Mercury|Saturn,Neptune,Uranus|Mercury,Neptune,Mars|Asteroid,Van Allen,Oort
Jack Horner,Old King Cole,Little Boy Blue|Little Bo Peep,Miss Muffet,Old Mother Hubbard|Hansel and Gretel,Peter and Wendy,Bo Peep and Boy Blue|Gloucester,Cornwall,Kent|Dishes,Stories,Pennies
John Adams,Thomas Jefferson,Benjamin Franklin|George Washington,Thomas Jefferson,Ulysses Grant|Harry Truman,Woodrow Wilson,John Kennedy|John Tyler,Andrew Jackson,James Monroe|Ulysses Grant,Rutherford Hayes,James Buchanan
Soccer,Croquet,Volleyball|Spare,Turkey,Grand slam|Golf,Badminton,Cricket|Croquet,Bagatelle,Shuffleboard|Bullseye,Cue ball,Birdie
Jellyfish,Lobster,Sea turtle|Megalodon,Whale shark,Giant squid|Jellyfish,Corals,Sea urchins|Dolphin,Sea otter,Penguin|Stingray,Sawfish,Skate
Sleeping Beauty,Snow White,Rapunzel|Little Red Riding Hood,Gretel,Snow White|Pinocchio,Aladdin,Jack|Tom Thumb,The Big Bad Wolf,Geppetto|Ice,Diamond,Iron
Screwdriver,Wrench,Chisel|Square,Plumb bob,Ruler|Wrench,Hammer,Saw|Die,Reamer,Broach|Tape measure,Protractor,Barometer
Pulley,Wedge,Gear|Level plane,Wedge,Lever|Lever,Axle,Spring|Lever,Screw,Pulley|Euclid,Pythagoras,Aristotle
Playing,Smiling,Working|Dinners,Pudding,Cookies|Drizzle,Rainbow,Meteors|Decimal,Theorem,Integer|Frigate,Gondola,Steamer
Rio Grande,Snake,Arkansas|Missouri,Ohio,Tennessee|Congo,Jordan,Niger|Euphrates,Jordan,Indus|Danube,Rhine,Dnieper
Gander,Drake,Hen|Pack,Gaggle,Colony|Goat,Alpaca,Cow|Mare,Ewe,Jenny|Calve,Foal,Whelp
Camaro,Thunderbird,Firebird|Mini Cooper,Fiat,Porsche|Model A,Edsel,Fairlane|Mustang,Fairlane,Falcon|Pinto,Fairlane,Galaxie
Payday,Risk,Sorry|Risk,Stratego,Battleship|Boggle,Yahtzee,Bananagrams|En passant,Fork,Pin|Checkers,Backgammon,Chess
Abraham Lincoln,Thomas Jefferson,Alexander Hamilton|Nickel,Quarter,Penny|Yuan,Won,Baht|1,000;500;100,000|Poland,Romania,Bulgaria
Accordion,Harp,Organ|Viola,Cello,Bass|Trumpet,French horn,Saxophone|Accordion,Harp,Banjo|Moog,Vocoder,Ondes
Hurricane,Blizzard,Derecho|Sleet,Snow,Frost|Blizzards,Monsoon,Tsunami|Isotherms,Contours,Meridians|Rain,Humidity,Earthquakes
Abraham Lincoln,Thomas Jefferson,Paul Revere|Santa Maria,Speedwell,Constitution|Harriet Tubman,Coretta Scott King,Sojourner Truth|Articles of Confederation,Bill of Rights,Common Sense|Robert E. Lee,Alexander Stephens,Stonewall Jackson
Nikola Tesla,Benjamin Franklin,Henry Ford|Montgolfier brothers,Marx Brothers,Ringling brothers|Thomas Edison,Samuel Morse,Guglielmo Marconi|Samuel Colt,Eli Whitney,Joseph Pulitzer|Margaret Knight,Josephine Cochrane,Bette Graham
Square,Pentagon,Cone|Hexagon,Pentagon,Circle|Five,Eight,Seven|Imaginary,Prime,Negative|Galileo,Pascal,Euler
Purple,Orange,Brown|Blue,Green,Yellow|Red,Green,Gray|Maroon,Mauve,Scarlet|Emerald,Teal,Absinthe
Turkey,Condor,Osprey|Ostrich,Puffin,Emu|Sparrow,Robin,Woodpecker|Emu,Rhea,Cassowary|Condor,Pelican,Frigatebird
Big Ben,Space Needle,CN Tower|Mona Lisa,Lady Justice,Joan of Arc|Tower of London,Colosseum,Tower of Babel|Colosseum,Delphi,Olympia|Alcazar,Sagrada Familia,Escorial
Rice cakes,Peanuts,Granola|Churros,Crackers,Breadsticks|Guacamole,Queso,Ranch|Calzone,Samosa,Pierogi|Wasabi peas,Mochi,Tempura
Poppy,Daisy,Marigold|Pollen,Sap,Dew|Daffodil,Rose,Lily|Pollination,Respiration,Germination|Annual,Biennial,Deciduous
Six,Four,Seven|Gold,Bronze,Copper|Italy,Egypt,Turkey|Triathlon,Pentathlon,Nordic combined|1900,1888,1912
Velociraptor,Stegosaurus,Spinosaurus|Brachiosaurus,Stegosaurus,Ankylosaurus|Triceratops,Diplodocus,Iguanodon|Brontosaurus,Diplodocus,Allosaurus|Pterodactyl,Velociraptor,Microraptor
Italian,Portuguese,Greek|Italian,Dutch,Romanian|Spanish,Brazilian,French|Turkish,Polish,Greek|Catalan,Breton,Galician
Yellow,Blue,White|Clutch,Axle,Muffler|Route 1,Interstate 80,Lincoln Highway|Piston,Camshaft,Flywheel|Felix Wankel,Nikolaus Otto,Karl Benz
Wasp,Ant,Butterfly|Dragonfly,Cricket,Moth|Stinkbug,June bug,Weevil|Moth,Wasp,Cricket|Buzzing,Stinging,Humming
Antony and Cleopatra,Beatrice and Benedick,Tristan and Isolde|Macbeth,Othello,Romeo|Fairies,Ghosts,Kings|Macbeth,Richard III,Henry VIII|Twelve,Sixteen,Ten
Helium,Mercury,Hafnium|Hydrogen,Helium,Carbon|Silver,Aluminum,Copper|Titanium,Iridium,Platinum|Chlorine,Gallium,Iodine
Thanksgiving,Easter,Columbus Day|Christmas,Veterans Day,Labor Day|January,March,April|Holi,Vesak,Songkran|Guy Fawkes Day,Twelfth Night,Victoria Day
Apollo,Poseidon,Hercules|Odin,Loki,Mars|Athena,Hera,Circe|Asgard,Midgard,Olympus|Cerberus,Hades,Thanatos
Brooklyn Bridge,Bay Bridge,Mackinac Bridge|Yosemite,Glacier,Grand Teton|Stone Mountain,Pikes Peak,Half Dome|Shasta,Folsom,Hetch Hetchy|Columbia Gorge,Royal Gorge,Black Canyon
Merlin,Percy Jackson,Frodo|The Lost Boys,The Oompa Loompas,The Dragons|The Grinch,The Cat in the Hat,Horton|Zero,Bradley,Jonas|Judy Blume,Beverly Cleary,Lois Lowry
Leotard,Pompom,Bonbon|Beep-beep,Clip-clop,Ding-ding|Emu,Nene,Moa|Mosquito,Botfly,Horsefly|Wahoo,Ono-ono,Lomi-lomi
Lusitania,Mayflower,Bismarck|Stern,Keel,Port|Ferry,Catamaran,Hovercraft|Port,Stern,Leeward|Waterline mark,Keel line,Gunwale
Aluminum,Bronze,Brass|Volts,Watts,Ohms|Newton’s law,Hooke’s law,Moore’s law|Hooke,Poisson,Euler|Free body diagram,Phase diagram,Pareto chart
Keyboard,Joystick,Monitor|Wide Web Works,World Wireless Web,Web Without Wires|Four,Ten,Sixteen|Apple,Dell,Commodore|Ada Lovelace,Katherine Johnson,Margaret Hamilton
Basset hound,Corgi,Beagle|Great Dane,Pointer,Boxer|German shepherd,Golden retriever,Sheltie|Newfoundland,Mastiff,Saint Bernard|Saluki,Rhodesian ridgeback,Greyhound
Rex,Mr. Potato Head,Slinky|The Tin Man,The Cowardly Lion,Glinda|Psycho,The Abyss,Piranha|Casino,Goodfellas,Scarface|The Maltese Falcon,Sullivan’s Travels,Rebecca
K2,Denali,Mount Fuji|Appalachian Mountains,Sierra Nevada,Ozarks|Alps,Himalayas,Pyrenees|Mont Blanc,Matterhorn,Olympus|Chimborazo,Cotopaxi,Huascaran
Tie,Scarf,Garters|Mufflers,Earmuffs,Socks|Sari,Tartan,Toga|Sari,Hanbok,Sarong|Herringbone,Argyle,Paisley
Orange,Banana,Pear|Plum,Fig,Cherry|Fig,Date,Grape|Mango,Pineapple,Dragon fruit|Lychee,Rambutan,Mangosteen
Navigator,Flight attendant,Controller|Tails,Rudders,Propellers|Rudders,Elevators,Landing gear|707;737;DC-10|Euler,Pascal,Newton
Warm,Spicy,Dry|Old,Classic,Famous|Stretch,Explode,Enlarge|Eloquent,Rambling,Vocal|Apex,Horizon,Vertex
Croissant,Muffin,English muffin|Pita,Focaccia,Lavash|Brioche,Croissant,Ciabatta|Pita,Injera,Tortilla|Focaccia,Panettone,Grissini
Buzz Aldrin,John Glenn,Alan Shepard|Pennsylvania,Virginia,Massachusetts|Willie Mays,Hank Aaron,Satchel Paige|Francis Drake,Vasco da Gama,James Cook|Shirley Chisholm,Margaret Chase Smith,Frances Perkins
Two,Four,Nine|Double,Triple,Bunt|Blue Jay,Oriole,Robin|Satchel Paige,Roy Campanella,Willie Mays|Walter Johnson,Nolan Ryan,Warren Spahn
Greece,Spain,Portugal|Canada,China,United States|Mongolia,Japan,India|Eswatini,Botswana,Malawi|Indonesia,Philippines,Greece
Maui,Kauai,Molokai|Zanzibar,Mauritius,Sri Lanka|Iceland,Borneo,Madagascar|Cuba,Puerto Rico,Jamaica|Borneo,Madagascar,Sumatra
Cheddar,Brie,Provolone|Parmesan,Ricotta,Brie|Parmesan,Gouda,Asiago|Paneer,Manouri,Kasseri|Brie,Gorgonzola,Camembert
Cuatro,Cinco,Seis|Por favor,De nada,Adiós|Leche,Jugo,Fuego|Martes,Viernes,Lunes|Cuchillo,Tenedor,Plato
Yard,Meter,Hand|Twelve,Eight,Thirty-two|1,760,2,000,6,000|A fourth,A tenth,A half|32;20;100
Buddy Holly,Chuck Berry,Jerry Lee Lewis|The Monkees,The Beach Boys,The Who|The Who,Led Zeppelin,The Kinks|Eddie Cochran,Gene Vincent,Bobby Darin|Help!,Revolver,Rubber Soul
Squirrel,Mouse,Fox|Mickey,Speedy,Stuart|Pluto,Snoopy,Clifford|Morocco Mole,Marmaduke,Chilly Willy|Badger,Cat,Raccoon
Wendy’s,Arby’s,Sonic|Popeyes,KFC,Zaxby’s|Hardee’s,Wendy’s,Whataburger|Hardee’s,Whataburger,Culver’s|California,Texas,Ohio
Dime,Penny,Quarter|Dimes,Nickels,Half dollars|Five-dollar bill,Twenty-dollar bill,Fifty-dollar bill|Mount Vernon,White House,Independence Hall|Andrew Jackson,Benjamin Franklin,Alexander Hamilton
Net,Cocoon,Nest|Cobra,Copperhead,Garter snake|Brown recluse,Tarantula,Wolf spider|Fangs,Pedipalps,Thorax|Entomologist,Ornithologist,Arachnologist
Ant-Man,Venom,Daredevil|Thor,Captain Marvel,Green Lantern|Alfred,Bucky,Kato|Daily Bugle,Gotham Gazette,Metropolis Star|Asgard,Vulcan,Oa
Pliers,Chisel,File|Plane,Rasp,Snips|Level,Square,Caliper|Micrometer,Square,Protractor|Flagstone,Limestone,Soapstone
Honey butter,Molasses,Gravy|Eggs Benedict,Crepes,Texas toast|Wheat,Oats,Rice|Granola,Porridge,Farina|Haddock,Sardine,Anchovy
Twins,Quads,Trio|Rattle,Bottle,Blanket|Storms,Money,Letters|1960,1935,1972|Glasgow,Bristol,Mohs
Monsoon,Heat dome,Front|Wall,Heart,Core|Richter scale,Saffir-Simpson scale,Beaufort scale|Sirocco,Mistral,Monsoon|Graupel,Sleet,Derecho
Lacrosse,Curling,Ringette|Tennis,Pickleball,Volleyball|Ping-Pong,Racquetball,Squash|Archery,Kendo,Javelin|Lance,Shot put,Discus
Polaris,Sirius,Alpha Centauri|Mars,Venus,Jupiter|Ring,Pole,Ocean|Neptune,Mars,Mercury|Titan,Europa,Callisto
Bread,Honey,Banana|Sugar,Vinegar,Ketchup|Dillinger,Capone,Jesse|Hart,Gershwin,Berlin|Lloyd Webber,Rice,Offenbach
Hiss,Growl,Chirp|Siamese,Persian,Bengal|Ragdoll,Himalayan,Norwegian Forest|Shih Tzu,Pug,Akita|Cornish Pixie,Selkirk,Sphynx
Mime,Acrobat,Barker|Jugglers,Fire eaters,Contortionists|Lion tamer,Magician,Strongman|Aviary,Terrarium,Kennel|Ringlings,Zacchinis,Cristianis
Dump truck,Bulldozer,Steamroller|Goggles,Beanie,Visor|Limestone,Talc,Chalk|Lath,Conduit,Angle iron|Oxidation,Evaporation,Combustion
Fuse,Outlet,Plug|Balloon,Flag,Glider|240,60,12|Volts,Watts,Farads|Faraday,Coulomb,Ampere
Steam,Frost,Sleet|Friction,Magnetism,Inertia|Salt,Air,Bleach|Proton,Neutron,Quark|Robert Koch,Joseph Lister,Edward Jenner
54,63,48|180,60,45|Denominator,Divisor,Remainder|Range,Mean,Product|One,Infinity,Undefined
Stirrup,Bridle,Wagon|Wells Fargo,Rough Riders,Texas Rangers|Dodge City Corral,Longhorn Corral,Boot Hill|Abilene,Wichita,Topeka|Dawes Act,Morrill Act,Kansas-Nebraska Act
Temples,Obelisks,Ziggurats|Pharaoh,Sphinx,Scarab|Ramses,Cheops,Akhenaten|Blarney Stone,Palermo Stone,Stone of Scone|Osiris,Horus,Ra
Silk,Wool,Bark|Drawbridge,Keep,Dungeon|Square,Long,Oval|Vassal,Serf,Herald|Eleanor of Aquitaine,Catherine de Medici,Isabella
Dory,Flounder,Bruce|Cod,Halibut,Swordfish|Shamu,Willy,Monstro|Angelfish,Piranha,Grouper|Catfish,Swordfish,Tuna
Five,Eight,Four|The Skipper,The Professor,Mr. Howell|Fred,Ralph,Rob|Dynasty,Knots Landing,Falcon Crest|Hooterville,Mayfield,Petticoat Junction
Playmobil,Lincoln Logs,Tinkertoys|Simon,Tetris,Jenga|Raggedy Ann,Cabbage Patch,Polly Pocket|Battleship,Stratego,Othello|Lincoln Logs,Tinkertoys,Playmobil
Knife,Spoon,Glass|Sorbet,Spumoni,Affogato|China,Thailand,Vietnam|Arborio,Jasmine,Paella|Saffron,Paprika,Cumin
Yam,Beet,Pumpkin|Turnip greens,Eggplant,Squash blossom|Garlic,Radish,Leek|Beet,Radish,Turnip|Rutabaga,Celeriac,Jicama
M&M’s,Smarties,Starburst|Twix,Hershey’s,Snickers|Circus Peanuts,Moon Pies,Mallow Cups|Milky Way,Twix,Three Musketeers|Circus peanuts,Smarties,Taffy
Eyebrows,Teeth,Freckles|Bun,Braid,Pigtails|Bob,Perm,Bangs|Collagen,Melanin,Elastin|Muttonchops,Goatee,Van Dyke
Quaker,Quest,Quill|Quiver,Quartz,Quarry|Quip,Quiet,Quake|Quarrel,Quorum,Quirk|Quill,Quorum,Quarto
Zebu,Zorse,Zorilla|Zigzag,Zinger,Zest|Zone,Zeal,Zeta|Zodiac,Zone,Zephyr|Zeus,Zenith,Zither
Drag,Lift,Move|Tree,Cage,Cave|Bind,Sell,Open|Cave,Nest,Barn|Harp,Oboe,Gong
Mat,Vat,Hat|Mat,Gnat,Bat|Bat,Rat,Splat|Slat,Brat,Rat|Cravat,Slat,Brat
Eyes,Elbows,Gums|Heels,Nails,Arches|Wrist,Shoulder,Knuckle|Uvula,Larynx,Tonsil|Skull,Femur,Fingernail
Podiatrist,Optometrist,Surgeon|Podiatrist,Obstetrician,Radiologist|Neurologist,Oncologist,Urologist|Urologist,Allergist,Internist|Psychiatrist,Pulmonologist,Hematologist
Ulysses Grant,Andrew Johnson,James Buchanan|Jimmy Carter,Gerald Ford,George Bush|William Taft,Calvin Coolidge,Grover Cleveland|James Madison,John Adams,James Monroe|James Garfield,Chester Arthur,Benjamin Harrison
Oklahoma,Arizona,Nevada|California,Hawaii,Arizona|Kentucky,Indiana,Iowa|Kentucky,Virginia,Georgia|Vermont,Delaware,New Jersey
Los Angeles,Boston,Washington|Cleveland,Dallas,Buffalo|Miami,Memphis,Savannah|Albuquerque,Salt Lake City,Boulder|Louisville,Pittsburgh,Evansville
San Diego,Las Vegas,San Francisco|Portland,Denver,Vancouver|Reno,Carson City,Atlantic City|Portland,Saint Louis,Cincinnati|Santa Fe,Jamestown,Pensacola
48,13,52|12,15,50|Switzerland,Austria,Denmark|Cyprus,Syria,Jordan|Bhutan,Switzerland,Vatican City
Conga,Hustle,Twist|The Hustle,The Swim,The Jerk|Heels,Hands,Knees|Mazurka,Csardas,Bolero|Mazurka,Bolero,Kazachok
Combine,Baler,Wagon|Whey,Butter,Cider|Feathers,Chicks,Straw|Turkey,Peacock,Duck|Two,Three,Five
Maple,Elm,Ash|Birch,Pine,Hickory|Douglas fir,Spruce,Cottonwood|Xylem,Heartwood,Pith|Birch,Aspen,Elm
Ruby,Opal,Pearl|Garnet,Sapphire,Topaz|Coral,Amber,Opal|Granite,Slate,Shale|Beryl,Quartz,Garnet
Ash,Magma,Steam|Lava,Mantle,Obsidian|Mount Rainier,Mount Hood,Mount Baker|Mount Etna,Krakatoa,Stromboli|Stromboli,Hekla,Olympus
Atlantic,Indian,Arctic|Gulf of Alaska,Persian Gulf,Hudson Bay|Red Sea,Black Sea,North Sea|Caspian,Coral,Aral|Hudson,Magellan,Davis
The Goonies,WarGames,Short Circuit|Gremlins,The Lost Boys,Beetlejuice|Cocoon,Alien,Starman|Rocky,Kickboxer,Bloodsport|Real Genius,Project X,Short Circuit
Aurora,Merida,Ariel|Babar,Horton,Tantor|Brave,Moana,Tangled|Timothy Mouse,Sebastian,Gus|Cinderella,Snow White,The Black Cauldron
Durmstrang,Narnia,Beauxbatons|Errol,Crookshanks,Scabbers|Bilbo,Samwise,Pippin|Bill,Brego,Asfaloth|Hallows,Portkeys,Pensieves
Concertmaster,Composer,Tenor|Trio,Quintet,Duo|Alto,Tenor,Mezzo|Legato,Vibrato,Forte|Allegro,Presto,Andante
Merle Haggard,Waylon Jennings,Hank Williams|Loretta Lynn,Tammy Wynette,Reba McEntire|Kris Kristofferson,Charlie Daniels,Kenny Rogers|High places,Old houses,Small towns|The Judds,The Stanleys,The Monroes
Seven,Three,Five|Kicker,Tight end,Halfback|Two,Six,One|Five,Fifteen,Twenty|Lombardi,Butkus,Outland
Two,Four,Five|Pass,Pivot,Palm|Six,Seven,Nine|Eleven,Nine,Twelve|Los Angeles Lakers,Chicago Bulls,Golden State Warriors
Spain,Cuba,Peru|Rome,Venice,Milan|Japan,Thailand,Malaysia|Goulash,Gazpacho,Solyanka|Poke,Sashimi,Escabeche
100,30,90|48,50,54|October,December,September|Solstice,Equinox,Fortnight|6,000;1,440;2,400
Firebox,Boiler,Whistle|Tender,Boxcar,Sleeper|Propane,Ethanol,Kerosene|John Henry,Jesse James,Boxcar Willie|Trestle,Ballast,Gauge
Dishwasher,Thermos,Cooler|Escalators,Trains,Bicycles|Clothesline,Pipeline,Chow line|Molly,Betty,Polly|Arkwright,Cartwright,Crompton
C-3PO,BB-8,K-2SO|Alan Shepard,Neil Armstrong,Buzz Aldrin|Mir,Skylab,Tiangong|Metropolis,Faust,Frankenstein|Europa,Io,Enceladus
Teacher,Dentist,Lawyer|Seed,Nest,Crumb|Bucket,Bowl,Carton|Wise men,Kings,Cowards|Walter Scott,William Wordsworth,Lord Byron
Six,Ten,Four|54,48,50|9,36,12|52;40;24|150;210;175
Pack,Herd,Gang|Flock,Pod,Pride|School,Herd,Colony|Herd,Tower,Pod|Crash,Herd,Stretch
Athens,Madrid,Venice|Kyiv,Warsaw,Saint Petersburg|Belfast,Cork,Edinburgh|Izmir,Antalya,Baku|Rio de Janeiro,Sao Paulo,Salvador
Boulder,Colorado Springs,Aspen|Savannah,Augusta,Macon|Chicago,Peoria,Champaign|Anchorage,Honolulu,Fairbanks|Burlington,Concord,Augusta
Shins,Hips,Discs|Spine,Jaw,Helmet|Hercules,Ajax,Atlas|Deltoid,Trapezius,Sartorius|Nose,Little toe,Wrist
Kidneys,Livers,Tonsils|Bladder,Pancreas,Gallbladder|Bile,Lymph,Plasma|Liver,Thyroid,Spleen|Cerebrum,Hippocampus,Medulla
Ulysses Grant,James Buchanan,Andrew Jackson|Bill Clinton,Lyndon Johnson,Woodrow Wilson|Bill Clinton,George W. Bush,Joe Biden|Andrew Johnson,Herbert Hoover,Warren Harding|John Tyler,Zachary Taylor,James Garfield
Abigail Adams,Dolley Madison,Betsy Ross|Laura Bush,Hillary Clinton,Jill Biden|Barbara Bush,Rosalynn Carter,Betty Ford|Abigail Adams,Martha Jefferson,Louisa Adams|Pat Nixon,Mamie Eisenhower,Eleanor Roosevelt
Puck,Tennis ball,Pigskin|Nil,Bagel,Deuce|Let,Volley,Lob|Setter,Blocker,Captain|U.S. Open,Wimbledon,Australian Open
Jellyfish,Crab,Seahorse|King crab,Horseshoe crab,Blue crab|Walrus,Swordfish,Beluga|Sea lions,Porpoises,Otters|Pistol shrimp,Tiger prawn,Krill
Figaro,Geppetto,Jiminy Cricket|Tinker Bell,Goldilocks,Gretel|Goldilocks,Gretel,Cinderella|Jacob Grimm,Charles Perrault,Aesop|Fox,Rooster,Donkey
In circles,Uphill,Crosswise|Ear plugs,Gloves,Respirator|Anvil,Jig,Plumb bob|Mortise and tenon,Miter,Dado|Chalk line,Trammel,Story pole
Magnetism,Friction,Inertia|Gravity,Momentum,Lift|Volt,Ohm,Lumen|Absorption,Diffraction,Dispersion|Freezing point,Triple point,Dew point
Crocodile,Barracuda,Rattlesnake|Yesterday,Thursday,Weekdays|Tangerine,Nectarine,Persimmon|Accordion,Harmonica,Saxophone|Catacombs,Parthenon,Sepulcher
Michigan,Huron,Ontario|Erie,Ontario,Superior|Ireland,Wales,Norway|Lake Powell,Lake Tahoe,Bear Lake|Ladoga,Victoria,Tanganyika
Combine,Truck,Bulldozer|Rake,Mower,Baler|Tractor,Swather,Harrow|Cast iron,Bronze,Wood|Cotton gin,Seed drill,Thresher
Radiator,Muffler,Battery|Alternator,Carburetor,Heater|Catalytic converter,Tailpipe,Resistor|Starter,Distributor,Solenoid|Drive shaft,Torque converter,Tie rod
Bingo,Gin,Snap|Fold,Pass,Deal again|Royal flush,Baccarat,Full house|Straight,Full house,Two pair|31;24;121
Pound,Franc,Krone|Shilling,Euro,Crown|Rand,Ringgit,Rial|Zloty,Hryvnia,Forint|Naira,Shilling,Dinar
Maracas,Castanets,Chimes|Recorder,Clarinet,Oboe|Pick,Mallet,Slide|Bassoon,Clarinet,English horn|Brass,Clay,Ice
Rainbow,Hail,Fog|Hurricane,Blizzard,Hot-air balloon|Squall,Avalanche,Nor’easter|Fujita,Richter,Beaufort|Altocumulus,Nimbostratus,Cirrostratus
Quakers,Vikings,Conquistadors|Philadelphia,New York,Charleston|Samuel Adams,Patrick Henry,Nathan Hale|Pocahontas,Harriet Tubman,Molly Pitcher|Jamestown,Plymouth,Saint Augustine
Revolutionary War,Spanish-American War,World War One|Own land,Hold office,Work|Dust Bowl,New Deal,Prohibition|Truman Doctrine,New Deal,Lend-Lease|Fulton,Jefferson,Stanton
Booker T. Washington,Eli Whitney,Luther Burbank|Bill Gates,Elon Musk,Jeff Bezos|Karl Benz,Ransom Olds,Walter Chrysler|Guglielmo Marconi,Louis Braille,Alexander Graham Bell|Greta Garbo,Marlene Dietrich,Rita Hayworth
Diameter,Radius,Area|Trapezoid,Rhombus,Rectangle|360;90;270|Isosceles,Equilateral,Acute|Dodecahedron,Octahedron,Tetrahedron
Orange,Red,White|Orange,Peach,Coral|Jade,Aquamarine,Emerald|Yellow,Purple,Gray|Cobalt,Prussian,Indigo
Eagle,Parrot,Crow|Stork,Heron,Spoonbill|Pigeon,Robin,Seagull|Swallow,Magpie,Finch|Albatross,Puffin,Pelican
Hadrian’s Wall,Berlin Wall,Wailing Wall|Avebury Manor,Carnac,Newgrange|Pantheon,Circus Maximus,Forum|Palmyra,Persepolis,Luxor|Borobudur,Shwedagon,Preah Vihear
Club,Reuben,Po’boy|Gyro,Calzone,Wrap|Beignet,Cubano,Monte Cristo|Rachel,French dip,Cuban|Quiche Lorraine,Monte Cristo,Tartine
Stems,Petals,Thorns|Pistil,Sepal,Ovary|Evergreen,Perennial,Coniferous|Phloem,Cambium,Cortex|Perennial,Annual,Ephemeral
Mark Spitz,Ryan Lochte,Ian Thorpe|Mary Lou Retton,Nadia Comaneci,Gabby Douglas|Carl Lewis,Jesse Owens,Maurice Greene|Jim Thorpe,Carl Lewis,Paavo Nurmi|Olga Korbut,Mary Lou Retton,Nellie Kim
Mastiff,Saber-toothed tiger,Giant sloth|Archaeopteryx,Stegosaurus,Dodo|Moon rock,Ice sheet,Solar flare|Triassic,Permian,Devonian|Sturgeon,Lungfish,Trilobite
Samoan,Maori,Tahitian|Spanish,Greek,French|Korean,Chinese,Thai|Hebrew,Hungarian,Greek|Swahili,Yoruba,Afrikaans
Yield,Merge,Do not enter|Speed up,Turn left,Honk|Right,Middle,Either|Ten,One,Six|North and south,In a loop,Diagonally
Ladybug,Moth,Cricket|Earwig,Silverfish,Weevil|Eight,Ten,Four|Locust,June bug,Dragonfly|Geology,Ornithology,Herpetology
Pencil,Chalk,Typewriter|Montague,Verona,Escalus|Your swords,A hand,A horse|Macbeth,Coriolanus,Brutus|Three ships,A gold ring,His daughter
Carbon monoxide,Cobalt,Copper oxide|Sugar,Chalk,Baking soda|Neon,Argon,Nitrogen|Phosphorus,Platinum,Palladium|Antoine Lavoisier,Niels Bohr,John Dalton
Holly,Wreath,Ivy|Cyber Monday,Boxing Day,Small Saturday|Earth Day,April Fools’ Day,May Day|Amaryllis,Hibiscus,Geranium|Eight,Twelve,Five
Helen,Persephone,Athena|Hercules,Prometheus,Zeus|Centaur,Unicorn,Bucephalus|Sisyphus,Hermes,Hephaestus|Tantalus,Ixion,Orpheus
Petrified Forest,Saguaro,Zion|Carlsbad Caverns,Wind Cave,Hot Springs|Sequoia,Zion,Grand Teton|Shenandoah,Olympic,Voyageurs|Biscayne,Everglades,Virgin Islands
The Grinch,The Lorax,Horton|Templeton,Fern,Matilda|Harold,Alexander,Peter|Magic wardrobe,Looking glass,Chocolate factory|The Giver,Tuck Everlasting,The Dark Is Rising
Bye-bye,Night-night,No-no|Who’s there,Ding dong,Hello hello|Petit four,Truffle,Éclair|Cha-cha,Tutu,Foxtrot|Indri,Bush baby,Loris
Union Jack,Old Glory,White flag|Mayflower,Golden Hind,Victoria|Bridge,Hold,Brig|Fathom,League,Furlong|Tirpitz,Graf Spee,Lusitania
Chrysler Building,Flatiron Building,Trump Tower|Shanghai,New York,Kuala Lumpur|Arch,Truss,Cantilever|Cornerstone,Capstone,Lintel|An earthquake,A flood,A ship
Monitor,Modem,Webcam|United,Unit,Ultra|Petabyte,Megabyte,Exabyte|Charles Babbage,Tim Berners-Lee,George Boole|Murphy’s Law,Ohm’s Law,Metcalfe’s Law
Basset hound,Beagle,Pug|Bulldog,Greyhound,Mastiff|Malamute,Samoyed,Akita|Dachshund,Pekingese,Cavalier|Pug,Shih Tzu,Chow Chow
Han Solo,Allan Quatermain,Lara Croft|Brad Pitt,Matt Damon,Billy Zane|Big,Rain Man,Cast Away|Citizen Kane,Gone with the Wind,The Maltese Falcon|An Emmy,A Tony,A knighthood
Everest,Aso,Kita|Andes,Pyrenees,Carpathians|Vermont,Pennsylvania,New York|George Mallory,Reinhold Messner,Robert Scott|Salton Sea,New Orleans,Grand Canyon
Buckles,Cuffs,Zippers|Paisley,Gingham,Houndstooth|Sarong,Kimono,Toga|Corduroy,Canvas,Seersucker|Zippers,Belt loops,Suspenders
Kiwi,Blueberry,Raspberry|Date,Cherry,Currant|Fig,Guava,Papaya|Persimmon,Quince,Cranberry|Yuzu,Kumquat,Pomelo
Montgolfier brothers,Marx brothers,Smith brothers|Life vest,Helmet,Harness|Howard Hughes,Wiley Post,Chuck Yeager|Aileron,Elevator,Flap|Neil Armstrong,John Glenn,Scott Crossfield
Vinegar,Sugar,Butter|Pepper,Bacon,Lettuce|Key,Trigger,Load|Reel,Bait,Bobber|Ligan,Driftwood,Ballast
Rye,Pumpernickel,Ciabatta|Brioche,Baguette,Scone|Ciabatta,Grissini,Panettone|Matzo,Babka,Bialy|Naan,Lefse,Lavash
Bessie Coleman,Sally Ride,Harriet Quimby|John Glenn,Buzz Aldrin,Gus Grissom|Ruth Bader Ginsburg,Elena Kagan,Sonia Sotomayor|Robert Scott,Ernest Shackleton,Fridtjof Nansen|Sally Ride,Svetlana Savitskaya,Mae Jemison
Touchdown,Strike,Foul|Ten,Eleven,Eight|Grand slam,Triple crown,Perfect game|Lou Gehrig,Pete Rose,Ichiro Suzuki|Joe DiMaggio,Stan Musial,Ty Cobb
New Zealand,South Africa,Brazil|Belgium,Spain,Austria|Indonesia,United States,Pakistan|Monaco,San Marino,Liechtenstein|Iraq,Azerbaijan,Turkmenistan
Greenland,Scotland,Jamaica|Bermuda,Barbados,Cuba|Elba,Sardinia,Sicily|Canary,Falkland,Azores|Crete,Cyprus,Majorca
Verde,Azul,Blanco|De nada,Gracias,Perdon|Gato,Pájaro,Caballo|Abeja,Hormiga,Paloma|Puerta,Pared,Techo
Bonjour,Oui,Pardon|Non,Bon,Tres|Beurre,Lait,Pain|Librairie,Papeterie,Pharmacie|Citron,Framboise,Ananas
12,8,20|Four,Two,Six|Eight,Two,Six|Rods,Lengths,Spans|Ten,Three,Twelve
The Monkees,The Kinks,The Who|Alice Cooper,Slipknot,Aerosmith|Bee Gees,Boney M,Blondie|Led Zeppelin,Genesis,The Who|Eagles,Heart,Journey
Elmer Fudd,Sylvester,Yosemite Sam|Patrick,Squidward,Nemo|The Jetsons,The Rubbles,The Simpsons|Walt Disney,Daws Butler,Don Messick|Plane Crazy,Fantasia,The Skeleton Dance
Sonic,Arby’s,Culver’s|Hardee’s,Wendy’s,Jack in the Box|Quiznos,Jimmy John’s,Firehouse|Krystal,Steak ’n Shake,Whataburger|Dave Thomas,Harland Sanders,Glen Bell
50,10,1,000|Capitol,Independence Hall,Lincoln Memorial|Susan B. Anthony,Martha Washington,Lady Liberty|In God we trust,Semper fidelis,Carpe diem|Fort Sumter,Fort Bragg,Fort McHenry
Iguana,Gecko,Skink|Cobra,Viper,Garter snake|In trees,In caves,In rivers|Gila monster,Monitor,Iguana|King cobra,Black mamba,Fer-de-lance
Green Lantern,The Thing,Beast Boy|Loki,Odin,Hawkeye|Ant-Man,Captain America,Cyborg|Jarvis,Lucius,Gordon|Vibranium,Kryptonite,Mithril
Chisel,Wrench,Awl|Star,Square,Slot|Bolt,Washer,Rivet|Gauge,Grit,Weight|Gauge,Ply,Thread
Tea,Cider,Cocoa|Juice,Syrup,Tea|Waffle,Muffin,Pancake|Chilaquiles,Enchiladas,Quesadillas|Blintz,Beignet,Galette
Venus,Mercury,The moon|Venus,Mercury,Neptune|The moon,Mars,The galaxy|Neptune,Saturn,Venus|Eris,Pluto,Haumea
Andromeda,Big Dipper,Orion|Orion,Cassiopeia,Southern Cross|Comet,Satellite,Planet|Perseus,Hercules,Sagittarius|Polaris,Betelgeuse,Vega
Squidward,Mr. Krabs,Sandy|Moriarty,Lestrade,Hudson|Lando,R2-D2,Boba Fett|Rocinante,Dulcinea,Figaro|Copperfield,Roy,Houdini
Brood,Pack,Gaggle|Parsley,Clover,Sage|Burmese,Balinese,Sphynx|Arachnophobia,Cynophobia,Claustrophobia|Ragdoll,Persian,Bobcat
Clown,Juggler,Acrobat|Crutches,Trapeze,Pogo stick|Tumble,Tightrope,Unicycle|John Ringling,William Cody,Tom Thumb|Babar,Tusko,Topsy
Shingles,Tiles,Planks|Siding,Drywall,Studs|Sill,Jamb,Threshold|Marble,Terracotta,Plaster|Baroque,Romanesque,Byzantine
Fuse,Bulb,Switch|Iron,Lead,Zinc|Transformer,Capacitor,Resistor|Inductor,Diode,Resistor|Michael Faraday,Alessandro Volta,James Watt
Smoke,Ice,Oil|Telescope,Periscope,Kaleidoscope|RNA,ATP,Protein|Nucleus,Ribosome,Chloroplast|Nitrogen,Oxygen,Silicon
124;132;148|120;150;100|Six,Seven,Sixteen|Six,Twelve,Ten|33,39,41
Whip,Bridle,Spurs|Astronaut,Miner,Banker|Jesse James,Butch Cassidy,Doc Holliday|Kings,Queens,Jacks|Independence,Sedalia,Hannibal
Greek,Italian,Etruscan|Augustus,Nero,Mark Antony|C,D,V|Catacombs,Canals,Viaducts|Attila,Alaric,Spartacus
Sword,Shield,Mace|Suspension bridge,Footbridge,Gangplank|Domesday Book,Bill of Rights,Treaty of Paris|Agincourt,Crecy,Bosworth|Barbican,Bailey,Turret
Cricket,Minnow,Leech|Sinker,Lure,Reel|Bass,Trout,Carp|Trolling,Noodling,Jigging|Gar,Muskie,Sturgeon
Family Guy,Bob’s Burgers,King of the Hill|Seinfeld,Frasier,Cheers|Parks and Recreation,Superstore,30 Rock|Cheers,Dallas,Happy Days|The Outer Limits,Night Court,The X-Files
Play-Doh,Slime,Gak|Lite-Brite,Spirograph,Magna Doodle|Mr. Bean,Gumby,Stretch Armstrong|Beanie Babies,Furby,Tickle Me Elmo|Mattel,Hasbro,Parker Brothers
Milk,Oil,Wine|Paprika,Oregano,Cumin|Al fresco,A la carte,Da capo|Pesto,Aioli,Ganache|Sous vide,Flambe,Braise
Radish,Celery,Turnip|Turnip,Carrot,Parsnip|Kale,Cabbage,Broccoli|Lima beans,Peas,Chickpeas|Kohlrabi,Bok choy,Radicchio
Skittles,Hershey’s Kisses,Reese’s Pieces|Skittles,Jelly beans,Whoppers|Starburst,Nerds,Life Savers|Lindt,Milka,Ritter Sport|Hazelnut,Pistachio,Cashew
Helmet,Beanie,Visor|Bowler,Derby,Fedora|Fez,Toque,Boater|Panama,Stetson,Trilby|Colombia,Cuba,Costa Rica
Yam,Yeast,Yarn|X-axis,Xerox,Yearbook|Yeti,Yellowjacket,Yearling|Yucca,Yew,Yarrow|Yttrium,Ytterbium,Krypton
Sleep,Tardy,Later|Snore,Weeps,Shout|Winds,Waves,Reefs|Opera,Drama,Mimes|Score,Dozen,Carat
Fork,Noon,Prune|Soon,June,Dune|Lagoon,Prune,Rune|Baboon,Loon,Cartoon|Pantaloon,Platoon,Balloon
Frogs and toads,Pigs,Ducks|A mirror,An arm,A plate|Pig,Dog,Bird|Metaphor,Idiom,Pun|Palindrome,Hyperbole,Euphemism
Otoscope,Thermometer,Syringe|Podiatrist,Zookeeper,Pharmacist|Oncologist,Urologist,Optometrist|Allergist,Hematologist,Pulmonologist|Galen,Asclepius,Aristotle
Malcolm X,John Lewis,Jesse Jackson|Buzz Aldrin,John Glenn,Alan Shepard|Franklin Roosevelt,Ronald Reagan,Lyndon Johnson|Nathan Hale,Thomas Paine,John Hancock|Franklin Roosevelt,Charles de Gaulle,Neville Chamberlain
Alaska,Montana,Wyoming|Iowa,Maine,Oregon|Vermont,Montana,Texas|Hawaii,Arizona,Minnesota|Maryland,Colorado,New Mexico
Kansas City,Springfield,Columbia|Cape Girardeau,Sainte Genevieve,Saint Joseph|Dwight Eisenhower,Ulysses Grant,Warren Harding|Volunteer State,Sooner State,Buckeye State|Cole Younger,Billy the Kid,John Dillinger
Miami,Tampa,Jacksonville|Miami,Mobile,Memphis|Boston,Baltimore,Washington|Philadelphia,Washington,Boston|Nashville,Tupelo,Las Vegas
Martha Washington,Molly Pitcher,Dolley Madison|Irving Berlin,John Philip Sousa,Samuel Smith|Union Jack,Lone Star,Tricolor|Memorial Day,Constitution Day,Arbor Day|George M. Cohan,Aaron Copland,Scott Joplin
Moonwalk,Macarena,Mambo|Robot,Worm,Hustle|Clogs,Tap shoes,Slippers|Foxtrot,Rumba,Quickstep|Samba,Tango,Bolero
Cow,Pig,Rabbit|Goat,Horse,Llama|Hen,Drake,Gander|Heifer,Ox yoke,Stallion|Hinny,Zebra,Burro
Pine,Oak,Birch|Elm,Cypress,Birch|Bamboo,Acacia,Banyan|Aspen,Larch,Magnolia|Ponderosa,Lodgepole,White
Granite,Sandstone,Basalt|Flint,Onyx,Coal|Mica,Quartz,Copper|Gypsum,Calcite,Chalk|Topaz,Jet,Opal
Fujita,Mohs,Kelvin|New Madrid,Hayward,Wasatch|Dinner,Continental,Magma|Barometer,Altimeter,Geiger counter|Tambora,Vesuvius,Pinatubo
Atlantic,Arctic,Indian|Southern,Atlantic,Indian|Belize Reef,Red Sea Reef,Florida Reef|Panama,Erie,Corinth|Bosporus,Strait of Hormuz,English Channel
Simon,Tetris,Slinky|Boombox,Discman,iPod|Q*bert,Frogger,Donkey Kong|Great Wall,Western Wall,Hadrian’s Wall|Rock and roll,The movie star,The dinosaur
Woody,Rex,WALL-E|Linguini,Gusteau,Templeton|Encanto,Soul,Up|Kites,Ropes,Birds|Disgust,Anger,Joy
Mirror,Fireplace,Cave|Dumbledore,Merlin,Saruman|Slytherin,Hufflepuff,Ravenclaw|Dwarf,Elf,Gnome|Anne McCaffrey,Madeleine L’Engle,Diana Wynne Jones
Sight,Smell,Touch|Bach,Haydn,Schubert|Baritone,Tenor,Alto|Handel,Pachelbel,Corelli|Staccato,Allegro,Legato
Tim McGraw,George Strait,Alan Jackson|Carrie Underwood,Kacey Musgraves,Miranda Lambert|Dolly Parton,Patsy Cline,Tammy Wynette|Jimmie Rodgers,Lefty Frizzell,Patsy Cline|George Jones,Conway Twitty,Kenny Rogers
Goal,Field goal,Homer|Rose Bowl,World Series,Pro Bowl|Joe Montana,Peyton Manning,Patrick Mahomes|Touchback,Sack,Conversion|Pittsburgh Steelers,Dallas Cowboys,Green Bay Packers
Layup,Free throw,Rebound|Two,Three,Zero|Kobe Bryant,Stephen Curry,Kevin Durant|Bill Russell,Oscar Robertson,Kareem Abdul-Jabbar|Mike Krzyzewski,Dean Smith,Bobby Knight
Rugby,Futsal,Kickball|Striker,Defender,Captain|Triple crown,Turkey,Trifecta|Germany,Italy,Argentina|Diego Maradona,Cristiano Ronaldo,Kylian Mbappé
France,Spain,Portugal|Hungary,Germany,Russia|Japan,Mongolia,Thailand|Laos,Cambodia,Malaysia|Lebanon,Morocco,Bulgaria
365;364;360|Century,Eon,Epoch|Midnight,Dawn,Breakfast|Pius,Urban,Julius|Prime Meridian,Equator,Tropic of Cancer
Cables,Belts,Chains|Porter,Brakeman,Fireman|Casey Jones,Paul Bunyan,Pecos Bill|Trans-Siberian,Flying Scotsman,Blue Train|Maglev,Keikyu,Sakura
Mill,Drill press,Band saw|Riveting,Soldering,Bolting|Laser printer,Plotter,Inkjet|Cables,Cams,Chains|Worm,Bevel,Cog
John Glenn,Michael Collins,Alan Shepard|11;8;17|Webb,Kepler,Spitzer|Pioneer 10,New Horizons,Cassini|Soyuz,Sputnik,Mir
Water,Soup,Juice|Eggs,Ducks,Turkeys|Swim,Eat,Run|Thomas Jefferson,John Adams,James Madison|Henry David Thoreau,Walt Whitman,Oscar Wilde
Six,Ten,Seven|Four,Five,Eight|72;81;100|36,21,48|25,33,21
Pride,Herd,Litter|Swarm,Flock,Troop|W,S,X|Mischief,Committee,Bank|Rainbow,Parade,Gala
Hippo,Giraffe,Rhino|Koala,Opossum,Lemur|Echidna,Beaver,Otter|Amoebas,Rotifers,Krill|Plant,Larva,Fungus
Jewelry box,Hope chest,Filing cabinet|Cassettes,Eight-tracks,Reels|Telegraph,Slide rule,Projector|Numismatics,Taxidermy,Calligraphy|Patina,Lacquer,Veneer
Mallet,Bell,Hammer|Ten,Nine,Six|First,Fourth,Second|Seven,Eleven,Twelve|Dred Scott,Plessy v. Ferguson,McCulloch v. Maryland
Charles,Edward,George|Burton,Mirren,Depp|Jane,Mary,Margaret|Raleigh,Stevenson,Dickens|Mercury,May,Taylor
Austria,Peru,Denmark|Bangladesh,South Korea,Poland|Australia,New Zealand,Scotland|Taiwan,Japan,Mongolia|Kenya,Jamaica,Mozambique
Ireland,Hungary,Mexico|Denmark,Georgia,Austria|Niger,Ireland,Pakistan|Uruguay,Finland,Israel|Puerto Rico,Chile,Panama
Vietnam,Russia,Taiwan|Tunisia,Pakistan,Algeria|China,Somalia,Morocco|Norway,Switzerland,Iceland|Vietnam,Ethiopia,Tunisia
Netherlands,Russia,Luxembourg|Belgium,Austria,Spain|Greece,Finland,Argentina|Ghana,South Africa,Bahamas|Bhutan,Tibet,Sri Lanka
Oklahoma,Utah,Idaho|California,Louisiana,Maine|Nevada,Florida,Oregon|Nebraska,Kansas,Texas|Montana,Illinois,Vermont
Alaska,Florida,Rhode Island|Wisconsin,Minnesota,Maine|Mississippi,Arkansas,Missouri|Delaware,Virginia,Massachusetts|Kentucky,Maryland,Tennessee
Hawaii,Maine,Washington|Arkansas,Iowa,Ohio|Pennsylvania,Vermont,Maine|Virginia,Tennessee,Indiana|Wisconsin,Iowa,North Dakota
New Mexico,Oklahoma,Arizona|Kentucky,Alabama,Virginia|Wyoming,Utah,Kansas|Nebraska,Illinois,Wisconsin|New Hampshire,Maine,Massachusetts
Georgia,Texas,South Carolina|Utah,Arizona,Idaho|Missouri,Mississippi,Oklahoma|Colorado,Montana,Nebraska|Vermont,Maine,Connecticut
Greece,Croatia,Norway|Brazil,China,India|Egypt,Mexico,Saudi Arabia|Spain,Germany,Poland|Vietnam,Laos,Malaysia
Ireland,Japan,New Zealand|Argentina,Norway,Vietnam|Philippines,Indonesia,New Zealand|India,Turkey,Spain|Finland,Chile,Italy
India,Russia,Brazil|Japan,United Kingdom,Philippines|Sri Lanka,Taiwan,Cuba|Jamaica,Indonesia,Cyprus|Slovenia,Serbia,Greece
Pegasus,Great Bear,Southern Cross|Hercules,Perseus,Sagittarius|Bull,Ram,Scorpion|Snake,Dragon,Lizard|Andromeda,Cleopatra,Hera
Yield,Merge,Slow|Stop,Danger,Wrong way|Rough road,Road closed,Rest area|Winding,Bumpy,Narrow|Hospital,Airport,Church
School bus,Train,Parking lot|Park,Pass,Honk|Stop,Turn around,Pass|Hospitals,Rest areas,Parks|Toll,Two-lane,Scenic
Fuse,Bulb,Bell|Motor,Switch,Speaker|Coil,Battery,Fuse|Antenna,Capacitor,Battery|Transistor,Inductor,Relay
Natural,Clef,Rest|Sharp,Tie,Rest|Whole note,Eighth note,Grace note|Half note,Double note,Dotted note|Repeat,Speed up,Stop playing
Flush,Full house,Ladder|Three of a kind,Straight,High card|Two pair,Flush,Four of a kind|Full house,Straight,Four aces|Old Maid,Fool,Joker
Pyramid,Sphere,Prism|Cone,Sphere,Cube|Acute,Obtuse,Straight|Rhombus,Pentagon,Rectangle|Sphere,Ellipse,Annulus
Cube,Cylinder,Pyramid|Obtuse,Right,Reflex|Acute,Right,Straight|Trapezoid,Kite,Square|90;100;150
Bar chart,Doughnut hole,Cake chart|Line chart,Pie chart,Dot chart|Bar chart,Pie chart,Dot matrix|Sine curve,S curve,Learning curve|Hyperbola,Spiral,Circle
Cricket,Kickball,Soccer|Soccer,Rugby,Lacrosse|Volleyball,Handball,Basketball|Curling,Figure skating,Soccer|Shuffleboard,Bocce,Bowling
12:15,9:00,2:15|6:35,8:30,6:40|5:45,9:20,3:45|1800;0800;2200|1:70,2:20,2:50
Gold,Osmium,Iron|Gold,Aluminum,Mercury|Lead,Tin,Copper|Nitrogen,Nickel,Neon|Zinc,Antimony,Lead
OSO,HELP,MAYDAY|A,T,I|E,O,M|S,M,T|Q,X,Z
Madagascar,The Jungle Book,Born Free|Frozen,Jaws,The Perfect Storm|Casper,Beetlejuice,Ghost|Gravity,The Martian,Interstellar|Babe,Chicken Run,Mary Had a Little Lamb
Winnie the Pooh,Ted,Paddington|Shark Tale,The Little Mermaid,Jaws|Matilda,Monster House,Parenthood|Cars,Days of Thunder,Grease|The Birds,To Kill a Mockingbird,Birdman
Free Willy,The Abyss,Splash|Ant-Man,Dracula,The Crow|Merlin,Gandalf,Percy Jackson|Teen Wolf,Dirty Dancing,White Fang|Pretty Woman,Notting Hill,Mystic Pizza
Snowing,Barking up a tree,Pouring buckets|Birds of a feather,A bird in the hand,Stone the crows|Skeleton in the closet,Monkey on your back,Bull in a china shop|Count your chickens,Cry over spilled milk,Walk on eggshells|Hold your horses,Beat a dead horse,Put the cart before the horse
Gretel,Snow White,Little Red Riding Hood|Wolves,Billy goats,Bears|Cinderella,Sleeping Beauty,Rapunzel|Belle,Ariel,Aurora|Tom Thumb,Hansel,Peter
Rock-a-bye Baby,When You Wish Upon a Star,Starry Night|Baa Baa Black Sheep,The Farmer in the Dell,Bingo|Octopus’s Garden,Ticket to Ride,Yesterday|Hungry Like the Wolf,Roar,Private Eyes|Raspberry Beret,When Doves Cry,Kiss
Raincoat,Ribbon,Waterfall|Sunfish,Angelfish,Catfish|Sawhorse,Horseplay,Racehorse|Eyelash,Football,Glass eye|Keyboard,Manhole,Keystone
Los Angeles,Boston,Paris|Reno,Phoenix,Atlantic City|Rome,Tokyo,Brussels|Baton Rouge,Mobile,Memphis|Seattle,Pittsburgh,San Diego
Pup,Calf,Kit|Pup,Minnow,Larva|Lamb,Calf,Fawn|Chick,Hatch,Owlet|Gosling,Duckling,Swanlet
Pack,Herd,Clan|Pod,Litter,Flock|Pride,Gang,Colony|Congress,Murder,Hoot|Stretch,Ladder,Skyline
Baa,Neigh,Oink|Moo,Bray,Bleat|Cluck,Honk,Quack|Caw,Coo,Chirp|Trombone,Tuba,French horn
Stocking,Wreath,Bow|Mittens,Wreaths,Lights|Garland,Holly,Ribbon|Norway,England,Russia|Nikola Tesla,Alexander Graham Bell,George Westinghouse
Carrots,Brownies,Candy canes|Horses,Moose,Elves|Groceries,Wishes,Chores|Comet,Dasher,Vixen|Finland,Italy,Greece
Ring out,Chime,Clang|French hens,Calling birds,Swans|King Herod,Old King Cole,King Arthur|Germany,Switzerland,Sweden|New Year’s,Easter,Halloween
Elf,Jingle All the Way,Deck the Halls|The Santa Clause,Fred Claus,Arthur Christmas|Roy Rogers,Wyatt Earp,Buffalo Bill|Pottersville,Grover’s Mill,Pine Ridge|Fox Plaza,Stark Tower,Century Tower
Iceland,Canada,Scotland|Drum,Snowman,Bell|Pizza,Burgers,Tacos|Golem,Yeti,Grendel|Reindeer,Horse,Pig
Button,Potato,Coal|Brooms,Icicles,Skis|4,5,8|Scarf,Nose,Pipe|Weigh it,Name it,Freeze it
Central Park,Wall Street,Coney Island|Vows,Pledges,Diets|Lima beans,Boiled peanuts,Pickled okra|Danny Boy,Amazing Grace,Loch Lomond|Olives,Figs,Almonds
Squash,Melon,Gourd|Pin the tail,Carve pumpkins,Wash your hair|Circus peanuts,Butterscotch,Taffy|Cabbages,Apples,Onions|Beltane,Yule,Lughnasa
Frankenstein,The Mummy,Bigfoot|Vampire,Zombie,Bat|Forehead,Chest,Knees|Jane Austen,Emily Brontë,Agatha Christie|Moravia,Bohemia,Bavaria
Pecan,Peach,Lemon|Funny bone,Drumstick,Backbone|Bloomingdale’s,Gimbels,Sears|George Washington,Ulysses S. Grant,Andrew Johnson|Little Bo Peep,Baa Baa Black Sheep,Little Miss Muffet
Mercury,Robin Hood,Apollo|Tulips,Carnations,Lilies|Love and luck,Hearts and flowers,Kisses and candy|Ares,Hermes,Adonis|Nilla,Smarties,Pez
Orange,Gold,White|Genie,Troll,Banshee|Rats,Wolves,Vikings|Boston,New York,Philadelphia|Luck,Gold,Second sight
Tooth Fairy,Peter Pan,Chick|Boil them,Hide them,Roll them|Feet,Tail,Nose|Mount Vernon,Central Park,Capitol Hill|Austria,France,Sweden
Lanterns,Flares,Balloons|Flashlights,Glow sticks,Roman candles|Pies,Hamburgers,Corn|James Monroe,Alexander Hamilton,Aaron Burr|Warren Harding,Zachary Taylor,Gerald Ford
Ox,Donkey,Goat|Funnel cake,Snow cone,Root beer float|Push-ups,Sit-ups,Toe touches|Banjo,Guitar,Mandolin|Trilobite,Ammonite,Mastodon
Harry Truman,T. S. Eliot,Langston Hughes|Walter Lantz,Chuck Jones,Jim Henson|Jelly Roll Morton,W. C. Handy,Fats Waller|Mata Hari,Lena Horne,Katherine Dunham|Omar Bradley,George Patton,Douglas MacArthur
Tower,Statue,Obelisk|Orioles,Blue Jays,Royals|Provolone,Colby,Edam|Gooey butter cake,Pork steak,Slinger|Alvar Aalto,Louis Sullivan,Frank Lloyd Wright
Ohio,Missouri,Arkansas|Cardinals,Racers,Tigers|Bridge,Barge,Water tower|Stan Musial,Kit Bond,Jason Smith|Paul Harvey,Larry King,Don Imus
Andrew Jackson,James Madison,George Washington|Table Rock Lake,Lake Wappapello,Truman Lake|Sedalia,Hannibal,Joplin|5,6,7|Sikeston,Caruthersville,Kennett
Frisbee,Yo-yo,Slinky|Buddy Holly,Chuck Berry,Jerry Lee Lewis|Swan,Flamingo,Kitten|Daniel Boone,Kit Carson,Jim Bowie|Vostok,Luna,Soyuz
The Rolling Stones,The Monkees,The Who|1965;1967;1971|Altamont,Lollapalooza,Newport|Galileo,Jupiter 2,Voyager|Jonas Salk,Michael DeBakey,Denton Cooley
Chandelier,Lava lamp,Strobe light|Sea monkey,Ant farm,Chia Pet|Knickers,Culottes,Capris|The Osmonds,The Jacksons,The Doobie Brothers|Asteroids,Space Invaders,Breakout
Ruler,Stapler,Eraser|Simon,Lite-Brite,Tetris|ALF,Yoda,Mork|Blake Carrington,Thomas Magnum,Boss Hogg|Live Aid,We Are the World,Farm Aid
Furby,Game Boy,Pokémon|Remote,Mouse,Newspaper|Label it,Erase it,Dust it|Daisy,Bessie,Clover|Tab Clear,Surge,Zima
Beverly Hills,Malibu,Compton|Care Bears,Furbies,Pound Puppies|Melissa,ILOVEYOU,Morris worm|Pearl Jam,Soundgarden,Alice in Chains|Bagels,Hot dogs,Muffins
iPad,iPhone,iMac|Percy Jackson,Merlin,Frodo Baggins|The Voice,Star Search,The X Factor|Eris,Ceres,Neptune|Sidekick,Chocolate,Treo
Milk,Juice,Cream|6,10,4|Beetle,Bee,Worm|Flying squirrel,Ostrich,Penguin|1,2,8
Out,In,Caught|Paper,Water,Fire|Four square,Red rover,Jacks|Robin,Ribbon,Rider|Gold,Copper,Brass
Blankets,Slippers,Socks|Mother Goose,Easter Bunny,Sandman|Hibernating,Extinct,Diurnal|ZZZ,EEG,ESP|Narcolepsy,Insomnia,Apnea
A spaghet-no,A fettu-phony,A mock-aroni|Hat,Class,Barn|A teddy bear,A soft bite,A bare bear|Stories,Nothing,Molecules|Syrup,Molasses,Glue
Left,Foamed,Shrugged|Swiped cheese,Not-zarella,Gouda grief|Unbalanced,Wheely sad,Broken|Laugh,Bond,Solution|Marry,Bend,Talk
Towels,Coats,Curtains|Bath,Blackpool,Birmingham|Thomas Flushing,Thomas Loo,Thomas Kohler|Spirals,Stars,Rings|Wine,Vinegar,Seawater
Sugar,Milk,Apples|Wok,Roaster,Double boiler|Sugar,Salt,Starch|Slurry,Custard,Glaze|Cheese,Vinegar,Beer
Lewis Carroll,O. Henry,George Orwell|Shel Silverstein,Mother Goose,A. A. Milne|Roy Rogers,Clint Eastwood,Gene Autry|Billy Joel,Liberace,Ray Charles|Golda Meir,Mata Hari,Evita
Crisps,Wedges,Mash|Hoist,Riser,Escalator|Bib,Romper,Dummy|Bonnet,Wing,Bumper|Hungry,Injured,Sleepy
Plate,Window,Clock|Ivy,Rose,Fern|Pepper,Sugar,Sand|The Cursed Crown,The Dark Drama,The Bard’s Folly|7,12,14
Snakes,Mice,Clowns|Heights,Crowds,Santa|Speed,Music,Lights|Magicians,Mimes,Acrobats|3;7;666
Coca,Captain,Cobra|Twist,Two-step,Tarantella|Gymnastics,Guts,Greco|Queen Charlotte,Quidi Vidi,Quesnel|J,M,A
Galley,Cabin,Hangar|Silo,Lighthouse,Terminal|North,East,West|Black,Yellow,White|7500;7600;1200
Wire,Yarn,Solder|Nylon,ABS,PVC|Oatmeal,Coleslaw,Taffy|Weighs,Wraps,Pickles|Steel lathing,Stencil layering,Solid tooling
Tightens,Strips,Bends|Square,Octagon,Circle|Thrust,Shear,Tension|2,10,40|Melting point,Fatigue limit,Dew point
Dad,Nan,Sis|Dusk,Midday,Tide|Canoe,Raft,Umiak|Engine,Wing,Turbine|Civic,Creed,Dogma
Cap,Bunny,Mane|Rose,Sugar,Petal|Sandy,Wet,Tan|Pew,Hem,Pulpit|Major,Cob,General
Rocks,Weather,Stars|Zoos,Plants,People|Space,Metals,Oceans|Words,Fossils,Fish|Lizards,Itches,Birds
Burger,Hoagie,Biscuit|Smokey,Yogi,Pooh|Tutu,Bloomers,Unitard|Lynch,Maverick,Hooligan|Pullover,Turtleneck,Jumper
Mushrooms,Olives,Anchovies|Detroit,New York,New Haven|United States,Italy,Greece|Oregano,Spinach,Arugula|Onion,Eggplant,Tomato
Moon pie,Fudge,Rice Krispies treat|Clover,Nettles,Ragweed|South,East,Sunny|Leech,Mosquito,Chigger|Clove hitch,Square knot,Sheepshank
Lima bean,Black bean,Kidney bean|Lentils,Lima beans,Peanuts|Pecan,Walnut,Cashew|Sardines,Minnows,Herring|Casein,Whey,Lard
Recess,Religion,Rhyming|Art,Music,Shop|Bleach,Salt,Milk|Cat,Frog,Sheep|Oceans,Presidents,Kingdoms
Shirt,Button,Towel|Bug,Water,Window|Jeans,Blacks,Towels|Hand wash,Iron,Bleach|Ironing,Drying,Wringing
Congratulations,Get well,Good night|Apricot,Nectarine,Plum|Grief,Pain,Laughter|Hello,High five,Good luck|Rice,Tofu,Radish
Cobbler,Jockey,Groom|Streets,Clocks,Pies|Cheese,Sleep,Perfume|Chicken coops,Copper pots,Wagons|Candles,Saddles,Flutes
Andre the Giant,Paul Bunyan,Yao Ming|Bald eagle,Swift,Osprey|Asia,North America,Europe|Lotus,Sunflower,Magnolia|Gobi,Mojave,Kalahari
Sing,Clap,Pray|Root beer,Eggnog,Cider|Mars,Jupiter,Neptune|Casey Kasem,Regis Philbin,Bob Barker|Ireland,Norway,Wales
Glue,Bubble gum,Caulk|Hair spray,Windex,Paint|Three times,Ten times,Never|Moore,Parkinson,Newton|Hanlon’s razor,Gillette’s razor,Sweeney’s razor
Clover,Thistle,Crabgrass|Swan,Duck,Goose|Rabbit,Skunk,Squirrel|Phosphorus,Potassium,Iron|Ivy,Wisteria,Honeysuckle
Tail,Back,Head|Ears,Claws,Paws|Greece,Rome,Persia|Female,Left-handed,Deaf|Salty,Sour,Bitter
Italy,Ivory Coast,India|Norway,Finland,Denmark|Sweden,Poland,Kazakhstan|Costa Rica,Cambodia,Netherlands|Ghana,Bolivia,Senegal
Alabama,South Carolina,Florida|Indiana,Pennsylvania,Michigan|Alabama,Louisiana,Arkansas|Kansas,South Dakota,Iowa|New Jersey,Maryland,Connecticut
Babe,Animal Farm,James and the Giant Peach|Hop on Pop,The Lorax,Fox in Socks|Jaws,Treasure Island,Robinson Crusoe|East of Eden,Cannery Row,The Pearl|A Farewell to Arms,The Sun Also Rises,To Have and Have Not
Blank Space,Love Story,Bad Blood|Moondance,Gloria,Domino|Kashmir,Black Dog,Whole Lotta Love|Take It Easy,Desperado,Lyin’ Eyes|Highway to Hell,Thunderstruck,Hells Bells
Play That Funky Music,Ninja Rap,Cool as Ice|Industry Baby,Panini,Montero|When Doves Cry,Little Red Corvette,Raspberry Beret|Paradise City,Welcome to the Jungle,November Rain|Rebel Yell,Dancing with Myself,Eyes Without a Face
Yesterday,Let It Be,Hey Jude|Folsom Prison Blues,I Walk the Line,Hurt|Faithfully,Open Arms,Any Way You Want It|Stayin’ Alive,Jive Talkin’,More Than a Woman|Mrs. Robinson,The Boxer,Cecilia
We Are the Champions,Bohemian Rhapsody,Another One Bites the Dust|Time After Time,True Colors,She Bop|Cold as Ice,Double Vision,Juke Box Hero|Proud Mary,Fortunate Son,Down on the Corner|Venus,I Heard a Rumour,Robert De Niro’s Waiting
Frosty the Snowman,Here Comes Santa Claus,Back in the Saddle Again|Ain’t No Sunshine,Lovely Day,Use Me|Uptown Girl,Only the Good Die Young,Vienna|Lucille,Coward of the County,Lady|Rosanna,Hold the Line,I Won’t Hold You Back
Into the Unknown,Show Yourself,Defying Gravity|I Really Like You,Good Time,Run Away with Me|Thriller,Ghostbusters,The Purple People Eater|Anticipation,Nobody Does It Better,Mockingbird|Sundown,If You Could Read My Mind,Early Morning Rain
Macho Man,In the Navy,Go West|Halo,Crazy in Love,Irreplaceable|9 to 5,Coat of Many Colors,Here You Come Again|Ventura Highway,Sister Golden Hair,Tin Man|Vincent,Castles in the Air,And I Love You So
The Wheels on the Bus,Five Little Monkeys,Old MacDonald|Never Can Say Goodbye,I Am What I Am,Reach Out I’ll Be There|Letter from America,Sunshine on Leith,Walking on Sunshine|We Gotta Get Out of This Place,It’s My Life,Don’t Let Me Be Misunderstood|City of New Orleans,The Motorcycle Song,Coming into Los Angeles
Elf,The Santa Clause,Uncle Buck|The Poseidon Adventure,Cast Away,The Perfect Storm|E.T.,Jurassic Park,Raiders of the Lost Ark|The Shawshank Redemption,Pulp Fiction,Rain Man|JFK,Bugsy,The Fugitive
Babe,Jumanji,Pocahontas|Meet Me in St. Louis,Easter Parade,A Star Is Born|Godzilla,King Kong,Westworld|Raging Bull,Cinderella Man,Million Dollar Baby|Goodfellas,Scarface,The Untouchables
The Jungle Book,Tarzan,Bambi|Gremlins,Beetlejuice,Casper|Ghostbusters,Scrooged,Stripes|Mary Poppins,My Fair Lady,Annie|The Maltese Falcon,Citizen Kane,Key Largo
Monsters, Inc.,Ice Age,Toy Story 3|The Little Mermaid,Shark Tale,Moana|Bull Durham,The Untouchables,Dances with Wolves|Spartacus,Ben-Hur,Troy|The Grapes of Wrath,On Golden Pond,Mister Roberts
Easter Bunny,Jack Frost,Cupid|Nosferatu,The Wolf Man,Lestat|Nanny McPhee,Mrs. Doubtfire,Maria von Trapp|Dr. Jekyll,Dr. Moreau,Dr. Van Helsing|Captain Nemo,Captain Hook,Long John Silver
Santa Claus,The Sandman,Cupid|Patrick Star,Squidward,Mr. Krabs|Lara Croft,Allan Quatermain,Robert Langdon|Charlie Bucket,Augustus Gloop,Grandpa Joe|Hercule Poirot,Sam Spade,Philip Marlowe
Spider-Man,Batman,The Flash|Luke Skywalker,Lando Calrissian,Boba Fett|Peter Griffin,Fred Flintstone,Bob Belcher|Samwise Gamgee,Merry Brandybuck,Pippin Took|Claude Frollo,Jean Valjean,The Phantom of the Opera
Yellowstone,Yosemite,Zion|The Colosseum,The Trevi Fountain,The Pantheon|The Lincoln Memorial,Stone Mountain,The Statue of Liberty|Hadrian’s Wall,Big Ben,The White Cliffs of Dover|Girl with a Pearl Earring,Whistler’s Mother,The Birth of Venus
Stuart Little,Flushed Away,An American Tail|King Kong,The Land Before Time,Night at the Museum|Animal Farm,Stuart Little,The Very Busy Spider|Misery,The Grand Budapest Hotel,Vertigo|The Birds,Vertigo,Rear Window
Lamp,Phone charger,Glass of water|Garlic,Potato,Radish|Slide,Swing,Merry-go-round|Ruler,Level,Thermometer|Hourglass,Stopwatch,Grandfather clock
Corn dog house,Hot dog bowl,Peanut dog house|Abraham Lincoln Memorial,Thomas Jefferson Memorial,John Adams Monument|Tower Bridge Franklin,Big Ben Affleck,Gentle Ben Franklin|Willie Nelson register,Johnny Cash drawer,Johnny Cash machine|Kevin Hart and eggs,Kevin Bacon bits,Kevin Bacon and cheese
Minnie Mouse trap,Mickey Mouse pad,Donald Duck trap|Vanilla Ice cube,Vanilla Ice tea,Vanilla Ice bucket|Root beer spray,Dr. Pepper mill,Dr. Pepper shaker|Neil Young ring,Neil Diamond necklace,Neil Diamond mine|Bea Arthur Christmas,Betty White Elephant,Betty White House
Peanut butter and jelly roll,Peanut butter and jelly fish,Ham and jelly bean|Batman and Robin Williams,Batman and Robin egg,Superman and Robin Hood|Rocky Mountain bike,Rocky Mountain high,Smoky Mountain Dew|Stevie Nicks Woman,Stevie Wonder Bread,Stevie Wonder Years|Wheel of Fortune teller,Wheel of Fortune 500,The Price Is Right cookie
Club,Owl,Racket|Vault,Shore,Branch|Howl,Leaf,Trunk|Fig,Coconut,Dance|Heron,Hoist,Stork
Fall,Winter,Foam|Band,Buzz,Glove|Lamb,Tease,Calf|Walrus,Stamp,Lick|Heel,Flounder,Cod
Lid,Cork,Helmet|Pencil,Sty,Barn|Jelly,Butter,Honey|Ruling,Phrase,Paragraph|Stag,Bill,Doe
The troll under the bridge,The giant,The hunter|Maleficent,Ursula,Mother Gothel|Miss Hannigan,Yzma,Madame Medusa|Maleficent,Yzma,Morgana|Ursula,Mother Gothel,The Queen of Hearts
Ebenezer Scrooge,Jack Frost,Krampus|The Evil Queen,The Witch of the Waste,The White Witch|Blackbeard,Long John Silver,Captain Ahab|Boba Fett,Kylo Ren,Emperor Palpatine|Shere Khan,Jafar,Gaston
The Big Bad Wolf,The Evil Queen,Rumpelstiltskin|Mother Gothel,Cruella de Vil,Miss Hannigan|The Riddler,The Penguin,Two-Face|Draco Malfoy,Bellatrix Lestrange,Sauron|Annie Wilkes,Miss Trunchbull,Dolores Umbridge
Chad,Keith,Matt|Katharine,Grace,Holly|Alexander,Abraham,Nathan|Reese,Kate,Meg|Dom,Laken,Kussen
Mike,Bill,Mark|Samantha,Wendy,Hermione|Ivana,Anita,Selma|Diana,Maria,Jenny|Stable,Quit,Booth`.split('\n').map(l=>l.split('|').map(c=>c.split(c.includes(';')?';':/,(?! |\d{3}(?!\d))/)));
