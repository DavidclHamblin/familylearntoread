/* Family Learn to Read: the stock stories.
   Each book has 10 story pages. {child}, {adult} and {pet} are replaced with the family's names
   (the cast page teaches them, so the checker treats them as names). The child and pet are never
   called he, she or it, so any child and any pet fit. "d" describes the picture for the cartoon service, and "w" gives
   a different outfit on that page (otherwise everyone wears the same clothes in every book). Optional picture
   fields: "p" fixes a character's pose, "x" places a character (0 = left edge, 1 = right edge), "set" describes the
   empty scene for the painter when "d" alone would put things in the wrong place, and "g" is the ground the
   characters stand in (mud, a puddle). A book's "teach" lists words above its stage that it needs; they are
   shown with the tricky words at the back.
   tools/check_stories.js checks every page at its stage; run it after any change. */
var FLR = (typeof window !== "undefined" ? (window.FLR = window.FLR || {}) : {});

/* The parts in every book. A family with no pet can use our own stand-in pet. */
FLR.readerRoles = [
  { key: "child", name: "The reader", who: "Your child", label: "Your child's name", example: "Sam", required: true },
  { key: "adult", name: "The grown-up", who: "Mum, Dad, Gran or anyone who reads with them", label: "What your child calls them", example: "Mum", required: true },
  { key: "pet", name: "The pet", who: "Your pet, or our stand-in dog", label: "The pet's name", example: "Biscuit" }
];

/* Outfits used on more than one page of a book. A "+" outfit keeps the usual clothes and adds to them. */
var NIGHT = "It is the middle of the NIGHT: a dark navy-blue sky, moonlight, deep blue shadows and no daylight anywhere. ";
var PJS = "cosy blue pyjamas with little stars and slippers";
var TORCH = "+holding a small lit torch in one hand, a short soft yellow beam shining from it";
var PJS_TORCH = PJS + ", holding a small torch in the pointing hand, its lamp end glowing bright yellow (no beam of light is drawn)";
var OWL = "A round, fluffy brown owl with big kind eyes";
var RAINCOAT = "a bright red raincoat with the hood down, blue jeans and red wellington boots";
var MUDDY = RAINCOAT + ", with splashes of brown mud up the boots and jeans";
var MUDDY_PET = "+covered all over in thick brown mud from nose to tail, the fur caked and dripping with it, looking very pleased";
var SWIM_CHILD = "bright blue swimwear with a little yellow star (a swimming costume for a girl, swim shorts and a swim top for a boy) and orange armbands";
var SWIM_ADULT = "plain navy swimwear for the pool (a swimming costume for a woman, swim shorts for a man)";
var NET = "a small fishing net with a round green rim, a short wooden handle and white netting";
var JAR = "an empty glass jam jar with a red lid";
var NET_JAR = "+carrying " + NET + " in one hand and " + JAR + " in the other";
var NET_UP = "+holding up " + NET + ", empty and dripping, in one hand and " + JAR + " in the other, looking surprised with eyes wide and mouth open";
var FISH = "A big golden-orange fish with big friendly eyes and a long, flowing, floaty tail";
var DUCK = "A cheerful round yellow cartoon duck with an orange beak and orange webbed feet, wearing no clothes";

