/* ---------- Know It All: the clues, the wrong choices and the introductions, a category at a time:
     # Name | what's said about it before the board opens (it can't give an answer away; tests/intros.js checks)
     clue = answer/other ways to say it ~ three believable wrong answers; for the four-choice game; and for computer players when they miss
   Five clues each, easy to hard. “Name: Something” without a line of its own uses the one for “Name”. “Name@xmas” is a holiday category: it turns up in season
   (gsSeason in rules.js), and seldom otherwise. A clue that starts with {flag:jp} shows a picture (pics.js) ---------- */
const KA_CATS=`
# World Capitals | We describe the city. You name it.
This city on the Seine is the capital of France = Paris ~ Marseille; Brussels; Geneva
It’s the capital of Japan = Tokyo ~ Kyoto; Seoul; Osaka
Buckingham Palace is in this capital = London ~ Dublin; Edinburgh; Vienna
This is the capital of New Zealand = Wellington ~ Auckland; Christchurch; Hobart
This African capital is named for U.S. President James Monroe = Monrovia ~ Freetown; Accra; Libreville

# Animal Babies | We name the grown-up. You name the little one.
A baby cat = Kitten ~ Pup; Cub; Calf
A baby kangaroo = Joey ~ Calf; Cub; Foal
A baby goose = Gosling ~ Chick; Duckling; Poult
A baby swan = Cygnet ~ Swanling; Gosling; Squab
It’s a baby platypus or echidna = Puggle ~ Leveret; Joey; Squab

# The Human Body | You brought all the answers with you.
It pumps your blood = Heart ~ Lungs; Liver; Brain
The largest organ, and you’re wearing it = Skin ~ Liver; Lungs; Large intestine
These two organs clean your blood and make urine = Kidneys/kidney ~ Lungs; Tonsils; Adrenals
It’s the longest bone = Femur/thigh bone/thighbone ~ Tibia; Humerus; Spine
This muscle under the lungs pulls air in = Diaphragm ~ Trachea; Deltoid; Pectoral

# Fifty States | Name the state. You have fifty to pick from.
It’s the largest state by area = Alaska ~ Texas; California; Montana
It’s the smallest state = Rhode Island ~ Delaware; Connecticut; Hawaii
Its nickname is the Show-Me State = Missouri ~ Kansas; Tennessee; Oklahoma
This state is made of two peninsulas = Michigan ~ Florida; Alaska; Maryland
It’s the only state that borders just one other state = Maine ~ Florida; Washington; Vermont

# In the Kitchen | Things you’d chop, cook or taste.
You toast this in a toaster = Bread ~ Soup; Butter; Coffee
It’s the main ingredient in guacamole = Avocado/avocados ~ Tomato; Lime; Cucumber
This yellow spice, the priciest in the world, comes from a crocus = Saffron ~ Turmeric; Cumin; Curry powder
This smoky chipotle pepper is a dried one of these = Jalapeno/jalapeño ~ Habanero; Poblano; Serrano
This French phrase means everything chopped and ready before you cook = Mise en place ~ Julienne; Al dente; Sous vide

# Out in Space | Look up. Way up.
It’s the planet we live on = Earth ~ Venus; Mars; Pluto
It’s known as the Red Planet = Mars ~ Venus; Jupiter; Mercury
It’s the largest planet = Jupiter ~ Saturn; Neptune; Uranus
This planet’s day is longer than its year = Venus ~ Mercury; Neptune; Mars
These frozen leftovers past Neptune are in this belt = Kuiper/kuiper belt ~ Asteroid; Van Allen; Oort

# Nursery Rhymes | Finish them, or name who’s in them.
He sat on a wall and had a great fall = Humpty Dumpty/humpty ~ Jack Horner; Old King Cole; Little Boy Blue
Her fleece-covered pet followed her to school = Mary ~ Little Bo Peep; Miss Muffet; Old Mother Hubbard
They went up the hill to fetch a pail of water = Jack and Jill ~ Hansel and Gretel; Peter and Wendy; Bo Peep and Boy Blue
The Grand Old Duke of this city had ten thousand men = York ~ Gloucester; Cornwall; Kent
Every beggar in the rhyme rode if these were horses = Wishes ~ Dishes; Stories; Pennies

# U.S. Presidents | Name the man in the big chair.
He was the first = George Washington/washington ~ John Adams; Thomas Jefferson; Benjamin Franklin
He’s on the penny = Abraham Lincoln/lincoln/abe lincoln ~ George Washington; Thomas Jefferson; Ulysses Grant
He was the only one elected four times = Franklin Roosevelt/fdr/franklin d roosevelt/franklin delano roosevelt/roosevelt ~ Harry Truman; Woodrow Wilson; John Kennedy
He was the first president born a U.S. citizen, and his first language was Dutch = Martin Van Buren/van buren ~ John Tyler; Andrew Jackson; James Monroe
He was president after Lincoln and was impeached = Andrew Johnson ~ Ulysses Grant; Rutherford Hayes; James Buchanan

# Ball Games | If it bounces, rolls or flies, it’s in here.
You shoot this ball through a hoop = Basketball ~ Soccer; Croquet; Volleyball
Knock down ten pins for this = Strike/a strike ~ Spare; Turkey; Grand slam
Love means zero in this sport = Tennis ~ Golf; Badminton; Cricket
The black ball is worth seven in this British table game = Snooker ~ Croquet; Bagatelle; Shuffleboard
It’s the small target ball in bocce = Pallino/jack/boccino ~ Bullseye; Cue ball; Birdie

# Under the Sea | Name the creature. Try not to get wet.
It has eight arms and three hearts = Octopus ~ Jellyfish; Lobster; Sea turtle
It’s the largest animal that ever lived = Blue whale ~ Megalodon; Whale shark; Giant squid
Clownfish live among these stinging creatures = Sea anemones/anemone/anemones/sea anemone ~ Jellyfish; Corals; Sea urchins
In this animal, the father carries the babies = Seahorse/sea horse ~ Dolphin; Sea otter; Penguin
This huge flat fish with “horns” can weigh 5,000 pounds and leaps out of the water = Manta ray/manta ~ Stingray; Sawfish; Skate

# Fairy Tales | Name who or what the story’s about.
She left a glass slipper at the ball = Cinderella ~ Sleeping Beauty; Snow White; Rapunzel
She made herself at home in the three bears’ house = Goldilocks ~ Little Red Riding Hood; Gretel; Snow White
He wouldn’t grow up, and he fought Captain Hook = Peter Pan ~ Pinocchio; Aladdin; Jack
He spun straw into gold and dared you to guess his name = Rumpelstiltskin ~ Tom Thumb; The Big Bad Wolf; Geppetto
In The Snow Queen, a splinter of this turns a boy’s heart cold = Mirror/a mirror/glass ~ Ice; Diamond; Iron

# Tools of the Trade | Name the tool. Please put it back when you’re done.
You drive a nail with this = Hammer ~ Screwdriver; Wrench; Chisel
It has a bubble that shows if a shelf is straight = Level/spirit level ~ Square; Plumb bob; Ruler
A Phillips is one kind = Screwdriver ~ Wrench; Hammer; Saw
This tool cuts threads inside a hole = Tap/taps ~ Die; Reamer; Broach
This instrument measures very small thicknesses with a screw = Micrometer/mic ~ Tape measure; Protractor; Barometer

# Simple Machines | The basic ways to make work easier.
A seesaw is one of these = Lever ~ Pulley; Wedge; Gear
A ramp is this kind of plane = Inclined plane/inclined ~ Level plane; Wedge; Lever
You’d use this wheel and rope to raise a flag = Pulley ~ Lever; Axle; Spring
An axe head is an example of this one = Wedge ~ Lever; Screw; Pulley
This Greek said he could move the world with a lever = Archimedes ~ Euclid; Pythagoras; Aristotle

# Seven Letters | Every answer has exactly seven letters.
It’s what you’re doing right now = Reading ~ Playing; Smiling; Working
It’s the sweet end of a meal = Dessert ~ Dinners; Pudding; Cookies
It falls from the sky with lightning = Thunder ~ Drizzle; Rainbow; Meteors
It’s math with x’s and y’s, and its name is Arabic = Algebra ~ Decimal; Theorem; Integer
It’s a big Spanish treasure ship of the 1500s = Galleon ~ Frigate; Gondola; Steamer

# Rivers | Go with the flow, and name the river.
It flows through the Grand Canyon = Colorado/colorado river ~ Rio Grande; Snake; Arkansas
It runs past St. Louis, Memphis and New Orleans = Mississippi/mississippi river ~ Missouri; Ohio; Tennessee
It flows north through Egypt = Nile/nile river ~ Congo; Jordan; Niger
This river runs through Baghdad = Tigris ~ Euphrates; Jordan; Indus
This river is Europe’s longest = Volga ~ Danube; Rhine; Dnieper

# Around the Farm | Things you’d find past the mailbox.
A male chicken = Rooster ~ Gander; Drake; Hen
A group of cattle = Herd ~ Pack; Gaggle; Colony
Its wool makes sweaters = Sheep ~ Goat; Alpaca; Cow
A young male horse is a colt, and a young female is this = Filly ~ Mare; Ewe; Jenny
When a sow gives birth, she does this = Farrow/farrowing ~ Calve; Foal; Whelp

# Classic Cars | Name the car, or who made it.
Ford’s pony car, launched in 1964 = Mustang/ford mustang ~ Camaro; Thunderbird; Firebird
Its nickname is the Beetle = Volkswagen/vw/volkswagen beetle ~ Mini Cooper; Fiat; Porsche
Henry Ford’s famous car, sold in black = Model T/ford model t ~ Model A; Edsel; Fairlane
This 1955 to 1957 Ford two-seater answered the Corvette = Thunderbird/t-bird ~ Mustang; Fairlane; Falcon
This Ford of 1958 is remembered as a giant flop = Edsel ~ Pinto; Fairlane; Galaxie

# Board Games | We describe it. You name the game.
Pass Go and collect 200 dollars = Monopoly ~ Payday; Risk; Sorry
Was it Colonel Mustard in the library? = Clue/cluedo ~ Risk; Stratego; Battleship
You make crosswords from letter tiles = Scrabble ~ Boggle; Yahtzee; Bananagrams
In chess, the king and rook move together in this = Castling/castle ~ En passant; Fork; Pin
In this ancient game you surround stones on a 19 by 19 board = Go ~ Checkers; Backgammon; Chess

# Money, Money | Who’s on it, who uses it, and what it’s called.
He’s on the one-dollar bill = George Washington/washington ~ Abraham Lincoln; Thomas Jefferson; Alexander Hamilton
This coin is worth ten cents = Dime ~ Nickel; Quarter; Penny
It’s Japan’s money = Yen ~ Yuan; Won; Baht
Salmon P. Chase was on a bill worth this many dollars = 10,000/ten thousand ~ 1,000; 500; 100,000
This country’s money is the forint = Hungary ~ Poland; Romania; Bulgaria

# Musical Instruments | We describe it. You name the instrument.
It has 88 keys = Piano ~ Accordion; Harp; Organ
It’s the smallest instrument in a string quartet = Violin ~ Viola; Cello; Bass
You slide it to change notes = Trombone ~ Trumpet; French horn; Saxophone
Scotland is famous for this one = Bagpipes/bagpipe ~ Accordion; Harp; Banjo
This electronic instrument is played without touching it = Theremin ~ Moog; Vocoder; Ondes

# Weather Report | Bring an umbrella.
A storm with a funnel cloud = Tornado ~ Hurricane; Blizzard; Derecho
It’s frozen rain that can dent a car = Hail ~ Sleet; Snow; Frost
Hurricanes in the western Pacific are called this = Typhoon/typhoons ~ Blizzards; Monsoon; Tsunami
These lines on a weather map join places with the same air pressure = Isobars/isobar ~ Isotherms; Contours; Meridians
The Beaufort scale measures this = Wind/wind speed/wind force ~ Rain; Humidity; Earthquakes

# American History | People and moments from our past.
He said he cannot tell a lie, or so the cherry tree story goes = George Washington/washington ~ Abraham Lincoln; Thomas Jefferson; Paul Revere
The ship that brought the Pilgrims = Mayflower/the mayflower ~ Santa Maria; Speedwell; Constitution
She refused to give up her bus seat in Montgomery = Rosa Parks/parks ~ Harriet Tubman; Coretta Scott King; Sojourner Truth
These 85 essays argued for the Constitution = Federalist Papers/the federalist papers/federalist ~ Articles of Confederation; Bill of Rights; Common Sense
He was president of the Confederacy = Jefferson Davis/davis ~ Robert E. Lee; Alexander Stephens; Stonewall Jackson

# Inventors | We name the invention. You name the inventor.
He’s famous for the light bulb and the phonograph = Thomas Edison/edison ~ Nikola Tesla; Benjamin Franklin; Henry Ford
These brothers flew first at Kitty Hawk = Wright brothers/the wright brothers/wright/orville and wilbur wright ~ Montgolfier brothers; Marx Brothers; Ringling brothers
He patented the telephone in 1876 = Alexander Graham Bell/bell/graham bell ~ Thomas Edison; Samuel Morse; Guglielmo Marconi
He invented dynamite, then left money for prizes = Alfred Nobel/nobel ~ Samuel Colt; Eli Whitney; Joseph Pulitzer
This woman’s 1903 patent was for the windshield wiper = Mary Anderson/anderson ~ Margaret Knight; Josephine Cochrane; Bette Graham

# Shapes and Numbers | Count the sides.
It has three sides = Triangle ~ Square; Pentagon; Cone
It’s a stop sign’s shape = Octagon ~ Hexagon; Pentagon; Circle
It’s the number of sides on a hexagon = Six/6 ~ Five; Eight; Seven
Numbers like pi that can’t be written as a fraction are called this = Irrational ~ Imaginary; Prime; Negative
Each number is the sum of the two before it in this Italian’s sequence = Fibonacci ~ Galileo; Pascal; Euler

# Colors | Every answer is a color, or close to it.
Mix blue and yellow paint for this = Green ~ Purple; Orange; Brown
It’s the color of a ruby = Red ~ Blue; Green; Yellow
Indigo is a shade of this = Blue ~ Red; Green; Gray
This purplish red is the M in a printer’s CMYK = Magenta ~ Maroon; Mauve; Scarlet
This bright green shares its name with a French liqueur = Chartreuse ~ Emerald; Teal; Absinthe

# Birds | Name the bird.
It’s the national bird of the United States = Bald eagle/eagle ~ Turkey; Condor; Osprey
This bird can’t fly but swims in a tuxedo = Penguin ~ Ostrich; Puffin; Emu
It can fly backward = Hummingbird ~ Sparrow; Robin; Woodpecker
This flightless bird is New Zealand’s symbol = Kiwi ~ Emu; Rhea; Cassowary
This seabird has the widest wingspan of any bird = Albatross ~ Condor; Pelican; Frigatebird

# Famous Landmarks | You’ve seen these on postcards.
This iron tower stands in Paris = Eiffel Tower ~ Big Ben; Space Needle; CN Tower
She holds a torch in New York Harbor = Statue of Liberty/lady liberty ~ Mona Lisa; Lady Justice; Joan of Arc
This Italian tower leans = Leaning Tower of Pisa/pisa/tower of pisa ~ Tower of London; Colosseum; Tower of Babel
This temple to Athena stands high above Athens = Parthenon ~ Colosseum; Delphi; Olympia
This fortress and palace of the Moors is in Granada, Spain = Alhambra/the alhambra ~ Alcazar; Sagrada Familia; Escorial

# Snack Time | Don’t play this one hungry.
It pops when you heat it = Popcorn ~ Rice cakes; Peanuts; Granola
These twisted, salty snacks look like knots = Pretzels/pretzel ~ Churros; Crackers; Breadsticks
You dip chips in this tomato and pepper sauce = Salsa ~ Guacamole; Queso; Ranch
This stuffed, folded pastry is an Argentine favorite = Empanada/empanadas ~ Calzone; Samosa; Pierogi
You pop these young green soybeans out of the pod = Edamame ~ Wasabi peas; Mochi; Tempura

# In the Garden | Flowers, dirt and things with roots.
This flower follows the sun and gives us seeds to snack on = Sunflower ~ Poppy; Daisy; Marigold
Bees collect this to make honey = Nectar ~ Pollen; Sap; Dew
Holland is famous for this spring flower = Tulip/tulips ~ Daffodil; Rose; Lily
It’s how plants make food from light = Photosynthesis ~ Pollination; Respiration; Germination
A plant that grows back every year is called this = Perennial ~ Annual; Biennial; Deciduous

# At the Olympics | Rings, rules and record breakers.
There are this many rings in the symbol = Five/5 ~ Six; Four; Seven
Second place wins this color medal = Silver ~ Gold; Bronze; Copper
The Games began in this ancient country = Greece ~ Italy; Egypt; Turkey
This sport combines cross-country skiing and rifle shooting = Biathlon ~ Triathlon; Pentathlon; Nordic combined
The first modern Olympics were held in this year = 1896 ~ 1900; 1888; 1912

# Dinosaurs | Big, old and hard to spell. We’re easy on spelling.
This king had tiny arms = Tyrannosaurus rex/t rex/trex/tyrannosaurus ~ Velociraptor; Stegosaurus; Spinosaurus
It had three horns = Triceratops ~ Brachiosaurus; Stegosaurus; Ankylosaurus
It had plates down its back and spikes on its tail = Stegosaurus ~ Triceratops; Diplodocus; Iguanodon
This long-necked giant’s name means “arm lizard” = Brachiosaurus ~ Brontosaurus; Diplodocus; Allosaurus
This feathered fossil links dinosaurs and birds = Archaeopteryx ~ Pterodactyl; Velociraptor; Microraptor

# Languages | Name the language.
Hola means hello in this one = Spanish ~ Italian; Portuguese; Greek
Bonjour means hello in this one = French ~ Italian; Dutch; Romanian
Most people in Brazil speak this = Portuguese ~ Spanish; Brazilian; French
This language is spoken in Sofia = Bulgarian ~ Turkish; Polish; Greek
This language, spoken in Spain and France, is related to no other = Basque ~ Catalan; Breton; Galician

# On the Road | Buckle up.
This color light means go = Green ~ Yellow; Blue; White
This part lets you stop = Brakes/brake ~ Clutch; Axle; Muffler
This famous road ran from Chicago to Santa Monica = Route 66 ~ Route 1; Interstate 80; Lincoln Highway
This part turns up and down motion into rotation in an engine = Crankshaft ~ Piston; Camshaft; Flywheel
An engine with no spark plugs is named for this German = Rudolf Diesel/diesel ~ Felix Wankel; Nikolaus Otto; Karl Benz

# Bugs | Six legs or more. Shoes ready.
This insect makes honey = Bee/honeybee/bees ~ Wasp; Ant; Butterfly
It lights up summer nights = Firefly/lightning bug/fireflies ~ Dragonfly; Cricket; Moth
This beetle is red with black spots = Ladybug/ladybird ~ Stinkbug; June bug; Weevil
A grub is the young of this kind of insect = Beetle/beetles ~ Moth; Wasp; Cricket
Bees tell each other where flowers are by doing this = Dancing/dance/waggle dance ~ Buzzing; Stinging; Humming

# Shakespeare | His plays, and the people in them.
These two teenagers from Verona fell in love = Romeo and Juliet ~ Antony and Cleopatra; Beatrice and Benedick; Tristan and Isolde
To be or not to be? He asked it = Hamlet ~ Macbeth; Othello; Romeo
Three of these stir a cauldron in Macbeth = Witches/witch ~ Fairies; Ghosts; Kings
This king had three daughters and bad judgment = King Lear/lear ~ Macbeth; Richard III; Henry VIII
Shakespeare’s sonnets have this many lines = 14/fourteen ~ Twelve; Sixteen; Ten

# Elements | We give a clue. You name the element.
H is the symbol for this one = Hydrogen ~ Helium; Mercury; Hafnium
We breathe this one to live = Oxygen ~ Hydrogen; Helium; Carbon
Au is the symbol for this metal = Gold ~ Silver; Aluminum; Copper
This element, W on the table, has the highest melting point of any metal = Tungsten/wolfram ~ Titanium; Iridium; Platinum
This is the only other element that’s liquid at room temperature besides mercury = Bromine ~ Chlorine; Gallium; Iodine

# Holidays | Special days, and the things that go with them.
You carve a pumpkin for this one = Halloween ~ Thanksgiving; Easter; Columbus Day
Turkey is the star of this November day = Thanksgiving ~ Christmas; Veterans Day; Labor Day
A groundhog looks for its shadow in this month = February ~ January; March; April
This Hindu festival of lights comes in fall = Diwali ~ Holi; Vesak; Songkran
This day after Christmas is a holiday in Britain and Canada = Boxing Day ~ Guy Fawkes Day; Twelfth Night; Victoria Day

# Mythology | Gods, heroes and monsters.
He’s king of the Greek gods = Zeus ~ Apollo; Poseidon; Hercules
He’s the Norse god of thunder = Thor ~ Odin; Loki; Mars
She had snakes for hair = Medusa ~ Athena; Hera; Circe
This Norse hall welcomed warriors who died in battle = Valhalla ~ Asgard; Midgard; Olympus
He ferried the dead across the River Styx = Charon ~ Cerberus; Hades; Thanatos

# Sea to Shining Sea | Famous places around the U.S.A.
This orange bridge crosses San Francisco’s bay entrance = Golden Gate Bridge/golden gate ~ Brooklyn Bridge; Bay Bridge; Mackinac Bridge
This park is home to Old Faithful = Yellowstone ~ Yosemite; Glacier; Grand Teton
Four presidents’ faces are carved here = Mount Rushmore/rushmore ~ Stone Mountain; Pikes Peak; Half Dome
The tallest dam in the United States is this one in California = Oroville/oroville dam ~ Shasta; Folsom; Hetch Hetchy
This Oregon-Idaho gorge is deeper than the Grand Canyon = Hells Canyon ~ Columbia Gorge; Royal Gorge; Black Canyon

# Kids’ Books | Name the character or the book.
A wizard with a lightning-shaped scar = Harry Potter ~ Merlin; Percy Jackson; Frodo
Max sails to where these are = The Wild Things/wild things ~ The Lost Boys; The Oompa Loompas; The Dragons
He won’t stop offering you green eggs and ham = Sam-I-Am/sam i am/sam ~ The Grinch; The Cat in the Hat; Horton
This boy digs holes at Camp Green Lake = Stanley Yelnats/stanley ~ Zero; Bradley; Jonas
She wrote The Outsiders as a teenager = S. E. Hinton/hinton/se hinton ~ Judy Blume; Beverly Cleary; Lois Lowry

# Doubles | Every answer says something twice.
It’s a ballerina’s skirt = Tutu ~ Leotard; Pompom; Bonbon
It’s what a train says = Choo-choo/choo choo ~ Beep-beep; Clip-clop; Ding-ding
This bird went extinct on Mauritius in the 1600s = Dodo/dodo bird ~ Emu; Nene; Moa
This African fly carries sleeping sickness = Tsetse/tsetse fly ~ Mosquito; Botfly; Horsefly
This Hawaiian fish is also a word for “strong,” said twice = Mahi-mahi/mahi mahi ~ Wahoo; Ono-ono; Lomi-lomi

# Ships and Boats | If it floats, it counts. If it sank, that counts too.
This ship hit an iceberg in 1912 = Titanic ~ Lusitania; Mayflower; Bismarck
This is the front of a ship = Bow ~ Stern; Keel; Port
It travels under water = Submarine ~ Ferry; Catamaran; Hovercraft
It’s the right side of a ship when you face forward = Starboard ~ Port; Stern; Leeward
This line painted on a ship’s hull shows how low it can safely sit = Plimsoll/plimsoll line ~ Waterline mark; Keel line; Gunwale

# Engineering | How things are built, and why they stay up.
This metal is mostly iron with a little carbon = Steel ~ Aluminum; Bronze; Brass
Current is measured in this unit = Amps/amp/ampere/amperes ~ Volts; Watts; Ohms
This law says voltage equals current times resistance = Ohm’s law/ohms ~ Newton’s law; Hooke’s law; Moore’s law
A material’s stress divided by its strain is this man’s modulus = Young/young’s modulus/youngs ~ Hooke; Poisson; Euler
This tool for a beam shows the bending inside it, along with shear = Moment diagram/moment/bending moment ~ Free body diagram; Phase diagram; Pareto chart

# Computers | Have you tried turning it off and on again?
It has a left and right button and a wheel = Mouse ~ Keyboard; Joystick; Monitor
WWW stands for this = World Wide Web ~ Wide Web Works; World Wireless Web; Web Without Wires
There are this many bits in a byte = Eight/8 ~ Four; Ten; Sixteen
This company’s 1981 “PC” set the standard for personal computers = IBM ~ Apple; Dell; Commodore
Her team found a real moth in a computer, and she helped create COBOL = Grace Hopper/hopper ~ Ada Lovelace; Katherine Johnson; Margaret Hamilton

# Dogs | Name the breed. They’re all good.
This wiener-shaped dog was bred to hunt badgers = Dachshund ~ Basset hound; Corgi; Beagle
This spotted dog rides with firefighters = Dalmatian ~ Great Dane; Pointer; Boxer
Lassie was this breed = Collie/rough collie ~ German shepherd; Golden retriever; Sheltie
Several of these giants have been the tallest dog ever measured. It’s from Germany, despite its name = Great Dane ~ Newfoundland; Mastiff; Saint Bernard
This barkless dog comes from Africa = Basenji ~ Saluki; Rhodesian ridgeback; Greyhound

# At the Movies | Popcorn not included.
This toy cowboy is Buzz Lightyear’s pal = Woody ~ Rex; Mr. Potato Head; Slinky
Follow the yellow brick road to see him = The Wizard of Oz/wizard of oz/the wizard ~ The Tin Man; The Cowardly Lion; Glinda
This 1975 film made people afraid to swim = Jaws ~ Psycho; The Abyss; Piranha
This 1972 movie opens at a wedding, with the father granting favors = The Godfather/godfather ~ Casino; Goodfellas; Scarface
The first word spoken in this 1941 movie is “Rosebud” = Citizen Kane ~ The Maltese Falcon; Sullivan’s Travels; Rebecca

# Mountains | Name the peak or the range.
It’s the tallest mountain above sea level = Mount Everest/everest ~ K2; Denali; Mount Fuji
These mountains run through Colorado = Rocky Mountains/rockies/the rockies ~ Appalachian Mountains; Sierra Nevada; Ozarks
This mountain range runs down South America = Andes/the andes ~ Alps; Himalayas; Pyrenees
This is the highest mountain in Europe, in Russia = Elbrus/mount elbrus ~ Mont Blanc; Matterhorn; Olympus
This is the highest mountain in South America = Aconcagua ~ Chimborazo; Cotopaxi; Huascaran

# Clothes Closet | Name what you’d wear.
It keeps your pants up = Belt ~ Tie; Scarf; Garters
You wear these on your hands in winter = Gloves/mittens ~ Mufflers; Earmuffs; Socks
A Scottish man’s pleated skirt = Kilt ~ Sari; Tartan; Toga
This Japanese robe is tied with an obi = Kimono ~ Sari; Hanbok; Sarong
This checked pattern of broken squares looks like a dog’s bite = Houndstooth ~ Herringbone; Argyle; Paisley

# Fruit Stand | Every answer is a fruit.
One a day keeps the doctor away = Apple ~ Orange; Banana; Pear
It’s dried to make raisins = Grape/grapes ~ Plum; Fig; Cherry
This fruit is dried to make prunes = Plum/plums ~ Fig; Date; Grape
This spiky fruit is so smelly it’s banned on some trains = Durian ~ Mango; Pineapple; Dragon fruit
This is Jamaica’s national fruit, eaten with saltfish = Ackee ~ Lychee; Rambutan; Mangosteen

# Airplanes | The parts, the people and how it stays up there.
It’s the person who flies the plane = Pilot ~ Navigator; Flight attendant; Controller
These stick out on both sides and lift it = Wings/wing ~ Tails; Rudders; Propellers
These hinged parts on the wings’ outer edges make it roll = Ailerons/aileron ~ Rudders; Elevators; Landing gear
This Boeing jet of 1970 was the first jumbo = 747 ~ 707; 737; DC-10
Air speeds up over a curved wing, says this Swiss man’s principle = Bernoulli ~ Euler; Pascal; Newton

# Opposites | We give a word. You give its opposite.
The opposite of hot = Cold ~ Warm; Spicy; Dry
The opposite of ancient = Modern/new ~ Old; Classic; Famous
The opposite of expand = Contract/shrink ~ Stretch; Explode; Enlarge
The opposite of wordy = Terse/concise/succinct/brief ~ Eloquent; Rambling; Vocal
The opposite of zenith = Nadir ~ Apex; Horizon; Vertex

# Bread Basket | Name the bread.
This ring-shaped roll is boiled, then baked = Bagel ~ Croissant; Muffin; English muffin
This flat bread wraps a burrito = Tortilla ~ Pita; Focaccia; Lavash
This long, crusty loaf is French = Baguette ~ Brioche; Croissant; Ciabatta
This Indian flatbread is baked in a tandoor = Naan/nan ~ Pita; Injera; Tortilla
This crusty Italian loaf’s name means “slipper” = Ciabatta ~ Focaccia; Panettone; Grissini

# Famous Firsts | Somebody had to go first. Name who, or what.
He was the first person on the moon = Neil Armstrong/armstrong ~ Buzz Aldrin; John Glenn; Alan Shepard
This was the first state to join the Union = Delaware ~ Pennsylvania; Virginia; Massachusetts
He broke baseball’s color line in 1947 = Jackie Robinson/robinson ~ Willie Mays; Hank Aaron; Satchel Paige
His expedition was the first to sail around the world, though he died on the way = Ferdinand Magellan/magellan ~ Francis Drake; Vasco da Gama; James Cook
She was the first woman elected to Congress, in 1916 = Jeannette Rankin/rankin ~ Shirley Chisholm; Margaret Chase Smith; Frances Perkins

# Baseball | Rules, records and the hometown team.
It’s the number of strikes in an out = Three/3 ~ Two; Four; Nine
You touch all the bases with this hit = Home run/homer ~ Double; Triple; Bunt
The St. Louis team is named for this bird = Cardinal/cardinals ~ Blue Jay; Oriole; Robin
He broke the color line in the American League weeks after Jackie Robinson = Larry Doby/doby ~ Satchel Paige; Roy Campanella; Willie Mays
This pitcher has the most wins ever, 511 = Cy Young/young ~ Walter Johnson; Nolan Ryan; Warren Spahn

# Countries | Name the country.
It’s shaped like a boot = Italy ~ Greece; Spain; Portugal
It’s the largest country by area = Russia ~ Canada; China; United States
The Great Wall is here = China ~ Mongolia; Japan; India
This African country is completely surrounded by South Africa = Lesotho ~ Eswatini; Botswana; Malawi
This country has the most islands, over 200,000 = Sweden ~ Indonesia; Philippines; Greece

# Islands | Land with water on every side.
Honolulu is on this island = Oahu ~ Maui; Kauai; Molokai
This big island off Africa is home to lemurs = Madagascar ~ Zanzibar; Mauritius; Sri Lanka
It’s the world’s largest island that isn’t a continent = Greenland ~ Iceland; Borneo; Madagascar
This island is split between Haiti and the Dominican Republic = Hispaniola ~ Cuba; Puerto Rico; Jamaica
This is the second largest island in the world = New Guinea/papua new guinea ~ Borneo; Madagascar; Sumatra

# Cheese, Please | Name the cheese. No crackers provided.
This cheese has holes = Swiss ~ Cheddar; Brie; Provolone
This soft white cheese tops most pizzas = Mozzarella ~ Parmesan; Ricotta; Brie
This crumbly cheese goes in a Greek salad = Feta ~ Parmesan; Gouda; Asiago
This cheese from Cyprus is grilled because it won’t melt = Halloumi ~ Paneer; Manouri; Kasseri
This smelly veined cheese is French and aged in caves = Roquefort ~ Brie; Gorgonzola; Camembert

# Say It in Spanish | We say it in English. You say it in Spanish.
Uno, dos, this = Tres/three ~ Cuatro; Cinco; Seis
It means thank you = Gracias ~ Por favor; De nada; Adiós
It’s the word for water = Agua ~ Leche; Jugo; Fuego
It’s the word for Thursday = Jueves ~ Martes; Viernes; Lunes
It’s the word for spoon = Cuchara ~ Cuchillo; Tenedor; Plato

# Measuring Up | How big, how long and how much.
There are twelve inches in one = Foot/a foot ~ Yard; Meter; Hand
There are this many ounces in a pound = Sixteen/16 ~ Twelve; Eight; Thirty-two
There are this many feet in a mile = 5,280/5280 ~ 1,760; 2,000; 6,000
A furlong is this fraction of a mile = An eighth/eighth/one eighth/1/8 ~ A fourth; A tenth; A half
Fahrenheit and Celsius match at this many degrees below zero = 40/forty ~ 32; 20; 100

# Rock and Roll | Name the singer, the band or the song.
This king lived at Graceland = Elvis Presley/elvis ~ Buddy Holly; Chuck Berry; Jerry Lee Lewis
John, Paul, George and Ringo = The Beatles/beatles ~ The Monkees; The Beach Boys; The Who
Mick Jagger sings for this band = The Rolling Stones/rolling stones/stones ~ The Who; Led Zeppelin; The Kinks
The 1959 plane crash that killed Buddy Holly and Ritchie Valens also killed him = The Big Bopper/big bopper/j p richardson ~ Eddie Cochran; Gene Vincent; Bobby Darin
It was the Beatles’ first album, in 1963 = Please Please Me ~ Help!; Revolver; Rubber Soul

# Cartoon Animals | They talk, they trip, and they never age.
This animal is what Bugs Bunny is = Rabbit/bunny ~ Squirrel; Mouse; Fox
Tom the cat chases this mouse = Jerry ~ Mickey; Speedy; Stuart
He’s a very big, clumsy dog who solves mysteries and loves snacks = Scooby-Doo/scooby ~ Pluto; Snoopy; Clifford
This moose lives in Frostbite Falls = Bullwinkle ~ Morocco Mole; Marmaduke; Chilly Willy
Pepé Le Pew is this animal = Skunk ~ Badger; Cat; Raccoon

# Fast Food | We describe it. You name the chain or the order.
It’s the restaurant with the Golden Arches = McDonald’s ~ Wendy’s; Arby’s; Sonic
This chain’s chicken sandwich comes with a day off every Sunday = Chick-fil-A ~ Popeyes; KFC; Zaxby’s
The Whopper comes from here = Burger King ~ Hardee’s; Wendy’s; Whataburger
This chain’s name sounds like R. B., for the Raffel brothers = Arby’s/arbys ~ Hardee’s; Whataburger; Culver’s
Before it was Burger King, it was Insta-Burger King in this state = Florida ~ California; Texas; Ohio

# Coins and Bills | Check your pockets for hints.
It’s worth five cents = Nickel ~ Dime; Penny; Quarter
Four of these make a dollar = Quarters/quarter ~ Dimes; Nickels; Half dollars
Thomas Jefferson is on this rarely seen bill = Two-dollar bill/two dollar/2 dollar bill/two ~ Five-dollar bill; Twenty-dollar bill; Fifty-dollar bill
This building is on the back of the nickel = Monticello ~ Mount Vernon; White House; Independence Hall
He’s on the fifty-dollar bill = Ulysses Grant/grant/ulysses s grant ~ Andrew Jackson; Benjamin Franklin; Alexander Hamilton

# Spiders and Snakes | Eight legs or none. Nothing in between.
A spider spins this to catch its dinner = Web ~ Net; Cocoon; Nest
You’ll hear this snake’s tail before you see it = Rattlesnake/rattler ~ Cobra; Copperhead; Garter snake
This spider has a red hourglass on its belly = Black widow ~ Brown recluse; Tarantula; Wolf spider
Spider silk comes from this body part = Spinneret/spinnerets ~ Fangs; Pedipalps; Thorax
A person who studies snakes and lizards is this = Herpetologist ~ Entomologist; Ornithologist; Arachnologist

# Superheroes | Name who’s behind the mask, or the mask.
He was bitten by a radioactive spider = Spider-Man/peter parker ~ Ant-Man; Venom; Daredevil
This hero is faster than a speeding bullet = Superman/clark kent ~ Thor; Captain Marvel; Green Lantern
He’s Batman’s sidekick = Robin ~ Alfred; Bucky; Kato
Clark Kent works for this newspaper = Daily Planet/the daily planet ~ Daily Bugle; Gotham Gazette; Metropolis Star
Superman’s home planet = Krypton ~ Asgard; Vulcan; Oa

# In the Toolbox | Things Dad can never find.
You turn a bolt with this = Wrench/spanner ~ Pliers; Chisel; File
You cut wood with this toothed blade = Saw ~ Plane; Rasp; Snips
It pulls out of its case and tells you how long something is = Tape measure/measuring tape ~ Level; Square; Caliper
This sliding tool measures inside, outside and depth = Caliper/calipers ~ Micrometer; Square; Protractor
You sharpen a chisel on this stone = Whetstone/oilstone/waterstone ~ Flagstone; Limestone; Soapstone

# Breakfast Time | The most important category of the day.
You pour this sticky stuff on pancakes = Syrup/maple syrup ~ Honey butter; Molasses; Gravy
It’s bread dipped in egg and fried = French toast ~ Eggs Benedict; Crepes; Texas toast
Grits are made from this grain = Corn/hominy ~ Wheat; Oats; Rice
This Swiss oat, nut and fruit cereal was invented by a doctor = Muesli ~ Granola; Porridge; Farina
This smoked, split herring is an old British breakfast = Kipper/kippers ~ Haddock; Sardine; Anchovy

# Baby Shower | Words for the smallest people in the room.
It’s a word for three babies born together = Triplets ~ Twins; Quads; Trio
Babies chew on this when their gums hurt = Teething ring/teether ~ Rattle; Bottle; Blanket
The stork is a bird that supposedly brings these = Babies/baby ~ Storms; Money; Letters
Dr. Spock’s famous baby book came out in this year = 1946 ~ 1960; 1935; 1972
A newborn is scored on this scale one minute after birth = Apgar ~ Glasgow; Bristol; Mohs

# Weather Words | We describe it. You give the word for it.
It’s what you call no rain for a very long time = Drought ~ Monsoon; Heat dome; Front
The calm center of a hurricane = Eye ~ Wall; Heart; Core
It’s the scale that measures tornado damage = Enhanced Fujita scale/fujita scale/ef scale/fujita/f scale ~ Richter scale; Saffir-Simpson scale; Beaufort scale
This word for a warm dry wind comes down the east side of the Rockies = Chinook ~ Sirocco; Mistral; Monsoon
This is rain that dries up before it reaches the ground = Virga ~ Graupel; Sleet; Derecho

# Name That Sport | We describe it. You name the sport.
You need a puck and a stick for this one = Hockey/ice hockey ~ Lacrosse; Curling; Ringette
A birdie goes over the net in this one = Badminton ~ Tennis; Pickleball; Volleyball
Players hit with a dill-sounding paddle on a small court = Pickleball ~ Ping-Pong; Racquetball; Squash
This sport uses a foil, an épée or a saber = Fencing ~ Archery; Kendo; Javelin
This Scottish event has people toss this huge pole = Caber ~ Lance; Shot put; Discus

# The Solar System | Our own little neighborhood.
It’s the star at the center of it = The sun/sun ~ Polaris; Sirius; Alpha Centauri
This planet is famous for its rings = Saturn ~ Mars; Venus; Jupiter
Earth has only one of these = Moon ~ Ring; Pole; Ocean
This planet spins on its side = Uranus ~ Neptune; Mars; Mercury
This moon of Jupiter is bigger than Mercury = Ganymede ~ Titan; Europa; Callisto

# Famous Pairs | We name one. You name the other.
Peanut butter’s partner = Jelly/jam ~ Bread; Honey; Banana
Salt’s partner = Pepper ~ Sugar; Vinegar; Ketchup
Bonnie’s partner in crime = Clyde/clyde barrow ~ Dillinger; Capone; Jesse
Rodgers wrote Oklahoma! with him = Hammerstein/oscar hammerstein ~ Hart; Gershwin; Berlin
Gilbert wrote The Pirates of Penzance with him = Sullivan/arthur sullivan ~ Lloyd Webber; Rice; Offenbach

# Dogs and Cats | Can’t we all get along?
It’s the sound of a happy cat = Purr/purring ~ Hiss; Growl; Chirp
This hairless cat has an Egyptian name = Sphynx/sphinx ~ Siamese; Persian; Bengal
This cat breed from the Pine Tree State is huge = Maine Coon ~ Ragdoll; Himalayan; Norwegian Forest
This blue-tongued dog is from China = Chow Chow/chow ~ Shih Tzu; Pug; Akita
This cat’s curly coat and big ears come from Devon = Devon Rex/rex ~ Cornish Pixie; Selkirk; Sphynx

# At the Circus | Step right up!
He’s funny and has a big red nose = Clown ~ Mime; Acrobat; Barker
They swing high above the crowd = Trapeze artists/trapeze/acrobats ~ Jugglers; Fire eaters; Contortionists
The person in charge wears a top hat and red coat = Ringmaster ~ Lion tamer; Magician; Strongman
It’s an old word for a traveling zoo = Menagerie ~ Aviary; Terrarium; Kennel
This family of tightrope walkers used no net = Wallendas/flying wallendas/wallenda ~ Ringlings; Zacchinis; Cristianis

# Under Construction | Pardon our dust.
This truck has a big rolling barrel of wet stuff = Cement mixer/concrete mixer/cement truck/concrete truck ~ Dump truck; Bulldozer; Steamroller
You wear this on your head at a job site = Hard hat/helmet ~ Goggles; Beanie; Visor
Drywall is made mostly of this soft mineral = Gypsum ~ Limestone; Talc; Chalk
Steel bars like this make concrete stronger = Rebar ~ Lath; Conduit; Angle iron
Concrete gets hard by this chemical reaction with water = Hydration ~ Oxidation; Evaporation; Combustion

# Electricity | This one could shock you.
It’s what you flip to turn on a light = Switch/light switch ~ Fuse; Outlet; Plug
Franklin flew this in a thunderstorm = Kite ~ Balloon; Flag; Glider
Most U.S. wall outlets supply about this many volts = 120/110 ~ 240; 60; 12
Resistance is measured in this unit = Ohms/ohm ~ Volts; Watts; Farads
This man’s law says the currents into a junction equal those going out = Kirchhoff ~ Faraday; Coulomb; Ampere

# Science Class | There will be a quiz. This is it.
Water turns into this when it freezes = Ice ~ Steam; Frost; Sleet
It’s the force that pulls you toward the ground = Gravity ~ Friction; Magnetism; Inertia
H2O is the formula for this = Water ~ Salt; Air; Bleach
This part of an atom has a negative charge = Electron/electrons ~ Proton; Neutron; Quark
This scientist showed that bacteria spoil milk, and heat stops it = Louis Pasteur/pasteur ~ Robert Koch; Joseph Lister; Edward Jenner

# Math Class | Show your work. Just kidding.
It’s seven times eight = 56/fifty six ~ 54; 63; 48
A right angle has this many degrees = 90/ninety ~ 180; 60; 45
It’s the top number of a fraction = Numerator ~ Denominator; Divisor; Remainder
It’s the number that shows up most often in a list = Mode ~ Range; Mean; Product
It’s the slope of a flat line = Zero/0 ~ One; Infinity; Undefined

# The Old West | This category’s big enough for all of us.
A cowboy rides on this leather seat = Saddle ~ Stirrup; Bridle; Wagon
These fast mail riders lasted only about 18 months = Pony Express ~ Wells Fargo; Rough Riders; Texas Rangers
The shootout in Tombstone happened at this corral = O.K. Corral/ok corral ~ Dodge City Corral; Longhorn Corral; Boot Hill
Wyatt Earp and Bat Masterson kept the law in this Kansas cow town = Dodge City/dodge ~ Abilene; Wichita; Topeka
This 1862 law gave settlers 160 acres = Homestead Act/homestead ~ Dawes Act; Morrill Act; Kansas-Nebraska Act

# Ancient Egypt | Tombs, gods and a very long river.
Kings were buried inside these pointed tombs = Pyramids/pyramid ~ Temples; Obelisks; Ziggurats
A wrapped-up body is called this = Mummy ~ Pharaoh; Sphinx; Scarab
He’s the boy king whose tomb was found in 1922 = King Tut/tutankhamun/tut ~ Ramses; Cheops; Akhenaten
This stone, found in 1799, let us read hieroglyphics = Rosetta Stone/rosetta ~ Blarney Stone; Palermo Stone; Stone of Scone
This god of the dead has a jackal’s head = Anubis ~ Osiris; Horus; Ra

# The Middle Ages | Not a joke about anybody’s birthday.
Knights wore a suit of this = Armor ~ Silk; Wool; Bark
Water around a castle is called this = Moat ~ Drawbridge; Keep; Dungeon
King Arthur’s knights sat at one with this shape = Round/circle/round table ~ Square; Long; Oval
A knight in training, after being a page, was one of these = Squire ~ Vassal; Serf; Herald
She led French armies and was burned in 1431 = Joan of Arc ~ Eleanor of Aquitaine; Catherine de Medici; Isabella

# Fish Stories | The ones that got away, and some that were made up.
This cartoon clownfish got lost = Nemo ~ Dory; Flounder; Bruce
This fish swims upstream to lay its eggs = Salmon ~ Cod; Halibut; Swordfish
Herman Melville’s white whale = Moby Dick ~ Shamu; Willy; Monstro
This fish puffs up when it’s scared = Pufferfish/puffer/blowfish ~ Angelfish; Piranha; Grouper
Fish breathe with gills, but this African fish can breathe air = Lungfish ~ Catfish; Swordfish; Tuna

# TV Classics | From back when you had to get up to change the channel.
The Bradys had this many kids = Six ~ Five; Eight; Four
Seven castaways were stuck on this man’s island = Gilligan ~ The Skipper; The Professor; Mr. Howell
Lucy’s husband on I Love Lucy = Ricky/ricky ricardo/desi arnaz ~ Fred; Ralph; Rob
“Who shot J.R.?” was about this show = Dallas ~ Dynasty; Knots Landing; Falcon Crest
Andy Griffith was sheriff of this town = Mayberry ~ Hooterville; Mayfield; Petticoat Junction

# Toys and Games | Things you’ve stepped on in the dark.
These snap-together plastic bricks come from Denmark = LEGO/legos ~ Playmobil; Lincoln Logs; Tinkertoys
You twist this colorful cube until every side matches = Rubik’s Cube/rubiks cube ~ Simon; Tetris; Jenga
This doll came out in 1959 and has had more than 200 careers = Barbie ~ Raggedy Ann; Cabbage Patch; Polly Pocket
You crack a secret code of colored pegs in this game = Mastermind ~ Battleship; Stratego; Othello
This building set with metal beams and tiny bolts came out in 1913 = Erector Set/erector ~ Lincoln Logs; Tinkertoys; Playmobil

# On the Table | Setting it, and what’s on it.
It’s dinner, and this goes on the left side of the plate = Fork ~ Knife; Spoon; Glass
It’s the Italian word for ice cream = Gelato ~ Sorbet; Spumoni; Affogato
Sushi comes from this country = Japan ~ China; Thailand; Vietnam
This long-grain rice from India has a name that means “fragrant” = Basmati ~ Arborio; Jasmine; Paella
This golden spice in curry and mustard stains everything yellow = Turmeric ~ Saffron; Paprika; Cumin

# Vegetables | Eat them before dessert.
This orange root is supposedly good for your eyes = Carrot ~ Yam; Beet; Pumpkin
You carve this one in October = Pumpkin ~ Turnip greens; Eggplant; Squash blossom
This one makes you cry when you cut it = Onion ~ Garlic; Radish; Leek
The British call this purple vegetable an aubergine = Eggplant ~ Beet; Radish; Turnip
This swollen-stemmed vegetable’s name is German for “cabbage turnip” = Kohlrabi ~ Rutabaga; Celeriac; Jicama

# Candy Counter | Name the candy.
These candies say “S” = Skittles ~ M&M’s; Smarties; Starburst
This candy bar snaps into four wafer fingers = Kit Kat ~ Twix; Hershey’s; Snickers
These marshmallow chicks show up at Easter = Peeps ~ Circus Peanuts; Moon Pies; Mallow Cups
This candy bar was named for a horse the Mars family loved = Snickers ~ Milky Way; Twix; Three Musketeers
This Halloween candy was first sold as “Chicken Feed” = Candy corn ~ Circus peanuts; Smarties; Taffy

# Hair Today | Cuts, curls and what’s gone tomorrow.
It’s what’s missing when you’re bald = Hair ~ Eyebrows; Teeth; Freckles
A style with hair tied high behind the head like a horse = Ponytail ~ Bun; Braid; Pigtails
You weave three strands together for this = Braid/plait ~ Bob; Perm; Bangs
This protein makes hair and fingernails = Keratin ~ Collagen; Melanin; Elastin
This word for side whiskers comes from a Civil War general’s name = Sideburns ~ Muttonchops; Goatee; Van Dyke

# The Letter Q | Every answer starts with Q.
She sits on a throne = Queen ~ Quaker; Quest; Quill
It’s a warm blanket sewn from patches = Quilt ~ Quiver; Quartz; Quarry
A duck says this = Quack ~ Quip; Quiet; Quake
It’s a tough spot with no good way out = Quandary ~ Quarrel; Quorum; Quirk
It’s 24 or 25 sheets of paper = Quire ~ Quill; Quorum; Quarto

# Starts With Z | Every answer starts with Z.
It’s a horse with stripes = Zebra ~ Zebu; Zorse; Zorilla
It keeps your jacket closed = Zipper ~ Zigzag; Zinger; Zest
It’s nothing at all = Zero/zip/zilch ~ Zone; Zeal; Zeta
This is the sky’s highest point, right overhead = Zenith ~ Zodiac; Zone; Zephyr
This gentle west wind was a Greek god = Zephyr ~ Zeus; Zenith; Zither

# Four Letters | Every answer has four letters. Clean ones.
It’s the opposite of push = Pull ~ Drag; Lift; Move
It’s what a bird builds = Nest ~ Tree; Cage; Cave
You do this with a book = Read ~ Bind; Sell; Open
It’s a wild animal’s den = Lair ~ Cave; Nest; Barn
It’s an old stringed instrument shaped like half a pear = Lute ~ Harp; Oboe; Gong

# Rhymes With Cat | Every answer rhymes with cat.
You swing it at a ball = Bat ~ Mat; Vat; Hat
You wear it on your head = Hat ~ Mat; Gnat; Bat
It’s a tiny flying pest = Gnat ~ Bat; Rat; Splat
It’s a big tub for making wine or dye = Vat ~ Slat; Brat; Rat
Old-time gentlemen buttoned this over each shoe = Spat/spats ~ Cravat; Slat; Brat

# Body Parts Say What | Name the body part.
You hear with these = Ears/ear ~ Eyes; Elbows; Gums
You have ten of these on your feet = Toes ~ Heels; Nails; Arches
It joins your upper and lower arm = Elbow ~ Wrist; Shoulder; Knuckle
This flap keeps food out of your windpipe = Epiglottis ~ Uvula; Larynx; Tonsil
It’s the hardest thing in your body = Tooth enamel/enamel/teeth ~ Skull; Femur; Fingernail

# Doctor, Doctor | We describe the job. You name the doctor.
This doctor takes care of your teeth = Dentist ~ Podiatrist; Optometrist; Surgeon
This doctor takes care of kids = Pediatrician ~ Podiatrist; Obstetrician; Radiologist
This doctor treats hearts = Cardiologist ~ Neurologist; Oncologist; Urologist
This doctor treats cancer = Oncologist ~ Urologist; Allergist; Internist
This doctor puts you to sleep for surgery = Anesthesiologist ~ Psychiatrist; Pulmonologist; Hematologist

# Commanders in Chief | Name the president.
He was president during the Civil War = Abraham Lincoln/lincoln ~ Ulysses Grant; Andrew Johnson; James Buchanan
This actor was president in the 1980s = Ronald Reagan/reagan ~ Jimmy Carter; Gerald Ford; George Bush
Teddy bears are named for him = Theodore Roosevelt/teddy roosevelt/roosevelt ~ William Taft; Calvin Coolidge; Grover Cleveland
He was president for the Louisiana Purchase = Thomas Jefferson/jefferson ~ James Madison; John Adams; James Monroe
This president was shot in 1901, making Teddy Roosevelt president = William McKinley/mckinley ~ James Garfield; Chester Arthur; Benjamin Harrison

# State Nicknames | We give the nickname. You name the state.
It’s the Lone Star State = Texas ~ Oklahoma; Arizona; Nevada
It’s the Sunshine State = Florida ~ California; Hawaii; Arizona
It’s the Land of Lincoln = Illinois ~ Kentucky; Indiana; Iowa
It’s the Volunteer State = Tennessee ~ Kentucky; Virginia; Georgia
It’s the Nutmeg State = Connecticut ~ Vermont; Delaware; New Jersey

# City Nicknames | We give the nickname. You name the city.
It’s the Big Apple = New York/new york city/nyc ~ Los Angeles; Boston; Washington
It’s the Windy City = Chicago ~ Cleveland; Dallas; Buffalo
It’s the Big Easy = New Orleans ~ Miami; Memphis; Savannah
It’s the Mile High City = Denver ~ Albuquerque; Salt Lake City; Boulder
It’s the Queen City on the Ohio River = Cincinnati ~ Louisville; Pittsburgh; Evansville

# U.S. Cities | Name the city.
Hollywood is part of this city = Los Angeles/la ~ San Diego; Las Vegas; San Francisco
The Space Needle is here = Seattle ~ Portland; Denver; Vancouver
This Nevada city never sleeps, and neither do its slot machines = Las Vegas/vegas ~ Reno; Carson City; Atlantic City
Its claim to the most bridges in the world is probably a myth. Maybe it used up all that metal naming its athletic team = Pittsburgh ~ Portland; Saint Louis; Cincinnati
This oldest city in the U.S. was founded by Spain in 1565 = Saint Augustine/st augustine ~ Santa Fe; Jamestown; Pensacola

# Flags | Stars, stripes and leaves.
There are this many stars on the U.S. flag = 50/fifty ~ 48; 13; 52
There are this many stripes on the U.S. flag = 13/thirteen ~ 12; 15; 50
A maple leaf is on this country’s flag = Canada ~ Switzerland; Austria; Denmark
This country’s flag has a cedar tree = Lebanon ~ Cyprus; Syria; Jordan
It’s the only country whose flag isn’t a rectangle or square = Nepal ~ Bhutan; Switzerland; Vatican City

# Dances | You don’t have to do them. You can, though.
You need a pole to go under in this one = Limbo ~ Conga; Hustle; Twist
Chubby Checker had everybody doing this in 1960 = The Twist/twist ~ The Hustle; The Swim; The Jerk
Ballerinas dance on the tips of these = Toes ~ Heels; Hands; Knees
People once said this fast Italian dance could cure a spider’s bite = Tarantella ~ Mazurka; Csardas; Bolero
This Israeli circle dance is done at weddings = Hora/the hora ~ Mazurka; Bolero; Kazachok

# On the Farm Again | More from past the mailbox.
It pulls a plow and is often green or red = Tractor ~ Combine; Baler; Wagon
Cows give us this to drink = Milk ~ Whey; Butter; Cider
You gather these from the henhouse = Eggs ~ Feathers; Chicks; Straw
This bird keeps watch and honks at strangers = Goose/geese ~ Turkey; Peacock; Duck
Cows have this many stomach chambers = Four/4 ~ Two; Three; Five

# Trees | This one’s got roots.
Acorns fall from this one = Oak ~ Maple; Elm; Ash
We get syrup from this one = Maple/sugar maple ~ Birch; Pine; Hickory
It’s the tallest kind of tree = Redwood/coast redwood/sequoia ~ Douglas fir; Spruce; Cottonwood
The soft inner layer that makes new wood is called this = Cambium ~ Xylem; Heartwood; Pith
This tree’s bark gave us aspirin = Willow ~ Birch; Aspen; Elm

# Gems and Rocks | Some cost a fortune, and some are in your shoe.
It’s the birthstone for April, and many engagement rings = Diamond ~ Ruby; Opal; Pearl
This red gem was in Dorothy’s movie slippers = Ruby ~ Garnet; Sapphire; Topaz
An oyster makes this = Pearl ~ Coral; Amber; Opal
This rock is so full of air it floats = Pumice ~ Granite; Slate; Shale
Rubies and sapphires are both this mineral = Corundum ~ Beryl; Quartz; Garnet

# Volcanoes and Earthquakes | The ground’s not as steady as it looks.
Hot melted rock coming out of a volcano = Lava ~ Ash; Magma; Steam
Melted rock while it’s still underground = Magma ~ Lava; Mantle; Obsidian
This Washington volcano erupted in 1980 = Mount St. Helens/mount saint helens/st helens ~ Mount Rainier; Mount Hood; Mount Baker
It buried Pompeii = Mount Vesuvius/vesuvius ~ Mount Etna; Krakatoa; Stromboli
This volcano in Sicily is Europe’s most active = Etna/mount etna ~ Stromboli; Hekla; Olympus

# Oceans and Seas | Big water. Name it.
It’s the biggest ocean = Pacific ~ Atlantic; Indian; Arctic
Florida has this gulf on its west side = Gulf of Mexico/gulf of america/mexico ~ Gulf of Alaska; Persian Gulf; Hudson Bay
You can float easily in this salty one = Dead Sea ~ Red Sea; Black Sea; North Sea
This sea has no shores at all = Sargasso/sargasso sea ~ Caspian; Coral; Aral
This strait separates Alaska and Russia = Bering/bering strait ~ Hudson; Magellan; Davis

# Movies of the Eighties | Be kind, and rewind.
Marty McFly drives through time in this film = Back to the Future ~ The Goonies; WarGames; Short Circuit
Who you gonna call? = Ghostbusters ~ Gremlins; The Lost Boys; Beetlejuice
A little alien wants to phone home in this one = E.T./et ~ Cocoon; Alien; Starman
Daniel learns to wax on and wax off here = The Karate Kid/karate kid ~ Rocky; Kickboxer; Bloodsport
Matthew Broderick starts a nuclear countdown in this 1983 movie = WarGames/war games ~ Real Genius; Project X; Short Circuit

# Disney Movies | Name the movie or who’s in it.
She has very long hair and lives in a tower = Rapunzel ~ Aurora; Merida; Ariel
This elephant’s ears let him fly = Dumbo ~ Babar; Horton; Tantor
A snowman named Olaf is in this one = Frozen ~ Brave; Moana; Tangled
This cricket sings “When You Wish Upon a Star” = Jiminy Cricket/jiminy ~ Timothy Mouse; Sebastian; Gus
This 1959 film’s villain is Maleficent = Sleeping Beauty ~ Cinderella; Snow White; The Black Cauldron

# Wizards and Hobbits | Long beards, big feet.
It’s Harry Potter’s school = Hogwarts ~ Durmstrang; Narnia; Beauxbatons
Harry’s pet owl = Hedwig ~ Errol; Crookshanks; Scabbers
He’s the hobbit who carries the ring to Mordor = Frodo/frodo baggins ~ Bilbo; Samwise; Pippin
This is the name of Gandalf’s horse = Shadowfax ~ Bill; Brego; Asfaloth
Voldemort hid pieces of his soul in these = Horcruxes/horcrux ~ Hallows; Portkeys; Pensieves

# Musical Terms | Words you’d hear at rehearsal.
It’s the person who waves a baton at an orchestra = Conductor ~ Concertmaster; Composer; Tenor
A group of four singers = Quartet ~ Trio; Quintet; Duo
It’s the highest female singing voice = Soprano ~ Alto; Tenor; Mezzo
To play short and choppy notes is this = Staccato ~ Legato; Vibrato; Forte
This Italian word means as slow as can be, slower than adagio = Largo/grave/larghissimo ~ Allegro; Presto; Andante

# Country Music | Trucks, trains and heartbreak.
He walked the line in black = Johnny Cash ~ Merle Haggard; Waylon Jennings; Hank Williams
She wrote and sang Jolene = Dolly Parton ~ Loretta Lynn; Tammy Wynette; Reba McEntire
This braided singer was always on the road again = Willie Nelson ~ Kris Kristofferson; Charlie Daniels; Kenny Rogers
Garth Brooks has friends in these = Low places ~ High places; Old houses; Small towns
This family from Virginia recorded “Can the Circle Be Unbroken” in 1935 = Carter Family/carter/the carter family ~ The Judds; The Stanleys; The Monroes

# Football | The kind with helmets.
A touchdown is worth this many points = Six ~ Seven; Three; Five
He throws the ball on most passing plays = Quarterback/qb ~ Kicker; Tight end; Halfback
A field goal is worth this many points = Three ~ Two; Six; One
This is the penalty, in yards, for holding = Ten/10 ~ Five; Fifteen; Twenty
This trophy goes to the best college player = Heisman/heisman trophy ~ Lombardi; Butkus; Outland

# Basketball | Points, players and legends.
A shot from way outside is worth this = Three/three points ~ Two; Four; Five
You must do this with the ball while you walk = Dribble/bounce it ~ Pass; Pivot; Palm
A team has this many players on the court = Five ~ Six; Seven; Nine
This is how high a basketball hoop is, in feet = Ten/10 ~ Eleven; Nine; Twelve
This team has won the most NBA titles = Boston Celtics/celtics/boston ~ Los Angeles Lakers; Chicago Bulls; Golden State Warriors

# Around the World in Food | We name the dish. You name where it’s from.
Tacos come from this country = Mexico ~ Spain; Cuba; Peru
Pizza as we know it began in this Italian city = Naples ~ Rome; Venice; Milan
Kimchi is a favorite here = Korea/south korea ~ Japan; Thailand; Malaysia
This beet soup is Ukraine’s favorite = Borscht/borsch ~ Goulash; Gazpacho; Solyanka
This raw fish “cooked” in lime juice is Peru’s national dish = Ceviche ~ Poke; Sashimi; Escabeche

# Clocks and Calendars | No time like the present.
There are this many minutes in an hour = 60/sixty ~ 100; 30; 90
There are this many weeks in a year = 52/fifty two ~ 48; 50; 54
It’s the month with Thanksgiving = November ~ October; December; September
This word means a day added to the calendar, as in a leap day = Intercalary ~ Solstice; Equinox; Fortnight
This many seconds are in an hour = 3,600/3600/thirty six hundred ~ 6,000; 1,440; 2,400

# Trains and Trucks | Things that need a lot of room to stop.
Smoke comes out of this on a steam engine = Smokestack/stack/chimney ~ Firebox; Boiler; Whistle
It used to be the last car on a freight train = Caboose ~ Tender; Boxcar; Sleeper
An 18-wheeler runs on this fuel = Diesel ~ Propane; Ethanol; Kerosene
This railroad man died at the throttle in 1900 and got a song about it = Casey Jones ~ John Henry; Jesse James; Boxcar Willie
The British call a railroad tie this = Sleeper ~ Trestle; Ballast; Gauge

# Inventions and Machines | Somebody had a very good idea.
It keeps your food cold = Refrigerator/fridge/icebox ~ Dishwasher; Thermos; Cooler
Otis made these safe to ride = Elevators/elevator ~ Escalators; Trains; Bicycles
Henry Ford sped up car making with this moving line = Assembly line ~ Clothesline; Pipeline; Chow line
James Hargreaves’s spinning machine had this girl’s name = Jenny/spinning jenny ~ Molly; Betty; Polly
This French loom of 1804 ran on punched cards = Jacquard/jacquard loom ~ Arkwright; Cartwright; Crompton

# Robots and Space Travel | Real ones and movie ones.
This Star Wars droid beeps instead of talks = R2-D2/r2d2 ~ C-3PO; BB-8; K-2SO
He was the first American in orbit = John Glenn/glenn ~ Alan Shepard; Neil Armstrong; Buzz Aldrin
It’s the space station that’s been lived in since 2000 = International Space Station/iss ~ Mir; Skylab; Tiangong
This Czech play of 1920 gave us the word “robot” = R.U.R./rur ~ Metropolis; Faust; Frankenstein
This moon of Saturn got a visit from the Huygens probe = Titan ~ Europa; Io; Enceladus

# Finish the Saying | We start it. You finish it.
An apple a day keeps this person away = Doctor/the doctor ~ Teacher; Dentist; Lawyer
The early bird gets this = Worm/the worm ~ Seed; Nest; Crumb
Don’t put all your eggs in one of these = Basket ~ Bucket; Bowl; Carton
Fools rush in where these fear to tread = Angels/angel ~ Wise men; Kings; Cowards
He wrote that the best-laid schemes of mice and men often go wrong = Robert Burns/burns ~ Walter Scott; William Wordsworth; Lord Byron

# How Many | Every answer is a number.
Legs on a spider = Eight ~ Six; Ten; Four
Cards in a deck, without jokers = 52/fifty two ~ 54; 48; 50
Holes on a full golf course = 18/eighteen ~ 9; 36; 12
Black keys on a full piano = 36/thirty six ~ 52; 40; 24
Countries in the United Nations = 193 ~ 150; 210; 175

# Mixed-Up Nature | Groups, babies and other odd animal facts.
A group of lions = Pride ~ Pack; Herd; Gang
A group of fish = School ~ Flock; Pod; Pride
A group of whales = Pod ~ School; Herd; Colony
A group of rhinos = Crash ~ Herd; Tower; Pod
A group of giraffes = Tower ~ Crash; Herd; Stretch

# More World Capitals | You’ve warmed up. Here are some more cities.
The Colosseum is in this capital = Rome ~ Athens; Madrid; Venice
The Kremlin is in this capital = Moscow ~ Kyiv; Warsaw; Saint Petersburg
It’s the capital of Ireland = Dublin ~ Belfast; Cork; Edinburgh
It’s the capital of Turkey, and it isn’t Istanbul = Ankara ~ Izmir; Antalya; Baku
This planned city became Brazil’s capital in 1960 = Brasilia ~ Rio de Janeiro; Sao Paulo; Salvador

# State Capitals | We name the state. You name the capital.
It’s the capital of Colorado = Denver ~ Boulder; Colorado Springs; Aspen
It’s the capital of Georgia = Atlanta ~ Savannah; Augusta; Macon
It’s the capital of Illinois = Springfield ~ Chicago; Peoria; Champaign
This one has no roads in or out. You fly or take a boat = Juneau ~ Anchorage; Honolulu; Fairbanks
It’s the least populated state capital, in Vermont = Montpelier ~ Burlington; Concord; Augusta

# Bones and Muscles | What’s holding you up right now.
These curved bones protect your lungs = Ribs/rib ~ Shins; Hips; Discs
This hard case protects your brain = Skull/cranium ~ Spine; Jaw; Helmet
This tendon at your heel is named for a Greek hero = Achilles/achilles tendon ~ Hercules; Ajax; Atlas
It’s the strong muscle you chew with = Masseter ~ Deltoid; Trapezius; Sartorius
The smallest bone in the body is in this part = Ear/middle ear ~ Nose; Little toe; Wrist

# Inside You | It’s busy in there.
You have two of these for breathing = Lungs/lung ~ Kidneys; Livers; Tonsils
Food goes here after you swallow it = Stomach ~ Bladder; Pancreas; Gallbladder
This liquid carries oxygen around your body = Blood ~ Bile; Lymph; Plasma
This organ makes insulin = Pancreas ~ Liver; Thyroid; Spleen
This part of the brain, whose name means “little brain,” handles balance = Cerebellum ~ Cerebrum; Hippocampus; Medulla

# Presidents Again | Four more years.
He gave the Gettysburg Address = Abraham Lincoln/lincoln ~ Ulysses Grant; James Buchanan; Andrew Jackson
He was a peanut farmer from Georgia = Jimmy Carter/carter ~ Bill Clinton; Lyndon Johnson; Woodrow Wilson
He was the 44th president = Barack Obama/obama ~ Bill Clinton; George W. Bush; Joe Biden
He’s the only president who resigned = Richard Nixon/nixon ~ Andrew Johnson; Herbert Hoover; Warren Harding
He was president for only a month in 1841 = William Henry Harrison/harrison/william harrison ~ John Tyler; Zachary Taylor; James Garfield

# First Ladies | We describe her. You name her.
She was married to George Washington = Martha Washington/martha ~ Abigail Adams; Dolley Madison; Betsy Ross
She wrote “Becoming” = Michelle Obama/michelle ~ Laura Bush; Hillary Clinton; Jill Biden
She told kids to “Just say no” = Nancy Reagan/nancy ~ Barbara Bush; Rosalynn Carter; Betty Ford
She saved a portrait of Washington when the British burned the White House = Dolley Madison/dolly madison/dolley ~ Abigail Adams; Martha Jefferson; Louisa Adams
She planted wildflowers along the nation’s highways = Lady Bird Johnson/lady bird ~ Pat Nixon; Mamie Eisenhower; Eleanor Roosevelt

# On the Court | Rackets, nets and squeaky shoes.
You hit this over the net in badminton = Birdie/shuttlecock ~ Puck; Tennis ball; Pigskin
A tennis score of zero is called this = Love ~ Nil; Bagel; Deuce
It’s a serve in tennis nobody can touch = Ace ~ Let; Volley; Lob
In volleyball, this player wears a different color and can’t spike = Libero ~ Setter; Blocker; Captain
It’s the only Grand Slam tennis event played on clay = French Open/roland garros ~ U.S. Open; Wimbledon; Australian Open

# Sea Creatures | Name what’s swimming under the boat.
It has five arms and can grow one back = Starfish/sea star ~ Jellyfish; Crab; Seahorse
This crab lives in borrowed shells = Hermit crab/hermit ~ King crab; Horseshoe crab; Blue crab
This “unicorn of the sea” has a long tusk = Narwhal ~ Walrus; Swordfish; Beluga
Manatees and these are the sea cows = Dugong/dugongs ~ Sea lions; Porpoises; Otters
This shrimp punches so fast the water boils = Mantis shrimp/mantis ~ Pistol shrimp; Tiger prawn; Krill

# Once Upon a Time | Name the character. Happily ever after is extra.
This puppet’s nose grew when he lied = Pinocchio ~ Figaro; Geppetto; Jiminy Cricket
This tiny girl was born in a flower = Thumbelina ~ Tinker Bell; Goldilocks; Gretel
She found her grandmother in bed looking like a wolf = Little Red Riding Hood/red riding hood ~ Goldilocks; Gretel; Cinderella
This Danish author wrote The Ugly Duckling = Hans Christian Andersen/andersen ~ Jacob Grimm; Charles Perrault; Aesop
In the tale, this animal wears boots and makes his master rich = Cat/puss/puss in boots ~ Fox; Rooster; Donkey

# Workshop Talk | Words you’d hear over the table saw.
Sand this way, not against it = With the grain/grain ~ In circles; Uphill; Crosswise
You wear these to protect your eyes = Safety glasses/goggles/safety goggles ~ Ear plugs; Gloves; Respirator
It holds your work tight to the bench = Vise/clamp ~ Anvil; Jig; Plumb bob
It’s a joint shaped like a bird’s tail, seen on good drawers = Dovetail ~ Mortise and tenon; Miter; Dado
This hung weight tells you whether a wall is straight up and down = Plumb bob/plumb ~ Chalk line; Trammel; Story pole

# Physics | Why things move, and why they stop.
It pulls everything down = Gravity ~ Magnetism; Friction; Inertia
It’s the force that slows a sliding box = Friction ~ Gravity; Momentum; Lift
It’s the unit of power on a light bulb = Watt/watts ~ Volt; Ohm; Lumen
It’s the bending of light as it goes from air to water = Refraction ~ Absorption; Diffraction; Dispersion
It’s the temperature where all motion of atoms nearly stops = Absolute zero/zero kelvin ~ Freezing point; Triple point; Dew point

# Nine Letters | Every answer has exactly nine letters.
This toothy reptile lives in the Everglades = Alligator ~ Crocodile; Barracuda; Rattlesnake
It’s the day after Tuesday = Wednesday ~ Yesterday; Thursday; Weekdays
This tropical fruit has a spiky crown = Pineapple ~ Tangerine; Nectarine; Persimmon
You play its wooden bars with mallets = Xylophone ~ Accordion; Harmonica; Saxophone
Daedalus built this to hold the Minotaur = Labyrinth ~ Catacombs; Parthenon; Sepulcher

# Great Lakes and Others | Big ones, deep ones and one with a rumor.
It’s the biggest Great Lake = Superior/lake superior ~ Michigan; Huron; Ontario
This Great Lake shares its name with a state = Michigan/lake michigan ~ Erie; Ontario; Superior
The Loch Ness Monster is in this country = Scotland ~ Ireland; Wales; Norway
This lake in Utah is saltier than the sea = Great Salt Lake/salt lake ~ Lake Powell; Lake Tahoe; Bear Lake
This Russian lake is the deepest in the world = Baikal/lake baikal ~ Ladoga; Victoria; Tanganyika

# Farm Machines | Name the machine. Stay clear of the moving parts.
It pulls everything else on the farm = Tractor ~ Combine; Truck; Bulldozer
This turns over the soil = Plow/plough ~ Rake; Mower; Baler
It cuts and threshes wheat all in one pass = Combine/combine harvester ~ Tractor; Swather; Harrow
John Deere got famous in 1837 for a plow made of this = Steel ~ Cast iron; Bronze; Wood
Cyrus McCormick patented this harvesting machine in 1834 = Reaper/mechanical reaper ~ Cotton gin; Seed drill; Thresher

# Under the Hood | Parts of a car, and what they do.
This makes your car’s power = Engine/motor ~ Radiator; Muffler; Battery
It cools the engine with water and antifreeze = Radiator ~ Alternator; Carburetor; Heater
This quiets the exhaust = Muffler ~ Catalytic converter; Tailpipe; Resistor
It charges the battery while you drive = Alternator/generator ~ Starter; Distributor; Solenoid
This part lets the outside wheel turn faster than the inside one on a curve = Differential ~ Drive shaft; Torque converter; Tie rod

# Card Games | Deal us in.
You yell this with one card left = Uno ~ Bingo; Gin; Snap
You ask for threes, and they tell you to do this = Go fish ~ Fold; Pass; Deal again
A hand worth 21 on two cards = Blackjack ~ Royal flush; Baccarat; Full house
In poker, five cards of one suit, not in order = Flush ~ Straight; Full house; Two pair
This is the highest score you can have in one cribbage hand = 29/twenty nine ~ 31; 24; 121

# World Money | We name the country. You name what they spend.
This is used in Germany, France and Italy = Euro ~ Pound; Franc; Krone
This is Britain’s money = Pound/pounds/pound sterling ~ Shilling; Euro; Crown
This is India’s money = Rupee/rupees ~ Rand; Ringgit; Rial
This is Russia’s money = Ruble/rubles ~ Zloty; Hryvnia; Forint
This is South Africa’s money = Rand ~ Naira; Shilling; Dinar

# Strike Up the Band | Name the instrument.
You hit these with sticks = Drums/drum ~ Maracas; Castanets; Chimes
It’s a small flute that plays very high = Piccolo ~ Recorder; Clarinet; Oboe
A cellist pulls this across the strings = Bow ~ Pick; Mallet; Slide
This double reed instrument gives the orchestra its tuning note = Oboe ~ Bassoon; Clarinet; English horn
Benjamin Franklin invented an instrument made of spinning bowls of this = Glass ~ Brass; Clay; Ice

# Storm Warning | Take cover.
You see this before you hear thunder = Lightning ~ Rainbow; Hail; Fog
This is how Dorothy got to Oz = Tornado/twister/cyclone ~ Hurricane; Blizzard; Hot-air balloon
A snowstorm with strong winds and little visibility is this = Blizzard ~ Squall; Avalanche; Nor’easter
Hurricanes are rated one to five on this scale = Saffir-Simpson/saffir simpson/saffir simpson scale ~ Fujita; Richter; Beaufort
This tall, anvil-topped cloud makes thunderstorms = Cumulonimbus ~ Altocumulus; Nimbostratus; Cirrostratus

# Early America | Before there were fifty states.
These people came on the Mayflower = Pilgrims/pilgrim ~ Quakers; Vikings; Conquistadors
They dumped tea into this city’s harbor = Boston ~ Philadelphia; New York; Charleston
He rode to warn that the British were coming = Paul Revere/revere ~ Samuel Adams; Patrick Henry; Nathan Hale
She guided Lewis and Clark = Sacagawea ~ Pocahontas; Harriet Tubman; Molly Pitcher
This colony of 1587 vanished, leaving the word “Croatoan” = Roanoke/roanoke colony ~ Jamestown; Plymouth; Saint Augustine

# American History II | The story continues.
This war was fought between the North and the South = Civil War/the civil war ~ Revolutionary War; Spanish-American War; World War One
In 1920 the 19th Amendment gave women this right = Vote/voting/the right to vote ~ Own land; Hold office; Work
The stock market crash of 1929 led to this = Great Depression/the depression/depression ~ Dust Bowl; New Deal; Prohibition
This plan rebuilt Europe after World War Two = Marshall Plan ~ Truman Doctrine; New Deal; Lend-Lease
Alaska was bought in 1867 and mocked as this man’s “Folly” = Seward/william seward ~ Fulton; Jefferson; Stanton

# More Inventors | More people with very good ideas.
He found hundreds of uses for peanuts at Tuskegee = George Washington Carver/carver ~ Booker T. Washington; Eli Whitney; Luther Burbank
His company made the iPhone = Steve Jobs/jobs ~ Bill Gates; Elon Musk; Jeff Bezos
He made the first cars many people could afford = Henry Ford/ford ~ Karl Benz; Ransom Olds; Walter Chrysler
His code of dots and dashes was used by telegraph = Samuel Morse/morse ~ Guglielmo Marconi; Louis Braille; Alexander Graham Bell
This Hollywood star helped invent a radio technique used in today’s wireless = Hedy Lamarr/lamarr ~ Greta Garbo; Marlene Dietrich; Rita Hayworth

# Geometry | Lines, angles and circles.
It’s the distance around a circle = Circumference ~ Diameter; Radius; Area
A four-sided shape with equal sides and right angles = Square ~ Trapezoid; Rhombus; Rectangle
A triangle’s angles add up to this many degrees = 180/one hundred eighty ~ 360; 90; 270
A triangle with three different sides is called this = Scalene ~ Isosceles; Equilateral; Acute
It’s a solid with twenty triangle faces = Icosahedron ~ Dodecahedron; Octahedron; Tetrahedron

# In Living Color | Name the color.
School buses are this color = Yellow ~ Orange; Red; White
Mix red and white to get this = Pink ~ Orange; Peach; Coral
This stone and color is a greenish blue from the Southwest = Turquoise ~ Jade; Aquamarine; Emerald
Burnt sienna is a shade of this color = Brown ~ Yellow; Purple; Gray
It’s the deep blue pigment once made from lapis lazuli = Ultramarine ~ Cobalt; Prussian; Indigo

# Feathered Friends | Name the bird that’s being described.
This bird turns its head almost all the way around = Owl ~ Eagle; Parrot; Crow
This pink bird stands on one leg = Flamingo ~ Stork; Heron; Spoonbill
This bird can copy human speech = Parrot/parrots ~ Pigeon; Robin; Seagull
This bird lays its eggs in other birds’ nests = Cuckoo/cowbird ~ Swallow; Magpie; Finch
This seabird flies farther than any other, pole to pole each year = Arctic tern/tern ~ Albatross; Puffin; Pelican

# Wonders of the World | People built these. Without power tools.
This Chinese wall is thousands of miles long = Great Wall/great wall of china ~ Hadrian’s Wall; Berlin Wall; Wailing Wall
This stone circle stands on a plain in England = Stonehenge ~ Avebury Manor; Carnac; Newgrange
This Roman arena held 50,000 people = Colosseum/coliseum ~ Pantheon; Circus Maximus; Forum
This city in Jordan is carved into pink rock = Petra ~ Palmyra; Persepolis; Luxor
This temple in Cambodia is the world’s largest religious monument = Angkor Wat ~ Borobudur; Shwedagon; Preah Vihear

# What’s for Lunch | Name what’s on the plate.
It has bacon, lettuce and tomato = BLT ~ Club; Reuben; Po’boy
This Italian sandwich is pressed on a grill = Panini ~ Gyro; Calzone; Wrap
This New Orleans sandwich is made for sharing on a round loaf = Muffuletta ~ Beignet; Cubano; Monte Cristo
This sandwich has corned beef, Swiss cheese and sauerkraut = Reuben ~ Rachel; French dip; Cuban
This French ham and cheese becomes a “madame” with an egg on top = Croque monsieur/croque ~ Quiche Lorraine; Monte Cristo; Tartine

# Plant Life | How things grow while standing still.
Plants soak up water with these = Roots/root ~ Stems; Petals; Thorns
It’s the male part of a flower that makes pollen = Stamen ~ Pistil; Sepal; Ovary
Trees that drop their leaves each fall are called this = Deciduous ~ Evergreen; Perennial; Coniferous
This tissue carries water up from the roots = Xylem ~ Phloem; Cambium; Cortex
This word means a plant that lives two years, blooming in the second = Biennial ~ Perennial; Annual; Ephemeral

# Olympic Gold | Champions, and what they were champions of.
This swimmer won 23 gold medals = Michael Phelps/phelps ~ Mark Spitz; Ryan Lochte; Ian Thorpe
This gymnast has several moves named after her = Simone Biles/biles ~ Mary Lou Retton; Nadia Comaneci; Gabby Douglas
He was the fastest man at three Olympics in a row = Usain Bolt/bolt ~ Carl Lewis; Jesse Owens; Maurice Greene
He won four golds in Berlin in 1936 = Jesse Owens/owens ~ Jim Thorpe; Carl Lewis; Paavo Nurmi
She got the first perfect 10 in Olympic gymnastics = Nadia Comaneci/nadia/comaneci ~ Olga Korbut; Mary Lou Retton; Nellie Kim

# Prehistoric | Before anybody was writing it down.
This hairy elephant lived in the Ice Age = Woolly mammoth/mammoth ~ Mastiff; Saber-toothed tiger; Giant sloth
This flying reptile lived with the dinosaurs = Pterodactyl/pterosaur ~ Archaeopteryx; Stegosaurus; Dodo
Dinosaurs died out after this hit the Earth = Asteroid/meteor/meteorite/comet ~ Moon rock; Ice sheet; Solar flare
This period, the dinosaurs’ last, comes after the Jurassic = Cretaceous ~ Triassic; Permian; Devonian
This fish was thought extinct for 66 million years, until 1938 = Coelacanth ~ Sturgeon; Lungfish; Trilobite

# How Do You Say Hello? | We say hello. You name the language.
“Aloha” is this language = Hawaiian ~ Samoan; Maori; Tahitian
“Ciao” is this language = Italian ~ Spanish; Greek; French
“Konnichiwa” is this language = Japanese ~ Korean; Chinese; Thai
“Merhaba” is this language = Turkish ~ Hebrew; Hungarian; Greek
“Sawubona” is this South African language = Zulu ~ Swahili; Yoruba; Afrikaans

# Rules of the Road | Your driver’s test, with prizes.
This sign has eight sides = Stop/stop sign ~ Yield; Merge; Do not enter
Yellow lights tell you to do this = Slow down/slow/caution ~ Speed up; Turn left; Honk
You drive on this side in England = Left/the left ~ Right; Middle; Either
A car needs this much of a gap, in seconds, under the common rule = Three/3 ~ Ten; One; Six
Interstates with even numbers run in this direction = East and west/east west/east to west ~ North and south; In a loop; Diagonally

# Creepy Crawlies | Things you’d rather not find in your sock.
This bug’s bite itches and it drinks blood = Mosquito ~ Ladybug; Moth; Cricket
This insect eats wood in your walls = Termite/termites ~ Earwig; Silverfish; Weevil
How many legs an insect has = Six/6 ~ Eight; Ten; Four
This insect lives underground for up to 17 years = Cicada/cicadas ~ Locust; June bug; Dragonfly
It’s the scientific study of insects = Entomology ~ Geology; Ornithology; Herpetology

# More Shakespeare | To play, or not to play.
He wrote with one of these, made from a feather = Quill ~ Pencil; Chalk; Typewriter
Juliet’s last name = Capulet ~ Montague; Verona; Escalus
“Friends, Romans, countrymen, lend me” these = Your ears/ears/ear ~ Your swords; A hand; A horse
This general is tricked by Iago = Othello ~ Macbeth; Coriolanus; Brutus
Shylock wants this from the merchant of Venice = A pound of flesh/pound of flesh/flesh ~ Three ships; A gold ring; His daughter

# Chemistry Set | Formulas, gases and please wear goggles.
CO2 = Carbon dioxide ~ Carbon monoxide; Cobalt; Copper oxide
NaCl = Salt/table salt/sodium chloride ~ Sugar; Chalk; Baking soda
This gas makes balloons float and your voice squeak = Helium ~ Neon; Argon; Nitrogen
Its symbol is Pb, and its Latin name gave us the word “plumber” = Lead ~ Phosphorus; Platinum; Palladium
He put the elements into the periodic table in 1869 = Mendeleev/dmitri mendeleev ~ Antoine Lavoisier; Niels Bohr; John Dalton

# Holiday Traditions | What we do, and which day we do it.
You kiss under this at Christmas = Mistletoe ~ Holly; Wreath; Ivy
It’s the day after Thanksgiving, for shopping = Black Friday ~ Cyber Monday; Boxing Day; Small Saturday
You wear green or get pinched on this day = Saint Patrick’s Day/st patricks day/st patricks ~ Earth Day; April Fools’ Day; May Day
This plant from Mexico is the red Christmas flower = Poinsettia ~ Amaryllis; Hibiscus; Geranium
Kwanzaa lasts this many days = Seven/7 ~ Eight; Twelve; Five

# Greek to Me | Names and creatures from the old myths.
She opened a box she shouldn’t have = Pandora ~ Helen; Persephone; Athena
He held up the sky = Atlas ~ Hercules; Prometheus; Zeus
This horse has wings = Pegasus ~ Centaur; Unicorn; Bucephalus
He stole fire from the gods for people = Prometheus ~ Sisyphus; Hermes; Hephaestus
He was doomed to roll a rock uphill forever = Sisyphus ~ Tantalus; Ixion; Orpheus

# National Parks | Name the park.
This Arizona park is a mile deep = Grand Canyon/the grand canyon ~ Petrified Forest; Saguaro; Zion
This Kentucky park has the longest cave in the world = Mammoth Cave/mammoth ~ Carlsbad Caverns; Wind Cave; Hot Springs
Half Dome and El Capitan are in this park = Yosemite ~ Sequoia; Zion; Grand Teton
This Maine park has some of the country’s first sunrises = Acadia ~ Shenandoah; Olympic; Voyageurs
This Florida park is on islands 70 miles past Key West = Dry Tortugas ~ Biscayne; Everglades; Virgin Islands

# More Kids’ Books | Name who’s in the story.
He wore a tall striped hat and made a mess = Cat in the Hat/the cat in the hat ~ The Grinch; The Lorax; Horton
This spider saves a pig by writing in her web = Charlotte ~ Templeton; Fern; Matilda
This boy sails to where the wild things are = Max ~ Harold; Alexander; Peter
A boy named Milo drives through one of these = Phantom tollbooth/tollbooth ~ Magic wardrobe; Looking glass; Chocolate factory
This Madeleine L’Engle book folds space and time = A Wrinkle in Time/wrinkle in time ~ The Giver; Tuck Everlasting; The Dark Is Rising

# Say It Twice | The word repeats itself. Repeats itself.
It’s a baby’s word for a scrape = Boo-boo/boo boo ~ Bye-bye; Night-night; No-no
It’s a knock-knock joke’s first words = Knock knock/knock-knock ~ Who’s there; Ding dong; Hello hello
This chocolate treat’s French name means “good good” = Bonbon/bon-bon/bon bon ~ Petit four; Truffle; Éclair
It’s the French dance with high kicks = Cancan/can-can/can can ~ Cha-cha; Tutu; Foxtrot
This lemur from Madagascar taps trees with a long finger = Aye-aye/aye aye ~ Indri; Bush baby; Loris

# Sailors and Ships | Know your way around the deck.
Pirates fly this flag = Jolly Roger/skull and crossbones ~ Union Jack; Old Glory; White flag
Columbus’s three ships were the Niña, the Pinta and this = Santa Maria ~ Mayflower; Golden Hind; Victoria
It’s the kitchen on a ship = Galley ~ Bridge; Hold; Brig
One nautical mile per hour is this = Knot/one knot/a knot ~ Fathom; League; Furlong
This German battleship was sunk in 1941 after sinking the Hood = Bismarck ~ Tirpitz; Graf Spee; Lusitania

# Bridges and Buildings | Tall, long and holding up fine.
King Kong climbed this New York building in 1933 = Empire State Building/empire state ~ Chrysler Building; Flatiron Building; Trump Tower
The world’s tallest building is in this city = Dubai ~ Shanghai; New York; Kuala Lumpur
A bridge that hangs from cables is this kind = Suspension ~ Arch; Truss; Cantilever
This stone at the top of an arch locks it together = Keystone ~ Cornerstone; Capstone; Lintel
The Tacoma Narrows Bridge fell in 1940 because of this = Wind ~ An earthquake; A flood; A ship

# Tech Talk | Ask a grandkid.
You move this to point at things on a computer = Mouse/cursor ~ Monitor; Modem; Webcam
The “U” in USB stands for this = Universal ~ United; Unit; Ultra
A thousand gigabytes is one of these = Terabyte ~ Petabyte; Megabyte; Exabyte
This British mathematician helped crack Enigma and has a test named for him = Alan Turing/turing ~ Charles Babbage; Tim Berners-Lee; George Boole
This law says chips double their transistors about every two years = Moore’s Law/moores/moore ~ Murphy’s Law; Ohm’s Law; Metcalfe’s Law

# More Dogs | Because five weren’t enough.
People call this long, low breed a wiener dog = Dachshund/dachshunds ~ Basset hound; Beagle; Pug
This black and white breed is the star of sheepdog trials = Border collie ~ Bulldog; Greyhound; Mastiff
This fluffy sled dog comes from Siberia = Husky/siberian husky ~ Malamute; Samoyed; Akita
Queen Elizabeth II kept this short-legged breed = Corgi/corgis/welsh corgi ~ Dachshund; Pekingese; Cavalier
This wrinkly Chinese breed’s name means “sand skin” = Shar-pei/shar pei ~ Pug; Shih Tzu; Chow Chow

# Blockbusters | Movies everybody stood in line for.
This archaeologist hates snakes = Indiana Jones/indy ~ Han Solo; Allan Quatermain; Lara Croft
The Titanic movie stars Kate Winslet and him = Leonardo DiCaprio/dicaprio ~ Brad Pitt; Matt Damon; Billy Zane
“Life was like a box of chocolates” comes from this movie = Forrest Gump ~ Big; Rain Man; Cast Away
“Here’s looking at you, kid” is from this one = Casablanca ~ Citizen Kane; Gone with the Wind; The Maltese Falcon
Alfred Hitchcock never won this for directing = Oscar/an oscar/academy award/an academy award ~ An Emmy; A Tony; A knighthood

# Peaks and Valleys | The high points and the low points.
It’s Japan’s most famous mountain = Fuji/mount fuji/mt fuji ~ Everest; Aso; Kita
The Matterhorn is in this mountain range = Alps/the alps ~ Andes; Pyrenees; Carpathians
The Appalachian Trail runs from Georgia to this state = Maine ~ Vermont; Pennsylvania; New York
He and Tenzing Norgay were first up Everest = Edmund Hillary/hillary/sir edmund hillary ~ George Mallory; Reinhold Messner; Robert Scott
This is the lowest point in North America = Death Valley/badwater basin/badwater ~ Salton Sea; New Orleans; Grand Canyon

# What to Wear | Name the item. Fashion advice not included.
You tie these on your shoes = Laces/shoelaces ~ Buckles; Cuffs; Zippers
This Scottish plaid pattern is on kilts = Tartan ~ Paisley; Gingham; Houndstooth
It’s the draped dress worn by women in India = Sari/saree ~ Sarong; Kimono; Toga
This sturdy cotton cloth is named for Nîmes, France = Denim ~ Corduroy; Canvas; Seersucker
Levi Strauss’s partner Jacob Davis added these to work pants = Rivets/rivet/copper rivets ~ Zippers; Belt loops; Suspenders

# More Fruit | Name the fruit.
This fruit has its seeds on the outside = Strawberry/strawberries ~ Kiwi; Blueberry; Raspberry
A raisin used to be this = Grape/grapes ~ Date; Cherry; Currant
This fruit from a palm tree is sweet and has a pit = Date/dates ~ Fig; Guava; Papaya
This red fruit with hundreds of juicy seeds is in the story of Persephone = Pomegranate ~ Persimmon; Quince; Cranberry
This citrus gives Earl Grey tea its flavor = Bergamot ~ Yuzu; Kumquat; Pomelo

# On the Wing | People and machines that got off the ground.
These bicycle makers built the first airplane that flew = Wright brothers/wright/the wright brothers ~ Montgolfier brothers; Marx brothers; Smith brothers
You wear one of these to jump out of a plane = Parachute ~ Life vest; Helmet; Harness
He flew alone from New York to Paris in 1927 = Charles Lindbergh/lindbergh ~ Howard Hughes; Wiley Post; Chuck Yeager
This control surface on the tail swings the nose left and right = Rudder ~ Aileron; Elevator; Flap
He was first to fly faster than sound, in 1947 = Chuck Yeager/yeager ~ Neil Armstrong; John Glenn; Scott Crossfield

# Word Pairs | We start the phrase. You supply the partner.
Salt goes with this = Pepper ~ Vinegar; Sugar; Butter
Bread goes with this = Butter ~ Pepper; Bacon; Lettuce
Lock, stock and this = Barrel ~ Key; Trigger; Load
Hook, line and this = Sinker ~ Reel; Bait; Bobber
Flotsam goes with this = Jetsam ~ Ligan; Driftwood; Ballast

# Pass the Bread | Name the bread or the baking word.
It’s the yeast bread with a hard crust that San Francisco is famous for = Sourdough ~ Rye; Pumpernickel; Ciabatta
This flaky French roll is shaped like a crescent = Croissant ~ Brioche; Baguette; Scone
This Italian bread is dimpled with olive oil and rosemary = Focaccia ~ Ciabatta; Grissini; Panettone
This braided egg bread is for the Sabbath = Challah ~ Matzo; Babka; Bialy
This spongy Ethiopian flatbread is made from teff = Injera ~ Naan; Lefse; Lavash

# Pioneers | People who went where nobody had gone.
She flew alone across the Atlantic in 1932 = Amelia Earhart/earhart ~ Bessie Coleman; Sally Ride; Harriet Quimby
He was the first American in space = Alan Shepard/shepard ~ John Glenn; Buzz Aldrin; Gus Grissom
She was the first woman on the Supreme Court = Sandra Day O’Connor/oconnor/sandra day oconnor ~ Ruth Bader Ginsburg; Elena Kagan; Sonia Sotomayor
This Norwegian reached the South Pole first = Roald Amundsen/amundsen ~ Robert Scott; Ernest Shackleton; Fridtjof Nansen
She was the first woman in space, in 1963 = Valentina Tereshkova/tereshkova ~ Sally Ride; Svetlana Savitskaya; Mae Jemison

# Ballpark | Peanuts, popcorn and baseball talk.
It’s what you yell when the ball leaves the park = Home run/homer ~ Touchdown; Strike; Foul
How many players are on the field for the defense = Nine/9 ~ Ten; Eleven; Eight
Hit a single, double, triple and homer in one game for this = The cycle/cycle ~ Grand slam; Triple crown; Perfect game
He played in 2,632 games in a row = Cal Ripken/ripken/cal ripken jr ~ Lou Gehrig; Pete Rose; Ichiro Suzuki
He’s the last player to hit .400 for a season, in 1941 = Ted Williams/williams ~ Joe DiMaggio; Stan Musial; Ty Cobb

# Around the Globe | Name the country.
Kangaroos hop around this country = Australia ~ New Zealand; South Africa; Brazil
The Eiffel Tower is in this country = France ~ Belgium; Spain; Austria
This country has the most people, passing China in 2023 = India ~ Indonesia; United States; Pakistan
It’s the smallest country in the world = Vatican City/vatican/the vatican ~ Monaco; San Marino; Liechtenstein
It’s the only country that borders both the Caspian Sea and the Persian Gulf = Iran ~ Iraq; Azerbaijan; Turkmenistan

# Isle Be There | Name the island. Sorry about the pun.
Leprechauns come from this island = Ireland ~ Greenland; Scotland; Jamaica
This island is home to reggae = Jamaica ~ Bermuda; Barbados; Cuba
Napoleon was born on this Mediterranean island = Corsica ~ Elba; Sardinia; Sicily
Darwin studied finches on these islands = Galapagos/galapagos islands ~ Canary; Falkland; Azores
It’s the largest island in the Mediterranean = Sicily ~ Crete; Cyprus; Majorca

# Spanish 101 | We say it in English. You say it in Spanish.
It’s the word for red = Rojo ~ Verde; Azul; Blanco
It’s the word for please = Por favor ~ De nada; Gracias; Perdon
It’s the word for dog = Perro ~ Gato; Pájaro; Caballo
It’s the word for butterfly = Mariposa ~ Abeja; Hormiga; Paloma
It’s the word for window = Ventana ~ Puerta; Pared; Techo

# French 101 | We say it in English. You say it in French.
It’s the word for thank you = Merci ~ Bonjour; Oui; Pardon
It’s the word for yes = Oui ~ Non; Bon; Tres
It’s the word for cheese = Fromage ~ Beurre; Lait; Pain
It’s the word for a library = Bibliothèque/bibliotheque ~ Librairie; Papeterie; Pharmacie
It’s the word for a grapefruit = Pamplemousse ~ Citron; Framboise; Ananas

# Weights and Measures | How many of these are in one of those?
A pound has this many ounces = 16/sixteen ~ 12; 8; 20
A yard has this many feet = Three/3 ~ Four; Two; Six
A gallon has this many quarts = Four/4 ~ Eight; Two; Six
A horse’s height is measured in these = Hands/hand ~ Rods; Lengths; Spans
A fathom is this many feet = Six/6 ~ Ten; Three; Twelve

# Name the Band | We drop the hints. You name the band.
They crossed Abbey Road on an album cover = The Beatles/beatles ~ The Monkees; The Kinks; The Who
They wear black and white face paint and breathe fire = KISS ~ Alice Cooper; Slipknot; Aerosmith
They sang Dancing Queen = ABBA ~ Bee Gees; Boney M; Blondie
They recorded The Dark Side of the Moon = Pink Floyd ~ Led Zeppelin; Genesis; The Who
This band’s “Rumours” sold over 40 million copies = Fleetwood Mac ~ Eagles; Heart; Journey

# Cartoon Classics | Saturday mornings, in your pajamas.
He chases the Road Runner = Wile E. Coyote/coyote/wile e coyote ~ Elmer Fudd; Sylvester; Yosemite Sam
He lives in a pineapple under the sea = SpongeBob SquarePants/spongebob ~ Patrick; Squidward; Nemo
This family lives in Bedrock = The Flintstones/flintstones ~ The Jetsons; The Rubbles; The Simpsons
He voiced Bugs Bunny, Daffy Duck and Porky Pig = Mel Blanc/blanc ~ Walt Disney; Daws Butler; Don Messick
This 1928 short made Mickey Mouse a star = Steamboat Willie ~ Plane Crazy; Fantasia; The Skeleton Dance

# Drive-Thru | May I take your order? Name the place.
This chain sells the Blizzard = Dairy Queen/dq ~ Sonic; Arby’s; Culver’s
This chain “has the meats” = Arby’s/arbys ~ Hardee’s; Wendy’s; Jack in the Box
It’s the footlong sandwich chain = Subway ~ Quiznos; Jimmy John’s; Firehouse
This chain got its start in Wichita, Kansas, in 1921 with small square burgers = White Castle ~ Krystal; Steak ’n Shake; Whataburger
He was a milkshake mixer salesman before he built up McDonald’s = Ray Kroc/kroc ~ Dave Thomas; Harland Sanders; Glen Bell

# Mint Condition | About what’s jingling in your pocket.
There are this many pennies in a dollar = 100/one hundred ~ 50; 10; 1,000
This building is on the back of the twenty = White House/the white house ~ Capitol; Independence Hall; Lincoln Memorial
She’s on the gold-colored dollar with her baby = Sacagawea ~ Susan B. Anthony; Martha Washington; Lady Liberty
This Latin motto on coins means “out of many, one” = E pluribus unum ~ In God we trust; Semper fidelis; Carpe diem
This fort in Kentucky holds the nation’s gold = Fort Knox/knox ~ Fort Sumter; Fort Bragg; Fort McHenry

# Slither and Crawl | Scales, shells and cold blood.
This lizard changes color = Chameleon ~ Iguana; Gecko; Skink
This snake squeezes its prey = Boa/python/anaconda/boa constrictor ~ Cobra; Viper; Garter snake
Turtles are different from tortoises because tortoises live here = On land/land ~ In trees; In caves; In rivers
It’s the largest lizard in the world = Komodo dragon/komodo ~ Gila monster; Monitor; Iguana
This Australian snake has the strongest venom of any land snake = Inland taipan/taipan ~ King cobra; Black mamba; Fer-de-lance

# Capes and Cowls | Name the hero.
He turns green when he’s angry = The Hulk/hulk ~ Green Lantern; The Thing; Beast Boy
He’s from Asgard and has a hammer = Thor ~ Loki; Odin; Hawkeye
Tony Stark is this hero = Iron Man/ironman ~ Ant-Man; Captain America; Cyborg
Batman’s butler = Alfred/alfred pennyworth ~ Jarvis; Lucius; Gordon
Wolverine’s claws are coated in this made-up metal = Adamantium ~ Vibranium; Kryptonite; Mithril

# Hardware Store | You went in for one thing.
It has a flat or cross-shaped tip = Screwdriver ~ Chisel; Wrench; Awl
A Phillips screw has this shape in its head = Cross/plus/x/plus sign ~ Star; Square; Slot
You hammer this into wood = Nail/nails ~ Bolt; Washer; Rivet
A nail’s size is called this, written with a “d” = Penny ~ Gauge; Grit; Weight
On sandpaper, a bigger one of these numbers means smoother = Grit ~ Gauge; Ply; Thread

# Rise and Shine | Things on the breakfast table.
This drink is made from roasted beans = Coffee ~ Tea; Cider; Cocoa
Cereal goes in a bowl with this = Milk ~ Juice; Syrup; Tea
A Denver one of these has ham, peppers and onions = Omelet/omelette ~ Waffle; Muffin; Pancake
This Mexican dish is fried eggs on tortillas with salsa = Huevos rancheros ~ Chilaquiles; Enchiladas; Quesadillas
This thin French pancake is set on fire as a “Suzette” = Crepe/crêpe/crepe suzette ~ Blintz; Beignet; Galette

# Out of This World | Planets, moons and what goes around what.
It’s the third rock from the sun = Earth ~ Venus; Mercury; The moon
The rovers Curiosity and Perseverance are on this planet = Mars ~ Venus; Mercury; Neptune
A year on Earth is one trip around this = The sun/sun ~ The moon; Mars; The galaxy
Its Great Red Spot is a storm bigger than Earth = Jupiter ~ Neptune; Saturn; Venus
It’s the dwarf planet in the asteroid belt = Ceres ~ Eris; Pluto; Haumea

# Stargazing | What’s up there on a clear night.
It’s our galaxy = Milky Way/the milky way ~ Andromeda; Big Dipper; Orion
This group of stars looks like a ladle = Big Dipper/the big dipper ~ Orion; Cassiopeia; Southern Cross
A shooting star is really one of these = Meteor/meteoroid ~ Comet; Satellite; Planet
This hunter wears a belt of three stars = Orion ~ Perseus; Hercules; Sagittarius
It’s the brightest star in the night sky = Sirius/dog star/the dog star ~ Polaris; Betelgeuse; Vega

# Dynamic Duos | We name one. You name the partner.
SpongeBob’s best friend = Patrick/patrick star ~ Squidward; Mr. Krabs; Sandy
Sherlock Holmes’s partner = Watson/dr watson/doctor watson ~ Moriarty; Lestrade; Hudson
Han Solo’s copilot = Chewbacca/chewie ~ Lando; R2-D2; Boba Fett
Don Quixote’s sidekick = Sancho Panza/sancho ~ Rocinante; Dulcinea; Figaro
Penn’s quiet partner in magic = Teller ~ Copperfield; Roy; Houdini

# Meow | All about cats. They don’t care if you get it right.
A group of baby cats = Litter ~ Brood; Pack; Gaggle
It’s the plant that makes cats silly = Catnip ~ Parsley; Clover; Sage
This cat breed is named for the old name for Ethiopia = Abyssinian ~ Burmese; Balinese; Sphynx
It’s the fear of cats = Ailurophobia ~ Arachnophobia; Cynophobia; Claustrophobia
This tailless cat comes from an island in the Irish Sea = Manx ~ Ragdoll; Persian; Bobcat

# Under the Big Top | Acts, tents and peanuts.
He puts his head in the lion’s mouth = Lion tamer/tamer ~ Clown; Juggler; Acrobat
Clowns walk tall on these = Stilts/stilt ~ Crutches; Trapeze; Pogo stick
Keep three or more balls in the air to do this = Juggle/juggling ~ Tumble; Tightrope; Unicycle
P. T. Barnum’s partner = James Bailey/bailey ~ John Ringling; William Cody; Tom Thumb
He was Barnum’s famous giant elephant = Jumbo ~ Babar; Tusko; Topsy

# Built to Last | Walls, beams and what holds up the roof.
You build a wall with these red blocks = Bricks/brick ~ Shingles; Tiles; Planks
These cover the roof of most houses = Shingles/shingle ~ Siding; Drywall; Studs
This is the horizontal beam over a door or window = Lintel/header ~ Sill; Jamb; Threshold
This Roman recipe with volcanic ash still stands in the Pantheon = Concrete ~ Marble; Terracotta; Plaster
This pointed-arch style built Notre-Dame = Gothic ~ Baroque; Romanesque; Byzantine

# Shocking | Power, wires and safety first.
It stores power for a flashlight = Battery/batteries ~ Fuse; Bulb; Switch
This wire metal carries most household power = Copper ~ Iron; Lead; Zinc
This safety device trips when a circuit is overloaded = Circuit breaker/breaker ~ Transformer; Capacitor; Resistor
This part stores charge and is measured in farads = Capacitor ~ Inductor; Diode; Resistor
He pushed alternating current against Edison’s direct current = Nikola Tesla/tesla/george westinghouse ~ Michael Faraday; Alessandro Volta; James Watt

# Lab Coats | Science, with safety goggles on.
Water boils and turns into this = Steam/water vapor/vapor/gas ~ Smoke; Ice; Oil
You look at tiny things through this = Microscope ~ Telescope; Periscope; Kaleidoscope
This molecule, a double helix, holds your genes = DNA ~ RNA; ATP; Protein
It’s the powerhouse of the cell = Mitochondria/mitochondrion ~ Nucleus; Ribosome; Chloroplast
Its atomic number is six, and life is built on it = Carbon ~ Nitrogen; Oxygen; Silicon

# Number Crunching | Do the math. In your head.
12 times 12 = 144 ~ 124; 132; 148
Half of 250 = 125 ~ 120; 150; 100
The square root of 64 = Eight/8 ~ Six; Seven; Sixteen
It’s 15 percent of 60 = Nine/9 ~ Six; Twelve; Ten
It’s the next prime number after 31 = 37/thirty seven ~ 33; 39; 41

# Cowboy Up | Outlaws, cattle and trail talk.
A cowboy ropes cattle with this = Lasso/lariat/rope ~ Whip; Bridle; Spurs
Woody from Toy Story is one of these = Cowboy ~ Astronaut; Miner; Banker
This outlaw called himself William Bonney = Billy the Kid ~ Jesse James; Butch Cassidy; Doc Holliday
Wild Bill Hickok was holding aces and these when he was shot = Eights/8s/eight ~ Kings; Queens; Jacks
This Missouri town was home to the start of the Pony Express = Saint Joseph/st joseph/st joe ~ Independence; Sedalia; Hannibal

# Ancient Rome | When in Rome, answer these.
It’s the language Romans spoke = Latin ~ Greek; Italian; Etruscan
He was stabbed on the Ides of March = Julius Caesar/caesar ~ Augustus; Nero; Mark Antony
This Roman numeral means 50 = L ~ C; D; V
These carried water across miles of arches = Aqueducts/aqueduct ~ Catacombs; Canals; Viaducts
This general crossed the Alps with elephants to fight Rome = Hannibal ~ Attila; Alaric; Spartacus

# Knights and Castles | Lords, ladies and things to joust with.
A knight fights on horseback with this long pole = Lance ~ Sword; Shield; Mace
This bridge can be raised to keep people out = Drawbridge ~ Suspension bridge; Footbridge; Gangplank
King John signed this in 1215 = Magna Carta ~ Domesday Book; Bill of Rights; Treaty of Paris
William the Conqueror won this battle in 1066 = Hastings/battle of hastings ~ Agincourt; Crecy; Bosworth
This stone tower was a castle’s last stronghold = Keep ~ Barbican; Bailey; Turret

# Gone Fishing | Tackle, bait and what’s on the line.
You put this wiggly bait on a hook = Worm/worms/nightcrawler ~ Cricket; Minnow; Leech
This floats and dips when a fish bites = Bobber ~ Sinker; Lure; Reel
This whiskered fish is a Southern favorite to fry = Catfish ~ Bass; Trout; Carp
Fishing with hand-tied feathers and a whipping cast = Fly fishing ~ Trolling; Noodling; Jigging
This big Missouri and Mississippi river fish has a snout like a boat oar = Paddlefish/spoonbill ~ Gar; Muskie; Sturgeon

# Must-See TV | Name the show.
Homer and Marge are the parents here = The Simpsons/simpsons ~ Family Guy; Bob’s Burgers; King of the Hill
Ross and Rachel were “on a break” on this show = Friends ~ Seinfeld; Frasier; Cheers
Dunder Mifflin sells paper on this show = The Office/office ~ Parks and Recreation; Superstore; 30 Rock
Its 1983 finale is still the most watched episode of any American TV series = MASH/m*a*s*h/m a s h ~ Cheers; Dallas; Happy Days
Rod Serling hosted this spooky show = The Twilight Zone/twilight zone ~ The Outer Limits; Night Court; The X-Files

# Toy Box | Name the toy.
This stretchy stuff comes in a plastic egg = Silly Putty ~ Play-Doh; Slime; Gak
You twist knobs to draw on this gray screen = Etch A Sketch/etch-a-sketch ~ Lite-Brite; Spirograph; Magna Doodle
He’s a potato with a mustache = Mr. Potato Head/potato head/mr potato head ~ Mr. Bean; Gumby; Stretch Armstrong
This doll craze had people fighting in stores in 1983 = Cabbage Patch Kids/cabbage patch ~ Beanie Babies; Furby; Tickle Me Elmo
This toy company made both Easy-Bake Ovens and the first Star Wars figures = Kenner ~ Mattel; Hasbro; Parker Brothers

# Chef’s Table | Cooking words, some of them fancy.
You cook pasta in this until it’s done = Boiling water/water ~ Milk; Oil; Wine
This spice makes gingerbread and pumpkin pie smell good, and comes in sticks = Cinnamon ~ Paprika; Oregano; Cumin
This Italian phrase means pasta is firm to the bite = Al dente ~ Al fresco; A la carte; Da capo
This mix of butter and flour thickens a sauce = Roux ~ Pesto; Aioli; Ganache
To cook something slowly in its own fat, like duck = Confit ~ Sous vide; Flambe; Braise

# Veggie Tales | Name the vegetable.
Bugs Bunny never goes without one = Carrot/carrots ~ Radish; Celery; Turnip
French fries are made from this = Potato/potatoes ~ Turnip; Carrot; Parsnip
Popeye gets strong on this = Spinach ~ Kale; Cabbage; Broccoli
Edamame are young ones of these = Soybeans/soybean/soy beans ~ Lima beans; Peas; Chickpeas
This cabbage cousin looks like green alien fractals = Romanesco ~ Kohlrabi; Bok choy; Radicchio

# Sweet Tooth | We give the slogan or a hint. You name the treat.
“Melts in your mouth, not in your hands” = M&M’s/m&ms/m and ms/mms ~ Skittles; Hershey’s Kisses; Reese’s Pieces
E.T. followed a trail of these = Reese’s Pieces/reeses pieces/reeses ~ Skittles; Jelly beans; Whoppers
“Taste the rainbow” = Skittles ~ Starburst; Nerds; Life Savers
This Swiss bar comes in triangles = Toblerone ~ Lindt; Milka; Ritter Sport
Marzipan is made from this nut = Almond/almonds ~ Hazelnut; Pistachio; Cashew

# Hats Off | Every answer goes on a head.
A baseball player wears this = Cap ~ Helmet; Beanie; Visor
Abraham Lincoln wore this tall hat = Stovepipe/top hat/stovepipe hat ~ Bowler; Derby; Fedora
A French painter might wear this flat wool hat = Beret ~ Fez; Toque; Boater
Indiana Jones wears this kind = Fedora ~ Panama; Stetson; Trilby
Panama hats are actually from this country = Ecuador ~ Colombia; Cuba; Costa Rica

# Starts With X or Y | Every answer starts with X or Y.
It’s the yellow part of an egg = Yolk/egg yolk ~ Yam; Yeast; Yarn
It’s a picture of your bones = X-ray/xray ~ X-axis; Xerox; Yearbook
It’s a shaggy ox from Tibet = Yak ~ Yeti; Yellowjacket; Yearling
This Christmas log burns in the fireplace = Yule/yule log ~ Yucca; Yew; Yarrow
This gas, number 54, is in some car headlights = Xenon ~ Yttrium; Ytterbium; Krypton

# Five Letters | Every answer has five letters.
It’s the opposite of late = Early ~ Sleep; Tardy; Later
You do this at a good joke = Laugh ~ Snore; Weeps; Shout
The moon pulls on the sea to make these = Tides/tide ~ Winds; Waves; Reefs
It’s a stage comedy full of slamming doors = Farce ~ Opera; Drama; Mimes
It’s the word for twelve dozen = Gross ~ Score; Dozen; Carat

# Rhymes With Moon | Every answer rhymes with moon.
You eat soup with it = Spoon ~ Fork; Noon; Prune
Lunchtime = Noon ~ Soon; June; Dune
It’s a hill of sand = Dune ~ Lagoon; Prune; Rune
This masked bandit raids the trash = Raccoon ~ Baboon; Loon; Cartoon
It’s a gold coin pirates loved, worth two escudos = Doubloon ~ Pantaloon; Platoon; Balloon

# Figures of Speech | Not to be taken literally.
It’s raining these animals = Cats and dogs ~ Frogs and toads; Pigs; Ducks
Break this for good luck on stage = A leg/leg ~ A mirror; An arm; A plate
Don’t look a gift one of these in the mouth = Horse/the horse ~ Pig; Dog; Bird
This word means a comparison using “like” or “as” = Simile ~ Metaphor; Idiom; Pun
“Jumbo shrimp” is one of these = Oxymoron ~ Palindrome; Hyperbole; Euphemism

# House Calls | What’s in the doctor’s bag, and who’s carrying it.
It’s what a doctor listens to your heart with = Stethoscope ~ Otoscope; Thermometer; Syringe
This animal doctor sees dogs and cats = Veterinarian/vet ~ Podiatrist; Zookeeper; Pharmacist
This doctor fixes bones = Orthopedist/orthopedic surgeon/orthopedic ~ Oncologist; Urologist; Optometrist
This doctor treats kidneys = Nephrologist ~ Allergist; Hematologist; Pulmonologist
“First, do no harm” goes with an oath named for him = Hippocrates ~ Galen; Asclepius; Aristotle

# Historic Speeches | We quote it. You name the speaker.
He said “I have a dream” = Martin Luther King/martin luther king jr/mlk ~ Malcolm X; John Lewis; Jesse Jackson
He took “one giant leap for mankind” = Neil Armstrong/armstrong ~ Buzz Aldrin; John Glenn; Alan Shepard
“Ask not what your country can do for you” was said by him = John F. Kennedy/kennedy/jfk ~ Franklin Roosevelt; Ronald Reagan; Lyndon Johnson
“Give me liberty, or give me death!” was said by him = Patrick Henry ~ Nathan Hale; Thomas Paine; John Hancock
He promised only “blood, toil, tears and sweat” = Winston Churchill/churchill ~ Franklin Roosevelt; Charles de Gaulle; Neville Chamberlain

# State Symbols | Flags, mottos and state everything. Name the state.
This state’s flag has a bear on it = California ~ Alaska; Montana; Wyoming
This state’s plates say “Famous Potatoes” = Idaho ~ Iowa; Maine; Oregon
This state is the “Live Free or Die” state = New Hampshire ~ Vermont; Montana; Texas
This state’s flag was designed by a schoolboy and shows the Big Dipper = Alaska ~ Hawaii; Arizona; Minnesota
It’s the only state flag that isn’t a rectangle = Ohio ~ Maryland; Colorado; New Mexico

# Missouri Made | People, places and food from our state.
The Gateway Arch is in this city = Saint Louis/st louis ~ Kansas City; Springfield; Columbia
Mark Twain grew up in this river town = Hannibal ~ Cape Girardeau; Sainte Genevieve; Saint Joseph
This president called Independence home = Harry Truman/truman/harry s truman ~ Dwight Eisenhower; Ulysses Grant; Warren Harding
It’s Missouri’s nickname, the state you have to convince = Show-Me State/show me/show me state ~ Volunteer State; Sooner State; Buckeye State
This outlaw was shot in Saint Joseph in 1882 = Jesse James ~ Cole Younger; Billy the Kid; John Dillinger

# American Cities | Name the city.
Disney World is near this Florida city = Orlando ~ Miami; Tampa; Jacksonville
Mardi Gras is a big party in this city = New Orleans ~ Miami; Mobile; Memphis
The Liberty Bell is in this city = Philadelphia/philly ~ Boston; Baltimore; Washington
The first capital under the Constitution was this city = New York/new york city/nyc ~ Philadelphia; Washington; Boston
Elvis’s home, Graceland, is in this city = Memphis ~ Nashville; Tupelo; Las Vegas

# Seeing Stars and Stripes | All about our flag.
She’s said to have sewn the first American flag = Betsy Ross/ross ~ Martha Washington; Molly Pitcher; Dolley Madison
He wrote The Star-Spangled Banner = Francis Scott Key/key ~ Irving Berlin; John Philip Sousa; Samuel Smith
It’s the flag’s nickname = Old Glory/stars and stripes ~ Union Jack; Lone Star; Tricolor
June 14 is this day = Flag Day ~ Memorial Day; Constitution Day; Arbor Day
He was “The March King” who wrote The Stars and Stripes Forever = John Philip Sousa/sousa ~ George M. Cohan; Aaron Copland; Scott Joplin

# Dance Floor | Steps, shoes and slides.
Do this dance in a line, with a “slide” to the left = Electric Slide/cha cha slide/electric ~ Moonwalk; Macarena; Mambo
Michael Jackson slid backward doing this = Moonwalk/the moonwalk ~ Robot; Worm; Hustle
Ballerinas stand on tiptoe in these shoes = Pointe shoes/pointe/toe shoes ~ Clogs; Tap shoes; Slippers
This ballroom dance is in three-four time = Waltz ~ Foxtrot; Rumba; Quickstep
This passionate Spanish dance uses castanets and stamping feet = Flamenco ~ Samba; Tango; Bolero

# Out in the Pasture | Who’s out there, and what they’re doing.
This animal gives us wool = Sheep ~ Cow; Pig; Rabbit
This animal says “hee-haw” = Donkey ~ Goat; Horse; Llama
He crows at sunrise = Rooster/cock ~ Hen; Drake; Gander
A castrated bull raised for beef = Steer ~ Heifer; Ox yoke; Stallion
The offspring of a male donkey and a female horse = Mule ~ Hinny; Zebra; Burro

# Into the Woods | Trees, and what comes from them.
Its leaf is on Canada’s flag, and its sap makes syrup = Maple/sugar maple ~ Pine; Oak; Birch
This tree by the pond is always weeping = Willow/weeping willow ~ Elm; Cypress; Birch
Koalas eat leaves from this tree = Eucalyptus/gum tree/gum ~ Bamboo; Acacia; Banyan
This tree turns gold each fall and is a living fossil from China = Ginkgo/gingko ~ Aspen; Larch; Magnolia
“Methuselah,” nearly 5,000 years old, is this kind of pine = Bristlecone/bristlecone pine ~ Ponderosa; Lodgepole; White

# Rock Collection | It rocks.
Marble starts out as this rock = Limestone ~ Granite; Sandstone; Basalt
This black volcanic glass made sharp arrowheads = Obsidian ~ Flint; Onyx; Coal
It’s called fool’s gold = Pyrite/iron pyrite ~ Mica; Quartz; Copper
It’s the softest mineral on the Mohs scale = Talc ~ Gypsum; Calcite; Chalk
This gem is fossilized tree sap = Amber ~ Topaz; Jet; Opal

# Shaking Ground | Hold on to something.
This scale used to rate earthquakes = Richter/richter scale ~ Fujita; Mohs; Kelvin
This California fault runs near San Francisco = San Andreas ~ New Madrid; Hayward; Wasatch
These plates move around on the Earth’s mantle = Tectonic/tectonic plates ~ Dinner; Continental; Magma
It’s the instrument that records earthquakes = Seismograph/seismometer ~ Barometer; Altimeter; Geiger counter
This Indonesian volcano’s 1883 blast was heard 3,000 miles away = Krakatoa/krakatau ~ Tambora; Vesuvius; Pinatubo

# Seven Seas | Name the water, or what’s in it.
It’s the ocean off California = Pacific/pacific ocean ~ Atlantic; Arctic; Indian
It’s the smallest and coldest ocean = Arctic/arctic ocean ~ Southern; Atlantic; Indian
This reef off Australia is the world’s largest = Great Barrier Reef/great barrier ~ Belize Reef; Red Sea Reef; Florida Reef
This Egyptian canal joins the Mediterranean and the Red Sea = Suez/suez canal ~ Panama; Erie; Corinth
It’s the narrow water between Spain and Morocco = Strait of Gibraltar/gibraltar ~ Bosporus; Strait of Hormuz; English Channel

# Totally Eighties | Big hair, small computers.
This puzzle cube drove everyone crazy = Rubik’s Cube/rubiks cube/rubiks ~ Simon; Tetris; Slinky
You played cassettes on this while jogging = Walkman ~ Boombox; Discman; iPod
This yellow circle ate dots and ran from ghosts = Pac-Man/pac man/pacman ~ Q*bert; Frogger; Donkey Kong
This wall came down in 1989 = Berlin Wall/berlin ~ Great Wall; Western Wall; Hadrian’s Wall
MTV’s first video, by the Buggles, said video killed this = The radio star/radio star/radio ~ Rock and roll; The movie star; The dinosaur

# Pixar and Pals | Name the character or the movie.
This space ranger says “To infinity and beyond!” = Buzz Lightyear/buzz ~ Woody; Rex; WALL-E
He’s the rat who cooks in Paris = Remy ~ Linguini; Gusteau; Templeton
In this movie, a boy visits the Land of the Dead = Coco ~ Encanto; Soul; Up
Carl ties thousands of these to his house = Balloons/balloon ~ Kites; Ropes; Birds
Of Riley’s emotions in Inside Out, this one is purple = Fear ~ Disgust; Anger; Joy

# Worlds of Magic | Name the place, the person or the spell.
Narnia is through the back of this = Wardrobe/closet ~ Mirror; Fireplace; Cave
This wizard says “You shall not pass!” = Gandalf ~ Dumbledore; Merlin; Saruman
Harry’s school house = Gryffindor ~ Slytherin; Hufflepuff; Ravenclaw
Tolkien’s Bilbo is this kind of creature = Hobbit ~ Dwarf; Elf; Gnome
She wrote A Wizard of Earthsea = Ursula K. Le Guin/le guin/ursula le guin ~ Anne McCaffrey; Madeleine L’Engle; Diana Wynne Jones

# At the Symphony | Composers, voices and who sits where.
Beethoven kept composing after losing this sense = Hearing ~ Sight; Smell; Touch
He was the child genius from Salzburg = Mozart/wolfgang amadeus mozart ~ Bach; Haydn; Schubert
It’s the lowest male singing voice = Bass ~ Baritone; Tenor; Alto
He wrote The Four Seasons = Vivaldi/antonio vivaldi ~ Handel; Pachelbel; Corelli
This Italian word means to play gradually louder = Crescendo ~ Staccato; Allegro; Legato

# Country Roads | Name the country singer.
He sang “The Thunder Rolls” = Garth Brooks ~ Tim McGraw; George Strait; Alan Jackson
This young star went from country to the Eras Tour = Taylor Swift ~ Carrie Underwood; Kacey Musgraves; Miranda Lambert
She was a coal miner’s daughter = Loretta Lynn/lynn ~ Dolly Parton; Patsy Cline; Tammy Wynette
He wrote “Your Cheatin’ Heart” and died at 29 = Hank Williams ~ Jimmie Rodgers; Lefty Frizzell; Patsy Cline
He’s the “King of Country” with 60 number one songs = George Strait/strait ~ George Jones; Conway Twitty; Kenny Rogers

# Gridiron | Football, from the end zone to the hall of fame.
You score one by running into the end zone = Touchdown ~ Goal; Field goal; Homer
It’s football’s biggest game = Super Bowl ~ Rose Bowl; World Series; Pro Bowl
He won seven Super Bowls = Tom Brady/brady ~ Joe Montana; Peyton Manning; Patrick Mahomes
It’s two points for tackling the ball carrier in his own end zone = Safety ~ Touchback; Sack; Conversion
The 1972 team that went undefeated = Miami Dolphins/dolphins/miami ~ Pittsburgh Steelers; Dallas Cowboys; Green Bay Packers

# Hoop Dreams | Basketball words and stars.
It’s two points when you slam it = Dunk/slam dunk ~ Layup; Free throw; Rebound
A shot from the foul line is worth this = One/1/one point ~ Two; Three; Zero
They call him King James = LeBron James/lebron ~ Kobe Bryant; Stephen Curry; Kevin Durant
He scored 100 points in one game in 1962 = Wilt Chamberlain/wilt/chamberlain ~ Bill Russell; Oscar Robertson; Kareem Abdul-Jabbar
He coached UCLA to ten national titles = John Wooden/wooden ~ Mike Krzyzewski; Dean Smith; Bobby Knight

# World Cup and More | Soccer, and a few of its cousins.
In most of the world, soccer is called this = Football ~ Rugby; Futsal; Kickball
Only this player may use hands = Goalkeeper/goalie/keeper ~ Striker; Defender; Captain
Three goals by one player = Hat trick ~ Triple crown; Turkey; Trifecta
This country has won the most men’s World Cups, five = Brazil ~ Germany; Italy; Argentina
He led Argentina to the 2022 title = Lionel Messi/messi ~ Diego Maradona; Cristiano Ronaldo; Kylian Mbappé

# Food From Far Away | We name the dish. You name the country.
Lasagna comes from this country = Italy ~ France; Spain; Portugal
Pierogi are from this country = Poland ~ Hungary; Germany; Russia
Kimchi comes from this country = Korea/south korea ~ Japan; Mongolia; Thailand
Pho is a noodle soup from this country = Vietnam ~ Laos; Cambodia; Malaysia
Moussaka, an eggplant casserole, is best known from here = Greece ~ Lebanon; Morocco; Bulgaria

# Time After Time | Clocks, calendars and leap years.
A leap year has this many days = 366 ~ 365; 364; 360
A decade is ten years, and this is a thousand = Millennium ~ Century; Eon; Epoch
“A.M.” means before this = Noon/midday ~ Midnight; Dawn; Breakfast
This pope gave us today’s calendar in 1582 = Gregory/pope gregory/gregory xiii ~ Pius; Urban; Julius
An imaginary line where the day changes, in the Pacific = International Date Line/date line ~ Prime Meridian; Equator; Tropic of Cancer

# All Aboard | Everything about trains, tall tales included.
A train runs on these = Tracks/rails/track/rail ~ Cables; Belts; Chains
He drives the train = Engineer/conductor ~ Porter; Brakeman; Fireman
This “steel-driving man” raced a steam drill and won = John Henry ~ Casey Jones; Paul Bunyan; Pecos Bill
This luxury train ran from Paris to Istanbul = Orient Express/the orient express ~ Trans-Siberian; Flying Scotsman; Blue Train
Japan’s bullet trains go by this name = Shinkansen ~ Maglev; Keikyu; Sakura

# Machine Shop | It cuts, drills or spins. Name it.
It spins the wood or metal while you cut = Lathe ~ Mill; Drill press; Band saw
It joins metal by melting it = Welding/weld ~ Riveting; Soldering; Bolting
This printer builds things up one layer at a time = 3D printer/3-d printer/3d ~ Laser printer; Plotter; Inkjet
“CNC” machines are controlled by these = Computers/computer/a computer ~ Cables; Cams; Chains
This part’s teeth turn a round motion into a straight one, with a pinion = Rack ~ Worm; Bevel; Cog

# Final Frontier | Astronauts, and what they flew.
He followed Neil Armstrong onto the moon = Buzz Aldrin/aldrin ~ John Glenn; Michael Collins; Alan Shepard
Of the Apollo missions, this number had “a problem” = 13/thirteen/apollo 13 ~ 11; 8; 17
This telescope has sent pictures from orbit since 1990 = Hubble/hubble space telescope ~ Webb; Kepler; Spitzer
This 1977 probe is the farthest thing people have ever made = Voyager 1/voyager/voyager one ~ Pioneer 10; New Horizons; Cassini
Yuri Gagarin orbited in this ship = Vostok 1/vostok ~ Soyuz; Sputnik; Mir

# Wise Words | We start the advice. You finish it.
Don’t cry over this when it’s spilled = Milk ~ Water; Soup; Juice
Don’t count these before they hatch = Chickens/your chickens ~ Eggs; Ducks; Turkeys
You can lead a horse to water, but you can’t make him do this = Drink ~ Swim; Eat; Run
“Early to bed and early to rise” was printed by this founding father = Benjamin Franklin/ben franklin/franklin ~ Thomas Jefferson; John Adams; James Madison
“A foolish consistency is the hobgoblin of little minds,” wrote this man = Ralph Waldo Emerson/emerson ~ Henry David Thoreau; Walt Whitman; Oscar Wilde

# Count on It | Every answer is a number.
Sides on a stop sign = Eight/8 ~ Six; Ten; Seven
Strings on a regular guitar = Six/6 ~ Four; Five; Eight
Squares on a chessboard = 64/sixty four ~ 72; 81; 100
Dots on a pair of dice, all added up = 42/forty two ~ 36; 21; 48
Amendments in the Constitution = 27/twenty seven ~ 25; 33; 21

# Animal Groups | We name the animal. You name the gang.
A group of wolves = Pack ~ Pride; Herd; Litter
A group of ants = Colony/army ~ Swarm; Flock; Troop
A group of flying geese makes this letter = V ~ W; S; X
A group of ferrets, no kidding = Business ~ Mischief; Committee; Bank
A group of flamingos = Flamboyance ~ Rainbow; Parade; Gala

# Nature’s Extremes | The biggest, fastest and strangest.
It’s the biggest land animal = African elephant/elephant ~ Hippo; Giraffe; Rhino
This animal sleeps hanging upside down = Bat/bats ~ Koala; Opossum; Lemur
This mammal lays eggs and has a duck’s bill = Platypus ~ Echidna; Beaver; Otter
These tiny “water bears” can survive in outer space = Tardigrades/tardigrade ~ Amoebas; Rotifers; Krill
This jellyfish relative, a “man o’ war,” isn’t one animal but this = Colony/a colony ~ Plant; Larva; Fungus

# Up in the Attic | Things nobody’s thrown out yet.
This holds old family pictures = Photo album/album/scrapbook ~ Jewelry box; Hope chest; Filing cabinet
Grandpa played these black vinyl discs = Records/record ~ Cassettes; Eight-tracks; Reels
You wrote letters on this before computers = Typewriter ~ Telegraph; Slide rule; Projector
A collector of stamps has this hobby = Philately/philatelist ~ Numismatics; Taxidermy; Calligraphy
This thin tissue of pressed gold covers old picture frames = Gold leaf/leaf/gilt/gilding ~ Patina; Lacquer; Veneer

# Laws and Judges | All rise.
A judge bangs this = Gavel ~ Mallet; Bell; Hammer
This many people sit on most criminal juries = Twelve/12 ~ Ten; Nine; Six
This right lets you stay silent, under this amendment = Fifth/5th/fifth amendment ~ First; Fourth; Second
This many justices are on the Supreme Court = Nine/9 ~ Seven; Eleven; Twelve
This 1803 case let courts strike down laws = Marbury v. Madison/marbury/marbury v madison ~ Dred Scott; Plessy v. Ferguson; McCulloch v. Maryland

# Queens, But Make It Weird | Royal clues, with a twist in every one.
He’s Prince Harry’s big brother, and Queen Elizabeth II was his grandma = William/prince william ~ Charles; Edward; George
Helena Bonham ____ played the Red Queen in Alice in Wonderland = Carter/helena bonham carter ~ Burton; Mirren; Depp
Two of Henry VIII’s queens had this name: Boleyn and of Cleves = Anne/ann ~ Jane; Mary; Margaret
Sir Walter ____ put Queen Elizabeth I in his 1821 novel Kenilworth = Scott/walter scott/sir walter scott ~ Raleigh; Stevenson; Dickens
John ____ played bass for Queen and wrote “Another One Bites the Dust” = Deacon/john deacon ~ Mercury; May; Taylor

# Capture the Flag | We show the flag. You name the country.
{flag:ca}Whose flag is this? = Canada ~ Austria; Peru; Denmark
{flag:jp}Whose flag is this? = Japan ~ Bangladesh; South Korea; Poland
{flag:gb}It’s called the Union Jack, and it belongs to this country = United Kingdom/great britain/britain/england/uk ~ Australia; New Zealand; Scotland
{flag:kr}Whose flag is this? = South Korea ~ Taiwan; Japan; Mongolia
{flag:za}Whose flag is this? = South Africa ~ Kenya; Jamaica; Mozambique

# Flag on the Play | We show the flag. You name the country.
{flag:it}Whose flag is this? = Italy ~ Ireland; Hungary; Mexico
{flag:ch}The real one is square. Whose flag is this? = Switzerland ~ Denmark; Georgia; Austria
{flag:in}Whose flag is this? = India ~ Niger; Ireland; Pakistan
{flag:gr}Whose flag is this? = Greece ~ Uruguay; Finland; Israel
{flag:cu}Whose flag is this? = Cuba ~ Puerto Rico; Chile; Panama

# Red Flags | They all have red in them. Name the country.
{flag:cn}Whose flag is this? = China ~ Vietnam; Russia; Taiwan
{flag:tr}Whose flag is this? = Turkey ~ Tunisia; Pakistan; Algeria
{flag:vn}Whose flag is this? = Vietnam ~ China; Somalia; Morocco
{flag:dk}It’s the oldest national flag still in use, from this country = Denmark ~ Norway; Switzerland; Iceland
{flag:ma}Whose flag is this? = Morocco ~ Vietnam; Ethiopia; Tunisia

# Raise the Flag | We show the flag. You name the country.
{flag:fr}Whose flag is this? = France ~ Netherlands; Russia; Luxembourg
{flag:de}Whose flag is this? = Germany ~ Belgium; Austria; Spain
{flag:il}Whose flag is this? = Israel ~ Greece; Finland; Argentina
{flag:jm}Whose flag is this? = Jamaica ~ Ghana; South Africa; Bahamas
{flag:np}It’s the only national flag that isn’t a rectangle or square = Nepal ~ Bhutan; Tibet; Sri Lanka

# States in Bad Shape | We show the outline. You name the state.
{state:TX}Name the state = Texas ~ Oklahoma; Utah; Idaho
{state:FL}Name the state = Florida ~ California; Louisiana; Maine
{state:CA}Name the state = California ~ Nevada; Florida; Oregon
{state:OK}Name the state = Oklahoma ~ Nebraska; Kansas; Texas
{state:ID}Name the state = Idaho ~ Montana; Illinois; Vermont

# State of the Union | We show the outline. You name the state.
{state:HI}Name the state = Hawaii ~ Alaska; Florida; Rhode Island
{state:MI}Name the state = Michigan ~ Wisconsin; Minnesota; Maine
{state:LA}Name the state = Louisiana ~ Mississippi; Arkansas; Missouri
{state:MD}Name the state = Maryland ~ Delaware; Virginia; Massachusetts
{state:WV}Name the state = West Virginia ~ Kentucky; Maryland; Tennessee

# Outline of Order | We show the outline. You name the state.
{state:AK}Name the state = Alaska ~ Hawaii; Maine; Washington
{state:MO}Name the state = Missouri ~ Arkansas; Iowa; Ohio
{state:NY}Name the state = New York ~ Pennsylvania; Vermont; Maine
{state:KY}Name the state = Kentucky ~ Virginia; Tennessee; Indiana
{state:MN}Name the state = Minnesota ~ Wisconsin; Iowa; North Dakota

# You Are Here | One state on the map is red. Name it.
{us:TX}The red one is this state = Texas ~ New Mexico; Oklahoma; Arizona
{us:TN}The red one is this state = Tennessee ~ Kentucky; Alabama; Virginia
{us:CO}The red one is this state = Colorado ~ Wyoming; Utah; Kansas
{us:IA}The red one is this state = Iowa ~ Nebraska; Illinois; Wisconsin
{us:VT}The red one is this state = Vermont ~ New Hampshire; Maine; Massachusetts

# Little Red States | One state on the map is red. Name it.
{us:FL}The red one is this state = Florida ~ Georgia; Texas; South Carolina
{us:NV}The red one is this state = Nevada ~ Utah; Arizona; Idaho
{us:AR}The red one is this state = Arkansas ~ Missouri; Mississippi; Oklahoma
{us:WY}The red one is this state = Wyoming ~ Colorado; Montana; Nebraska
{us:NH}The red one is this state = New Hampshire ~ Vermont; Maine; Connecticut

# Country Club | We show the outline. You name the country.
{land:IT}Name the country = Italy ~ Greece; Croatia; Norway
{land:AU}Name the country = Australia ~ Brazil; China; India
{land:IN}Name the country = India ~ Egypt; Mexico; Saudi Arabia
{land:FR}Name the country = France ~ Spain; Germany; Poland
{land:TH}Name the country = Thailand ~ Vietnam; Laos; Malaysia

# Shape-Shifters | We show the outline. You name the country.
{land:GB}Name the country = United Kingdom/great britain/britain/england/uk ~ Ireland; Japan; New Zealand
{land:CL}Name the country = Chile ~ Argentina; Norway; Vietnam
{land:JP}Name the country = Japan ~ Philippines; Indonesia; New Zealand
{land:MX}Name the country = Mexico ~ India; Turkey; Spain
{land:NO}Name the country = Norway ~ Finland; Chile; Italy

# Foreign Bodies | We show the outline. You name the place.
{land:CN}Name the country = China ~ India; Russia; Brazil
{land:NZ}Name the country = New Zealand ~ Japan; United Kingdom; Philippines
{land:MG}It’s this island off Africa = Madagascar ~ Sri Lanka; Taiwan; Cuba
{land:CU}Name the country = Cuba ~ Jamaica; Indonesia; Cyprus
{land:HR}It’s this country, wrapped around Bosnia = Croatia ~ Slovenia; Serbia; Greece

# Connect the Stars | We show the stars. You name what people see in them.
{sky:dipper}These seven stars are called this = Big Dipper/dipper ~ Pegasus; Great Bear; Southern Cross
{sky:orion}Look for his belt = Orion/orion the hunter ~ Hercules; Perseus; Sagittarius
{sky:leo}It’s this animal of the zodiac = Lion/leo ~ Bull; Ram; Scorpion
{sky:scorpius}It’s this creature with a curled tail = Scorpion/scorpius/scorpio ~ Snake; Dragon; Lizard
{sky:cassiopeia}This W is named for a vain queen of myth = Cassiopeia ~ Andromeda; Cleopatra; Hera

# Signs of the Times | Road signs, with the words left off.
{art:stop}The words are missing. It says this = Stop ~ Yield; Merge; Slow
{art:yield}The words are missing. It says this = Yield ~ Stop; Danger; Wrong way
{art:rail}It warns you about this = Railroad crossing/railroad/train/trains/train tracks/railroad tracks ~ Rough road; Road closed; Rest area
{art:slip}The road might be this = Slippery/slippery when wet/slick/wet ~ Winding; Bumpy; Narrow
{art:school}A sign with this shape means you’re near this = School/a school/school zone/school crossing ~ Hospital; Airport; Church

# Follow the Signs | What’s this sign trying to tell you?
{art:signal}This is up ahead = Traffic light/stoplight/traffic signal/stop light/signal ~ School bus; Train; Parking lot
{art:uturn}You can’t do this here = U-turn/u turn/make a u turn ~ Park; Pass; Honk
{art:merge}Cars are about to do this = Merge/merging ~ Stop; Turn around; Pass
{art:work}Orange signs with this shape are for this = Construction/road work/roadwork/work zone/road construction ~ Hospitals; Rest areas; Parks
{art:divided}This kind of highway starts here = Divided/divided highway ~ Toll; Two-lane; Scenic

# Short Circuit | Name the symbol from a wiring drawing.
{art:switch}In a circuit drawing, it’s this = Switch ~ Fuse; Bulb; Bell
{art:battery}In a circuit drawing, it’s this = Battery ~ Motor; Switch; Speaker
{art:resistor}In a circuit drawing, it’s this = Resistor ~ Coil; Battery; Fuse
{art:ground}In a circuit drawing, it’s this = Ground/earth ~ Antenna; Capacitor; Battery
{art:diode}In a circuit drawing, it’s this one-way part = Diode ~ Transistor; Inductor; Relay

# Sheet Music | Name the symbol you see on the page.
{art:sharp}It looks like a hashtag, and it raises a note = Sharp/a sharp ~ Natural; Clef; Rest
{art:flat}This sign lowers a note = Flat/a flat ~ Sharp; Tie; Rest
{art:quarter}In 4/4 time, this note gets one beat = Quarter note/quarter ~ Whole note; Eighth note; Grace note
{art:whole}In 4/4 time, this note gets four beats = Whole note/whole ~ Half note; Double note; Dotted note
{art:fermata}It’s nicknamed the bird’s eye, and it tells you to do this = Hold/hold the note/hold it/fermata ~ Repeat; Speed up; Stop playing

# Know When to Hold ’Em | We show the cards. You name the hand.
{cards:straight}These five make this hand = Straight/a straight ~ Flush; Full house; Ladder
{cards:pair}It isn’t much, but it’s this = Pair/a pair/pair of sevens/one pair ~ Three of a kind; Straight; High card
{cards:full}Three of one and two of another make this hand = Full house/a full house/boat ~ Two pair; Flush; Four of a kind
{cards:royal}It’s the best hand in poker = Royal flush/a royal flush ~ Full house; Straight; Four aces
{cards:deadman}Aces and eights are named for this unlucky fellow = Dead man/dead man’s hand/dead mans hand/wild bill hickok ~ Old Maid; Fool; Joker

# Shape Up | Name the shape or the angle.
{art:cube}Name this solid = Cube/a cube ~ Pyramid; Sphere; Prism
{art:cylinder}Name this solid = Cylinder/a cylinder ~ Cone; Sphere; Cube
{art:right}This angle is exactly 90 degrees = Right/right angle ~ Acute; Obtuse; Straight
{art:trapezoid}This shape has just one pair of parallel sides = Trapezoid ~ Rhombus; Pentagon; Rectangle
{art:torus}A math teacher calls a doughnut this = Torus/a torus ~ Sphere; Ellipse; Annulus

# A Question of Angles | Name the shape or the angle.
{art:cone}Put ice cream on it. It’s this solid = Cone/a cone ~ Cube; Cylinder; Pyramid
{art:acute}An angle under 90 degrees is this = Acute/acute angle ~ Obtuse; Right; Reflex
{art:obtuse}An angle over 90 degrees is this = Obtuse/obtuse angle ~ Acute; Right; Straight
{art:parallelogram}Two pairs of parallel sides and no right angles make this = Parallelogram ~ Trapezoid; Kite; Square
{clock:4.0}The hands of this clock make an angle of this many degrees = 120/one hundred twenty ~ 90; 100; 150

# Chart Toppers | We show the chart. You say what kind it is.
{art:pie}It’s named for a dessert = Pie chart/pie graph/pie ~ Bar chart; Doughnut hole; Cake chart
{art:bar}It’s this kind of chart = Bar chart/bar graph/bar ~ Line chart; Pie chart; Dot chart
{art:scatter}It’s this kind of chart, all dots = Scatter plot/scatter/scatterplot/scatter chart ~ Bar chart; Pie chart; Dot matrix
{art:bell}Some teachers grade on this curve = Bell curve/bell/normal curve/normal ~ Sine curve; S curve; Learning curve
{art:parabola}A tossed ball follows this curve, upside down = Parabola ~ Hyperbola; Spiral; Circle

# Bird’s-Eye View | We show the field from above. You name the game.
{art:baseball}You’d play this here = Baseball/softball ~ Cricket; Kickball; Soccer
{art:football}You’d play this here = Football ~ Soccer; Rugby; Lacrosse
{art:tennis}You’d play this here = Tennis/pickleball ~ Volleyball; Handball; Basketball
{art:hockey}You’d play this here = Hockey/ice hockey ~ Curling; Figure skating; Soccer
{art:curling}You’d slide a 40-pound stone here = Curling ~ Shuffleboard; Bocce; Bowling

# What Time Is It? | Read the clock. The kind with hands.
{clock:3.0}What time is it? = 3:00/3 oclock/three oclock/three/3 ~ 12:15; 9:00; 2:15
{clock:7.30}What time is it? = 7:30/half past seven/seven thirty ~ 6:35; 8:30; 6:40
{clock:4.45}What time is it? = 4:45/quarter to five/four forty five ~ 5:45; 9:20; 3:45
{clock:8.0}In military time, this evening hour is this = 2000/20:00/twenty hundred/20 hundred ~ 1800; 0800; 2200
{clock:1.20}In 50 minutes, it’ll be this time = 2:10/ten after two/two ten ~ 1:70; 2:20; 2:50

# Elementary | We show the symbol. You name the element.
{tile:O}This is the symbol for this element = Oxygen ~ Gold; Osmium; Iron
{tile:Ag}This is the symbol for this metal = Silver ~ Gold; Aluminum; Mercury
{tile:Fe}This is the symbol for this metal = Iron ~ Lead; Tin; Copper
{tile:Na}This is the symbol for this element = Sodium ~ Nitrogen; Nickel; Neon
{tile:Sn}This is the symbol for this metal = Tin ~ Zinc; Antimony; Lead

# Dots and Dashes | Read the Morse code.
{morse:...---...}In Morse code, this is a call for help = SOS ~ OSO; HELP; MAYDAY
{morse:.}In Morse code, this one dot is the most used letter = E ~ A; T; I
{morse:-}In Morse code, this one dash is this letter = T ~ E; O; M
{morse:---}In Morse code, this is this letter = O ~ S; M; T
{morse:-.-.}In Morse code, this is this letter = C ~ Q; X; Z

# Emoji Movies | Read the emoji. Name the movie.
{emo:🦁 👑}Name the movie = The Lion King/lion king ~ Madagascar; The Jungle Book; Born Free
{emo:🚢 🧊 💔}Name the movie = Titanic ~ Frozen; Jaws; The Perfect Storm
{emo:👻 🚫 🔫}Name the movie = Ghostbusters ~ Casper; Beetlejuice; Ghost
{emo:👨‍🚀 🚀 1️⃣ 3️⃣}Name the movie = Apollo 13/apollo thirteen ~ Gravity; The Martian; Interstellar
{emo:🤫 🐑 🐑}Name the movie = The Silence of the Lambs/silence of the lambs ~ Babe; Chicken Run; Mary Had a Little Lamb

# Emoji Movies: The Sequel | Read the emoji. Name the movie.
{emo:🧸 📖}Name the movie = Toy Story ~ Winnie the Pooh; Ted; Paddington
{emo:🔎 🐠}Name the movie = Finding Nemo/finding dory/nemo ~ Shark Tale; The Little Mermaid; Jaws
{emo:🏠 👦 😱}Name the movie = Home Alone ~ Matilda; Monster House; Parenthood
{emo:⏪ 🔮 🚗 ⚡}Name the movie = Back to the Future ~ Cars; Days of Thunder; Grease
{emo:1️⃣ ✈️ 🐦 🏠}Name the 1975 movie = One Flew Over the Cuckoo’s Nest/one flew over the cuckoos nest/cuckoo’s nest ~ The Birds; To Kill a Mockingbird; Birdman

# Emoji Movies: Popcorn Edition | Read the emoji. Name the movie or who’s in it.
{emo:🐟 🏊 🦈}Name the 1975 movie = Jaws ~ Free Willy; The Abyss; Splash
{emo:🦇 👨}Name the superhero movie = Batman ~ Ant-Man; Dracula; The Crow
{emo:🧙 👦 ⚡ 🦉}Name the wizard = Harry Potter/harry potter and the sorcerer’s stone ~ Merlin; Gandalf; Percy Jackson
{emo:💃 🐺}Name the 1990 movie = Dances with Wolves ~ Teen Wolf; Dirty Dancing; White Fang
{emo:🍎 🍽️ 👩 🙏 ❤️}Name the Julia Roberts movie = Eat Pray Love ~ Pretty Woman; Notting Hill; Mystic Pizza

# Emoji Sayings | Read the emoji. Say the saying.
{emo:🌧️ 🐱 🐶}It’s doing this outside = Raining cats and dogs/raining cats and dogs outside/cats and dogs ~ Snowing; Barking up a tree; Pouring buckets
{emo:🐦 🐦 1️⃣ 🗿}Say the saying = Kill two birds with one stone/two birds with one stone/two birds one stone ~ Birds of a feather; A bird in the hand; Stone the crows
{emo:🐘 🛋️ 🚪}Nobody wants to talk about it = Elephant in the room/the elephant in the room ~ Skeleton in the closet; Monkey on your back; Bull in a china shop
{emo:🥚 🥚 🥚 🧺}Don’t do this = Put all your eggs in one basket/all your eggs in one basket/eggs in one basket ~ Count your chickens; Cry over spilled milk; Walk on eggshells
{emo:🎁 🐴 👄}Don’t do this = Look a gift horse in the mouth/gift horse in the mouth/gift horse ~ Hold your horses; Beat a dead horse; Put the cart before the horse

# Emoji Story Time | Read the emoji. Name who’s in the story.
{emo:👧 🍲 🐻 🐻 🐻}Name the girl = Goldilocks ~ Gretel; Snow White; Little Red Riding Hood
{emo:🐷 🐷 🐷 🐺}There were three of these = Little pigs/pigs/three little pigs/pig ~ Wolves; Billy goats; Bears
{emo:👧 🍎 7️⃣}Name the princess = Snow White ~ Cinderella; Sleeping Beauty; Rapunzel
{emo:👠 🕛 🎃}Name the princess = Cinderella ~ Belle; Ariel; Aurora
{emo:👦 🐄 ➡️ 🌱 🌱}He made this trade and climbed up = Jack/jack and the beanstalk ~ Tom Thumb; Hansel; Peter

# Emoji Music | Read the emoji. Name the song.
{emo:⭐ ✨ ⭐}Sing it to a baby = Twinkle Twinkle Little Star/twinkle twinkle/twinkle little star ~ Rock-a-bye Baby; When You Wish Upon a Star; Starry Night
{emo:👴 🚜 🐮 🐷}Name the song = Old MacDonald/old macdonald had a farm ~ Baa Baa Black Sheep; The Farmer in the Dell; Bingo
{emo:🟡 🚢 🌊}Name the Beatles song = Yellow Submarine ~ Octopus’s Garden; Ticket to Ride; Yesterday
{emo:👁️ 🐅}Name the Rocky III song = Eye of the Tiger ~ Hungry Like the Wolf; Roar; Private Eyes
{emo:🟣 🌧️}Name the Prince song = Purple Rain ~ Raspberry Beret; When Doves Cry; Kiss

# Emoji Compounds | Put two pictures together to make one word.
{emo:🌧️ 🎀}Put them together = Rainbow ~ Raincoat; Ribbon; Waterfall
{emo:⭐ 🐟}Put them together = Starfish ~ Sunfish; Angelfish; Catfish
{emo:🐴 👟}Put them together = Horseshoe ~ Sawhorse; Horseplay; Racehorse
{emo:👁️ ⚽}Put them together = Eyeball ~ Eyelash; Football; Glass eye
{emo:🔑 🕳️}Put them together = Keyhole ~ Keyboard; Manhole; Keystone

# Emoji Places | Read the emoji. Name the place.
{emo:🗽 🍎}It’s this city = New York/new york city/nyc ~ Los Angeles; Boston; Paris
{emo:🎰 🎲 🏜️}It’s this city = Las Vegas/vegas ~ Reno; Phoenix; Atlantic City
{emo:🥐 🗼 🎨}It’s this city = Paris ~ Rome; Tokyo; Brussels
{emo:🎷 🎭 🦞}It’s this Louisiana city = New Orleans ~ Baton Rouge; Mobile; Memphis
{emo:🌉 🚋 🌫️}It’s this city = San Francisco ~ Seattle; Pittsburgh; San Diego

# Baby Pictures | We show the parent. You name the baby.
{emo:🐻}Its baby is called this = Cub ~ Pup; Calf; Kit
{emo:🐸}Its baby is called this = Tadpole/polliwog ~ Pup; Minnow; Larva
{emo:🐐}Its baby is called this = Kid ~ Lamb; Calf; Fawn
{emo:🦅}Its baby is called this = Eaglet ~ Chick; Hatch; Owlet
{emo:🦢}Its baby is called this = Cygnet ~ Gosling; Duckling; Swanlet

# Party Animals | We show one. You name a whole group of them.
{emo:🦁}A group of these is called this = Pride/a pride ~ Pack; Herd; Clan
{emo:🐟}A group of these is called this = School/a school/shoal ~ Pod; Litter; Flock
{emo:🐺}A group of these is called this = Pack/a pack ~ Pride; Gang; Colony
{emo:🦉}A group of these is called this = Parliament/a parliament ~ Congress; Murder; Hoot
{emo:🦒}A group of these is called this = Tower/a tower ~ Stretch; Ladder; Skyline

# What’s the Sound? | We show the animal. You make the noise.
{emo:🐮}It says this = Moo ~ Baa; Neigh; Oink
{emo:🐴}It says this = Neigh/whinny ~ Moo; Bray; Bleat
{emo:🦃}It says this = Gobble/gobble gobble ~ Cluck; Honk; Quack
{emo:🦉}It says this = Hoot/who/hoo ~ Caw; Coo; Chirp
{emo:🐘}Its loud call is named for this instrument = Trumpet ~ Trombone; Tuba; French horn

# Deck the Halls@xmas | It’s beginning to look a lot like a quiz.
It goes on the very top of the tree = Star/angel/a star or angel ~ Stocking; Wreath; Bow
Kids hang these by the chimney = Stockings/stocking ~ Mittens; Wreaths; Lights
People hung this silvery stuff on trees strand by strand = Tinsel/icicles/tinsel icicles ~ Garland; Holly; Ribbon
This country gave the world the Christmas tree custom = Germany ~ Norway; England; Russia
A helper of this inventor made the first electric Christmas tree lights in 1882 = Thomas Edison/edison ~ Nikola Tesla; Alexander Graham Bell; George Westinghouse

# Santa’s Workshop@xmas | He knows if you’ve been guessing.
Leave these out for Santa with a glass of milk = Cookies/cookie ~ Carrots; Brownies; Candy canes
His sleigh is pulled by these = Reindeer ~ Horses; Moose; Elves
He keeps this list and checks it twice = Naughty or nice/naughty and nice/naughty/nice ~ Groceries; Wishes; Chores
Two reindeer have names that mean thunder and lightning: Donner and this one = Blitzen ~ Comet; Dasher; Vixen
The real Saint Nicholas was a bishop in what is now this country = Turkey ~ Finland; Italy; Greece

# Here We Come A-Caroling@xmas | Name the carol, or fill in what’s missing.
Bells do this all the way = Jingle ~ Ring out; Chime; Clang
The fifth gift in “The Twelve Days of Christmas” is five of these = Golden rings/gold rings/rings ~ French hens; Calling birds; Swans
This king looked out on the feast of Stephen = Good King Wenceslas/wenceslas/king wenceslas ~ King Herod; Old King Cole; King Arthur
“Silent Night” was first sung in this country in 1818 = Austria ~ Germany; Switzerland; Sweden
“Jingle Bells” is thought to have been written for this other holiday = Thanksgiving ~ New Year’s; Easter; Halloween

# Christmas at the Movies@xmas | Holiday movies you’ve seen thirty times.
In this one, Kevin defends his house with paint cans = Home Alone ~ Elf; Jingle All the Way; Deck the Halls
Buddy leaves the North Pole for New York in this one = Elf ~ The Santa Clause; Fred Claus; Arthur Christmas
Ralphie wants this BB gun = Red Ryder/a red ryder bb gun/red ryder bb gun ~ Roy Rogers; Wyatt Earp; Buffalo Bill
George Bailey lives in this town in “It’s a Wonderful Life” = Bedford Falls ~ Pottersville; Grover’s Mill; Pine Ridge
In “Die Hard,” Hans Gruber takes over this tower on Christmas Eve = Nakatomi Plaza/nakatomi/nakatomi tower ~ Fox Plaza; Stark Tower; Century Tower

# Christmas Everywhere@xmas | How it’s done in other places.
Christmas comes in summer in this kangaroo country = Australia ~ Iceland; Canada; Scotland
In Mexico, kids swing a stick at one of these = Piñata/pinata ~ Drum; Snowman; Bell
Many families in Japan order this fast food for Christmas = KFC/fried chicken/kentucky fried chicken/chicken ~ Pizza; Burgers; Tacos
This horned beast scares naughty children in the Alps = Krampus ~ Golem; Yeti; Grendel
A giant straw one of these stands in Gävle, Sweden, and often gets burned down = Goat/yule goat/a goat ~ Reindeer; Horse; Pig

# Snow Business@xmas | Cold, white and all over the driveway.
It’s the classic snowman nose = Carrot/a carrot ~ Button; Potato; Coal
Two of these make his arms = Sticks/stick/twigs/branches ~ Brooms; Icicles; Skis
Every snowflake has this many sides or arms = 6/six ~ 4; 5; 8
Frosty came to life when they put this on him = Hat/a hat/silk hat/old silk hat ~ Scarf; Nose; Pipe
A Vermont farmer nicknamed Snowflake Bentley was the first to do this to one = Photograph it/photograph/take a picture/photo/picture ~ Weigh it; Name it; Freeze it

# Happy New Year@newyear | Stay up late for this one.
A ball drops here in New York every New Year’s Eve = Times Square ~ Central Park; Wall Street; Coney Island
These promises rarely make it to February = Resolutions/resolution/new year’s resolutions ~ Vows; Pledges; Diets
Southerners eat these for luck on New Year’s Day = Black-eyed peas/black eyed peas/blackeyed peas ~ Lima beans; Boiled peanuts; Pickled okra
Robert Burns wrote down this song that everybody sings at midnight = Auld Lang Syne ~ Danny Boy; Amazing Grace; Loch Lomond
In Spain, people eat 12 of these at midnight, one per chime = Grapes/grape ~ Olives; Figs; Almonds

# Trick or Treat@halloween | Costumes, candy and scary things.
You carve one of these into a jack-o’-lantern = Pumpkin/a pumpkin ~ Squash; Melon; Gourd
You dunk your head to do this at a party = Bob for apples/bobbing for apples/apple bobbing ~ Pin the tail; Carve pumpkins; Wash your hair
These orange, yellow and white treats split families = Candy corn ~ Circus peanuts; Butterscotch; Taffy
Before pumpkins, the Irish carved these = Turnips/turnip ~ Cabbages; Apples; Onions
Halloween grew out of this Celtic festival = Samhain ~ Beltane; Yule; Lughnasa

# Monster Mash@halloween | Things that go bump in the night.
Garlic keeps him away = Dracula/vampire/a vampire ~ Frankenstein; The Mummy; Bigfoot
A full moon turns a man into this = Werewolf/a werewolf/wolf ~ Vampire; Zombie; Bat
In the old movies, Frankenstein’s monster has bolts here = Neck/his neck ~ Forehead; Chest; Knees
This author was a teenager when she started “Frankenstein” = Mary Shelley/shelley ~ Jane Austen; Emily Brontë; Agatha Christie
Vlad the Impaler, who gave Dracula his name, ruled this land = Wallachia/romania ~ Moravia; Bohemia; Bavaria

# Turkey Day@thanks | Loosen your belt.
This orange pie comes after dinner = Pumpkin/pumpkin pie ~ Pecan; Peach; Lemon
Two people pull on this bone and make a wish = Wishbone/the wishbone ~ Funny bone; Drumstick; Backbone
This New York store has run the big parade since 1924 = Macy’s/macys ~ Bloomingdale’s; Gimbels; Sears
He made it a national holiday in 1863 = Abraham Lincoln/lincoln ~ George Washington; Ulysses S. Grant; Andrew Johnson
The writer who talked Lincoln into it also wrote this rhyme about a girl and a lamb = Mary Had a Little Lamb ~ Little Bo Peep; Baa Baa Black Sheep; Little Miss Muffet

# Be Mine@valentine | All about Valentine’s Day.
He shoots arrows and wears a diaper = Cupid ~ Mercury; Robin Hood; Apollo
A dozen red ones say I love you = Roses/rose ~ Tulips; Carnations; Lilies
XOXO stands for these two things = Hugs and kisses/kisses and hugs ~ Love and luck; Hearts and flowers; Kisses and candy
In Greek myth, Cupid went by this name = Eros ~ Ares; Hermes; Adonis
Sweethearts candies came from the company that made this old wafer = Necco/necco wafers/necco wafer ~ Nilla; Smarties; Pez

# Luck of the Irish@patrick | Wear the right color, or else.
Wear this color or get pinched = Green ~ Orange; Gold; White
He keeps his gold at the end of the rainbow = Leprechaun/a leprechaun ~ Genie; Troll; Banshee
Saint Patrick is said to have driven these out of Ireland = Snakes/snake ~ Rats; Wolves; Vikings
This city dyes its river green = Chicago ~ Boston; New York; Philadelphia
Kissing the Blarney Stone gives you the gift of this = Gab/the gift of gab/eloquence/talking ~ Luck; Gold; Second sight

# Hop to It@easter | Baskets, bunnies and spring.
He brings the baskets = Easter Bunny/the easter bunny/bunny/rabbit ~ Tooth Fairy; Peter Pan; Chick
You do this to eggs with vinegar and tablets = Dye them/dye/color them/color/decorate ~ Boil them; Hide them; Roll them
Kids bite these off the chocolate bunny first = Ears/the ears ~ Feet; Tail; Nose
Kids roll eggs every year on this famous lawn = White House/the white house/south lawn ~ Mount Vernon; Central Park; Capitol Hill
Peter Carl Fabergé made jeweled eggs for the rulers of this country = Russia ~ Austria; France; Sweden

# Star-Spangled Summer@july | All about the Fourth of July.
Red, white and blue ones light up the sky = Fireworks ~ Lanterns; Flares; Balloons
Kids write their names in the air with these = Sparklers/sparkler ~ Flashlights; Glow sticks; Roman candles
This Coney Island contest is all about eating these = Hot dogs/hot dog ~ Pies; Hamburgers; Corn
Jefferson and this rival both died on July 4, 1826 = John Adams/adams ~ James Monroe; Alexander Hamilton; Aaron Burr
He’s the only president born on July 4 = Calvin Coolidge/coolidge ~ Warren Harding; Zachary Taylor; Gerald Ford

# Officially Missouri | We have a state everything. Name it.
This stubborn animal is Missouri’s state animal = Mule/missouri mule/the mule ~ Ox; Donkey; Goat
This cold treat is the state dessert = Ice cream cone/ice cream ~ Funnel cake; Snow cone; Root beer float
This warm-up move is the state exercise = Jumping jacks/jumping jack ~ Push-ups; Sit-ups; Toe touches
This stringed thing is the state instrument = Fiddle/violin ~ Banjo; Guitar; Mandolin
This sea lily is the state fossil = Crinoid/crinoids ~ Trilobite; Ammonite; Mastodon

# Missouri’s Own | People from the Show-Me State.
He grew up in Hannibal and wrote about Tom Sawyer = Mark Twain/twain/samuel clemens ~ Harry Truman; T. S. Eliot; Langston Hughes
He spent part of his boyhood in Marceline, then drew a famous mouse = Walt Disney/disney ~ Walter Lantz; Chuck Jones; Jim Henson
This ragtime king wrote “Maple Leaf Rag” in Missouri = Scott Joplin/joplin ~ Jelly Roll Morton; W. C. Handy; Fats Waller
This St. Louis dancer became a star in Paris and a wartime spy = Josephine Baker/baker ~ Mata Hari; Lena Horne; Katherine Dunham
This general from Laclede led U.S. forces in World War I = John Pershing/pershing/john j pershing/black jack pershing ~ Omar Bradley; George Patton; Douglas MacArthur

# Gateway City | All about St. Louis.
St. Louis has one 630 feet tall = Arch/gateway arch/the arch/the gateway arch ~ Tower; Statue; Obelisk
This baseball team wears birds on a bat = Cardinals/st louis cardinals/the cardinals ~ Orioles; Blue Jays; Royals
St. Louis crust is thin, and it’s topped with this local cheese = Provel ~ Provolone; Colby; Edam
The story goes that somebody dropped pasta in hot oil and made this St. Louis dish = Toasted ravioli/fried ravioli/ravioli ~ Gooey butter cake; Pork steak; Slinger
This Finnish-born architect designed the Arch = Eero Saarinen/saarinen ~ Alvar Aalto; Louis Sullivan; Frank Lloyd Wright

# Cape Escape | All about Cape Girardeau and nearby.
Cape Girardeau sits on this river = Mississippi/mississippi river/the mississippi ~ Ohio; Missouri; Arkansas
SEMO teams go by this name = Redhawks/redhawk ~ Cardinals; Racers; Tigers
A long one of these in Cape is covered with painted scenes of the river town’s past = Wall/floodwall/flood wall/mural ~ Bridge; Barge; Water tower
A Cape Girardeau bridge that opened in 2003 is named for this congressman = Bill Emerson/emerson ~ Stan Musial; Kit Bond; Jason Smith
This talk-radio host was born in Cape Girardeau in 1951 = Rush Limbaugh/limbaugh ~ Paul Harvey; Larry King; Don Imus

# Show-Me the Way | Places around Missouri.
The state capital is named for this president = Thomas Jefferson/jefferson ~ Andrew Jackson; James Madison; George Washington
This lake, made by Bagnell Dam, is a boater’s favorite = Lake of the Ozarks/the lake of the ozarks/ozarks ~ Table Rock Lake; Lake Wappapello; Truman Lake
This country-music town claims more theater seats than Broadway = Branson ~ Sedalia; Hannibal; Joplin
Missouri touches this many other states, tied for the most = 8/eight ~ 5; 6; 7
The strongest of the 1811 and 1812 earthquakes were centered near this Bootheel town = New Madrid ~ Sikeston; Caruthersville; Kennett

# Sock Hop | Back to the fifties.
This hoop was the craze of 1958 = Hula hoop/hula-hoop ~ Frisbee; Yo-yo; Slinky
He played Ed Sullivan, and the camera stayed above his hips = Elvis Presley/elvis ~ Buddy Holly; Chuck Berry; Jerry Lee Lewis
Girls wore this animal on their skirts = Poodle/a poodle ~ Swan; Flamingo; Kitten
Kids wore coonskin caps because of this TV frontiersman = Davy Crockett/crockett ~ Daniel Boone; Kit Carson; Jim Bowie
This Soviet satellite set off the space race in 1957 = Sputnik/sputnik 1 ~ Vostok; Luna; Soyuz

# Groovy, Man | Back to the sixties.
Four lads from Liverpool, and lots of screaming = The Beatles/beatles ~ The Rolling Stones; The Monkees; The Who
They put a man on the moon in this year = 1969 ~ 1965; 1967; 1971
This 1969 festival took place on Max Yasgur’s farm = Woodstock ~ Altamont; Lollapalooza; Newport
This ship’s crew went where no man had gone before = Enterprise/the enterprise/uss enterprise ~ Galileo; Jupiter 2; Voyager
This doctor gave the first human heart transplant in 1967 = Christiaan Barnard/barnard ~ Jonas Salk; Michael DeBakey; Denton Cooley

# Disco Fever | Back to the seventies.
This shiny thing hung over the dance floor = Disco ball/mirror ball ~ Chandelier; Lava lamp; Strobe light
People paid money for this pet that just sat there = Pet rock/rock/a rock ~ Sea monkey; Ant farm; Chia Pet
These pants got wide at the ankle = Bell-bottoms/bell bottoms/bellbottoms/flares ~ Knickers; Culottes; Capris
This brothers’ band sang most of the hits in “Saturday Night Fever” = Bee Gees/the bee gees ~ The Osmonds; The Jacksons; The Doobie Brothers
In 1972, this game became Atari’s first hit = Pong ~ Asteroids; Space Invaders; Breakout

# The Big Hair Decade | Back to the eighties.
You’d fix a tape with this school supply = Pencil/a pencil ~ Ruler; Stapler; Eraser
You lined up the colors on this puzzle = Rubik’s Cube/rubiks cube ~ Simon; Lite-Brite; Tetris
This movie alien loved Reese’s Pieces = E.T./et/e t ~ ALF; Yoda; Mork
In 1980, everybody asked who shot him = J.R. Ewing/jr/j r/j r ewing/jr ewing/ewing ~ Blake Carrington; Thomas Magnum; Boss Hogg
In 1986, millions of people tried to make this human chain from New York to California = Hands Across America ~ Live Aid; We Are the World; Farm Aid

# Nineties Kids | You had to be there. Some of you were.
You had to feed this digital pet on a keychain = Tamagotchi/giga pet ~ Furby; Game Boy; Pokémon
You were out of luck if somebody picked this up while you were online = Phone/the phone/telephone ~ Remote; Mouse; Newspaper
You had to do this to a tape before you took it back to the store = Rewind it/rewind ~ Label it; Erase it; Dust it
She was the first cloned mammal from an adult cell = Dolly/dolly the sheep ~ Daisy; Bessie; Clover
Van Halen’s “Right Now” played in the ads for this clear cola = Crystal Pepsi ~ Tab Clear; Surge; Zima

# As If! The Nineties | More from the decade of dial-up.
Will Smith was the Fresh Prince of this place = Bel-Air/bel air/belair ~ Beverly Hills; Malibu; Compton
People collected these beanbag animals like gold = Beanie Babies/beanie baby ~ Care Bears; Furbies; Pound Puppies
People feared this bug would crash computers at the end of 1999 = Y2K/y2k bug/millennium bug ~ Melissa; ILOVEYOU; Morris worm
This Kurt Cobain band made “Nevermind” = Nirvana ~ Pearl Jam; Soundgarden; Alice in Chains
In “Seinfeld,” a grumpy cook sold this = Soup ~ Bagels; Hot dogs; Muffins

# New Millennium | From the year 2000 on.
This Apple gadget put 1,000 songs in your pocket = iPod/ipod ~ iPad; iPhone; iMac
Millions of people raced through books about this young wizard = Harry Potter ~ Percy Jackson; Merlin; Frodo Baggins
Kelly Clarkson won the first season of this show in 2002 = American Idol ~ The Voice; Star Search; The X Factor
This planet lost its job in 2006 = Pluto ~ Eris; Ceres; Neptune
This phone from Motorola was the thin one to have in 2004 = Razr/motorola razr ~ Sidekick; Chocolate; Treo

# Kids’ Table | Grown-ups, let them have a chance.
Say “milk” ten times fast. What do cows drink? = Water ~ Milk; Juice; Cream
A spider has this many legs = 8/eight ~ 6; 10; 4
A caterpillar turns into this = Butterfly/moth/a butterfly/butterfly or moth ~ Beetle; Bee; Worm
It’s the only mammal that can truly fly = Bat/bats ~ Flying squirrel; Ostrich; Penguin
An octopus has this many hearts = 3/three ~ 1; 2; 8

# Playground Rules | No cutting in line.
“Tag, you’re” this = It ~ Out; In; Caught
Rock beats these = Scissors ~ Paper; Water; Fire
You toss a stone and jump on squares in this game = Hopscotch ~ Four square; Red rover; Jacks
In this game, you yell “Red” this, “send Billy right over!” = Rover/red rover ~ Robin; Ribbon; Rider
Miss Mary Mack had buttons of this metal all down her back = Silver ~ Gold; Copper; Brass

# Pajama Party | Things you’d do or need at a sleepover.
You throw these at each other, and feathers fly = Pillows/pillow ~ Blankets; Slippers; Socks
She pays cash for what you leave under your pillow = Tooth fairy/the tooth fairy ~ Mother Goose; Easter Bunny; Sandman
Owls and raccoons are up all night, so they’re this = Nocturnal ~ Hibernating; Extinct; Diurnal
Dreams mostly happen in this three-letter kind of sleep = REM/rem sleep ~ ZZZ; EEG; ESP
It’s the fancy word for sleepwalking = Somnambulism ~ Narcolepsy; Insomnia; Apnea

# Dad Jokes | We tell the joke. You give the punch line. Sorry.
What do you call a fake noodle? = An impasta/impasta/imposter ~ A spaghet-no; A fettu-phony; A mock-aroni
Why did the scarecrow win an award? He was outstanding in his = Field ~ Hat; Class; Barn
What do you call a bear with no teeth? = A gummy bear/gummy bear/gummy ~ A teddy bear; A soft bite; A bare bear
Why can’t you trust an atom? They make up = Everything ~ Stories; Nothing; Molecules
What’s brown and sticky? = A stick/stick ~ Syrup; Molasses; Glue

# Dad Jokes: He’s Still Going | We tell the joke. You give the punch line. Sorry again.
What did the ocean say to the beach? Nothing, it just = Waved/wave ~ Left; Foamed; Shrugged
What do you call cheese that isn’t yours? = Nacho cheese/nacho ~ Swiped cheese; Not-zarella; Gouda grief
Why did the bicycle fall over? It was = Two tired/too tired/2 tired ~ Unbalanced; Wheely sad; Broken
I’d tell you a chemistry joke, but I wouldn’t get a = Reaction ~ Laugh; Bond; Solution
Parallel lines have so much in common. It’s a shame they’ll never = Meet ~ Marry; Bend; Talk

# The Throne Room | Yes, it’s about the bathroom.
Over or under? Families have split over it = Toilet paper ~ Towels; Coats; Curtains
Doctors sort poop into seven types with a chart named for this English city = Bristol ~ Bath; Blackpool; Birmingham
This Thomas really did sell toilets in London, but he didn’t invent them = Thomas Crapper/crapper ~ Thomas Flushing; Thomas Loo; Thomas Kohler
Wombat poop comes in this shape = Cubes/cube/square/squares ~ Spirals; Stars; Rings
Ancient Romans washed clothes with this, and an emperor taxed it = Urine/pee ~ Wine; Vinegar; Seawater

# Grandma’s Kitchen | Things she never needed a recipe for.
The secret to flaky crust is keeping this cold = Butter/lard/shortening/fat/the butter ~ Sugar; Milk; Apples
Don’t leave this heavy black pan soaking, or it’ll rust = Cast iron/cast iron skillet/skillet/iron skillet ~ Wok; Roaster; Double boiler
Baking powder is baking soda plus a dry one of these = Acid/an acid ~ Sugar; Salt; Starch
Cook flour in fat to thicken gravy, and you’ve made this = Roux/a roux ~ Slurry; Custard; Glaze
Cream of tartar is left over from making this = Wine ~ Cheese; Vinegar; Beer

# Also Known As | We give one name. You give the other.
Samuel Clemens signed his books this way = Mark Twain/twain ~ Lewis Carroll; O. Henry; George Orwell
Theodor Geisel rhymed under this name = Dr. Seuss/dr seuss/doctor seuss/seuss ~ Shel Silverstein; Mother Goose; A. A. Milne
Marion Morrison rode tall under this name = John Wayne/wayne ~ Roy Rogers; Clint Eastwood; Gene Autry
Reginald Dwight plays piano under this name = Elton John ~ Billy Joel; Liberace; Ray Charles
Agnes Gonxha Bojaxhiu was known around the world by this name = Mother Teresa/teresa ~ Golda Meir; Mata Hari; Evita

# British for Beginners | They say it one way. You say it ours.
It’s what the British call fries = Chips ~ Crisps; Wedges; Mash
It’s what the British call an elevator = Lift/a lift ~ Hoist; Riser; Escalator
Baby’s wearing one of these, which we’d call a diaper = Nappy/a nappy ~ Bib; Romper; Dummy
Look for your spare tire in this part of a British car = Boot/the boot ~ Bonnet; Wing; Bumper
A Brit who’s gobsmacked is this = Astonished/amazed/surprised/shocked/stunned/speechless ~ Hungry; Injured; Sleepy

# Knock on Wood | Good luck, bad luck and what to do about it.
Break one and get seven years of bad luck = Mirror/a mirror ~ Plate; Window; Clock
Find one of these with four leaves = Clover/a clover ~ Ivy; Rose; Fern
Toss a pinch of this over your left shoulder = Salt ~ Pepper; Sugar; Sand
Actors call “Macbeth” this instead of saying its name in a theater = The Scottish Play/scottish play ~ The Cursed Crown; The Dark Drama; The Bard’s Folly
Many hotels skip this floor = 13/thirteen/13th/thirteenth ~ 7; 12; 14

# Fear Itself | We name the phobia, or describe it.
Arachnophobes run from these = Spiders/spider ~ Snakes; Mice; Clowns
Claustrophobes can’t stand these = Small spaces/tight spaces/closed spaces/enclosed spaces/being closed in ~ Heights; Crowds; Santa
Acrophobes should skip the Ferris wheel. They fear this = Heights/high places/height ~ Speed; Music; Lights
Coulrophobes stay home when this kind of performer comes to town = Clowns/clown ~ Magicians; Mimes; Acrobats
Triskaidekaphobes fear this number = 13/thirteen ~ 3; 7; 666

# Alpha, Bravo | The way pilots spell things out loud.
In the pilot’s alphabet, C is this = Charlie ~ Coca; Captain; Cobra
T is this dance = Tango ~ Twist; Two-step; Tarantella
G is this sport = Golf ~ Gymnastics; Guts; Greco
Q is this Canadian place = Quebec ~ Queen Charlotte; Quidi Vidi; Quesnel
It’s the only letter named for a month = N/november ~ J; M; A

# Cleared for Takeoff | Everything about flying but the peanuts.
Pilots sit in this part of the plane = Cockpit/flight deck/the cockpit ~ Galley; Cabin; Hangar
Controllers watch planes from this tall building = Tower/control tower/the tower ~ Silo; Lighthouse; Terminal
Runway 18 points this way = South ~ North; East; West
A plane’s “black box” is really this color = Orange/bright orange ~ Black; Yellow; White
A plane in trouble sends this code by radar = 7700 ~ 7500; 7600; 1200

# Layer by Layer | All about 3D printing.
A 3D printer melts this off a spool = Filament/plastic ~ Wire; Yarn; Solder
This common plastic for 3D printing is made from corn or sugarcane = PLA ~ Nylon; ABS; PVC
It’s the melty mess you get when a print comes loose, named for a food = Spaghetti ~ Oatmeal; Coleslaw; Taffy
Software does this to a model before you print it, like a deli does to ham = Slices/slice/slicing/slicer ~ Weighs; Wraps; Pickles
The STL file got its name from this, the first kind of 3D printing = Stereolithography/stereo lithography ~ Steel lathing; Stencil layering; Solid tooling

# Mind the Gears | Machines, and how they turn.
Turn a normal screw to the left and it does this = Loosens/loosen/loosens up/gets loose/unscrews ~ Tightens; Strips; Bends
It’s the shape of most bolt heads = Hexagon/hex/six sided ~ Square; Octagon; Circle
It’s the twisting force a wrench gives = Torque ~ Thrust; Shear; Tension
A 10-tooth gear drives a 40-tooth gear. It turns this many times for each turn of the big one = 4/four ~ 2; 10; 40
Bend steel past this point and it won’t spring back = Yield point/yield/elastic limit/yield strength ~ Melting point; Fatigue limit; Dew point

# Forwards and Backwards | Every answer reads the same both ways.
A baby calls Mother this = Mom/mum ~ Dad; Nan; Sis
It’s the middle of the day = Noon ~ Dusk; Midday; Tide
Paddle this boat of the Arctic = Kayak ~ Canoe; Raft; Umiak
This spinning part lifts a helicopter = Rotor ~ Engine; Wing; Turbine
This word for a belief is also a 2020 movie that runs both ways = Tenet ~ Civic; Creed; Dogma

# Sounds Like | Two words that sound alike.
A rabbit, or what’s on your head = Hare/hair ~ Cap; Bunny; Mane
It’s a flower, or what you bake with = Flour/flower ~ Rose; Sugar; Petal
It’s a grizzly, or what your feet are at the beach = Bare/bear ~ Sandy; Wet; Tan
It’s a church table, or what a tailor does = Altar/alter ~ Pew; Hem; Pulpit
It’s an army officer, or a piece of corn = Colonel/kernel ~ Major; Cob; General

# Ology 101 | We name the subject. You name the study of it.
Biologists study this = Life/living things ~ Rocks; Weather; Stars
Zoologists study these = Animals/animal ~ Zoos; Plants; People
Meteorologists study this, not meteors = Weather/the weather ~ Space; Metals; Oceans
Entomologists study these = Insects/bugs/insect/bug ~ Words; Fossils; Fish
Ichthyologists study these = Fish/fishes ~ Lizards; Itches; Birds

# Named for a Person | It’s a thing now, but it was somebody first.
Lord Whoever ate meat between bread = Sandwich/the sandwich ~ Burger; Hoagie; Biscuit
This toy bear got its name from President Roosevelt = Teddy bear/teddy ~ Smokey; Yogi; Pooh
A Frenchman in tights gave his name to this acrobat’s outfit = Leotard ~ Tutu; Bloomers; Unitard
This Irish land agent’s neighbors shunned him, so we got this word = Boycott ~ Lynch; Maverick; Hooligan
This button-up sweater is named for the earl who led the Charge of the Light Brigade = Cardigan ~ Pullover; Turtleneck; Jumper

# Pizza Party | One category, eight slices.
It’s America’s favorite pizza topping = Pepperoni ~ Mushrooms; Olives; Anchovies
This city is famous for deep dish = Chicago ~ Detroit; New York; New Haven
Hawaiian pizza was invented in this country = Canada ~ United States; Italy; Greece
This green leaf goes on a Margherita pizza = Basil ~ Oregano; Spinach; Arugula
“Pepperoni” comes from an Italian word for this vegetable = Pepper/peppers/bell pepper ~ Onion; Eggplant; Tomato

# Happy Campers | Tents, fires and bug spray.
Chocolate, marshmallow and graham crackers make this = S’more/smores/smore/s’mores ~ Moon pie; Fudge; Rice Krispies treat
“Leaves of three, let it be” warns about this = Poison ivy/poison oak ~ Clover; Nettles; Ragweed
Old-timers say moss grows on this side of a tree. Really, it’ll grow on any side = North/the north side ~ South; East; Sunny
Pull this off you with tweezers, straight up = Tick/a tick ~ Leech; Mosquito; Chigger
Tie a loop that won’t slip with this knot, where a rabbit goes around the tree = Bowline ~ Clove hitch; Square knot; Sheepshank

# Secret Ingredients | We name the food. You name what’s in it.
Tofu is made from this bean = Soybean/soy/soybeans/soy beans ~ Lima bean; Black bean; Kidney bean
Hummus starts with these = Chickpeas/garbanzo beans/chick peas/garbanzos ~ Lentils; Lima beans; Peanuts
Nutella is made with this nut = Hazelnut/hazelnuts ~ Pecan; Walnut; Cashew
Worcestershire sauce is made with these little fish = Anchovies/anchovy ~ Sardines; Minnows; Herring
Gummy bears get their chew from this animal protein = Gelatin/collagen ~ Casein; Whey; Lard

# School Daze | There’s no hall pass for this one.
The three R’s are reading, writing and this = Arithmetic/rithmetic/math ~ Recess; Religion; Rhyming
It’s the only class where you’re graded on dodgeball = Gym/pe/p e/physical education/gym class ~ Art; Music; Shop
Baking soda and this make a science-fair volcano erupt = Vinegar ~ Bleach; Salt; Milk
This sentence uses every letter: “The quick brown fox jumps over the lazy” this = Dog ~ Cat; Frog; Sheep
“My Very Educated Mother Just Served Us Nachos” is a trick for remembering these = Planets/the planets ~ Oceans; Presidents; Kingdoms

# Laundry Day | It’s never really done.
The dryer always eats one of these = Sock/a sock/socks ~ Shirt; Button; Towel
Clean this screen after every load = Lint/lint trap/lint screen/lint filter ~ Bug; Water; Window
Don’t wash these with the whites, or everything turns pink = Reds/red/red clothes ~ Jeans; Blacks; Towels
A square with a circle in it means this on a clothes tag = Tumble dry/dryer/dry/machine dry ~ Hand wash; Iron; Bleach
A triangle on a clothes tag is about this = Bleach ~ Ironing; Drying; Wringing

# Texts From Grandma | She’s learning. Say what she means.
{emo:🎂 🎈 🎁}She means this = Happy birthday/birthday ~ Congratulations; Get well; Good night
{emo:🍆 🍑}Grandma’s off to the farmers market, and nobody will tell her why we’re giggling. One’s what the British call an aubergine. The other’s this = Peach/a peach ~ Apricot; Nectarine; Plum
{emo:😂}She used it at a funeral. It isn’t sad: it’s officially the “face with tears of” this = Joy ~ Grief; Pain; Laughter
{emo:🙏}In Japan, where emoji caught on, this can mean “please” or this = Thank you/thanks/thank you very much ~ Hello; High five; Good luck
{emo:🍥}Grandma thought it was a cookie. This ramen topping is a swirled cake made of this = Fish ~ Rice; Tofu; Radish

# Odd Jobs | We describe the work. You name the job.
He puts shoes on horses = Farrier/blacksmith ~ Cobbler; Jockey; Groom
A cobbler fixes these = Shoes/shoe/boots ~ Streets; Clocks; Pies
A sommelier knows this = Wine ~ Cheese; Sleep; Perfume
A cooper makes these = Barrels/barrel/casks ~ Chicken coops; Copper pots; Wagons
A fletcher makes these = Arrows/arrow ~ Candles; Saddles; Flutes

# It’s Raining Records | Extreme weather, by the numbers.
He’s the tallest man on record, at 8 feet 11 = Robert Wadlow/wadlow ~ Andre the Giant; Paul Bunyan; Yao Ming
It’s the fastest animal in a dive = Peregrine falcon/falcon/peregrine ~ Bald eagle; Swift; Osprey
The coldest weather ever measured was on this continent = Antarctica ~ Asia; North America; Europe
It’s the biggest single flower in the world, and it smells like rotten meat = Rafflesia/corpse lily/corpse flower ~ Lotus; Sunflower; Magnolia
This desert in Chile is the driest one outside the poles = Atacama ~ Gobi; Mojave; Kalahari

# Out With the Old@newyear | Saying goodbye to the year.
Everybody does this from ten to one before midnight = Count down/countdown/count ~ Sing; Clap; Pray
This bubbly drink pops open at midnight = Champagne ~ Root beer; Eggnog; Cider
January is named for this Roman god with two faces = Janus ~ Mars; Jupiter; Neptune
He hosted “New Year’s Rockin’ Eve” for decades = Dick Clark/clark ~ Casey Kasem; Regis Philbin; Bob Barker
This country’s New Year’s party is called Hogmanay = Scotland ~ Ireland; Norway; Wales

# Things Engineers Say | You’ll hear these on any job site.
If it moves and it shouldn’t, use this sticky fix = Duct tape/tape/duck tape ~ Glue; Bubble gum; Caulk
If it doesn’t move and it should, spray it with this = WD-40/wd40/wd 40 ~ Hair spray; Windex; Paint
Measure this many times, cut once = Twice/two/2/2 times/two times ~ Three times; Ten times; Never
His law says anything that can go wrong will = Murphy/murphys/murphys law ~ Moore; Parkinson; Newton
This “razor” says the simplest explanation is usually best = Occam’s razor/occams/occam/ockham ~ Hanlon’s razor; Gillette’s razor; Sweeney’s razor

# Get Off My Lawn | Yard work, and the pests that ruin it.
Kids make a wish and blow the fluff off this weed = Dandelion/dandelions ~ Clover; Thistle; Crabgrass
This pink plastic bird stands on lawns = Flamingo/flamingos ~ Swan; Duck; Goose
This nearly blind digger leaves tunnels all over the yard = Mole/moles ~ Rabbit; Skunk; Squirrel
The first number on a bag of fertilizer is for this element = Nitrogen ~ Phosphorus; Potassium; Iron
This vine from Asia was planted to hold soil, then swallowed the South = Kudzu ~ Ivy; Wisteria; Honeysuckle

# Cat Got Your Tongue | More cat facts. You’re welcome.
They say a falling cat always lands on these = Feet/its feet/paws ~ Tail; Back; Head
A cat checks whether it’ll fit through a gap with these = Whiskers/whisker ~ Ears; Claws; Paws
People in this ancient land worshiped a cat goddess named Bastet = Egypt/ancient egypt ~ Greece; Rome; Persia
About four out of five orange cats are this = Male/males/boys/boy ~ Female; Left-handed; Deaf
Cats can’t taste this = Sweet/sweets/sugar/sweetness ~ Salty; Sour; Bitter

# Flag Day | We show the flag. You name the country.
{flag:ie}Whose flag is this? = Ireland ~ Italy; Ivory Coast; India
{flag:se}Whose flag is this? = Sweden ~ Norway; Finland; Denmark
{flag:ua}Whose flag is this? = Ukraine ~ Sweden; Poland; Kazakhstan
{flag:th}Whose flag is this? = Thailand ~ Costa Rica; Cambodia; Netherlands
{flag:et}Whose flag is this? = Ethiopia ~ Ghana; Bolivia; Senegal

# Pin the State | One state on the map is red. Name it.
{us:GA}The red one is this state = Georgia ~ Alabama; South Carolina; Florida
{us:OH}The red one is this state = Ohio ~ Indiana; Pennsylvania; Michigan
{us:MS}The red one is this state = Mississippi ~ Alabama; Louisiana; Arkansas
{us:NE}The red one is this state = Nebraska ~ Kansas; South Dakota; Iowa
{us:DE}The red one is this state = Delaware ~ New Jersey; Maryland; Connecticut

# Emoji Books | Read the emoji. Name the book.
{emo:🕷️ 🐷 🕸️}Name the book = Charlotte’s Web/charlottes web ~ Babe; Animal Farm; James and the Giant Peach
{emo:🟢 🍳 🍖}Name the Dr. Seuss book = Green Eggs and Ham ~ Hop on Pop; The Lorax; Fox in Socks
{emo:👨‍🦳 🐋 ⚓}Name the book = Moby-Dick/moby dick ~ Jaws; Treasure Island; Robinson Crusoe
{emo:🐭 🐭 👨 👨}Name the Steinbeck book = Of Mice and Men ~ East of Eden; Cannery Row; The Pearl
{emo:👴 🎣 🌊}Name the Hemingway book = The Old Man and the Sea/old man and the sea ~ A Farewell to Arms; The Sun Also Rises; To Have and Have Not

# Opposite Titles | We turned a song title around. Name the real song.
“Hold Perfectly Still,” Not by Taylor Swift = Shake It Off ~ Blank Space; Love Story; Bad Blood
“Blue-Eyed Boy,” Not by Van Morrison = Brown Eyed Girl/browneyed girl ~ Moondance; Gloria; Domino
“Elevator to the Basement,” Not by Led Zeppelin = Stairway to Heaven ~ Kashmir; Black Dog; Whole Lotta Love
“Campground Maine,” Not by the Eagles = Hotel California ~ Take It Easy; Desperado; Lyin’ Eyes
“Forward in White,” Not by AC/DC = Back in Black ~ Highway to Hell; Thunderstruck; Hells Bells

# Opposite Titles: Side B
“Fire Fire Grandpa,” Not by Vanilla Ice = Ice Ice Baby ~ Play That Funky Music; Ninja Rap; Cool as Ice
“New City Sidewalk,” Not by Lil Nas X = Old Town Road ~ Industry Baby; Panini; Montero
“Yellow Drought,” Not by Prince = Purple Rain ~ When Doves Cry; Little Red Corvette; Raspberry Beret
“Sour Grown-Up of Yours,” Not by Guns N’ Roses = Sweet Child o’ Mine/sweet child of mine ~ Paradise City; Welcome to the Jungle; November Rain
“Black Funeral,” Not by Billy Idol = White Wedding ~ Rebel Yell; Dancing with Myself; Eyes Without a Face

# Opposite Titles: Flip It Again
“Here Goes the Moon,” Not by the Beatles = Here Comes the Sun ~ Yesterday; Let It Be; Hey Jude
“Ring of Ice,” Not by Johnny Cash = Ring of Fire ~ Folsom Prison Blues; I Walk the Line; Hurt
“Start Doubting,” Not by Journey = Don’t Stop Believin’/dont stop believing ~ Faithfully; Open Arms; Any Way You Want It
“Morning Chill,” Not by the Bee Gees = Night Fever ~ Stayin’ Alive; Jive Talkin’; More Than a Woman
“The Noise of Talking,” Not by Simon & Garfunkel = The Sound of Silence/sounds of silence ~ Mrs. Robinson; The Boxer; Cecilia

# Opposite Titles: Upside Down
“We Won’t Soothe You,” Not by Queen = We Will Rock You ~ We Are the Champions; Bohemian Rhapsody; Another One Bites the Dust
“Boys Only Want to Be Bored,” Not by Cyndi Lauper = Girls Just Want to Have Fun/girls just wanna have fun ~ Time After Time; True Colors; She Bop
“Cold Blooded,” Not by Foreigner = Hot Blooded ~ Cold as Ice; Double Vision; Juke Box Hero
“Good Sun Setting,” Not by Creedence Clearwater Revival = Bad Moon Rising ~ Proud Mary; Fortunate Son; Down on the Corner
“Kind Winter,” Not by Bananarama = Cruel Summer ~ Venus; I Heard a Rumour; Robert De Niro’s Waiting

# Opposite Songs | This says the reverse of what the song is about. Name the real song.
“Nobody teased him, and his ordinary nose was no help at all,” Not by Gene Autry = Rudolph the Red-Nosed Reindeer/rudolph ~ Frosty the Snowman; Here Comes Santa Claus; Back in the Saddle Again
“You’re on your own, pal. And I’d never ask you for help, either,” Not by Bill Withers = Lean on Me ~ Ain’t No Sunshine; Lovely Day; Use Me
“It’s a slow morning, nobody asked for a tune, and everyone at the bar is thrilled with their life,” Not by Billy Joel = Piano Man ~ Uptown Girl; Only the Good Die Young; Vienna
“The stranger on the train kept his advice to himself,” Not by Kenny Rogers = The Gambler/gambler ~ Lucille; Coward of the County; Lady
“It’s been dry for weeks, and I’ve never cared for that continent,” Not by Toto = Africa ~ Rosanna; Hold the Line; I Won’t Hold You Back

# Opposite Songs: The Remix
“I’m keeping all my feelings bottled up. Also, could somebody bring me a sweater?” Not by Idina Menzel = Let It Go ~ Into the Unknown; Show Yourself; Defying Gravity
“We’ve known each other for years. Here’s a fake number, so please don’t use it,” Not by Carly Rae Jepsen = Call Me Maybe ~ I Really Like You; Good Time; Run Away with Me
“The lab was quiet, everybody stayed in their coffins, and the new dance never caught on,” Not by Bobby “Boris” Pickett = Monster Mash/the monster mash ~ Thriller; Ghostbusters; The Purple People Eater
“I’ll tell you exactly who this is about. It’s you, and you’re far too humble to have guessed,” Not by Carly Simon = You’re So Vain/youre so vain ~ Anticipation; Nobody Does It Better; Mockingbird
“The ship had a lovely, calm trip across the lake and got in early,” Not by Gordon Lightfoot = The Wreck of the Edmund Fitzgerald/edmund fitzgerald/wreck of the edmund fitzgerald ~ Sundown; If You Could Read My Mind; Early Morning Rain

# Opposite Songs: Unplugged
“Skip that place, fella. There’s nothing to do, and nobody knows the arm movements,” Not by the Village People = Y.M.C.A./ymca ~ Macho Man; In the Navy; Go West
“No hurry on the jewelry. We can date forever,” Not by Beyoncé = Single Ladies/put a ring on it/single ladies put a ring on it ~ Halo; Crazy in Love; Irreplaceable
“You’re not that pretty, and I’m not worried. Take him if you want him,” Not by Dolly Parton = Jolene ~ 9 to 5; Coat of Many Colors; Here You Come Again
“I know exactly what my horse is called, and it rained the whole trip,” Not by the band America = A Horse with No Name/horse with no name ~ Ventura Highway; Sister Golden Hair; Tin Man
“The plane landed safely, and the music is doing fine,” Not by Don McLean = American Pie ~ Vincent; Castles in the Air; And I Love You So

# Opposite Songs: Played Backward
“The whole fish family kept quiet, and nobody got it stuck in their head,” Not by Pinkfong = Baby Shark ~ The Wheels on the Bus; Five Little Monkeys; Old MacDonald
“I’m a wreck without you, and I’ll never get over it. Please move back in,” Not by Gloria Gaynor = I Will Survive ~ Never Can Say Goodbye; I Am What I Am; Reach Out I’ll Be There
“I’d walk to the mailbox for you. Maybe. If it’s not raining,” Not by the Proclaimers = I’m Gonna Be (500 Miles)/500 miles/im gonna be/five hundred miles/i would walk 500 miles ~ Letter from America; Sunshine on Leith; Walking on Sunshine
“That old place in New Orleans was a fine influence, and I’d send my kids there,” Not by the Animals = House of the Rising Sun/the house of the rising sun ~ We Gotta Get Out of This Place; It’s My Life; Don’t Let Me Be Misunderstood
“We got rid of the Thanksgiving trash the proper way, and the police never called,” Not by Arlo Guthrie = Alice’s Restaurant/alices restaurant massacree ~ City of New Orleans; The Motorcycle Song; Coming into Los Angeles

# Opposite Movies | This is the reverse of what happened. Name the real movie.
“The whole family remembered to bring the boy, and the burglars picked another house.” Did not come out in 1990 = Home Alone ~ Elf; The Santa Clause; Uncle Buck
“The ship missed the iceberg, and there was plenty of room on the door.” Didn’t win Best Picture for 1997 = Titanic ~ The Poseidon Adventure; Cast Away; The Perfect Storm
“The beach was perfectly safe, and their boat was plenty big.” Not directed by Steven Spielberg = Jaws ~ E.T.; Jurassic Park; Raiders of the Lost Ark
“He never ran, never met anybody famous, and hated shrimp.” Didn’t win Best Picture for 1994 = Forrest Gump ~ The Shawshank Redemption; Pulp Fiction; Rain Man
“The FBI trainee cracked the case with no help from anybody in prison.” Didn’t win Best Picture for 1991 = The Silence of the Lambs/silence of the lambs ~ JFK; Bugsy; The Fugitive

# Opposite Movies: The Sequel
“The toys just sat there, and the cowboy was thrilled about the new guy.” Did not come out in 1995 = Toy Story ~ Babe; Jumanji; Pocahontas
“The weather was lovely all over Kansas, so the girl and her dog stayed put.” Not starring Judy Garland = The Wizard of Oz/wizard of oz ~ Meet Me in St. Louis; Easter Parade; A Star Is Born
“The fences held, the power stayed on, and every animal at the park was a goat.” Did not come out in 1993 = Jurassic Park ~ Godzilla; King Kong; Westworld
“The boxer from Philadelphia slept in and took the elevator.” Didn’t win Best Picture for 1976 = Rocky ~ Raging Bull; Cinderella Man; Million Dollar Baby
“The family business was perfectly legal, and everybody could refuse the offers.” Didn’t win Best Picture for 1972 = The Godfather/godfather ~ Goodfellas; Scarface; The Untouchables

# Opposite Movies: Director’s Cut
“The cub had a calm childhood and got along great with his uncle.” Did not come out in 1994 = The Lion King/lion king ~ The Jungle Book; Tarzan; Bambi
“New York was completely normal, so nobody called anybody.” Did not come out in 1984 = Ghostbusters/ghost busters ~ Gremlins; Beetlejuice; Casper
“Every day was brand new, and the weatherman loved small towns.” Did not come out in 1993 = Groundhog Day ~ Ghostbusters; Scrooged; Stripes
“The children hated singing, and the governess went right back to being a nun.” Didn’t win Best Picture for 1965 = The Sound of Music/sound of music ~ Mary Poppins; My Fair Lady; Annie
“The café owner kept the travel papers for himself, and she missed the plane.” Didn’t win Best Picture for 1943 = Casablanca ~ The Maltese Falcon; Citizen Kane; Key Largo

# Opposite Movies: Straight to Video
“The ogre loved company, and the donkey never said a word.” Didn’t win the first Oscar for Best Animated Feature = Shrek ~ Monsters, Inc.; Ice Age; Toy Story 3
“The little clownfish stayed close to Dad, and they never left the reef.” Did not come out in 2003 = Finding Nemo/nemo ~ The Little Mermaid; Shark Tale; Moana
“The farmer ignored the voice and had a wonderful corn harvest.” Not starring Kevin Costner = Field of Dreams ~ Bull Durham; The Untouchables; Dances with Wolves
“The Roman general retired quietly, and the crowd was not entertained.” Didn’t win Best Picture for 2000 = Gladiator ~ Spartacus; Ben-Hur; Troy
“Everybody in the jury room agreed right away and went home early.” Not starring Henry Fonda = 12 Angry Men/twelve angry men ~ The Grapes of Wrath; On Golden Pond; Mister Roberts

# Fictional Job Descriptions | We post the job. You name who’d get it.
“Work one night a year. Must like cookies and fit down chimneys.” Name the person = Santa Claus/santa/saint nicholas/st nick/father christmas ~ Easter Bunny; Jack Frost; Cupid
“Night shift only. Cape provided. No garlic in the break room.” Name the vampire = Dracula/count dracula ~ Nosferatu; The Wolf Man; Lestat
“Nanny wanted. Must bring an umbrella and a very deep bag.” Name the character = Mary Poppins ~ Nanny McPhee; Mrs. Doubtfire; Maria von Trapp
“Scientist wanted to put together one large man. Parts not included.” Name the doctor = Victor Frankenstein/frankenstein/dr frankenstein/doctor frankenstein ~ Dr. Jekyll; Dr. Moreau; Dr. Van Helsing
“Sea captain wanted. One leg is fine. Must hold a grudge against a whale.” Name the captain = Captain Ahab/ahab ~ Captain Nemo; Captain Hook; Long John Silver

# Fictional Job Descriptions: Apply Within
“Collect items from under pillows. Must carry cash and never wake a child.” Name the character = The Tooth Fairy/tooth fairy ~ Santa Claus; The Sandman; Cupid
“Fry cook wanted at an undersea grill. Must be very absorbent.” Name the character = SpongeBob SquarePants/spongebob ~ Patrick Star; Squidward; Mr. Krabs
“Professor wanted to find lost treasure. Whip required. Snakes likely.” Name the character = Indiana Jones/indy/dr jones ~ Lara Croft; Allan Quatermain; Robert Langdon
“Candy maker needs someone to take over the factory. Tour comes first. Don’t touch anything.” Name the factory owner = Willy Wonka/wonka ~ Charlie Bucket; Augustus Gloop; Grandpa Joe
“Detective wanted. Must play the violin and share rooms with a doctor.” Name the detective = Sherlock Holmes/holmes/sherlock ~ Hercule Poirot; Sam Spade; Philip Marlowe

# Fictional Job Descriptions: Second Interview
“Reporter wanted. Must change clothes fast. Phone booth provided.” Name the superhero = Superman/clark kent ~ Spider-Man; Batman; The Flash
“Pilot wanted with his own ship. Copilot must be tall and furry.” Name the Star Wars character = Han Solo/solo ~ Luke Skywalker; Lando Calrissian; Boba Fett
“Plant safety inspector. Napping likely. Donuts provided.” Name the cartoon dad = Homer Simpson/homer ~ Peter Griffin; Fred Flintstone; Bob Belcher
“Take one ring a very long way and throw it out. Shoes optional.” Name the hobbit = Frodo Baggins/frodo ~ Samwise Gamgee; Merry Brandybuck; Pippin Took
“Bell ringer wanted at a Paris cathedral. Great view.” Name the character = Quasimodo/the hunchback of notre dame/hunchback of notre dame/hunchback ~ Claude Frollo; Jean Valjean; The Phantom of the Opera

# Bad Reviews | Somebody gave it one star. Name what they’re reviewing.
“Huge hole in the ground. Couldn’t find the bottom. One star.” Name the national park = Grand Canyon/the grand canyon ~ Yellowstone; Yosemite; Zion
“They never finished straightening it. One star.” Name the Italian landmark = Leaning Tower of Pisa/tower of pisa/leaning tower/the leaning tower of pisa ~ The Colosseum; The Trevi Fountain; The Pantheon
“Four big stone faces, and not one said hello. One star.” Name the American landmark = Mount Rushmore/mt rushmore/rushmore ~ The Lincoln Memorial; Stone Mountain; The Statue of Liberty
“Drove for hours to see some rocks in a circle. Nobody knew why. One star.” Name the English landmark = Stonehenge/stone henge ~ Hadrian’s Wall; Big Ben; The White Cliffs of Dover
“Waited an hour to see a very small painting. She barely smiled. One star.” Name the painting = Mona Lisa/the mona lisa ~ Girl with a Pearl Earring; Whistler’s Mother; The Birth of Venus

# Bad Reviews: Movies and Books
“Found a rat in the kitchen. It was the chef. One star.” Name the movie = Ratatouille ~ Stuart Little; Flushed Away; An American Tail
“Paid for the dinosaur tour. The dinosaurs got loose. One star.” Name the movie = Jurassic Park ~ King Kong; The Land Before Time; Night at the Museum
“The spider does all the writing, and the pig gets all the credit. One star.” Name the book = Charlotte’s Web/charlottes web ~ Animal Farm; Stuart Little; The Very Busy Spider
“Quiet old hotel for the winter, until the caretaker found an ax. One star.” Name the movie = The Shining/shining ~ Misery; The Grand Budapest Hotel; Vertigo
“Clean room, polite owner. Do not take a shower. One star.” Name the 1960 movie = Psycho ~ The Birds; Vertigo; Rear Window

# Bad Reviews: Around the House
“It wakes me up every single morning. One star.” Name the thing by the bed = Alarm clock/alarm/clock/an alarm clock ~ Lamp; Phone charger; Glass of water
“I cried the whole time I was cutting it. One star.” Name the vegetable = Onion/an onion/onions ~ Garlic; Potato; Radish
“It goes up, it goes down, and it won’t work alone. One star.” Name the playground toy = Seesaw/see saw/teeter-totter/teeter totter ~ Slide; Swing; Merry-go-round
“I wanted to go south, and it kept pointing north. One star.” Name the tool = Compass/a compass ~ Ruler; Level; Thermometer
“No good at night, no good in the rain, no good indoors. One star.” Name the thing that tells time = Sundial/a sundial/sun dial ~ Hourglass; Stopwatch; Grandfather clock

# Before and After | Two answers joined by a word they share. Say the whole thing.
A ballpark snack that’s also where Rover sleeps. Three words = Hot dog house ~ Corn dog house; Hot dog bowl; Peanut dog house
The first president, now 555 feet tall in Washington. Three words = George Washington Monument ~ Abraham Lincoln Memorial; Thomas Jefferson Memorial; John Adams Monument
London’s famous bell, out flying a kite in a storm. Three words = Big Ben Franklin ~ Tower Bridge Franklin; Big Ben Affleck; Gentle Ben Franklin
The Man in Black, now ringing up your groceries. Three words = Johnny Cash register ~ Willie Nelson register; Johnny Cash drawer; Johnny Cash machine
The star of “Footloose,” served for breakfast. Four words = Kevin Bacon and eggs/kevin bacon n eggs ~ Kevin Hart and eggs; Kevin Bacon bits; Kevin Bacon and cheese

# Before and After: Part Two
Disney’s big-eared star, now set with cheese to catch pests. Three words = Mickey Mouse trap/mickey mousetrap ~ Minnie Mouse trap; Mickey Mouse pad; Donald Duck trap
The “Ice Ice Baby” rapper, now served in a cone. Three words = Vanilla Ice cream ~ Vanilla Ice cube; Vanilla Ice tea; Vanilla Ice bucket
A soda with 23 flavors, now kept in your purse for self-defense. Three words = Dr. Pepper spray/dr pepper spray/doctor pepper spray ~ Root beer spray; Dr. Pepper mill; Dr. Pepper shaker
The “Sweet Caroline” singer, now on your finger when you get engaged. Three words = Neil Diamond ring/neil diamond engagement ring ~ Neil Young ring; Neil Diamond necklace; Neil Diamond mine
A “Golden Girls” star, now the holiday Bing Crosby dreamed of. Three words = Betty White Christmas ~ Bea Arthur Christmas; Betty White Elephant; Betty White House

# Before and After: Extra Long
A classic kids’ sandwich that ends as a little Easter candy. Five words = Peanut butter and jelly bean/peanut butter and jelly beans ~ Peanut butter and jelly roll; Peanut butter and jelly fish; Ham and jelly bean
Gotham’s crime-fighting pair, now stealing from the rich. Four words = Batman and Robin Hood ~ Batman and Robin Williams; Batman and Robin egg; Superman and Robin Hood
Colorado’s big range, now in a bright green soda bottle. Three words = Rocky Mountain Dew ~ Rocky Mountain bike; Rocky Mountain high; Smoky Mountain Dew
He sang “Superstition,” and now she carries a golden lasso. Three words = Stevie Wonder Woman ~ Stevie Nicks Woman; Stevie Wonder Bread; Stevie Wonder Years
A TV show with a big spinner, now with your future inside. Four words = Wheel of Fortune cookie ~ Wheel of Fortune teller; Wheel of Fortune 500; The Price Is Right cookie

# Two Clues, One Answer | The same word fits both clues. Name it.
A flying mammal, or what you swing at a baseball. Name the word = Bat/a bat ~ Club; Owl; Racket
A place for your money, or the side of a river. Name the word = Bank/a bank ~ Vault; Shore; Branch
What a dog does, or what covers a tree. Name the word = Bark ~ Howl; Leaf; Trunk
A fruit from a palm tree, or a night out with your sweetheart. Name the word = Date/a date ~ Fig; Coconut; Dance
A machine that lifts steel, or a tall bird that wades. Name the word = Crane/a crane ~ Heron; Hoist; Stork

# Two Clues, One Answer: Round Two
A season, or a coil in your mattress. Name the word = Spring/a spring ~ Fall; Winter; Foam
It goes on your finger, or it’s what a phone does. Name the word = Ring/a ring ~ Band; Buzz; Glove
A baby goat, or what you do when you’re joking. Name the word = Kid/a kid ~ Lamb; Tease; Calf
An animal that claps its flippers, or what you do to an envelope. Name the word = Seal/a seal ~ Walrus; Stamp; Lick
The bottom of a shoe, or a flat fish on the menu. Name the word = Sole/a sole ~ Heel; Flounder; Cod

# Two Clues, One Answer: Double Meaning
It’s on top of a bottle, or on top of a baseball player. Name the word = Cap/a cap ~ Lid; Cork; Helmet
You write with it, or you keep pigs in it. Name the word = Pen/a pen ~ Pencil; Sty; Barn
You spread it on toast, or you sit in it at rush hour. Name the word = Jam/a jam/traffic jam ~ Jelly; Butter; Honey
It ends with a period, or a judge hands it down. Name the word = Sentence/a sentence ~ Ruling; Phrase; Paragraph
A dollar, or a male deer. Name the word = Buck/a buck ~ Stag; Bill; Doe

# Villain’s Point of View | The bad guy tells the story. Name the bad guy.
“I huffed, I puffed, and all I wanted was to be invited in.” Name the villain = The Big Bad Wolf/big bad wolf/wolf/the wolf ~ The troll under the bridge; The giant; The hunter
“A hungry girl comes to the door. I give her free fruit. Somehow I’m the bad guy.” Name the villain = The Evil Queen/evil queen/the queen/queen/wicked queen/snow whites stepmother ~ Maleficent; Ursula; Mother Gothel
“I just wanted a nice, warm, spotted coat.” Name the villain = Cruella de Vil/cruella ~ Miss Hannigan; Yzma; Madame Medusa
“I gave her legs. She signed the contract. Nobody reads the contract.” Name the villain = Ursula/ursula the sea witch/the sea witch/sea witch ~ Maleficent; Yzma; Morgana
“The whole kingdom got an invitation but me. So yes, I made a scene.” Name the villain = Maleficent ~ Ursula; Mother Gothel; The Queen of Hearts

# Villain’s Point of View: Misunderstood
“All I wanted was one quiet December morning.” Name the villain = The Grinch/grinch ~ Ebenezer Scrooge; Jack Frost; Krampus
“A house lands on my sister, and I’m the mean one for wanting her shoes back?” Name the villain = The Wicked Witch of the West/wicked witch of the west/wicked witch/the wicked witch/elphaba ~ The Evil Queen; The Witch of the Waste; The White Witch
“That boy fed my hand to a crocodile, and everybody’s on his side.” Name the villain = Captain Hook/hook ~ Blackbeard; Long John Silver; Captain Ahab
“I finally tell my son who I am, and he jumps down a shaft.” Name the villain = Darth Vader/vader/anakin skywalker ~ Boba Fett; Kylo Ren; Emperor Palpatine
“One little stampede, and nobody lets you forget it.” Name the villain = Scar ~ Shere Khan; Jafar; Gaston

# Villain’s Point of View: Still Not Sorry
“Two kids eat my house, and I’m the one who should apologize?” Name the villain = The witch from Hansel and Gretel/witch/the witch/hansel and gretels witch/gingerbread witch ~ The Big Bad Wolf; The Evil Queen; Rumpelstiltskin
“I gave her a room and plenty to do. One party, one lost shoe, and suddenly I’m a monster.” Name the villain = Cinderella’s stepmother/stepmother/the stepmother/wicked stepmother/the wicked stepmother/evil stepmother/lady tremaine ~ Mother Gothel; Cruella de Vil; Miss Hannigan
“I wear a little makeup. He dresses up as a bat. And I’m the crazy one?” Name the villain = The Joker/joker ~ The Riddler; The Penguin; Two-Face
“A baby ruined my career, and now nobody will even say my name.” Name the villain = Voldemort/lord voldemort/tom riddle/he who must not be named ~ Draco Malfoy; Bellatrix Lestrange; Sauron
“My hospital ward ran like a clock until that McMurphy showed up.” Name the villain = Nurse Ratched/ratched/nurse ratchet ~ Annie Wilkes; Miss Trunchbull; Dolores Umbridge

# First Name Basis | Mostly first names. The last one’s a word.
Pitt and Paisley share this first name = Brad/bradley ~ Chad; Keith; Matt
Hepburn had breakfast at Tiffany’s. Give her first name = Audrey/audry ~ Katharine; Grace; Holly
Moses’s brother and Hamilton’s rival share this first name = Aaron/aron/arron ~ Alexander; Abraham; Nathan
Zellweger played Bridget Jones. Give her first name = Renée/renee/rene ~ Reese; Kate; Meg
It’s the Dutch word for a blanket, and also for a dean. Name the word = Deken/deacon/decken/deeken ~ Dom; Laken; Kussen

# First Name Basis: Next Door
Jobs, Martin and Irwin share this first name = Steve/steven/stephen ~ Mike; Bill; Mark
She’s a teenage witch with a talking cat named Salem. Give her first name = Sabrina ~ Samantha; Wendy; Hermione
Bart calls Moe’s Tavern and asks for a Ms. Huggenkiss. Give her first name = Amanda/a man to ~ Ivana; Anita; Selma
In “Livin’ on a Prayer,” she’s the one with Tommy. Give her first name = Gina/geena/jina ~ Diana; Maria; Jenny
A horse sleeps in one, an engine does it, and you hope yours has toilet paper. Name the word = Stall/a stall/stalls ~ Stable; Quit; Booth
`.trim().split(/\n+(?=# )/).map(t=>{const [h,...l]=t.split('\n'),[n0,t0]=h.slice(2).split(' | '),[n,s]=n0.split('@');
  return{n,s,t:t0,q:l.map(r=>{const w=r.lastIndexOf(' ~ '),i=r.lastIndexOf(' = ',w),m=r.match(/^\{(.+?)\}/),q={q:r.slice(m?m[0].length:0,i),a:r.slice(i+3,w).split('/'),w:r.slice(w+3).split('; ')};if(m)q.pic=m[1];return q})}});
