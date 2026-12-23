/* ---------- Everybody Says: question | answer/other ways to say it=points | … most popular first. Nobody was surveyed: the points are our best guess at how 100 people would answer ---------- */
const ES_DATA=`
Name something people do as soon as they wake up|Check their phone/look at phone/phone=34|Go to the bathroom/pee/bathroom/use the restroom=26|Brush their teeth/teeth=14|Make coffee/drink coffee/coffee=11|Stretch/yawn=6|Hit snooze/turn off the alarm/alarm=5
Name something you’d find in a junk drawer|Batteries=30|Pens/pencils/pen=21|Tape=14|Scissors=11|Rubber bands=9|Old keys/keys=7|Takeout menus/menus=4
Name a reason someone might be late for work|Traffic=38|Overslept/slept in/alarm didn’t go off/sleeping=29|Car trouble/flat tire/car broke down=13|Kids/children/getting kids to school=8|Weather/snow=6|Couldn’t find keys/lost keys=4
Name a food people eat with their hands|Pizza=33|Burger/hamburger=21|French fries/fries=14|Chicken wings/chicken/wings=12|Tacos/burrito/taco=9|Hot dog=6|Popcorn=4
Name something people bring to the beach|Towel/towels=32|Sunscreen/suntan lotion/sunblock=25|Umbrella=14|Cooler/drinks/water/snacks=12|Chair/beach chair=8|Book=5|Toys/bucket/shovel=4
Name something that’s hard to do with your eyes closed|Walk=29|Drive=25|Read=17|Put on makeup/makeup=9|Write/draw=8|Eat=6|Cook=4
Name an animal you’d hate to find in your house|Snake=39|Mouse/rat/mice=21|Raccoon=12|Bear=9|Skunk=8|Bat=6|Spider/spiders=4
Name something you do before bed|Brush your teeth/teeth=40|Take a shower/shower/bath=17|Read/read a book=14|Watch TV/tv=10|Put on pajamas/change clothes/pajamas=8|Check the phone/phone=5|Pray/say prayers=4
Name something people lose all the time|Keys/car keys=41|Phone=22|Remote/remote control=13|Socks/sock=9|Glasses/sunglasses=8|Wallet/money/purse=5
Name something in a teacher’s desk|Pens/pencils/pen=33|Paper/papers=17|Stapler=14|Red pen/markers/marker=9|Candy/snacks=9|Scissors=7|Confiscated phones/toys/phone=5
Name a place where you have to be quiet|Library=52|Church=19|Movie theater/movies=12|Hospital=6|Funeral=5|School/classroom/during a test=4
Name something you’d see at a county fair|Rides/ferris wheel=31|Animals/pigs/cows/livestock=25|Cotton candy=14|Funnel cake/corn dogs/fried food/food=13|Games=8|Tractors/tractor pull=5
Name a chore kids hate|Cleaning their room/clean room=31|Dishes/washing dishes/do the dishes=27|Taking out the trash/trash/garbage=16|Laundry/folding laundry=9|Mowing the lawn/mow/yard work=8|Vacuuming/vacuum=5
Name something that might wake you up at night|Noise/loud noise=22|Baby crying/baby/kids/crying=21|Having to pee/bathroom=19|Thunder/storm=14|Nightmare/bad dream=10|Dog barking/dog/pet=9
Name a pizza topping|Pepperoni=43|Sausage=16|Cheese/extra cheese=13|Mushrooms/mushroom=11|Pineapple=6|Olives=5|Peppers/green peppers=4
Name something you’d find on a farm|Cows/cow=31|Tractor=22|Barn=15|Chickens/chicken=11|Pigs/pig=8|Horses/horse=7|Corn/crops=4
Name something people are afraid of|Spiders/spider=28|Heights=22|Snakes/snake=18|Dying/death=11|The dark/dark=10|Public speaking/speaking=6
Name something you’d pack for a camping trip|Tent=41|Sleeping bag=20|Food/snacks/marshmallows=12|Flashlight/lantern=10|Bug spray/bug repellent=7|Matches/lighter/firewood=5
Name something Grandma always has in her purse|Candy/mints/peppermints=36|Tissues/kleenex=25|Gum=11|Money/coins/wallet=9|Lipstick/makeup=6|Pictures/photos=6|Medicine/pills=4
Name something that gets wet when you use it|Towel=24|Umbrella=22|Toothbrush=15|Sponge/washcloth=14|Swimsuit/bathing suit=9|Soap=7|Mop=5
Name a reason you’d send food back at a restaurant|It’s cold/cold=33|Undercooked/raw=22|Hair in it/hair/bug in it=18|Wrong order/not what I ordered=13|Burnt/overcooked=6|Tastes bad/spoiled/gross=5
Name something you see in the sky|Clouds/cloud=27|Birds/bird=20|Sun=18|Airplane/plane/airplanes=14|Stars/star=10|Moon=8
Name something people do on their phones besides talk|Text/texting=30|Play games/games=22|Social media/facebook/scroll/instagram/tiktok=20|Take pictures/pictures/photos=11|Watch videos/youtube/videos=9|Email/check email=5
Name something kids want for Christmas|Toys/toy=27|Bike/bicycle=20|Video games/game system/games=18|Phone/tablet=14|Puppy/dog/pet=10|Money=5|Doll/dolls=4
Name something you’d find in a hotel room|Bed=30|Towels/towel=17|TV/television=15|Bible=13|Little soaps/soap/shampoo=12|Mini fridge/mini bar/fridge=8
Name something people do when they’re bored|Watch TV/tv=26|Get on their phone/phone=22|Eat/snack=17|Sleep/nap/take a nap=13|Play games/games=9|Read=7|Clean=4
Name something that has a lid|Pot/pan=26|Trash can/garbage can=19|Jar=16|Cup/coffee cup=13|Toilet=12|Cooler=5|Tupperware/container=5
Name a job where you’d get dirty|Mechanic=26|Garbage collector/trash collector/garbage man=20|Farmer=18|Plumber=13|Construction/construction worker=11|Miner/coal miner=6|Landscaper/gardener=4
Name something you’d see at a wedding|Cake=24|Bride=23|Flowers=16|Rings/ring=12|White dress/dress/wedding dress=10|Dancing/dance=8|Groom=5
Name something that’s yellow|Banana=30|Sun=27|School bus/bus=13|Lemon=11|Corn=7|Flower/sunflower/daffodil=6|Taxi=4
Name something people complain about|Weather=26|Work/job/boss=22|Money/prices/taxes/gas prices=18|Traffic=12|Politics/politicians/government=9|Kids/spouse/husband/wife=8
Name a sport where people wear helmets|Football=48|Baseball/softball=16|Hockey=13|Biking/cycling/bicycling=9|Car racing/racing/nascar=6|Skateboarding=4
Name something in a doctor’s waiting room|Magazines/magazine=40|Chairs/chair=20|Sick people/people=13|Fish tank/fish=8|TV/television=8|Toys/kids toys=6
Name something you’d do on a snow day|Build a snowman/snowman=33|Go sledding/sled/sledding=25|Sleep in/sleep=13|Drink hot chocolate/hot chocolate=11|Watch movies/tv/movie=8|Snowball fight/snowballs=6
Name something you might find under a couch cushion|Money/change/coins=43|Remote/remote control=21|Crumbs/food/popcorn=17|Toys/toy=6|Hair/dog hair=5|Pens/pen=4
Name something that makes dogs excited|Going for a walk/walk/leash=30|Treats/food/treat=26|Owner coming home/people coming home/visitors/doorbell=16|Ball/fetch=13|Car ride/car=7|Squirrels/squirrel/cats=6
Name a vegetable kids won’t eat|Broccoli=39|Brussels sprouts=19|Spinach=13|Peas=10|Green beans/beans=7|Carrots=5|Asparagus=4
Name something people do at a red light|Check their phone/text/phone=39|Change the radio/radio/music=15|Stop/wait=13|Put on makeup/makeup=10|Pick their nose=9|Look at other drivers/look around=6|Eat/drink=5
Name something you put on a hot dog|Mustard=33|Ketchup=31|Relish=12|Onions/onion=9|Chili=7|Cheese=5
Name something you’d find in a bathroom|Toilet=37|Toothbrush/toothpaste=16|Shower/tub/bathtub=14|Toilet paper=11|Sink=9|Mirror=6|Towels/towel=5
Name something people collect|Coins/coin=29|Stamps=23|Baseball cards/cards/pokemon cards=14|Dolls/toys/action figures=10|Records/vinyl=7|Shot glasses/mugs/cups=6|Rocks/shells=5
Name something that melts|Ice/ice cube=32|Ice cream=24|Snow/snowman=15|Butter=10|Chocolate=8|Candle/wax=5|Cheese=4
Name something you’d hear at a baseball game|Play ball=21|Crack of the bat/bat=17|Cheering/crowd/fans=16|Strike/youre out/umpire=14|Take Me Out to the Ball Game/singing/song=12|Hot dogs/peanuts/vendors=11|National anthem=5
Name something that comes in pairs|Shoes=34|Socks=26|Gloves/mittens=13|Twins=8|Earrings=7|Eyes/ears/hands=6|Dice=4
Name something you’d do if you won the lottery|Buy a house/house=27|Quit my job/quit=21|Travel/vacation=17|Pay off debt/pay bills/bills=13|Buy a car/car=10|Give to family/charity/donate=8
Name something in an office|Computer=31|Desk=23|Chair=12|Printer/copier=11|Coffee/coffee maker=8|Phone=6|Paper/stapler=5
Name something you’d order at a drive-in movie|Popcorn=52|Soda/drink/coke=16|Hot dog=11|Candy=10|Nachos=6
Name something that’s hard to open|Jar/pickle jar=41|Packaging/plastic packaging/clamshell=14|Pill bottle/medicine bottle=12|Can=9|Bag of chips/chips=8|Safe/lock=6|Window=5
Name a reason a kid gets sent to the principal|Fighting/fight=40|Talking/talking back=20|Cheating=11|Skipping class/skipping=9|Bad language/swearing/cussing=9|Bullying=7
Name something you’d put in a lunch box|Sandwich=45|Chips=15|Apple/fruit=14|Juice/juice box/drink=9|Cookies/cookie=8|Yogurt/cheese stick=4
Name something you find at a playground|Swings/swing=38|Slide=27|Kids/children=11|Monkey bars=9|Seesaw/teeter totter=6|Sandbox/sand=5
Name something people do in an elevator|Push buttons/push the button=27|Stare at the floor numbers/look at the numbers=18|Stand/wait=15|Look at their phone/phone=13|Talk/small talk=11|Fart/pass gas=9
Name something you’d find in a toolbox|Hammer=39|Screwdriver=25|Wrench=14|Nails/screws=8|Tape measure=6|Pliers=5
Name something associated with Halloween|Candy/trick or treating=33|Costumes/costume=20|Pumpkins/jack o lantern=19|Ghosts/ghost=10|Witches/witch=8|Black cats/black cat=4|Haunted house=3
Name something you’d find in a refrigerator|Milk=38|Eggs=16|Cheese=11|Leftovers=10|Butter=7|Beer/soda/drinks=7|Ketchup/condiments=5
Name something people do to stay cool in summer|Swim/swimming/pool=36|Air conditioning/ac/stay inside=24|Drink water/cold drink=14|Eat ice cream/popsicle/ice cream=9|Fan=8|Sit in the shade/shade=5
Name something you’d buy at a gas station besides gas|Drink/soda/coffee=33|Snacks/chips/food=23|Lottery tickets/lottery ticket=14|Candy/gum=11|Cigarettes=9|Ice=5
Name something that has buttons|Shirt=33|Remote/remote control=21|Phone=14|Coat/jacket=9|Elevator=8|Keyboard/computer=6|Calculator=5
Name something you shouldn’t do while driving|Text/use your phone/phone/texting=47|Drink/drink alcohol=19|Sleep/fall asleep=12|Eat=8|Put on makeup/makeup=6|Read=4
Name something that smells good|Flowers/roses=26|Cookies baking/cookies/baking=19|Fresh bread/bread=15|Perfume/cologne=13|Coffee=10|Bacon=9|Candles/candle=4
Name something that smells bad|Garbage/trash=25|Skunk=22|Feet/dirty socks/socks=15|Poop/farts/manure=14|Rotten eggs/eggs=9|Fish=6|Dirty diaper/diaper=5
Name something a cowboy has|Horse=33|Hat/cowboy hat=29|Boots=14|Gun=9|Lasso/rope=8|Belt buckle=4
Name something you’d see at a birthday party|Cake=36|Balloons=22|Presents/gifts=18|Candles=7|Kids/friends=6|Clown=5|Piñata/pinata=3
Name something people do on a first date|Go to dinner/eat/dinner=39|See a movie/movie=20|Talk=14|Kiss=10|Hold hands=7|Get coffee/coffee/drinks=6
Name something you turn|Doorknob/door handle/knob=21|Steering wheel/wheel=20|Page/pages=17|Key=13|Corner=9|Faucet=8|Head/your head=6
Name something that flies|Bird=36|Airplane/plane=29|Bee/fly/bug/insect=11|Kite=8|Butterfly=6|Time=4|Superman=3
Name an excuse for not doing homework|Dog ate it/the dog ate it=37|Forgot/forgot it=24|Left it at home/left it=14|Was sick/sick=9|Too hard/didnt understand=6|Computer broke/printer broke/internet was down=6
Name something you’d see at the zoo|Lions/lion=24|Elephants/elephant=21|Monkeys/monkey=19|Giraffes/giraffe=13|Bears/bear=9|Tigers/tiger=7|Snakes/snake=3
Name something you do with a friend|Talk/hang out=24|Go shopping/shop=19|Eat/go out to eat/lunch=18|Watch movies/movie=14|Play games/games/sports=12|Drink/have drinks=7
Name something that needs batteries|Remote/remote control=30|Flashlight=25|Toys/toy=18|Clock=10|Smoke detector/smoke alarm=8|Phone=5
Name something with a tail|Dog=31|Cat=22|Monkey=14|Horse=10|Kite=7|Airplane/plane=6|Mouse/rat=4
Name a kind of pie|Apple=41|Pumpkin=19|Cherry=12|Pecan=10|Key lime/lemon=6|Blueberry=5|Chocolate=3
Name something you’d find in a garage|Car/cars=43|Tools/tool=22|Lawn mower/mower=12|Boxes/junk=8|Bikes/bike=7|Paint=3
Name something people do on New Year’s Eve|Drink/drink champagne/champagne=29|Party=22|Kiss=15|Watch the ball drop/ball drop=14|Stay up late/count down/countdown=9|Fireworks=7
Name something that spins|Top=26|Wheel/tire=22|Fan=14|Merry-go-round/carousel/ride=11|Earth/planet=9|Washing machine/dryer=7|Record=6
Name something you’d find on a kitchen counter|Toaster=26|Coffee maker/coffee pot=22|Microwave=17|Fruit bowl/fruit=11|Knives/knife block=9|Bread=6|Paper towels=5
Name something you’d need for a cookout|Grill=32|Hamburgers/burgers/meat=22|Charcoal/propane=14|Hot dogs=11|Buns/bread=7|Drinks/beer/cooler=6|Paper plates/plates=4
Name something you see on a road trip|Other cars/cars/trucks=24|Signs/billboards/road signs=21|Cows/animals=15|Gas stations/gas station=12|Mountains/scenery/trees=10|Roadkill=8|Rest stops/rest area=5
Name something people do when nobody’s looking|Pick their nose=37|Scratch/scratch themselves=14|Eat junk food/sneak food/eat=13|Dance=12|Sing=9|Fart/pass gas=8
Name something you wear when it’s cold|Coat/jacket=43|Gloves/mittens=17|Hat=14|Scarf=11|Sweater/hoodie=8|Boots=4
Name something a kid would keep in his pocket|Rocks/rock=27|Candy/gum=23|Money/coins=15|Toy car/toys/toy=13|Frog/bug/worm=9|Marbles=6|String=3
Name something you’d find in a movie theater|Popcorn=42|Screen=17|Seats/chairs=14|Sticky floors/sticky floor=9|Candy=8|People/people talking=6
Name something people do in the shower|Sing=43|Wash their hair/wash hair/shampoo=20|Shave=12|Think/daydream=9|Pee=9|Cry=3
Name something that takes a long time|Waiting at the DMV/dmv/waiting in line/line=22|Driving/long drive/traffic=17|Getting a degree/school/college=15|Cooking/baking=13|Growing up/growing old/having a baby=11|Losing weight=10|Watching paint dry/paint drying=7
Name something you’d find in a school|Desks/desk=25|Teachers/teacher=22|Books/book=17|Students/kids=13|Chalkboard/whiteboard=9|Lockers/locker=7|Cafeteria/bad food=4
Name something you’d find in Grandpa’s garage|Tools=36|Old car/car/truck=20|Fishing poles/fishing pole/fishing gear=14|Coffee cans of nails/nails/screws=12|Beer/refrigerator/fridge=9|Lawn mower=5
Name something that’s sticky|Glue=28|Tape=21|Honey=17|Gum=13|Syrup=10|Candy/lollipop=5|Kids’ hands/kids=4
Name something people forget to do|Turn off the lights/lights=19|Lock the door/lock door=18|Pay a bill/pay bills=17|Take out the trash/trash=13|Birthdays/wish happy birthday/birthday/anniversary=13|Take medicine/medicine/pills=9|Call someone back/call=6
Name something you’d hear on an airplane|Fasten your seat belts/seat belt=29|Baby crying/crying baby=26|Engine/engines=13|This is your captain speaking/captain/pilot=13|Snoring=9|Ding/bell=5
Name a noise that drives people crazy|Nails on a chalkboard=33|Baby crying/crying=16|Dog barking/barking=15|Snoring=12|Chewing/smacking=11|Dripping faucet/dripping=6|Car alarm/alarm=5
Name something people do at a tailgate party|Drink/drink beer/beer=34|Grill/eat/cook/food=31|Throw a football/play catch/football=12|Play cornhole/games/bags=9|Listen to music/music=7|Paint their faces=4
Name something you’d see in a parade|Floats/float=36|Marching band/band=26|Horses/horse=11|Candy=9|Fire trucks/fire truck=7|Clowns/clown=5|Flags/flag=3
Name something you’d find at the bottom of a purse|Change/coins/money=27|Gum/candy/mints=21|Receipts/receipt=16|Lipstick/chapstick/makeup=13|Keys=9|Pen/pens=6|Crumbs=5
Name something you’d borrow from a neighbor|Sugar=34|Tools/hammer/ladder=22|Eggs/egg=15|Lawn mower/mower=12|Milk=9|Truck/car=4
Name something a cat does all day|Sleep/nap=52|Eat=11|Lick itself/clean itself/groom=11|Look out the window/stare=9|Knock things over/knock things off tables=8|Scratch/scratch furniture=5
Name something that’s in every small town|Church=23|Gas station=18|Diner/restaurant/cafe=15|Bar/tavern=13|Post office=10|Dollar store/dollar general=9|Gossip=7
Name something people put on their refrigerator|Magnets/magnet=33|Pictures/photos=23|Kids’ drawings/drawings/artwork=18|Calendar/schedule=11|Grocery list/list/notes=9|Report card=3
Name a reason to call a plumber|Clogged toilet/toilet=36|Leak/leaky faucet/leaking pipe=30|Clogged drain/clogged sink/drain=15|Burst pipe/broken pipe=8|No hot water/water heater=7
Name something you’d see at a yard sale|Clothes=26|Old toys/toys=18|Books=14|Furniture=13|Junk=11|Dishes/cups/mugs=9|Exercise equipment/treadmill=5
Name something you squeeze|Lemon/orange=24|Toothpaste=23|Ketchup bottle/ketchup=13|Stress ball/ball=11|Someone’s hand/hand/hug/person=10|Sponge=8|Pimple/zit=7
Name something with a key|Car=31|House/door=28|Piano=13|Lock/padlock=9|Map=8|Diary=5|Treasure chest/safe=3
Name something you’d find at a buffet|Fried chicken/chicken=19|Salad/salad bar=18|Mashed potatoes/potatoes=13|Long lines/people/line=12|Desserts/ice cream/dessert=12|Mac and cheese/macaroni=11|Plates=6|Sneeze guard=5
Name something you’d do at the lake|Swim=35|Fish/fishing=28|Boat/go boating/boating=16|Water ski/ski/tubing=7|Sunbathe/tan=5|Picnic/grill=4
Name something people wait in line for|Rides/amusement park/roller coaster=24|Food/restaurant=19|Bathroom/restroom=16|Concert tickets/tickets/concert=14|Groceries/checkout/store=11|New phone/phone=7|The DMV/dmv=6
Name something you’d find in a clown car|Clowns/clown=46|Balloons/balloon=14|Red nose/noses=10|Big shoes/shoes=9|Horn=8|Wigs/wig=6|Pie/pies=4
Name something you’d find in Santa’s workshop|Toys/toy=36|Elves/elf=29|Tools/hammer=12|Wrapping paper/paper=8|List/naughty list/the list=7|Milk and cookies/cookies=5|Reindeer=3
Name something people do on Christmas morning|Open presents/open gifts/presents=58|Eat breakfast/breakfast/cinnamon rolls=14|Drink coffee/coffee=9|Take pictures/pictures/photos=7|Go to church/church=6|Sleep in/sleep=4
Name something people return to the store after Christmas|Clothes/shirt/sweater/pants=44|Toys/toy=16|Shoes/slippers=13|Electronics/tv/phone/headphones=11|Kitchen gadget/blender/air fryer/toaster=9|Lights/decorations=5
Name something you’d see at a high school football game|Cheerleaders/cheerleader=28|Players/football players/team=23|Band/marching band=19|Fans/crowd/parents=13|Hot dogs/concession stand/popcorn/nachos=9|Scoreboard=6
Name something you’d find in a barn|Hay/straw=35|Horses/horse=25|Cows/cow=18|Tractor=11|Cats/cat/kittens=6|Pitchfork=4
Name something people do in a hammock|Sleep/nap/take a nap=57|Read/read a book=21|Swing/rock=11|Fall out/flip over/fall=7|Drink/drink lemonade=3
Name something you’d hear in the woods|Birds/bird=37|Wind/leaves/leaves rustling=16|Owl/hooting=14|Crickets/bugs=12|Wolves/coyotes/howling=10|Twigs snapping/footsteps/branch=8
Name something that’s always at a potluck|Potato salad=25|Deviled eggs=20|Casserole/tater tot casserole/green bean casserole=18|Baked beans/beans=13|Chips/chips and dip=11|Fried chicken/chicken=8|Jello/jell o=4
Name something you’d find in a lunchroom|Tables/table=31|Food/lunch=26|Kids/students=17|Trays/tray=14|Milk=7|Lunch lady/cook=5
Name something people do before company comes over|Clean/clean the house/vacuum/tidy up=66|Cook/make food=15|Take a shower/shower=7|Hide things/hide the mess/shove stuff in a closet=5|Light a candle/candle=4
Name something people name their boats after|Wife/woman/girlfriend/women=49|Fish/fishing=14|A joke/pun=12|The sea/ocean/water=10|Kids/daughter/grandkids=9|Money/retirement=4
Name something you’d find in a pickup truck|Tools/toolbox=29|Dog=18|Trash/fast food bags/wrappers=14|Gun rack/gun=12|Cooler=9|Dirt/mud/hay=9|Jumper cables/tow strap/rope=6
Name something that takes practice|Playing an instrument/piano/guitar/music=38|Sports/golf/baseball/basketball=29|Driving/parallel parking=12|Dancing/dance=8|Cooking=6|Typing=4
Name a reason to pull over while driving|Police/cops/get pulled over/ambulance/siren=36|Flat tire/car trouble=24|Phone call/phone/text=13|Bathroom/pee=10|Tired/sleepy/nap=8|Bad weather/rain/storm=6
Name something kids ask on a long car ride|Are we there yet/how much longer=72|Can we stop/bathroom/i have to go to the bathroom=12|Can we eat/food/snack=8|Can I have the phone/tablet/phone=5
Name something you’d see at the beach besides sand and water|Seagulls/birds/seagull=22|Shells/seashells=21|Umbrellas/umbrella=15|People/swimsuits/bikinis=14|Lifeguard=11|Towels/towel=8|Sandcastle/sand castles=6
Name something you’d find at a playground besides kids|Swings/swing/swing set=39|Slide=31|Monkey bars=12|Seesaw/teeter totter=6|Merry go round=5|Parents/moms=4
Name something you’d see at a rodeo|Bulls/bull=33|Horses/horse=25|Cowboys/cowboy=20|Clowns/rodeo clown/clown=14|Lasso/rope=4|Cowboy hats/boots/hats=3
Name something a dog buries|Bone/bones=79|Toy/ball/toys=9|Food/treat=5|Shoe/sock/shoes=4
Name something dogs chase|Cats/cat=28|Balls/ball=22|Squirrels/squirrel=20|Cars/car=15|Their tail/tail=10|Mailman/mail carrier=3
Name something a cat would knock off a table|Glass/cup/glass of water/drink=48|Vase/flowers=16|Phone/remote=12|Pen/pencil/pens=9|Keys=7|Plant=5
Name something you’d find on a teacher’s wish list|Pencils/pens/markers=26|A raise/money/better pay=24|Summer/time off/vacation=16|Quiet class/good kids/well behaved kids=14|Coffee/gift card=11|Tissues/kleenex=6
Name something that’s in every purse in America|Wallet/money=31|Phone/cell phone=22|Lipstick/lip gloss/chapstick/makeup=19|Keys=11|Gum/mints=8|Tissues/kleenex=5
Name something people do at a wedding reception|Dance/dancing=45|Eat/eat cake/cake=24|Drink=17|Give a toast/toast/speech=6|Take pictures/pictures=4|Cry=2
Name a word people yell at a sporting event|Go/go team=30|Defense=17|Boo=16|Goal/touchdown/score=13|Yes/yeah/woo=9|Ref/come on ref=8|Charge=4
Name something you’d find in a science lab|Beakers/test tubes/beaker/test tube=39|Microscope=25|Goggles/safety goggles=12|Chemicals/acid=11|Bunsen burner/fire=8|Skeleton=3
Name a reason people get out of bed at night|Bathroom/go to the bathroom/pee=64|Baby/kids=11|Hungry/snack/food=9|Thirsty/water/drink=7|Noise/heard a noise=5|Dog=3
Name something people do with old T-shirts|Rags/clean/use as rags/dust=34|Donate them/goodwill/give away=27|Sleep in them/pajamas=16|Throw them away/trash=11|Make a quilt/quilt=6|Paint in them/yard work=4
Name something you’d find under the bed|Dust/dust bunnies=33|Shoes=19|Monster/monsters/boogeyman=14|Boxes/storage=12|Socks/clothes=10|Toys/toy=6|Cat/dog=4
Name a sound that makes you hungry|Bacon frying/sizzling/sizzle/bacon=41|Microwave beep/microwave=16|Popcorn popping/popcorn=14|Dinner bell/bell/oven timer=11|Bag of chips opening/chips/wrapper=9|Ice cream truck=6
Name something you wouldn’t want to drop|Phone/cell phone=36|Baby=29|Eggs/egg=12|Glass/dishes/plates/china=10|Bowling ball/hammer/knife=6|Birthday cake/cake/food=5
Name something that runs out at the worst time|Toilet paper=39|Gas=22|Phone battery/battery/batteries=17|Money=9|Time=6|Milk/coffee=5
Name something you’d find in an attic|Christmas decorations/decorations=27|Boxes=22|Dust/cobwebs/spiders=17|Old clothes/clothes=12|Insulation=8|Bats/mice/squirrels=6|Pictures/photo albums=5
Name something you’d find in a basement|Washer and dryer/washer/laundry=24|Water/mold/flood=16|Spiders/bugs=14|Boxes/junk/storage=14|Furnace/water heater=13|Tools/workbench=9|Couch/tv/pool table=7
Name a reason to stay home from work|Sick/flu/cold=68|Snow/weather/bad weather=11|Kids sick/sick kid/kids=8|Tired/hungover/sleep=6|Doctor appointment/doctor=4
Name something you’d find at a carnival|Rides/ferris wheel/roller coaster=33|Clowns/clown=18|Cotton candy=17|Games/ring toss=13|Funnel cake/corn dog/food=11|Stuffed animals/prizes/goldfish=6
Name a food that’s messy to eat|Ribs/barbecue=29|Spaghetti/pasta=22|Tacos/taco=16|Wings/chicken wings=13|Sloppy joe/sloppy joes=9|Ice cream cone/ice cream=5|Corn on the cob/watermelon/corn=4
Name something people dunk|Cookies/oreos/cookie=41|Donuts/doughnut=24|Basketball/ball=23|Bread/french bread=5|Tea bag=4
Name something you’d put on a baked potato|Butter=38|Sour cream=27|Cheese=15|Bacon/bacon bits=9|Chives/green onions=6|Chili/salt=4
Name something you’d put on a salad|Dressing/ranch=36|Tomatoes/tomato=20|Cheese=12|Croutons=11|Chicken/bacon bits/bacon=8|Cucumbers/onions/carrots=8|Eggs/egg=3
Name an ice cream flavor|Vanilla=33|Chocolate=29|Strawberry=13|Cookies and cream/oreo=8|Mint chocolate chip/mint=7|Butter pecan=5|Rocky road/cookie dough=4
Name something you’d find in a taco|Beef/meat/ground beef=43|Cheese=20|Lettuce=16|Salsa/hot sauce=8|Tomatoes/tomato=5|Sour cream/guacamole=4|Beans=3
Name something you’d find in a soup|Noodles/noodle=30|Chicken=21|Vegetables/carrots/celery=18|Broth/water=12|Potatoes/potato=7|Beans=6|Crackers=4
Name a drink people have with breakfast|Coffee=44|Orange juice/juice/oj=34|Milk=12|Tea=5|Water=4
Name something you spread on toast|Butter=48|Jelly/jam=27|Peanut butter=12|Avocado=6|Cinnamon sugar/cinnamon/honey=5
Name something you’d find at a salad bar besides lettuce|Tomatoes/tomato=24|Croutons=17|Cheese=15|Dressing/ranch=14|Cucumbers=9|Eggs=8|Sneeze guard=5|Cottage cheese/beets=4
Name a job kids say they want when they grow up|Doctor/nurse=20|Firefighter/fireman=18|Police officer/cop/policeman=14|Teacher=12|Astronaut=11|YouTuber/influencer/famous/gamer=10|Athlete/football player=9|Veterinarian/vet=5
Name a job where you wear a uniform|Police officer/cop/police=34|Military/soldier/army=20|Firefighter/fireman=14|Nurse/doctor=12|Mail carrier/mailman/ups=8|Fast food worker/waitress/mcdonalds=7|Pilot/flight attendant=4
Name a job where you have to get up early|Farmer=26|Baker/donut maker=17|Teacher=15|Garbage collector/trash man=11|Bus driver=10|Construction worker/construction=9|News anchor/weatherman=6|Nurse=4
Name something people do to fall asleep|Count sheep=31|Read/read a book=20|Watch TV/tv=16|Take a pill/melatonin/medicine=11|White noise/fan/music/listen to music=10|Drink warm milk/milk/tea=6|Look at phone/phone=4
Name something you’d see on a farmer|Overalls=36|Hat/straw hat/cap=24|Boots=18|Dirt/mud=12|Tan/sunburn=5|Gloves=4
Name something that goes up and down|Elevator/escalator=37|Yo-yo/yoyo=17|Seesaw/teeter totter=13|Prices/gas prices/stock market=11|Stairs=8|Roller coaster=7|Weight/temperature=5
Name something that’s green|Grass=43|Leaves/trees/tree=21|Money=14|Frogs/frog=8|Peas/broccoli/lettuce/vegetables=7|Kermit/grinch/shrek/hulk=4
Name something that’s red|Apple/apples=27|Fire truck=17|Blood=16|Stop sign/stop light=14|Roses/rose=10|Tomato/strawberry=7|Santa’s suit/santa=5
Name something that’s blue|Sky/the sky=51|Ocean/water=22|Jeans/blue jeans=10|Eyes=6|Blueberries/blueberry=5|Blue jay/smurfs=4
Name something round|Ball/basketball=43|Earth/planet/globe/moon=17|Wheel/tire=14|Circle=9|Pizza/pie=7|Plate/coin=5|Orange/head=3
Name something that’s heavier than it looks|Baby/toddler/kid=19|Bowling ball=17|Books/box of books=16|Couch/sofa bed/mattress=15|Watermelon=10|Cast iron skillet/pan=8|Purse=7|Dog/cat=5
Name something that breaks easily|Glass/glasses=52|Phone screen/phone=14|Heart/hearts=9|Eggs/egg=9|Toys/toy=6|Pencil/crayon=5|Nails=3
Name something people wash by hand|Dishes=41|Car=20|Delicates/bra/underwear/sweater=18|Pots and pans/pan/knives=9|Dog=7|Hands=3
Name something that has teeth besides an animal or person|Comb=38|Saw/chainsaw=33|Zipper=12|Gear/gears=8|Fork/rake=5
Name something with wheels|Car/truck=46|Bike/bicycle=23|Skateboard/roller skates/skates=10|Wagon=8|Shopping cart/cart=6|Suitcase/luggage=4
Name something with strings|Guitar/violin=51|Kite=14|Yo-yo/yoyo=11|Shoes/hoodie=9|Puppet=7|Tennis racket/balloon=5
Name something with a handle|Door=27|Suitcase/bag=16|Cup/mug/coffee mug=16|Pan/pot=13|Hammer/tool/axe=10|Broom/shovel/rake=9|Bucket=5
Name something you plug in|Phone/phone charger/charger=36|Lamp/lights/light=19|TV/television=16|Toaster/coffee maker=11|Hair dryer/curling iron=8|Computer/laptop=7
Name something you hang on a wall|Pictures/picture/art/painting=59|Clock=14|Mirror=11|TV/television=8|Calendar=4|Wreath/deer head=2
Name something you’d find in a church|Bible/bibles=26|Pews/pew=23|Cross=19|Preacher/priest/pastor=14|Choir/organ/piano=8|Stained glass/candles=6|Hymnals/hymnal=3
Name something you’d find at a library besides books|Computers/computer=30|Librarian=25|Tables/chairs/desk=13|Quiet/people whispering/silence=12|Magazines/newspapers=10|Movies/dvds=6
Name something you’d find at a bank|Money=56|Tellers/teller=16|Vault/safe=11|Pens on chains/pen/pens=7|ATM=4|Suckers/lollipops/candy=3
Name something you’d find at the dentist|Chair=21|Drill=20|Toothbrushes/toothbrush/floss=18|Magazines=12|X-ray machine/xray/light=10|Mask/gloves=8|Nervous people/fear=6
Name something you’d find in a barber shop|Scissors=28|Chair/barber chair=22|Hair=18|Clippers/razor=13|Mirror=8|Barber pole/pole=6|Combs/comb=4
Name something you’d find at an airport|Planes/plane/airplane=36|Luggage/suitcases/bags=20|Long lines/security/tsa=16|People/travelers/pilots=11|Overpriced food/food/restaurants=9|Gates/moving sidewalk=5
Name something people do on an airplane|Sleep=35|Watch a movie/movie/tv=20|Read=17|Eat/snack/eat peanuts=11|Talk/talk to a stranger=7|Listen to music/music=5|Look out the window=4
Name something you’d pack for a trip to Florida|Swimsuit/bathing suit=39|Sunscreen/sunblock=27|Shorts/tank top=11|Flip flops/sandals=9|Sunglasses/hat=8|Camera/phone=3
Name something you’d do at a campfire|Roast marshmallows/smores/make smores=52|Tell ghost stories/tell stories/stories=18|Sing/play guitar=13|Get warm/sit/keep warm=8|Drink beer/drink=5
Name something you’d find in a tackle box|Hooks/hook=35|Lures/bait/lure/worms=31|Bobbers/bobber=13|Line/fishing line=10|Weights/sinkers=6|Pliers/knife=4
Name something you’d see in a swamp|Alligators/alligator/gator/crocodile=48|Mosquitoes/bugs=15|Snakes/snake=13|Mud/water=9|Frogs/frog=7|Trees/moss=4
Name something people do on a snowy day besides stay inside|Build a snowman/make a snowman/snowman=32|Go sledding/sled/sledding=28|Shovel/shovel snow=17|Have a snowball fight/snowball fight=11|Ski=5|Make snow angels/snow angels=4
Name something people do in the fall|Rake leaves/leaves=31|Carve pumpkins/pumpkins/pumpkin patch=20|Watch football/football=17|Go hunting/hunt=9|Jump in leaves=8|Trick or treat/halloween=7|Hayride/corn maze/pick apples=5
Name something people do in the spring|Plant a garden/plant flowers/garden=34|Clean/spring cleaning=24|Sneeze/allergies=12|Play baseball/go outside/baseball=11|Mow/mow the lawn=9|Go on spring break/vacation/spring break=7
Name something you’d find in a garden|Flowers/flower=34|Tomatoes/tomato/vegetables/veggies=26|Weeds=12|Dirt/soil=9|Worms/bugs/bees=8|Gnome/scarecrow=5|Hose/shovel=4
Name something that lives in the ocean|Fish=32|Sharks/shark=26|Whales/whale=16|Dolphins/dolphin=10|Octopus/jellyfish/squid=7|Crabs/lobster/crab=5|Mermaids/spongebob=2
Name something that comes out at night|Moon/stars=29|Owls/owl=20|Bats/bat=16|Raccoons/possums/raccoon=10|Vampires/monsters/vampire=9|Fireflies/lightning bugs/bugs=8|Teenagers=4
Name an animal you’d see on a farm|Cow/cows=41|Pig/pigs=21|Chicken/chickens/rooster=17|Horse/horses=12|Sheep=5|Goat/goats=3
Name an animal that sleeps a lot|Cat=34|Sloth=22|Bear=17|Dog=13|Koala=9|Lion=2
Name an animal that’s fast|Cheetah=57|Horse=15|Rabbit=9|Dog/greyhound=6|Deer=5|Leopard/lion=4
Name an animal with stripes|Zebra=61|Tiger=29|Skunk=5|Raccoon=2|Chipmunk=2
Name something people are allergic to|Peanuts/nuts/peanut=34|Pollen/grass/ragweed=20|Cats/cat/dogs/pets=17|Bees/bee stings=11|Milk/dairy=6|Shellfish/shrimp=6|Dust=4
Name something Grandma makes better than anyone|Cookies=27|Pie/apple pie=22|Fried chicken/chicken=11|Biscuits/rolls/bread=11|Mashed potatoes/gravy=9|Quilts/quilt/blankets=8|Chicken and dumplings/soup=7
Name something Grandpa always says|Back in my day/when i was your age=48|Pull my finger=17|Get off my lawn=12|Turn off the lights/shut the door=9|What/huh=8|Ask your grandma=3
Name something parents always say|Because I said so=31|No=21|Clean your room=17|I love you/be careful=10|We’ll see/maybe=9|Money doesn’t grow on trees=6|Ask your mother/ask your dad=5
Name something teenagers do all day|Look at their phone/phone/text=33|Sleep=30|Eat=13|Play video games/video games=12|Complain/roll their eyes=7
Name something you’d do with a million dollars’ worth of free time|Travel/vacation=41|Sleep=17|Fish/golf/hunt=13|Read=10|Be with family/family=9|Hobbies/play games=6
Name something people keep in the freezer besides ice|Meat/chicken/hamburger/beef=33|Ice cream=30|Frozen vegetables/vegetables/peas=13|Pizza=11|Popsicles=5|Leftovers/casserole=4
Name something people microwave|Popcorn=34|Leftovers=31|Frozen dinner/tv dinner/burrito=12|Coffee/water=10|Soup=6|Hot dogs/bacon=4
Name something you’d find in a cereal bowl|Milk=37|Cereal/cheerios=33|Spoon=14|Marshmallows=7|Fruit/bananas/banana=5
Name something kids are afraid of|The dark/dark=34|Monsters/monster=23|Shots/doctor/the dentist=14|Clowns/clown=9|Spiders/bugs=8|Thunder/storms=6|Being alone=3
Name something you’d find in a haunted house|Ghosts/ghost=43|Cobwebs/spiders/spider webs=17|Skeletons/skeleton=12|Creaky floors/creaky door=9|Bats=6|Vampires/zombies/monsters=6|Candles/organ=3
Name something a pirate has|Eye patch=29|Parrot=19|Sword=15|Hook/hook hand=11|Treasure/treasure map/gold=10|Peg leg/wooden leg=8|Ship=6
Name something a princess has|Crown/tiara=46|Dress/gown=17|Castle=16|Prince=11|Jewels/jewelry=4|Glass slipper/horse/carriage=4
Name something you’d find in a castle|King/queen/royalty=25|Knights/armor/suit of armor=20|Dungeon=16|Throne=13|Moat/drawbridge=12|Tower/towers=6|Dragon/ghost=5
Name something an astronaut would miss on a long trip|Family/wife/kids=39|Food/pizza/real food=21|Gravity=12|Fresh air/air=9|Shower/bath/bathroom=8|Bed=5|Grass/earth/sun=4
Name something people do in a hot tub|Relax=44|Drink/drink wine=22|Talk=14|Kiss/make out=9|Soak/soak sore muscles=6|Splash=2
Name something you’d find in a glove compartment|Registration/insurance/papers=42|Napkins=15|Owner’s manual/manual=14|Gloves=10|Pen/pens=6|Flashlight=5|Ketchup packets/mints/gum=4|Maps/map=3
Name something people do when the power goes out|Light candles/candles/candle=39|Get a flashlight/flashlight=25|Go to bed/sleep=11|Call the power company/call the electric company=9|Play board games/play games/cards=8|Panic/yell=4|Start the generator/generator=3
`.trim().split('\n').map(l=>{const p=l.split('|');return{q:p[0],a:p.slice(1).map(s=>{const i=s.lastIndexOf('=');return{t:s.slice(0,i).split('/'),n:+s.slice(i+1)}})}});
const ES_WRONG=['Um… a ham sandwich','My cousin Gary','Tuesday','Soup','A trombone','Lasagna?','The moon','Forty-two','A canoe','My left shoe','Gravy','Bees','A better attitude','Ohio','Pickles','The good scissors','Nothing. I panicked','Uncle Steve','A second canoe','Potato','Is it horses?','Jazz'];
