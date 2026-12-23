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
`.trim().split('\n').map(l=>{const p=l.split('|');return{q:p[0],a:p.slice(1).map(s=>{const i=s.lastIndexOf('=');return{t:s.slice(0,i).split('/'),n:+s.slice(i+1)}})}});
const ES_WRONG=['Um… a ham sandwich','My cousin Gary','Tuesday','Soup','A trombone','Lasagna?','The moon','Forty-two','A canoe','My left shoe','Gravy','Bees','A better attitude','Ohio','Pickles','The good scissors','Nothing. I panicked','Uncle Steve','A second canoe','Potato','Is it horses?','Jazz'];