const kaIntro=n=>{const f=x=>(KA_CATS.find(c=>c.n==x&&c.t)||{}).t;return f(n)||f(n.split(':')[0])||''};
const KA_FINAL=`
World Geography|This is the only continent with land in all four hemispheres=Africa|~Asia,South America,Europe
American Authors|He was born when Halley’s Comet appeared in 1835 and died when it came back in 1910=Mark Twain/twain/samuel clemens|~Edgar Allan Poe,Herman Melville,Walt Whitman
The Fifty States|It’s the only state name you can type on one row of a keyboard=Alaska|~Hawaii,Iowa,Ohio
Science|It’s the hardest natural substance=Diamond/diamonds|~Quartz,Steel,Granite
Presidents|He’s the only president who was also chief justice=William Howard Taft/taft|~John Adams,James Madison,Warren Harding
Time|Russia has eleven of these, and the mainland United States has four=Time zones/time zone|~Meridians,Latitudes,Seasons
Animals|It’s the only mammal that can truly fly=Bat/bats|~Flying squirrel,Sugar glider,Lemur
World History|This wall came down in November 1989=Berlin Wall/the berlin wall|~Hadrian’s Wall,The Great Wall,The Western Wall
Words|It’s the most used letter in English=E|~T,A,S
Astronomy|In 2006 it was moved to the dwarf planet list=Pluto|~Ceres,Eris,Neptune
Art|He painted the ceiling of the Sistine Chapel=Michelangelo|~Leonardo da Vinci,Raphael,Donatello
Inventions|Percy Spencer’s melted candy bar led to this kitchen appliance=Microwave oven/microwave|~Toaster,Dishwasher,Blender
Rivers|It’s the longest river in North America=Missouri/missouri river|~Mississippi,Yukon,Colorado
Mathematics|It’s the ratio of a circle’s circumference to its diameter=Pi|~Phi,Radius,The golden ratio
Food|In the 1830s this condiment was sold as medicine=Ketchup/catsup/tomato ketchup|~Mustard,Mayonnaise,Relish
Sports|This trophy is the oldest in North American professional sports=Stanley Cup/the stanley cup|~The Lombardi Trophy,The World Series trophy,The Davis Cup
Bridges|This city has more than 400 bridges over about 150 canals=Venice|~Amsterdam,Pittsburgh,Bruges
Health|He discovered penicillin in 1928=Alexander Fleming/fleming|~Louis Pasteur,Jonas Salk,Edward Jenner
The Calendar|It’s the month with an extra day in a leap year=February/feb|~January,March,December
Space|This first artificial satellite was launched in 1957=Sputnik/sputnik 1|~Explorer 1,Vostok,Telstar
American History|This speech began, “Four score and seven years ago”=Gettysburg Address/the gettysburg address|~The Declaration of Independence,The Emancipation Proclamation,Washington’s Farewell
Geography|It’s the only U.S. state made up entirely of islands=Hawaii|~Alaska,Rhode Island,Florida
The Human Body|It’s the only organ that can grow back after losing more than half=Liver|~Kidney,Stomach,Spleen
Famous Ships|It sank in 1912 and was found in 1985=Titanic/the titanic|~Lusitania,Bismarck,Edmund Fitzgerald
Animals|It’s the fastest animal on land=Cheetah|~Pronghorn,Lion,Greyhound
Languages|It has more native speakers than any other language=Mandarin/chinese/mandarin chinese|~English,Spanish,Hindi
Space|Light from this takes about eight minutes to reach us=The sun/sun|~The moon,Mars,Polaris
World Leaders|She was Britain’s first woman prime minister=Margaret Thatcher/thatcher|~Theresa May,Queen Victoria,Golda Meir
Art|He painted The Starry Night=Vincent van Gogh/van gogh|~Claude Monet,Pablo Picasso,Paul Gauguin
Music|He kept composing after he went deaf=Ludwig van Beethoven/beethoven|~Mozart,Bach,Chopin
Famous Buildings|From 1931 until about 1970 it was the world’s tallest building=Empire State Building|~Chrysler Building,Sears Tower,Eiffel Tower
Mountains|The four faces on Mount Rushmore are Washington, Jefferson, Lincoln and him=Theodore Roosevelt/teddy roosevelt/roosevelt|~Andrew Jackson,Ulysses Grant,Benjamin Franklin
Engineering|This dam holds back Lake Mead=Hoover Dam/hoover/boulder dam|~Grand Coulee Dam,Glen Canyon Dam,Bagnell Dam
Medicine|His polio vaccine was announced in 1955=Jonas Salk/salk|~Albert Sabin,Louis Pasteur,Edward Jenner
Books|This George Orwell novel gave us Big Brother=1984/nineteen eighty four|~Animal Farm,Brave New World,Fahrenheit 451
Food|Kept sealed, this sweet food can last for thousands of years=Honey|~Maple syrup,Royal jelly,Molasses
Olympics|These games for athletes with disabilities follow the Olympics in the same city=Paralympics/the paralympics|~Special Olympics,Invictus Games,Commonwealth Games
Words|It’s a word that reads the same backward and forward=Palindrome|~Anagram,Homonym,Oxymoron
Numbers|A googol is a one followed by this many zeros=100/one hundred/a hundred|~10,1000,50
Landmarks|It was a gift from France in 1886=Statue of Liberty/the statue of liberty|~Liberty Bell,Lincoln Memorial,Gateway Arch
Islands|It’s the only country that has a whole continent to itself=Australia|~Greenland,Antarctica,New Zealand
Physics|Nothing can travel faster than this=Light/the speed of light/speed of light|~Sound,A neutrino beam,Gravity
Inventions|Alexander Graham Bell wanted people to answer his invention with this nautical word=Ahoy|~Hello,Avast,Aye
U.S. History|This war ended on November 11, 1918=World War One/world war i/world war 1/wwi/the first world war|~The Civil War,The Korean War,The Spanish-American War
Bodies of Water|No fish live in this salty lake between Israel and Jordan=Dead Sea/the dead sea|~Red Sea,Sea of Galilee,Black Sea
Cities|It’s the world’s biggest city that sits on two continents=Istanbul|~Cairo,Moscow,Athens
Literature|This 1818 novel was begun on a stormy vacation when its author was 18=Frankenstein|~Dracula,Wuthering Heights,Jane Eyre
Animals|It has fingerprints so much like ours they could fool detectives=Koala/koala bear|~Raccoon,Kangaroo,Otter
Food|This spice comes from a crocus flower and is picked by hand=Saffron|~Vanilla,Cardamom,Paprika
American Symbols|Its words were written by Francis Bellamy in 1892 for schoolchildren=Pledge of Allegiance/the pledge of allegiance|~The Star-Spangled Banner,America the Beautiful,The Gettysburg Address
Explorers|His ship was the Endurance, crushed by Antarctic ice in 1915=Ernest Shackleton/shackleton|~Robert Scott,Roald Amundsen,Robert Peary
Mathematics|This Greek ran through the streets yelling “Eureka!”=Archimedes|~Pythagoras,Euclid,Aristotle
Sports|This event’s winner gets a green jacket=The Masters/masters/masters tournament|~U.S. Open,The British Open,Ryder Cup
Languages|This word for a big wave is Japanese for “harbor wave”=Tsunami|~Typhoon,Monsoon,Undertow
Presidents|He’s the only president who never married=James Buchanan/buchanan|~Grover Cleveland,Thomas Jefferson,Chester Arthur
The Constitution|These two amendments started and ended Prohibition. Name either one=18th/18/21st/21/eighteenth/twenty first|~13th,19th,26th
Movies|It was the first feature-length film made entirely by computer=Toy Story|~Tron,Jurassic Park,Shrek
Space|This rover’s “birthday song” to itself played on Mars in 2013=Curiosity|~Spirit,Opportunity,Perseverance
The Human Body|This clear front of the eye has no blood vessels and gets its oxygen straight from the air=Cornea/the cornea|~Fingernail,Eardrum,Hair
Art|He cut off part of his ear=Vincent van Gogh/van gogh|~Paul Gauguin,Claude Monet,Edvard Munch
Rivers|It flows north, and its basin covers eleven countries=Nile/the nile|~Amazon,Congo,Niger
Music|This musical by Lin-Manuel Miranda is about the first Treasury secretary=Hamilton|~In the Heights,1776,Les Misérables
World Records|This desert is the largest hot one in the world=Sahara/the sahara|~Gobi,Mojave,Arabian
Trees|These California trees are the tallest living things on Earth=Redwoods/redwood/coast redwood/sequoia|~Douglas firs,Eucalyptus,Bristlecone pines
Chess|It’s the only piece that can jump over others=Knight/the knight|~Bishop,Rook,Queen
Engineering|This tunnel joins England and France=Channel Tunnel/chunnel/the chunnel|~Holland Tunnel,Gotthard Tunnel,Lincoln Tunnel
World Leaders|He spent 27 years in prison, then became president of South Africa=Nelson Mandela/mandela|~Desmond Tutu,F. W. de Klerk,Steve Biko
Weather|Absolute zero is about this many degrees below zero, Celsius=273/273.15|~100,459,196
Books|It’s the best-selling book of all time=The Bible/bible|~Don Quixote,Harry Potter,The Little Prince
Science|She studied chimpanzees at Gombe starting in 1960=Jane Goodall/goodall|~Dian Fossey,Rachel Carson,Margaret Mead
Food|This nut isn’t a nut. It’s a legume that grows underground=Peanut/peanuts|~Cashew,Walnut,Almond
Ships|This Confederate submarine was the first to sink a warship=Hunley/h l hunley/the hunley|~Merrimack,Monitor,Nautilus
Geography|This is the only state with a one-syllable name=Maine|~Utah,Ohio,Iowa
Money|This metal has mostly made up the penny since 1982=Zinc|~Copper,Nickel,Tin
Words|It’s the only letter that isn’t in any U.S. state’s name=Q|~X,Z,J
Olympics|These five colored shapes stand for the parts of the world=Rings/the rings/olympic rings|~Stars,Torches,Medals
Medicine|She founded modern nursing during the Crimean War=Florence Nightingale/nightingale|~Clara Barton,Mary Seacole,Dorothea Dix
Mythology|This hero could be hurt only at his heel=Achilles|~Hercules,Perseus,Odysseus
Computers|This 1997 IBM machine beat the world chess champion=Deep Blue|~Watson,HAL,ENIAC
Landmarks|This Paris museum is home to the Mona Lisa=The Louvre/louvre|~Musée d’Orsay,The Prado,The Uffizi
`.trim().split('\n').map(l=>{const [n,s,x]=l.split('|'),i=s.lastIndexOf('=');return{n,q:s.slice(0,i),a:s.slice(i+1).split('/'),x:x.slice(1).split(',')}});
