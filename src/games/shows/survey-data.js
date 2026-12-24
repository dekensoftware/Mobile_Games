/* ---------- Everybody Says: question | answer/other ways to say it=points | … most popular first. Nobody was surveyed: the points are our best guess at how 100 people would answer ---------- */
const ES_DATA=`
Name something people do as soon as they wake up|Check their phone/look at phone/phone=34|Go to the bathroom/pee/bathroom/use the restroom/use the toilet=26|Brush their teeth/teeth=14|Make coffee/drink coffee/coffee/get coffee=11|Stretch/yawn=6|Hit snooze/turn off the alarm/alarm/snooze=5
Name something you’d find in a junk drawer|Batteries=30|Pens/pencils/pen=21|Tape/duct tape/scotch tape=14|Scissors=11|Rubber bands=9|Old keys/keys=7|Takeout menus/menus=4
Name a reason someone might be late for work|Traffic/stuck in traffic/accident/wreck=38|Overslept/slept in/alarm didn’t go off/sleeping/woke up late/slept late=29|Car trouble/flat tire/car broke down=13|Kids/children/getting kids to school=8|Weather/snow/rain=6|Couldn’t find keys/lost keys=4
Name a food people eat with their hands|Pizza=33|Burger/hamburger=21|French fries/fries=14|Chicken wings/chicken/wings=12|Tacos/burrito/taco=9|Hot dog=6|Popcorn=4
Name something people bring to the beach|Towel/towels=32|Sunscreen/suntan lotion/sunblock=25|Umbrella=14|Cooler/drinks/water/snacks/food=12|Chair/beach chair/lawn chair=8|Book=5|Toys/bucket/shovel/sand toys/beach ball/ball=4
Name something that’s hard to do with your eyes closed|Walk/run=29|Drive=25|Read=17|Put on makeup/makeup/shave=9|Write/draw=8|Eat=6|Cook=4
Name an animal you’d hate to find in your house|Snake=39|Mouse/rat/mice=21|Raccoon=12|Bear=9|Skunk=8|Bat=6|Spider/spiders/bug/cockroach/roach=4
Name something you do before bed|Brush your teeth/teeth/floss=40|Take a shower/shower/bath=17|Read/read a book=14|Watch TV/tv=10|Put on pajamas/change clothes/pajamas/get dressed/undress=8|Check the phone/phone=5|Pray/say prayers=4
Name something people lose all the time|Keys/car keys=41|Phone=22|Remote/remote control=13|Socks/sock=9|Glasses/sunglasses=8|Wallet/money/purse/cash=5
Name something in a teacher’s desk|Pens/pencils/pen=33|Paper/papers=17|Stapler=14|Red pen/markers/marker=9|Candy/snacks=9|Scissors=7|Confiscated phones/toys/phone=5
Name a place where you have to be quiet|Library=52|Church/temple=19|Movie theater/movies/theater/movie=12|Hospital=6|Funeral=5|School/classroom/during a test/test=4
Name something you’d see at a county fair|Rides/ferris wheel/roller coaster=31|Animals/pigs/cows/livestock/horses/petting zoo=25|Cotton candy=14|Funnel cake/corn dogs/fried food/food=13|Games=8|Tractors/tractor pull=5
Name a chore kids hate|Cleaning their room/clean room=31|Dishes/washing dishes/do the dishes=27|Taking out the trash/trash/garbage=16|Laundry/folding laundry=9|Mowing the lawn/mow/yard work/raking leaves/yard=8|Vacuuming/vacuum=5
Name something that might wake you up at night|Noise/loud noise/neighbors/sirens=22|Baby crying/baby/kids/crying=21|Having to pee/bathroom/bladder=19|Thunder/storm=14|Nightmare/bad dream=10|Dog barking/dog/pet=9
Name a pizza topping|Pepperoni=43|Sausage=16|Cheese/extra cheese=13|Mushrooms/mushroom=11|Pineapple=6|Olives=5|Peppers/green peppers=4
Name something you’d find on a farm|Cows/cow=31|Tractor=22|Barn=15|Chickens/chicken=11|Pigs/pig=8|Horses/horse=7|Corn/crops=4
Name something people are afraid of|Spiders/spider=28|Heights=22|Snakes/snake=18|Dying/death=11|The dark/dark=10|Public speaking/speaking/giving a speech/speeches=6
Name something you’d pack for a camping trip|Tent=41|Sleeping bag=20|Food/snacks/marshmallows/water=12|Flashlight/lantern=10|Bug spray/bug repellent/insect repellent=7|Matches/lighter/firewood=5
Name something Grandma always has in her purse|Candy/mints/peppermints/butterscotch/hard candy=36|Tissues/kleenex=25|Gum=11|Money/coins/wallet=9|Lipstick/makeup=6|Pictures/photos=6|Medicine/pills/aspirin=4
Name something that gets wet when you use it|Towel=24|Umbrella=22|Toothbrush=15|Sponge/washcloth=14|Swimsuit/bathing suit=9|Soap=7|Mop=5
Name a reason you’d send food back at a restaurant|It’s cold/cold=33|Undercooked/raw/not cooked/pink=22|Hair in it/hair/bug in it/bug/fly in it/fly=18|Wrong order/not what I ordered=13|Burnt/overcooked=6|Tastes bad/spoiled/gross/nasty=5
Name something you see in the sky|Clouds/cloud=27|Birds/bird=20|Sun=18|Airplane/plane/airplanes=14|Stars/star=10|Moon=8
Name something people do on their phones besides talk|Text/texting=30|Play games/games=22|Social media/facebook/scroll/instagram/tiktok/snapchat/x/twitter=20|Take pictures/pictures/photos=11|Watch videos/youtube/videos/movies/youtube videos=9|Email/check email=5
Name something kids want for Christmas|Toys/toy=27|Bike/bicycle=20|Video games/game system/games/playstation/xbox/nintendo/switch=18|Phone/tablet/ipad/computer=14|Puppy/dog/pet=10|Money=5|Doll/dolls=4
Name something you’d find in a hotel room|Bed=30|Towels/towel=17|TV/television=15|Bible=13|Little soaps/soap/shampoo/toiletries=12|Mini fridge/mini bar/fridge/ice bucket=8
Name something people do when they’re bored|Watch TV/tv/movie/netflix=26|Get on their phone/phone/scroll=22|Eat/snack=17|Sleep/nap/take a nap=13|Play games/games=9|Read=7|Clean=4
Name something that has a lid|Pot/pan/saucepan=26|Trash can/garbage can=19|Jar=16|Cup/coffee cup/mug/travel mug=13|Toilet=12|Cooler=5|Tupperware/container/box/bowl=5
Name a job where you’d get dirty|Mechanic=26|Garbage collector/trash collector/garbage man/sanitation worker/trash man=20|Farmer=18|Plumber=13|Construction/construction worker/builder/roofer=11|Miner/coal miner=6|Landscaper/gardener=4
Name something you’d see at a wedding|Cake=24|Bride=23|Flowers=16|Rings/ring=12|White dress/dress/wedding dress=10|Dancing/dance=8|Groom=5
Name something that’s yellow|Banana=30|Sun=27|School bus/bus=13|Lemon=11|Corn=7|Flower/sunflower/daffodil=6|Taxi/cab=4
Name something people complain about|Weather=26|Work/job/boss=22|Money/prices/taxes/gas prices/bills/cost of living/prices going up/inflation=18|Traffic=12|Politics/politicians/government=9|Kids/spouse/husband/wife=8
Name a sport where people wear helmets|Football=48|Baseball/softball=16|Hockey=13|Biking/cycling/bicycling/bike/bike riding/riding a bike=9|Car racing/racing/nascar/race car driving/motocross=6|Skateboarding=4
Name something in a doctor’s waiting room|Magazines/magazine/books=40|Chairs/chair=20|Sick people/people/patients=13|Fish tank/fish=8|TV/television=8|Toys/kids toys=6
Name something you’d do on a snow day|Build a snowman/snowman=33|Go sledding/sled/sledding=25|Sleep in/sleep=13|Drink hot chocolate/hot chocolate=11|Watch movies/tv/movie=8|Snowball fight/snowballs=6
Name something you might find under a couch cushion|Money/change/coins=43|Remote/remote control=21|Crumbs/food/popcorn/chips/candy/snacks=17|Toys/toy=6|Hair/dog hair=5|Pens/pen/pencil=4
Name something that makes dogs excited|Going for a walk/walk/leash/the park=30|Treats/food/treat/dinner/bone=26|Owner coming home/people coming home/visitors/doorbell=16|Ball/fetch=13|Car ride/car=7|Squirrels/squirrel/cats=6
Name a vegetable kids won’t eat|Broccoli=39|Brussels sprouts=19|Spinach=13|Peas=10|Green beans/beans=7|Carrots=5|Asparagus=4
Name something people do at a red light|Check their phone/text/phone=39|Change the radio/radio/music/listen to music=15|Stop/wait=13|Put on makeup/makeup=10|Pick their nose=9|Look at other drivers/look around/look at people=6|Eat/drink=5
Name something you put on a hot dog|Mustard=33|Ketchup=31|Relish=12|Onions/onion=9|Chili=7|Cheese=5
Name something you’d find in a bathroom|Toilet=37|Toothbrush/toothpaste=16|Shower/tub/bathtub/bath=14|Toilet paper=11|Sink=9|Mirror=6|Towels/towel/washcloth=5
Name something people collect|Coins/coin=29|Stamps=23|Baseball cards/cards/pokemon cards=14|Dolls/toys/action figures=10|Records/vinyl=7|Shot glasses/mugs/cups=6|Rocks/shells=5
Name something that melts|Ice/ice cube=32|Ice cream=24|Snow/snowman=15|Butter=10|Chocolate=8|Candle/wax/wax candle=5|Cheese=4
Name something you’d hear at a baseball game|Play ball=21|Crack of the bat/bat=17|Cheering/crowd/fans/clapping=16|Strike/youre out/umpire/home run=14|Take Me Out to the Ball Game/singing/song=12|Hot dogs/peanuts/vendors/vendor=11|National anthem=5
Name something that comes in pairs|Shoes=34|Socks=26|Gloves/mittens=13|Twins=8|Earrings=7|Eyes/ears/hands=6|Dice=4
Name something you’d do if you won the lottery|Buy a house/house=27|Quit my job/quit/retire=21|Travel/vacation/take a trip/go on a trip=17|Pay off debt/pay bills/bills=13|Buy a car/car=10|Give to family/charity/donate/give money away/help family=8
Name something in an office|Computer=31|Desk=23|Chair=12|Printer/copier=11|Coffee/coffee maker/water cooler=8|Phone/telephone=6|Paper/stapler=5
Name something you’d order at a drive-in movie|Popcorn=52|Soda/drink/coke/pepsi=16|Hot dog=11|Candy/ice cream=10|Nachos=6
Name something that’s hard to open|Jar/pickle jar=41|Packaging/plastic packaging/clamshell=14|Pill bottle/medicine bottle/pills=12|Can/tin can=9|Bag of chips/chips/bag=8|Safe/lock=6|Window=5
Name a reason a kid gets sent to the principal|Fighting/fight=40|Talking/talking back/disrespect/being disruptive=20|Cheating=11|Skipping class/skipping/late/tardy=9|Bad language/swearing/cussing/cursing=9|Bullying=7
Name something you’d put in a lunch box|Sandwich=45|Chips=15|Apple/fruit=14|Juice/juice box/drink=9|Cookies/cookie=8|Yogurt/cheese stick=4
Name something you find at a playground|Swings/swing=38|Slide=27|Kids/children=11|Monkey bars=9|Seesaw/teeter totter=6|Sandbox/sand=5
Name something people do in an elevator|Push buttons/push the button=27|Stare at the floor numbers/look at the numbers=18|Stand/wait/wait for their floor=15|Look at their phone/phone=13|Talk/small talk/make small talk=11|Fart/pass gas=9
Name something you’d find in a toolbox|Hammer=39|Screwdriver=25|Wrench=14|Nails/screws=8|Tape measure=6|Pliers=5
Name something associated with Halloween|Candy/trick or treating=33|Costumes/costume=20|Pumpkins/jack o lantern=19|Ghosts/ghost=10|Witches/witch=8|Black cats/black cat=4|Haunted house=3
Name something you’d find in a refrigerator|Milk=38|Eggs=16|Cheese=11|Leftovers/food=10|Butter=7|Beer/soda/drinks=7|Ketchup/condiments/mustard/mayo=5
Name something people do to stay cool in summer|Swim/swimming/pool/go to the pool=36|Air conditioning/ac/stay inside=24|Drink water/cold drink/ice water=14|Eat ice cream/popsicle/ice cream=9|Fan=8|Sit in the shade/shade=5
Name something you’d buy at a gas station besides gas|Drink/soda/coffee/pop/water/beer=33|Snacks/chips/food/candy bar=23|Lottery tickets/lottery ticket=14|Candy/gum=11|Cigarettes/tobacco/vape=9|Ice=5
Name something that has buttons|Shirt=33|Remote/remote control=21|Phone=14|Coat/jacket=9|Elevator=8|Keyboard/computer=6|Calculator=5
Name something you shouldn’t do while driving|Text/use your phone/phone/texting/talk on the phone/look at your phone=47|Drink/drink alcohol=19|Sleep/fall asleep/nod off=12|Eat=8|Put on makeup/makeup=6|Read=4
Name something that smells good|Flowers/roses/lavender=26|Cookies baking/cookies/baking/pie/cake=19|Fresh bread/bread=15|Perfume/cologne=13|Coffee=10|Bacon=9|Candles/candle=4
Name something that smells bad|Garbage/trash/dump=25|Skunk=22|Feet/dirty socks/socks/dirty clothes/gym socks=15|Poop/farts/manure/outhouse/bathroom/cow manure=14|Rotten eggs/eggs=9|Fish=6|Dirty diaper/diaper=5
Name something a cowboy has|Horse=33|Hat/cowboy hat=29|Boots=14|Gun=9|Lasso/rope=8|Belt buckle=4
Name something you’d see at a birthday party|Cake=36|Balloons=22|Presents/gifts=18|Candles=7|Kids/friends=6|Clown=5|Piñata/pinata=3
Name something people do on a first date|Go to dinner/eat/dinner/eat dinner/go to a restaurant=39|See a movie/movie/go to the movies/watch a movie=20|Talk=14|Kiss=10|Hold hands=7|Get coffee/coffee/drinks=6
Name something you turn|Doorknob/door handle/knob=21|Steering wheel/wheel=20|Page/pages=17|Key=13|Corner=9|Faucet/water/tap=8|Head/your head=6
Name something that flies|Bird=36|Airplane/plane/helicopter/jet=29|Bee/fly/bug/insect=11|Kite=8|Butterfly=6|Time=4|Superman=3
Name an excuse for not doing homework|Dog ate it/the dog ate it=37|Forgot/forgot it=24|Left it at home/left it=14|Was sick/sick=9|Too hard/didnt understand=6|Computer broke/printer broke/internet was down=6
Name something you’d see at the zoo|Lions/lion=24|Elephants/elephant=21|Monkeys/monkey=19|Giraffes/giraffe=13|Bears/bear=9|Tigers/tiger=7|Snakes/snake=3
Name something you do with a friend|Talk/hang out=24|Go shopping/shop=19|Eat/go out to eat/lunch=18|Watch movies/movie=14|Play games/games/sports=12|Drink/have drinks=7
Name something that needs batteries|Remote/remote control=30|Flashlight/torch=25|Toys/toy/game controller=18|Clock=10|Smoke detector/smoke alarm=8|Phone=5
Name something with a tail|Dog=31|Cat=22|Monkey=14|Horse=10|Kite=7|Airplane/plane=6|Mouse/rat=4
Name a kind of pie|Apple=41|Pumpkin=19|Cherry=12|Pecan=10|Key lime/lemon=6|Blueberry=5|Chocolate=3
Name something you’d find in a garage|Car/cars=43|Tools/tool/toolbox=22|Lawn mower/mower=12|Boxes/junk/storage=8|Bikes/bike=7|Paint=3
Name something people do on New Year’s Eve|Drink/drink champagne/champagne=29|Party/go to a party/celebrate=22|Kiss=15|Watch the ball drop/ball drop/watch tv=14|Stay up late/count down/countdown=9|Fireworks/shoot fireworks=7
Name something that spins|Top/spinning top=26|Wheel/tire=22|Fan=14|Merry-go-round/carousel/ride/ferris wheel/amusement ride=11|Earth/planet=9|Washing machine/dryer=7|Record=6
Name something you’d find on a kitchen counter|Toaster=26|Coffee maker/coffee pot/keurig=22|Microwave=17|Fruit bowl/fruit=11|Knives/knife block=9|Bread=6|Paper towels/napkins=5
Name something you’d need for a cookout|Grill=32|Hamburgers/burgers/meat=22|Charcoal/propane=14|Hot dogs=11|Buns/bread/hamburger buns=7|Drinks/beer/cooler/soda=6|Paper plates/plates=4
Name something you see on a road trip|Other cars/cars/trucks=24|Signs/billboards/road signs=21|Cows/animals=15|Gas stations/gas station=12|Mountains/scenery/trees=10|Roadkill=8|Rest stops/rest area=5
Name something people do when nobody’s looking|Pick their nose=37|Scratch/scratch themselves=14|Eat junk food/sneak food/eat=13|Dance=12|Sing=9|Fart/pass gas=8
Name something you wear when it’s cold|Coat/jacket=43|Gloves/mittens/socks=17|Hat=14|Scarf=11|Sweater/hoodie=8|Boots=4
Name something a kid would keep in his pocket|Rocks/rock=27|Candy/gum=23|Money/coins=15|Toy car/toys/toy=13|Frog/bug/worm/insect=9|Marbles=6|String=3
Name something you’d find in a movie theater|Popcorn=42|Screen=17|Seats/chairs=14|Sticky floors/sticky floor=9|Candy/soda/drink/snacks=8|People/people talking=6
Name something people do in the shower|Sing=43|Wash their hair/wash hair/shampoo=20|Shave=12|Think/daydream=9|Pee=9|Cry=3
Name something that takes a long time|Waiting at the DMV/dmv/waiting in line/line=22|Driving/long drive/traffic=17|Getting a degree/school/college=15|Cooking/baking=13|Growing up/growing old/having a baby=11|Losing weight=10|Watching paint dry/paint drying=7
Name something you’d find in a school|Desks/desk=25|Teachers/teacher=22|Books/book=17|Students/kids=13|Chalkboard/whiteboard=9|Lockers/locker=7|Cafeteria/bad food=4
Name something you’d find in Grandpa’s garage|Tools=36|Old car/car/truck=20|Fishing poles/fishing pole/fishing gear=14|Coffee cans of nails/nails/screws=12|Beer/refrigerator/fridge=9|Lawn mower=5
Name something that’s sticky|Glue=28|Tape/duct tape=21|Honey=17|Gum=13|Syrup/maple syrup=10|Candy/lollipop/caramel/taffy=5|Kids’ hands/kids=4
Name something people forget to do|Turn off the lights/lights/turn off the stove=19|Lock the door/lock door=18|Pay a bill/pay bills/bills=17|Take out the trash/trash=13|Birthdays/wish happy birthday/birthday/anniversary=13|Take medicine/medicine/pills=9|Call someone back/call=6
Name something you’d hear on an airplane|Fasten your seat belts/seat belt=29|Baby crying/crying baby=26|Engine/engines/jet engines=13|This is your captain speaking/captain/pilot/announcements/flight attendant=13|Snoring=9|Ding/bell=5
Name a noise that drives people crazy|Nails on a chalkboard=33|Baby crying/crying/screaming kids/kids screaming=16|Dog barking/barking=15|Snoring=12|Chewing/smacking/slurping=11|Dripping faucet/dripping=6|Car alarm/alarm=5
Name something people do at a tailgate party|Drink/drink beer/beer=34|Grill/eat/cook/food/barbecue/bbq/cook out=31|Throw a football/play catch/football=12|Play cornhole/games/bags/play games=9|Listen to music/music=7|Paint their faces=4
Name something you’d see in a parade|Floats/float=36|Marching band/band=26|Horses/horse=11|Candy=9|Fire trucks/fire truck=7|Clowns/clown=5|Flags/flag=3
Name something you’d find at the bottom of a purse|Change/coins/money=27|Gum/candy/mints=21|Receipts/receipt=16|Lipstick/chapstick/makeup/lip balm/lip gloss=13|Keys=9|Pen/pens=6|Crumbs=5
Name something you’d borrow from a neighbor|Sugar=34|Tools/hammer/ladder=22|Eggs/egg=15|Lawn mower/mower=12|Milk=9|Truck/car/trailer=4
Name something a cat does all day|Sleep/nap=52|Eat/eat food=11|Lick itself/clean itself/groom/bathe/clean=11|Look out the window/stare=9|Knock things over/knock things off tables=8|Scratch/scratch furniture=5
Name something that’s in every small town|Church=23|Gas station=18|Diner/restaurant/cafe/mcdonald’s=15|Bar/tavern/liquor store=13|Post office=10|Dollar store/dollar general/walmart=9|Gossip=7
Name something people put on their refrigerator|Magnets/magnet=33|Pictures/photos/family photos=23|Kids’ drawings/drawings/artwork/kids’ art=18|Calendar/schedule=11|Grocery list/list/notes=9|Report card=3
Name a reason to call a plumber|Clogged toilet/toilet=36|Leak/leaky faucet/leaking pipe/water leak/flood=30|Clogged drain/clogged sink/drain=15|Burst pipe/broken pipe=8|No hot water/water heater=7
Name something you’d see at a yard sale|Clothes=26|Old toys/toys=18|Books=14|Furniture=13|Junk=11|Dishes/cups/mugs=9|Exercise equipment/treadmill/exercise bike=5
Name something you squeeze|Lemon/orange=24|Toothpaste=23|Ketchup bottle/ketchup=13|Stress ball/ball=11|Someone’s hand/hand/hug/person=10|Sponge=8|Pimple/zit=7
Name something with a key|Car=31|House/door=28|Piano=13|Lock/padlock=9|Map=8|Diary=5|Treasure chest/safe=3
Name something you’d find at a buffet|Fried chicken/chicken=19|Salad/salad bar=18|Mashed potatoes/potatoes=13|Long lines/people/line=12|Desserts/ice cream/dessert/cake/pudding=12|Mac and cheese/macaroni/mac n cheese=11|Plates=6|Sneeze guard=5
Name something you’d do at the lake|Swim=35|Fish/fishing=28|Boat/go boating/boating/canoe/kayak=16|Water ski/ski/tubing/jet ski/wakeboard=7|Sunbathe/tan/lay out=5|Picnic/grill/camp/cook out=4
Name something people wait in line for|Rides/amusement park/roller coaster/theme park/disney world=24|Food/restaurant/coffee=19|Bathroom/restroom=16|Concert tickets/tickets/concert=14|Groceries/checkout/store=11|New phone/phone=7|The DMV/dmv/driver’s license=6
Name something you’d find in a clown car|Clowns/clown=46|Balloons/balloon=14|Red nose/noses=10|Big shoes/shoes=9|Horn=8|Wigs/wig=6|Pie/pies=4
Name something you’d find in Santa’s workshop|Toys/toy=36|Elves/elf=29|Tools/hammer/workbench=12|Wrapping paper/paper/presents/gifts=8|List/naughty list/the list=7|Milk and cookies/cookies=5|Reindeer=3
Name something people do on Christmas morning|Open presents/open gifts/presents=58|Eat breakfast/breakfast/cinnamon rolls=14|Drink coffee/coffee=9|Take pictures/pictures/photos=7|Go to church/church=6|Sleep in/sleep=4
Name something people return to the store after Christmas|Clothes/shirt/sweater/pants/ugly sweater=44|Toys/toy=16|Shoes/slippers=13|Electronics/tv/phone/headphones=11|Kitchen gadget/blender/air fryer/toaster=9|Lights/decorations/christmas lights=5
Name something you’d see at a high school football game|Cheerleaders/cheerleader=28|Players/football players/team=23|Band/marching band=19|Fans/crowd/parents=13|Hot dogs/concession stand/popcorn/nachos=9|Scoreboard=6
Name something you’d find in a barn|Hay/straw/hay bales=35|Horses/horse=25|Cows/cow=18|Tractor=11|Cats/cat/kittens/owl/mice=6|Pitchfork=4
Name something people do in a hammock|Sleep/nap/take a nap=57|Read/read a book=21|Swing/rock=11|Fall out/flip over/fall=7|Drink/drink lemonade=3
Name something you’d hear in the woods|Birds/bird=37|Wind/leaves/leaves rustling/rustling leaves=16|Owl/hooting=14|Crickets/bugs=12|Wolves/coyotes/howling/animals=10|Twigs snapping/footsteps/branch=8
Name something that’s always at a potluck|Potato salad=25|Deviled eggs=20|Casserole/tater tot casserole/green bean casserole=18|Baked beans/beans=13|Chips/chips and dip=11|Fried chicken/chicken=8|Jello/jell o=4
Name something you’d find in a lunchroom|Tables/table=31|Food/lunch=26|Kids/students=17|Trays/tray=14|Milk=7|Lunch lady/cook=5
Name something people do before company comes over|Clean/clean the house/vacuum/tidy up=66|Cook/make food/bake=15|Take a shower/shower/get dressed=7|Hide things/hide the mess/shove stuff in a closet=5|Light a candle/candle=4
Name something people name their boats after|Wife/woman/girlfriend/women=49|Fish/fishing=14|A joke/pun=12|The sea/ocean/water=10|Kids/daughter/grandkids=9|Money/retirement=4
Name something you’d find in a pickup truck|Tools/toolbox=29|Dog=18|Trash/fast food bags/wrappers/beer cans/cans=14|Gun rack/gun=12|Cooler=9|Dirt/mud/hay/dust=9|Jumper cables/tow strap/rope=6
Name something that takes practice|Playing an instrument/piano/guitar/music/violin/singing=38|Sports/golf/baseball/basketball/swimming/shooting=29|Driving/parallel parking=12|Dancing/dance=8|Cooking=6|Typing=4
Name a reason to pull over while driving|Police/cops/get pulled over/ambulance/siren=36|Flat tire/car trouble/car broke down/breakdown=24|Phone call/phone/text=13|Bathroom/pee/restroom/bathroom break=10|Tired/sleepy/nap=8|Bad weather/rain/storm/fog/snow=6
Name something kids ask on a long car ride|Are we there yet/how much longer=72|Can we stop/bathroom/i have to go to the bathroom=12|Can we eat/food/snack=8|Can I have the phone/tablet/phone=5
Name something you’d see at the beach besides sand and water|Seagulls/birds/seagull=22|Shells/seashells=21|Umbrellas/umbrella=15|People/swimsuits/bikinis=14|Lifeguard=11|Towels/towel=8|Sandcastle/sand castles=6
Name something you’d find at a playground besides kids|Swings/swing/swing set=39|Slide=31|Monkey bars=12|Seesaw/teeter totter=6|Merry go round=5|Parents/moms=4
Name something you’d see at a rodeo|Bulls/bull=33|Horses/horse=25|Cowboys/cowboy=20|Clowns/rodeo clown/clown=14|Lasso/rope=4|Cowboy hats/boots/hats=3
Name something a dog buries|Bone/bones=79|Toy/ball/toys=9|Food/treat=5|Shoe/sock/shoes=4
Name something dogs chase|Cats/cat=28|Balls/ball=22|Squirrels/squirrel=20|Cars/car=15|Their tail/tail=10|Mailman/mail carrier=3
Name something a cat would knock off a table|Glass/cup/glass of water/drink/mug/water=48|Vase/flowers=16|Phone/remote=12|Pen/pencil/pens=9|Keys=7|Plant=5
Name something you’d find on a teacher’s wish list|Pencils/pens/markers/supplies/school supplies/paper=26|A raise/money/better pay=24|Summer/time off/vacation=16|Quiet class/good kids/well behaved kids=14|Coffee/gift card=11|Tissues/kleenex=6
Name something that’s in every purse in America|Wallet/money=31|Phone/cell phone=22|Lipstick/lip gloss/chapstick/makeup=19|Keys=11|Gum/mints=8|Tissues/kleenex=5
Name something people do at a wedding reception|Dance/dancing=45|Eat/eat cake/cake/eat dinner=24|Drink/drink champagne=17|Give a toast/toast/speech=6|Take pictures/pictures=4|Cry=2
Name a word people yell at a sporting event|Go/go team=30|Defense=17|Boo=16|Goal/touchdown/score=13|Yes/yeah/woo=9|Ref/come on ref=8|Charge=4
Name something you’d find in a science lab|Beakers/test tubes/beaker/test tube/glassware=39|Microscope=25|Goggles/safety goggles=12|Chemicals/acid=11|Bunsen burner/fire/burner=8|Skeleton=3
Name a reason people get out of bed at night|Bathroom/go to the bathroom/pee=64|Baby/kids=11|Hungry/snack/food=9|Thirsty/water/drink=7|Noise/heard a noise=5|Dog=3
Name something people do with old T-shirts|Rags/clean/use as rags/dust/use as a rag/wash the car=34|Donate them/goodwill/give away/give them away=27|Sleep in them/pajamas=16|Throw them away/trash=11|Make a quilt/quilt/sew=6|Paint in them/yard work=4
Name something you’d find under the bed|Dust/dust bunnies=33|Shoes=19|Monster/monsters/boogeyman=14|Boxes/storage/suitcase=12|Socks/clothes=10|Toys/toy=6|Cat/dog=4
Name a sound that makes you hungry|Bacon frying/sizzling/sizzle/bacon=41|Microwave beep/microwave=16|Popcorn popping/popcorn=14|Dinner bell/bell/oven timer=11|Bag of chips opening/chips/wrapper=9|Ice cream truck=6
Name something you wouldn’t want to drop|Phone/cell phone=36|Baby=29|Eggs/egg=12|Glass/dishes/plates/china/vase=10|Bowling ball/hammer/knife/weights=6|Birthday cake/cake/food=5
Name something that runs out at the worst time|Toilet paper=39|Gas=22|Phone battery/battery/batteries/charge/phone charge=17|Money=9|Time=6|Milk/coffee=5
Name something you’d find in an attic|Christmas decorations/decorations=27|Boxes/junk=22|Dust/cobwebs/spiders=17|Old clothes/clothes=12|Insulation=8|Bats/mice/squirrels/rats/raccoons=6|Pictures/photo albums=5
Name something you’d find in a basement|Washer and dryer/washer/laundry/washing machine=24|Water/mold/flood=16|Spiders/bugs=14|Boxes/junk/storage=14|Furnace/water heater=13|Tools/workbench=9|Couch/tv/pool table/furniture=7
Name a reason to stay home from work|Sick/flu/cold=68|Snow/weather/bad weather/snow day=11|Kids sick/sick kid/kids=8|Tired/hungover/sleep=6|Doctor appointment/doctor=4
Name something you’d find at a carnival|Rides/ferris wheel/roller coaster=33|Clowns/clown=18|Cotton candy=17|Games/ring toss=13|Funnel cake/corn dog/food=11|Stuffed animals/prizes/goldfish=6
Name a food that’s messy to eat|Ribs/barbecue=29|Spaghetti/pasta=22|Tacos/taco=16|Wings/chicken wings=13|Sloppy joe/sloppy joes=9|Ice cream cone/ice cream=5|Corn on the cob/watermelon/corn=4
Name something people dunk|Cookies/oreos/cookie=41|Donuts/doughnut=24|Basketball/ball=23|Bread/french bread=5|Tea bag=4
Name something you’d put on a baked potato|Butter=38|Sour cream=27|Cheese=15|Bacon/bacon bits=9|Chives/green onions=6|Chili/salt/pepper/broccoli=4
Name something you’d put on a salad|Dressing/ranch/italian dressing/caesar=36|Tomatoes/tomato=20|Cheese=12|Croutons=11|Chicken/bacon bits/bacon=8|Cucumbers/onions/carrots=8|Eggs/egg=3
Name an ice cream flavor|Vanilla=33|Chocolate=29|Strawberry=13|Cookies and cream/oreo=8|Mint chocolate chip/mint=7|Butter pecan=5|Rocky road/cookie dough=4
Name something you’d find in a taco|Beef/meat/ground beef/chicken=43|Cheese=20|Lettuce=16|Salsa/hot sauce/taco sauce=8|Tomatoes/tomato=5|Sour cream/guacamole/guac/avocado=4|Beans=3
Name something you’d find in a soup|Noodles/noodle=30|Chicken=21|Vegetables/carrots/celery=18|Broth/water=12|Potatoes/potato=7|Beans=6|Crackers=4
Name a drink people have with breakfast|Coffee=44|Orange juice/juice/oj=34|Milk=12|Tea=5|Water=4
Name something you spread on toast|Butter=48|Jelly/jam=27|Peanut butter=12|Avocado=6|Cinnamon sugar/cinnamon/honey=5
Name something you’d find at a salad bar besides lettuce|Tomatoes/tomato=24|Croutons=17|Cheese=15|Dressing/ranch=14|Cucumbers=9|Eggs=8|Sneeze guard=5|Cottage cheese/beets=4
Name a job kids say they want when they grow up|Doctor/nurse=20|Firefighter/fireman=18|Police officer/cop/policeman=14|Teacher=12|Astronaut=11|YouTuber/influencer/famous/gamer=10|Athlete/football player=9|Veterinarian/vet=5
Name a job where you wear a uniform|Police officer/cop/police=34|Military/soldier/army=20|Firefighter/fireman=14|Nurse/doctor=12|Mail carrier/mailman/ups=8|Fast food worker/waitress/mcdonalds=7|Pilot/flight attendant=4
Name a job where you have to get up early|Farmer=26|Baker/donut maker=17|Teacher=15|Garbage collector/trash man=11|Bus driver=10|Construction worker/construction/roofer=9|News anchor/weatherman=6|Nurse=4
Name something people do to fall asleep|Count sheep=31|Read/read a book=20|Watch TV/tv=16|Take a pill/melatonin/medicine=11|White noise/fan/music/listen to music/noise machine/sound machine=10|Drink warm milk/milk/tea/warm milk=6|Look at phone/phone=4
Name something you’d see on a farmer|Overalls=36|Hat/straw hat/cap=24|Boots=18|Dirt/mud=12|Tan/sunburn=5|Gloves=4
Name something that goes up and down|Elevator/escalator=37|Yo-yo/yoyo=17|Seesaw/teeter totter=13|Prices/gas prices/stock market=11|Stairs/hill=8|Roller coaster=7|Weight/temperature/thermometer=5
Name something that’s green|Grass/lawn=43|Leaves/trees/tree=21|Money=14|Frogs/frog/lizard/turtle/snake=8|Peas/broccoli/lettuce/vegetables=7|Kermit/grinch/shrek/hulk=4
Name something that’s red|Apple/apples=27|Fire truck=17|Blood=16|Stop sign/stop light/traffic light=14|Roses/rose=10|Tomato/strawberry/cherry=7|Santa’s suit/santa=5
Name something that’s blue|Sky/the sky=51|Ocean/water/lake/sea=22|Jeans/blue jeans=10|Eyes=6|Blueberries/blueberry=5|Blue jay/smurfs/bluebird/bird=4
Name something round|Ball/basketball=43|Earth/planet/globe/moon=17|Wheel/tire=14|Circle=9|Pizza/pie=7|Plate/coin=5|Orange/head=3
Name something that’s heavier than it looks|Baby/toddler/kid=19|Bowling ball=17|Books/box of books=16|Couch/sofa bed/mattress=15|Watermelon=10|Cast iron skillet/pan=8|Purse=7|Dog/cat=5
Name something that breaks easily|Glass/glasses=52|Phone screen/phone=14|Heart/hearts=9|Eggs/egg=9|Toys/toy=6|Pencil/crayon/chalk=5|Nails=3
Name something people wash by hand|Dishes=41|Car=20|Delicates/bra/underwear/sweater/clothes/bras=18|Pots and pans/pan/knives=9|Dog=7|Hands=3
Name something that has teeth besides an animal or person|Comb=38|Saw/chainsaw=33|Zipper=12|Gear/gears=8|Fork/rake=5
Name something with wheels|Car/truck=46|Bike/bicycle=23|Skateboard/roller skates/skates=10|Wagon=8|Shopping cart/cart=6|Suitcase/luggage=4
Name something with strings|Guitar/violin=51|Kite=14|Yo-yo/yoyo=11|Shoes/hoodie=9|Puppet=7|Tennis racket/balloon=5
Name something with a handle|Door=27|Suitcase/bag=16|Cup/mug/coffee mug=16|Pan/pot=13|Hammer/tool/axe=10|Broom/shovel/rake=9|Bucket=5
Name something you plug in|Phone/phone charger/charger=36|Lamp/lights/light=19|TV/television=16|Toaster/coffee maker=11|Hair dryer/curling iron=8|Computer/laptop=7
Name something you hang on a wall|Pictures/picture/art/painting/photo/poster=59|Clock=14|Mirror=11|TV/television=8|Calendar=4|Wreath/deer head/decoration=2
Name something you’d find in a church|Bible/bibles=26|Pews/pew=23|Cross=19|Preacher/priest/pastor/minister/father=14|Choir/organ/piano/music=8|Stained glass/candles=6|Hymnals/hymnal=3
Name something you’d find at a library besides books|Computers/computer=30|Librarian=25|Tables/chairs/desk=13|Quiet/people whispering/silence=12|Magazines/newspapers=10|Movies/dvds=6
Name something you’d find at a bank|Money=56|Tellers/teller=16|Vault/safe=11|Pens on chains/pen/pens=7|ATM=4|Suckers/lollipops/candy/lollipop=3
Name something you’d find at the dentist|Chair=21|Drill=20|Toothbrushes/toothbrush/floss=18|Magazines=12|X-ray machine/xray/light=10|Mask/gloves=8|Nervous people/fear=6
Name something you’d find in a barber shop|Scissors=28|Chair/barber chair=22|Hair=18|Clippers/razor=13|Mirror=8|Barber pole/pole=6|Combs/comb=4
Name something you’d find at an airport|Planes/plane/airplane=36|Luggage/suitcases/bags=20|Long lines/security/tsa=16|People/travelers/pilots=11|Overpriced food/food/restaurants/bar=9|Gates/moving sidewalk=5
Name something people do on an airplane|Sleep=35|Watch a movie/movie/tv=20|Read=17|Eat/snack/eat peanuts/drink=11|Talk/talk to a stranger=7|Listen to music/music/listen to a podcast=5|Look out the window=4
Name something you’d pack for a trip to Florida|Swimsuit/bathing suit=39|Sunscreen/sunblock=27|Shorts/tank top=11|Flip flops/sandals/shoes=9|Sunglasses/hat=8|Camera/phone=3
Name something you’d do at a campfire|Roast marshmallows/smores/make smores=52|Tell ghost stories/tell stories/stories/talk=18|Sing/play guitar=13|Get warm/sit/keep warm/warm up=8|Drink beer/drink=5
Name something you’d find in a tackle box|Hooks/hook=35|Lures/bait/lure/worms=31|Bobbers/bobber=13|Line/fishing line=10|Weights/sinkers=6|Pliers/knife=4
Name something you’d see in a swamp|Alligators/alligator/gator/crocodile=48|Mosquitoes/bugs/insects=15|Snakes/snake=13|Mud/water=9|Frogs/frog=7|Trees/moss=4
Name something people do on a snowy day besides stay inside|Build a snowman/make a snowman/snowman=32|Go sledding/sled/sledding=28|Shovel/shovel snow=17|Have a snowball fight/snowball fight=11|Ski=5|Make snow angels/snow angels=4
Name something people do in the fall|Rake leaves/leaves=31|Carve pumpkins/pumpkins/pumpkin patch=20|Watch football/football=17|Go hunting/hunt=9|Jump in leaves=8|Trick or treat/halloween/go trick or treating=7|Hayride/corn maze/pick apples/apple picking=5
Name something people do in the spring|Plant a garden/plant flowers/garden/gardening/plant=34|Clean/spring cleaning/clean the house=24|Sneeze/allergies=12|Play baseball/go outside/baseball=11|Mow/mow the lawn=9|Go on spring break/vacation/spring break=7
Name something you’d find in a garden|Flowers/flower=34|Tomatoes/tomato/vegetables/veggies=26|Weeds=12|Dirt/soil=9|Worms/bugs/bees=8|Gnome/scarecrow=5|Hose/shovel=4
Name something that lives in the ocean|Fish=32|Sharks/shark=26|Whales/whale=16|Dolphins/dolphin=10|Octopus/jellyfish/squid/seahorse/seal/sea turtle/turtle=7|Crabs/lobster/crab=5|Mermaids/spongebob=2
Name something that comes out at night|Moon/stars=29|Owls/owl=20|Bats/bat=16|Raccoons/possums/raccoon=10|Vampires/monsters/vampire=9|Fireflies/lightning bugs/bugs=8|Teenagers=4
Name an animal you’d see on a farm|Cow/cows=41|Pig/pigs=21|Chicken/chickens/rooster=17|Horse/horses=12|Sheep=5|Goat/goats=3
Name an animal that sleeps a lot|Cat=34|Sloth=22|Bear=17|Dog=13|Koala=9|Lion=2
Name an animal that’s fast|Cheetah=57|Horse=15|Rabbit=9|Dog/greyhound=6|Deer=5|Leopard/lion=4
Name an animal with stripes|Zebra=61|Tiger=29|Skunk=5|Raccoon=2|Chipmunk=2
Name something people are allergic to|Peanuts/nuts/peanut=34|Pollen/grass/ragweed/trees/ragweed pollen=20|Cats/cat/dogs/pets=17|Bees/bee stings/wasps=11|Milk/dairy=6|Shellfish/shrimp=6|Dust=4
Name something Grandma makes better than anyone|Cookies=27|Pie/apple pie=22|Fried chicken/chicken=11|Biscuits/rolls/bread/cornbread=11|Mashed potatoes/gravy=9|Quilts/quilt/blankets/sweaters=8|Chicken and dumplings/soup=7
Name something Grandpa always says|Back in my day/when i was your age=48|Pull my finger=17|Get off my lawn/get off the lawn=12|Turn off the lights/shut the door=9|What/huh=8|Ask your grandma=3
Name something parents always say|Because I said so=31|No=21|Clean your room=17|I love you/be careful=10|We’ll see/maybe=9|Money doesn’t grow on trees=6|Ask your mother/ask your dad=5
Name something teenagers do all day|Look at their phone/phone/text=33|Sleep=30|Eat=13|Play video games/video games=12|Complain/roll their eyes=7
Name something you’d do with a million dollars’ worth of free time|Travel/vacation=41|Sleep=17|Fish/golf/hunt=13|Read=10|Be with family/family=9|Hobbies/play games=6
Name something people keep in the freezer besides ice|Meat/chicken/hamburger/beef=33|Ice cream=30|Frozen vegetables/vegetables/peas=13|Pizza=11|Popsicles=5|Leftovers/casserole/frozen dinner/tv dinner=4
Name something people microwave|Popcorn=34|Leftovers=31|Frozen dinner/tv dinner/burrito/hot pocket/pizza=12|Coffee/water=10|Soup=6|Hot dogs/bacon=4
Name something you’d find in a cereal bowl|Milk=37|Cereal/cheerios=33|Spoon=14|Marshmallows=7|Fruit/bananas/banana=5
Name something kids are afraid of|The dark/dark=34|Monsters/monster=23|Shots/doctor/the dentist=14|Clowns/clown=9|Spiders/bugs=8|Thunder/storms=6|Being alone=3
Name something you’d find in a haunted house|Ghosts/ghost=43|Cobwebs/spiders/spider webs=17|Skeletons/skeleton=12|Creaky floors/creaky door=9|Bats=6|Vampires/zombies/monsters=6|Candles/organ=3
Name something a pirate has|Eye patch=29|Parrot=19|Sword/cutlass=15|Hook/hook hand=11|Treasure/treasure map/gold/treasure chest=10|Peg leg/wooden leg=8|Ship=6
Name something a princess has|Crown/tiara=46|Dress/gown=17|Castle=16|Prince=11|Jewels/jewelry=4|Glass slipper/horse/carriage=4
Name something you’d find in a castle|King/queen/royalty=25|Knights/armor/suit of armor=20|Dungeon=16|Throne=13|Moat/drawbridge=12|Tower/towers=6|Dragon/ghost=5
Name something an astronaut would miss on a long trip|Family/wife/kids=39|Food/pizza/real food=21|Gravity=12|Fresh air/air=9|Shower/bath/bathroom=8|Bed=5|Grass/earth/sun=4
Name something people do in a hot tub|Relax=44|Drink/drink wine=22|Talk=14|Kiss/make out=9|Soak/soak sore muscles=6|Splash=2
Name something you’d find in a glove compartment|Registration/insurance/papers=42|Napkins=15|Owner’s manual/manual=14|Gloves=10|Pen/pens=6|Flashlight=5|Ketchup packets/mints/gum=4|Maps/map=3
Name something people do when the power goes out|Light candles/candles/candle=39|Get a flashlight/flashlight/find a flashlight=25|Go to bed/sleep/nap=11|Call the power company/call the electric company=9|Play board games/play games/cards=8|Panic/yell=4|Start the generator/generator=3
Name something people do while they’re on hold|Look at their phone/scroll/check email/play on their phone=31|Hum along/sing/sing along=19|Clean/do dishes/housework=17|Complain/yell=13|Doodle/draw=12|Eat/snack=8
Name something you’d find in a junk mail pile|Credit card offer/credit card=33|Coupons/coupon=26|Catalog/magazine=19|Pizza menu/menu=12|Political flyer/politics=7|Sweepstakes/you may have won=3
Name something people always say they’ll start on Monday|A diet/diet/eating better=48|Exercising/working out/gym/exercise/the gym/going to the gym=27|Quitting smoking=9|Saving money/budget=8|Cleaning/getting organized=5|Going to bed early/sleep=3
Name something you’d hate to run out of in the bathroom|Toilet paper=67|Soap=11|Towels/towel=8|Toothpaste=6|Shampoo=5|Hot water/water=3
Name something a kid might do to get out of going to school|Fake sick/pretend to be sick/say they’re sick/play sick/fake being sick/say they don’t feel good=58|Hide=14|Cry=12|Miss the bus=8|Pretend to sleep/stay in bed=5|Hide their shoes/lose their shoes=3
Name something people do when they can’t find their glasses|Check their head/look on top of their head=39|Ask somebody/yell for help=21|Squint=17|Buy new ones=9|Retrace their steps=8|Blame somebody=6
Name something you’d see on a cruise ship|Pool/swimming pool=29|Buffet/food=27|Captain=16|Lifeboat/lifeboats=11|Deck chairs/lounge chairs=9|Shows/dancers/casino/entertainment=8
Name a reason you’d be glad you brought an umbrella|Rain/storm=71|Sun/shade=14|Snow=6|Self-defense/hit somebody=5|It’s windy/wind=4
Name something people get wrong about the weather forecast|Whether it’ll rain/rain=44|How much snow/snow=29|The temperature/temperature=15|The wind=7|Tornadoes/storms=5
Name something you’d see in a dollar store|Party supplies/balloons=25|Candy/snacks=23|Greeting cards/cards=16|Cleaning supplies/soap=15|Toys=13|Dishes/plates/cups=8
Name something you might do at a sleepover|Watch movies/movie=28|Eat pizza/pizza/junk food=21|Tell ghost stories/scary stories=18|Stay up all night/stay up late=16|Pillow fight=10|Truth or dare/play games=7
Name something people do in a car wash|Play on their phone/phone=24|Sing=20|Roll up the windows=19|Watch the brushes/stare/watch/look out the window=17|Clean the inside=12|Scream=8
Name something you’d find in a teacher’s car|Papers to grade/papers=36|Coffee cup/coffee=24|Books=16|Pens/markers/pencils=11|Snacks/lunch=8|Lanyard/ID badge=5
Name something that might be stuck in your teeth|Popcorn=34|Spinach/lettuce=28|Corn/corn on the cob=15|Meat/steak/beef jerky/beef/chicken=13|Seeds/poppy seeds=6|Floss=4
Name something you’d see at a high school reunion|Name tags/name tag=30|Old friends/classmates/friends=23|Bald heads/bald guy=17|Yearbooks/yearbook=13|Old flame/ex=10|A band/DJ/dancing=7
Name something a dog does that embarrasses its owner|Sniffs people=30|Poops/goes to the bathroom=25|Humps things/humps a leg=17|Barks=12|Jumps on people=10|Scoots on the rug/scoots=6
Name something you’d buy in bulk|Toilet paper=42|Paper towels=18|Bottled water/water=14|Rice=10|Batteries=9|Meat/hamburger/chicken/beef=7
Name something you’d find on a kid’s bedroom floor|Clothes/dirty clothes=33|Toys=31|LEGOs/legos=17|Shoes=8|Food/crumbs/plates=6|Books=5
Name something people do at a stop light when the car next to them is playing loud music|Stare/look over=32|Roll up the window=22|Dance/bob their head=20|Turn theirs up=14|Shake their head=8|Roll down the window=4
Name something you’d find in a barbecue sauce recipe|Ketchup/tomato=31|Brown sugar/sugar=28|Vinegar=17|Molasses/honey=11|Mustard=7|Smoke/liquid smoke=6
Name something you’d do if your power bill were too high|Turn off lights/lights=38|Turn down the heat/thermostat/wear a sweater=27|Call the power company/complain=17|Unplug things=10|Cry=5|Buy candles/candles=3
Name something people do at a museum|Look at art/look at paintings=37|Take pictures/pictures=20|Whisper/be quiet=14|Get lost=11|Visit the gift shop/gift shop=10|Read the signs=8
Name an animal people say is lucky to see|Ladybug=29|Cardinal/red bird=24|Rabbit=18|Black cat/cat=12|Bald eagle/eagle=10|Dragonfly/butterfly=7
Name something that’s always sold out right before a snowstorm|Bread=39|Milk=33|Salt/ice melt=11|Toilet paper=8|Shovels/snow shovel=6|Eggs=3
Name something you’d find in a camper or RV|Bed/bunk bed=27|Little stove/stove/kitchen=22|Tiny bathroom/toilet/bathroom=21|Folding chairs/lawn chairs=13|Map/GPS=10|Bug spray=7
Name something you might be doing when the doorbell rings|Taking a shower/shower=32|Sleeping/napping=23|Eating dinner/eating=20|Watching TV=12|Going to the bathroom=9|Hiding=4
Name something people do to a brand new car|Smell it/new car smell=26|Wash it/wax it=22|Show it off/drive by friends=20|Take a picture/pictures/take pictures of it=14|Park far away=11|Name it=7
Name something people put in a scrapbook|Photos/pictures=51|Ticket stubs/tickets=17|Newspaper clippings=12|Baby’s hair/lock of hair=8|Dried flowers/flowers=7|Letters/cards=5
Name something you’d see at a dog park|Dogs=30|Tennis balls/balls/ball=24|Poop/poop bags=20|Leashes/leash=10|Water bowl=9|Fire hydrant=7
Name something you do the night before a big trip|Pack/pack a suitcase=49|Check the weather=13|Can’t sleep/lie awake/sleep=12|Set the alarm=11|Check in for the flight=9|Clean the house=6
Name something a baby puts in its mouth|Its foot/toes/feet=25|Pacifier=23|Its thumb/fingers/hand=20|Toys=17|Keys=9|Dirt/bugs=6
Name something you’d see in a gym|Treadmill/elliptical/exercise bike=31|Weights/dumbbells/barbell=29|Mirrors/mirror=13|Sweaty people/sweat=12|Towels=8|People taking selfies/selfies=7
Name something you wish were longer|The weekend/weekend=36|Vacation=30|Summer=14|My hair/hair=8|Lunch/lunch break=7|My life/life=5
Name something you wish were shorter|The work week/work/workday=33|Meetings/meeting=22|Lines/waiting in line=17|My commute/drive to work=14|Winter=9|Commercials/ads=5
Name something people pretend to like|A gift/gifts/ugly sweater=32|Their in-laws/in-laws=21|Someone’s cooking/fruitcake/food/bad food=18|Their job/their boss/boss/work=15|Vegetables/kale=8|Jazz/opera=6
Name something you’d find in a recording studio|Microphone=39|Guitar/instruments=20|Headphones=17|Mixing board/sound board/buttons=13|Drums=7|Singer/band=4
Name something that has a lot of layers|Onion=43|Cake/wedding cake=25|Lasagna=14|The Earth=7|Winter clothes/clothes=7|Paint=4
Name something you’d see at a farmers market|Tomatoes/vegetables=32|Honey=18|Sweet corn/corn=16|Homemade bread/baked goods/pies=15|Flowers=11|Eggs=8
Name something people do right before a job interview|Practice/rehearse answers=25|Brush their teeth/breath mint=22|Iron a shirt/dress up/get dressed/dress nice=20|Take deep breaths/pray/breathe=16|Look up the company=11|Print a resume/resume=6
Name something you’d hear at a wedding|I do=36|Here Comes the Bride/music=22|Crying=16|You may kiss the bride=14|Toast/speech=8|The Chicken Dance/chicken dance=4
Name something that would make a terrible pillow|A rock/rock/brick=41|A cactus/cactus/porcupine=22|A book/books=13|A bowling ball=10|A shoe/shoes=9|A cat=5
Name something kids sell to raise money|Cookies/Girl Scout cookies=37|Candy bars/candy/chocolate=26|Lemonade=17|Wrapping paper=9|Popcorn=7|Magazines=4
Name something you’d find in a police car|Radio=26|Handcuffs=23|Siren/lights/sirens=20|Computer/laptop=13|Doughnuts/donuts/coffee/donut=11|Shotgun/gun=7
Name something you’d find in an ambulance|Stretcher/gurney=37|Bandages=20|Oxygen=17|Paramedic/EMT=12|Siren=9|Defibrillator/paddles=5
Name something people do in the last hour of work on Friday|Watch the clock=35|Clean their desk/tidy up=20|Talk/chat=17|Make weekend plans=13|Leave early=11|Send emails/email=4
Name something people do to impress a date|Dress up/nice clothes/wear nice clothes=30|Pay for dinner/pay/buy dinner=22|Cook/make dinner=17|Wash the car/clean the car=13|Bring flowers/flowers=12|Lie/brag=6
Name something people carry in both hands|Groceries/grocery bags=33|A baby/baby=22|A big box/box=20|A pizza=10|Laundry basket/laundry=9|A tray=6
Name something you’d see on a pirate ship|Treasure/gold/treasure chest=27|Skull and crossbones/flag/jolly roger=24|Parrot=19|Plank=13|Cannons/cannon=10|Rum=7
Name something you’d find in a wizard’s house|Wand=33|Spell book/books/spells=21|Cauldron/potions=18|Crystal ball=12|Pointy hat/hat=9|Owl=7
Name something people do with leftover turkey|Make sandwiches/sandwich=54|Soup=22|Casserole/pot pie=10|Freeze it=6|Give it to the dog/dog=5|Salad/turkey salad=3
Name something people leave on a restaurant table|Tip/money=43|Napkins/napkin=16|Dirty dishes/plates/dishes=15|Their phone/phone=12|Leftovers/food/crumbs=9|Sunglasses/glasses=5
Name something people do as soon as they get home from work|Take off their shoes/shoes off=28|Change clothes/put on pajamas=25|Eat/get a snack/drink a beer=17|Sit down/lie down/relax=13|Let the dog out/pet the dog=11|Take off their bra/bra=6
Name something you’d find at a baby shower|Diapers/diaper cake=30|Cake/cupcakes=22|Gifts/presents=20|Games=12|Balloons/decorations=10|Punch=6
Name something you need to build a snowman|Snow=36|Carrot=26|Hat/scarf=15|Sticks/arms=11|Coal/buttons=9|Gloves/mittens=3
Name something people do when the Wi-Fi goes out|Restart the router/unplug it/reset the router/reboot the router/restart it=42|Complain/yell=19|Use their phone data/hotspot=15|Call the company=11|Read a book/read=8|Talk to each other/talk=5
Name something that comes in a can|Soup=27|Soda/pop/beer/coke=25|Beans=16|Tuna/fish=13|Vegetables/corn/green beans=11|Paint/spray paint=8
Name something that comes in a jar|Pickles=33|Peanut butter=24|Jelly/jam/honey/preserves=18|Spaghetti sauce/salsa/pasta sauce/marinara/tomato sauce/sauce/ragu=12|Mayonnaise/mayo=8|Baby food=5
Name something that comes in a tube|Toothpaste=62|Lip balm/lipstick/chapstick/lip gloss/mascara=13|Glue/caulk=10|Lotion/ointment/sunscreen/cream/hand cream=8|Cookie dough/biscuits=4|Hair gel=3
Name something you’d do in a pumpkin patch|Pick a pumpkin=48|Take pictures/pictures=20|Ride a hayride/hayride=14|Go in the corn maze/corn maze=9|Drink cider/cider=6|Pet animals/petting zoo=3
Name a reason a dog might be in trouble|Chewed something/chewed shoes=31|Went on the rug/peed inside=27|Ate food off the counter/stole food=16|Barked=11|Dug a hole/dug up the yard=9|Ran away=6
Name something people do in a photo booth|Make faces/silly faces=47|Kiss=18|Stick out their tongue=12|Wear funny hats/props=10|Cram in friends=8|Bunny ears/peace sign=5
Name something you’d hate to step on barefoot|LEGO/lego/legos=44|Glass/broken glass=17|Nail/tack/thumbtack/needle=14|Dog poop/poop=12|A bug/spider=7|Something wet/cat puke/wet spot/water=6
Name something people buy and never use|Exercise equipment/treadmill/exercise bike/gym equipment=39|Kitchen gadgets/bread maker=18|Clothes=14|Gym membership=12|Books/cookbooks=10|Tools=7
Name something you’d find at a car show|Old cars/classic cars=34|Mustang/Corvette=18|Lawn chairs=14|Open hoods/engines=13|Trophies/trophy=12|Food truck/hot dogs=9
Name something you’d find in a bowling alley|Bowling balls/balls=30|Pins/bowling pins=25|Rental shoes/ugly shoes/shoes=23|Nachos/snack bar=9|Arcade games/arcade=7|Beer=6
Name something people do at a parade|Wave=31|Catch candy/candy=28|Sit in lawn chairs=14|Watch bands/marching band=12|Take pictures=9|Put kids on their shoulders=6
Name something in a hospital room|Bed=33|TV/television=16|IV/IV pole=15|Call button/nurse button/nurse=13|Flowers/balloons=12|Monitor/heart monitor/machines=11
Name something you’d find in a school bus|Kids/children=29|Gum/gum under the seat=22|Seats=17|Bus driver/driver=14|Backpacks=10|Stop sign=8
Name something you’d see on an old tombstone|Name=33|Dates/date=26|RIP/rest in peace=20|Angel/cross=10|Moss=7|Flowers=4
Name something you’d find in a nursery|Crib=40|Rocking chair=18|Diapers/changing table=17|Teddy bear/stuffed animals=11|Mobile=9|Night light=5
Name something people do at the last minute|Christmas shopping/shopping/buy gifts=30|Taxes=24|Pack=17|Homework/study=16|Clean=8|Cancel plans=5
Name something people do in the dark|Sleep=40|Watch a movie/movies=16|Kiss=14|Trip/stub a toe=12|Look at stars=10|Sneak a snack/eat=8
Name something you’d find in a campground bathroom|Spiders/bugs=35|Mud/dirt=19|No toilet paper/toilet paper=16|Cold shower/shower=14|Bad smell/stink=11|A line=5
Name something you’d be surprised to find in your mailbox|Money/a check=36|A snake/snake/a spider=22|A handwritten letter/love letter=17|Someone else’s mail=11|A bird’s nest/bird=9|A prize=5
Name something people do to a birthday person|Sing=39|Give presents/gifts=22|Birthday spanking/spank=13|Hug=10|Shove cake in their face/cake=9|Surprise them/surprise party=7
Name something that makes a house look haunted|Broken windows=25|Cobwebs/spider webs=24|Overgrown yard/weeds=18|It’s old/peeling paint=13|Squeaky door=11|Bats/black cat=9
Name something you’d find in a treehouse|Rope ladder/ladder=32|No girls allowed sign/sign=19|Kids=16|Comic books=13|Blanket/pillows=11|Birds/bugs=9
Name something you’d use to get a cat out of a tree|Ladder=43|Food/tuna/treats=31|Fire department/firefighter=17|Call its name=5|A blanket/net=4
Name something you’d use to kill time at an airport|Phone/look at their phone/play on their phone=34|Eat/food=21|Read/book=17|People watch/watch people=13|Sleep/nap=9|Shop=6
Name a superpower people would want|Flying/fly=41|Being invisible/invisibility=25|Reading minds/mind reading=14|Super strength/strength=9|Time travel=6|Teleporting/teleportation=5
Name something people do when they win a game|Cheer/yell=33|Dance/victory dance=24|Brag/gloat=19|High five=12|Jump up and down=8|Cry=4
Name something you’d find in a sewing kit|Needles/needle=36|Thread=32|Buttons/button=13|Scissors=9|Pins/safety pins/straight pins=6|Thimble=4
Name something people do in a corn maze|Get lost=54|Run=13|Yell/call for help=12|Cheat/cut through=10|Take pictures=6|Scare people/hide=5
Name something you’d find on a nature trail|Trees=26|Squirrels/deer/animals=21|Bugs/ticks/spider webs=17|Signs/map=13|Mud/rocks=12|Hikers=11
Name something you might get in a care package from home|Cookies=37|Money/gift card=19|Snacks/candy/food=17|Socks/underwear=12|Letter/pictures=9|Laundry soap/toiletries=6
Name something people do on Halloween night|Trick or treat/get candy=48|Hand out candy=18|Watch scary movies=13|Wear a costume/dress up=11|Go to a party/party=6|Turn off the porch light/hide=4
Name something you’d find in a lost and found box|Glove/gloves/mitten=27|Jacket/coat/hoodie=25|Umbrella=17|Water bottle=13|Phone=10|Sunglasses/glasses=8
Name something that squeaks|Door/hinge=34|Mouse/mice=27|Dog toy/toy=14|Shoes/sneakers=11|Brakes=8|Floor/floorboard=6
Name something that beeps|Smoke detector/smoke alarm=30|Microwave=23|Truck backing up/truck=17|Alarm clock/alarm=14|Phone=9|Dryer/washer=7
Name something people do at a fancy restaurant that they don’t do at home|Put a napkin in their lap/napkin=30|Use the right fork/fork=21|Dress up=20|Drink wine/wine=14|Whisper/talk quietly=9|Tip=6
Name something people do while cooking|Taste it/taste=33|Listen to music/sing=22|Wash dishes/clean up=15|Burn themselves/burn it=13|Drink wine=10|Talk on the phone=7
Name something you’d find in a fishing boat|Fishing poles/poles/rods=34|Cooler/beer=23|Net=16|Life jackets/life jacket=12|Worms/bait=11|Oars/paddle=4
Name something people do in front of a mirror|Fix their hair/hair=37|Put on makeup/makeup=22|Pop a pimple=13|Flex=11|Shave=9|Practice a speech/talk to themselves=8
Name something you’d hear from the back seat of a car|Are we there yet=49|I have to go to the bathroom/i need to pee=20|He’s touching me/she’s touching me/stop touching me=15|I’m hungry=9|Snoring=4|Singing=3
Name something you’d see in a western movie|Horses/horse=30|Gunfight/guns=25|Cowboy hat/cowboys=18|Saloon=13|Tumbleweed=9|Sheriff=5
Name something you’d see in a scary movie|Blood=27|Creepy doll/clown=20|Knife=17|Dark basement/basement=14|Screaming/scream=13|Someone tripping/running=9
Name something in a superhero’s closet|Cape=48|Mask=23|Tights=14|Boots=7|Regular clothes/glasses=5|Belt/gadgets=3
Name something people do in the back row of a movie theater|Kiss/make out=61|Talk/whisper=12|Sleep=9|Throw popcorn/eat popcorn=9|Put their feet up=5|Text/phone=4
Name something you’d find in a diner|Coffee=26|Booths/booth=20|Pie=18|Jukebox=14|Waitress=12|Ketchup/hamburgers=10
Name something people order at a coffee shop besides coffee|Muffin/pastry/scone/croissant=29|Tea/hot tea=24|Bagel/doughnut=19|Hot chocolate=15|Water=8|Cake pop/cookie=5
Name something you’d find in a kid’s Halloween bag|Candy bars/chocolate=38|Suckers/lollipops=21|Gum=14|Toothbrush/pencil=10|Apple/raisins=9|Candy corn=8
Name something people save for|A house/house=31|Vacation/trip=26|Retirement=18|Car/new car=13|College/school/kids’ college=9|Wedding=3
Name something you’d find in an old cowboy’s saddlebag|Whiskey=24|Beans/beef jerky/food=22|Rope=17|Gun/bullets=16|Canteen/water=12|Gold/money=9
Name something people do to get rich|Play the lottery/lottery=29|Work hard/work=22|Invest/stocks/invest in stocks/stock market=20|Marry rich=15|Start a business=10|Rob a bank/steal=4
Name something in a magician’s act|Rabbit/rabbit in a hat=34|Cards/card trick=23|Sawing a lady in half/assistant=18|Wand=11|Doves/birds=8|Scarves=6
Name something you’d find in a vending machine|Chips=33|Candy bar/candy=26|Soda/pop=22|Water=9|Gum=6|Stuck snack/crackers=4
Name something people do when they’re cold|Put on a sweater/jacket/coat/bundle up=35|Shiver=22|Grab a blanket/blanket=20|Turn up the heat/turn on the heat/turn up the thermostat=12|Drink something hot/hot chocolate=7|Rub their hands=4
Name something people do when they’re nervous|Bite their nails/nails=34|Sweat=21|Pace=17|Tap their foot/fidget=13|Talk too much/talk fast=10|Throw up=5
Name something people do when they’re mad|Yell=39|Slam doors/slam a door=20|Cry=12|Get quiet/silent treatment=11|Throw things=10|Go for a walk/drive=8
Name something people do when they’re hot|Turn on the air conditioning/ac=30|Sweat=22|Drink water/cold drink=17|Swim/go swimming=13|Fan themselves/fan=12|Take off clothes=6
Name something you’d see in a small-town diner window|Open sign/open=33|Help wanted sign/help wanted=20|Pie/specials/menu=17|Football schedule/team poster=12|Neon sign=10|Lost dog poster=8
Name something you’d do with an old tire|Make a swing/tire swing=57|Planter/plant flowers=16|Take it to the dump/throw it away=10|Roll it=8|Exercise with it/flip it=5|Burn it=4
Name something you’d do with a big empty box|Make a fort/fort=42|Recycle it/throw it away=18|Let the cat have it/cat=16|Store things/pack=13|Make a car/robot costume=7|Slide down a hill=4
Name something people do on their birthday|Eat cake/cake=35|Go out to eat/dinner=24|Open presents/presents=16|Take the day off=11|Make a wish=8|Feel old=6
Name something you’d see at an art class|Paint=35|Easel=21|Brushes/paintbrushes=17|Clay=11|Bowl of fruit=9|Model/naked model=7
Name something that rhymes with “cat”|Hat=36|Bat=27|Rat=16|Mat=11|Fat=7|Sat=3
Name something that rhymes with “bee”|Tree=26|Me=23|Sea/see=18|Knee=14|Free=11|Key=8
Name a word that comes after “snow”|Man/snowman=41|Ball/snowball=22|Flake/snowflake=16|Day=9|Storm=7|Plow/shovel=5
Name a word that comes after “rain”|Coat/raincoat/jacket=33|Bow/rainbow=30|Drop/raindrop=17|Storm=10|Forest=7|Check=3
Name a word that comes after “ice”|Cream=52|Cube=19|Skate/skating=11|Cold=8|Berg/iceberg=6|Pick/age=4
Name a word that comes after “hot”|Dog=49|Tub=15|Sauce=12|Rod=9|Chocolate=9|Potato/air balloon=6
Name a word that comes before “ball”|Base/baseball=27|Foot/football=25|Basket/basketball=22|Snow/snowball=10|Soft/softball=9|Meat/meatball=7
Name a word that comes after “birthday”|Cake=46|Party=28|Boy/girl=9|Card=8|Present/gift=6|Suit=3
Name a word that comes after “fire”|Truck/engine=30|Fighter/man/fireman=27|Place/fireplace=17|Works/fireworks=13|Fly/firefly=8|Drill/alarm=5
Name something you’d find in a robot’s lunch box|Batteries/battery=40|Oil/oil can=27|Nuts and bolts/bolts=20|Computer chips/chips=8|Wires=5
Name something a ghost would do for fun|Scare people/say boo=43|Go through walls/walk through walls=18|Move things/throw things=16|Slam doors/open doors=11|Haunt a house=8|Rattle chains/chains=4
Name something a dinosaur would hate about living today|Traffic/cars=26|Not enough food/food=23|The cold/winter/weather=18|Zoos/cages=14|People=12|Low ceilings/buildings=7
Name something an alien would ask about Earth|Take me to your leader/who’s your leader=31|What’s for lunch/food=20|Why are there so many cars/cars=14|What’s a dog/dogs/cats=14|What’s money/money=11|Why do you sleep/sleep=10
Name something you’d find in Santa’s sleigh|Presents/toys=41|Bag/sack=18|List/naughty list=15|Cookies/crumbs=11|Santa=9|Blanket/map=6
Name something people do on Thanksgiving besides eat|Watch football/football=43|Nap/sleep=20|Watch the parade/parade=13|Argue/fight=10|Wash dishes=8|Shop/make a list/go shopping=6
Name something people do on the Fourth of July|Fireworks/shoot fireworks/watch fireworks=49|Cook out/barbecue/grill=25|Go swimming/lake/swim=11|Wave a flag/flag=7|Go to a parade/parade=5|Eat watermelon=3
Name something people do on Valentine’s Day|Go to dinner/dinner/go out to eat/go on a date=33|Give flowers/flowers=23|Give candy/chocolate/eat chocolate=19|Give cards/card=12|Kiss=8|Stay home alone/cry=5
Name something you’d find in an Easter basket|Eggs/plastic eggs=30|Chocolate bunny/chocolate=27|Jelly beans=17|Fake grass/grass=13|Marshmallow chicks/peeps=9|Money/toy=4
Name something people do in January|Diet/exercise/start a diet/go to the gym/lose weight=29|Shovel snow/snow=19|Take down the tree=18|Pay off Christmas/bills=15|Stay inside=12|Break their resolutions=7
Name something people do on a rainy Saturday|Watch movies/TV=36|Sleep/nap=22|Clean=14|Read=12|Play board games/games=10|Bake/cook=6
Name something you’d see on a school lunch tray|Pizza=34|Milk/chocolate milk=24|Tater tots/french fries=17|Chicken nuggets=12|Apple/fruit cup=8|Mystery meat=5
Name something a grandparent has that a teenager wouldn’t recognize|Rotary phone/phone=32|Typewriter=17|Cassette/8-track/records=17|Phone book=13|Checkbook/checks=11|Handkerchief=10
Name something kids today don’t have to do|Rewind tapes/rewind=24|Look things up in books/encyclopedia=21|Remember phone numbers=20|Get up to change the channel/change the channel=17|Write in cursive/cursive=10|Walk to school=8
Name something you’d see at an amusement park|Roller coaster/rides=42|Long lines/lines=18|Cotton candy=13|Ferris wheel=12|Mascots/characters=9|Somebody throwing up/throw up=6
Name something people do on a roller coaster|Scream=57|Put their hands up/hands up=19|Close their eyes=9|Throw up=8|Hold on=5|Laugh=2
Name something you’d find in a hair salon|Scissors=26|Hair dryer=23|Shampoo=17|Mirrors/mirror=14|Gossip/magazines=12|Hair on the floor=8
Name a reason people call in late to work|Traffic=33|Overslept=25|Sick kid/kids=16|Car trouble/flat tire=14|Weather=8|Doctor’s appointment/doctor=4
Name something you’d find in a basement workshop|Hammer/tools=33|Saw=21|Workbench=17|Sawdust=12|Paint cans/paint=10|Radio=7
Name something people do with their hands when they talk|Wave them/wave=34|Point=28|Air quotes/quotes=16|Clap=9|Count on their fingers=8|Play with their hair=5
Name something you’d see at the finish line of a race|Tape/ribbon=25|Tired runners/runners=22|Crowd/people cheering=19|Water/bananas=14|Clock=12|Medals=8
Name something you’d find in a soldier’s backpack|Food/MRE=26|Water/canteen=21|Socks/clothes=18|Letters/pictures=15|First aid kit=11|Ammo/bullets=9
Name something you’d find in a science fair|Volcano=52|Posters/poster board=18|Plants/bean plant=11|Judges=8|Robot=6|Potato battery/potato clock=5
Name something you’d find in a kitchen drawer|Silverware/forks/spoons/utensils/cutlery=41|Knives=16|Spatula=14|Can opener=12|Dish towels/towels=10|Measuring spoons=7
Name something you’d see in a fish tank|Fish=34|Little castle/castle=22|Rocks/gravel=16|Plants=12|Bubbles/filter=9|Treasure chest/diver=7
Name something you peel|Banana=34|Orange=25|Potato=18|Sunburn/skin=9|Stickers/sticker=8|Onion/egg=6
Name something you fold|Laundry/clothes=49|Paper=23|Towels/sheets=11|Napkin=7|Poker hand/cards=6|Lawn chair=4
Name something you shake|Hands/hand=33|Salt/salt shaker=18|Milk/juice/chocolate milk=16|Your head=13|Dice=11|Spray paint/can=9
Name something you wind up|Clock/watch=35|Toy=31|Jack-in-the-box=14|Yarn/string=9|Music box=7|A pitch=4
Name something you climb|Tree=35|Ladder=25|Mountain=21|Stairs=13|Rope=4|Fence=2
Name something you’d lick|Ice cream=42|Lollipop/sucker=24|Stamp/envelope=18|Your lips/lips=8|Frosting/spoon/bowl=6|Fingers=2
Name something you throw|Ball/baseball=47|Party=14|Frisbee=13|Trash=11|Rocks/rock=9|Fit/tantrum=6
Name something you might catch|A cold/cold=34|A ball/ball=27|Fish=21|A bus=9|Fire=5|Somebody lying=4
Name something you’d break by accident|A glass/dish/plate=36|Phone/phone screen=22|Window=16|Leg/arm/bone=12|Vase/lamp=9|A promise=5
Name something you stand in|Line=48|Shower=17|Rain=13|Puddle/water=10|Way/the way=7|Elevator=5
Name something that has a shell|Turtle=34|Egg=24|Snail=14|Nut/peanut=13|Crab/lobster=9|Taco=6
Name something that has spots|Dalmatian/dog=31|Leopard/cheetah=27|Ladybug=16|Giraffe=11|Cow=9|Teenager/face=6
Name something that has wings|Bird=39|Airplane/plane=26|Butterfly=14|Angel=10|Bat=6|Chicken/buffalo wings=5
Name something that has a tail and isn’t an animal|Kite=45|Airplane/plane=18|Comet=13|Coin/tails=10|Tuxedo/coat=8|Donkey game/pin the tail on the donkey=6
Name something that has a horn besides a car|Unicorn=27|Rhino/rhinoceros=23|Bull/cow/goat=20|Truck/train=14|Band=9|Viking helmet/devil=7
Name something that has a trunk|Elephant=39|Car=29|Tree=24|Attic/grandma’s attic=5|Swimmer=3
Name something with a hole in it|Doughnut/donut=33|Sock/socks=23|Swiss cheese/cheese=16|Bagel=11|Golf course=10|My pocket/pocket=7
Name something with a zipper|Pants/jeans=40|Jacket/coat=26|Purse/backpack=14|Tent=10|Sleeping bag=6|Boots=4
Name something with a cord|Lamp=22|Phone charger/charger=22|Vacuum/vacuum cleaner=20|Toaster=14|Hair dryer=13|TV=9
Name something with pages|Book=52|Magazine=18|Newspaper=11|Phone book=8|Website=6|Calendar=5
Name something with a screen|TV/television=37|Phone/tablet/ipad=30|Computer/laptop=17|Window/door=10|Movie theater/theater=6
Name something with bubbles|Bath/bubble bath=33|Soda/pop=26|Gum/bubble gum=16|Champagne=11|Fish tank=8|Dish soap=6
Name something soft|Pillow=33|Blanket=19|Kitten/bunny/puppy=17|Teddy bear=11|Cotton=11|Baby’s skin/baby=9
Name something cold|Ice=39|Ice cream=20|Snow=17|Winter=12|Refrigerator/freezer=7|My feet/feet=5
Name something hot|Sun=34|Stove/oven=24|Fire=19|Coffee=11|Summer=7|Peppers=5
Name something sharp|Knife=51|Needle=16|Scissors=10|Razor=9|Pencil=8|Teeth/cheese=6
Name something slippery|Ice=47|Banana peel=16|Wet floor/floor=13|Soap=11|Fish/eel=9|Grease/oil=4
Name something loud|Thunder=22|Concert/music/rock concert/band=22|Fireworks=17|Kids/baby=16|Motorcycle=12|Siren=11
Name something quiet|Library=43|Mouse=21|Night=13|Church=11|Snow=8|Sleeping baby=4
Name something fast|Car/race car=33|Cheetah=26|Airplane/jet/rocket=17|Light/lightning=12|Horse=7|Fast food=5
Name something slow|Turtle=44|Snail=23|Traffic=14|Grandpa/old people=8|Sloth=7|Monday/work=4
Name something tiny|Ant=36|Mouse=17|Baby=14|Flea/bug=12|Grain of sand/sand=12|Atom=9
Name something huge|Elephant=30|Whale=22|Mountain=17|Ocean=13|Skyscraper/building=10|My bills/debt=8
Name something you’d find in a time capsule|Newspaper=33|Letter/letters=21|Photos/pictures=18|Money/coins=12|Toy=10|Phone=6
Name something you’d do at a bonfire|Roast marshmallows/smores=46|Tell stories=17|Sing/play guitar=13|Get warm/stay warm=12|Drink/drink beer=8|Stare at it=4
Name something neighbors argue about|Noise/loud music=32|Dogs/barking=26|Fence/property line=20|Leaves/trees=10|Parking=8|Lawn/grass=4
Name something you’d see in a lawyer’s office|Desk=24|Law books/books=24|Diploma=20|Briefcase=15|Papers/files=11|Leather chair=6
Name something people do at the DMV|Wait/stand in line=59|Take a bad picture/picture=16|Take a test/driving test=10|Complain=8|Take a number=4|Eye test=3
Name something people do with a remote control|Lose it=36|Change the channel=30|Change the volume/volume=12|Fight over it=11|Hit it/bang on it=7|Pause=4
Name something people name a cat|Tiger=23|Smokey/Smoky=21|Fluffy=18|Mittens/Boots=15|Shadow=13|Oreo=10
Name something people name a dog|Max=26|Buddy=24|Spot=17|Bella=14|Lucky=11|Duke/Rex=8
Name something you’d find in a movie star’s house|Pool=29|Movie theater/theater=22|Awards/oscar=20|Maid/butler=12|Fancy cars=10|Huge closet/closet=7
Name something you’d buy at a hardware store|Nails/screws/nuts and bolts=28|Hammer=23|Paint=18|Light bulbs=13|Wood/lumber/2x4=11|Duct tape=7
Name something people do in a hospital waiting room|Read magazines/read=27|Pray=20|Look at their phone/phone/play on their phone=18|Worry/pace=17|Watch TV=10|Drink bad coffee/coffee=8
Name something you’d find on a dashboard|Speedometer=29|Gas gauge=24|Radio=18|Dust=12|Bobblehead/hula girl=9|Check engine light/lights=8
Name something you’d see at a magic show|Magician=27|Rabbit=25|Cards=17|Top hat/hat=13|Disappearing act/disappear=10|Smoke=8
Name something you might trip over in the dark|Shoes=27|Dog/cat/pet=26|Toys=22|Rug=11|Furniture/coffee table=9|Your own feet=5
Name something that keeps people awake at night|Snoring/spouse snoring=26|Worry/stress/money=25|Baby/kids=16|Phone/TV=13|Coffee/caffeine=12|Barking dog/dog=8
Name something people think is prettier than it smells|Farm/countryside=26|Skunk=23|A baby=17|Lake/ocean=14|Flowers/some trees/bradford pear=13|Cheese=7
Name something you’d find in a high school locker|Books=36|Coat/jacket=18|Mirror/pictures=15|Old lunch/food=14|Gym clothes/smelly shoes=11|Notes/love notes=6
Name something you’d see at a county courthouse|Judge=33|Flag=16|Lawyers/lawyer=15|Benches=13|Clock/clock tower=12|Statue/monument=11
Name something you’d find under a Christmas tree|Presents/gifts=53|Tree skirt=14|Pine needles/needles=12|Train/toy train=9|Cat/dog=8|Water/tree stand=4
Name something people do in a drive-thru|Order too much/order food=31|Yell at the speaker/yell=22|Dig for change/look for money/find money=17|Check the bag=14|Change their mind=11|Forget the straws/ask for ketchup=5
Name something you’d see at a lemonade stand|Pitcher/lemonade=31|Kids/kid=24|Sign/misspelled sign=20|Paper cups/cups=12|Table=8|Money jar/quarters=5
Name something a parrot might say|Polly want a cracker=47|Hello=22|Pretty bird=14|A bad word/cuss word=10|Its name=4|Ahoy/pirate stuff=3
Name something you’d hate to forget on your wedding day|The ring/rings/ring=44|The dress/tux/dress=18|The vows/vows=14|Their name/spouse’s name=11|To show up/show up=8|Marriage license/license=5
Name something you’d find on a baseball field|Bases/home plate=30|Baseball/ball=22|Dirt=16|Grass=13|Bat/glove=11|Umpire/players=8
Name something people do with old jeans|Cut them into shorts/shorts=41|Give them away/donate=23|Make a quilt=14|Wear them to work in the yard/yard work=11|Patch them/patch=7|Use them for rags/rags=4
Name something you’d hear at a bingo hall|Bingo=52|Numbers/B12=22|Groaning/aw man=11|Coughing=7|Markers/dabbers=5|Gossip=3
Name something you’d find in a grandpa’s pocket|Pocketknife/knife=33|Hard candy/peppermint/butterscotch=24|Handkerchief=18|Loose change/coins=13|Keys=7|Toothpick=5
`.trim().split('\n').map(l=>{const p=l.split('|');return{q:p[0],a:p.slice(1).map(s=>{const i=s.lastIndexOf('=');return{t:s.slice(0,i).split('/'),n:+s.slice(i+1)}})}});
const ES_WRONG=['Um… a ham sandwich','My cousin Gary','Tuesday','Soup','A trombone','Lasagna?','The moon','Forty-two','A canoe','My left shoe','Gravy','Bees','A better attitude','Ohio','Pickles','The good scissors','Nothing. I panicked','Uncle Steve','A second canoe','Potato','Is it horses?','Jazz'];