FLR.readers = [
  { id: "s3-rain", stage: 3, title: "Fun in the rain", blurb: "Dark clouds, a big hat and lots of mud. Rain is fun!", cast: ["child", "adult", "pet"], pages: [
    { w: { child: RAINCOAT }, t: "It is dark. Rain will fall soon. {child} gets a red coat.", d: "{child} pulls on a red raincoat by the front door while dark clouds gather outside the window; {adult} and {pet} watch." },
    { w: { child: RAINCOAT, adult: "+wearing a navy blue raincoat, holding a big floppy yellow rain hat in both hands, about to put it on", pet: "+soaking wet from the rain, fur dripping, with little drops flying off" }, x: { pet: 0.5, adult: 0.8 },
      t: "{adult} gets a big hat and {pet} gets wet!", d: "{adult} holds a big floppy yellow rain hat under the porch; {pet} stands out in the pouring rain, dripping wet.",
      set: "The front of a cosy house in heavy rain, seen from the garden path. On the right, from about 65% to 95% across, the front door stands wide open under a small porch roof, with a dry doorstep and a doormat. The rest is the wet front garden: a stone path with puddles, flowers bending in the rain and rain pouring down everywhere except under the porch" },
    { w: { child: RAINCOAT }, t: "Rain hits the roof. Tap, tap, tap!", d: "A cosy house seen from outside, big raindrops bouncing off the roof, {child} looking up from the window." },
    { w: { child: RAINCOAT, adult: "+wearing a navy blue raincoat with the hood down" }, t: "{child} and {adult} go out. Rain is fun!", d: "{child} and {adult} step out into the rain, faces up, laughing, {pet} running ahead." },
    { w: { child: MUDDY }, x: { child: 0.3 }, g: "a big, wide, squelchy brown mud puddle with blobs of mud flying up", t: "{child} hops in the mud. Mud is on the boots!", d: "{child} hops in a big muddy patch, mud splattered up red wellington boots.",
      set: "A grassy park with tall trees, a wooden fence and a winding path, in light rain. Nothing at all lies in or near the mud: no boots, shoes, clothes or toys" },
    { w: { child: MUDDY, pet: MUDDY_PET }, x: { pet: 0.56 }, p: { pet: "roll" }, g: "a big, churned-up, squelchy brown mud patch with mud splattered around it", t: "{pet} rolls in the mud. Now {pet} is all covered in mud!", d: "{pet} rolls on its back in the mud, completely brown, looking delighted.",
      set: "A grassy park with tall trees, a wooden fence and a winding path, in light rain" },
    { w: { child: MUDDY }, x: { child: 0.2 }, t: "Look! A duck is in the rain. Quack, quack!", d: "A cheerful duck waddles past in the rain; {child} points at it.",
      set: "A grassy park with tall trees, a wooden fence and a winding path, in the rain. " + DUCK + " waddles along the grass in the open at about 55% across, in the middle distance, with clear grass all around it and nothing in front of it; the bottom left of the picture is open wet grass" },
    { w: { child: MUDDY }, x: { child: 0.76 }, t: "The duck has fun in the wet. {child} has fun too.", d: "The duck flaps in a puddle beside {child}, who copies it with arms out like wings.",
      set: "A grassy park with tall trees, a wooden fence and a winding path, in the rain. In the foreground, from about 30% to 60% across, a big shallow rain puddle where " + DUCK.toLowerCase() + " splashes happily, wings flapping and water drops flying. It is the only duck or bird in the picture. The bottom right is open wet grass" },
    { w: { child: RAINCOAT }, t: "Then the sun is out. The rain has gone.", d: "The sun breaks through the clouds, a rainbow over the garden, everything shining and wet.",
      set: "A cottage garden just after the rain: the sun shining brightly in a blue sky as the last clouds drift away, a rainbow over the garden, wet grass and flowers sparkling and puddles reflecting the sky. No rain is falling anywhere" },
    { w: { child: MUDDY, adult: "+with brown mud splashed up their trousers and shoes", pet: MUDDY_PET }, t: "{child}, {adult} and {pet} go back in. Mud, mud, mud! A bath for all!", d: "Back indoors, all three are covered in mud; a bubbly bath waits through the bathroom door.",
      set: "Back indoors in a hallway with a tiled floor covered in muddy footprints, muddy paw prints and splodges of mud. On the right, through an open door, a bathroom with a big bubbly bath waiting" }
  ]},
  { id: "s3-fish", stage: 3, teach: ["pond"], title: "The big fish", blurb: "There is a big fish in the park pond. Can {child} get it with a net?", cast: ["child", "adult", "pet"], pages: [
    { w: { child: NET_JAR }, t: "{child} and {adult} go to the pond in the park.", d: "{child} and {adult} walk through a sunny park towards a small pond with reeds.",
      set: "A sunny park with a small pond fringed with reeds and lily pads, trees behind. A path leads towards the pond. Nothing lies on the ground" },
    { t: "{pet} will go too.", d: "{pet} trots behind them with its tail high.",
      set: "A sunny park with a small pond fringed with reeds and lily pads, trees behind, seen from the path: one continuous view with the same grass, path and sky all the way across" },
    { w: { child: NET_JAR }, x: { child: 0.3 }, t: "{child} has a net and a jar.", d: "{child} holds up a little fishing net and an empty glass jar, grinning.",
      set: "A sunny park with a small pond fringed with reeds and lily pads, trees behind, on a sunny day. Nothing at all lies on the ground or on the rocks: no net, jar, bucket or toys" },
    { t: "Look in the pond. Fish! A lot of fish!", d: "Looking down into the clear pond: lots of small orange and silver fish.",
      set: "Looking down into a clear, shallow park pond from the bank: lots of small orange and silver fish swimming among pebbles, weeds and lily pads, one continuous view of water" },
    { t: "A big fish is in the weeds. It has a long tail.", d: "A big golden fish with a long flowing tail hides among green water weeds.",
      set: "Looking down into the clear, shallow park pond from the grassy bank, one continuous view of water with pebbles, lily pads and tall green water weeds across the whole width. " + FISH + " hides among the weeds, near the middle of the left half, its long tail showing" },
    { w: { child: NET_JAR }, x: { child: 0.66 }, t: "{child} dips the net in. Can {child} get the big fish?", d: "{child} kneels at the edge and dips the net into the water, concentrating hard.",
      g: "the grassy, muddy bank right at the water's edge, with the pond water just in front, on its left",
      set: "A sunny park with a small pond fringed with reeds and lily pads, trees behind. The pond fills the foreground on the left half of the picture, right down to the bottom edge, with the bank and grass on the right. Nothing lies on the bank: no net, jar or bucket" },
    { w: { child: NET_UP }, x: { child: 0.22 }, t: "No! The fish is too quick. Zip! Zoom!", d: "{child} holds up the empty net, surprised, as the big fish darts away in a swirl of bubbles.",
      g: "the grassy bank at the water's edge",
      set: "A sunny park with a small pond fringed with reeds and lily pads, trees behind. In the pond, at about 55% across, " + FISH.replace(/^A /, "the ") + " darts away in a swirl of bubbles and ripples. Nothing lies on the bank" },
    { w: { pet: "+leaning right forward with its head stretched down low, nose almost touching the water, staring hard" }, x: { pet: 0.85 }, t: "{pet} looks in the pond. {pet} sees the big fish.", d: "{pet} leans right over the edge, nose almost touching the water, staring at the big fish.",
      g: "the grassy bank at the very edge of the pond",
      set: "A sunny park with a small pond fringed with reeds and lily pads, trees behind. The clear pond water fills the foreground from about 35% to 62% across, right down to the bottom edge, and in it, at about 50% across, " + FISH.replace(/^A /, "the ") + " looks up out of the water" },
    { w: { pet: "+soaking wet, standing in shallow pond water up to its tummy with a big splash of water flying up around it" }, x: { pet: 0.33 }, p: { pet: "stand" }, t: "Then {pet} falls in the pond. {pet} is wet!", d: "{pet} tumbles into the shallow pond with a big splash; the fish swims off.",
      g: "the shallow pond water itself, with ripples and splashes, reaching the bottom edge",
      set: "A sunny park with a small pond fringed with reeds and lily pads, trees behind. The pond fills the whole foreground. Far off in the water at about 60% across, " + FISH.replace(/^A /, "the ") + " swims away" },
    { w: { child: NET_JAR, pet: "+soaking wet, the fur flattened and dripping with pond water, drops falling all around it" }, t: "{adult} gets {pet} back. No fish, but lots of fun!", d: "{adult} has pulled {pet} out of the pond; {pet} stands dripping wet while {child} laughs.",
      set: "A sunny park with a small pond fringed with reeds and lily pads, trees behind, seen from the grassy bank. Wet paw prints and a puddle of pond water on the path" }
  ]},
  { id: "s3-owl", stage: 3, title: "The night owl", blurb: "Hoot, hoot! Who is in the garden at night?", cast: ["child", "adult", "pet"], teach: ["tree"], pages: [
    { w: { child: PJS }, p: { child: "bed" }, x: { child: 0.3 }, t: "It is night. {child} is in bed. {child} hears a hoot.", d: "{child} sits up in bed at night, eyes wide, listening; moonlight through the curtains.",
      set: NIGHT + "A cosy child's bedroom with the lamp off, lit only by moonlight. A window with open curtains on the right side of the picture shows the dark night sky, a moon and stars. A rug, a bedside table and a shelf of teddies. There is NO bed in the room: leave a clear stretch of empty floor across the left half of the picture" },
    { w: { child: PJS }, p: { child: "stand" }, x: { child: 0.7 }, t: "Hoot, hoot! {child} gets up to look.", d: "{child} in pyjamas tiptoes to the window to look out at the night.",
      set: NIGHT + "The same cosy child's bedroom by moonlight. A big window with the curtains pulled open fills the right third of the picture, showing the dark night sky, a moon, stars and the black shapes of trees. An empty bed with the covers thrown back stands against the far wall in the middle. Bare wooden floor in front" },
    { w: { child: PJS, adult: TORCH }, t: "{adult} gets a torch. {child} and {adult} go to the garden.", d: "{adult} holds a torch; {child} and {adult} step quietly into the dark garden.",
      set: NIGHT + "A back garden just outside the back door: a stone path, flower beds and bushes in dark blues and greens, the house's lit kitchen window glowing warm yellow, a big moon and stars in the dark sky" },
    { w: { child: PJS, adult: TORCH }, p: { child: "point", adult: "hold" }, t: "The moon is big and the garden is dark.", d: "{child}, {adult} and {pet} stand in the dark garden; {adult} holds the torch; they all look up at a big full moon.",
      set: NIGHT + "A dark garden with a lawn, bushes and a big oak tree at the far right edge. A very big, bright, round full moon high in the sky a little LEFT of the middle of the picture (about 40% of the way across from the left edge), with stars around it. Moonlit grass in front" },
    { w: { child: PJS_TORCH }, p: { child: "point" }, x: { child: 0.22 }, t: "Hoot! {child} looks up at the oak tree.", d: "{child} points the torch up into the branches of the big oak tree.",
      set: NIGHT + "A big old oak tree with its trunk in the middle of the picture and its branches spreading over the top of the picture, against the dark starry sky. A soft, pale-yellow cone of torchlight rises steeply from a point low on the left (a fifth of the way across and halfway up the picture) up into the branches, fading out; the torch itself is NOT in the picture. Moonlit grass. Nothing on the grass: no boots, bags, toys or torch. No writing, letters or words anywhere in the picture" },
    { w: { child: PJS }, t: "An owl sits on the oak. It looks down at {child}.", d: "A round fluffy owl with big eyes sits on a branch, looking down kindly at {child}.",
      set: NIGHT + "A big oak tree on the right with a low branch reaching across. " + OWL + " sits on that branch, looking down. Dark starry sky and moonlit grass" },
    { w: { child: PJS }, p: { child: "stand", pet: "stand" }, t: "{pet} sees the owl and will not be quiet. Hush, {pet}!", d: "{pet} looks up at the owl, mouth open; {child} holds a finger to lips.",
      set: NIGHT + "A big oak tree on the left with a branch reaching across the top. " + OWL + " sits on that branch, looking down. Dark starry sky and moonlit grass" },
    { w: { child: PJS, adult: TORCH }, x: { adult: 0.46, child: 0.6, pet: 0.74 }, t: "The owl will not go. It sits and looks at them.", d: "The owl stays calmly on its branch; {child}, {adult} and {pet} gaze up at it.",
      set: NIGHT + "A big oak tree at the far right edge with a long branch reaching across the top of the picture. " + OWL + " sits calmly on that branch near the top right corner, looking down. The dark starry sky is one even colour all the way across. Moonlit grass and dark bushes" },
    { t: "Then the owl gets up and is off into the night.", d: "The owl flies across the moon, wings wide." },
    { w: { child: PJS }, p: { child: "bed" }, x: { child: 0.66 }, t: "{child} gets back in bed. Hoot, hoot! Good night!", d: "{child} snuggled back in bed, smiling sleepily; the owl is a small shape on the moon outside.",
      set: NIGHT + "The same cosy child's bedroom with a warm bedside lamp glowing. A window on the left side shows a big moon with the small dark shape of an owl flying across it. A rug and a bedside table. There is NO bed in the room: leave a clear stretch of empty floor across the right half of the picture" }
  ]},
  { id: "s3-farm", stage: 3, title: "Fun at the farm", blurb: "Cows, pigs, chicks, a cheeky goat and a big horse to sit on.", cast: ["child", "adult", "pet"], pages: [
    { t: "{child}, {adult} and {pet} go to a farm.", d: "{child}, {adult} and {pet} arrive at a farm gate with a red barn behind." },
    { t: "A cow is in the shed. Moo! Moo!", d: "A friendly black and white cow pokes its head out of a shed." },
    { t: "A pig is in the mud. {pet} sees the pig.", d: "A pink pig wallows in mud; {pet} stares at it from the fence." },
    { t: "{pet} runs at the pig. The pig runs off!", d: "{pet} dashes towards the pig, which trots away snorting." },
    { t: "A hen has six chicks.", d: "A brown hen with six fluffy yellow chicks around her." },
    { t: "Six chicks! {child} can feed them corn.", d: "{child} crouches and scatters corn; the chicks peck around {child}'s feet." },
    { t: "A goat sees the corn. The goat gets the corn! Bad goat!", d: "A cheeky goat has its head in {child}'s bag of corn." },
    { t: "The farmer has a big horse. {child} can sit on it!", d: "A smiling farmer leads a big gentle horse; {adult} lifts {child} up." },
    { t: "{child} sits high up on the horse. Look at me!", d: "{child} sits proudly on the horse, waving; {adult} and {pet} look up." },
    { t: "Then it is dark. Good night, farm! Good night, all!", d: "Sunset over the farm; the animals settle down as the family waves goodbye." }
  ]},
  { id: "s3-dig", stage: 3, title: "The big dig", blurb: "{child} and {pet} dig in the garden and find a coin from long ago.", cast: ["child", "adult", "pet"], pages: [
    { t: "{child} and {pet} dig in the garden.", d: "{child} with a small spade and a red bucket, {pet} beside, in a garden vegetable patch." },
    { t: "Dig, dig, dig! Soil is on {child}'s feet.", d: "{child} digs hard, soil flying, feet covered in earth." },
    { t: "{pet} digs too. {pet} digs a big pit.", d: "{pet} digs a deep hole with soil spraying out behind." },
    { t: "Look! A coin is in the soil. Is it a king's coin?", d: "{child} holds up a muddy old coin, eyes wide." },
    { t: "{child} digs on. Look, a bit of a pot!", d: "{child} uncovers a piece of an old patterned clay pot." },
    { t: "Then {pet} digs up a big fork.", d: "{pet} proudly pulls an old rusty garden fork out of the ground." },
    { t: "{adult} looks at the coin and the pot.", d: "{adult} examines the coin with a magnifying glass at the garden table, the pot piece beside it." },
    { t: "This coin has a king on it. Wow!", d: "Close-up of the coin showing a king's head; {adult} looks amazed." },
    { t: "{child} puts the coin in a box.", d: "{child} carefully places the coin in a little wooden box lined with cloth." },
    { t: "The coin and the pot go to the town. Now all can see them!", d: "In a small town museum, the coin and pot sit in a glass case; {child} and {pet} look proud." }
  ]},
  { id: "s3-moon", stage: 3, title: "Zoom to the moon", blurb: "A box becomes a rocket, and the moon has a shy little bug.", cast: ["child", "adult", "pet"], pages: [
    { t: "{child} and {pet} get in a box. It is a rocket!", d: "{child} and {pet} sit in a big cardboard box painted like a rocket, in the garden." },
    { t: "Get set. Zoom! Up, up, up!", d: "Imagination: the cardboard rocket blasts off into the sky with a trail of stars." },
    { t: "The rocket zooms up high. Look at the moon!", d: "The rocket flies through space towards a big smiling grey moon." },
    { t: "The rocket gets to the moon. Thud!", d: "The cardboard rocket lands on the moon in a puff of moon dust." },
    { t: "{child} and {pet} hop on the moon. Hop, hop, hop!", d: "{child} and {pet} bounce high in low gravity, laughing." },
    { t: "The moon has big pits. {pet} digs in a pit.", d: "{pet} digs in a moon crater, dust flying." },
    { t: "Look! A moon bug! It is red with six legs.", d: "A cute red six-legged moon bug peeps out of a crater." },
    { t: "The moon bug is shy. It hops in a pit.", d: "The moon bug hops back into its crater, peeking out shyly." },
    { t: "Then {child} hears {adult}. Food is on! Back to the rocket!", d: "A faint voice from Earth; {child} and {pet} hurry back to the rocket." },
    { t: "Zoom! The rocket is back in the garden. Yum, food!", d: "Back in the garden in the cardboard box; {adult} holds out a plate of food, smiling." }
  ]},
  { id: "s3-sheep", stage: 3, title: "Sheep on the road", blurb: "The car has to wait. There are sheep on the road!", cast: ["child", "adult", "pet"], pages: [
    { t: "{child} and {adult} go up the hill in the car. {pet} is in the car too.", d: "A small car winds up a green hill; {child}, {adult} and {pet} inside." },
    { t: "The car has to wait. Sheep are on the road!", d: "The car stops; the road ahead is full of woolly sheep." },
    { t: "Ten sheep! Then a lot of sheep!", d: "More and more sheep pour onto the road from a gap in the wall." },
    { t: "Beep, beep! The sheep will not go.", d: "{adult} beeps the horn; the sheep just stare at the car." },
    { t: "{pet} sees the sheep. {pet} gets out of the car.", d: "{pet} hops out of the car window, ears up." },
    { t: "{pet} runs to the sheep. Off the road, sheep!", d: "{pet} runs round the sheep, herding them towards the hill." },
    { t: "The sheep run up the hill. Good job, {pet}!", d: "The sheep scamper up the hill; {child} cheers from the car." },
    { t: "But six sheep run back! Back on the road!", d: "Six cheeky sheep trot back onto the road, looking pleased with themselves." },
    { t: "A farmer is on the hill. Go up, sheep!", d: "A farmer in a flat cap appears on the hill and waves a crook." },
    { t: "The six sheep go up the hill. Then the car can go too.", d: "The last six sheep follow the farmer; the car drives on, everyone waving." }
  ]},
  { id: "s3-chips", stage: 3, title: "Fish and chips", blurb: "Fish and chips on the wall, and a gull that wants a chip.", cast: ["child", "adult", "pet"], pages: [
    { t: "{child}, {adult} and {pet} go to the chip shop.", d: "A bright seaside chip shop; {child}, {adult} and {pet} walk in." },
    { t: "The chip shop is hot. Chips hiss in the fat.", d: "Behind the counter, chips sizzle in a big fryer with steam rising." },
    { t: "{child} gets fish and chips. {adult} gets a hot dog.", d: "{child} holds a paper parcel of fish and chips; {adult} holds a hot dog." },
    { t: "{child} sits on the wall with the chips.", d: "{child} sits on a low sea wall by the beach, chips open on lap, {pet} beside." },
    { t: "Look! A gull is on the wall. It looks at the chips.", d: "A big seagull lands on the wall, eyeing the chips." },
    { t: "The gull hops near {child}. Go off, gull!", d: "The gull hops closer; {child} shoos it with a hand." },
    { t: "Then six gulls! Gulls on the wall, gulls on the roof!", d: "Seagulls everywhere: on the wall, on the chip shop roof, on a lamp post." },
    { t: "Zoom! A gull gets a chip!", d: "A gull swoops and snatches a chip right from the paper." },
    { t: "{pet} barks. Woof! The gulls are off!", d: "{pet} barks bravely; the gulls fly off in a flurry of feathers." },
    { t: "{child} and {pet} sit on the wall. The chips are good, but hot!", d: "{child} and {pet} share the chips in peace, sea and sunset behind." }
  ]},
  { id: "s3-fair", stage: 3, title: "Fun at the fair", blurb: "Lights, a red horse, a big red bear and a car that zooms down.", cast: ["child", "adult"], pages: [
    { t: "{child} and {adult} go to the fair.", d: "{child} and {adult} arrive at a funfair at dusk, lights twinkling." },
    { t: "The fair has lots of lights. Look at them!", d: "A wide view of the fair: rides, stalls and strings of coloured lights." },
    { t: "{child} sits on a red horse. Up and down, up and down!", d: "{child} rides a red horse on a merry-go-round, grinning." },
    { t: "{child} hooks a duck. A win!", d: "At a hook-a-duck stall, {child} lifts a yellow duck on a hook." },
    { t: "{child} gets a big red bear.", d: "{child} hugs a big red teddy bear prize." },
    { t: "Then {child} and {adult} get in a car on a rail.", d: "{child}, {adult} and the bear sit in a little roller-coaster car." },
    { t: "The car is up high. Then down, down! Zoom!", d: "The roller-coaster car zooms down a dip, hair flying." },
    { t: "{adult} yells! {child} yells too.", d: "{adult} and {child} scream and laugh with arms in the air." },
    { t: "{adult} gets a hot dog. {child} gets a fizzy pop.", d: "At a food stall, {adult} with a hot dog and {child} with a fizzy drink." },
    { t: "It is dark. {child} and the red bear go to bed.", d: "{child} asleep in bed hugging the red bear, fair lights far away through the window." }
  ]},
  // Most of this book happens IN the boat, which a standing cut-out can't show. So the boat is drawn once on its own (props.boat),
  // and the family is drawn together in it (groups: dry, then in the rain), in a few poses so the pages vary (grp.pose).
  // Where the boat goes on each page is worked out by the cartoon service from the painted scene (spots); x/y/h are a fallback.
  // Sets keep the look of scene 1's lake (like) from a different spot (away). Each set is checked for the things in "must",
  // which have to sit on the picture side, clear of the words.
  { id: "s3-boat", stage: 3, title: "The red boat", blurb: "A red boat, a duck with six chicks, and rain on the lake.", cast: ["child", "adult", "pet"],
    props: { boat: "the family's little wooden rowing boat: painted bright red outside with a white rim along the top edge, honey-coloured wooden seats inside, and two wooden oars" },
    groups: {
      dry: { prop: "boat", who: ["adult", "child", "pet"],
        how: "all three sit together in the red rowing boat, seen side-on with its front pointing right: the grown-up sits on the middle seat facing left, pulling on both oars; the child kneels at the front, leaning over the side and looking down into the water; the pet sits at the back with its head up. Only the boat and the three of them, the bottom of the boat flat as if floating on water",
        poses: {
          ready: "all three sit together in the red rowing boat, seen side-on with its front pointing right: the grown-up sits on the middle seat holding both oars, smiling; the child sits at the front, smiling and waving; the pet sits at the back, tail up, happy. Only the boat and the three of them, the bottom of the boat flat as if floating on water",
          point: "all three sit together in the red rowing boat, seen side-on with its front pointing right: the child kneels at the front, pointing excitedly out to the right; the grown-up on the middle seat holds the oars and looks where the child points, delighted; the pet at the back stares the same way, ears up. Only the boat and the three of them, the bottom of the boat flat as if floating on water" } },
      rain: { prop: "boat", who: ["adult", "child", "pet"], wear: { child: "a yellow raincoat over the usual clothes", adult: "a navy blue raincoat over the usual clothes", pet: "+soaking wet, fur flattened and dripping, looking grumpy" },
        how: "all three sit together in the red rowing boat in the rain, seen side-on with its front pointing right: the grown-up sits on the middle seat in a navy blue raincoat, rowing; the child sits at the front in a yellow raincoat, smiling; the pet sits at the back, soaking wet and grumpy. Only the boat and the three of them, the bottom of the boat flat as if floating on water",
        poses: {
          wobble: "all three in the red rowing boat, seen side-on with its front pointing right, the boat tipping a little to one side as it bumps something: the grown-up in a navy blue raincoat and the child in a yellow raincoat grab the sides with wide, surprised eyes; the soaking wet pet braces its paws. Only the boat and the three of them, the bottom of the boat flat as if floating on water",
          look: "all three in the red rowing boat, seen side-on with its front pointing right: the child in a yellow raincoat leans over the side of the boat to check it, then smiles; the grown-up in a navy blue raincoat and the soaking wet pet lean to look too, both smiling. Only the boat and the three of them, the bottom of the boat flat as if floating on water",
          laugh: "all three in the red rowing boat, seen side-on with its front pointing right: the grown-up in a navy blue raincoat and the child in a yellow raincoat, both dripping wet, laugh together with arms up; the soaking wet pet shakes itself and looks happy. Only the boat and the three of them, the bottom of the boat flat as if floating on water" } }
    },
    pages: [
    { t: "{child} and {adult} get in a boat. {pet} gets in too.", d: "Everyone sits in the red rowing boat beside a wooden jetty, ready to row off.",
      grp: { id: "dry", pose: "ready", x: 0.36, y: 0.9, h: 0.5 }, g: "open, calm lake water with gentle ripples and no boat on it",
      set: "A calm lake on a sunny morning with gentle green hills and trees around it. A small wooden jetty runs out from the grassy bank on the far left into the water. No boat anywhere",
      must: ["a small wooden jetty at the water's edge", "open lake water in the bottom left, with no boat on it", "no boat anywhere"] },
    { t: "{adult} pulls hard on the oars. {child} looks for fish.", d: "Everyone sits in the red boat: the grown-up rows and the child leans over the side looking into the water.",
      grp: { id: "dry", x: 0.66, y: 0.92, h: 0.56 }, g: "open, calm lake water with ripples, and no boat on it", like: 1, away: true,
      set: "Out on the same calm lake, seen from water level: open water fills the whole foreground, green hills and trees on the far shore, no jetty or pier anywhere. No boat anywhere",
      must: ["open lake water across the whole foreground", "no boat anywhere", "no jetty or pier anywhere"] },
    { t: "The boat bobs up and down on the lake.", d: "The red boat with everyone in it bobs on gentle ripples in the middle of the lake, hills all around.",
      grp: { id: "dry", pose: "ready", x: 0.32, y: 0.8, h: 0.36 }, g: "open lake water with gentle ripples, and no boat on it", like: 1, away: true,
      set: "Out in the very middle of the same calm lake, far from every shore, open water with gentle ripples all the way to the bottom edge and green hills all around it under a big blue sky with soft clouds. No boat anywhere",
      must: ["a wide lake with gentle ripples", "green hills all around", "no boat anywhere", "no jetty or pier anywhere"] },
    { t: "Look! A duck and six chicks.", d: "Everyone in the red boat watches a mother duck and six ducklings paddle past in a line; the child points at them.",
      grp: { id: "dry", pose: "point", x: 0.6, y: 0.92, h: 0.46 }, g: "open lake water with ripples, and no boat on it", like: 1, away: true,
      set: "The same calm lake. On the right half of the picture, in the middle distance, ONE brown mother duck swims at the front, followed by exactly six small fluffy yellow ducklings in a single line behind her, all large enough to see clearly: seven birds in total and no other birds anywhere. The lower foreground is open water. No boat anywhere. No jetty or pier anywhere",
      must: ["only ONE mother duck", "exactly six ducklings in ONE single line behind her, in the right half, clearly visible", "no other birds", "no boat anywhere", "no jetty or pier anywhere"] },
    { t: "A fish pops up. Then it is gone!", d: "Everyone in the red boat sees a silver fish leap out of the water close by; the child points and the pet stares at it.",
      grp: { id: "dry", pose: "point", x: 0.22, y: 0.92, h: 0.46 }, g: "open lake water with ripples, and no boat on it", like: 1, away: true,
      set: "The same calm lake, one continuous view of water from edge to edge with the far shore and hills running straight across the whole picture. At about 45% across, in the middle of the water, a big shiny silver fish leaps right out of the water with a splash and rings of ripples, large and clear. No boat anywhere. No jetty or pier anywhere",
      must: ["a big silver fish leaping out of the water, near the middle, clearly visible", "one continuous view: the shore line and hills line up across the middle with no seam", "no boat anywhere", "no jetty or pier anywhere"] },
    { t: "Then it rains. Get a coat, {child}!", d: "Rain starts falling on the lake; everyone is in the red boat, and the child and the grown-up now have their raincoats on.",
      grp: { id: "rain", x: 0.66, y: 0.92, h: 0.56 }, g: "open lake water dotted with raindrops, and no boat on it", like: 1, away: true,
      set: "The same lake as grey clouds roll in and rain starts to fall: raindrops make little rings all over the water, the hills look misty. No boat anywhere, nothing on the shore. No jetty or pier anywhere",
      must: ["rain falling, with raindrop rings on the water", "grey clouds", "no boat anywhere", "no jetty or pier anywhere"] },
    { t: "{pet} has no coat. {pet} is wet, wet, wet!", d: "In the red boat in the rain, the pet sits soaking wet and grumpy while the others smile in their raincoats.",
      grp: { id: "rain", x: 0.33, y: 0.92, h: 0.6 }, g: "open lake water splashed by heavy rain, and no boat on it", like: 1, away: true,
      set: "The same lake in heavy rain: lines of rain falling, splashes and rings all over the water, grey sky, the hills misty. No boat anywhere. No jetty or pier anywhere",
      must: ["heavy rain falling", "no boat anywhere", "no jetty or pier anywhere"] },
    { t: "{adult} turns the boat back. The boat hits a rock. Thud!", d: "In the rain, out on the water, the red boat with everyone in it bumps into a big grey rock sticking out of the lake; everyone wobbles.",
      grp: { id: "rain", pose: "wobble", x: 0.82, y: 0.93, h: 0.5 }, g: "open lake water in the rain, reaching the bottom edge, with no boat on it", like: 1, away: true,
      set: "The same lake in the rain, out on open water. A big round grey rock sticks up out of the water at about 52% across, in the lower middle of the picture, with water all around it and a splash against it. Open water fills the whole bottom of the picture on both sides of the rock, right to the bottom edge: no grass, bank or sand in the foreground. No boat anywhere. No jetty or pier anywhere",
      must: ["a big grey rock sticking out of the water in the lower middle", "open water all around the rock and across the whole bottom of the picture", "rain falling", "no boat anywhere", "no jetty or pier anywhere"] },
    { t: "Is the boat all right? Yes, it is!", d: "In the light rain, everyone is still in the red boat; the child leans over to check its side and everyone smiles.",
      grp: { id: "rain", pose: "look", x: 0.32, y: 0.92, h: 0.58 }, g: "open lake water in light rain, and no boat on it", like: 1, away: true,
      set: "The same lake near the grassy shore in light rain, the big grey rock a little way behind on the right. No jetty or pier anywhere. No boat anywhere",
      must: ["light rain", "no boat anywhere", "no jetty or pier anywhere"] },
    { t: "Back at the dock. Wet, but good fun!", d: "The red boat with everyone in it is back right beside the same wooden jetty as on the first page; they are dripping and laughing as the rain stops and the sun comes out.",
      grp: { id: "rain", pose: "laugh", x: 0.62, y: 0.92, h: 0.5 }, g: "open, calm lake water right beside the jetty, with no boat on it", like: 1, away: true,
      set: "The same lake as the rain stops and the sun comes out, a rainbow over the hills. The same small wooden jetty as on the first page runs out from the grassy bank on the far right into the water, with open water just to its left where a boat can tie up. No boat anywhere",
      must: ["the small wooden jetty on the right half, running into the water", "open water right beside the jetty", "a rainbow and the sun coming out", "no boat anywhere"] }
  ]},
  { id: "s4-tent", stage: 4, title: "The tent in the garden", blurb: "A tent, a torch and a night in the garden. But what is that sound?", cast: ["child", "adult", "pet"], pages: [
    { t: "{child} and {adult} got the tent out of the shed. \"Can we camp in the garden?\" said {child}.", d: "{child} and {adult} pull a rolled-up green tent out of a garden shed on a sunny afternoon; {pet} watches." },
    { t: "{adult} held the poles and {child} hammered the pegs in. Bang, bang, bang! The tent went up.", d: "{child} hammers a tent peg with a little mallet while {adult} holds up the tent poles; the tent is half up." },
    { t: "{child} got a sleeping bag, a torch and a big pillow. {pet} got in the tent too.", d: "Inside the little tent: a sleeping bag, a torch and a big pillow; {pet} has already curled up on the pillow." },
    { t: "When it got dark, {adult} lit a lamp. They had hot milk and a snack in the tent.", d: "Dusk in the garden; {adult} and {child} sit in the open tent with a glowing lantern, mugs of hot milk and a plate of biscuits." },
    { t: "Then {child} said, \"I can hear a sound. What is it?\" Crack! Crunch!", d: "Night; {child} sits up in the sleeping bag, eyes wide, holding a torch, listening; shadows of plants on the tent wall." },
    { t: "{adult} got the torch and they went to look. The grass was wet and black.", d: "{child} and {adult} creep across the dark lawn, the torch beam lighting up wet grass." },
    { t: "It was not a monster. It was a hedgehog, munching on a snack in the grass!", d: "The torch beam shows a small hedgehog nibbling in the grass; {child} smiles in surprise." },
    { t: "The hedgehog did not run off. It looked up at {child} and sniffed.", d: "Close-up: the hedgehog looks up at {child}, nose twitching; {child} kneels and keeps very still." },
    { t: "\"Shh, {pet},\" said {child}. \"Do not scare it. It is just a little hedgehog.\"", d: "{child} gently holds {pet} back; the hedgehog trundles off into a flower bed." },
    { t: "Back in the tent, {child} fell asleep with {pet}. What a fun night in the garden!", d: "The tent glowing softly at night; inside, {child} and {pet} asleep together; the moon and stars above the garden." }
  ]},
  { id: "s4-snow", stage: 4, title: "Snow day", blurb: "It snowed in the night! Time for a sledge, a snowman and a snowball or two.", cast: ["child", "adult", "pet"], pages: [
    { w: { child: "a red woolly hat, a thick blue winter coat, mittens and black snow boots" }, t: "{child} looked out of the window. \"Snow!\" said {child}. \"Can we go out and play?\"", d: "{child} in pyjamas presses their nose to a frosty window; outside, the garden is deep in fresh snow." },
    { w: { child: "a red woolly hat, a thick blue winter coat, mittens and black snow boots" }, t: "{child} got a hat, a scarf and a big coat. {adult} got the sledge from the shed.", d: "{child} now in a red woolly hat, scarf and coat; {adult} carries a wooden sledge out of the shed." },
    { w: { child: "a red woolly hat, a thick blue winter coat, mittens and black snow boots" }, t: "They went up the hill in the park. The snow was thick and soft.", d: "{child} and {adult} trudge up a snowy hill pulling the sledge; {pet} bounds ahead in the snow." },
    { w: { child: "a red woolly hat, a thick blue winter coat, mittens and black snow boots" }, t: "{child} sat on the sledge and {adult} gave it a push. Zoom! Down the hill it went.", d: "{child} whizzes down the snowy hill on the sledge, arms up and laughing; {adult} waves from the top." },
    { w: { child: "a red woolly hat, a thick blue winter coat, mittens and black snow boots" }, t: "{pet} ran after the sledge and jumped in the snow. Then {pet} was a snow dog!", d: "{pet} leaps into a snowdrift and comes out covered in white snow from nose to tail." },
    { w: { child: "a red woolly hat, a thick blue winter coat, mittens and black snow boots" }, t: "Next, they rolled a big snowball and then a little one. It was a snowman!", d: "{child} and {adult} roll two big snowballs; a snowman is taking shape." },
    { w: { child: "a red woolly hat, a thick blue winter coat, mittens and black snow boots" }, t: "{child} gave the snowman a carrot nose and a hat. \"He needs a scarf,\" said {child}.", d: "{child} pushes a carrot nose into the snowman's face; it wears an old hat and two pebble eyes." },
    { w: { child: "a red woolly hat, a thick blue winter coat, mittens and black snow boots" }, t: "Then {adult} got hit with a snowball. Splat! \"Who did that?\" said {adult}.", d: "A snowball bursts on {adult}'s shoulder; {adult} spins round, pretending to be cross; {child} hides behind the snowman, giggling." },
    { w: { child: "a red woolly hat, a thick blue winter coat, mittens and black snow boots" }, t: "{child} ran and {adult} ran too. Snowballs went up and down and all over the park!", d: "A happy snowball fight in the park, snowballs flying; {pet} chases them." },
    { t: "Back at home, they had hot chocolate. Their hands and feet were cold. But it was the best day!", d: "In a cosy kitchen, {child} and {adult} wrapped in blankets sip hot chocolate; wet mittens dry on the radiator; {pet} snoozes." }
  ]},
  { id: "s4-shells", stage: 4, title: "Sand and shells", blurb: "Sandcastles, rock pools and a crab that likes to nip.", cast: ["child", "adult", "pet"], pages: [
    { t: "{child}, {adult} and {pet} went to the coast. The sun was hot and the sand was soft.", d: "A sunny sandy beach with gentle waves; {child}, {adult} and {pet} arrive carrying a bucket, spade and towels." },
    { t: "{child} dug in the sand with a spade. \"I will make a sandcastle,\" said {child}.", d: "{child} kneels and digs in the sand with a spade, a red bucket beside them." },
    { t: "{child} filled the bucket and tipped it up. One, two, three, a big sandcastle!", d: "{child} lifts the bucket off a perfect sandcastle; two more stand next to it." },
    { t: "{adult} said, \"Let us look for shells.\" They went along the sand to the rocks.", d: "{child} and {adult} walk along the shoreline towards some rocks, looking down for shells." },
    { t: "{child} got a pink shell and a long thin shell. Then {child} got a shell with a hole in it.", d: "{child} holds out three shells in a cupped hand: a pink one, a long thin one and one with a hole." },
    { t: "In a rock pool, {child} spotted a crab. It was a little red crab with big claws.", d: "Looking into a clear rock pool: a small red crab with raised claws, seaweed around it; {child} points." },
    { t: "{pet} put a nose in the pool. Snip! The crab nipped {pet} on the nose!", d: "The crab pinches {pet}'s nose; {pet} jumps back with a startled face." },
    { t: "{pet} ran off and jumped into the sea. Splash! {child} and {adult} had to grin.", d: "{pet} splashes into the shallow waves; {child} and {adult} laugh on the sand." },
    { t: "When they got back, the sea had come up. The sandcastles were gone!", d: "The tide has washed over the place where the sandcastles were; only a flat bump and the red bucket remain; {child} looks surprised." },
    { t: "\"It did not want the sandcastles,\" said {adult}. \"It just wanted to splash them!\" They all went home with the shells.", d: "Evening at the beach; {child}, {adult} and {pet} walk home, {child} holding the shells, a pink sunset over the sea." }
  ]},
  { id: "s4-bus", stage: 4, title: "The bus trip", blurb: "A ride on the top of the bus, all the way to the end of the line.", cast: ["child", "adult"], pages: [
    { t: "{child} and {adult} went to the bus stop. \"Can we sit on the top?\" said {child}.", d: "A bus stop on a town street; {child} and {adult} wait as a red double-decker bus comes round the corner." },
    { t: "The bus stopped and {adult} held out the tickets. Then they ran up the steps to the top.", d: "{adult} shows tickets to a smiling bus driver; {child} is already heading for the stairs." },
    { t: "They sat at the front. {child} felt like the driver of the bus!", d: "{child} sits at the big front window on the top deck of the bus, hands out like steering a wheel; {adult} beside them." },
    { t: "The bus went past the shops and the park. {child} spotted a dog in a red coat.", d: "View from the top deck: shops, a park and a small dog in a red coat walking on the pavement." },
    { t: "Then the bus went up a hill. It went slow, slow, slow. It was a steep hill!", d: "The bus climbs a steep hill; inside, {child} leans forward as if to help it." },
    { t: "At the top of the hill, {child} could see the whole town. \"There is our flat!\" said {child}.", d: "From the top deck: a wide view of a little town; {child} points at a block of flats in the distance." },
    { t: "The bus stopped at the end of the line. It was a big park with a pond.", d: "The bus at its last stop beside a large park with a pond and ducks; {child} and {adult} step off." },
    { t: "{child} and {adult} had a picnic on the grass. They had rolls, crisps and a drink.", d: "{child} and {adult} sit on a picnic blanket on the grass with sandwiches, crisps and drinks, ducks nearby." },
    { t: "Then it was time to get the bus back. {child} ran to get the front seat.", d: "{child} runs up the stairs of the bus to grab the front seat on the top deck again." },
    { t: "On the trip back, {child} fell asleep. \"What a long trip,\" said {adult} with a grin.", d: "Late afternoon light on the top deck; {child} asleep against {adult}'s arm; {adult} smiles." }
  ]},
  { id: "s4-tarts", stage: 4, title: "The jam tarts", blurb: "Twelve jam tarts on the table. But one has gone missing!", cast: ["child", "adult", "pet"], pages: [
    { t: "{child} and {adult} got the flour, the butter and the jam. \"Let us make jam tarts,\" said {adult}.", d: "A kitchen counter with flour, butter, a jar of strawberry jam and a mixing bowl; {child} and {adult} tie on aprons." },
    { w: { child: "a yellow T-shirt and jeans with a red striped apron, a little flour on the nose" }, t: "{child} mixed and mixed. Then {child} rolled it flat with a rolling pin.", d: "{child} rolls out pastry with a rolling pin, flour everywhere; {pet} watches from the floor." },
    { w: { child: "a yellow T-shirt and jeans with a red striped apron, a little flour on the nose" }, t: "{adult} cut out the circles. {child} put a blob of jam in each one.", d: "{child} spoons jam into pastry cases in a tart tin; {adult} cuts circles with a cutter." },
    { w: { child: "a yellow T-shirt and jeans with a red striped apron, a little flour on the nose" }, t: "The tarts went in the oven. After a little wait, the kitchen smelt so good!", d: "{child} peers through the oven door at the tarts baking; a warm glow from the oven." },
    { w: { child: "a yellow T-shirt and jeans with a red striped apron, a little flour on the nose" }, t: "{adult} put twelve hot jam tarts on the table. \"Let them cool,\" said {adult}.", d: "Twelve golden jam tarts cool on a rack on the kitchen table." },
    { w: { child: "a yellow T-shirt and jeans with a red striped apron, a little flour on the nose" }, t: "{child} and {adult} went to wash up. When they got back, {child} counted the tarts.", d: "{child} points at the tarts one by one, counting; {adult} dries a bowl." },
    { w: { child: "a yellow T-shirt and jeans with a red striped apron, a little flour on the nose" }, t: "\"One, two, three... eleven! One tart has gone!\" said {child}. \"Who has it?\"", d: "{child} looks shocked at the cooling rack: there is an empty gap where one tart was." },
    { w: { child: "a yellow T-shirt and jeans with a red striped apron, a little flour on the nose" }, t: "{adult} did not have it. {child} did not have it. Then they looked at {pet}.", d: "{child} and {adult} turn slowly to look at {pet}, who sits very still, trying to look innocent." },
    { w: { child: "a yellow T-shirt and jeans with a red striped apron, a little flour on the nose" }, t: "{pet} had red jam on the chin! \"You had the tart!\" said {child}.", d: "Close-up of {pet} with a blob of red jam on the chin and a guilty look." },
    { t: "{adult} said, \"Never mind. There are eleven left!\" And they had a jam tart each.", d: "{child} and {adult} sit at the table eating jam tarts and laughing; {pet} licks its lips under the table." }
  ]},
  { id: "s4-frog", stage: 4, title: "Frog in the pond", blurb: "A little green frog sits on a lily pad. Can it jump to the bank?", cast: ["child", "adult", "pet"], pages: [
    { t: "{child} and {adult} went to the pond in the park. {pet} ran on in front.", d: "A green park with a reedy pond; {pet} runs ahead of {child} and {adult} along the path." },
    { t: "In the pond, {child} spotted a little green frog. It sat on a big flat lily pad.", d: "A small green frog sits on a large lily pad in the pond; {child} crouches on the bank, pointing." },
    { t: "\"Look at the frog!\" said {child}. \"It has big eyes and long legs.\"", d: "Close-up of the frog: big golden eyes, long folded legs, shiny green skin." },
    { t: "The frog went, \"Croak!\" Then it jumped to the next lily pad. Plop!", d: "The frog leaps from one lily pad to another with a little splash." },
    { t: "{pet} wanted to get the frog. {pet} went splash into the pond!", d: "{pet} jumps into the edge of the pond after the frog, sending up a big splash." },
    { t: "The frog was quick. It jumped onto a log and hid in the reeds.", d: "The frog hops onto a mossy log and slips into tall reeds; {pet} stands in the shallow water, confused." },
    { t: "{adult} got {pet} back on the bank. \"You are so wet!\" said {adult}.", d: "{adult} lifts dripping {pet} out onto the grass; {child} laughs." },
    { t: "{pet} shook and shook. Then {child} and {adult} got wet too!", d: "{pet} shakes off water in a spray of droplets; {child} and {adult} shield their faces." },
    { t: "{child} sat still on the bank and did not speak. Then the frog hopped out of the reeds.", d: "{child} sits very still on the bank; the frog peeks out of the reeds and hops onto a stone near them." },
    { t: "\"Hello, frog,\" said {child} softly. The frog went, \"Croak!\" It was a frog hello!", d: "The frog sits on a stone near {child}, both looking at each other; {pet} lies drying in the sun." }
  ]},
  { id: "s4-storm", stage: 4, title: "The storm", blurb: "The wind howls and the lights go out. Time for a torch and a story.", cast: ["child", "adult", "pet"], pages: [
    { t: "It was a dark and windy night. The wind went whoosh, whoosh down the chimney.", d: "Outside a cosy house at night, trees bending in a strong wind, dark clouds rushing past the moon." },
    { t: "Rain hit the windows. Drip, drip, drip! {pet} hid under the bed.", d: "Rain lashes a bedroom window; {pet} peeks out from under the bed." },
    { t: "Then there was a big flash of lightning. Crash! Bang! It was thunder.", d: "A bright flash of lightning lights up the room; {child} jumps in surprise." },
    { t: "And then the lights went out! It was pitch black. \"{adult}!\" said {child}.", d: "The room goes dark; only {child}'s wide eyes and a faint window light are seen." },
    { t: "{adult} came in with a torch. \"Do not be frightened,\" said {adult}. \"It is just a storm.\"", d: "{adult} comes in with a torch, its beam lighting a friendly path across the room to {child}." },
    { t: "{adult} lit some candles. The room was soft and yellow and not so scary.", d: "Candles in jars glow on a shelf; the room is warm and golden." },
    { t: "{child} got a big blanket. They made a den on the bed. {pet} crept in too.", d: "{child} and {adult} under a blanket den on the bed, lit by the torch; {pet} crawls in to join them." },
    { t: "{adult} told a story by torchlight. It was a story of a brave little boat in a storm.", d: "{adult} holds the torch under their chin to tell a story; {child} listens, hugging {pet}." },
    { t: "Soon the thunder went quiet. The rain went drip, drip, then stopped.", d: "The window shows the storm passing, the moon peeking out from the clouds." },
    { t: "Then the lights came back on! But {child} and {pet} were fast asleep in the den.", d: "The bedroom light is on again; {child} and {pet} are asleep in the blanket den; {adult} smiles and switches the light off." }
  ]},
  { id: "s4-den", stage: 4, title: "The den in the wood", blurb: "Sticks, ferns and a blanket make the best den in the wood.", cast: ["child", "adult", "pet"], pages: [
    { t: "{child}, {adult} and {pet} went for a walk in the wood. The trees were tall and green.", d: "A sunny woodland path with tall trees and ferns; {child}, {adult} and {pet} walking along." },
    { t: "\"Let us make a den,\" said {child}. \"We can use sticks and ferns.\"", d: "{child} points at a big fallen tree with lots of sticks around it; {adult} nods." },
    { t: "{child} and {adult} got long sticks. They rested them on a big log.", d: "{child} and {adult} lean long sticks against a fallen log to make a den frame." },
    { t: "{pet} wanted to help. {pet} got a stick too, but it was a very little one!", d: "{pet} proudly carries a tiny twig in its mouth." },
    { t: "Then they put ferns on the sticks. The den was green and snug.", d: "{child} drapes big green ferns over the sticks; the den looks like a little green tent." },
    { t: "{child} crept in. It was dark in the den. It smelt of soil and moss.", d: "{child} peeks out from inside the snug fern den, smiling." },
    { t: "{adult} had a flask of hot chocolate and some biscuits. They had a snack in the den.", d: "{adult} and {child} squeeze inside the den with a flask and a tin of biscuits; {pet} sniffs the biscuits." },
    { t: "Then {child} spotted a robin on a branch. It had a red chest and a little black eye.", d: "A robin on a branch near the den entrance; {child} points at it from inside." },
    { t: "The robin hopped down and pecked at a crumb. {child} kept still and did not speak.", d: "The robin pecks at a biscuit crumb on the ground just outside the den; {child} holds very still." },
    { t: "\"We will come back to the den next week,\" said {child}. \"And the robin can come too!\"", d: "{child}, {adult} and {pet} walk away along the path, looking back at the fern den; the robin sits on top of it." }
  ]},
  { id: "s4-vet", stage: 4, title: "A trip to the vet", blurb: "{pet} has a sore paw. Will the vet help?", cast: ["child", "adult", "pet"], pages: [
    { t: "{pet} was not well. {pet} did not want to run or jump. {pet} held up a sore paw.", d: "{pet} lies on a cushion looking sorry for itself, holding up one paw; {child} strokes {pet}." },
    { t: "\"We must go to the vet,\" said {adult}. {child} put {pet} in the car.", d: "{child} gently lifts {pet} into a pet carrier in the back of a car; {adult} holds the car door." },
    { t: "At the vet, there was a big dog. There was a cat in a box. There was a rabbit with long ears.", d: "A vet's waiting room with a big dog, a cat in a carrier and a rabbit with long ears; {child} sits with {pet}." },
    { t: "Then the vet said, \"{pet}, come in!\" The vet had a kind grin and a green top.", d: "A friendly vet in green scrubs calls from a doorway; {child} and {adult} stand up with {pet}." },
    { t: "The vet felt {pet}'s paw. \"It is a thorn,\" said the vet. \"It is stuck in the pad.\"", d: "The vet gently holds {pet}'s paw on the examination table, looking at a tiny thorn; {child} watches." },
    { t: "{child} held {pet} and said, \"It will be fine. Be brave!\" The vet got the thorn out.", d: "{child} hugs {pet}'s head while the vet pulls out the thorn with tweezers." },
    { t: "\"Well done,\" said the vet, and {pet} got a treat. {pet} was so glad!", d: "The vet gives {pet} a treat; {pet} wags happily; {child} beams." },
    { t: "{pet} got a little bandage on the paw. It was a bright red one.", d: "{pet} sits on the table proudly showing a little red bandage on one paw." },
    { t: "Back at home, {pet} had a rest in a basket. {child} sat next to {pet} all the time.", d: "At home, {pet} rests in a cosy basket; {child} sits beside it reading a book." },
    { t: "The next morning, {pet} ran into the garden. {pet} jumped up and down. {pet} was well again!", d: "Morning in the garden; {pet} leaps happily on the grass, bandage gone; {child} and {adult} cheer at the back door." }
  ]},
  { id: "s4-swim", stage: 4, title: "In the swimming pool", blurb: "Armbands on, a big splash, and the first swim with no help.", cast: ["child", "adult"], pages: [
    { w: { child: SWIM_CHILD }, t: "{child} and {adult} went to the swimming pool. {child} had a bag with a towel and armbands.", d: "Outside a leisure centre; {child} carries a swim bag, {adult} holds the door." },
    { w: { child: SWIM_CHILD }, t: "The pool was big and blue. It had a slide and a fountain that went splash.", d: "A bright indoor swimming pool with a curly slide and a little fountain; {child} stares in delight." },
    { w: { child: SWIM_CHILD }, t: "{child} put the armbands on and got into the shallow end. The water was cool.", d: "{child} in orange armbands steps down the pool steps into shallow water." },
    { w: { child: SWIM_CHILD, adult: SWIM_ADULT }, t: "{adult} held {child}'s hands. \"Kick, kick, kick!\" said {adult}. Splash, splash!", d: "{adult} in the water holds {child}'s hands as {child} kicks, splashing water everywhere." },
    { w: { child: SWIM_CHILD }, t: "Then {child} went down the slide. Whoosh! Splash! {child} came up with a big grin.", d: "{child} zooms off the end of the slide into the water with a splash." },
    { w: { child: SWIM_CHILD, adult: SWIM_ADULT }, t: "\"Can I swim with no armbands?\" said {child}. \"Let us try,\" said {adult}.", d: "{child} takes off one armband, looking determined; {adult} stands ready a little way off." },
    { w: { child: SWIM_CHILD, adult: SWIM_ADULT }, t: "{adult} stood a little way off. {child} kicked and swam and kicked and swam.", d: "{child} swims a few strokes towards {adult}, chin up, kicking hard." },
    { w: { child: SWIM_CHILD, adult: SWIM_ADULT }, t: "{child} got to {adult}! \"I did it!\" said {child}. \"I swam all on my own!\"", d: "{child} reaches {adult}'s arms; both are cheering." },
    { w: { child: SWIM_CHILD }, t: "A lifeguard gave {child} a thumbs up. \"Well done!\" she said.", d: "A smiling lifeguard on a tall chair gives a thumbs up." },
    { t: "Then they had chips in the café. {child} felt so proud and so hungry!", d: "In the leisure centre café, {child} with damp hair eats chips next to {adult}, holding up a swimming certificate." }
  ]}
];

if (typeof module !== "undefined" && module.exports) module.exports = FLR.readers;
