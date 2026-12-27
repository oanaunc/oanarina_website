(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=[{title:`A sleeve for the dead`,voices:[[`Ihei, grave watch`,`My mother stitched this white cord into my cuff. “When someone gives you three chances to live, take the third.” She sews for the dead. Yesterday she measured a man who kept tickling her with his toes.`],[`The bell relief`,`They pay me by the stroke. When the cord ran out I went up the belfry. Someone had cut it into arm lengths. Each length had my mother’s little double knot at one end.`],[`The night bearer`,`We carried six empty coats to the pyre. One had a half-eaten pear in the sleeve. I passed a lad on my way home with pear juice up to his ears and my officer’s boots on.`],[`Hachi`,`My brother was the one in the boots. He couldn’t walk ten paces without losing one. Your undertaker packed the toes with my enlistment paper. I want that paper back, Ren. I paid for those boots.`]],dilemma:`Inside the boots is the pattern for a seventh coat. The tailor has left space for a name. Hachi can use it once.`,choices:[[`Give it to Hachi`,`Hachi writes his brother’s name. Two pairs of bare feet go down to the sea. At roll call the boots stand in for both of them.`],[`Leave it with Nao`,`Nao cuts the pattern into narrow strips. At the next funeral every bearer has a clean cuff. Hachi is still on the gate. He salutes me first.`]]},{title:`Soundings`,voices:[[`The customs diver`,`I know what a wet coat weighs. At low tide we found thirty on the reef, all dry down to the hem. The barnacles had only just opened. Someone had been out before us.`],[`The sailmaker’s son`,`A woman hired us to stitch pockets on the inside of a sail. Father thought she was smuggling tea. She paid him in buttons, all of them cut off our own uniforms.`],[`The channel pilot`,`At night I steer by a lamp under the pier. Last night the lamp moved upstream. From under my bow a woman whispered, “I can’t hold my breath forever.” I threw her a rope.`],[`The customs master`,`Each pocket holds the wages of one missing sailor. My seal is on every packet. If the money gets home they’ll know I signed for men who were already dead.`]],dilemma:`A sail heavy with copper will pull the boat over in a squall. Sayo can reach the families by dawn or the customs house tonight.`,choices:[[`Cut out the pockets`,`The sailors eat hot rice for a week. From every house a child brings a single button to the ferry. Sayo hangs them along the rail.`],[`Return the sail`,`The customs master pays the families openly. A clerk reads thirty names out over the water. Twice someone answers from a boat.`]]},{title:`The breathing lesson`,voices:[[`Pine watch`,`Hold this reed to your ear. Hear that little cough? We laid a speaking tube through the bamboo so the camp could warn us when an officer came. It runs both ways.`],[`The path cutter`,`Every morning someone moves our guide rope a little farther west. My patrol finished yesterday at the same stump we started from. It was the best day of my service.`],[`The dog keeper`,`My hound found the children on the first night. Now she slips her collar at dusk and comes back fat. Once she came back with a tiny white bow between her ears.`],[`The reed hunter`,`My orders were to burn the grove. I blew the signal down the tube instead. A girl answered with my own name. My daughter was supposed to be safe with her aunt.`]],dilemma:`Smoke creeps out of the tube. One path goes to the camp. The other goes to the men carrying the torches.`,choices:[[`Send the hound ahead`,`She comes back towing a little girl by the sleeve. The reed hunter drops to his knees and lets the dog have the first embrace.`],[`Turn the guide rope`,`The torch party spends the night walking in circles. Come morning the entire camp is gone. The hunter keeps the bow on his wrist.`]]},{title:`The last impression`,voices:[[`Gate inspector`,`We confiscated a hundred copies of a love poem. Our captain read one and cried. Look at the first character on each line. It’s a list of the men he lost.`],[`The lamp lighter`,`I change the lanterns before dawn. Once, between the old paper and the new, I saw a woman’s hands printed on the frame. The left one was short a finger.`],[`The ink runner`,`The printer pays a seamstress to set type at night. She lays the lines out like stitches. No one else can set that last column. You need a gap where a finger ought to be.`],[`The paper warden`,`My wife lost a finger under the press. She’s been printing the names of the missing on the backs of our orders. We carry the news to their homes ourselves.`]],dilemma:`The warden has seized the last block. Its two faces bear the love poem and the order for his wife’s arrest.`,choices:[[`Shave off the warrant`,`The poem goes up in the theatre. Men who cannot read it sit through the second performance to hear their friends’ names again.`],[`Print both sides`,`By supper every second woman in the quarter has put a finger inside her sleeve. The arrest party requisitions a larger cart. Nobody climbs in.`]]},{title:`The snow account`,voices:[[`Pass sentry`,`The monastery issues one blanket to a pair. Three nights ago a woman unpicked the big seam on mine. There was another blanket inside. It had my name on it.`],[`The charcoal carrier`,`There are a hundred extra beds beneath the salt shed. I carried fuel down there all winter. The only voices I heard were men reciting the alphabet.`],[`North wall relief`,`We teach discharged soldiers to sign their names. Until they can, the paymaster keeps drawing a wage on their behalf. My father has earned him eleven winters.`],[`The temple swordsman`,`The woman with nine fingers has taught them to write on snow. The paymaster is a day behind me. By the time he gets here every name will have melted.`]],dilemma:`A frost has set the names hard. The veterans want their wages. The abbot fears a second enlistment.`,choices:[[`Take a rubbing`,`The oldest man spends his first coin on ink. For the rest of his life he signs every bowl before he eats, just because he can.`],[`Scatter the charcoal`,`By noon the sun has eaten through every black letter. The veterans leave with a blanket apiece. An old man signs my hand in soot.`]]},{title:`A bowl turned over`,voices:[[`Clay pit sentry`,`Two cups for every man on watch. Drink from one. Turn the other over. If it’s still upside down when you get back, no one has needed your bed.`],[`The glaze grinder`,`I came home to a warm cup and a stranger asleep with my baby on his chest. My wife said I’d been on duty for two years and it was his turn to sleep.`],[`South kiln relief`,`The seamstress pays us to exchange posts. I went home for the first time since my wedding. My replacement went to see the sea. Neither of us told the captain.`],[`The furnace guard`,`There are more men in the ledger than there are beds. Someone has been collecting a second wage for every shared post. I found the silver in a bowl with a false bottom.`]],dilemma:`The bowl bears the mark of the kiln workers’ burial fund. They need the silver by sunset. The men on watch have earned it twice.`,choices:[[`Pay the reliefs`,`For one night a hired watch keeps the fires. The potters sit down to eat together. The oldest of them says he never knew how tall his son had grown.`],[`Fill the burial fund`,`A widow hires six men to carry her husband up the hill. They spend the climb arguing over who first taught him to throw a bowl.`]]},{title:`A soldier of straw`,voices:[[`The gleaner`,`At dusk we put our helmets on the scarecrows. The inspector counts us from his horse. It worked until a flock of sparrows started sleeping on the lieutenant.`],[`The granary archer`,`I shot a warning arrow at a woman in the wheat. It came back with a cuff tied round it. Inside was a list of posts where the straw had to be changed.`],[`The field cook`,`I feed the men who ought to be inside those coats. They cut the grain at night. The seamstress told me to put out an extra bowl. This morning the bowl was full of rain.`],[`Iori’s second`,`I caught her in my daughter’s armour, stuffing my own sleeve with straw. She asked me how many harvests we could bring in if every suit in the province were empty.`]],dilemma:`The inspector has dismounted. A single rider could draw him away. Someone must wear the daughter’s armour.`,choices:[[`Ride in her place`,`The jacket bites under my arms. At the turn I look back. Seven hundred men are bowing to a girl they think has come home.`],[`Ask the second to ride`,`He rides slowly enough for the inspector to catch him. They walk back together, pulling handfuls of straw from each other’s sleeves.`]]},{title:`The woman in the muster`,voices:[[`The outer gate`,`The seamstress came in through the front, carrying a basket. She asked to see the muster roll and gave her name as Mine. The clerk asked, “Yours?” She said, “Mine.”`],[`The door guard`,`Mine has spent all winter making empty uniforms. She fitted me for one when I was twelve. I grew out of it before I was called. I still have the sleeves.`],[`The clerk’s escort`,`The clerk was going to turn her away. Then she tipped out the basket. Three hundred and twelve white cords, each knotted to the length of a recruit’s sword arm.`],[`Captain Iori`,`Mine made my daughter’s first coat. Every year she comes to let out the seams. I always pay her. Last winter I told her the girl would be tall enough by spring.`]],dilemma:`Mine lays a short white cord on the table. “My youngest. I shortened his sleeve so they would think him too small.” The clerk reaches for his brush.`,choices:[[`Measure the clerk`,`He holds out his arm. Mine clips a length of cord. For the first time he sees how little work it takes to turn a man into an entry. He caps his brush.`],[`Measure Ren`,`Mine takes my measure. “Still growing,” she says. She leaves an inch of thread beyond the knot. I spend the rest of the hearing winding it around my finger.`]]}],t=e=>3+Math.floor(e/3);function n(e,t){e.cord&&!e.dead&&(t===`Wounded`?e.knots=0:(t===`Parry`||t===`Evaded`&&e.patterns[(e.turn-1)%e.patterns.length]===`w`)&&(e.knots=(e.knots||0)+1,e.knots===e.cord&&(e.yields=!0,e.dead=.001,e.wind=0)))}var r=(t,n)=>e[n].voices.filter((e,r)=>t.cords?.includes(4*n+r)).length,i=[{name:`The Undertakers’ Ward`,people:[[`Nao`,`9-0`],[`Ko`,`16-0`]],cases:[[`A second funeral`,`I bought one length of white silk. At sunrise there were two men in winding sheets. Find the other tailor before the bearers come.`,`Silk offcuts`,`A line of running stitches ends in a loop. Pull it once and the whole seam falls open.`,`A wooden sandal`,`There is wet red clay beneath the strap. The dead man walked here from the potters’ road.`,`Why leave a loop?`,`To get out of the shroud`,`To let the river in`,`I used to sew that loop into your sleeves when you were small. Someone remembers my hands.`],[`The missing toll`,`I struck the great bell for you. Then it answered from under the road. Listen for the hollow places.`,`A coil of bell rope`,`The last arm’s length smells of tallow. Someone has been drawing it through a tight hole.`,`A loose paving stone`,`A cut in the underside runs towards the funeral house. A thread of rope trembles in it when the temple bell swings.`,`Where does the second sound come from?`,`A cart on the paving`,`A bell beneath the funeral house`,`We dug a cellar for plague years. My mother still carries a bowl of rice down there every evening.`],[`The cellar guest`,`He left a bowl on the stairs. He knows our ways well enough to leave the last grain for a ghost. Find out who ate with him.`,`A pair of chopsticks`,`One stick has a notch every ten finger widths. Father used to measure a field with anything that came to hand.`,`Two bowls`,`Both rims bear the same little chip. A man has stacked the bowls and eaten alone, twice.`,`How many guests did Ko’s mother feed?`,`Two men`,`One hungry man`,`Shun came alone. He asked me to put his name in the ground and yours above the door. I did the opposite.`],[`The door tablet`,`The watch is coming for the second body. The man who wore the shroud has gone, but someone will have to answer the knock.`,`A copper nail`,`The tablet can be turned. Ren on one side. Ko on the other.`,`An old receipt`,`Ko has paid burial dues for eleven neighbours. The clerk has called every one of them kin.`,`Whose name will the watch find?`,`Hang my name`,`Leave Ko’s name`,`If you take the tablet, I can toll for the living. If I keep it, they will let eleven people go.`]],ends:[`The patrol follows Ren’s empty coffin down the coast. Ko rings twice. Eleven doors open.`,`Ko takes his place at the gate. Eleven families take turns bringing him dinner on watch.`]},{name:`Reed Port`,people:[[`Sayo`,`9-1`],[`Daichi`,`13-1`]],cases:[[`Empty crossings`,`My boat came back a hand lower in the water. The hold was empty. Look for what the crew brought home.`,`Black ballast`,`The stones leave a purple stain on the fingers. These came from the dye works inland.`,`A cracked oar`,`Something heavy was lashed under the blade. The cord is tangled with a girl’s red ribbon.`,`Where was the cargo?`,`Under the hull`,`In the sail`,`Children held those ropes while we passed the customs tower. I could feel them kicking the boards.`],[`A single breath`,`One girl lost her grip. The captain says he saw her go under. Help me prove she reached shore.`,`A reed stem`,`Both ends have been cut clean. There is a ring of small teeth at one end.`,`A net float`,`Two little wet handprints run across the tar towards the inland path.`,`Which way did she go?`,`Out with the tide`,`Towards the hills`,`Her name is Suzu. I made her a whistle. When I heard it from the trees I nearly broke my oar.`],[`A false manifest`,`The clerk counted a barrel for each passenger. Now he wants duty on salt we never carried.`,`An iron hoop`,`Seven feet around. Enough to fit two people standing back to back.`,`A salt tally`,`Each entry has a pair of marks. One big, one little. On the last line the little one is crossed out.`,`What did a pair represent?`,`An adult and a child`,`Two measures of salt`,`I crossed out Suzu so there would be no record of her. Her mother thinks that means she died.`],[`A light on the headland`,`Her mother waits across the inlet. Two lights mean safe passage. The patrol knows it too.`,`Blue glass`,`The blue lamp is hooded towards the tower. It can only be seen from the reef.`,`A patched sail`,`There is room to stitch one message inside the hem. A crossing takes until dawn.`,`How will you send word?`,`Light the blue lamp`,`Send the sail`,`Her mother may leave tonight. The slower message will reach her whole family.`]],ends:[`Two blue dots move together on the reef. Suzu runs all the way down to the shore.`,`A week later a white sail returns. Thirteen names have been sewn into the hem.`]},{name:`The Charcoal Hamlet`,people:[[`Toma`,`13-2`],[`Rin`,`13-0`]],cases:[[`The silent patrol`,`A patrol of ten went past my kiln last night. Ten pairs of boots. Only one shadow. Count for yourself.`,`Bamboo clappers`,`Five split canes hang from each end of a wooden yoke. Their tips are black with road dust.`,`A shoulder pad`,`The single pad has a hard ridge worn across it. One shoulder has carried all ten canes.`,`How many men passed?`,`Ten`,`One`,`He frightened the recruiters away with a pair of sticks. I used to laugh at that boy.`],[`The wrong echo`,`My scouts heard three whistles. The last came from the earth. Find the mouth of it.`,`A hollow stump`,`Warm air rises through the roots. A whistle sounds whenever the charcoal burner opens his kiln.`,`Clay pipe`,`Soot coats the bend. Its open end points straight at the stump.`,`Who made the last call?`,`The charcoal burner`,`A hidden archer`,`Then the scouts are alive. They only answer twice if someone is following them.`],[`Borrowed names`,`The watch wants the name of the man with the yoke. We all gave the same one.`,`Seven tags`,`Each says Toma. The oldest has been polished smooth by a thumb.`,`A practice sword`,`Seven grips of different widths have worn the binding thin. Inside is my first order to recruit boys.`,`Who is Toma on this roll?`,`The oldest recruit`,`All seven boys`,`You taught us to stand in line. We learned to stand in each other’s place.`],[`The last muster`,`They have found the path. I can move the boys tonight if someone stays to tend the fires.`,`Banked coals`,`These will keep a fire alive until midnight. At dawn the smoke will stop.`,`Fresh reeds`,`A fresh bundle could keep the fires smoking through dawn. The village needs the same reeds for its roofs.`,`How long do we keep the illusion?`,`Until midnight`,`Through dawn`,`The youngest walks with a split heel. Give him time or give him my back.`]],ends:[`Rin carries the boy the last mile. In the first rain their roofs hold.`,`From the ridge the seven watch the fires burn low. Together they go back to thatch the village.`]},{name:`The Printers’ Canal`,people:[[`Kinu`,`9-2`],[`Sen`,`16-1`]],cases:[[`A backwards name`,`Every copy of the death roll has one name the right way round on the block. Find the hand that put it there.`,`A pearwood block`,`Every stroke was cut in reverse except the little bird beside a child’s name.`,`A mirror shard`,`In the glass the bird flies left, just as Aya drew it on the notes she passed me in lessons.`,`How can we read the mark?`,`In a mirror`,`Over a flame`,`It is a direction. The children were told to follow the bird through the city.`],[`The clean sleeve`,`The printer’s runner was searched at noon. No ink on his hands, no paper in his case. He still made the delivery.`,`A folded cuff`,`There are tiny holes along the silk, spaced exactly like the lines of the death roll.`,`A waxed needle`,`A flap of skin on my thumb catches a pinhole. Against the lamp the holes spell out an address.`,`What carried the address?`,`The wooden case`,`The runner’s sleeve`,`I stitched the route into his clothes. He still thinks the good lady paid him to carry air.`],[`The stolen hour`,`At dusk the watch caught a second runner. A notice of his arrest was already hanging in the market.`,`A glue brush`,`The paste on the handle is hard. Evening rain has washed the fresh notices away.`,`A wet proof`,`The block already carries tomorrow’s date and the name of the next runner.`,`When were the arrests decided?`,`Before the patrol left`,`After the evening rain`,`They print the judgement first. Then they go looking for a boy who fits the page.`],[`An honest forgery`,`I have time for one more sheet before the patrol comes back. Give me the line you want the city to read.`,`The blank order`,`A release order needs a seal at the foot. The watch reads no further.`,`A street song`,`Every third word is a prisoner’s name. The children already know the tune.`,`Which sheet will leave the press?`,`An order to open the cells`,`The prisoners’ song`,`One sheet can open a door. The other will outlive every lock in the city.`]],ends:[`Sen walks to the jail in a borrowed hat. At sunrise twelve men bring the hat back.`,`At market every stall has a different verse. The jailer finds his brother in the second.`]},{name:`Snowmelt Monastery`,people:[[`Abbot En`,`10-1`],[`Aya`,`9-3`]],cases:[[`The warm step`,`Snow lies on every stair except the seventh. A pilgrim has paid me to keep it clear. I have never lifted a broom.`,`A copper pot`,`Its base smells of sulphur. Beneath the soot is a diagram of the spring.`,`A warm tile`,`A channel underneath carries hot water down from the bath house.`,`What melts the snow?`,`A brazier`,`The spring`,`There is a room below that step. We have kept it warm for the sick since the road closed.`],[`A bed for two`,`Father signed for two beds. The second patient left before anyone could ask her name.`,`A narrow comb`,`Only the middle teeth are worn. A child used it to draw furrows in the ash.`,`A little mitten`,`No fingers. A red cord joins it to the other mitten, tucked inside the lining.`,`Who had the second bed?`,`A child`,`A soldier`,`She asked if dying hurt. Father said he had once died of shame and it passed by breakfast.`],[`The guest book`,`A page has been torn away. Give me the name without disturbing the sleepers.`,`A page of prayers`,`Someone pressed so hard the paper below remembers every stroke.`,`A bag of charcoal`,`Powder catches on the ridges of the page. Chiyo. The name is followed by a date in winter.`,`Whose name was removed?`,`Aya`,`Chiyo`,`The captain paid for the medicines. The girl asked us to tell him she hated the taste.`],[`A winter letter`,`I found her letter under the pillow. The ink has run. The part addressed to her father is still folded shut.`,`A folded crane`,`Inside the wing a child has written the word forgive seven times, trying to make it fit.`,`A sealed cover`,`A thumb has worried the edge until the seal is thin as ice.`,`Who should open it?`,`Give it to her father`,`Leave it with the abbot`,`I can stand beside you if you give it to him. I cannot tell you what he will do.`]],ends:[`The captain reads with one finger under each word. He asks for a clean sheet.`,`En sets the letter beside the medicine jar. Every winter he replaces the water in the cup.`]},{name:`Cinder Hollow`,people:[[`Gen`,`10-0`],[`Masa`,`16-2`]],cases:[[`The bowl that rang`,`I dropped a bowl yesterday and heard a bell. Find me the thing that rang before the guard hears it too.`,`A chipped foot`,`Between two layers of clay something bright has scraped a circle.`,`A bronze disk`,`The disk fits the circle perfectly. A tiny loop on its back holds a piece of thread.`,`What was sealed in the bowl?`,`A bronze charm`,`A grain of rice`,`It belonged to a girl who died here. Her father asked me to put it somewhere the fire could never reach.`],[`Too cold to burn`,`The ash cart went out heavy on a day when every kiln was cold. Look under the boards.`,`An axle pin`,`The weight bent a finger of iron. Sifted ash would scarcely have made the springs dip.`,`A clay tablet`,`The cart left a piece behind. On it are six names and the beginning of a seventh.`,`What did the cart carry?`,`Loose ash`,`Records in clay`,`The boy who drew the cart got a copper for every tablet. He has enough to buy his mother back.`],[`The price of blue`,`A customer ordered eight blue bowls. The ninth came out white. Whoever held it was frightened enough to run.`,`A glaze jar`,`The cobalt was untouched. A white rag is wrapped around the neck.`,`A kiln chart`,`Each household has a colour. The box for the guardhouse is the only one without a mark.`,`Where was the white bowl going?`,`The dye works`,`The guardhouse`,`Every officer has eaten out of the evidence. I hope the soup was hot.`],[`The ninth bowl`,`The guard wants his bowl back. He knows his stamp is under the glaze and he knows I have seen it.`,`A stone pestle`,`A single tap would split the glaze and leave the seal intact.`,`A dinner tray`,`The guard’s wife has left a note. “He will tell you everything if the boy can go.”`,`What will Masa carry out?`,`The exposed seal`,`An empty tray`,`He took my brother away on the cart. I would like to know where it went.`]],ends:[`The seal leaves a perfect circle in the magistrate’s wax. Masa looks through the hole in the bowl and laughs.`,`At dusk two boys bring the empty cart uphill together. There is a place for a third between them.`]},{name:`Thresher’s Rest`,people:[[`Jun`,`16-3`],[`Iori`,`10-3`]],cases:[[`A field too short`,`The widow gave me the length of her field by pacing it. She has lost a whole line of trees. Measure it with your eyes.`,`A knotted line`,`Every tenth knot has been cut out and retied. The cord smells of fresh straw.`,`Old roots`,`A straight row of stumps follows the old boundary several paces outside the new one.`,`Which boundary came first?`,`The row of stumps`,`The knotted line`,`Shun counted paces by listening to the widow’s breath. He knew the cord was false before I touched it.`],[`A full measure`,`Count the rice before you call me a thief. Every man in my camp went hungry last winter.`,`A ration scoop`,`There are two bottoms. A shallow one for the men, a deep one for the tax collector.`,`A locked bin`,`Someone hid the surplus behind the sowing grain. The lock bears the captain’s mark.`,`Where is the missing rice?`,`In the camp kitchens`,`Among the seed grain`,`I kept enough to plant every field the clerk meant to sell. Call it theft if you must.`],[`The invisible tenant`,`Father used a different voice when he read the last tenant’s name. As if he were trying it on.`,`A reed pen`,`A notch catches on the upstroke. Every name but one has a small blot in the same place.`,`A thumb mark`,`The clean name was added with a thumb dipped in oil. My own childhood scar runs across the print.`,`Whose land did Shun put last?`,`Ren’s`,`Jun’s`,`You were ten. He put your thumb on that page while you slept. I held the lamp.`],[`Sowing day`,`At first light my men will empty that bin. You can have the key if you tell me what you intend to plant.`,`A widow’s sack`,`There is seed enough here for one small field, and a list of neighbours who have none.`,`An army cart`,`The cart is already yoked. The men have chalked their home villages on the gate.`,`Who will sow the first field?`,`The widow and her neighbours`,`The soldiers on leave`,`Put a sword in a hungry hand and it serves anyone. Put a seed there and it remembers home.`]],ends:[`The widow makes eight little piles. At the ninth she stops, then divides her own.`,`Iori sends the men away in pairs. A month later he walks the length of the empty camp alone.`]},{name:`The Petitioners’ Court`,people:[[`The clerk`,`10-2`],[`Aya`,`9-3`]],cases:[[`Room for one`,`I counted the chairs last night. This morning the room is smaller. Someone is moving the walls.`,`A scratched tile`,`A bright line runs from the old pillar to the edge of a sliding screen.`,`A hidden bolt`,`The bolt is on the outside. Someone wants to close the room while the witnesses are inside.`,`What took the space?`,`The new chairs`,`A sliding screen`,`Behind it are seats for the officers’ families. The rest of the court can hear everything they say.`],[`The eighth guest`,`Seven village elders came in by the front door. Find the way the eighth came in.`,`A muddy shoe`,`There is river weed in the sole. No mud on the threshold of the main hall.`,`A water bucket`,`The handles are wrapped in a shoulder cloth. Under it a name tag says water carrier.`,`How did the elder enter?`,`Carrying water`,`In an officer’s chair`,`She has been pouring tea for the very men who took her field. They have thanked her twice.`],[`A word in the margin`,`The petition will fail on a single word. See if you can find it before I have to read it out.`,`A cancelled petition`,`The word house is circled. In the margin the clerk has drawn a roof without a fire.`,`A scorched slip`,`A rolled corner opens. “A hearth shall be counted by the fire on which the family cooks.”`,`What does the law count?`,`Roofs`,`Cooking fires`,`Now you know why I asked everyone to bring a bowl. Tell them to leave their braziers outside.`],[`Supper before judgement`,`A pot is boiling in the courtyard. The people are afraid to eat in front of the watch.`,`An officer’s bowl`,`There is no crest on it. Turned upside down it looks like every bowl in the line.`,`A long ladle`,`Two hands have worn hollows in the shaft. One high up, one very low. Father taught me to stir with this.`,`Who gets the first bowl?`,`The woman carrying water`,`The youngest guard`,`Whoever eats first has to be willing to share a hearth with the next person in line.`]],ends:[`The elder serves the next bowl herself. The clerk puts his book on the floor and sits beside her.`,`The boy takes off his helmet. When he goes back for seconds the ladle is in his mother’s hand.`]}],a=[[0,1,1],[0,1,0],[1,0,1],[0,1,0],[1,0,1],[0,1,1],[0,1,0],[1,0,1]];function o(e,t,n){if(e.chapter>=4||e.found.length!==2||![0,1].includes(n))return!1;if(e.chapter===3)e.decision=n;else if(a[t][e.chapter]!==n)return!1;return e.chapter++,e.begun=!1,e.found=[],!0}var s=[[`Ko has struck twelve names from the burial roll. He asks whether you want the tablet back. He is using it to turn fish on the fire.`,`They made Ko learn the names of all eleven families. Now they leave their babies with him at the gate while they go to market.`],[`The customs boat saw the light. Sayo is barred from the harbour for a year. Suzu and her mother are building her a landing on the other side.`,`Suzu has sewn her own name back into the sail. The seam runs crooked all the way to the mast.`],[`The youngest of the seven brought Rin a new pair of sandals. He cut the left one short so she could feel how far he had walked.`,`The boys finished the last roof in rain. Each has left a split reed under the eaves. The street sounds like an army in a breeze.`],[`The prisoner in the last cell refused to go. He was waiting for his son. Sen sat down beside him until the boy arrived.`,`It is forbidden to sing the song inside the city. This morning the watch had to arrest its own drummer for beating the rhythm.`],[`A letter has come back from the garrison. There is only one sentence. “Tell her the medicine tasted no better when I was a boy.”`,`A stranger came to ask En for directions. He stayed by the medicine jar until all the snow on his shoulders had melted.`],[`Gen uses the broken bowl as a funnel to fill little bottles of glaze. Every bottle leaves the workshop with a prefect’s seal.`,`Masa and his brother have begun carrying people who cannot walk to the hearing. Their first passenger was the man who locked them up.`],[`The widow sent me nine grains of rice in a twist of paper. I have eaten eight. I am keeping the last for my own field.`,`There is a scarecrow in every field dressed in the captain’s colours. The crows sit on their shoulders without fear.`],[`The water carrier now sits at the front of the room. When the clerk forgets a name she taps his elbow with the ladle.`,`There is a rule at the gate now. A guard may keep his sword at supper if he can eat from the bowl without taking off his helmet.`]],c=[[[-18,8],[18,-9],[0,-28],[-29,-18],[29,18],[-18,-28],[29,-18],[-28,17]],[[-24,-18],[9,17],[24,-18],[-18,23],[0,-30],[-31,0],[27,18],[-19,-29]],[[-9,-18],[29,0],[-27,18],[18,-24],[-31,-18],[17,28],[-18,-27],[28,-18]],[[19,-27],[-29,17],[27,18],[-18,9],[26,-18],[0,-29],[19,27],[-31,0]]];function l(e){if(e.chapter>=4)return[];let t=e.chapter%2;return!e.begun||e.found.length===2?[t]:[0,1].filter(t=>!e.found.includes(t)).map(t=>2+2*e.chapter+t)}var u=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z);function d(e,t,n,r){let i=(e,t)=>Math.max(Math.abs(e),Math.abs(t))<34.6&&!r.some(n=>Math.abs(e-n.x)<n.w&&Math.abs(t-n.z)<n.h);i(e.x+t,e.z)&&(e.x+=t),i(e.x,e.z+n)&&(e.z+=n)}var f=[[[`Who sat beside him?`,`Nobody. There was a stool with one short leg at the head of the coffin. The bearer went to sit and your sister caught him by the belt. I have never seen her so angry.`],[`Did you see Aya leave?`,`She went down the lane carrying a little stool on her head to keep off the rain. From the back she looked just like your father. He did that too.`],[`What did he ask you for?`,`A square of cloth to wrap the foot of a stool. He said the knocking made it hard to hear a quiet voice. All that silk and I gave him a piece of my apron.`],[`Where did the stool go?`,`To the ferry. We buried your father’s good sandals, his winter coat and his cup. The one thing he used every day went on without him.`]],[[`Did Aya pay her fare?`,`Three times. Once for herself, once for a child she kept warm in her coat and once for a stool she insisted on calling the honourable magistrate.`],[`What frightened Suzu?`,`The captain’s boots. Whenever he came near she squeezed my fingers until they hurt. I took my boots off. She let go of one finger at a time.`],[`Who repairs the boats?`,`My wife. She bound a split in a crooked stool for your sister. When she pulled the rag off the foot she found a hollow full of little sticks. She thought they were teeth.`],[`What was inside the leg?`,`Bamboo slips. The longest was as long as my little finger. Aya gave one to a boy at the charcoal landing and made him repeat a number until the tide turned.`]],[[`What number did he learn?`,`Forty. He said it the whole way up the hill. Forty at the well, forty at the stairs. After the first mile the boys were saying it for him.`],[`How far is forty?`,`Forty paces takes you from the old levy post to the house of the woman who pours the tea. I walked it once on my knees to find a dropped coin.`],[`Do you remember the levy?`,`I remember your face. You counted the sacks coming out of my house. I was inside counting the days until the mulberries ripened. We both made mistakes.`],[`Where did you send the boy?`,`To a printer who can read a cut in a stick as easily as you read a face. I told him to keep the stool. His mother needs it to reach the rafters.`]],[[`Can you print a stick?`,`A stroke of ink, a sheet of damp paper, a thumbnail rubbed along the grain. See those white stripes? There are forty of them. Each stands for a pace.`],[`Why measure a house in feet?`,`The house was gone by the time the surveyor came. He found the cooking pot in the ditch. A girl paced out the walls for him from memory.`],[`What did the girl draw?`,`A door, a hearth and a crooked square in the corner. I thought it was a window. She said it was the place her mother sat to lace her shoes.`],[`Did she sign the print?`,`With a little bird. The monks brought her here in a litter and took her back before she could see the ink dry. I sent a copy up the pass.`]],[[`Did the print arrive?`,`Rolled up inside a flute. The poor messenger played all the way from the gate to the infirmary before it occurred to him to wonder where the music had gone.`],[`Did you draw the bird?`,`I showed her how. You start with a pair of eyebrows and give them a tail. Father used to put one at the end of a sum if I had counted well.`],[`Why keep a drawing of a room?`,`When the fever took her she could still walk through that door. She could tell me where to put my feet to miss the board that creaked.`],[`Who copied the drawing?`,`A potter took it down the hill. I once asked him how long paper lasts. He said he could give me a thousand years if I could wait until Thursday.`]],[[`What did you promise Aya?`,`A house small enough to hold in one hand. I cut the walls into wet clay. The bird took longer than the house. My hand shakes when I am doing eyes.`],[`Why fire it twice?`,`I wanted to be sure it would survive a fall. The old man made me drop the first one from the roof. I told him he could climb up there himself next time.`],[`Is the little house finished?`,`I left one corner empty for the girl. She put a chair there with her little finger. It has three legs if you look closely and four if you squint.`],[`Who collected it?`,`A barefoot woman with two baskets of seed. She wrapped it in a bedsock. I asked what it was worth and she said it was worth her whole farm.`]],[[`Whose farm was it?`,`The widow’s. Her house went first. A year later a man came to tell her the house had never been there. I was standing in the garden eating one of her pears.`],[`Would you swear to that house?`,`I slept in it. The roof leaked over my bed. She brought me a pan in the night and sat beside me till morning, emptying it into the yard.`],[`Why did Father keep the stool?`,`She lent it to him to sit on while he drew the boundary. When he came back to return it the house was gone. He never let anyone fix the short leg.`],[`Will she come to court?`,`She is already there. She sold the last two baskets of seed to buy a clean coat. I saw her walking behind the water sellers with a stool tied to her back.`]],[[`Who asked for a chair?`,`A woman asked if she could bring her own. A small folding thing with a cloth foot. We have a rule about swords and a rule about dogs. I could find nothing about furniture.`],[`What did she bring you?`,`A square of fired clay. I put it in Father’s empty ink box. She slipped a single piece of bamboo out of the leg of the stool and laid it beside the box.`],[`Did you check the measure?`,`I laid the bamboo against the court rod. Forty marks. The last is cut a little deeper. I know that hand. I was the man who taught Shun to hold a knife.`],[`Who needed a chair most?`,`You used to say the soldiers. I used to say the women with bare feet. Today she put her stool under the boy on guard. He was swaying where he stood. I think Father would have laughed.`]]],p=[10.248,.4,3.8,1,0],m=[1.786,.53,1.16,1,0],h=[11.977,.59,1.86,1,0],g=[5.209,.48,1.18,1,0],_=[3.452,.49,.87,1,0],v=[8.612,.65,1,1,0],y={swing:[p,[.168,.29,.48,.96,.095]],pass:[[...p.slice(0,3),1.27,0]],roll:[[10.252,.39,3.16,.83,0],[5.16,.449,1.02,.84,.285]],Blocked:[m,[3.46,.38,.53,.88,.013]],Guarded:[h,[5.212,.44,.49,.9,.011]],Parry:[m,[11.961,.6,1.6,1.28,.021],[8.574,.6,.51,.73,.027]],Hit:[g,[.173,.3,.76,.82,0]],Victory:[_,[8.6,.6,1.22,.81,0],[5.233,.41,.83,.97,.061]],Wounded:[_,[5.175,.47,.86,.92,.013]],drop:[[6.787,.47,.62,1.12,0],v,[1.784,.45,.37,1.51,.203]],Evaded:[[.175,.29,.94,1.22,0]]};function b(e,t){let n=null;return fetch(`./steel.mp3`).then(e=>{if(!e.ok)throw Error(`Missing steel effects`);return e.arrayBuffer()}).then(t=>e.decodeAudioData(t)).then(e=>{n=e}).catch(e=>console.warn(`Sword effects unavailable`,e)),(r,i,a=0)=>{if(!n||!y[r])return!1;let o=.958+Math.random()*.084,s=e.currentTime;for(let[c,l,u,d,f]of y[r]){let r=d*o,p=s+f,m=e.createBufferSource(),h=e.createGain(),g=e.createStereoPanner();if(m.buffer=n,m.playbackRate.value=r,m.connect(h),h.connect(g),g.connect(t),g.pan.value=Math.max(-.87,Math.min(.87,a)),h.gain.setValueAtTime(u,p),h.gain.setValueAtTime(u,p+.75*l/r),h.gain.linearRampToValueAtTime(0,p+l/r),[0,3,4,7].includes(i)){let n=e.createDelay(),r=e.createBiquadFilter(),a=e.createGain();n.delayTime.value=i===3?.038:.081,r.frequency.value=2950,a.gain.value=i===3?.25:.14,h.connect(n),n.connect(r),r.connect(a),a.connect(t)}m.start(p,c,l)}return!0}}var x,S,C,w,T=!1,E=-1,D=0,O=[],k=[[[`rain`,.6],[`grove`,.09]],[[`surf`,.57]],[[`grove`,.53],[`wind`,.07]],[[`rain`,.73],[`kiln`,.105]],[[`wind`,.48]],[[`kiln`,.68],[`wind`,.23]],[[`wind`,.18],[`grove`,.35]],[[`grove`,.22],[`surf`,.13]]];function A(e){if(T||(e=-1),e===E)return;E=e;let t=++D;if(!S)return;let n=S.currentTime;for(let{source:e,volume:t}of O)t.gain.cancelScheduledValues(n),t.gain.setTargetAtTime(0,n,.18),e.stop(n+1);if(O=[],!T)return;for(let[t,n]of k[e]||[])r(t,n);async function r(e,n){try{let r=await fetch(`./weather/`+e+`.mp3`);if(!r.ok)throw Error(`Missing ambience `+e);let i=await r.arrayBuffer();if(t!==D)return;let a=await S.decodeAudioData(i);if(t!==D||!T)return;let o=S.createBufferSource(),s=S.createGain();o.buffer=a,o.loop=!0,o.playbackRate.value=.93+.12*Math.random(),o.connect(s),s.connect(C),s.gain.value=0,s.gain.setTargetAtTime(n,S.currentTime,.51),o.start(0,Math.random()*a.duration),O.push({source:o,volume:s})}catch(e){t===D&&console.warn(`Weather unavailable`,e)}}}function j(e){(S||e)&&(S||(S=new AudioContext,(C=S.createGain()).connect(S.destination),x=b(S,C),w=new Audio(`./road.mp3`),w.loop=!0,w.volume=.42),T=e,e&&S.resume().catch(()=>{}),C.gain.value=e?.36:0,e||A(-1),e?w.play().catch(()=>{}):w.pause())}function M(e){if(!S)return;let t=[880,554.36,329.63][e];for(let[e,n]of[[1,.4],[2.012,.12],[3.14,.08],[5.3,.04]]){let r=S.createOscillator(),i=S.createGain(),a=S.currentTime;r.frequency.value=t*e,r.connect(i),i.connect(C),i.gain.value=n,i.gain.exponentialRampToValueAtTime(1e-4,a+2.25/e),r.start(),r.stop(a+2.4)}}function N(e,t=-1,n=0){if(!T||x?.(e,E,n))return;[`Blocked`,`Guarded`,`Parry`,`Victory`,`Hit`,`drop`].includes(e)&&(e=`blade`);let r=e===`timber`,i=e===`slab`,a=e===`step`||r||i,o=e===`blade`,[s,c,l]=r?[1260,.179,.062]:i?[1760,.112,.058]:[[430,.121,.11],[230,.17,.22],[285,.18,.13],[548,.096,.07],[205,.21,.23],[362,.134,.18],[263,.19,.16],[505,.105,.05]][t]||[339,.12,0],u=a?c:o?.5:.23,d=S.createBuffer(1,Math.ceil(S.sampleRate*u),S.sampleRate),f=d.getChannelData(0);for(let e=0;e<f.length;e++){let t=e/S.sampleRate;if(a){let n=.42*Math.exp(-t*48),i=l*Math.sin(t/u*Math.PI)*(.62+.38*Math.cos(240*t));if(f[e]=(Math.random()*2-1)*(n+i),r){let n=Math.exp(-29*t);f[e]+=n*(.23*Math.sin(t*1120)+.16*Math.sin(t*2175)+.095*Math.sin(t*4131))}}else f[e]=o?(.25*Math.random()+.34*Math.sin(13853*t)+.21*Math.sin(19322*t))*Math.exp(-t*11):(Math.random()*2-1)*Math.sin(t/u*Math.PI)*.49}let p=S.createBufferSource(),m=S.createBiquadFilter();p.buffer=d,p.connect(m),m.connect(C),m.type=o?`highpass`:`lowpass`,m.frequency.value=a?s:o?1200:2450,a?(p.playbackRate.value=.91+.16*Math.random(),m.frequency.exponentialRampToValueAtTime(118,S.currentTime+.036),m.frequency.exponentialRampToValueAtTime(8500*l+110,S.currentTime+u*.65)):m.frequency.exponentialRampToValueAtTime(210,S.currentTime+u),p.start()}var P=e=>document.querySelector(e),F=P(`#hud`),I=P(`#plan`).getContext(`2d`);function ee({save:e,i:t,place:n,button:r,sheet:a,commit:s,resume:c,returnToRoad:d}){let p=function(e,t){return e.inquiries??={},e.inquiries[t]??={chapter:0,found:[],decision:null}}(e,t),m=i[t],{points:h,p:g,blocks:_}=n;p.last&&[`x`,`z`,`yaw`].every(e=>Number.isFinite(p.last[e]))&&Math.max(Math.abs(p.last.x),Math.abs(p.last.z))<34.6&&!_.some(e=>Math.abs(p.last.x-e.x)<e.w&&Math.abs(p.last.z-e.z)<e.h)&&Object.assign(g,p.last);function v(){p.last={x:g.x,z:g.z,yaw:g.yaw},s()}let y=1;function b(e=!1){let i=p.chapter;if(i===4){a(m.name,`After the inquiry`,m.ends[p.decision],()=>r(`Return to the road`,C,`primary`)+r(`Stay here`,c));return}let s=m.people[i%2][0],l=m.cases[i],u=p.found.length===2,d=n.meet(i%2);y=1;let[h,g]=f[t][i];function _(){(function(e,t){e.testimony=(e.testimony||0)|1<<t})(p,i),v(),y=2,a(m.name+` · `+s,h,g,()=>u?r(`Consider the evidence`,()=>b(),`primary`):r(`Search the district`,x,`primary`)+r(`Back to the case`,()=>b()),d)}function x(){p.begun=!0,v(),c()}let S=p.found.map(e=>`<br><br><b>`+l[2+e*2]+`</b> · `+l[3+e*2]).join(``),w=e?`Read the evidence again. One detail rules that out.`:u?(i===3?l[9]+`<br><br>`:``)+l[6]:l[1];a(m.name+` · `+s+` · `+(i+1)+` / 4`,l[0],w+S,()=>u?[0,1].map(e=>r(l[7+e],()=>{if(!o(p,t,e)){b(!0);return}v(),M(2),y=2;let n=p.chapter===4;a(m.name+` · `+p.chapter+` of 4`,n?l[7+e]:s,n?m.ends[e]:l[9]+`<br><br>Find `+m.people[p.chapter%2][0]+` for the next inquiry.`,()=>n?r(`Return to the road`,C,`primary`)+r(`Stay here`,c):r(`Continue`,c,`primary`),d)})).join(``)+r(`Think it over`,c)+r(h,_,`question`):r(`Search the district`,x,`primary`)+r(h,_,`question`),d)}function x(){let e=p.chapter,t=function(e,t,n){return l(n).sort((n,r)=>u(e,t[n])-u(e,t[r]))[0]}(g,h,p);if(t===void 0)return{label:`Inquiry complete`};let n=t<2?null:(t-2)%2;return{target:t,k:n,label:n==null?`Speak with `+m.people[t][0]:m.cases[e][2+2*n],metres:u(g,h[t])}}function S(){let e=p.chapter;if(e===4){b();return}let t=m.cases[e],n=(p.begun?t[1]:`Find `+m.people[e%2][0]+` by the gold light.`)+(p.begun?[0,1].map(e=>`<br><br>`+t[2+2*e]+` · `+(p.found.includes(e)?t[3+2*e]:`Still missing`)).join(``):``);a(m.name+` · `+(e+1)+` / 4`,t[0],n+`<br><br>Gold marks your destinations. Drag to look around. Move with WASD or the thumb pad. Press E or tap Inspect nearby.`,()=>r(`Resume`,c,`primary`)+r(`Return to the road`,C))}function C(){v(),n.dispose(),d()}function w(){I.clearRect(0,0,180,180),I.fillStyle=`#aa936e80`;for(let e of _)e.w<1||I.fillRect(90+2.35*(e.x-e.w),90+2.35*(e.z-e.h),e.w*4.7,e.h*4.7);I.fillStyle=`#fcd07b`;for(let e of l(p)){let t=h[e];I.beginPath(),I.arc(90+t.x*2.35,90+t.z*2.35,6,0,Math.PI*2),I.fill()}I.save(),I.translate(90+g.x*2.35,90+g.z*2.35),I.rotate(g.yaw),I.fillStyle=`#fff`,I.beginPath(),I.moveTo(0,-10),I.lineTo(7,7),I.lineTo(0,4),I.lineTo(-7,7),I.fill(),I.restore()}return{notes:S,inspect:function(){let{target:e,k:t,metres:n,label:i}=x();if(e===void 0){b();return}if(n>2.65){S();return}if(t===null){b();return}let o=m.cases[p.chapter];p.found.push(t),v(),M(t),a(m.name+` · Evidence `+p.found.length+` of 2`,i,o[3+2*t],()=>r(p.found.length===2?`Return to `+m.people[p.chapter%2][0]:`Keep looking`,c,`primary`)+r(`Case notes`,S))},leave:C,tick:function(e,t,r,i){let a=(e,t)=>r[e]||r[t]?1:0;if(n.draw(e,t,a(`KeyW`,`ArrowUp`)-a(`KeyS`,`ArrowDown`)+i[1],a(`KeyD`,`ArrowRight`)-a(`KeyA`,`ArrowLeft`)+i[0],a(`KeyR`)-a(`KeyQ`),p),F.classList.contains(`clean`))return;let{metres:o,label:s,target:c}=x(),l=h[c],u=l?`↑↗→↘↓↙←↖`[(Math.round((Math.atan2(l.x-g.x,g.z-l.z)-g.yaw)*4/Math.PI)%8+8)%8]:``;P(`#place`).textContent=m.name+`  ·  `+p.chapter+` / 4`,P(`#goal`).textContent=m.cases[p.chapter]?.[0]||`After the inquiry`,P(`#distance`).textContent=s+(l?`  ·  `+Math.round(o)+` m  `+u:``),P(`#advice`).textContent=o<2.65?`E  ·  Inspect`:l?`Drag to look around  ·  Follow the gold light`:`Return to the road`,P(`#advice`).className=o<2.65?`near`:``,w()},converse:function(e,t,r){n.converse(e,t,y,r)},p:g,store:v}}var te={0:[0,0,0,21],2:[16,0,24,0],7:[37,0,0,39]},L=(e,t)=>te[e]?.[t]||0;function ne(e,t){if(!e)return 1.85;let n=Math.max(0,Math.min(1,(Math.abs(t-e)-8.65)/3.45));return 1.23+.62*n*n*(3-2*n)}function R(e,t,n,r){if(!t||Math.abs(t-n)>10.4)return;let{root:i,silk:a}=e;i.updateMatrixWorld(!0);let o=2.108,s=0,c=0;i.traverseVisible(e=>{if(!e.isMesh||e.material.transparent||e.material.name===`sash`)return;let t=e.matrixWorld.elements,{array:n}=e.geometry.attributes.position,i=t[1]+r*t[2],a=t[5]+r*t[6],o=t[9]+r*t[10],l=t[13]+r*t[14];for(let e=0;e<n.length;e+=3){if(n[e]*i+n[e+1]*a+n[e+2]*o+l>1.24)continue;let r=t[0]*n[e]+t[4]*n[e+1]+t[8]*n[e+2]+t[12];s=Math.min(s,r),c=Math.max(c,r)}}),i.position.x+=Math.max(0,-2.108-s)-Math.max(0,c-o);let l=a.mesh.geometry.attributes.position,u=l.array,d=i.matrix.elements;for(let e=0;e<u.length;e+=3){if(d[1]*u[e]+d[5]*u[e+1]+d[9]*u[e+2]+d[13]+r*(d[2]*u[e]+d[6]*u[e+1]+d[10]*u[e+2]+d[14])>1.24)continue;let t=d[0]*u[e]+d[4]*u[e+1]+d[8]*u[e+2]+i.position.x,n=Math.max(-2.108,Math.min(o,t))-t;u[e]+=n*d[0],u[e+1]+=n*d[4],u[e+2]+=n*d[8]}l.needsUpdate=!0}var re=.52,z=.4,ie=.642,ae=`attached`,oe=1e3,B=1001,se=1002,ce=1003,le=1004,ue=1005,de=1006,fe=1007,pe=1008,me=1009,he=1010,ge=1011,_e=1012,ve=1013,ye=1014,be=1015,xe=1016,Se=1017,Ce=1018,we=1020,Te=35902,V=35899,Ee=1021,et=1022,tt=1023,H=1026,nt=1027,U=1028,rt=1029,W=1030,it=1031,at=1033,ot=33776,st=33777,ct=33778,lt=33779,ut=35840,dt=35841,ft=35842,pt=35843,mt=36196,ht=37492,gt=37496,_t=37488,vt=37489,yt=37490,bt=37491,xt=37808,St=37809,Ct=37810,wt=37811,Tt=37812,Et=37813,en=37814,tn=37815,nn=37816,rn=37817,an=37818,on=37819,sn=37820,cn=37821,ln=36492,un=36494,dn=36495,fn=36283,pn=36284,mn=36285,hn=36286,gn=2300,_n=2301,vn=2302,yn=2303,bn=2400,xn=2401,Sn=2402,Cn=2500,wn=3200,Tn=`srgb`,En=`srgb-linear`,er=`linear`,tr=`srgb`,nr=7680,rr=35044,ir=35048,ar=2e3;function or(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function sr(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function cr(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function lr(){let e=cr(`canvas`);return e.style.display=`block`,e}var ur={};function dr(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function fr(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function G(...e){e=fr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function pr(...e){e=fr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function mr(...e){let t=e.join(` `);t in ur||(ur[t]=!0,G(...e))}function hr(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var gr={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},_r=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},vr=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),yr=1234567,br=Math.PI/180,xr=180/Math.PI;function Sr(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(vr[e&255]+vr[e>>8&255]+vr[e>>16&255]+vr[e>>24&255]+`-`+vr[t&255]+vr[t>>8&255]+`-`+vr[t>>16&15|64]+vr[t>>24&255]+`-`+vr[n&63|128]+vr[n>>8&255]+`-`+vr[n>>16&255]+vr[n>>24&255]+vr[r&255]+vr[r>>8&255]+vr[r>>16&255]+vr[r>>24&255]).toLowerCase()}function Cr(e,t,n){return Math.max(t,Math.min(n,e))}function wr(e,t){return(e%t+t)%t}function Tr(e,t,n){return(1-n)*e+n*t}function Er(e){return 2**Math.floor(Math.log2(e))}function ei(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function ti(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ei(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ni(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ei(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var ri={DEG2RAD:br,RAD2DEG:xr,generateUUID:Sr,clamp:Cr,euclideanModulo:wr,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:Tr,damp:function(e,t,n,r){return Tr(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(wr(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(yr=e);let t=yr+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*br},radToDeg:function(e){return e*xr},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:Er,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:G(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:ni,denormalize:ti},K=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Cr(this.x,e.x,t.x),this.y=Cr(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Cr(this.x,e,t),this.y=Cr(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Cr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Cr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ii=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:G(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Cr(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(oi.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(oi.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Cr(this.x,e.x,t.x),this.y=Cr(this.y,e.y,t.y),this.z=Cr(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Cr(this.x,e,t),this.y=Cr(this.y,e,t),this.z=Cr(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Cr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ai.copy(this).projectOnVector(e),this.sub(ai)}reflect(e){return this.sub(ai.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Cr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ai=new q,oi=new ii,si=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return mr(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ci.makeScale(e,t)),this}rotate(e){return mr(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ci.makeRotation(-e)),this}translate(e,t){return mr(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ci.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ci=new si,li=new si().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ui=new si().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),di=function(){let e={enabled:!0,workingColorSpace:En,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=fi(e.r),e.g=fi(e.g),e.b=fi(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=pi(e.r),e.g=pi(e.g),e.b=pi(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?er:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[En]:{primaries:t,whitePoint:r,transfer:er,toXYZ:li,fromXYZ:ui,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:t,whitePoint:r,transfer:tr,toXYZ:li,fromXYZ:ui,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),e}();function fi(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function pi(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var mi,hi=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mi===void 0&&(mi=cr(`canvas`)),mi.width=e.width,mi.height=e.height;let t=mi.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=mi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=cr(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=fi(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(fi(t[e]/255)*255):t[e]=fi(t[e]);return{data:t,width:e.width,height:e.height}}return G(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},gi=0,_i=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gi++}),this.uuid=Sr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(vi(r[t].image)):e.push(vi(r[t]))}else e=vi(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function vi(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?hi.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(G(`Texture: Unable to serialize Texture.`),{})}var yi=0,bi=new q,xi=class e extends _r{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=B,i=B,a=de,o=pe,s=tt,c=me,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yi++}),this.uuid=Sr(),this.name=``,this.source=new _i(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new si,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bi).x}get height(){return this.source.getSize(bi).y}get depth(){return this.source.getSize(bi).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){G(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?G(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oe:e.x-=Math.floor(e.x);break;case B:e.x=e.x<0?0:1;break;case se:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case oe:e.y-=Math.floor(e.y);break;case B:e.y=e.y<0?0:1;break;case se:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xi.DEFAULT_IMAGE=null,xi.DEFAULT_MAPPING=300,xi.DEFAULT_ANISOTROPY=1;var Si=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Cr(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Cr(this.x,e.x,t.x),this.y=Cr(this.y,e.y,t.y),this.z=Cr(this.z,e.z,t.z),this.w=Cr(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Cr(this.x,e,t),this.y=Cr(this.y,e,t),this.z=Cr(this.z,e,t),this.w=Cr(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Cr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ci=class extends _r{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:de,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Si(0,0,e,t),this.scissorTest=!1,this.viewport=new Si(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new xi({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:de,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new _i(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},wi=class extends Ci{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ti=class extends xi{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ce,this.minFilter=ce,this.wrapR=B,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ei=class extends xi{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ce,this.minFilter=ce,this.wrapR=B,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},J=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ea.setFromMatrixColumn(e,0).length(),i=1/ea.setFromMatrixColumn(e,1).length(),a=1/ea.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(na,e,ra)}lookAt(e,t,n){let r=this.elements;return oa.subVectors(e,t),oa.lengthSq()===0&&(oa.z=1),oa.normalize(),ia.crossVectors(n,oa),ia.lengthSq()===0&&(Math.abs(n.z)===1?oa.x+=1e-4:oa.z+=1e-4,oa.normalize(),ia.crossVectors(n,oa)),ia.normalize(),aa.crossVectors(oa,ia),r[0]=ia.x,r[4]=aa.x,r[8]=oa.x,r[1]=ia.y,r[5]=aa.y,r[9]=oa.y,r[2]=ia.z,r[6]=aa.z,r[10]=oa.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ea.set(r[0],r[1],r[2]).length(),o=ea.set(r[4],r[5],r[6]).length(),s=ea.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ta.copy(this);let c=1/a,l=1/o,u=1/s;return ta.elements[0]*=c,ta.elements[1]*=c,ta.elements[2]*=c,ta.elements[4]*=l,ta.elements[5]*=l,ta.elements[6]*=l,ta.elements[8]*=u,ta.elements[9]*=u,ta.elements[10]*=u,t.setFromRotationMatrix(ta),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ar,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ar,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ea=new q,ta=new J,na=new q(0,0,0),ra=new q(1,1,1),ia=new q,aa=new q,oa=new q,sa=new J,ca=new ii,la=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Cr(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Cr(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Cr(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Cr(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Cr(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Cr(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:G(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return sa.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sa,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ca.setFromEuler(this),this.setFromQuaternion(ca,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};la.DEFAULT_ORDER=`XYZ`;var ua=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},da=0,fa=new q,pa=new ii,ma=new J,ha=new q,ga=new q,_a=new q,va=new ii,ya=new q(1,0,0),ba=new q(0,1,0),xa=new q(0,0,1),Sa={type:`added`},Ca={type:`removed`},wa={type:`childadded`,child:null},Ta={type:`childremoved`,child:null},Ea=!0,eo=!0,to=class e extends _r{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:da++}),this.uuid=Sr(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new q,n=new la,r=new ii,i=new q(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new J},normalMatrix:{value:new si}}),this.matrix=new J,this.matrixWorld=new J,this.matrixAutoUpdate=Ea,this.matrixWorldAutoUpdate=eo,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pa.setFromAxisAngle(e,t),this.quaternion.multiply(pa),this}rotateOnWorldAxis(e,t){return pa.setFromAxisAngle(e,t),this.quaternion.premultiply(pa),this}rotateX(e){return this.rotateOnAxis(ya,e)}rotateY(e){return this.rotateOnAxis(ba,e)}rotateZ(e){return this.rotateOnAxis(xa,e)}translateOnAxis(e,t){return fa.copy(e).applyQuaternion(this.quaternion),this.position.add(fa.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ya,e)}translateY(e){return this.translateOnAxis(ba,e)}translateZ(e){return this.translateOnAxis(xa,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ma.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ha.copy(e):ha.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ma.lookAt(ga,ha,this.up):ma.lookAt(ha,ga,this.up),this.quaternion.setFromRotationMatrix(ma),r&&(ma.extractRotation(r.matrixWorld),pa.setFromRotationMatrix(ma),this.quaternion.premultiply(pa.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(pr(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sa),wa.child=e,this.dispatchEvent(wa),wa.child=null):pr(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ca),Ta.child=e,this.dispatchEvent(Ta),Ta.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ma.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ma.multiply(e.parent.matrixWorld)),e.applyMatrix4(ma),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sa),wa.child=e,this.dispatchEvent(wa),wa.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,e,_a),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,va,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Ea}static set DEFAULT_MATRIX_AUTO_UPDATE(e){mr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Ea=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),eo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){mr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),eo=e}};to.DEFAULT_UP=new q(0,1,0);var no=class extends to{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ro={type:`move`},io=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new no,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new no,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new no,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ro)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new no;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ao={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},oo={h:0,s:0,l:0},so={h:0,s:0,l:0};function co(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Y=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,di.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=di.workingColorSpace){return this.r=e,this.g=t,this.b=n,di.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=di.workingColorSpace){if(e=wr(e,1),t=Cr(t,0,1),n=Cr(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=co(i,r,e+1/3),this.g=co(i,r,e),this.b=co(i,r,e-1/3)}return di.colorSpaceToWorking(this,r),this}setStyle(e,t=Tn){function n(t){t!==void 0&&parseFloat(t)<1&&G(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:G(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);G(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tn){let n=ao[e.toLowerCase()];return n===void 0?G(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fi(e.r),this.g=fi(e.g),this.b=fi(e.b),this}copyLinearToSRGB(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tn){return di.workingToColorSpace(lo.copy(this),e),Math.round(Cr(lo.r*255,0,255))*65536+Math.round(Cr(lo.g*255,0,255))*256+Math.round(Cr(lo.b*255,0,255))}getHexString(e=Tn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=di.workingColorSpace){di.workingToColorSpace(lo.copy(this),t);let n=lo.r,r=lo.g,i=lo.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=di.workingColorSpace){return di.workingToColorSpace(lo.copy(this),t),e.r=lo.r,e.g=lo.g,e.b=lo.b,e}getStyle(e=Tn){di.workingToColorSpace(lo.copy(this),e);let t=lo.r,n=lo.g,r=lo.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(oo),this.setHSL(oo.h+e,oo.s+t,oo.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(oo),e.getHSL(so),oo.s===0&&(oo.h=so.h),so.s===0&&(so.h=oo.h);let n=Tr(oo.h,so.h,t),r=Tr(oo.s,so.s,t),i=Tr(oo.l,so.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},lo=new Y;Y.NAMES=ao;var uo=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new Y(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},fo=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new Y(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},po=class extends to{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new la,this.environmentIntensity=1,this.environmentRotation=new la,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mo=new q,ho=new q,go=new q,_o=new q,vo=new q,yo=new q,bo=new q,xo=new q,So=new q,Co=new q,wo=new Si,To=new Si,Eo=new Si,es=class e{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),mo.subVectors(e,t),r.cross(mo);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){mo.subVectors(r,t),ho.subVectors(n,t),go.subVectors(e,t);let a=mo.dot(mo),o=mo.dot(ho),s=mo.dot(go),c=ho.dot(ho),l=ho.dot(go),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,_o)!==null&&_o.x>=0&&_o.y>=0&&_o.x+_o.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,_o)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,_o.x),s.addScaledVector(a,_o.y),s.addScaledVector(o,_o.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return wo.setScalar(0),To.setScalar(0),Eo.setScalar(0),wo.fromBufferAttribute(e,t),To.fromBufferAttribute(e,n),Eo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(wo,i.x),a.addScaledVector(To,i.y),a.addScaledVector(Eo,i.z),a}static isFrontFacing(e,t,n,r){return mo.subVectors(n,t),ho.subVectors(e,t),mo.cross(ho).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mo.subVectors(this.c,this.b),ho.subVectors(this.a,this.b),mo.cross(ho).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;vo.subVectors(r,n),yo.subVectors(i,n),xo.subVectors(e,n);let s=vo.dot(xo),c=yo.dot(xo);if(s<=0&&c<=0)return t.copy(n);So.subVectors(e,r);let l=vo.dot(So),u=yo.dot(So);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(vo,a);Co.subVectors(e,i);let f=vo.dot(Co),p=yo.dot(Co);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(yo,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return bo.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(bo,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(vo,a).addScaledVector(yo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ts=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(rs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(rs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=rs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,rs):rs.fromBufferAttribute(r,t),rs.applyMatrix4(e.matrixWorld),this.expandByPoint(rs);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),is.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),is.copy(e.boundingBox)),is.applyMatrix4(e.matrixWorld),this.union(is)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,rs),rs.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ds),fs.subVectors(this.max,ds),as.subVectors(e.a,ds),os.subVectors(e.b,ds),ss.subVectors(e.c,ds),!gs(hs,as,os,ss,fs)))return!1;cs.subVectors(os,as),ls.subVectors(ss,os),us.subVectors(as,ss);let t=[0,-cs.z,cs.y,0,-ls.z,ls.y,0,-us.z,us.y,cs.z,0,-cs.x,ls.z,0,-ls.x,us.z,0,-us.x,-cs.y,cs.x,0,-ls.y,ls.x,0,-us.y,us.x,0];return gs(t,as,os,ss,fs)?(ps.crossVectors(cs,ls),t=[ps.x,ps.y,ps.z],gs(t,as,os,ss,fs)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ns)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ns=[new q,new q,new q,new q,new q,new q,new q,new q],rs=new q,is=new ts,as=new q,os=new q,ss=new q,cs=new q,ls=new q,us=new q,ds=new q,fs=new q,ps=new q,ms=new q,hs=[1,0,0,0,1,0,0,0,1];function gs(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ms.fromArray(e,a);let o=i.x*Math.abs(ms.x)+i.y*Math.abs(ms.y)+i.z*Math.abs(ms.z),s=t.dot(ms),c=n.dot(ms),l=r.dot(ms);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var _s=new q,vs=new K,ys=0,bs=class extends _r{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ys++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=rr,this.updateRanges=[],this.gpuType=be,this.version=0,this._normalizationScale=e===void 0?void 0:ei(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vs.fromBufferAttribute(this,t),vs.applyMatrix3(e),this.setXY(t,vs.x,vs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_s.fromBufferAttribute(this,t),_s.applyMatrix3(e),this.setXYZ(t,_s.x,_s.y,_s.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_s.fromBufferAttribute(this,t),_s.applyMatrix4(e),this.setXYZ(t,_s.x,_s.y,_s.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_s.fromBufferAttribute(this,t),_s.applyNormalMatrix(e),this.setXYZ(t,_s.x,_s.y,_s.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_s.fromBufferAttribute(this,t),_s.transformDirection(e),this.setXYZ(t,_s.x,_s.y,_s.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ti(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ni(e,this.array):Math.round(e*t)}},xs=class extends bs{constructor(e,t,n){super(new Uint8Array(e),t,n)}},Ss=class extends bs{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Cs=class extends bs{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ws=class extends bs{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ts=new ts,Es=new q,ec=new q,tc=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Ts.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Es.subVectors(e,this.center);let t=Es.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Es,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ec.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Es.copy(e.center).add(ec)),this.expandByPoint(Es.copy(e.center).sub(ec))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},nc=0,rc=new J,ic=new to,ac=new q,oc=new ts,sc=new ts,cc=new q,lc=new q,uc=new q,dc=class e extends _r{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nc++}),this.uuid=Sr(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(or(e)?Cs:Ss)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new si().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return rc.makeRotationFromQuaternion(e),this.applyMatrix4(rc),this}rotateX(e){return rc.makeRotationX(e),this.applyMatrix4(rc),this}rotateY(e){return rc.makeRotationY(e),this.applyMatrix4(rc),this}rotateZ(e){return rc.makeRotationZ(e),this.applyMatrix4(rc),this}translate(e,t,n){return rc.makeTranslation(e,t,n),this.applyMatrix4(rc),this}scale(e,t,n){return rc.makeScale(e,t,n),this.applyMatrix4(rc),this}lookAt(e){return ic.lookAt(e),ic.updateMatrix(),this.applyMatrix4(ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ac).negate(),this.translate(ac.x,ac.y,ac.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ws(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&G(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ts);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)pr(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];oc.setFromBufferAttribute(n),this.morphTargetsRelative?(lc.addVectors(this.boundingBox.min,oc.min),uc.addVectors(this.boundingBox.max,oc.max),this.boundingBox.expandByPoint(lc),this.boundingBox.expandByPoint(uc)):(this.boundingBox.expandByPoint(oc.min),this.boundingBox.expandByPoint(oc.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pr(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)pr(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new q,1/0);else if(e){let n=this.boundingSphere.center;if(oc.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];sc.setFromBufferAttribute(n),this.morphTargetsRelative?(lc.addVectors(oc.min,sc.min),uc.addVectors(oc.max,sc.max),oc.expandByPoint(lc),oc.expandByPoint(uc)):(oc.expandByPoint(sc.min),oc.expandByPoint(sc.max))}oc.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)cc.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(cc));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)cc.fromBufferAttribute(a,t),o&&(ac.fromBufferAttribute(e,t),cc.add(ac)),r=Math.max(r,n.distanceToSquared(cc))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&pr(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pr(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new bs(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new q,s[e]=new q;let l=new q,u=new q,d=new q,f=new K,p=new K,m=new K,h=new q,g=new q;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new q,b=new q,x=new q,S=new q;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new bs(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new q,i=new q,a=new q,o=new q,s=new q,c=new q,l=new q,u=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)cc.fromBufferAttribute(e,t),cc.normalize(),e.setXYZ(t,cc.x,cc.y,cc.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new bs(a,r,i)}if(this.index===null)return G(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},fc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=rr,this.updateRanges=[],this.version=0,this.uuid=Sr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function pc(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Sr()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var mc=new q,hc=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:ei(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mc.fromBufferAttribute(this,t),mc.applyMatrix4(e),this.setXYZ(t,mc.x,mc.y,mc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mc.fromBufferAttribute(this,t),mc.applyNormalMatrix(e),this.setXYZ(t,mc.x,mc.y,mc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mc.fromBufferAttribute(this,t),mc.transformDirection(e),this.setXYZ(t,mc.x,mc.y,mc.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){dr(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new bs(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){dr(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?ti(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ni(e,this.data.array):Math.round(e*t)}},gc=new q,_c=new q,vc=new si,yc=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=gc.subVectors(n,t).cross(_c.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(gc),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vc.getNormalMatrix(e),r=this.coplanarPoint(gc).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},bc=0,xc=class extends _r{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bc++}),this.uuid=Sr(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Y(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nr,this.stencilZFail=nr,this.stencilZPass=nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){G(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?G(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Y().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new yc().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new K().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new K().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Sc=class extends xc{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new Y(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cc,wc=new q,Tc=new q,Ec=new q,el=new K,tl=new K,nl=new J,rl=new q,il=new q,al=new q,ol=new K,sl=new K,cl=new K,ll=class extends to{constructor(e=new Sc){if(super(),this.isSprite=!0,this.type=`Sprite`,Cc===void 0){Cc=new dc;let e=new fc(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Cc.setIndex([0,1,2,0,2,3]),Cc.setAttribute(`position`,new hc(e,3,0,!1)),Cc.setAttribute(`uv`,new hc(e,2,3,!1))}this.geometry=Cc,this.material=e,this.center=new K(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&pr(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Tc.setFromMatrixScale(this.matrixWorld),nl.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ec.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Tc.multiplyScalar(-Ec.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ul(rl.set(-.5,-.5,0),Ec,a,Tc,r,i),ul(il.set(.5,-.5,0),Ec,a,Tc,r,i),ul(al.set(.5,.5,0),Ec,a,Tc,r,i),ol.set(0,0),sl.set(1,0),cl.set(1,1);let o=e.ray.intersectTriangle(rl,il,al,!1,wc);if(o===null&&(ul(il.set(-.5,.5,0),Ec,a,Tc,r,i),sl.set(0,1),(o=e.ray.intersectTriangle(rl,al,il,!1,wc))===null))return;let s=e.ray.origin.distanceTo(wc);s<e.near||s>e.far||t.push({distance:s,point:wc.clone(),uv:es.getInterpolation(wc,rl,il,al,ol,sl,cl,new K),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ul(e,t,n,r,i,a){el.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?tl.copy(el):(tl.x=a*el.x-i*el.y,tl.y=i*el.x+a*el.y),e.copy(t),e.x+=tl.x,e.y+=tl.y,e.applyMatrix4(nl)}var dl=new q,fl=new q,pl=new q,ml=new q,hl=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,dl)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=dl.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(dl.copy(this.origin).addScaledVector(this.direction,t),dl.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){fl.copy(e).add(t).multiplyScalar(.5),pl.copy(t).sub(e).normalize(),ml.copy(this.origin).sub(fl);let i=e.distanceTo(t)*.5,a=-this.direction.dot(pl),o=ml.dot(this.direction),s=-ml.dot(pl),c=ml.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(fl).addScaledVector(pl,d),f}intersectSphere(e,t){if(e.radius<0)return null;dl.subVectors(e.center,this.origin);let n=dl.dot(this.direction),r=dl.dot(dl)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,dl)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,ee=T-P*D,te=E-F*D,L=O-P*A,ne=k-F*A,R=j-P*N,re=M-F*N,z=R*ne-re*L,ie=ee*re-te*R,ae=L*te-ne*ee;if(r){if(z<0||ie<0||ae<0)return null}else if((z<0||ie<0||ae<0)&&(z>0||ie>0||ae>0))return null;let oe=z+ie+ae;if(oe===0)return null;let B=I*(z*D+ie*A+ae*N);return(oe>0?B<0:B>0)?null:this.at(B/oe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gl=class extends xc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new la,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_l=new J,vl=new hl,yl=new tc,bl=new q,xl=new q,Sl=new q,Cl=new q,wl=new q,Tl=new q,El=new q,eu=new K,tu=new K,nu=new K,ru=new Si,iu=new Si,au=new q,ou=new q,su=class extends to{constructor(e=new dc,t=new gl){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){iu.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ru.fromBufferAttribute(a[e],t),o?iu.addScaledVector(ru,r):iu.addScaledVector(ru.sub(n),r))}n.add(iu)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(i),vl.copy(e.ray).recast(e.near),yl.containsPoint(vl.origin)===!1&&(vl.intersectSphere(yl,bl)===null||vl.origin.distanceToSquared(bl)>(e.far-e.near)**2)||(_l.copy(i).invert(),vl.copy(e.ray).applyMatrix4(_l),(n.boundingBox===null||vl.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,vl)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=lu(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=lu(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=lu(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=lu(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function cu(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ou.copy(s),ou.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ou);return c<n.near||c>n.far?null:{distance:c,point:ou.clone(),object:e}}function lu(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,xl),e.getVertexAttribute(`position`,c,Sl),e.getVertexAttribute(`position`,l,Cl);let u=cu(e,t,n,r,xl,Sl,Cl,au);if(u){let t=new q;es.getBarycoord(au,xl,Sl,Cl,t),i&&(e.getVertexAttribute(`uv`,s,eu),e.getVertexAttribute(`uv`,c,tu),e.getVertexAttribute(`uv`,l,nu),u.uv=new K().addScaledVector(eu,t.x).addScaledVector(tu,t.y).addScaledVector(nu,t.z)),a&&(e.getVertexAttribute(`uv1`,s,eu),e.getVertexAttribute(`uv1`,c,tu),e.getVertexAttribute(`uv1`,l,nu),u.uv1=new K().addScaledVector(eu,t.x).addScaledVector(tu,t.y).addScaledVector(nu,t.z)),o&&(e.getVertexAttribute(`normal`,s,wl),e.getVertexAttribute(`normal`,c,Tl),e.getVertexAttribute(`normal`,l,El),u.normal=new q().addScaledVector(wl,t.x).addScaledVector(Tl,t.y).addScaledVector(El,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new q,materialIndex:0};es.getNormal(xl,Sl,Cl,n.normal),u.face=n,u.barycoord=t}return u}var uu=new Si,du=new Si,fu=new Si,pu=new Si,mu=new Si,hu=new q,gu=new tc,_u=new J,vu=new hl,yu=class extends su{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=ae,this.bindMatrix=new J,this.bindMatrixInverse=new J,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ts),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,hu),this.boundingBox.expandByPoint(hu)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new tc),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,hu),this.boundingSphere.expandByPoint(hu)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gu.copy(this.boundingSphere),gu.applyMatrix4(r),e.ray.intersectsSphere(gu)!==!1&&(_u.copy(r).invert(),vu.copy(e.ray).applyMatrix4(_u),this.boundingBox===null||vu.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,vu))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(mu.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,mu),n.x=mu.x,n.y=mu.y,n.z=mu.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Si,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():G(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;du.fromBufferAttribute(r.attributes.skinIndex,e),fu.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(uu.copy(t),t.set(0,0,0,0)):(uu.set(t.x,t.y,t.z,1),t.set(0,0,0)),uu.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=fu.getComponent(e);if(r!==0){let i=du.getComponent(e);pu.copy(uu).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(pu,r)}}return t.isVector4&&(t.w=uu.w),t.applyMatrix4(this.bindMatrixInverse)}},bu=class extends to{constructor(){super(),this.isBone=!0,this.type=`Bone`}},xu=class extends xi{constructor(e=null,t=1,n=1,r,i,a,o,s,c=ce,l=ce,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Su=new J,Cu=new J,wu=class e{constructor(e=[],t=[]){this.uuid=Sr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){G(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new J)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new J;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Cu;Su.multiplyMatrices(i,t[r]),Su.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new xu(t,e,e,tt,be);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(G(`Skeleton: No bone found with UUID:`,r),i=new bu),this.bones.push(i),this.boneInverses.push(new J().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Tu=class extends bs{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Eu=new J,ed=new J,td=[],nd=new ts,rd=new J,id=new su,ad=new tc,od=class extends su{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Tu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,rd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ts),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Eu),nd.copy(e.boundingBox).applyMatrix4(Eu),this.boundingBox.union(nd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new tc),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Eu),ad.copy(e.boundingSphere).applyMatrix4(Eu),this.boundingSphere.union(ad)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(id.geometry=this.geometry,id.material=this.material,id.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ad.copy(this.boundingSphere),ad.applyMatrix4(n),e.ray.intersectsSphere(ad)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Eu),ed.multiplyMatrices(n,Eu),id.matrixWorld=ed,id.raycast(e,td);for(let e=0,n=td.length;e<n;e++){let n=td[e];n.instanceId=i,n.object=this,t.push(n)}td.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Tu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new xu(new Float32Array(r*this.count),r,this.count,U,be));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},sd=new tc,cd=new K(.5,.5),ld=new q,ud=class{constructor(e=new yc,t=new yc,n=new yc,r=new yc,i=new yc,a=new yc){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ar,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sd.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),sd.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sd)}intersectsSprite(e){return sd.center.set(0,0,0),sd.radius=.7071067811865476+cd.distanceTo(e.center),sd.applyMatrix4(e.matrixWorld),this.intersectsSphere(sd)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ld.x=r.normal.x>0?e.max.x:e.min.x,ld.y=r.normal.y>0?e.max.y:e.min.y,ld.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ld)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},dd=new J,fd=class e{constructor(){this.coordinateSystem=ar,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];dd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ud),n[e].setFromProjectionMatrix(dd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ud),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},pd=class extends xc{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},md=new q,hd=new q,gd=new J,_d=new hl,vd=new tc,yd=new q,bd=new q,xd=class extends to{constructor(e=new dc,t=new pd){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)md.fromBufferAttribute(t,e-1),hd.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=md.distanceTo(hd);e.setAttribute(`lineDistance`,new ws(n,1))}else G(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vd.copy(n.boundingSphere),vd.applyMatrix4(r),vd.radius+=i,e.ray.intersectsSphere(vd)===!1)return;gd.copy(r).invert(),_d.copy(e.ray).applyMatrix4(gd);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Sd(this,e,_d,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Sd(this,e,_d,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Sd(this,e,_d,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Sd(this,e,_d,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Sd(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(md.fromBufferAttribute(s,i),hd.fromBufferAttribute(s,a),n.distanceSqToSegment(md,hd,yd,bd)>r)return;yd.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(yd);if(!(c<t.near||c>t.far))return{distance:c,point:bd.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Cd=new q,wd=new q,Td=class extends xd{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Cd.fromBufferAttribute(t,e),wd.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Cd.distanceTo(wd);e.setAttribute(`lineDistance`,new ws(n,1))}else G(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Ed=class extends xd{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},ef=class extends xc{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Y(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},tf=new J,nf=new hl,rf=new tc,af=new q,of=class extends to{constructor(e=new dc,t=new ef){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rf.copy(n.boundingSphere),rf.applyMatrix4(r),rf.radius+=i,e.ray.intersectsSphere(rf)===!1)return;tf.copy(r).invert(),nf.copy(e.ray).applyMatrix4(tf);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);af.fromBufferAttribute(l,n),sf(af,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)af.fromBufferAttribute(l,a),sf(af,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function sf(e,t,n,r,i,a,o){let s=nf.distanceSqToPoint(e);if(s<n){let n=new q;nf.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var cf=class extends xi{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},lf=class extends xi{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},uf=class extends xi{constructor(e,t,n=ye,r,i,a,o=ce,s=ce,c,l=H,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _i(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},df=class extends uf{constructor(e,t=ye,n=301,r,i,a=ce,o=ce,s,c=H){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ff=class extends xi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},pf=class e extends dc{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ws(c,3)),this.setAttribute(`normal`,new ws(l,3)),this.setAttribute(`uv`,new ws(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new q;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},mf=class e extends dc{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new q,l=new K;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new ws(a,3)),this.setAttribute(`normal`,new ws(o,3)),this.setAttribute(`uv`,new ws(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},hf=class e extends dc{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new q,_=new q,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new ws(u,3)),this.setAttribute(`normal`,new ws(d,3)),this.setAttribute(`uv`,new ws(f,2));function _(n){let i=p,a=new K,m=new q,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gf=class e extends dc{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new q,r=new q,i=new q;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new q;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new q;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new ws(i,3)),this.setAttribute(`normal`,new ws(i.slice(),3)),this.setAttribute(`uv`,new ws(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new q,t=new q,n=new q,r=new q,o=new K,s=new K,c=new K;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},_f=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){G(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new K:new q);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new q,r=[],i=[],a=[],o=new q,s=new J;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new q)}i[0]=new q,a[0]=new q;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(Cr(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(Cr(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function vf(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var yf=new q,bf=new q,xf=new vf,Sf=new vf,Cf=new vf,wf=class extends _f{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new q){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(bf.subVectors(r[0],r[1]).add(r[0]),c=bf);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(yf.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=yf),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),xf.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Sf.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Cf.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(xf.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Sf.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Cf.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(xf.calc(s),Sf.calc(s),Cf.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new q().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},Tf=class e extends gf{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ef=class e extends gf{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ep=class e extends dc{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ws(p,3)),this.setAttribute(`normal`,new ws(m,3)),this.setAttribute(`uv`,new ws(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},tp=class e extends dc{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new q,d=new q,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ws(p,3)),this.setAttribute(`normal`,new ws(m,3)),this.setAttribute(`uv`,new ws(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function np(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ip(i))i.isRenderTargetTexture?(G(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ip(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function rp(e){let t={};for(let n=0;n<e.length;n++){let r=np(e[n]);for(let e in r)t[e]=r[e]}return t}function ip(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ap(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function op(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:di.workingColorSpace}var sp={clone:np,merge:rp},cp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,up=class extends xc{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cp,this.fragmentShader=lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=np(e.uniforms),this.uniformsGroups=ap(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Y().setHex(r.value);break;case`v2`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Si().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new si().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new J().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},dp=class extends up{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},fp=class extends xc{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Y(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new la,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pp=class extends fp{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new K(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Y(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Y(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Y(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Cr(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return mr(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){mr(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},mp=class extends xc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=wn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},hp=class extends xc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function _p(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function vp(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function yp(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function bp(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var xp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Sp=class extends xp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bn,endingEnd:bn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case xn:i=e,o=2*t-n;break;case Sn:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case xn:a=e,s=2*n-t;break;case Sn:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Cp=class extends xp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},wp=class extends xp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Tp=class extends xp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=tm(n,t,g,y,r);i[p]=Ep(x,o,_,b,m)}return i}};function Ep(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function em(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function tm(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Ep(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=em(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var nm=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=gp(t,this.TimeBufferType),this.values=gp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:gp(e.times,Array),values:gp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),_p(e.settings)&&(n.settings={inTangents:gp(e.settings.inTangents,Array),outTangents:gp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Tp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case gn:t=this.InterpolantFactoryMethodDiscrete;break;case _n:t=this.InterpolantFactoryMethodLinear;break;case vn:t=this.InterpolantFactoryMethodSmooth;break;case yn:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return G(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gn;case this.InterpolantFactoryMethodLinear:return _n;case this.InterpolantFactoryMethodSmooth:return vn;case this.InterpolantFactoryMethodBezier:return yn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;_p(this.settings)&&(rm(this.settings.inTangents,e),rm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;_p(this.settings)&&(im(this.settings.inTangents,e),im(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(pr(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(pr(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){pr(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){pr(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&sr(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){pr(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===vn,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,_p(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function rm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function im(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}nm.prototype.ValueTypeName=``,nm.prototype.TimeBufferType=Float32Array,nm.prototype.ValueBufferType=Float32Array,nm.prototype.DefaultInterpolation=_n;var am=class extends nm{constructor(e,t,n){super(e,t,n)}};am.prototype.ValueTypeName=`bool`,am.prototype.ValueBufferType=Array,am.prototype.DefaultInterpolation=gn,am.prototype.InterpolantFactoryMethodLinear=void 0,am.prototype.InterpolantFactoryMethodSmooth=void 0;var om=class extends nm{constructor(e,t,n,r){super(e,t,n,r)}};om.prototype.ValueTypeName=`color`;var sm=class extends nm{constructor(e,t,n,r){super(e,t,n,r)}};sm.prototype.ValueTypeName=`number`;var cm=class extends xp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ii.slerpFlat(i,0,a,c-o,a,c,s);return i}},lm=class extends nm{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new cm(this.times,this.values,this.getValueSize(),e)}};lm.prototype.ValueTypeName=`quaternion`,lm.prototype.InterpolantFactoryMethodSmooth=void 0;var um=class extends nm{constructor(e,t,n){super(e,t,n)}};um.prototype.ValueTypeName=`string`,um.prototype.ValueBufferType=Array,um.prototype.DefaultInterpolation=gn,um.prototype.InterpolantFactoryMethodLinear=void 0,um.prototype.InterpolantFactoryMethodSmooth=void 0;var dm=class extends nm{constructor(e,t,n,r){super(e,t,n,r)}};dm.prototype.ValueTypeName=`vector`;var fm=class{constructor(e=``,t=-1,n=[],r=Cn){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Sr(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(mm(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(nm.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=vp(o);o=yp(o,1,c),s=yp(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new sm(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function pm(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return sm;case`vector`:case`vector2`:case`vector3`:case`vector4`:return dm;case`color`:return om;case`quaternion`:return lm;case`bool`:case`boolean`:return am;case`string`:return um}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function mm(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=pm(e.type),n;if(e.times===void 0){let t=[],n=[];bp(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),_p(e.settings)&&(n.settings={inTangents:gp(e.settings.inTangents,Float32Array),outTangents:gp(e.settings.outTangents,Float32Array)}),n}var hm={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(gm(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!gm(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function gm(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var _m=class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},vm=new _m,ym=class{constructor(e){this.manager=e===void 0?vm:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ym.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var bm={},xm=class extends Error{constructor(e,t){super(e),this.response=t}},Sm=class extends ym{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=hm.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(bm[e]!==void 0){bm[e].push({onLoad:t,onProgress:n,onError:r});return}bm[e]=[],bm[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&G(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=bm[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new xm(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{hm.add(`file:${e}`,t);let n=bm[e];delete bm[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=bm[e];if(n===void 0)throw this.manager.itemError(e),t;delete bm[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Cm=new WeakMap,wm=class extends ym{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=hm.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Cm.get(a);e===void 0&&(e=[],Cm.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=cr(`img`);function s(){l(),t&&t(this);let n=Cm.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Cm.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),hm.remove(`image:${e}`);let n=Cm.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Cm.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),hm.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Tm=class extends ym{constructor(e){super(e)}load(e,t,n,r){let i=new xi,a=new wm(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Em=class extends to{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Y(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},eh=class extends Em{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(to.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Y(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},th=new J,nh=new q,rh=new q,ih=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K(512,512),this.mapType=me,this.map=null,this.mapPass=null,this.matrix=new J,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ud,this._frameExtents=new K(1,1),this._viewportCount=1,this._viewports=[new Si(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;nh.setFromMatrixPosition(e.matrixWorld),t.position.copy(nh),rh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){th.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(th,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(th)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ah=new q,oh=new ii,sh=new q,ch=class extends to{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new J,this.projectionMatrix=new J,this.projectionMatrixInverse=new J,this.coordinateSystem=ar,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ah,oh,sh),sh.x===1&&sh.y===1&&sh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ah,oh,sh.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ah,oh,sh),sh.x===1&&sh.y===1&&sh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ah,oh,sh.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},lh=new q,uh=new K,dh=new K,fh=class extends ch{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(br*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xr*2*Math.atan(Math.tan(br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){lh.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(lh.x,lh.y).multiplyScalar(-e/lh.z),lh.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(lh.x,lh.y).multiplyScalar(-e/lh.z)}getViewSize(e,t){return this.getViewBounds(e,uh,dh),t.subVectors(dh,uh)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(br*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ph=class extends ih{constructor(){super(new fh(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=xr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},mh=class extends Em{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(to.DEFAULT_UP),this.updateMatrix(),this.target=new to,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new ph}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},hh=class extends ih{constructor(){super(new fh(90,1,.5,500)),this.isPointLightShadow=!0}},gh=class extends Em{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new hh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},_h=class extends ch{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vh=class extends ih{constructor(){super(new _h(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yh=class extends Em{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(to.DEFAULT_UP),this.updateMatrix(),this.target=new to,this.shadow=new vh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},bh=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},xh=new WeakMap,Sh=class extends ym{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&G(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&G(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=hm.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{xh.has(a)===!0?(r&&r(xh.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return hm.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),xh.set(s,t),hm.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});hm.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Ch=-90,wh=1,Th=class extends to{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new fh(Ch,wh,e,t);r.layers=this.layers,this.add(r);let i=new fh(Ch,wh,e,t);i.layers=this.layers,this.add(i);let a=new fh(Ch,wh,e,t);a.layers=this.layers,this.add(a);let o=new fh(Ch,wh,e,t);o.layers=this.layers,this.add(o);let s=new fh(Ch,wh,e,t);s.layers=this.layers,this.add(s);let c=new fh(Ch,wh,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Eh=class extends fh{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},eg=RegExp(`[\\[\\]\\.:\\/]`,`g`),tg=`[^\\[\\]\\.:\\/]`,ng=`((?:WC+[\\/:])*)`.replace(`WC`,tg),rg=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,tg),ig=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,tg),ag=RegExp(`^`+ng+`([^\\[\\]:\\/]+)?`+rg+ig+`$`),og=[`material`,`materials`,`bones`,`map`],sg=[`__proto__`,`constructor`,`prototype`],cg=class{constructor(e,t,n){let r=n||lg.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},lg=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(eg,``)}static parseTrackName(e){let t=ag.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);og.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){G(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(sg.includes(r)||sg.includes(n.objectIndex)||sg.includes(i)||sg.includes(a)){pr(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){pr(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){pr(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){pr(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){pr(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){pr(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){pr(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){pr(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){pr(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){pr(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){pr(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){pr(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lg.Composite=cg,lg.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},lg.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},lg.prototype.GetterByBindingType=[lg.prototype._getValue_direct,lg.prototype._getValue_array,lg.prototype._getValue_arrayElement,lg.prototype._getValue_toArray],lg.prototype.SetterByBindingTypeAndVersioning=[[lg.prototype._setValue_direct,lg.prototype._setValue_direct_setNeedsUpdate,lg.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lg.prototype._setValue_array,lg.prototype._setValue_array_setNeedsUpdate,lg.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lg.prototype._setValue_arrayElement,lg.prototype._setValue_arrayElement_setNeedsUpdate,lg.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lg.prototype._setValue_fromArray,lg.prototype._setValue_fromArray_setNeedsUpdate,lg.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};var ug=new q,dg=new q,fg=new q,pg=new q,mg=new q,hg=new q,gg=new q,_g=class{constructor(e=new q,t=new q){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){ug.subVectors(e,this.start),dg.subVectors(this.end,this.start);let n=dg.dot(dg);if(n===0)return 0;let r=dg.dot(ug)/n;return t&&(r=Cr(r,0,1)),r}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=hg,n=gg){let r=1e-8*1e-8,i,a,o=this.start,s=e.start,c=this.end,l=e.end;fg.subVectors(c,o),pg.subVectors(l,s),mg.subVectors(o,s);let u=fg.dot(fg),d=pg.dot(pg),f=pg.dot(mg);if(u<=r&&d<=r)return t.copy(o),n.copy(s),t.distanceToSquared(n);if(u<=r)i=0,a=f/d,a=Cr(a,0,1);else{let e=fg.dot(mg);if(d<=r)a=0,i=Cr(-e/u,0,1);else{let t=fg.dot(pg),n=u*d-t*t;i=n===0?0:Cr((t*f-e*d)/n,0,1),(a=(t*i+f)/d)<0?(a=0,i=Cr(-e/u,0,1)):a>1&&(a=1,i=Cr((t-e)/u,0,1))}}return t.copy(o).addScaledVector(fg,i),n.copy(s).addScaledVector(pg,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function vg(e,t,n,r){let i=yg(r);switch(n){case Ee:return e*t;case U:case rt:return e*t/i.components*i.byteLength;case W:case it:return e*t*2/i.components*i.byteLength;case et:return e*t*3/i.components*i.byteLength;case tt:case at:return e*t*4/i.components*i.byteLength;case ot:case st:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ct:case lt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case dt:case pt:return Math.max(e,16)*Math.max(t,8)/4;case ut:case ft:return Math.max(e,8)*Math.max(t,8)/2;case mt:case ht:case _t:case vt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case gt:case yt:case bt:case xt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case St:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ct:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case wt:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Tt:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Et:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case en:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case tn:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case nn:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case rn:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case an:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case on:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case sn:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case cn:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ln:case un:case dn:return Math.ceil(e/4)*Math.ceil(t/4)*16;case fn:case pn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case mn:case hn:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function yg(e){switch(e){case me:case he:return{byteLength:1,components:1};case _e:case ge:case xe:return{byteLength:2,components:1};case Se:case Ce:return{byteLength:2,components:4};case ye:case ve:case be:return{byteLength:4,components:1};case Te:case V:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?G(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function bg(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function xg(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var Sg={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Cg=class extends wi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new cf(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new pf(5,5,5),i=new up({name:`CubemapFromEquirect`,uniforms:np(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new su(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=de),new Th(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},wg=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Th(1,10,null),this._boxMesh=new su(new pf(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=t_(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=e_(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=t_(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=e_(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Tg(e,t,n){return new Cg(e,{minFilter:pe,generateMipmaps:t,type:xe,colorSpace:En,depthBuffer:n})}function Eg(e,t,n){return new up({name:e,uniforms:t,vertexShader:Sg.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function e_(e){return Eg(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function t_(e){return Eg(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var n_=256,r_=256,i_=512,a_=class{constructor(e){this._cubeMapGenerator=new wg(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(Er(6/i),16),n_),o=Math.min(2*a,r_),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Tg(a,!1,!1),n.texture.minFilter=de);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=o_());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Er(n),r_),i_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Tg(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function o_(){return Eg(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var X={common:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new si},alphaMap:{value:null},alphaMapTransform:{value:new si},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new si}},envmap:{envMap:{value:null},envMapRotation:{value:new si},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new si}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new si}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new si},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new si},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new si},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new si}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new si}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new si}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new si},alphaTest:{value:0},uvTransform:{value:new si}},sprite:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new si},alphaMap:{value:null},alphaMapTransform:{value:new si},alphaTest:{value:0}}},s_={basic:{uniforms:rp([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Sg.meshbasic_vert,fragmentShader:Sg.meshbasic_frag},lambert:{uniforms:rp([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new Y(0)},envMapIntensity:{value:1}}]),vertexShader:Sg.meshlambert_vert,fragmentShader:Sg.meshlambert_frag},phong:{uniforms:rp([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Sg.meshphong_vert,fragmentShader:Sg.meshphong_frag},standard:{uniforms:rp([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Sg.meshphysical_vert,fragmentShader:Sg.meshphysical_frag},toon:{uniforms:rp([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new Y(0)}}]),vertexShader:Sg.meshtoon_vert,fragmentShader:Sg.meshtoon_frag},matcap:{uniforms:rp([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Sg.meshmatcap_vert,fragmentShader:Sg.meshmatcap_frag},points:{uniforms:rp([X.points,X.fog]),vertexShader:Sg.points_vert,fragmentShader:Sg.points_frag},dashed:{uniforms:rp([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Sg.linedashed_vert,fragmentShader:Sg.linedashed_frag},depth:{uniforms:rp([X.common,X.displacementmap]),vertexShader:Sg.depth_vert,fragmentShader:Sg.depth_frag},normal:{uniforms:rp([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Sg.meshnormal_vert,fragmentShader:Sg.meshnormal_frag},sprite:{uniforms:rp([X.sprite,X.fog]),vertexShader:Sg.sprite_vert,fragmentShader:Sg.sprite_frag},background:{uniforms:{uvTransform:{value:new si},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Sg.background_vert,fragmentShader:Sg.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new si}},vertexShader:Sg.backgroundCube_vert,fragmentShader:Sg.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Sg.cube_vert,fragmentShader:Sg.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Sg.equirect_vert,fragmentShader:Sg.equirect_frag},distance:{uniforms:rp([X.common,X.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Sg.distance_vert,fragmentShader:Sg.distance_frag},shadow:{uniforms:rp([X.lights,X.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:Sg.shadow_vert,fragmentShader:Sg.shadow_frag}};s_.physical={uniforms:rp([s_.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new si},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new si},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new si},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new si},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new si},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new si},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new si},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new si},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new si},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new si},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new si},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new si},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new si}}]),vertexShader:Sg.meshphysical_vert,fragmentShader:Sg.meshphysical_frag};var c_={r:0,b:0,g:0},l_=new J,u_=new si;u_.set(-1,0,0,0,1,0,0,0,1);function d_(e,t,n,r,i,a){let o=new Y(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new a_(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(c_,op(e)),n.buffers.color.setClear(c_.r,c_.g,c_.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new su(new pf(1,1,1),new up({name:`BackgroundCubeMaterial`,uniforms:np(s_.backgroundCube.uniforms),vertexShader:s_.backgroundCube.vertexShader,fragmentShader:s_.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(l_.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(u_),l.material.toneMapped=di.getTransfer(i.colorSpace)!==tr,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new su(new ep(2,2),new up({name:`BackgroundMaterial`,uniforms:np(s_.background.uniforms),vertexShader:s_.background.vertexShader,fragmentShader:s_.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=di.getTransfer(i.colorSpace)!==tr,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function f_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function p_(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function m_(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(G(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&G(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&G(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function h_(e){let t=this,n=null,r=0,i=!1,a=!1,o=new yc,s=new si,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var g_=256,__=3,v_=20,y_=256,b_=16,x_=3,S_=new q,C_=new Y,w_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wg(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=S_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(C_));let h=new Th(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(g_,Er(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?g_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Tg(e,!1,!1),n=Math.log2(e)-__;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Tg(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=T_(),this._integrationMaterial=E_());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/b_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-x_)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(y_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=e1());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function T_(){return Eg(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${y_}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function E_(){return Eg(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:b_}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function e1(){return Eg(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${v_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function t1(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Cg(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new w_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new w_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function n1(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&mr(`WebGLRenderer: `+e+` extension not supported.`),t}}}function r1(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Cs:Ss)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function i1(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function a1(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:pr(`WebGLInfo: Unknown draw mode:`,r)}}}}function o1(e,t,n){let r=new WeakMap,i=new Si;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Ti(h,p,m,u);g.type=be,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new K(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function s1(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var c1={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function l1(e,t,n,r,i,a){let o=new wi(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new dc;u.setAttribute(`position`,new ws([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ws([0,2,0,0,2,0],2));let d=new dp({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new su(u,d),p=new _h(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new wi(t,n,{type:xe,depthBuffer:!1,stencilBuffer:!1}),c=new wi(t,n,{type:xe,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new uf(t,n),a===!0&&(l.format=nt,l.type=we)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},di.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=c1[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var u1=new xi,d1=new uf(1,1),f1=new df(1),p1=new Ti,m1=new Ei,h1=new cf,g1=[],_1=[],v1=new Float32Array(16),y1=new Float32Array(9),b1=new Float32Array(4);function x1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=g1[i];if(a===void 0&&(a=new Float32Array(i),g1[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function S1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function C1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function w1(e,t){let n=_1[t];n===void 0&&(n=new Int32Array(t),_1[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function T1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function E1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(S1(n,t))return;e.uniform2fv(this.addr,t),C1(n,t)}}function e0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(S1(n,t))return;e.uniform3fv(this.addr,t),C1(n,t)}}function t0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(S1(n,t))return;e.uniform4fv(this.addr,t),C1(n,t)}}function n0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(S1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),C1(n,t)}else{if(S1(n,r))return;b1.set(r),e.uniformMatrix2fv(this.addr,!1,b1),C1(n,r)}}function r0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(S1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),C1(n,t)}else{if(S1(n,r))return;y1.set(r),e.uniformMatrix3fv(this.addr,!1,y1),C1(n,r)}}function i0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(S1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),C1(n,t)}else{if(S1(n,r))return;v1.set(r),e.uniformMatrix4fv(this.addr,!1,v1),C1(n,r)}}function a0(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function o0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(S1(n,t))return;e.uniform2iv(this.addr,t),C1(n,t)}}function s0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(S1(n,t))return;e.uniform3iv(this.addr,t),C1(n,t)}}function c0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(S1(n,t))return;e.uniform4iv(this.addr,t),C1(n,t)}}function l0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function u0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(S1(n,t))return;e.uniform2uiv(this.addr,t),C1(n,t)}}function d0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(S1(n,t))return;e.uniform3uiv(this.addr,t),C1(n,t)}}function f0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(S1(n,t))return;e.uniform4uiv(this.addr,t),C1(n,t)}}function p0(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function m0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?p0(d1):u1,n.setTexture2D(t||a,i)}function h0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||m1,i)}function g0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?p0(f1):h1,n.setTextureCube(t||a,i)}function _0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||p1,i)}function v0(e){switch(e){case 5126:return T1;case 35664:return E1;case 35665:return e0;case 35666:return t0;case 35674:return n0;case 35675:return r0;case 35676:return i0;case 5124:case 35670:return a0;case 35667:case 35671:return o0;case 35668:case 35672:return s0;case 35669:case 35673:return c0;case 5125:return l0;case 36294:return u0;case 36295:return d0;case 36296:return f0;case 35678:case 36198:case 36298:case 36306:case 35682:return m0;case 35679:case 36299:case 36307:return h0;case 35680:case 36300:case 36308:case 36293:return g0;case 36289:case 36303:case 36311:case 36292:return _0}}function y0(e,t){e.uniform1fv(this.addr,t)}function b0(e,t){let n=x1(t,this.size,2);e.uniform2fv(this.addr,n)}function x0(e,t){let n=x1(t,this.size,3);e.uniform3fv(this.addr,n)}function S0(e,t){let n=x1(t,this.size,4);e.uniform4fv(this.addr,n)}function C0(e,t){let n=x1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function w0(e,t){let n=x1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function T0(e,t){let n=x1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function E0(e,t){e.uniform1iv(this.addr,t)}function ev(e,t){e.uniform2iv(this.addr,t)}function tv(e,t){e.uniform3iv(this.addr,t)}function nv(e,t){e.uniform4iv(this.addr,t)}function rv(e,t){e.uniform1uiv(this.addr,t)}function iv(e,t){e.uniform2uiv(this.addr,t)}function av(e,t){e.uniform3uiv(this.addr,t)}function ov(e,t){e.uniform4uiv(this.addr,t)}function sv(e,t,n){let r=this.cache,i=t.length,a=w1(n,i),o;S1(r,a)||(e.uniform1iv(this.addr,a),C1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?p0(d1):u1;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function cv(e,t,n){let r=this.cache,i=t.length,a=w1(n,i);S1(r,a)||(e.uniform1iv(this.addr,a),C1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||m1,a[e])}function lv(e,t,n){let r=this.cache,i=t.length,a=w1(n,i),o;S1(r,a)||(e.uniform1iv(this.addr,a),C1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?p0(f1):h1;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function uv(e,t,n){let r=this.cache,i=t.length,a=w1(n,i);S1(r,a)||(e.uniform1iv(this.addr,a),C1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||p1,a[e])}function dv(e){switch(e){case 5126:return y0;case 35664:return b0;case 35665:return x0;case 35666:return S0;case 35674:return C0;case 35675:return w0;case 35676:return T0;case 5124:case 35670:return E0;case 35667:case 35671:return ev;case 35668:case 35672:return tv;case 35669:case 35673:return nv;case 5125:return rv;case 36294:return iv;case 36295:return av;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return sv;case 35679:case 36299:case 36307:return cv;case 35680:case 36300:case 36308:case 36293:return lv;case 36289:case 36303:case 36311:case 36292:return uv}}var fv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=v0(t.type)}},pv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dv(t.type)}},mv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},hv=/(\w+)(\])?(\[|\.)?/g;function gv(e,t){e.seq.push(t),e.map[t.id]=t}function _v(e,t,n){let r=e.name,i=r.length;for(hv.lastIndex=0;;){let a=hv.exec(r),o=hv.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){gv(n,l===void 0?new fv(s,e,t):new pv(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new mv(s),gv(n,e)),n=e}}}var vv=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);_v(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function yv(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var bv=37297,xv=0;function Sv(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Cv=new si;function wv(e){di._getMatrix(Cv,di.workingColorSpace,e);let t=`mat3( ${Cv.elements.map(e=>e.toFixed(4))} )`;switch(di.getTransfer(e)){case er:return[t,`LinearTransferOETF`];case tr:return[t,`sRGBTransferOETF`];default:return G(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Tv(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Sv(e.getShaderSource(t),r)}return i}var Ev={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},ey=new q;function ty(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ny(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ry(e){return e!==``}function iy(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ay(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var oy=/^[ \t]*#include +<([\w\d./]+)>/gm;function sy(e){return e.replace(oy,cy)}function cy(e,t){let n=Sg[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return sy(n)}var ly=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uy(e){return e.replace(ly,dy)}function dy(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function fy(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var py={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},my={302:`ENVMAP_MODE_REFRACTION`},hy={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function gy(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return py[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:my[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:hy[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ry).join(`
`),p=ty(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ry).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ry).join(`
`)).length>0&&(g+=`
`)):(h=[fy(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ry).join(`
`),g=[fy(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Sg.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=Ev[t];return n===void 0?(G(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Sg.colorspace_pars_fragment,function(e,t){let n=wv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(di.getLuminanceCoefficients(ey),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ey.x.toFixed(4)}, ${ey.y.toFixed(4)}, ${ey.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ry).join(`
`)),o=sy(o),o=iy(o,n),o=ay(o,n),s=sy(s),s=iy(s,n),s=ay(s,n),o=uy(o),s=uy(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=yv(i,i.VERTEX_SHADER,v),x=yv(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Tv(i,b,`vertex`),n=Tv(i,x,`fragment`);pr(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):G(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new vv(i,m),w=ny(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,bv)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=xv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var _y=0,vy=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yy(e),t.set(e,n)),n}},yy=class{constructor(e){this.id=_y++,this.code=e,this.usedTimes=0}};function by(e,t,n,r,i,a){let o=new ua,s=new vy,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&G(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=s_[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,I=!!i.matcap,ee=!!x,te=ee&&x.isPMREMTexture===!0,L=!!i.aoMap,ne=!!i.lightMap,R=!!i.bumpMap&&i.wireframe===!1,re=!!i.normalMap,z=!!i.displacementMap,ie=!!i.emissiveMap,ae=!!i.metalnessMap,oe=!!i.roughnessMap,B=i.anisotropy>0,se=i.clearcoat>0,ce=i.diffuseRoughness>0,le=i.dispersion>0,ue=i.retroreflectivity>0,de=i.iridescence>0,fe=i.sheen>0,pe=i.transmission>0,me=B&&!!i.anisotropyMap,he=se&&!!i.clearcoatMap,ge=se&&!!i.clearcoatNormalMap,_e=se&&!!i.clearcoatRoughnessMap,ve=ce&&!!i.diffuseRoughnessMap,ye=de&&!!i.iridescenceMap,be=de&&!!i.iridescenceThicknessMap,xe=fe&&!!i.sheenColorMap,Se=fe&&!!i.sheenRoughnessMap,Ce=!!i.specularMap,we=!!i.specularColorMap,Te=!!i.specularIntensityMap,V=pe&&!!i.transmissionMap,Ee=pe&&!!i.thicknessMap,et=!!i.gradientMap,tt=!!i.alphaMap,H=i.alphaTest>0,nt=!!i.alphaHash,U=!!i.extensions,rt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(rt=e.toneMapping);let W=te?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,it={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:di.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:I,envMap:ee,envMapMode:ee&&x.mapping,envMapPMREM:te,envMapMaxLod:te?W.length-1:null,envMapSize:te?W[0].width:null,aoMap:L,lightMap:ne,bumpMap:R,normalMap:re,displacementMap:z,emissiveMap:ie,normalMapObjectSpace:re&&i.normalMapType===1,normalMapTangentSpace:re&&i.normalMapType===0,packedNormalMap:re&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ae,roughnessMap:oe,anisotropy:B,anisotropyMap:me,clearcoat:se,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,diffuseRoughness:ce,diffuseRoughnessMap:ve,dispersion:le,retroreflection:ue,iridescence:de,iridescenceMap:ye,iridescenceThicknessMap:be,sheen:fe,sheenColorMap:xe,sheenRoughnessMap:Se,specularMap:Ce,specularColorMap:we,specularIntensityMap:Te,transmission:pe,transmissionMap:V,thicknessMap:Ee,gradientMap:et,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:tt,alphaTest:H,alphaHash:nt,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:L&&p(i.aoMap.channel),lightMapUv:ne&&p(i.lightMap.channel),bumpMapUv:R&&p(i.bumpMap.channel),normalMapUv:re&&p(i.normalMap.channel),displacementMapUv:z&&p(i.displacementMap.channel),emissiveMapUv:ie&&p(i.emissiveMap.channel),metalnessMapUv:ae&&p(i.metalnessMap.channel),roughnessMapUv:oe&&p(i.roughnessMap.channel),anisotropyMapUv:me&&p(i.anisotropyMap.channel),clearcoatMapUv:he&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ye&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Se&&p(i.sheenRoughnessMap.channel),specularMapUv:Ce&&p(i.specularMap.channel),specularColorMapUv:we&&p(i.specularColorMap.channel),specularIntensityMapUv:Te&&p(i.specularIntensityMap.channel),transmissionMapUv:V&&p(i.transmissionMap.channel),thicknessMapUv:Ee&&p(i.thicknessMap.channel),alphaMapUv:tt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(re||B),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||tt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&re===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:rt,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&di.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ie&&i.emissiveMap.isVideoTexture===!0&&di.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:U&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(U&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return it.vertexUv1s=c.has(1),it.vertexUv2s=c.has(2),it.vertexUv3s=c.has(3),c.clear(),it},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=s_[t];n=sp.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new gy(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function xy(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function Sy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Cy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function wy(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||Sy),r.length>1&&r.sort(t||Cy),i.length>1&&i.sort(t||Cy)}}}function Ty(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new wy,e.set(t,[i])):n>=r.length?(i=new wy,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function Ey(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new q,color:new Y};break;case`SpotLight`:n={position:new q,direction:new q,color:new Y,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new q,color:new Y,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new q,skyColor:new Y,groundColor:new Y};break;case`RectAreaLight`:n={color:new Y,position:new q,halfWidth:new q,halfHeight:new q}}return e[t.id]=n,n}}}function e2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var t2=0;function n2(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function r2(e){let t=new Ey,n=e2(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new q,a=new J,o=new J;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(n2);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=t2++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function i2(e){let t=new r2(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function a2(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new i2(e),t.set(n,[a])):r>=i.length?(a=new i2(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var o2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,c2=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],l2=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],u2=new J,d2=new q,f2=new q;function p2(e,t,n){let r=new ud,i=new K,a=new K,o=new Si,s=new mp,c=new hp,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new up({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:o2,fragmentShader:s2}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new dc;m.setAttribute(`position`,new bs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new su(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(G(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){G(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){G(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new wi(i.x,i.y,{format:W,type:xe,minFilter:de,magFilter:de,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new uf(i.x,i.y,be),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=H,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ce,d.map.depthTexture.magFilter=ce}else l.isPointLight?(d.map=new Cg(i.x),d.map.depthTexture=new df(i.x,ye)):(d.map=new wi(i.x,i.y),d.map.depthTexture=new uf(i.x,i.y,ye)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=H,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=de,d.map.depthTexture.magFilter=de):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ce,d.map.depthTexture.magFilter=ce);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),d2.setFromMatrixPosition(l.matrixWorld),e.position.copy(d2),f2.copy(e.position),f2.add(c2[t]),e.up.copy(l2[t]),e.lookAt(f2),e.updateMatrixWorld(),n.makeTranslation(-d2.x,-d2.y,-d2.z),u2.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(u2,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new wi(i.x,i.y,{format:W,type:xe}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function m2(e,t){let n=new function(){let t=!1,n=new Si,r=null,i=new Si(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?R(e.DEPTH_TEST):re(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=gr[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?R(e.STENCIL_TEST):re(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),ee=new Si().fromArray(F),te=new Si().fromArray(I);function L(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ne={};ne[e.TEXTURE_2D]=L(e.TEXTURE_2D,e.TEXTURE_2D,1),ne[e.TEXTURE_CUBE_MAP]=L(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[e.TEXTURE_2D_ARRAY]=L(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ne[e.TEXTURE_3D]=L(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),R(e.DEPTH_TEST),r.setFunc(3),oe(!1),B(1),R(e.CULL_FACE),ae(0);function R(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function re(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let z={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};z[103]=e.MIN,z[104]=e.MAX;let ie={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ae(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(re(e.BLEND),p=!1);else if(p===!1&&(R(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:pr(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:pr(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:pr(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:pr(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(z[n],z[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ie[r],ie[i],ie[o],ie[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function oe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function B(t){t===0?re(e.CULL_FACE):(R(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function se(t,n,i){t?(R(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):re(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:R,disable:re,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ae,setMaterial:function(t,a){t.side===2?re(e.CULL_FACE):R(e.CULL_FACE);let o=t.side===1;a&&(o=!o),oe(o),t.blending===1&&t.transparent===!1?ae(0):ae(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?R(e.SAMPLE_ALPHA_TO_COVERAGE):re(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:oe,setCullFace:B,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:se,setScissorTest:function(t){t?R(e.SCISSOR_TEST):re(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ne[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){pr(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){pr(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){pr(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){pr(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){pr(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){pr(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){pr(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){pr(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){pr(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){pr(`WebGLState:`,e)}},scissor:function(t){ee.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ee.copy(t))},viewport:function(t){te.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),te.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee.set(0,0,e.canvas.width,e.canvas.height),te.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function h2(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new K,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):cr(`canvas`)}function v(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),G(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&G(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];G(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||G(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?er:di.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,G(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function F(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function I(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)G(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)G(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ae(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ee(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let te={[oe]:e.REPEAT,[B]:e.CLAMP_TO_EDGE,[se]:e.MIRRORED_REPEAT},L={[ce]:e.NEAREST,[le]:e.NEAREST_MIPMAP_NEAREST,[ue]:e.NEAREST_MIPMAP_LINEAR,[de]:e.LINEAR,[fe]:e.LINEAR_MIPMAP_NEAREST,[pe]:e.LINEAR_MIPMAP_LINEAR},ne={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function R(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&mr(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=ce,s=s!==1003&&s!==1006&&a.mipmaps.length>0?le:ce),e.texParameteri(n,e.TEXTURE_WRAP_S,te[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,te[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,te[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,L[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,L[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ne[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function re(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=F(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function z(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ie(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=z(n.start,r.width,4),c=z(t.start,r.width,4);n.start<=i+1&&a===c&&z(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ae(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=re(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=di.getPrimaries(di.workingColorSpace),r=o.colorSpace===``?null:di.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=Se(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);R(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===nt,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&ie(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=vg(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=vg(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=Ce(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=Ce(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,o,s){if(o.image.length!==6)return;let c=re(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=di.getPrimaries(di.workingColorSpace),r=o.colorSpace===``?null:di.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Se(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(R(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===nt,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Ce(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function he(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,be(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);xe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ee(i.depthTexture,0):I(i.depthTexture,0);let u=c.__webglTexture,d=be(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ye=[];function be(e){return Math.min(i.maxSamples,e.samples)}function xe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(di.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&G(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):pr(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&G(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=I,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ae(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ae(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ee,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&xe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),R(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),R(c,a),he(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),R(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(xe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=xe,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function g2(e,t){return{convert:function(n,r=``){let i,a=di.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var _2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,y2=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ff(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new up({vertexShader:_2,fragmentShader:v2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new su(new ep(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},b2=class extends _r{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new y2,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new K,C=null,w=null,T=new fh;T.viewport=new Si;let E=new fh;E.viewport=new Si;let D=[T,E],O=new Eh,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new io,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new io,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new io,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&G(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&G(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?nt:H,a=_.stencil?we:ye);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new wi(d.textureWidth,d.textureHeight,{format:tt,type:me,depthTexture:new uf(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new wi(f.framebufferWidth,f.framebufferHeight,{format:tt,type:me,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ee.setContext(r),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),F(e,O,i)};function F(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=xr*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let I=null,ee=new bg;ee.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new fh,o.layers.enable(n),o.viewport=new Si,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ff,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}I&&I(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},x2=new J,S2=new si;S2.set(-1,0,0,0,1,0,0,0,1);function C2(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(x2.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(S2),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,op(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function w2(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?G(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):G(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var T2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),E2=null;function e4(){return E2===null&&(E2=new xu(T2,16,16,W,xe),E2.name=`DFG_LUT`,E2.minFilter=de,E2.magFilter=de,E2.wrapS=B,E2.wrapT=B,E2.generateMipmaps=!1,E2.needsUpdate=!0),E2}var t4=class{constructor(e={}){let{canvas:t=lr(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=me}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([at,it,rt]),g=new Set([me,ye,_e,we,Se,Ce]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Tn;let j=0,M=0,N=null,P=-1,F=null,I=new Si,ee=new Si,te=null,L=new Y(0),ne=0,R=t.width,re=t.height,z=1,ie=null,ae=null,oe=new Si(0,0,R,re),B=new Si(0,0,R,re),se=!1,ce=new ud,le=new fd,ue=!1,de=!1,fe=new J,he=new q,ge=new Si,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function Te(){return N===null?z:1}let V=n;function Ee(e,n){return t.getContext(e,n)}let et,tt,H,nt,U,W,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,Tt,!1),t.addEventListener(`webglcontextrestored`,Et,!1),t.addEventListener(`webglcontextcreationerror`,en,!1),V===null){let t=`webgl2`;if((V=Ee(t,e))===null)throw Ee(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Ct()}catch(e){throw t.removeEventListener(`webglcontextlost`,Tt,!1),t.removeEventListener(`webglcontextrestored`,Et,!1),t.removeEventListener(`webglcontextcreationerror`,en,!1),pr(`WebGLRenderer: `+e.message),e}function Ct(){et=new n1(V),et.init(),bt=new g2(V,et),tt=new m_(V,et,e,bt),H=new m2(V,et),tt.reversedDepthBuffer&&d&&H.buffers.depth.setReversed(!0),O=V.createFramebuffer(),k=V.createFramebuffer(),A=V.createFramebuffer(),nt=new a1(V),U=new xy,W=new h2(V,et,H,U,tt,bt,nt),ot=new t1(T),st=new xg(V),xt=new f_(V,st),ct=new r1(V,st,nt,xt),lt=new s1(V,ct,st,xt,nt),_t=new o1(V,tt,W),mt=new h_(U),ut=new by(T,ot,et,tt,xt,mt),dt=new C2(T,U),ft=new Ty,pt=new a2(et),gt=new d_(T,ot,H,lt,p,s),ht=new p2(T,lt,tt),St=new w2(V,nt,tt,H),vt=new p_(V,et,nt),yt=new i1(V,et,nt),nt.programs=ut.programs,T.capabilities=tt,T.extensions=et,T.properties=U,T.renderLists=ft,T.shadowMap=ht,T.state=H,T.info=nt}m!==1009&&(w=new l1(m,t.width,t.height,o,r,i));let wt=new b2(T,V);this.xr=wt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let e=et.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=et.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(e){e!==void 0&&e!==z&&(z=e,this.setSize(R,re,!1))},this.getSize=function(e){return e.set(R,re)},this.setSize=function(e,n,r=!0){wt.isPresenting?G(`WebGLRenderer: Can't change size while VR device is presenting.`):(R=e,re=n,t.width=Math.floor(e*z),t.height=Math.floor(n*z),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(R*z,re*z).floor()},this.setDrawingBufferSize=function(e,n,r){R=e,re=n,z=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)pr(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){G(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(I)},this.getViewport=function(e){return e.copy(oe)},this.setViewport=function(e,t,n,r){e.isVector4?oe.set(e.x,e.y,e.z,e.w):oe.set(e,t,n,r),H.viewport(I.copy(oe).multiplyScalar(Te()).round())},this.getScissor=function(e){return e.copy(B)},this.setScissor=function(e,t,n,r){e.isVector4?B.set(e.x,e.y,e.z,e.w):B.set(e,t,n,r),H.scissor(ee.copy(B).multiplyScalar(Te()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(e){H.setScissorTest(se=e)},this.setOpaqueSort=function(e){ie=e},this.setTransparentSort=function(e){ae=e},this.getClearColor=function(e){return e.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor(...arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=gt.getClearColor(),r=gt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,V.clearBufferuiv(V.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,V.clearBufferiv(V.COLOR,0,v))}else r|=V.COLOR_BUFFER_BIT}t&&(r|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&V.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Tt,!1),t.removeEventListener(`webglcontextrestored`,Et,!1),t.removeEventListener(`webglcontextcreationerror`,en,!1),w!==null&&w.dispose(),gt.dispose(),ft.dispose(),pt.dispose(),W.dispose(),U.dispose(),ot.dispose(),lt.dispose(),ct.dispose(),xt.dispose(),St.dispose(),ut.dispose(),wt.dispose(),wt.removeEventListener(`sessionstart`,an),wt.removeEventListener(`sessionend`,on),sn.stop()};function Tt(e){e.preventDefault(),dr(`WebGLRenderer: Context Lost.`),E=!0}function Et(){dr(`WebGLRenderer: Context Restored.`),E=!1;let e=nt.autoReset,t=ht.enabled,n=ht.autoUpdate,r=ht.needsUpdate,i=ht.type;Ct(),nt.autoReset=e,ht.enabled=t,ht.autoUpdate=n,ht.needsUpdate=r,ht.type=i}function en(e){pr(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function tn(e){let t=e.target;t.removeEventListener(`dispose`,tn),function(e){(function(e){let t=U.get(e).programs;t!==void 0&&(t.forEach(function(e){ut.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&ut.releaseShaderCache(e)})(e),U.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ve);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=vn(e,t,n,r,i);H.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ct.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;xt.setup(i,r,s,n,c);let h,g=vt;if(c!==null&&(h=st.get(c),(g=yt).setIndex(h)),i.isMesh)r.wireframe===!0?(H.setLineWidth(r.wireframeLinewidth*Te()),g.setMode(V.LINES)):g.setMode(V.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),H.setLineWidth(e*Te()),i.isLineSegments?g.setMode(V.LINES):i.isLineLoop?g.setMode(V.LINE_LOOP):g.setMode(V.LINE_STRIP)}else i.isPoints?g.setMode(V.POINTS):i.isSprite&&g.setMode(V.TRIANGLES);if(i.isBatchedMesh){if(et.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?st.get(c).bytesPerElement:1,o=U.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(V,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function nn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ue===!0&&mt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,mn(e,t,r),e.side=0,e.needsUpdate=!0,mn(e,t,r),e.side=2):mn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=pt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),de=this.localClippingEnabled,(ue=mt.init(this.clippingPlanes,de))===!0&&mt.setGlobalState(this.clippingPlanes,t),D!==null&&ht.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];nn(o,n,t,e),r.add(o)}else nn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=U.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}et.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let rn=null;function an(){sn.stop()}function on(){sn.start()}let sn=new bg;sn.setAnimationLoop(function(e){rn&&rn(e)}),typeof self<`u`&&sn.setContext(self),this.setAnimationLoop=function(e){rn=e,wt.setAnimationLoop(e),e===null?sn.stop():sn.start()},wt.addEventListener(`sessionstart`,an),wt.addEventListener(`sessionend`,on),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){pr(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=wt.enabled===!0&&wt.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(t),t=wt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=pt.get(e,C.length),x.init(t),x.state.textureUnits=W.getTextureUnits(),C.push(x),fe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?le.setFromArrayCamera(t):ce.setFromProjectionMatrix(fe,ar,t.reversedDepth),de=this.localClippingEnabled,ue=mt.init(this.clippingPlanes,de),b=ft.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,wt.enabled===!0&&wt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&cn(e,t,-1/0,T.sortObjects)}cn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ie,ae),(be=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1)&&gt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ue===!0&&mt.beginShadows();let i=x.state.shadowsArray;if(ht.render(i,e,t),ue===!0&&mt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)un(n,r,e,i[t]);be&&gt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];ln(b,e,n,n.viewport)}}else r.length>0&&un(n,r,e,t),be&&gt.render(e),ln(b,e,t)}N!==null&&M===0&&(W.updateMultisampleRenderTarget(N),W.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),xt.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],W.setTextureUnits(x.state.textureUnits),ue===!0&&mt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function cn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?le:ce;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ge.setFromMatrixPosition(e.matrixWorld).applyMatrix4(fe);let i=lt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ge.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?le:ce;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=lt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ge.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ge.copy(e.boundingSphere.center)),ge.applyMatrix4(e.matrixWorld).applyMatrix4(fe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ge.z,s,t)}}else a.visible&&b.push(e,i,a,n,ge.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)cn(i[e],t,n,r)}function ln(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ue===!0&&mt.setGlobalState(T.clippingPlanes,n),r&&H.viewport(I.copy(r)),i.length>0&&dn(i,t,n),a.length>0&&dn(a,t,n),o.length>0&&dn(o,t,n),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function un(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=et.has(`EXT_color_buffer_half_float`)||et.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new wi(1,1,{generateMipmaps:!0,type:e?xe:me,minFilter:pe,samples:Math.max(4,tt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:di.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||I;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(L),(ne=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),be&&gt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ue===!0&&mt.setGlobalState(T.clippingPlanes,r),dn(e,n,r),W.updateMultisampleRenderTarget(a),W.updateRenderTargetMipmap(a),et.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,fn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(W.updateMultisampleRenderTarget(a),W.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(L,ne),d!==void 0&&(r.viewport=d),T.toneMapping=u}function dn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&fn(o,t,n,s,l,c)}}function fn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function pn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function mn(e,t,n){t.isScene!==!0&&(t=ve);let r=U.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=ut.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=ut.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ot.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,tn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return _n(e,s),d}else s.uniforms=ut.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=ut.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=mt.uniform),_n(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=pn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function hn(e,t,n,r,i){let a=U.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=mn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function gn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=vv.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function _n(e,t){let n=U.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function vn(e,t,n,r,i){t.isScene!==!0&&(t=ve),W.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:di.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ot.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=U.get(r),b=x.state.lights;if(ue===!0&&(de===!0||e!==F)){let t=e===F&&r.id===P;mt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==mt.numPlanes||v.numIntersection!==mt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===pn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?hn(r,t,i,s,h):mn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(H.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){H.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(V,`projectionMatrix`,e.projectionMatrix),A.setValue(V,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(V,he.setFromMatrixPosition(e.matrixWorld)),tt.logarithmicDepthBuffer&&A.setValue(V,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(V,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(V,`sunShadowMap`,b.state.sunShadowMap,W),b.state.directionalShadowMap.length>0&&A.setValue(V,`directionalShadowMap`,b.state.directionalShadowMap,W),b.state.spotShadowMap.length>0&&A.setValue(V,`spotShadowMap`,b.state.spotShadowMap,W),b.state.pointShadowMap.length>0&&A.setValue(V,`pointShadowMap`,b.state.pointShadowMap,W)),i.isSkinnedMesh){A.setOptional(V,i,`bindMatrix`),A.setOptional(V,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(V,`boneTexture`,e.boneTexture,W))}i.isBatchedMesh&&(A.setOptional(V,i,`batchingTexture`),A.setValue(V,`batchingTexture`,i._matricesTexture,W),A.setOptional(V,i,`batchingIdTexture`),A.setValue(V,`batchingIdTexture`,i._indirectTexture,W),A.setOptional(V,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(V,`batchingColorTexture`,i._colorsTexture,W));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&_t.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(V,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=e4()),O){if(A.setValue(V,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&yn(j,k),a&&r.fog===!0&&dt.refreshFogUniforms(j,a),dt.refreshMaterialUniforms(j,r,z,re,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}vv.upload(V,gn(v),j,W)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(vv.upload(V,gn(v),j,W),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(V,`center`,i.center),A.setValue(V,`modelViewMatrix`,i.modelViewMatrix),A.setValue(V,`normalMatrix`,i.normalMatrix),A.setValue(V,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];St.update(n,w),St.bind(n,w)}}return w}function yn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=U.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),U.get(e.texture).__webglTexture=t,U.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=U.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=U.get(e);if(o.__useDefaultFramebuffer!==void 0){H.bindFramebuffer(V.FRAMEBUFFER,o.__webglFramebuffer),I.copy(e.viewport),ee.copy(e.scissor),te=e.scissorTest,H.viewport(I),H.scissor(ee),H.setScissorTest(te),P=-1;return}if(o.__webglFramebuffer===void 0)W.setupRenderTarget(e);else if(o.__hasExternalTextures)W.rebindTextures(e,U.get(e.texture).__webglTexture,U.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&U.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);W.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=U.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&W.useMultisampledRTT(e)===!1?U.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,I.copy(e.viewport),ee.copy(e.scissor),te=e.scissorTest}else I.copy(oe).multiplyScalar(z).round(),ee.copy(B).multiplyScalar(z).round(),te=se;if(n!==0&&(r=O),H.bindFramebuffer(V.FRAMEBUFFER,r)&&H.drawBuffers(e,r),H.viewport(I),H.scissor(ee),H.setScissorTest(te),i){let r=U.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=U.get(e.textures[t]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=U.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,t.__webglTexture,n)}P=-1};function bn(e){let t=U.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=tt.textureFormatReadable(e.format),t.__typeReadable=tt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){pr(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=H.getBoundFramebuffer(V.READ_FRAMEBUFFER);H.bindFramebuffer(V.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let u=bn(o);if(u.__formatReadable===!1){pr(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){pr(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&V.readPixels(t,n,r,i,bt.convert(c),bt.convert(l),a)}finally{H.bindFramebuffer(V.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=H.getBoundFramebuffer(V.READ_FRAMEBUFFER);H.bindFramebuffer(V.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let f=bn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,p),V.bufferData(V.PIXEL_PACK_BUFFER,a.byteLength,V.STREAM_READ),V.readPixels(t,n,r,i,bt.convert(u),bt.convert(d),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),H.bindFramebuffer(V.READ_FRAMEBUFFER,o);let m=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await hr(V,m,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,p),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,a),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(p),V.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;W.setTexture2D(e,0),H.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,n,0,0,o,s,i,a),H.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=bt.convert(t.format),_=bt.convert(t.type),v;t.isData3DTexture?(W.setTexture3D(t,0),v=V.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(W.setTexture2DArray(t,0),v=V.TEXTURE_2D_ARRAY):(W.setTexture2D(t,0),v=V.TEXTURE_2D),H.activeTexture(V.TEXTURE0),H.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,t.flipY),H.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),H.pixelStorei(V.UNPACK_ALIGNMENT,t.unpackAlignment);let y=H.getParameter(V.UNPACK_ROW_LENGTH),b=H.getParameter(V.UNPACK_IMAGE_HEIGHT),x=H.getParameter(V.UNPACK_SKIP_PIXELS),S=H.getParameter(V.UNPACK_SKIP_ROWS),C=H.getParameter(V.UNPACK_SKIP_IMAGES);H.pixelStorei(V.UNPACK_ROW_LENGTH,h.width),H.pixelStorei(V.UNPACK_IMAGE_HEIGHT,h.height),H.pixelStorei(V.UNPACK_SKIP_PIXELS,l),H.pixelStorei(V.UNPACK_SKIP_ROWS,u),H.pixelStorei(V.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=U.get(e),r=U.get(t),h=U.get(n.__renderTarget),g=U.get(r.__renderTarget);H.bindFramebuffer(V.READ_FRAMEBUFFER,h.__webglFramebuffer),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,U.get(e).__webglTexture,i,d+n),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,U.get(t).__webglTexture,a,m+n)),V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.DEPTH_BUFFER_BIT,V.NEAREST);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||U.has(e)){let n=U.get(e),r=U.get(t);H.bindFramebuffer(V.READ_FRAMEBUFFER,k),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,n.__webglTexture,i),T?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,r.__webglTexture,a),i===0?T?V.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):V.copyTexSubImage2D(v,a,f,p,l,u,o,s):V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.COLOR_BUFFER_BIT,V.NEAREST);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?V.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h);H.pixelStorei(V.UNPACK_ROW_LENGTH,y),H.pixelStorei(V.UNPACK_IMAGE_HEIGHT,b),H.pixelStorei(V.UNPACK_SKIP_PIXELS,x),H.pixelStorei(V.UNPACK_SKIP_ROWS,S),H.pixelStorei(V.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&V.generateMipmap(v),H.unbindTexture()},this.initRenderTarget=function(e){U.get(e).__webglFramebuffer===void 0&&W.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?W.setTextureCube(e,0):e.isData3DTexture?W.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?W.setTexture2DArray(e,0):W.setTexture2D(e,0),H.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,H.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ar}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=di._getDrawingBufferColorSpace(e),t.unpackColorSpace=di._getUnpackColorSpace()}},{PI:n4}=Math,{smoothstep:r4,clamp:i4}=ri;function a4(e,t,n=0,r=!1){let i=i4(1-e/ie,0,1),a=r4(i,0,.255)*(1-r4(i,.578,1)),o=r4(i,.07,.735),s=r4(i,0,.57)*(1-r4(i,.57,1));return{tuck:a,angle:t*o*n4*2,turn:o,travel:t*s*(r?.79:1.04),orbit:ri.lerp(n,-t*.56,o)}}function o4(e,t){let n=1/0;return e.updateMatrixWorld(!0),e.traverseVisible(e=>{if(!e.isMesh||e.material.transparent||e.material.name===`sash`)return;let r=e.matrixWorld.elements,i=r[1]+t*r[2],a=r[5]+t*r[6],o=r[9]+t*r[10],s=r[13]+t*r[14],c=e.geometry.attributes.position,l=c.array;if(c.itemSize!==3||c.isInterleavedBuffer)throw Error(`Roll requires packed xyz coordinates`);for(let e=0;e<l.length;e+=3){let t=l[e]*i+l[e+1]*a+l[e+2]*o+s;t<n&&(n=t)}}),n}function s4(e,t,n){let{root:r,shade:i,soles:a,silk:o,j:s}=e,{angle:c,tuck:l}=t;r.rotation.order=`YXZ`,r.rotation.z=l?c:0,i.rotation.set(-n4/2,0,0),i.position.set(0,.018,0),i.material.opacity=.94;for(let e of a)e.visible=l<.02;if(!l)return;let u=o4(r,n),d=r4(l,0,.37),f=(.008-u)*d;r.position.y+=f;let p=r.quaternion.clone().invert(),m=s.body.position.clone().applyQuaternion(r.quaternion);m.y=.018-f-m.z*n,i.position.copy(m.applyQuaternion(p)),i.quaternion.setFromAxisAngle(new q(1,0,0),Math.atan(n)-n4/2).premultiply(p);let h=o.mesh.geometry.attributes.position,g=h.array,_=new q(0,1,n).applyQuaternion(p),v=1/_.lengthSq();for(let e=0;e<g.length;e+=3){let t=.018-f-g[e]*_.x-g[e+1]*_.y-g[e+2]*_.z;t>0&&(g[e]+=t*_.x*v,g[e+1]+=t*_.y*v,g[e+2]+=t*_.z*v)}h.needsUpdate=!0}var{sin:c4}=Math,{lerp:l4,clamp:u4,smoothstep:d4}=ri;function f4(e,t,n){let r=e.querySelector(`output`),i=e.querySelector(`[data-pan]`),a=null,o={angle:0,height:.27,zoom:1,auto:t};function s(e){o.auto=e,i.setAttribute(`aria-pressed`,String(e)),i.textContent=e?`Stop glide`:`Glide`}function c(e){o.zoom=u4(o.zoom+e,.8,2.4),r.textContent=o.zoom.toFixed(1)+`×`}function l(e,t){s(!1),o.angle=u4(o.angle+e,-1.03,1.03),o.height=u4(o.height+t,-.48,.89)}function u(){e.classList.toggle(`clean`)}return s(t),c(0),e.querySelector(`[data-bigger]`).onclick=()=>c(.2),e.querySelector(`[data-smaller]`).onclick=()=>c(-.2),e.querySelector(`[data-hide]`).onclick=u,i.onclick=()=>s(!o.auto),e.querySelector(`[data-exit]`).onclick=n,e.onpointerdown=t=>{t.target!==e||a||(a={id:t.pointerId,x:t.clientX,y:t.clientY,moved:!1},e.setPointerCapture(t.pointerId))},e.onpointermove=e=>{if(a?.id!==e.pointerId)return;let t=e.clientX-a.x,n=e.clientY-a.y;!a.moved&&Math.hypot(t,n)<4||(a.moved=!0,l(-t*3.1/innerWidth,n*2/innerHeight),a.x=e.clientX,a.y=e.clientY)},e.onpointerup=e=>{a?.id===e.pointerId&&!a.moved&&u(),a=null},e.onlostpointercapture=()=>a=null,e.onwheel=e=>{e.preventDefault(),c(-e.deltaY*.0025)},{shot:o,key(e){(e===`Escape`||e===`KeyC`)&&n(),(e===`KeyH`||e===`Space`)&&u(),(e===`ArrowLeft`||e===`ArrowRight`)&&l(e===`ArrowLeft`?.089:-.089,0),(e===`ArrowUp`||e===`ArrowDown`)&&l(0,e===`ArrowUp`?.072:-.072),(e===`Equal`||e===`Minus`)&&c(e===`Equal`?.2:-.2)},dispose(){e.onpointerdown=e.onpointermove=e.onpointerup=e.onlostpointercapture=e.onwheel=null}}}function p4(){let e=0,t=0,n=0,r=0,i=0,a=1;return{reset:function(){e=t=n=r=i=0,a=1},frame:function(o,s,c,l,u,d,f,p,m){e+=u;let h=p?1:1-Math.exp(-u*6.2);if(t=l4(t,+!!l,h),!l&&t<.001&&(t=0),l){l.auto&&(n+=u);let e=p?1:1-Math.exp(-u*10);r=l4(r,l.angle+(l.auto?.57*c4(.39*n):0),e),i=l4(i,l.height+(l.auto?.23*c4(.6*n):0),e),a=l4(a,l.zoom,e)}let g=p?0:(1-d4(e,.13,3.8))*(1-d)*(1-f),_=r+(m?.09:.27),v=d>.5,y=(v?m?4.7:3.58:m?3.11:2.99)/Math.sqrt(a),b=v?0:c.x,x=u4(b+y*c4(_),-2.06,2.06),S=Math.sqrt(Math.max(.5,y*y-(x-b)**2)),C=v?-.91:c.z,w=v?.967:1.04+.34*(a-1);return g>0&&(o.position.z-=g*(m?.64:.81),o.position.x-=g*(m?.06:.32),o.position.y-=g*.25,s.y+=g*.27),t>0&&(o.position.x=l4(o.position.x,x,t),o.position.z=l4(o.position.z,C+S,t),o.position.y=l4(o.position.y,w+i,t),s.x=l4(s.x,b,t),s.y=l4(s.y,w,t),s.z=l4(s.z,C,t),o.fov=l4(o.fov,(m?58:47)/Math.sqrt(a),t),o.updateProjectionMatrix()),{focus:y,blend:t}}}}var m4=[-8,1,8,-1],h4=[`Seed rice`,`Ferry fares`,`Felt soles`,`Woodblocks`,`Winter coats`,`Seal impressions`,`Barley sacks`,`Petitions`],g4=[[`Nao has left a cache beneath the funeral mats. Hide the rice before the priest lights the pyre.`,`When the priest raised the torch, Nao slipped me a handful of seed. It was warm from her sleeve.`],[`Sayo paid for the crossings herself. Put the coins under the floor before they count the till.`,`A week later a boy brought Sayo a single copper, the first fare anyone could afford to pay.`],[`The watch can hear a child’s sandals from the far bank. Send the felt to the cobblers.`,`At dawn the children came out of the reeds. Only the smallest kept her sandals on. She liked how quiet she could be.`],[`Kinu has made a copy of every forged deed. The press is being searched.`,`They took the press apart. When the soldiers left, Kinu’s apprentice printed a whole street of houses by hand.`],[`A line of bare footprints climbs the stair. Leave dry clothing at the temple stores.`,`On the day the snow melted, someone returned a coat with the torn pockets mended.`],[`Gen has fired a second set of bowls. Stow them where the heat cannot reach.`,`The bowls went downriver packed in straw. At every crossing the boatmen added another layer.`],[`A patrol has come to count the harvest. Set aside the share promised to the camp.`,`In the camp a child asked me what grew from a soldier if you planted him. Jun said a chair.`],[`The doors will close at noon. Hide the petitions beneath the magistrate’s own seat.`,`By noon the magistrate was sitting two inches higher than his clerk. For once the clerk looked pleased.`]],_4=(e,t)=>t.boxes.every(t=>e.goals.includes(t));function v4(e,t,n){if(!m4.includes(n)||e.walls.includes(t.at+n))return;let r=t.at+n,i=t.boxes.slice(),a=i.indexOf(r);if(a!==-1){if(e.walls.includes(r+n)||i.includes(r+n))return;i[a]=r+n}return{at:r,boxes:i}}var y4=(e,t)=>Math.abs(e%8-t%8)+Math.abs((e>>3)-(t>>3)),b4=new Map;function x4(e){if(b4.has(e))return b4.get(e);let t=38127+e*1973,n=e=>(t=t*16807%0x7fffffff,Math.floor(t/0x7fffffff*e)),r=Math.floor(e/3),i=e%3,a=2+Math.min(3,i+Math.floor(r/12)),o,s=-1;for(let e=0;e<90;e++){let e=[],t=[];for(let n=0;n<64;n++)(n%8==0||n%8==7||n<8||n>=56?e:t).push(n);let c=()=>t.splice(n(t.length),1)[0];for(let t=0;t<3+Math.min(5,i+Math.floor(r/6));t++)e.push(c());let l=Array.from({length:a},c),u=l.slice(),d=[],f=c(),p=0,m=0,h=t=>!e.includes(t)&&!u.includes(t),g=new Set;for(let t=0;t<90+r*4;t++){let r=[];for(let e of m4){if(!h(f+e))continue;let t=u.indexOf(f-e),i=t!==-1&&n(6)>0,a=g.has([f+e,...u].join());r.push({d:e,index:t,pull:i,weight:n(12)+(i?13:0)-(e===-p?7:0)-(a?12:0)})}if(!r.length)break;g.add([f,...u].join());let{d:i,index:a,pull:c}=r.sort((e,t)=>t.weight-e.weight)[0];if(c&&(u[a]=f,m++),f+=i,d.push(-i),p=i,!c)continue;let _=u.reduce((e,t)=>e+Math.min(...l.map(e=>y4(t,e))),0),v=u.filter(e=>!l.includes(e)).length*9+_+Math.min(16,m)*.16-t*.013;v>s&&(o={walls:e,goals:l,start:{at:f,boxes:u.slice()},solution:d.slice().reverse()},s=v)}}return b4.set(e,o),o}var S4=[[15,71],[39,82],[53,60],[22,42],[41,20],[63,32],[81,56],[84,16]],C4=[`C15 77 21 73 23 78 S30 75 32 80 Q34 84 39 82`,`C48 81 42 74 47 73 S43 66 48 65 Q54 65 53 60`,`C52 56 48 53 43 54 S39 48 33 49 Q26 50 22 42`,`C20 35 26 36 27 31 S33 28 34 24 Q34 18 41 20`,`C47 17 51 18 50 25 S54 29 57 29 Q59 34 63 32`,`C65 36 62 38 68 42 S72 47 76 46 Q82 45 81 56`,`C86 53 90 44 85 43 S76 39 78 33 S85 31 82 24 Q80 19 84 16`],w4=e=>`M`+S4[e].join(` `)+C4[e],T4=[`At dusk the undertakers hang a bell in each maple. On still nights you can hear whose door they stop at.`,`I paid for the crossing with a map. Sayo held it to the light and asked where I had put the tide.`,`Where smoke rises straight from the earth, tread lightly. A whole winter’s charcoal sleeps beneath your feet.`,`From the canal you can read the news a day early. Kinu dries her sheets across the upstairs windows.`,`My compass failed on the third stair. I followed the sound of the monks breaking ice for the morning tea.`,`The potters nail a shard above each door. Gen can tell you the year by the colour of the ash in the glaze.`,`They leave a strip of rice uncut along the dike. It belongs to the families who lost their fields to the road.`,`The clerk asked me to draw a wall here. I have left a gap the width of the gate he uses to go home.`],E4=[[`A thimble`,`When Nao measured me for my first uniform I stood on my toes. She measured again after I fell asleep by the fire. The sleeves are still too long.`],[`A burnt wick`,`Ko heard the first bell when his son was born. The second interrupted his wife mid-laugh. Each time he rings for the dead now he listens for her to finish.`],[`Red thread`,`The letters in Nao’s account book all lean to the right except one. She taught her husband how to sign his name a week before he died.`],[`Bone needle`,`There is red thread through the eye. Nao stitched Father’s funeral robe. She kept the needle to unpick it if he came home.`],[`Two shells`,`The ferrymistress taught us how to tell the hour by measuring the wet line on the pier. I accused her of moving the ocean when she beat me.`],[`Oar leather`,`Daichi has small hands. He wrapped his oar four times so he could feel the notch where his grandfather’s thumb used to rest.`],[`A paper boat`,`Under the deck is a navy of little paper vessels. The children made one for each animal they had to leave. The largest is for a three-legged dog.`],[`Boxwood shuttle`,`A net without knots lies in Sayo’s lap. She has been undoing one bend for every safe crossing. I hand her the shuttle. She starts to weave.`],[`Reed doll`,`Toma’s sister braids these with her feet while her hands are busy making sandals. Each one wears a different face. This one frowns like me.`],[`A half mask`,`Rin stitched a false nose to the cloth. When the children are afraid of the woods she steps out backwards and sneezes herself inside out.`],[`Cicada shell`,`“Do you think he knew he could fly before he came out?” Toma asks. His voice has dropped an octave since I took him away. I never noticed it changing.`],[`Tin whistle`,`Toma filed one edge flat so his sister could use it with her split lip. She blows a call from the far bank. Two long notes mean supper.`],[`Indigo thumbprint`,`Kinu tests the ink on the pad of her thumb. Once a year she presses it on the wall at her daughter’s height. The last blue mark is taller than I am.`],[`A bean cake`,`Sen sells these to people waiting at the press. The filling stains the lips. Every guard who claims he never reads Kinu’s news has a purple smile.`],[`Mirror shard`,`There is a little sentence below the printer’s mirror. “I tried too hard to be kind today.” Only Kinu can read it without turning her back.`],[`Left-handed gouge`,`Kinu lost two fingers to a guard. Her apprentice reversed the handles on every tool overnight. She says she has never once thanked him.`],[`Prayer cord`,`The abbot forgot his prayer halfway through and asked me to remind him. I only knew the soldier’s version. He liked it better.`],[`Peach stone`,`Aya kept the pit I tried to split. We plant it where the snow melts first. She asks me to come back before the birds find it.`],[`A loose tooth`,`The key maker has a milk tooth wrapped in silk. His boy is grown now. When he is angry with him, he puts it on the tongue until the words pass.`],[`A pair of mittens`,`The left one is a child’s size. Every winter Aya unwound the right one and knitted it larger for me. I had thought she simply liked the colour.`],[`A pinch of ash`,`Gen’s wife made her best blue from the ash of dead plum trees. The whole valley glows that colour for an instant before the kiln door shuts.`],[`A clay horse`,`Masa says a horse with five legs never falls. I tell him to make me one tall enough to carry a man in armour. He takes my measurements.`],[`An uneven cup`,`Gen kept the cracked cup for himself. When the tea seeps onto his fingers he knows it is cool enough to drink.`],[`Kiln tooth`,`A little wedge of unglazed clay. Gen put these between his bowls so the glaze would never join them. He pockets it as if it were a jewel.`],[`Red bean seeds`,`Iori slides three into a groove in the dirt. He looks embarrassed when he catches me watching. Soldiers used to do this outside every barracks.`],[`A knotted map`,`Jun knots string for bridges and dips the river ends in wax. He knows our province better than any man I have ever met.`],[`A chair leg`,`Father spent six days sawing a finger’s width from all the legs in the hearing room. He wanted his feet and the farmers’ feet at the same height.`],[`Plumb line`,`Jun uses the weight as a pendulum. He can hear which boards are rotten. At the gate he takes a second length from his pocket and teaches me.`],[`A clean brush`,`The clerk has never owned a sword. He holds his brush as if the wrong stroke might open someone’s throat. He is probably right.`],[`A silk tassel`,`My sister has worked out the number of threads in a magistrate’s tassel. I know this means she is afraid. She never counts when she is happy.`],[`Chiyo’s kite`,`Inside the scabbard there is a drawing of a carp with paper wings. I have seen it before. It flew over the seed stores the day we marched in.`],[`A carpenter’s pencil`,`Eight little lines along the shaft, one for each seat. The clerk has been measuring the room for company.`]];function e3(e){let t=4+Math.floor(e/8),n=3+Math.floor(e/10),r=Array.from({length:t*n},(e,t)=>t),i=e+62;for(let e=r.length-1;e>0;e--){i=i*16807%0x7fffffff;let t=i%e;[r[e],r[t]]=[r[t],r[e]]}return{cols:t,rows:n,tiles:r}}var t3=[[`Who chose my burial robe?`,`Your sister. She had me turn the collar to hide the stain where you spilled plum wine. Imagine. Three hours sewing for a box nobody dares open.`],[`Why ring after midnight?`,`The patrol changes at the third watch. For the length of one bell the two men stand with their backs to the river. I can make that note last.`],[`How did you get the weight right?`,`I carried you out of the reeds once, remember? You were seventeen and too proud to admit you couldn’t swim. A little heavier now, I’d wager.`],[`Why count me twice?`,`Your mother paid me a copper to walk you home from practice. That made you my first command. I kept the copper.`],[`Who took the first boat?`,`The carpenter. He spent the crossing pulling nails out of my spare bench. By morning the far bank had a cradle and I had a very angry passenger.`],[`How deep is the reef?`,`At low tide you can stand on it. If the water rose as high as the clerk says, the customs boat would have sailed clean over.`],[`What did you promise your son?`,`A little red gate at the top of our steps. He drew it in the bottom of the boat so I’d have to step over it every time I left him.`],[`Who set the price?`,`I called the auction. The bidders came in through the east gate. Your captain had the west gate opened for everyone else. It leads straight out of town.`],[`Where do seven hundred people sleep?`,`We hang quilts between the stalks. Last night the wind shifted and all the grandmothers woke up in the men’s quarters. I haven’t heard such laughter in months.`],[`Did he travel alone?`,`There was another set of tracks coming down the slope. Bare feet. Whoever it was stopped at the edge of the clearing and stood there until the mud dried.`],[`What do you teach them now?`,`How to fall. How to get up with a baby in one arm. The little ones keep trying to teach me how to whistle through my teeth.`],[`Why take the whistle?`,`The watch pays for every deserter we find. That little run of notes brings a whole camp to the water. My mother thinks I hunt ducks.`],[`Who brought you the paper?`,`A man with a bandaged thumb. He paid double for two clean cuts. I tore the sheet against a ruler instead. A torn edge remembers its other half.`],[`Did Aya keep anything?`,`One odd grain stuck to her sleeve. She picked it off, looked at it a long while, and put it back in the sack.`],[`Can the block betray you?`,`See that curl at the end of the stroke? I’ve cut it that way since I lost these fingers. Half the town would know my hand.`],[`What happens to the ashes?`,`We weigh them. Last week I came up short, so I burned my appointment papers. Now you know why I can’t show you a warrant.`],[`Has she had any sleep?`,`I gave her my room. At dawn the bed was still made. Every straw sandal outside the hall had been turned to face the way home.`],[`Why take my old knife?`,`It was the first thing I found. He saw the chip and asked whether you still liked peaches. I wish he’d shouted at me instead.`],[`How far down did you hear the key fall?`,`Three knocks against the stone. Then a splash. I lay on my stomach with my ear over the rim until I could hear the bucket rope humming.`],[`What did Shun pay for a second key?`,`A day of his time. He walked the boundary of our garden with my father. The neighbours had moved the wall a hand’s breadth every spring for twenty years.`],[`Why hide the seals in bowls?`,`A guard will turn your house upside down for a stolen document. Give him tea in the evidence and he’ll thank you for it.`],[`How do you remember the night?`,`We opened the kiln at moonrise. I had my first cup in there. I was staring at the crack in it when the captain made a much louder one.`],[`Who taught her to mend a crack?`,`My wife. She made her bind the pieces with thread before she gave her the lacquer. Said you should live with the shape of the break for a day.`],[`Did you know his daughter?`,`She was my relief. She used to arrive ten minutes early with a hot stone for my hands. I was halfway home when I saw the barn light up.`],[`Why bargain with a dead man?`,`A dead officer can own a great deal of land without ever asking for his share. You have inconveniently developed an appetite.`],[`How did you know it was a sword?`,`A scabbard makes two sounds on a wooden floor. The tip strikes first, then the guard. Your father kept the floor bare for me.`],[`Why didn’t you come to me?`,`I did. The gatekeeper brought me a cup of water and showed me to your grave. I sat there until someone came to take the cup back.`],[`Who has my place?`,`A boy from the north barracks. They gave him your coat. He’s been rolling the sleeves up all morning.`],[`What counts as a household?`,`People who eat from one pot and answer to one door. The law says nothing about the size of the pot. I checked twice this morning.`],[`Why bring our own chairs?`,`The court owns twelve. When the thirteenth petitioner comes in they tell her to come back next year. Father used to carry a stool under his arm.`],[`What did he ask of you?`,`To pull him out. He said it very plainly. I’ve tried to remember some last cruelty that might help me sleep, but that was all.`],[`What was Chiyo like?`,`She could peel a pear in one strip. She used to hang the peel on my helmet and tell me I looked like a great lord. Go on. You may laugh.`]],n3=[{name:`The Funeral Road`,season:`Autumn rain`,views:[1,0,3,2],witness:`Nao`,face:`9-0`,dye:`#b51f16`,oath:[`Give Nao your sword knot`,`Keep your rank`],reply:[`She ties it on the coffin. The patrol salutes a box of stones.`,`A soldier sees it and runs. By morning the captain will know.`],secret:[`Bone needle`,`There is red thread through the eye. Nao stitched my father’s funeral robe. She kept the needle to unpick it if he came home.`],trial:[`The funeral bells`,`Small before middle. The great bell sounds last.`,`123`],legs:[[`My own funeral`,`Nao, the undertaker`,`9-0`,`Ren? For mercy’s sake, bow your head. The priest is halfway through your name.`,`A split measuring staff`,`There are river stones under the shroud. Between them lie two halves of the staff Father broke over his knee when I took his grain.`,`I came to collect his ashes. Who paid you to bury me?`],[`The missing tide`,`Ko, the bell keeper`,`16-0`,`Your sister paid for eight nights of bells. One for each village the sea took. She said to start with yours.`,`Paper lantern`,`The clerk measured a wave higher than the eaves. Here is a lantern a hand above the earth. Last year’s moth still clings to the paper.`,`The wick is dry. There was no wave.`],[`A stone for a son`,`Nao`,`9-0`,`I gave them the weight of you in stone. I could give them your sword knot too, if you can bear to part with it.`,`Pickled plum`,`The wrapper carries my sister’s little crooked birds. “Stay dead until spring.” Inside the fruit, a copper coin with a square hole.`,`Aya still writes as if someone might be reading over her shoulder.`],[`Another man’s post`,`Hachi, your replacement`,`14-1`,`You taught us to count the dead twice, Commander. I counted. There’s a man missing. If I let you pass, they’ll take my brother.`,`Ferry token`,`The coin fits a slot in the staff. Father hid the ferry crossing under my own thumb.`,`Put your sword down, Hachi. Tell them the dead man went to sea.`]]},{name:`Glasswater`,season:`Salt and sun`,views:[1,3,0,2],witness:`Sayo`,face:`9-1`,dye:`#19758c`,oath:[`Cut the boat free`,`Impound the boat`],reply:[`A sail climbs above the reef. Sayo waves with both hands.`,`The clerk gets his evidence. Sayo lays her oars on the sand.`],secret:[`Boxwood shuttle`,`A net without knots lies in Sayo’s lap. She has been undoing one bend for every safe crossing. I hand her the shuttle. She starts to weave.`],trial:[`The tide signal`,`The high little bell answers twice after the deepest.`,`311`],legs:[[`Return passage`,`Sayo, ferrymistress`,`9-1`,`Three hundred and twelve tickets. Each one a return. No one would let go of my hand until I promised that much.`,`A spool of tickets`,`No fare marked. Every child has a seat. The last ticket bears Father’s thumbprint.`,`There were no bodies to find. You ferried them inland.`],[`The price of silence`,`Daichi, deckhand`,`13-1`,`The customs boat stuck fast on the reef. Before you look below, promise you’ll remember who has to live here after you go.`,`Rent book`,`The same 312 households, listed as tenants. First payment due at harvest to Captain Iori of the eastern garrison.`,`He is charging the dead for the use of their own land.`],[`Two knots`,`Sayo`,`9-1`,`They’ll use the boat to trace us. My boy is under that sail. You have the book. How much proof do you need?`,`Broken mooring`,`A splinter of pale reed is caught in the knot. Six holes and the scratch of my childhood teeth.`,`Father played that flute on the walk home from every survey.`],[`The reef collector`,`Customs master`,`14-3`,`Do you know what an empty field fetches at auction? Less than a good horse. My master has bought himself a province.`,`A child’s drawing`,`A stand of bamboo. A bird on every branch. Hoofprints stop at the edge of the grove.`,`When we were small, Aya always drew people as birds.`]]},{name:`Hollow Grove`,season:`Green mist`,views:[2,1,3,0],witness:`Toma`,face:`13-2`,dye:`#568956`,oath:[`Teach the camp to parry`,`Trade Toma’s route for safety`],reply:[`At dusk every walking stick in camp knocks against another.`,`The patrol heads east. Toma has half a night to get clear.`],secret:[`Tin whistle`,`Toma filed one edge flat so his sister could use it with her split lip. She blows a call from the far bank. Two long notes mean supper.`],trial:[`The patrol call`,`A low warning. Climb two steps in pitch, then return to the middle.`,`3212`],legs:[[`Seven hundred feet`,`Toma, the first recruit`,`13-2`,`I knew my commander would come looking for his missing soldiers. Come quietly. The babies have only just gone to sleep.`,`Bamboo sandals`,`Tiny ones by the hundreds. Every sole has a felt lining. The forest has been full of children all this time.`,`You led them past the night watch without a sound.`],[`The lame hunter`,`Rin, a scout`,`13-0`,`Only one officer got close. I never saw his face but he walked like a man stepping over the same puddle all night.`,`Split heel print`,`The right heel turns in. At nineteen I missed the straw target and cut Iori across the tendon. He said it improved his stance.`,`The captain came here himself.`],[`The price of a lesson`,`Toma`,`13-2`,`The deserters want my route in exchange for leaving the camp alone. I’d sooner have one hour with you and a pair of sticks.`,`Practice sword`,`Someone has carved the names of all eight roads into the wooden blade. There is room for a ninth.`,`When I taught you to attack, I should have taught you when to stop.`],[`Whistling reed`,`The reed hunter`,`14-0`,`Hand over the flute. You can have all the rice in my pack. If I go back without it, my mother loses the shop.`,`Printer’s proof`,`Rolled inside the reed is a proof of sale. The paper smells of clove oil. It is dated six days before the flood.`,`Someone had already set the price of the land while we still lived on it.`]]},{name:`Lantern Quarter`,season:`Midnight market`,views:[3,0,1,2],witness:`Kinu`,face:`9-2`,dye:`#d07833`,oath:[`Print the buyer’s mark`,`Carry away the block`],reply:[`By dawn the fish come wrapped in the captain’s crooked seal.`,`Kinu closes the shutters. There is time for the camp to move.`],secret:[`Left-handed gouge`,`Kinu lost two fingers to a guard. Her apprentice reversed the handles on every tool overnight. She says she has never once thanked him.`],trial:[`Night watch`,`Middle, small, middle. Finish with the long deep note.`,`2123`],legs:[[`The clove press`,`Kinu, printer`,`9-2`,`Hold the paper up. Clove keeps the moths away. So does smoke, but my apprentice complains. Look where the two sheets meet.`,`Cut paper edge`,`The hand-cut fibres interlock. One half lists empty farms. The other records what the army paid to buy them.`,`And the seller signed with a bird.`],[`The rice bill`,`Sen, apprentice`,`16-1`,`I carried the money. Your sister spent every coin before sunset. I know because she made me count every sack.`,`Rice shop tally`,`There was enough grain here to feed the camp through winter. The first field sold was our own.`,`Aya paid for their escape with our home.`],[`Wet ink`,`Kinu`,`9-2`,`Give me the block and I can put his seal in every shop by morning. You know who the soldiers will visit first.`,`Pearwood block`,`It reads backwards, yet even in the mirror of a blade the outer circle has a break. A flaw in the captain’s own seal.`,`Ink travels faster than orders. So do reprisals.`],[`A page of salt`,`The paper warden`,`15-2`,`The blank page too, swordsman. I’m under orders to burn even the scraps on the floor.`,`An empty letter`,`I breathe on the sheet to separate it from the wrapping. Salt crystals spell out a name in the mist. The monastery of the Salt Stair.`,`I remember the game now. Aya always hid the answer in my breath.`]]},{name:`The Salt Stair`,season:`First snow`,views:[1,3,2,0],witness:`Aya`,face:`9-3`,dye:`#e6ddd1`,oath:[`Stand beside Aya`,`Ask her to surrender`],reply:[`For the first time since we were children she puts her cold hands in my sleeves.`,`She takes the rope herself. The monk leaves the knot loose.`],secret:[`A pair of mittens`,`The left one is a child’s size. Every winter Aya unwound the right one and knitted it larger for me. I had thought she simply liked the colour.`],trial:[`Prayer at twilight`,`Strike the great bell twice, then the smallest twice. Close in the middle.`,`33112`],legs:[[`Behind the snow`,`Abbot En`,`10-1`,`The woman you want has swept these steps fifty times since morning. She says when the last flake melts she will be ready.`,`Knife in a snowbank`,`There is a chip in the tip where I tried to split a peach stone. Aya has kept my little knife sharp for twenty years.`,`If she wanted to run, she would have taken it.`],[`My sister’s account`,`Aya`,`9-3`,`Father found out I sold the field. He meant to put everyone back on the roll. I drew your knife. He looked so surprised, Ren.`,`A key on blue string`,`“I locked him in the map room and threw the key down the well.” Yet Father was found outside, under the window.`,`Who drew water from the well that night?`],[`Two in the bucket`,`Aya`,`9-3`,`I came to wait for the rope. Now you’re here, I find I’d quite like another spring. Is that shameful?`,`A second key`,`The monk hauled up two keys in one pail. His son had copied the first for a man who limped.`,`Iori could have opened that door whenever he pleased.`],[`What children hear`,`Temple swordsman`,`14-2`,`I cut the second key. Your father asked me to. He was expecting a petitioner. I cannot let you take my father for this.`,`Underside of the map`,`A rubbing of the wood under Father’s table. In the shorthand we invented as children, eight bowls and a kiln.`,`He left us something that would survive a fire.`]]},{name:`The Kilns`,season:`Cinders at dusk`,views:[0,1,3,2],witness:`Gen`,face:`10-0`,dye:`#b75e26`,oath:[`Save the apprentice’s bowl`,`Keep only the official seals`],reply:[`The little bowl is lopsided. Gen sets it above his finest work.`,`We travel light. Behind us the last shelf gives way.`],secret:[`Kiln tooth`,`A little wedge of unglazed clay. Gen put these between his bowls so the glaze would never join them. He pockets it as if it were a jewel.`],trial:[`The firing song`,`Little, middle, great. Come down the same way, without repeating the peak.`,`12321`],legs:[[`Stone witnesses`,`Gen, the potter`,`10-0`,`Your father came in dripping wet and made me press all eight seals into clay. Never seen a man so frightened of paper.`,`A nested bowl`,`Under the foot is the impression of a seal. The outer ring is whole. I have seen the very same ring broken on Kinu’s block.`,`When did they break it?`],[`The white seam`,`Masa, kiln boy`,`16-2`,`When the captain heard of the flood he struck his seal against the gate. I swept up the pieces two days later.`,`A shard of jade`,`The shard slots into the mark on the sale. The date was written before the flood. The seal was pressed after it.`,`We can prove the contract was forged.`],[`The last shelf`,`Gen`,`10-0`,`The roof is going. Leave the little bowl if you must. It was my apprentice’s first. My wife taught her to make that uneven lip.`,`A chair in the glaze`,`A small chair scratched on the underside by Father. He always made a visitor sit down before he heard a petition.`,`Iori came to him for help.`],[`Ash daughter`,`Furnace guard`,`15-0`,`We buried the captain’s girl here. Your levy took her. She died defending a barn full of seed that nobody ever planted.`,`Worn shoulder badge`,`My old company. A lock of hair is sewn inside the hem. Beneath it is a proposal to replace the levy with private service.`,`Iori wants to own every field the lord can call on.`]]},{name:`Fields of Gold`,season:`Before the storm`,views:[0,1,3,2],witness:`Jun`,face:`16-3`,dye:`#d8a645`,oath:[`Shelter the apprentice`,`Send him ahead with the proof`],reply:[`He takes my elbow and points the way by the sound of the wind.`,`Jun walks ahead, counting the bridges out loud.`],secret:[`Plumb line`,`Jun uses the weight as a pendulum. He can hear which boards are rotten. At the gate he takes a second length from his pocket and teaches me.`],trial:[`Wind in the paddies`,`Two middles, a high note, a low note. Repeat the last pair.`,`221313`],legs:[[`Half a harvest`,`Captain Iori`,`10-3`,`Give me the bowl. Half the harvest for the camp and never another soldier taken. You of all men should know what that is worth.`,`A strip of silk`,`The terms seem fair until Toma unrolls the hem. There is a second clause sewn inside. Every child inherits the duty of service.`,`You’re making a garrison out of their grandchildren.`],[`The blind surveyor`,`Jun, Father’s apprentice`,`16-3`,`I was under the table when the door opened. Shun told the captain to sit. A sword hit the floor and rolled against my hand.`,`Brass ferrule`,`A deep score across the end of a chair leg. The wood smells of the bitter oil we used in the surveying trough.`,`Jun heard the legs scrape the floor until the splashing stopped.`],[`A name spoken twice`,`Jun`,`16-3`,`Afterwards he said a name twice. Once as if asking permission. Once to the clerk. You have your father’s voice, Ren. I thought it was you.`,`The buyer’s stamp`,`My own name carved into horn. Iori bought the land in the name of a dead officer. If the magistrate sees me, the fraud becomes mine.`,`So that is why Aya buried me.`],[`The last furrow`,`Iori’s second`,`15-1`,`At sunrise the clerk counts the empty chairs. Your sister has a place. Yours has already been given away.`,`Summons to the keep`,`Each absent house forfeits its lands to the buyer. Each present house owes one soldier to the lord.`,`I will need a third answer.`]]},{name:`White Heron Keep`,season:`Spring muster`,views:[1,3,2,0],witness:`The clerk`,face:`10-2`,dye:`#6f4386`,oath:[`Open the doors to petitioners`,`Bar the doors to the guard`],reply:[`From below comes the sound of chairs dragged across stone.`,`The bolt drops. For a moment I can hear my own heart.`],secret:[`A carpenter’s pencil`,`Eight little lines along the shaft, one for each seat. The clerk has been measuring the room for company.`],trial:[`The court summons`,`Great, small, middle. Reverse all three. Finish on the smallest.`,`3122131`],legs:[[`The empty seats`,`The clerk`,`10-2`,`There are three hundred and twelve empty seats in my book. By noon I have to put a cross or a name beside each.`,`A list of households`,`My name sits at the top. Father’s ink is dry. There is a space below for the name of my first soldier.`,`The law counts hearths. It says nothing about how many share one.`],[`The weight of a chair`,`Aya`,`9-3`,`When we were little, you always missed the barefoot ones. You watched the soldiers. Who needs the chair today?`,`A petition with eight folds`,`Each village has left room for a seal. If their witnesses will stand with me, the clerk can record a single hearth.`,`Eight roads leading to one door.`],[`The bar of the gate`,`Captain Iori`,`10-3`,`I held him under. I thought of my daughter on the threshing floor. I thought if I let him go he would send another. Then he stopped moving.`,`A broken scabbard`,`The handle has the same little knot as the lock of hair in the badge. His daughter tied it before she left.`,`You could have told me her name. I had a right to know it.`],[`The spring muster`,`Captain Iori`,`10-3`,`Her name was Chiyo. Now draw, Ren. If you mean to stand among the living, let me see what you will do with the life.`,`The final page`,`The captain’s sword lies in the petals. He moves his good leg aside so I can pass. The clerk turns the page and waits.`,`I set Father’s two pieces of wood together on the table. The room goes quiet.`]]}],r3=[[`Read the roll`,`First watch`,`I give the clerk my name as buyer and my name as witness. He scratches through the deeds until his brush splits. By harvest there is smoke from every chimney. By winter there is a soldier missing from every house. I take the first watch at the gate.`],[`Burn the roll`,`Two return fares`,`Aya holds a lamp to the paper. Iori takes possession of eight empty villages. Before dawn the camp is on the far bank, walking upriver into land no one has measured. At the next crossing a woman I pretend not to know buys two return fares.`],[`Call the villages`,`A single hearth`,`Eight witnesses carry their own chairs into court. Each claims the same address. The clerk turns the petition over three times. “One hearth,” he says. “One soldier.” I step forward. Months later a little girl under the rebuilt map table tells Aya that the soldier is the one who needs a chair.`]];function i3(){return{cords:[],stitches:{},road:0,legs:Array(8).fill(0),earned:[0],keeps:[],prints:{},loads:{},rescues:[],heard:[],choices:{},seals:[],checkpoint:{},ending:null,coat:!0,dye:0,calm:!1,silent:!1,time:0}}var a3=e=>e.legs.every(e=>e===4),o3=e=>a3(e)&&e.keeps.length===32,s3=e=>100+Math.floor(e.keeps.length/4)*6;function c3(e,t){let n=n3[e].legs[t],r=[],i=(e,t,n,i=0)=>r.push({d:e,kind:t,label:n,x:i}),a=(e+t)%2?1:-1,o=e===0&&t===0?12:36+e*3+9*t;i(o,`meet`,`Speak with `+n[1].split(`,`)[0]);let s=o;for(let r=0;r<3;r++)s+=e+t===0?20:38+(e*17+t*13+r*23)%32,r===0&&i(s,`duel`,t===3?n[1]:`Road patrol`),r===1&&i(s,`find`,n[4],1.3*a),r===2&&(t===1?i(s,`bell`,n3[e].trial[0]):t===2?i(s,`oath`,`A promise to `+n3[e].witness):i(s,`duel`,t===3?n[1]:`The second watch`));return t===3&&i(s+39,`duel`,e===7?`Iori · Last stand`:`Captain of the watch`),i(r.at(-1).d+35,`finish`,`Follow the road`),r}function l3(e,t,n){e.legs[t]=Math.max(e.legs[t],n+1),delete e.checkpoint[t],e.seals.includes(t*4+n)||e.seals.push(t*4+n);for(let t=0;t<7&&e.legs[t]===4;t++)e.earned.includes(t+1)||e.earned.push(t+1)}function u3(e,t,n,r){let i=t===3,a=3+Math.floor(e*.6)+t+(i?2:0)+n;return{x:.44,hp:a,max:a,cut:0,wind:0,hit:0,dead:0,timer:1.75,turn:0,guarded:!0,exposed:0,patterns:[`nnw`,`wnn`,`nww`,`wnwn`,`wnnww`,`nwnww`,`wwnnw`,`nwwnwnw`][e],wait:(1.47-.063*e-.058*t)*(r?1.55:1),loss:r?6:11+e,engaged:!1}}function d3(e,t){if(e.cool>0||e.evade>0||e.guard||e.stamina<14||t.dead||e.pending)return!1;t.cord=0,e.deflect=!1,e.cool=.47,e.cut=.001,e.stamina-=14,e.style=e.steer>.35?1:e.steer<-.35?2:(e.chain||0)%3,e.chain=(e.chain||0)+1;let n=t.exposed>0||t.timer>t.wait*.84?t.exposed>.52?2:1:0;return e.pending={damage:n,outcome:n?`Hit`:`Blocked`},!0}function f3(e,t,n){if(!e.cut)return``;let r=e.cut+n/z;if(e.cut=r>=1?0:r,r<.52||!e.pending)return``;e.cut=re;let{damage:i}=e.pending;return e.pending=null,!t||t.dead?``:i?(t.hp=Math.max(0,t.hp-i),t.hit=1,t.hp?`Hit`:(t.dead=.001,t.wind=0,`Victory`)):(t.brace=1,e.deflect=!0,`Blocked`)}function p3(e,t,n){if(t.hit=Math.max(0,t.hit-n*4),t.recoil=Math.max(0,(t.recoil||0)-n*2.35),t.brace=Math.max(0,(t.brace||0)-n*4.8),t.dead)return t.dead=Math.min(1,t.dead+n*.88),t.dead===1?`Won`:``;t.timer-=n,t.exposed=Math.max(0,t.exposed-n),t.cut>0&&(t.cut+=n/z,t.cut>=1&&(t.cut=0));let r=t.patterns[t.turn%t.patterns.length]===`w`;return t.wind=t.exposed>0?0:Math.min(1,Math.max(0,1-t.timer/t.wait)),t.timer>0?``:(t.deflect=!1,t.turn++,t.cut=re,t.wind=0,t.timer=t.wait+.72,e.evade>.07?(t.exposed=.89,`Evaded`):!r&&e.guard&&e.stamina>=8?(t.deflect=!0,e.held<.38?(t.exposed=1.2,t.recoil=1,e.stamina=100,`Parry`):(e.stamina-=8,t.exposed=.57,`Guarded`)):(e.hp=Math.max(0,e.hp-t.loss),e.hit=1,e.hp?`Wounded`:`Defeat`))}var m3;{let e=m3||={};e.Unimplemented=`UNIMPLEMENTED`,e.Unavailable=`UNAVAILABLE`}var h3=class extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}},g3=e=>e?.androidBridge?`android`:e?.webkit?.messageHandlers?.bridge?`ios`:`web`,_3=e=>{let t=e.CapacitorCustomPlatform||null,n=e.Capacitor||{},r=n.Plugins=n.Plugins||{},i=()=>t===null?g3(e):t.name,a=()=>i()!==`web`,o=e=>!!(l.get(e)?.platforms.has(i())||s(e)),s=e=>n.PluginHeaders?.find(t=>t.name===e),c=t=>e.console.error(t),l=new Map;return n.convertFileSrc||=e=>e,n.getPlatform=i,n.handleError=c,n.isNativePlatform=a,n.isPluginAvailable=o,n.registerPlugin=(e,a={})=>{let o=l.get(e);if(o)return console.warn(`Capacitor plugin "${e}" already registered. Cannot register plugins twice.`),o.proxy;let c=i(),u=s(e),d,f=async()=>(!d&&c in a?d=d=typeof a[c]==`function`?await a[c]():a[c]:t!==null&&!d&&`web`in a&&(d=d=typeof a.web==`function`?await a.web():a.web),d),p=(t,r)=>{if(u){let i=u?.methods.find(e=>r===e.name);if(i)return i.rtype===`promise`?t=>n.nativePromise(e,r.toString(),t):(t,i)=>n.nativeCallback(e,r.toString(),t,i);if(t)return t[r]?.bind(t)}else if(t)return t[r]?.bind(t);else throw new h3(`"${e}" plugin is not implemented on ${c}`,m3.Unimplemented)},m=t=>{let n,r=(...r)=>{let i=f().then(i=>{let a=p(i,t);if(a){let e=a(...r);return n=e?.remove,e}throw new h3(`"${e}.${t}()" is not implemented on ${c}`,m3.Unimplemented)});return t===`addListener`&&(i.remove=async()=>n()),i};return r.toString=()=>`${t.toString()}() { [capacitor code] }`,Object.defineProperty(r,"name",{value:t,writable:!1,configurable:!1}),r},h=m(`addListener`),g=m(`removeListener`),_=(e,t)=>{let n=h({eventName:e},t).then(e=>e),r=async()=>{let t=await n;await g({eventName:e,callbackId:t})},i=new Promise(e=>n.then(()=>e({remove:r})));return i.remove=async()=>{console.warn(`Using addListener() without 'await' is deprecated.`),await r()},i},v=new Proxy({},{get(e,t){switch(t){case`$$typeof`:return;case`toJSON`:return()=>({});case`addListener`:return u?_:h;case`removeListener`:return g;default:return m(t)}}});return r[e]=v,l.set(e,{name:e,proxy:v,platforms:new Set([...Object.keys(a),...u?[c]:[]])}),v},n.Exception=h3,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},v3=(e=>e.Capacitor=_3(e))(typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{}),y3=v3.registerPlugin,b3=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);let r=this.windowListeners[e];return r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e),Promise.resolve({remove:async()=>this.removeListener(e,t)})}async removeAllListeners(){this.listeners={};for(let e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){let r=this.listeners[e];if(r)r.forEach(e=>e(t));else if(n){let n=this.retainedEventArguments[e];(n||=[]).push(t),this.retainedEventArguments[e]=n}}hasListeners(e){return!!this.listeners[e]?.length}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:e=>{this.notifyListeners(t,e)}}}unimplemented(e=`not implemented`){return new v3.Exception(e,m3.Unimplemented)}unavailable(e=`not available`){return new v3.Exception(e,m3.Unavailable)}async removeListener(e,t){let n=this.listeners[e];if(!n)return;let r=n.indexOf(t);r!==-1&&this.listeners[e].splice(r,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){let t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(t=>{this.notifyListeners(e,t)}))}},x3=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),S3=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),C3=class extends b3{async getCookies(){let e=document.cookie,t={};return e.split(`;`).forEach(e=>{if(e.length<=0)return;let[n,r]=e.replace(/=/,`CAP_COOKIE`).split(`CAP_COOKIE`);n=S3(n).trim(),r=S3(r).trim(),t[n]=r}),t}async setCookie(e){try{let t=x3(e.key),n=x3(e.value),r=e.expires?`; expires=${e.expires.replace(`expires=`,``)}`:``,i=(e.path||`/`).replace(`path=`,``),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:``;document.cookie=`${t}=${n||``}${r}; path=${i}; ${a};`}catch(e){return Promise.reject(e)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{let e=document.cookie.split(`;`)||[];for(let t of e)document.cookie=t.replace(/^ +/,``).replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}};y3(`CapacitorCookies`,{web:()=>new C3});var w3=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>{let e=r.result;t(e.indexOf(`,`)>=0?e.split(`,`)[1]:e)},r.onerror=e=>n(e),r.readAsDataURL(e)}),T3=(e={})=>{let t=Object.keys(e);return Object.keys(e).map(e=>e.toLocaleLowerCase()).reduce((n,r,i)=>(n[r]=e[t[i]],n),{})},E3=(e,t=!0)=>e?Object.entries(e).reduce((e,n)=>{let[r,i]=n,a,o;return Array.isArray(i)?(o=``,i.forEach(e=>{a=t?encodeURIComponent(e):e,o+=`${r}=${a}&`}),o.slice(0,-1)):(a=t?encodeURIComponent(i):i,o=`${r}=${a}`),`${e}&${o}`},``).substr(1):null,e6=(e,t={})=>{let n=Object.assign({method:e.method||`GET`,headers:e.headers},t),r=T3(e.headers)[`content-type`]||``;if(typeof e.data==`string`)n.body=e.data;else if(r.includes(`application/x-www-form-urlencoded`)){let t=new URLSearchParams;for(let[n,r]of Object.entries(e.data||{}))t.set(n,r);n.body=t.toString()}else if(r.includes(`multipart/form-data`)||e.data instanceof FormData){let t=new FormData;if(e.data instanceof FormData)e.data.forEach((e,n)=>{t.append(n,e)});else for(let n of Object.keys(e.data))t.append(n,e.data[n]);n.body=t;let r=new Headers(n.headers);r.delete(`content-type`),n.headers=r}else(r.includes(`application/json`)||typeof e.data==`object`)&&(n.body=JSON.stringify(e.data));return n},t6=class extends b3{async request(e){let t=e6(e,e.webFetchExtra),n=E3(e.params,e.shouldEncodeUrlParams),r=n?`${e.url}?${n}`:e.url,i=await fetch(r,t),a=i.headers.get(`content-type`)||``,{responseType:o=`text`}=i.ok?e:{},s,c;switch(a.includes(`application/json`)&&(o=`json`),o){case`arraybuffer`:case`blob`:c=await i.blob(),s=await w3(c);break;case`json`:s=await i.json();break;default:s=await i.text()}let l={};return i.headers.forEach((e,t)=>{l[t]=e}),{data:s,headers:l,status:i.status,url:i.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:`GET`}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:`POST`}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:`PUT`}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:`PATCH`}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:`DELETE`}))}};y3(`CapacitorHttp`,{web:()=>new t6});var n6;{let e=n6||={};e.Dark=`DARK`,e.Light=`LIGHT`,e.Default=`DEFAULT`}var r6;{let e=r6||={};e.StatusBar=`StatusBar`,e.NavigationBar=`NavigationBar`}var i6=class extends b3{async setStyle(){this.unavailable(`not available for web`)}async setAnimation(){this.unavailable(`not available for web`)}async show(){this.unavailable(`not available for web`)}async hide(){this.unavailable(`not available for web`)}};y3(`SystemBars`,{web:()=>new i6});var a6=`modulepreload`,o6=function(e,t){return new URL(e,t).href},s6={},c6={},l6=function(e){return e.pathname.endsWith(`.css`)},u6=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},d6=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=o6(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=l6(i);return u6(s6,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?c6[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:a6,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete c6[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(c6[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},f6=v3.isNativePlatform(),p6=`com.oanarinaldi.samurailegends.`,m6=e=>p6+(e===8?`atlas`:`pass`+(e+1)),h6=Array.from({length:8},(e,t)=>m6(t+1)),g6={productType:`inapp`},_6={owned:new Set,products:new Map,busy:!1},v6=(e,t)=>t.includes(e)||_6.owned.has(m6(e))||_6.owned.has(m6(8)),y6;async function b6(e=!1){if(!f6)return;if(!y6){let{NativePurchases:e}=await d6(async()=>{let{NativePurchases:e}=await import(`./esm-FHA-KI3o.js`);return{NativePurchases:e}},[],import.meta.url);await(y6=e).addListener(`transactionUpdated`,()=>b6().catch(()=>{}))}e&&await y6.restorePurchases();let{purchases:t}=await y6.getPurchases({...g6,onlyCurrentEntitlements:!0});_6.owned=new Set(t.filter(e=>function(e,t){return h6.includes(e.productIdentifier)&&!e.revocationDate&&!e.verificationError&&(t===`android`?String(e.purchaseState)===`1`:t===`ios`&&!!e.transactionId)}(e,v3.getPlatform())).map(e=>e.productIdentifier));let{products:n}=await y6.getProducts({...g6,productIdentifiers:h6});_6.products=new Map(n.filter(e=>h6.includes(e.identifier)&&e.priceString).map(e=>[e.identifier,e]))}async function x6(e,t){let n=_6.products.get(m6(e));if(f6&&!_6.busy&&n&&!v6(e,t)&&t.length!==8){_6.busy=!0;try{await y6.purchaseProduct({...g6,productIdentifier:n.identifier,offerToken:n.offerToken,isConsumable:!1,quantity:1,autoAcknowledgePurchases:!0}),await b6()}finally{_6.busy=!1}}}var S6=(function(){var e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),t=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=`object`)return{supported:!1};var n=WebAssembly.validate(e)?a(`b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb`):a(`b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb`),r,i=WebAssembly.instantiate(n,{}).then(function(e){(r=e.instance).exports.__wasm_call_ctors()});function a(e){for(var n=new Uint8Array(e.length),r=0;r<e.length;++r){var i=e.charCodeAt(r);n[r]=i>96?i-97:i>64?i-39:i+4}for(var a=0,r=0;r<e.length;++r)n[a++]=n[r]<60?t[n[r]]:(n[r]-60)*64+n[++r];return n.buffer.slice(0,a)}function o(e,t,n,r,i,a,o){var s=e.exports.sbrk,c=r+3&-4,l=s(c*i),u=s(a.length),d=new Uint8Array(e.exports.memory.buffer);d.set(a,u);var f=t(l,r,i,u,a.length);if(f==0&&o&&o(l,c,i),n.set(d.subarray(l,l+r*i)),s(l-s(0)),f!=0)throw Error(`Malformed buffer data: `+f)}var s={NONE:``,OCTAHEDRAL:`meshopt_decodeFilterOct`,QUATERNION:`meshopt_decodeFilterQuat`,EXPONENTIAL:`meshopt_decodeFilterExp`,COLOR:`meshopt_decodeFilterColor`},c={ATTRIBUTES:`meshopt_decodeVertexBuffer`,TRIANGLES:`meshopt_decodeIndexBuffer`,INDICES:`meshopt_decodeIndexSequence`},l=[],u=0;function d(e){var t={object:new Worker(e),pending:0,requests:{}};return t.object.onmessage=function(e){var n=e.data;t.pending-=n.count,t.requests[n.id][n.action](n.value),delete t.requests[n.id]},t}function f(e){for(var t=`self.ready = WebAssembly.instantiate(new Uint8Array([`+new Uint8Array(n)+`]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = `+m.name+`;`+o.toString()+m.toString(),r=new Blob([t],{type:`text/javascript`}),i=URL.createObjectURL(r),a=l.length;a<e;++a)l[a]=d(i);for(var a=e;a<l.length;++a)l[a].object.postMessage({});l.length=e,URL.revokeObjectURL(i)}function p(e,t,n,r,i){for(var a=l[0],o=1;o<l.length;++o)l[o].pending<a.pending&&(a=l[o]);return new Promise(function(o,s){var c=new Uint8Array(n),l=++u;a.pending+=e,a.requests[l]={resolve:o,reject:s},a.object.postMessage({id:l,count:e,size:t,source:c,mode:r,filter:i},[c.buffer])})}function m(e){var t=e.data;self.ready.then(function(e){if(!t.id)return self.close();try{var n=new Uint8Array(t.count*t.size);o(e,e.exports[t.mode],n,t.count,t.size,t.source,e.exports[t.filter]),self.postMessage({id:t.id,count:t.count,action:`resolve`,value:n},[n.buffer])}catch(e){self.postMessage({id:t.id,count:t.count,action:`reject`,value:e})}})}return{ready:i,supported:!0,useWorkers:function(e){f(e)},decodeVertexBuffer:function(e,t,n,i,a){o(r,r.exports.meshopt_decodeVertexBuffer,e,t,n,i,r.exports[s[a]])},decodeIndexBuffer:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexBuffer,e,t,n,i)},decodeIndexSequence:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexSequence,e,t,n,i)},decodeGltfBuffer:function(e,t,n,i,a,l){o(r,r.exports[c[a]],e,t,n,i,r.exports[s[l]])},decodeGltfBufferAsync:function(e,t,n,a,u){return l.length>0?p(e,t,n,c[a],s[u]):i.then(function(){var i=new Uint8Array(e*t);return o(r,r.exports[c[a]],i,e,t,n,r.exports[s[u]]),i})}}})(),{cos:C6,sin:w6,hypot:T6}=Math,{smoothstep:E6,lerp:eb,clamp:tb}=ri;function nb(){let e=[-1,1].map(e=>({side:e,x:0,z:0,yaw:0,dx:0,dz:0,lift:0,turn:0})),t=null,n=0,r=null,i=.148;return{move:function(a,o,s){let c=a.rotation.y,l=C6(c),u=w6(c),{x:d,z:f}=a.position,p=!s||!r||T6(d-r.x,f-r.z)>.17;p&&(t=null,r=null);let m=.057,h=null;for(let t of e){let{side:e}=t,n=t.aimX=d+e*(.237*l+.206*u),r=t.aimZ=f+e*(-.237*u+.206*l);p&&(t.x=n,t.z=r,t.yaw=c);let i=T6(n-t.x,r-t.z);i>m&&(h=t,m=i)}if(!t&&h&&(t=h,n=0,t.fromX=t.x,t.fromZ=t.z,t.fromYaw=t.yaw),t){n+=o;let e=tb(n/i,0,1),a=E6(e,0,1),s=t,l=Math.min(.073/Math.max(.001,o),4.3),u=tb((d-r.x)*l,-.087,.087),p=tb((f-r.z)*l,-.087,.087);s.x=eb(s.fromX,s.aimX+u,a),s.z=eb(s.fromZ,s.aimZ+p,a),s.yaw=eb(s.fromYaw,c,a),e===1&&(t=null)}for(let r of e){let e=r.x-d,a=r.z-f;r.dx=l*e-u*a-r.side*.237,r.dz=u*e+l*a-r.side*.206,r.turn=r.yaw-c,r.lift=t===r?.077*w6(Math.PI*n/i)**2:0}return r=s?{x:d,z:f}:null,e},reset(){r=null,t=null}}}function rb(e,t,n){let r=n?.601:.708,i=E6(e,.244,.496),a=E6(e,r,.983),o=i*(1-a),s=.085*w6(Math.PI*i)+.063*w6(Math.PI*a);return{z:o*(t===1?.58:.556),lift:s,roll:-.23*w6(Math.PI*i)+.33*w6(Math.PI*a)}}var ib,ab=Promise.resolve(),ob=new _m;ob.onStart=()=>{ab=new Promise(e=>{ib=e})},ob.onLoad=()=>ib();var sb=new Tm(ob),cb=()=>ab;function lb(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new dc;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=ub(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=ub(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function ub(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?be:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new bs(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function db(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function fb(e){let t=new Map,n=new Map,r=e.clone();return pb(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function pb(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)pb(e.children[r],t.children[r],n)}var mb=class extends ym{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new xb(e)}),this.register(function(e){return new Sb(e)}),this.register(function(e){return new Cb(e)}),this.register(function(e){return new a8(e)}),this.register(function(e){return new o8(e)}),this.register(function(e){return new s8(e)}),this.register(function(e){return new Tb(e)}),this.register(function(e){return new Eb(e)}),this.register(function(e){return new e8(e)}),this.register(function(e){return new t8(e)}),this.register(function(e){return new bb(e)}),this.register(function(e){return new n8(e)}),this.register(function(e){return new wb(e)}),this.register(function(e){return new i8(e)}),this.register(function(e){return new r8(e)}),this.register(function(e){return new vb(e)}),this.register(function(e){return new c8(e,_b.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new c8(e,_b.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new l8(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=bh.extractUrlBase(e);a=bh.resolveURL(t,this.path)}else a=bh.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new Sm(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===u8){try{a[_b.KHR_BINARY_GLTF]=new p8(e)}catch(e){r&&r(e);return}i=JSON.parse(a[_b.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new fx(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case _b.KHR_MATERIALS_UNLIT:a[t]=new yb;break;case _b.KHR_DRACO_MESH_COMPRESSION:a[t]=new m8(i,this.dracoLoader);break;case _b.KHR_TEXTURE_TRANSFORM:a[t]=new h8;break;case _b.KHR_MESH_QUANTIZATION:a[t]=new g8;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function hb(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function gb(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var _b={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},vb=class{constructor(e){this.parser=e,this.name=_b.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new Y(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],En);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new yh(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new gh(s),o.distance=c;break;case`spot`:o=new mh(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),ix(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},yb=class{constructor(){this.name=_b.KHR_MATERIALS_UNLIT}getMaterialType(){return gl}extendParams(e,t,n){let r=[];e.color=new Y(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],En),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,Tn))}return Promise.all(r)}},bb=class{constructor(e){this.parser=e,this.name=_b.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=gb(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},xb=class{constructor(e){this.parser=e,this.name=_b.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return gb(this.parser,e,this.name)===null?null:pp}extendMaterialParams(e,t){let n=gb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new K(e,e)}return Promise.all(r)}},Sb=class{constructor(e){this.parser=e,this.name=_b.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return gb(this.parser,e,this.name)===null?null:pp}extendMaterialParams(e,t){let n=gb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},Cb=class{constructor(e){this.parser=e,this.name=_b.KHR_MATERIALS_DISPERSION}getMaterialType(e){return gb(this.parser,e,this.name)===null?null:pp}extendMaterialParams(e,t){let n=gb(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},wb=class{constructor(e){this.parser=e,this.name=_b.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return gb(this.parser,e,this.name)===null?null:pp}extendMaterialParams(e,t){let n=gb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},Tb=class{constructor(e){this.parser=e,this.name=_b.KHR_MATERIALS_SHEEN}getMaterialType(e){return gb(this.parser,e,this.name)===null?null:pp}extendMaterialParams(e,t){let n=gb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new Y(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],En)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,Tn)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},Eb=class{constructor(e){this.parser=e,this.name=_b.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return gb(this.parser,e,this.name)===null?null:pp}extendMaterialParams(e,t){let n=gb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},e8=class{constructor(e){this.parser=e,this.name=_b.KHR_MATERIALS_VOLUME}getMaterialType(e){return gb(this.parser,e,this.name)===null?null:pp}extendMaterialParams(e,t){let n=gb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new Y().setRGB(i[0],i[1],i[2],En),Promise.all(r)}},t8=class{constructor(e){this.parser=e,this.name=_b.KHR_MATERIALS_IOR}getMaterialType(e){return gb(this.parser,e,this.name)===null?null:pp}extendMaterialParams(e,t){let n=gb(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},n8=class{constructor(e){this.parser=e,this.name=_b.KHR_MATERIALS_SPECULAR}getMaterialType(e){return gb(this.parser,e,this.name)===null?null:pp}extendMaterialParams(e,t){let n=gb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new Y().setRGB(i[0],i[1],i[2],En),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,Tn)),Promise.all(r)}},r8=class{constructor(e){this.parser=e,this.name=_b.EXT_MATERIALS_BUMP}getMaterialType(e){return gb(this.parser,e,this.name)===null?null:pp}extendMaterialParams(e,t){let n=gb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},i8=class{constructor(e){this.parser=e,this.name=_b.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return gb(this.parser,e,this.name)===null?null:pp}extendMaterialParams(e,t){let n=gb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},a8=class{constructor(e){this.parser=e,this.name=_b.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},o8=class{constructor(e){this.parser=e,this.name=_b.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},s8=class{constructor(e){this.parser=e,this.name=_b.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},c8=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},l8=class{constructor(e){this.name=_b.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==b8.TRIANGLES&&e.mode!==b8.TRIANGLE_STRIP&&e.mode!==b8.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new J,n=new q,a=new ii,s=new q(1,1,1),c=new od(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new Tu(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new dc,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new Tu(t.array,t.itemSize,t.normalized))}to.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},u8=`glTF`,d8=12,f8={JSON:0x4e4f534a,BIN:5130562},p8=class{constructor(e){this.name=_b.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,d8),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==u8)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-d8,i=new DataView(e,d8),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===f8.JSON){let r=new Uint8Array(e,d8+a,t);this.content=n.decode(r)}else if(r===f8.BIN){let n=d8+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},m8=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=_b.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=T8[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=T8[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=x8[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,En,n)})})}},h8=class{constructor(){this.name=_b.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},g8=class{constructor(){this.name=_b.KHR_MESH_QUANTIZATION}},_8=class extends xp{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},v8=new ii,y8=class extends _8{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return v8.fromArray(i).normalize().toArray(i),i}},b8={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},x8={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},S8={9728:ce,9729:de,9984:le,9985:fe,9986:ue,9987:pe},C8={33071:B,33648:se,10497:oe},w8={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},T8={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},E8={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},ex={CUBICSPLINE:void 0,LINEAR:_n,STEP:gn},tx={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function nx(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new fp({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function rx(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function ix(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function ax(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function ox(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function sx(e){let t,n=e.extensions&&e.extensions[_b.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+cx(n.attributes):e.indices+`:`+cx(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+cx(e.targets[n]);return t}function cx(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function lx(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function ux(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var dx=new J,fx=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new hb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new Tm(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Sh(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Sm(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return rx(i,a,r),ix(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[_b.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(bh.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=w8[r.type],t=x8[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new bs(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=w8[r.type],o=x8[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new fc(f,u/s),t.cache.add(n,c)),p=new hc(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new bs(f,a,d);if(r.sparse!==void 0){let t=w8.SCALAR,n=x8[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new bs(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=S8[n.magFilter]||1006,t.minFilter=S8[n.minFilter]||1008,t.wrapS=C8[n.wrapS]||1e3,t.wrapT=C8[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new xi(e);t.needsUpdate=!0,n(t)}),t.load(bh.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),ix(e,a),e.userData.mimeType=a.mimeType||ux(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[_b.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[_b.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[_b.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new ef,xc.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new pd,xc.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return fp}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[_b.KHR_MATERIALS_UNLIT]){let e=r[_b.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new Y(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],En),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,Tn)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||tx.OPAQUE;if(l===tx.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===tx.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==gl&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new K(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==gl&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==gl){let e=i.emissiveFactor;o.emissive=new Y().setRGB(e[0],e[1],e[2],En)}return i.emissiveTexture!==void 0&&a!==gl&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,Tn)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),ix(n,i),t.associations.set(n,{materials:e}),i.extensions&&rx(r,n,i),n})}createUniqueName(e){let t=lg.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[_b.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return mx(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=sx(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[_b.KHR_DRACO_MESH_COMPRESSION]?i(o):mx(new dc,o,t),o.mode===b8.TRIANGLE_STRIP?e=e.then(e=>db(e,1)):o.mode===b8.TRIANGLE_FAN&&(e=e.then(e=>db(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?nx(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===b8.TRIANGLES||u.mode===b8.TRIANGLE_STRIP||u.mode===b8.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new yu(l,f):new su(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===b8.LINES)d=new Td(l,f);else if(u.mode===b8.LINE_STRIP)d=new xd(l,f);else if(u.mode===b8.LINE_LOOP)d=new Ed(l,f);else if(u.mode===b8.POINTS)d=new of(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&ox(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),ix(d,i),u.extensions&&rx(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&rx(r,c[0],i),c[0];let l=new no;i.extensions&&rx(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new fh(ri.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new _h(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ix(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new J;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new wu(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new fm(i,void 0,l);return ix(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,dx)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new q().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new bu:t.length>1?new no:t.length===1?t[0]:new to)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),ix(o,i),i.extensions&&rx(n,o,i),i.matrix!==void 0){let e=new J;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new no;n.name&&(i.name=r.createUniqueName(n.name)),ix(i,n),n.extensions&&rx(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(fb(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof xc||e instanceof xi)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(E8[i.path]===E8.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),E8[i.path]){case E8.weights:c=sm;break;case E8.rotation:c=lm;break;case E8.translation:case E8.scale:c=dm;break;default:c=n.itemSize===1?sm:dm}let u=r.interpolation===void 0?_n:ex[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+E8[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=lx(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof lm?y8:_8)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function px(e,t,n){let r=t.attributes,i=new ts;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new q(t[0],t[1],t[2]),new q(a[0],a[1],a[2])),e.normalized){let t=lx(x8[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new q,t=new q;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=lx(x8[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new tc;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function mx(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=T8[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return di.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${di.workingColorSpace}" not supported.`),ix(e,t),px(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:ax(e,t.targets,n)})}var{cos:hx,sin:gx,PI:_x}=Math,vx=2*_x;function yx(e){let t=new no,n={p:[],uv:[],rgb:[],faces:[]},r={p:[],uv:[],rgb:[],faces:[]},i=(e,t,n,r,i,a,o,s)=>(e.p.push(t,n,r),e.uv.push(i,a),e.rgb.push(o.r*s,o.g*s,o.b*s),e.p.length/3-1),a=new Y(0x9fbd43),o=new Y(0xb7af62),s=new Y(6452787);function c(e,t,n,o){let[c,l,u]=e;function d(e){let r=.163*gx(_x*e);return[c+hx(t)*o*e,l+n*e+r,u+gx(t)*o*e]}for(let e=0;e<=7;e++){let n=e/7,[o,c,l]=d(n),u=.0087-.006*n,f=i(r,o,c-u,l,n,0,s,1);if(i(r,o,c+u,l,n,1,s,1),e&&r.faces.push(f-2,f-1,f,f,f-1,f+1),!(e<2))for(let s of[-1,1]){let u=t+s*(1.53-.82*n+.29*hx(e*5.12+t)),d=hx(u),f=gx(u),p=.253+.085*gx(e*12.23+t*3),m=i(r,o,c,l,0,0,a,.39);for(let e of[-1,0,1]){let t=.024*e;i(r,o+d*p*.45-t*f,c+.031+t*.45-.012*Math.abs(e),l+f*p*.45+t*d,.51,.5+.49*e,a,e?.78:1.55)}i(r,o+d*p,c-p*(.37+.31*hx(e+u)),l+f*p,1,.5,a,.94),r.faces.push(m,m+1,m+2,m,m+2,m+3,m+2,m+1,m+4,m+3,m+2,m+4)}}}for(let e=0;e<8;e++){let t=e*2.4,r=.46*hx(t),a=.41*gx(t),l=(e-4)*.048,u=.075+.021*hx(t*3.1),d=t=>[r-t*l+.062*gx(t*.83+e),t,a+.037*gx(e*9)*t],f=new Y([6982462,3299651,8951879,4813108][e%4]),p=-1;function m(t,r,a,o){let s=(u-.0031*t)*r,[c,l,f]=d(t);for(let r=0;r<=8;r++){let u=r*vx/8,d=i(n,c+hx(u)*s,l,f+gx(u)*s,r/8+.43*e,t*.183,a,o);r&&p>=0&&n.faces.push(d-1,d,d-1-8-1,d,d-8-1,d-1-8-1)}p=t}m(-.57,1.15,s,.32);for(let n=0;n<13;n++){let r=.32+.109*gx(t)+(.49+.063*gx(t+.7))*n;m(r-.036,1,f,.82),m(r,1.083,o,.56),m(r+.024,.962,f,1.3),(n===e%4+3||n===8+e%3)&&c(d(r),t+n,.39+.32*gx(e*23),.63+.29*hx(e))}m(11,.84,f,1.42)}for(let i of[n,r]){let n=new dc;for(let[e,t,r]of[[`position`,i.p,3],[`uv`,i.uv,2],[`color`,i.rgb,3]])n.setAttribute(e,new ws(t,r));n.setIndex(i.faces),n.computeVertexNormals();let a=i===r,o=new fp({name:a?`bambooLeaf`:`culm`,side:a?2:0,vertexColors:!0,roughness:a?.83:.44});a||(o.map=e(`wallc`),o.color.setScalar(1.82)),t.add(new su(n,o))}return t}function bx(e,t){let n=new no,r=new Map,i=new fp({map:t(`woodc`),roughness:.92,color:0xb89c82}),a=new fp({map:t(`woodc`),color:6834745}),o=new fp({map:t(`roofc`),color:5266531,roughness:.48}),s=new fp({map:t(`wallc`),color:0xffe6bd,emissive:e===1?0xff8a30:e===2?2697768:7354394,emissiveIntensity:.84}),c=new fp({map:t(`linenc`),emissiveMap:t(`linenc`),emissive:0xff7822,emissiveIntensity:3.1,color:0xff9836}),l=new fp({map:t(`linenc`),color:e===1?0x9d251a:1389642}),u=new fp({map:t(`mossc`),color:9473927});function d(e,t,n,i,a,o=0,s=0){t.rotateX(o),t.rotateZ(s),t.translate(n,i,a),r.has(e)||r.set(e,[]),r.get(e).push(t)}function f(e,t,n,r,i,a,o,s=0,c=0){let l=new pf(i,a,o),u=l.attributes.uv;for(let e=0;e<u.count;e++)u.setXY(e,u.getX(e)*Math.max(.15,e<8?o:i)*.65,u.getY(e)*Math.max(.15,e>=8&&e<16?o:a)*.65);d(e,l,t,n,r,s,c)}function p(e,t,n,r,i,a,o=0,s=0){d(e,new hf(i,i,a,9),t,n,r,o,s)}function m(e,t){let n=e+.151*t;f(o,0,n-.37,-2.61,7.36,.16,2.52,-.31),p(a,0,n+.11,-1.47,.145,7.51,0,Math.PI/2);for(let e=-22;e<=22;e++){let t=(e/22)**8*.21;p(o,e*.162,n-.282+t,-2.61,.049,2.57,Math.PI/2-.31)}for(let e of[-1,1]){f(a,e*3.53,n-.4,-2.61,.16,.28,2.53,-.31);for(let t=0;t<12;t++){let r=-3.48+t*.181,a=.21+(r+3.48)*.31;f(i,e*3.302,n-.9+a/2,r,.17,a,.19)}}f(a,0,n-.79,-3.69,7.27,.18,.17)}function h(e,t){let n=.31;f(o,0,e,t*.5-1.48,7.36,.16,t,n);for(let r=-22;r<=22;r++){let a=(r/22)**8*.21;p(o,r*.162,e+a+.083,t*.5-1.47,.049,t+.13,Math.PI/2+n),r%2||f(i,r*.162,e+a-.136,t*.5-1.47,.113,.14,t+.1,n)}for(let n of[-1,1])for(let r=0;r<12;r++){let i=(r+.5)/12;f(a,n*i*3.68,e-.15*t-.084+.21*i**8,t*.98-1.52,.34,.19,.15,0,n*.42*i**7)}}f(u,0,-.55,-1.46,6.54,1.21,3.4);for(let e=-4;e<2;e++)for(let t=0;t<9;t++)f(u,t*.75-3+(e%2-.5)*.105,.13+e*.25,-1.47,.743,.248,3.55);if(e===2){f(s,0,1.31,-.34,6.65,1.66,.47);for(let e=-3;e<=3;e++)f(a,e*1.1,1.34,-.1,.1,1.87,.12);f(i,0,2.1,-.23,6.75,.2,.9),h(2.54,2.25)}else{f(a,0,1.26,-1.71,6.62,2.52,3.25),f(i,0,.4,.32,6.69,.13,1.08);for(let e=0;e<3;e++)f(i,0,.12+e*.09,1-e*.19,2.1,.12,.43);for(let e=-3;e<=3;e++)f(i,e*1.08,1.43,.05,.14,2.76,.18),f(a,e*1.08,2.46,.36,.19,.18,1.1),f(i,e*1.08,2.26,.28,.1,.11,.73,-.68);for(let e=-2;e<=2;e+=4){f(s,e*1.08,1.52,.014,1.99,1.48,.073);for(let t=-6;t<=6;t++)f(a,e*1.08+t*.156,1.52,.077,.034,1.51,.045);for(let t=-3;t<=3;t++)f(a,e*1.08,1.52+t*.239,.092,2.05,.044,.036)}for(let e=-7;e<=7;e++)f(i,e*.131,1.47,.018,.112,2,.048);for(let e of[.6,.77,2.26,2.57])f(i,0,e,.098,6.71,.105,.14);for(let e=-2;e<=2;e++)f(l,e*.412,1.985,.39,.39,.638,.029,0,e*.009),p(s,e*.412,1.95,.408,.096,.008,Math.PI/2);p(i,0,2.32,.39,.038,2.42,0,Math.PI/2),f(a,0,2.766,-1.62,6.65,.492,3.25),f(i,0,2.76,.17,6.79,.154,.53);for(let e of[-1,1]){for(let t=0;t<=14;t++){let n=-.21*t-.16;f(t%3?i:a,e*3.335,1.47,n,.062,2.06,.197),f(i,e*3.34,2.84,n,.121,.65-.15*n,.21)}for(let t=0;t<=3;t++)f(a,e*3.38,1.61,-t-.18,.12,2.92,.133);for(let t=0;t<=2;t++)f(a,e*3.396,.55+t*.97,-1.65,.153,.102,3.44)}if(f(a,0,2.99,-1.25,6.71,.19,2.62,.31),f(i,0,3.29,-1.82,6.69,.13,1.12,.31),h(3.21,3.06),e===0&&m(3.21,3.06),e===1){f(a,0,3.84,-1.88,6.55,2.55,3.24),f(s,0,4.14,-.245,6.28,1.29,.068);for(let e=-17;e<=17;e++)f(i,e*.18,4.12,-.17,.071,1.49,.085);for(let e=0;e<3;e++)f(a,0,3.58+e*.55,-.118,6.65,.093,.092);f(i,0,5.24,-1.55,6.62,.23,2.8,.31);for(let e of[-1,1]){f(s,e*3.307,4.14,-1.75,.066,1.44,2.86);for(let t=0;t<5;t++)f(a,e*3.36,4.23,-.33-t*.704,.12,2.07,.145);for(let t of[3.47,4.85])f(a,e*3.36,t,-1.71,.13,.17,3.23)}h(5.43,2.86),m(5.43,2.86)}for(let e of[-1,1]){let t=e*2.88;p(a,t,2.25,.78,.024,.72),d(c,new tp(.21,16,12).scale(1,1.49,1),t,1.99,.78);for(let e=-5;e<=5;e++)p(a,t,1.99+e*.054,.78,.214*Math.sqrt(1-(e/5.9)**2),Math.abs(e)===5?.069:.009)}}for(let[e,t]of r){let r=lb(t);n.add(new su(r,e)),t.forEach(e=>e.dispose())}return n}var xx=new mb().setMeshoptDecoder(S6),Sx={},Cx=sb;function wx(e,t=!1){let n=t?e+`-timber`:e;if(!Sx[n]){let t=Sx[n]=Cx.load(`./scenery/`+e+`.webp`);t.wrapS=t.wrapT=oe,t.anisotropy=4,[`woodn`,`linenn`].includes(e)||(t.colorSpace=Tn),(e.endsWith(`Leaf`)||e===`bark`)&&(t.flipY=!1)}return Sx[n]}var Tx={},Ex={};function e5(e){if(!Ex[e]){let t=Cx.load(`./art/`+e+`3.webp`);t.wrapS=t.wrapT=oe,t.anisotropy=4,e===`c`&&(t.colorSpace=Tn),Ex[e]=t}return Ex[e]}var t5=[`gatehouse`,`pagoda`,`bellhouse`,`kiln`,`ferry`,`granary`,`moonbridge`,`toro`],n5={...Object.fromEntries(t5.map(e=>[e,e])),maple:`tree-broad`,pine:`tree-pine`,shrub:`tree-bushA`,fir:`tree-firA`,rocks:`rock_moss_set_01`,log:`dead_tree_trunk`,bucket:`wooden_bucket_01`,basket:`wicker_basket_01`,crate:`wooden_crate_01`,pot:`planter_pot_clay`};function r5(e){return Tx[e]?Tx[e]:Tx[e]=n5[e]?xx.loadAsync(`./scenery/`+n5[e]+`.glb`).then(({scene:t})=>{if(t5.includes(e))return t.traverse(t=>{if(!t.isMesh)return;let n=t.material,r=[`ink`,`cedar`,`cypress`].includes(n.name),i=r?`woodc`:{tile:`roofc`,stucco:`wallc`,ashlar:`mossc`,washi:`linenc`}[n.name];i&&(n.map=wx(i,r),r?(n.map.repeat.set(2.6,.47),n.color.multiplyScalar(1.14),n.normalMap=wx(`woodn`),n.normalScale.set(.7,.7)):n.name===`ashlar`?(n.normalMap=e5(`n`),n.normalScale.set(.65,.65),n.roughnessMap=wx(`mossc`),n.color.multiplyScalar(1.24)):n.name===`tile`?(n.bumpMap=n.map,n.bumpScale=.082,n.roughness=.68):n.name===`stucco`&&(n.bumpMap=n.map,n.bumpScale=.026,n.roughness=.96)),e===`moonbridge`&&(n.name===`cypress`&&n.color.set(0xd7310b).multiplyScalar(1.22),n.name===`cedar`||n.name===`ink`)&&(n.map=n.name===`ink`?wx(`linenc`):e5(`c`),n.normalMap=n.name===`ink`?wx(`linenn`):e5(`n`),n.normalScale.set(.46,.46),n.color.set(n.name===`ink`?3744027:0xf3ddcc)),n.name===`washi`&&(n.emissive.set(0xff7626),n.emissiveIntensity=e===`kiln`?6.4:3.1),e===`kiln`&&n.name===`ashlar`&&n.color.set(0xbb8263),e===`granary`&&n.name===`cedar`&&n.color.set(0xa77b44),e===`kiln`&&n.name===`cedar`&&n.color.set(7948081),e===`ferry`&&(n.side=2)}),t;let n=new ts().setFromObject(t),r=n.getCenter(new q),i=n.getSize(new q),a=n5[e].startsWith(`tree`)?i.y:Math.max(i.x,i.y,i.z);return t.position.set(-r.x,-n.min.y,-r.z).divideScalar(a),t.scale.setScalar(1/a),t.traverse(e=>{if(!e.isMesh)return;let t=e.material.name;(t===`bark`||t.endsWith(`Leaf`))&&(e.material=new fp({name:t,map:wx(t),vertexColors:!!e.geometry.attributes.color,side:2,alphaTest:t===`bark`?0:.32}),e.material.color.setScalar(t===`bark`?.92:1.55))}),t}):Promise.resolve(e===`bamboo`?yx(wx):bx([`inn`,`shop`,`wall`].indexOf(e),wx))}function i5(e,t){let n=Array.from({length:24},()=>{let n=t(0xff8234,1.75);return n.visible=!1,e.add(n),n}),r=[],i={value:0},a={value:0},o=[],s=0,c=[];function l(){r.length=0;for(let{mesh:t}of o)e.remove(t),t.material.dispose(),t.dispose();o=[]}let u=new q,d=new J,f=new J,p=new la(0,0,0,`YXZ`);return{plant:async function(t,n,u){l();let d=++s,f=new Map,p=437+t*7634+n*345,m=()=>(p=Math.imul(p,1664525)+0x3c6ef35f>>>0)/4294967296,h=c3(t,n);c=[];function g(e,t,n,r=1,i=0){c.push({kind:e,x:t,z:n,h:r,yaw:i})}let _=n%2?1:-1;if(t===0&&(g(`gatehouse`,0,n===3?34:n?22:17,1.04),g(`pagoda`,_*6.4,h[2].d+13,.94,-_*.37)),t===1)for(let e=0;e<6;e++)g(`ferry`,6.82+1.36*Math.sin(e+n),9+n*6+e*53,.93+.12*Math.cos(e),.55+.87*Math.sin(e*3.86+n));if(t===5)for(let[e,t]of[9+n*4,32,h[0].d+9,h[1].d+12,h[2].d+17,h.at(-1).d-12].entries()){let n=_*(e%2?1:-1);g(`kiln`,n*5.45,t,1.12,-n*1.12),e%2==0&&g(`kiln`,n*6.2,t+6,.97,-n*1.05)}t===6&&(g(`granary`,5.65,11+n*5,1.05,-.76),g(`granary`,-5.7,h[0].d+4,1.14,1.18),g(`granary`,_*6.28,h[2].d+10,.93,-_*.71)),t===3&&(g(`gatehouse`,0,n%2?27:16),g(`gatehouse`,0,h[1].d+18)),t===2&&g(`bellhouse`,-_*4.5,h[0].d+4,.91,_*.73),t===4&&(g(`pagoda`,-_*6.8,n%2?18:15,.93,_*.44),g(`gatehouse`,0,h[0].d+13,1.17),g(`bellhouse`,_*4.7,h[2].d+3,1,-_*.49)),t===7&&(g(`gatehouse`,0,n===3?19:14,1.21),g(`pagoda`,-_*7.2,24,1.32,_*.56),g(`pagoda`,_*6.6,h[1].d+10,1.14,-_*.36),g(`gatehouse`,0,h.at(-1).d+3,1.37)),u.bridge&&g(`moonbridge`,0,u.bridge);for(let e of h)e.kind===`bell`&&g(`bellhouse`,t===1?-4.1:4.2,e.d+3,.92,t===1?.83:-.83);function v(e,t,n,i,a=m()*6.28,o=-.022,s=1,l=!1){if(!t5.includes(e)&&!l)for(let r of c){let a=[`shop`,`inn`,`wall`].includes(e)?3.4:e===`rocks`?i*.42:1.04;if(r.kind===`moonbridge`){if(Math.abs(r.z-n)<8.7+a&&Math.abs(t)<7.4)return;continue}let o=r.kind===`ferry`?5:r.kind===`granary`||r.kind===`kiln`?3.88:r.kind===`pagoda`?3.5:r.x?2.45:1.92;if(!(Math.abs(r.z-n)>o*r.h+a)&&(r.x===0||Math.sign(t)===Math.sign(r.x)))return}f.has(e)||f.set(e,[]);let d=new J().makeRotationY(a-u.course(n)).scale(new q(i*s,i,i*s)),p=u.point(t,n,new q);if([`shop`,`inn`,`wall`].includes(e)&&(p.y=u.level(n)-.024),e===`moonbridge`&&(p.y=u.bankY),e===`toro`&&(p.y=u.level(n)-.024,r.push({center:new q(0,1.22,.19).applyMatrix4(d.clone().setPosition(p)),z:-n,stone:!0})),p.y+=o,d.setPosition(p),f.get(e).push({matrix:d,z:n,x:t}),e===`kiln`){let e=new q(0,.64,2.38).applyMatrix4(d);r.push({center:e,z:-n,fire:!0})}if(e===`gatehouse`)for(let e of[-1,1]){let t=new q(e*2.16,2.59,1.71).applyMatrix4(d);r.push({center:t,z:-n})}if(e===`inn`||e===`shop`)for(let e of[-1,1]){let t=new q(e*2.88,1.99,1.02).applyMatrix4(d);r.push({center:t,z:-n})}}for(let{kind:e,x:t,z:n,h:r,yaw:i}of c)v(e,t,n,r,i,0);if(u.bridge)for(let e of[-1,1]){for(let t of[-1,1])for(let n=0;n<6;n++){let r=e*(3.52+n*.861),i=u.bridge+t*(8.11+.35*Math.sin(n*3.93));v(`rocks`,r,i,1.47+.63*Math.sin(n*4.2),n*7.51,-.14,1,!0),v(`shrub`,r,i+t*.62,.84+.28*Math.sin(n*2.8),n*1.7,-.11,1,!0)}for(let n=0;n<11;n++){let r=u.bridge-8+n*1.6;v(`rocks`,e*(7.58+.29*Math.sin(n*2)),r,3.07+.75*Math.sin(n),n*7.52,-.34),n%2==0&&v(`maple`,e*8.46,r,7.93+1.97*Math.cos(n),n*5,-.4),n%2&&v(t===2?`bamboo`:`shrub`,e*7.78,r,1.2,n*2.39,-.44),n%3==0&&v(`shrub`,e*8.15,r,2.1,n*2.71,-.25),n%4==0&&v(`wall`,e*9.17,r,1.23,-e*Math.PI/2,-.12,1,!0),(n===0||n===10)&&v(`wall`,e*9.23,r+(n===0?-8:8),1.25,-e*Math.PI/2,-.23,1,!0)}}if([0,2,7].includes(t)){for(let e=0;e<46;e++){let t=4.2+e*9.35,n=e%2?-2.29:2.29;c.some(e=>Math.abs(e.z-t)<(e.kind===`moonbridge`?13:3))||v(`toro`,n,t,.88+.071*Math.cos(e*2.7),.26*Math.sin(e),0)}if(u.bridge)for(let e of[-1,1])for(let t of[-1,1])v(`toro`,e*2.78,u.bridge+9*t,1.09,e*.21,0)}for(let e of[-1,1])for(let r=0;r<52;r++){let i=8*r+m()*.45-2,a=[.38,0,0,1,.19,.38,0,.78][t];if(t===0&&r===0?e<0:m()<a){let n=t===7&&r%3?`wall`:t===3||r%3==0?`shop`:`inn`,a=e*(t===3?3.57:4.15+m()*.64);if(v(n,a,i,1,-e*Math.PI/2,0),n!==`wall`)for(let t=0;t<4;t++)v([`basket`,`bucket`,`pot`,`crate`][Math.floor(m()*4)],a-e*(1+m()*.36),i+(t<2?-1:1)*(1.55+t%2*.7),.38+m()*.33)}else if(t===2){(r+n+ +(e>0))%4!=1&&v(`wall`,e*5.12,i,1,-e*Math.PI/2,0);for(let t=0;t<5;t++)v(`bamboo`,e*(3+m()*2.9),i+1.6*t-3,.6+m()*.74)}else t===1||t===5?(t===1&&e>0?(v(`rocks`,4.4+m()*2.9,i,2.4+m()*1.9,m()*6,-.27),r%3==0&&v(`log`,2.45+m(),i,2+m()*1.8,m()*1.57,-.061),v(`rocks`,1.9+m()*1.2,i+2,.43+m()*.95,m()*6,-.034)):v(`log`,e*(3.25+m()),i,2+m()*2,m()*.62),(e<0||t===5)&&v(`pine`,e*(4.4+m()),i+2,t===1?6.2:8)):(t!==6||r%4==0)&&v(t===4?`fir`:`maple`,e*(3.2+m()*1.47),i,6+m()*3,m()*6,-.19,1.21);if((t===0||t===7||t===4||t===2)&&v(t===4?`fir`:`maple`,e*(5+m()*2),i+3,7+m()*4),t!==3)for(let n=0;n<5;n++){let r=i-4+n*1.6+m();t!==6&&!(t===1&&e>0)&&v(`rocks`,e*(2.84+m()*.85),r,1.1+m()*1.6,m()*6,-.092),t!==1&&t!==5&&t!==6&&v(`shrub`,e*(2.65+m()*1.26),r,.48+m()*.9),t===1&&e<0&&v(`rocks`,e*(4.3+m()*1.3),r,4+m()*4,m()*6,-.27)}}await Promise.all([...f].map(async([n,r])=>{let c=await r5(n);d===s&&(c.updateMatrixWorld(!0),c.traverse(s=>{if(!s.isMesh)return;let c=s.material.clone(),l=c.name.endsWith(`Leaf`),u=n===`shop`||n===`inn`,d=l&&n===`maple`&&[0,7].includes(t),f=t===4&&([`rocks`,`fir`,`shrub`].includes(n)||[`tile`,`ashlar`].includes(c.name)||u&&c.map===wx(`roofc`));t===5&&l&&c.color.set(9986105);let p=n===`bamboo`,m=n===`moonbridge`,h=n===`toro`,g=n===`kiln`&&c.name===`washi`;c.customProgramCacheKey=()=>[l,d,f,t,u,n===`kiln`,g,h,p,m,h||m?c.name:``].join(`/`),c.onBeforeCompile=e=>{p&&!l&&(e.uniforms.sheath={value:wx(`mossc`)},e.fragmentShader=`uniform sampler2D sheath;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
       float grain=texture2D(sheath,vMapUv*vec2(1.61,.71)).g;
       float scars=texture2D(sheath,vMapUv*vec2(.52,3.8)).r;
       float wax=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);
       outgoingLight*=.52+.92*grain+.62*scars;
       outgoingLight+=wax*.15*vec3(.39,.71,.46)*(.4+grain);
       outgoingLight+=vec3(.071,.058,.021)*smoothstep(.61,.76,scars);
       #include <opaque_fragment>`)),l&&(e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
       vec3 n=inverseTransformDirection(normal,viewMatrix);
       float glow=pow(max(0.,dot(inverseTransformDirection(-normalize(vViewPosition),viewMatrix),normalize(vec3(.44,.67,-.74)))),3.);
       outgoingLight+=diffuseColor.rgb*(.087+glow*.76)*(.41+.59*abs(n.y));
       #include <opaque_fragment>`)),m&&(e.uniforms.deckFrame={value:s.matrixWorld},e.uniforms.patina={value:wx(`mossc`)},e.vertexShader=`varying vec3 timber;uniform mat4 deckFrame;
`+e.vertexShader.replace(`#include <project_vertex>`,`
       timber=(deckFrame*vec4(transformed,1.)).xyz;
       #include <project_vertex>`),e.fragmentShader=`varying vec3 timber;uniform sampler2D patina;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
       vec3 n=inverseTransformDirection(normal,viewMatrix);
       float flake=texture2D(patina,timber.xz*1.52+timber.y).r;
       float age=texture2D(patina,timber.xz*.19+timber.y*.26).g;
       float stain=texture2D(patina,timber.zx*.32+timber.y).b;
       float edge=smoothstep(1.31,2.4,abs(timber.x));
       float head=dot(n,normalize(vec3(.26,.64,-.25)));
       ${c.name===`brass`?`
       vec3 r=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
       float glint=pow(max(0.,dot(r,normalize(vec3(-.5,.75,.22)))),9.);
       outgoingLight*=.32+1.21*flake;
       outgoingLight+=vec3(.91,.52,.094)*(.25+.21*head+.8*glint)*smoothstep(-.26,.66,r.y);`:`
       outgoingLight*=.54+flake*.89;
       outgoingLight*=mix(.62,1.12,smoothstep(.22,.6,age));
       ${c.name===`cedar`?`
       outgoingLight+=vec3(.053,.038,.024)*smoothstep(.16,.42,flake);
       float polish=(1.-edge)*smoothstep(.11,.62,stain);
       outgoingLight+=vec3(.113,.148,.142)*polish*smoothstep(.15,.83,head);
       outgoingLight*=1.-edge*.57;
       `:`
       outgoingLight=mix(outgoingLight,outgoingLight*.34+vec3(.065,.032,.006),smoothstep(.48,.74,flake+.27*age)*.69);
       `}
       outgoingLight+=vec3(.12,.15,.07)*pow(max(0.,head),3.)*stain;
       `}
       #include <opaque_fragment>`)),h&&(e.uniforms.lampFrame={value:s.matrixWorld},e.uniforms.lichen={value:wx(`mossc`)},e.vertexShader=`varying vec3 carved;uniform mat4 lampFrame;
`+e.vertexShader.replace(`#include <project_vertex>`,`
       carved=(lampFrame*vec4(transformed,1.)).xyz;
       #include <project_vertex>`),e.fragmentShader=`varying vec3 carved;uniform sampler2D lichen;uniform float wind;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
       vec3 delta=(carved-vec3(0.,1.218,0.))*vec3(1.,1.5,1.);
       float lantern=1.+.096*sin(7.*wind+carved.x)+.048*sin(15.7*wind);
       ${c.name===`washi`?`
       outgoingLight=lantern*vec3(6.,1.48,.06)*(.66+1.9*smoothstep(1.088,1.29,carved.y));`:`
       float n=texture2D(lichen,carved.xz*1.6+carved.y*.75).r;
       float top=max(0.,inverseTransformDirection(normal,viewMatrix).y);
       float age=smoothstep(.35,.68,n+.24*top+.24*(1.-smoothstep(.0,.47,carved.y)));
       outgoingLight*=mix(vec3(.84,.9,.98),vec3(.39,.66,.033),age)*(.39+1.76*n);
       outgoingLight+=lantern*vec3(1.,.232,.013)*exp(-9.7*length(delta))*2.91;`}
       #include <opaque_fragment>`)),u&&(e.vertexShader=`varying vec3 facade;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
facade=position;`),e.fragmentShader=`varying vec3 facade;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
       vec3 wick=vec3(abs(facade.x)-2.88,facade.y-1.99,facade.z-.78);
       float warm=1./(.29+dot(wick,wick)*3.9);
       outgoingLight+=vec3(1.,.32,.063)*warm*(.118+diffuseColor.rgb*.76);
       #include <opaque_fragment>`)),n===`kiln`&&(e.uniforms.localFrame={value:s.matrixWorld},e.uniforms.coal={value:wx(`mossc`)},e.vertexShader=`varying vec3 firebox;uniform mat4 localFrame;
`+e.vertexShader.replace(`#include <project_vertex>`,`
       firebox=(localFrame*vec4(transformed,1.)).xyz;
       #include <project_vertex>`),e.fragmentShader=`varying vec3 firebox;uniform float wind;uniform sampler2D coal;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
       float heat=1.05+.19*sin(wind*4.68+firebox.x)+.088*cos(wind*11.37+firebox.z);
       float hot=exp(-1.67*length((firebox-vec3(0.,.71,2.1))*vec3(1.,1.,.51)));
       outgoingLight+=heat*hot*vec3(1.6,.28,.036);
       ${g?`vec2 st=firebox.xy;
       float noise=texture2D(coal,st*vec2(.67,.37)-vec2(.082,.47)*wind).r;
       float seam=sin(st.x*14.+wind*4.)*.062+.16*sin(st.x*6.-wind*2.);
       float bed=1.-.84*abs(st.x)-st.y*.59+.84*noise+.38*seam;
       bed*=smoothstep(.0,.13,.69-length(vec2(st.x,max(0.,st.y-.65))));
       outgoingLight=vec3(.068,.008,.003)+heat*vec3(3.2*bed,1.62*bed*bed,.3*pow(max(0.,bed),5.));`:``}
       #include <opaque_fragment>`)),e.uniforms.wind=i,e.uniforms.track=a,e.vertexShader=`uniform float wind,track;
`+e.vertexShader.replace(`#include <project_vertex>`,`
       vec4 wp=instanceMatrix*vec4(transformed,1.);
       ${l?`wp.x+=sin(wind*1.41+wp.z+wp.y*.97)*.037*clamp(wp.y-instanceMatrix[3].y,0.,2.);wp.y+=.022*sin(wp.x*4.+wind*2.35);`:``}
       vec4 mvPosition=modelViewMatrix*wp;
       gl_Position=projectionMatrix*mvPosition;`),e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`
       #include <color_fragment>
       ${d?`float value=dot(diffuseColor.rgb,vec3(.25,.68,.07));
         diffuseColor.rgb=${t===0?`vec3(2.98,.235,.047)*value`:`vec3(2.8,1.53,1.81)*sqrt(value)`};`:``}
       ${f?`diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.91,1.),smoothstep(.0,.83,dot(normalize(vNormal),viewMatrix[1].xyz)));`:``}
       float fade=max(1.-smoothstep(${h?`1.79,2.49`:`.72,1.62`},vViewPosition.z),smoothstep(34.,53.,length(vViewPosition)));
       if(fade>fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
       `)};let _=new od(s.geometry,c,128);_.frustumCulled=!1,_.receiveShadow=!0,_.castShadow=n!==`shrub`&&n!==`rocks`,_.instanceMatrix.setUsage(ir),_.count=0;let v=r.map(({matrix:e,z:t})=>({matrix:e.clone().multiply(s.matrixWorld),z:t,boat:n===`ferry`?{frame:e,part:s.matrixWorld}:null}));o.push({mesh:_,placements:v}),e.add(_)}))}))},move:function(t,s,c){u.copy(c.position).applyMatrix4(d.copy(e.matrix).invert()),a.value=t,i.value=s;let l=0;for(let e of r){let r=e.z+t;if(r>5||r<-35||l>=n.length)continue;let i=n[l++];i.visible=!0,i.position.copy(e.center),i.scale.setScalar(e.fire?3.7:e.stone?1.27:1.75),e.stone&&i.scale.multiplyScalar(ri.smoothstep(u.distanceTo(e.center),2.1,3.38)),i.material.color.set(e.fire?0xff580c:0xff8234),i.material.opacity=(.54+.074*Math.sin(e.z*3.1+s*7.9))*(1-ri.smoothstep(-r,15,35))}for(;l<n.length;l++)n[l].visible=!1;for(let{mesh:e,placements:n}of o){e.count=0;for(let{matrix:r,z:i,boat:a}of n)if(!(i<t-12||i>t+62)){if(a){let e=3.974*s+i*.25+a.frame.elements[12]*1.59;p.set(.065*Math.sin(e+.3)+.038*Math.cos(s*2.7),.018*Math.cos(.64*s),.021*Math.sin(e-.69)),f.makeRotationFromEuler(p),f.setPosition(.065*Math.sin(e),.092-.079*Math.sin(e)-.039*Math.cos(s*5.22+i),0),r.multiplyMatrices(a.frame,f).multiply(a.part)}e.setMatrixAt(e.count,r),e.count++}e.visible=e.count>0,e.instanceMatrix.needsUpdate=!0}},vista:function(e){let t=0;for(let n of c){let r=n.z-e;if(r<0||r>32)continue;let i=ri.smoothstep(r,1,13)*(1-ri.smoothstep(r,17,32));t=Math.max(t,i)}return t}}}var{sin:a5,cos:o5,PI:s5}=Math,c5=2*s5,l5=12,u5=24,d5=.045,f5=1/96,p5=(e,t)=>new q((.034+e*d5)*.49,1.468-t*d5,-(.034+e*d5)*.872),m5=e=>Array.from({length:325},(t,n)=>e(n%13,Math.floor(n/13)));function h5(){let e=m5(p5),t=e.map(e=>e.clone()),n=e.map(e=>e.clone()),r=m5((e,t)=>!e&&!(t%4)||!t&&!(e%3)),i=[],a=new q,o=new q,s=new q,c=new q,l=new J,u=new J,d=new q,f=!0,p=0,m=0;function h(e,t,n,a){if(r[e]&&r[t])return;let o=r[e]||r[t]?a:a*.5;i.push([e,t,n*d5,r[e]?0:o,r[t]?0:o])}return m5((e,t)=>{let n=e+13*t;e&&h(n,n-1,1,1),t&&h(n,n-13,1,1),e&&t&&(h(n,n-13-1,Math.SQRT2,.56),h(n-1,n-13,Math.SQRT2,.56)),e>1&&h(n,n-2,2,.26),t>1&&h(n,n-26,2,.29)}),{p:t,rest:e,pins:r,advance:function(h,g,_,v=1){if(f){for(let r=0;r<t.length;r++)t[r].copy(e[r]).applyMatrix4(h),n[r].copy(t[r]);f=!1,l.copy(h),m=_}p+=Math.min(.066,g);let y=Math.floor((p+1e-8)/f5);if(y){p-=y*f5;for(let f=1;f<=y;f++){m+=f5;for(let e=0;e<16;e++)u.elements[e]=ri.lerp(l.elements[e],h.elements[e],f/y);for(let i=0;i<t.length;i++){if(d.copy(e[i]).applyMatrix4(u),r[i]){t[i].copy(d);continue}let l=i%13/l5,f=Math.floor(i/13)/u5,p=v*(5+5*a5(3.21*m-3*f)+8*a5(7.5*m-11*l+4*f));a.set(.89*p,-9.81+.21*p,-7-.54*p),o.copy(t[i]),s.subVectors(t[i],n[i]),t[i].addScaledVector(s,.967).addScaledVector(a,f5**2),n[i].copy(o),c.subVectors(t[i],d).clampLength(0,.026+l*f*.46),t[i].copy(d).add(c)}for(let e=0;e<5;e++)for(let n=0;n<i.length;n++){let[r,a,o,s,l]=i[e%2?n:i.length-n-1];c.subVectors(t[a],t[r]);let u=1-o/Math.max(1e-5,c.length());t[r].addScaledVector(c,u*s),t[a].addScaledVector(c,-u*l)}}l.copy(h)}},reset(){f=!0,p=0}}}function g5(e,t){let n=e.getContext(`2d`),[r,i]=[[`#ac2012`,`#ffda86`],[`#03415a`,`#bdf5f6`],[`#365228`,`#e8e4ae`],[`#632743`,`#ffb33f`],[`#e1ebdf`,`#203551`],[`#321b1c`,`#ff6d24`],[`#a56310`,`#ffefc2`],[`#291838`,`#eabe66`]][t];n.fillStyle=r,n.fillRect(0,0,512,1024),n.strokeStyle=n.fillStyle=i;function a(e,t,r,i=0){n.beginPath(),n.arc(e,t,r,0,c5),i?(n.lineWidth=i,n.stroke()):n.fill()}for(let e of[14,29])n.lineWidth=e===14?4:9,n.strokeRect(e,e,512-2*e,1024-2*e);n.setLineDash([6,5]),n.lineWidth=2,n.strokeRect(42,42,428,940),n.setLineDash([]);for(let e of[81,863,912])n.fillRect(35,e,442,e===863?22:7);n.save(),n.translate(256,308),a(0,0,167,11),a(0,0,150,4);let o=(e,t)=>{for(let r=0;r<e;r++)t(r),n.rotate(c5/e)};if(t===0)o(3,()=>{n.beginPath(),n.moveTo(0,-135),n.quadraticCurveTo(85,-62,0,-12),n.quadraticCurveTo(-85,-62,0,-135),n.fill()}),a(0,0,22);else if(t===1){a(0,-57,58);for(let e=0;e<3;e++)n.beginPath(),n.moveTo(-124+e*10,8+e*36),n.bezierCurveTo(-19,90+e*36,0,-45+e*36,124-e*10,10+e*36),n.lineWidth=18,n.stroke()}else if(t===2)o(6,()=>{n.beginPath(),n.ellipse(0,-80,23,55,0,0,c5),n.fill()}),a(0,0,29);else if(t===3){n.rotate(s5*.25);for(let e=0;e<3;e++){let t=90-29*e;n.lineWidth=14,n.strokeRect(-t,-t,t*2,t*2)}}else if(t===4)o(6,()=>{n.fillRect(-8,0,16,134);for(let e of[1,-1])n.save(),n.translate(0,54),n.rotate(e*.75),n.fillRect(-7,0,14,70),n.restore()});else if(t===5)o(4,()=>{n.beginPath(),n.moveTo(0,-25),n.bezierCurveTo(-151,-80,-31,-154,40,-112),n.quadraticCurveTo(-48,-124,0,-25),n.fill()}),a(0,0,29);else if(t===6)for(let e of[-1,0,1]){n.save(),n.translate(e*63,Math.abs(e)*22),n.rotate(e*.18),n.fillRect(-4,-79,8,171);for(let e=0;e<6;e++)n.beginPath(),n.ellipse((e%2?1:-1)*15,-87+e*22,12,23,e%2?.61:-.61,0,c5),n.fill();n.restore()}else o(9,()=>{a(0,-96,30,7)}),a(0,0,55);n.restore();for(let e of[198,256,314])n.fillRect(e-11,530,22,e===256?280:207);n.globalCompositeOperation=`destination-out`;for(let e=0;e<46;e++){let t=114+e*131%902;n.beginPath(),n.moveTo(512,t),n.lineTo(507-e*13%24,t-6),n.lineTo(512,t+4),n.fill()}for(let e=0;e<512;e+=2)n.fillRect(e,1014+a5(e*.14)*5-8*o5(e*.33),2,30);n.globalCompositeOperation=`source-over`}function _5(e,t){let n=document.createElement(`canvas`);n.width=512,n.height=1024;let r=new lf(n);r.colorSpace=Tn,r.anisotropy=4;let i=h5(),a=new ep(1,1,l5,u5),o=a.attributes.position;o.setUsage(ir);let s=new fp({map:r,normalMap:wx(`linenn`),roughness:.82,normalScale:new K(.29,.29),side:2,alphaTest:.48});s.onBeforeCompile=e=>{e.uniforms.silk={value:wx(`linenc`)},e.fragmentShader=`uniform sampler2D silk;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
   #include <color_fragment>
   vec3 cloth=texture2D(silk,vMapUv*vec2(1.7,3.4)).rgb;
   diffuseColor.rgb*=.72+cloth*.87;
  `).replace(`#include <opaque_fragment>`,`
   outgoingLight+=diffuseColor.rgb*(.18+.16*abs(normal.x));
   #include <opaque_fragment>`)};let c=new su(a,s);c.name=`companySilk`,c.castShadow=c.receiveShadow=!0,c.frustumCulled=!1,e.add(c);let l=new ii,u=new q(.025,.003,-.209);return{move:function(e,n,r,s){t.position.copy(u).applyQuaternion(e.quaternion).add(e.position),l.setFromEuler(new la(e.rotation.x*.63,e.rotation.y*.54,e.rotation.z*.76,`YXZ`)),t.quaternion.slerp(l,r?1-Math.exp(-29*r):1),t.updateMatrix(),i.advance(t.matrix,r,n,[.92,1.7,.74,.83,1.53,1.07,1.4,.74][s]);for(let[e,t]of i.p.entries())o.setXYZ(e,t.x,Math.max(.025,t.y),t.z);o.needsUpdate=!0,a.computeVertexNormals()},dress:function(e){g5(n,e),r.needsUpdate=!0,i.reset()},reset:i.reset}}function v5(e,t,n,r){let i=[],a=e.at(-1),o=a[0]*t+a[1]*n-r;for(let s of e){let e=s[0]*t+s[1]*n-r;if(o<0!=e<0){let t=o/(o-e);i.push([a[0]+(s[0]-a[0])*t,a[1]+(s[1]-a[1])*t])}e<0&&i.push(s),a=s,o=e}return i}function y5(e,t,n){let r=1271+t*5421,i=()=>(r=Math.imul(r,1664525)+0x3c6ef35f>>>0)/4294967296,a=[],o=[],s=[],c=[],l=[],u=new q,d=[],f=.53;for(let e=-12;e<n+54;e+=f){let t=[];for(let n=-2;n<=2;n++)t.push([n*.574+.45*(i()-.5),e+f*(.15+.7*i())]);l.push(t)}function p(t,n){let r=t.length;if(r<3)return;let l=0,d=0;for(let[e,n]of t)l+=e/r,d+=n/r;let f=i()*.18,p=a.length/3,m=i()*7,h=.041+.025*i();for(let[r,i,c]of[[0,-.045,.073],[.013,-.009,.24],[h,.006,.84],[.19,.008,1]])for(let[p,h]of t){let t=ri.lerp(p,l,r),g=ri.lerp(h,d,r);e.point(t,g,u),a.push(u.x,u.y+i,u.z),o.push(t*.29+m,g*.29);let _=n*c;s.push(_*(.86+f),_,_*(1.08-f))}for(let e=0;e<3;e++)for(let t=0;t<r;t++){let n=p+r*e+t,i=p+r*e+(t+1)%r;c.push(n,i,n+r,i,i+r,n+r)}let g=p+r*3;for(let e=1;e<r-1;e++)c.push(g,g+e,g+e+1)}for(let t=2;t<l.length-2;t++){let n=-12+t*f;if(d.push(c.length),!(e.bridge&&Math.abs(n+f*.5-e.bridge)<8.46)){for(let[e,n]of l[t]){let r=[[-1.445,n-1.08],[1.445,n-1.08],[1.445,n+1.08],[-1.445,n+1.08]];for(let i=t-2;i<=t+2;i++)for(let[t,a]of l[i])e===t&&n===a||Math.abs(t-e)>1.49||(r=v5(r,t-e,a-n,((t+e)*(t-e)+(a+n)*(a-n))*.5));p(r,.51+i()*.64)}if(t%2==0)for(let t of[-1,1]){let r=t>0?1.449:-1.705,a=r+.256;(!e.bridge||Math.abs(n+f-e.bridge)>9.06)&&p([[r,n],[a,n],[a,n+2*f],[r,n+2*f]],.63+i()*.31)}}}d.push(c.length);let m=new dc;for(let[e,t,n]of[[`position`,a,3],[`uv`,o,2],[`color`,s,3]])m.setAttribute(e,new ws(t,n));return m.setIndex(c),m.computeVertexNormals(),m.userData.nearby=e=>{let t=Math.max(0,Math.floor((e-9- -12)/f)-2),n=Math.min(d.length-1,t+126);m.setDrawRange(d[t],d[n]-d[t])},m.userData.nearby(0),m}function b5(e,t,n){let r=new wi(1,1,{minFilter:pe,magFilter:de,generateMipmaps:!0,depthBuffer:!0,stencilBuffer:!1}),i=new fh,a=new q,o=new K,s=new J,c={value:0};return{uniforms:{mirrorImage:{value:r.texture},mirrorMatrix:{value:s},mirrorStrength:c},reflect:function(l,u,d,f=null){let p=f??0,m=[.8,.41,0,.98,0,0,0,.23][u];if(c.value=d<.83?0:f===null?m:.91,!c.value)return;e.getDrawingBufferSize(o);let h=Math.min(.59,824/Math.max(o.x,o.y));r.setSize(Math.ceil(o.x*h),Math.ceil(o.y*h)),l.updateMatrixWorld(),l.getWorldDirection(a).add(l.position),a.y=p*2-a.y,i.position.copy(l.position),i.position.y=p*2-l.position.y,i.up.set(0,1,0).applyQuaternion(l.quaternion),i.up.y*=-1,i.lookAt(a),i.updateMatrixWorld(),i.projectionMatrix.copy(l.projectionMatrix),i.projectionMatrixInverse.copy(l.projectionMatrixInverse),s.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse);let g=e.shadowMap.autoUpdate,_=e.getRenderTarget();n.visible=!1,e.shadowMap.autoUpdate=!1;try{e.setRenderTarget(r),e.render(t,i)}finally{e.setRenderTarget(_),e.shadowMap.autoUpdate=g,n.visible=!0}},dispose:()=>r.dispose()}}var{sin:x5,cos:S5,abs:C5,min:w5,max:T5}=Math,E5=e=>C5(e-18*Math.round(e/18));function e7(e,t){return w5(E5(e+.41*x5(t*.44)+.23*x5(t*.71+e)),E5(t+.49*S5(e*.43+t)-.15*x5(e*.85)))}function t7(e,t){let n=[.62,.76,.53,.73,.69,.66,.57,.61][e],r=Math.ceil(37/n),i=[],a=[],o=[],s=[],c=[],l=e===3?.24:.87;for(let e=-r;e<=r;e++){let a=i[e+r]=[];for(let i=-r;i<=r;i++)a.push([(e+l*(t()-.5))*n,(i+l*(t()-.5))*n])}for(let n=2;n<i.length-2;n++)for(let r=2;r<i.length-2;r++){let[l,u]=i[n][r],d=e7(l,u);if(d>1.24+t()*.63||e===1&&l>21)continue;let f=[[l-1,u-1],[l-1,u+1],[l+1,u+1],[l+1,u-1]];for(let e=n-2;e<=n+2;e++)for(let t=r-2;t<=r+2;t++){if(e===n&&t===r)continue;let[a,o]=i[e][t];f=v5(f,a-l,o-u,(a*a+o*o-l*l-u*u)*.5)}e===1&&(f=v5(f,1,0,21.49));let p=a.length/3,m=t()*6,h=(.49+t()*.61)*(d>1.28?.7:1),g=t()*.18,_=.012+t()*.015,v=f.length;for(let[e,t,n]of[[.013,-.009,.12],[.074,_-.003,.86],[.24,_,1]])for(let[r,i]of f){a.push(r+(l-r)*e,t,i+(u-i)*e),o.push(r*.38+m,i*.38);let c=n*h;s.push(c*(.86+g),c,c*(1.09-g))}for(let e=0;e<2;e++)for(let t=0;t<v;t++){let n=p+e*v+t,r=p+e*v+(t+1)%v;c.push(n,r,n+v,r,r+v,n+v)}let y=p+v*2;for(let e=1;e<v-1;e++)c.push(y,y+e,y+e+1)}let u=new dc;for(let[e,t,n]of[[`position`,a,3],[`uv`,o,2],[`color`,s,3]])u.setAttribute(e,new ws(t,n));return u.setIndex(c),u.computeVertexNormals(),u}function n7(e,t,n){let r=1024,i=new Uint8Array(r*r*4).fill(0);for(let e=0;e<i.length;e+=4)i[e]=i[e+3]=255;function a(e,t,n,a,o,s){e=e*12+r/2,t=t*12+r/2,n*=12,a*=12;for(let c=T5(0,Math.floor(t-a));c<w5(r,t+a);c++)for(let l=T5(0,Math.floor(e-n));l<w5(r,e+n);l++){let u=T5(0,1-((c-t)/a)**2-((l-e)/n)**2),d=4*(c*r+l)+o;i[d]=o?w5(255,i[d]+255*u*u*s):i[d]*(1-s*u*u)}}for(let[e,t,r]of n)a(e,t,r*1.35,r*1.3,1,.97);for(let[t,n]of e)for(let{x:e,z:r,matrix:i}of n){let[n,o]={shop:[5.2,6.1],inn:[5,6.4],pagoda:[6,6],granary:[6,6],gatehouse:[6,3],kiln:[5,5],bellhouse:[5,5],toro:[1.35,1.35],shrub:[1.11,1.11],rocks:[2.5,2],pebble:[1.22,1.22]}[t]||[.92,.92],s=t===`pebble`?i.elements[5]:1;a(e,r,n*s,o*s,0,.92)}for(let{position:{x:e,z:n}}of t)a(e,n,2.38,2.38,2,.92);let o=new xu(i,r,r);return o.minFilter=o.magFilter=de,o.needsUpdate=!0,o}function r7({scene:e,renderer:t,i:n,texture:r,own:i,lights:a,beds:o,groups:s,rand:c,soil:l,floor:u}){let d=new no;e.add(d);let f=i(b5(t,e,d)),p=i(n7(s,a,o)),m=wx(`mossc`),h=i(r(`c5`,!1)),g=i(r(`n3`,!1));function _(e,t){e.customProgramCacheKey=()=>`court`+n+`-`+t,e.onBeforeCompile=e=>{Object.assign(e.uniforms,f.uniforms,{shelter:{value:p},stone:{value:m},noiseMap:{value:h}}),e.vertexShader=`varying vec3 site;
`+e.vertexShader.replace(`#include <project_vertex>`,`
    site=(modelMatrix*vec4(transformed,1.)).xyz;
    #include <project_vertex>`),e.fragmentShader=`varying vec3 site;uniform mat4 mirrorMatrix;
    uniform sampler2D mirrorImage,shelter,stone,noiseMap;uniform float mirrorStrength;
    `+e.fragmentShader.replace(`#include <color_fragment>`,`
     #include <color_fragment>
     vec3 field=texture2D(shelter,site.xz/85.333+.5).rgb;
     vec3 variation=texture2D(stone,site.xz*.19).rgb;
     vec2 grit=texture2D(noiseMap,site.zx*.144).rg;
     float moss=smoothstep(.15,.83,field.g+variation.g*.86+grit.r*.4-.21);
     diffuseColor.rgb=mix(diffuseColor.rgb,variation*vec3(${[`.23,.47,.12`,`.51,.58,.21`,`.19,.49,.11`,`.16,.36,.25`,`1.1,1.29,1.48`,`.47,.24,.13`,`.69,.52,.11`,`.24,.52,.19`][n]}),moss*${t?`.29`:`.94`});
     float rain=mirrorStrength*smoothstep(.22,.62,grit.r+.35*variation.r+grit.g*.37)*(1.-moss*.87);
     diffuseColor.rgb*=mix(1.,.51,rain);
    `).replace(`#include <opaque_fragment>`,`
     outgoingLight+=field.b*vec3(.29,.084,.013)*(.12+variation.r);
     if(mirrorStrength>.0){
      vec4 reflectedSite=mirrorMatrix*vec4(site.x,0.,site.z,1.);
      vec2 uvRain=reflectedSite.xy/reflectedSite.w*.5+.5+(grit-.27)*vec2(.014,.042);
      vec3 reflected=textureLod(mirrorImage,uvRain,1.4+1.5*variation.r).rgb;
      float angle=1.-abs(normalize(cameraPosition-site).y);
      outgoingLight+=reflected*(.11+.77*angle*angle*angle)*rain;
     }
     outgoingLight*=field.r;
     #include <opaque_fragment>`)}}let v=i(r(`c`+u)),y=i(r(`n`+u,!1));for(let e of[v,y])e.repeat.set(28,28);let b=i(new fp({map:v,normalMap:y,roughness:.84,color:l}));n===4&&b.emissive.set(5465977),_(b,!1);let x=new su(i(new ep(146,146)),b);x.rotation.x=-Math.PI/2,x.receiveShadow=!0;let S=i(new fp({color:[0xb8c4be,0xc0ad8e,0xadb5a8,9603223,0xd7e6fb,9593676,0xa18e6c,0xc9babe][n],map:m,normalMap:g,normalScale:new K(.29,.29),vertexColors:!0,roughness:.59}));_(S,!0);let C=new su(i(t7(n,c)),S);return C.receiveShadow=!0,d.add(C,x),{layer:d,mirror:f}}function i7({i:e,scene:t,layer:n,mirror:r,own:i,time:a}){let o=i(new fp({color:e===1?1205096:1054504,roughness:.24}));o.onBeforeCompile=e=>{Object.assign(e.uniforms,r.uniforms,{ticks:a,capillary:{value:wx(`linenn`)}}),e.vertexShader=`varying vec3 tide;
`+e.vertexShader.replace(`#include <project_vertex>`,`
   tide=(modelMatrix*vec4(transformed,1.)).xyz;
   #include <project_vertex>`),e.fragmentShader=`varying vec3 tide;uniform float ticks,mirrorStrength;
   uniform sampler2D capillary,mirrorImage;uniform mat4 mirrorMatrix;
   `+e.fragmentShader.replace(`#include <opaque_fragment>`,`
    vec2 p=tide.xz;
    vec2 a=texture2D(capillary,p*.082+vec2(.014,.028)*ticks).rg-.5;
    vec2 b=texture2D(capillary,p.yx*.154-vec2(.017,.041)*ticks).rg-.5;
    float wave=sin(p.x*3.+p.y*5.+ticks*2.+3.*a.x)+sin(p.y*8.-p.x*1.6-ticks*1.7);
    vec2 offset=(a+b)*vec2(.046,.131)+wave*vec2(.002,.007);
    vec4 projected=mirrorMatrix*vec4(tide.x,0.,tide.z,1.);
    vec3 shine=vec3(0.);
    if(mirrorStrength>0.)shine=textureLod(mirrorImage,projected.xy/projected.w*.5+.5+offset,1.).rgb;
    float glint=pow(max(0.,wave*.5),14.);
    float grazing=1.-abs(normalize(cameraPosition-tide).y);
    outgoingLight=outgoingLight*(.63+wave*.12)+(.19+.58*grazing*grazing)*shine+vec3(.29,.32,.29)*glint;
    #include <opaque_fragment>`)};function s(e,t,r,a){let s=new su(i(new ep(r,a)),o);s.rotation.x=-Math.PI/2,s.position.set(e,.04,t),n.add(s)}let c=i(new fp({map:wx(`woodc`),normalMap:wx(`woodn`),color:9333078})),l=i(new od(i(new hf(.13,.16,1,13)),c,128)),u=i(new od(i(new pf),c,340));l.receiveShadow=l.castShadow=u.receiveShadow=!0;let d=new J,f=0,p=0;function m(e,t,n){l.setMatrixAt(f++,d.makeScale(1,n,1).setPosition(e,n*.38,t))}function h(e,t,n,r,i,a){u.setMatrixAt(p++,d.makeScale(r,i,a).setPosition(e,t,n))}for(let e of[-9,9]){s(9,e,11.8,11.8);for(let t of[-1,1]){for(let n=-3;n<=3;n++){let r=t*5.89;m(9+r,e+n*1.95,.81),m(9+n*1.95,e+r,.81)}for(let n of[.11,.54])h(9+t*5.9,n,e,.117,.13,11.94),h(9,n,e+t*5.9,11.94,.13,.117)}}if(e===1){s(44,0,45,90);for(let e of[-18,0,18]){for(let t=0;t<53;t++)h(21.54+t*.26,.018,e,.25,.102,5.44);for(let t=0;t<=6;t++)for(let n of[-1,1])m(21.7+t*2.18,e+n*2.68,.74)}for(let e of[-27,-9,9,27]){for(let t=-3;t<=3;t++)m(21.54,e+2*t,.79);h(21.54,.21,e,.21,.23,12.76)}}l.count=f,u.count=p,t.add(l,u)}function a7(e){let t=[],n=(e,n)=>t.push(e,.23*Math.abs(e)+.16*n*n,n);for(let t=0;t<e.length;t++)n(0,0),n(...e[t]),n(...e[(t+1)%e.length]);let r=new dc;return r.setAttribute(`position`,new ws(t,3)),r}function o7(){let e=[[0,-1.34],[.142,-.72],[.099,-.67],[.17,-.41],[.7,-.99],[.606,-.623],[.69,-.64],[.38,-.157],[1.13,-.34],[.83,-.12],[.866,-.061],[.34,.084],[.75,.41],[.32,.37],[.12,.21],[.021,.067],[.021,.81],[0,.86]],t=a7(e.concat(e.slice(1,-1).reverse().map(([e,t])=>[-e,t]))),n=a7([[0,-.8],[.34,-1.09],[.65,-.84],[.75,-.24],[.57,.35],[0,.91],[-.51,.35],[-.69,-.13],[-.54,-.84],[-.22,-1.06]]),r=a7([[0,-1.91],[.27,-.53],[.33,.16],[0,1.3],[-.26,.17],[-.21,-.57]]),i=new Tf(1),a=new od(t,new gl({side:2}),520);return a.frustumCulled=!1,{mesh:a,season:function(e,o){a.geometry=[t,i,r,n,i,i,r,n][e],a.material.color.set(o);for(let e=0;e<a.count;e++){let t=Math.random();a.setColorAt(e,new Y(1.02+t*.65,.66+t*1.41,.63+Math.random()*.92))}a.instanceColor.needsUpdate=!0}}}var{cos:s7,sin:c7,PI:l7}=Math,u7=2*l7,d7={fern:7638848,hosta:7374399,rush:9208124,iris:0xa792fa,lily:0xeb2815,aster:0xfff6df,pink:0xf9a3a2};function f7(e){let t=[],n=[],r=[],i=(e,r,i,a,o)=>(t.push(e,r,i),n.push(a.r*o,a.g*o,a.b*o),t.length/3-1);function a(e,t,n,a,o,s,c,l,u,d,f,p=6){let m=s7(a),h=c7(a),g;for(let a=0;a<=p;a++){let _=a/p,v=c7(_*l7),y=t+_*s+v*c,b=_*o,x=l*(.036+v**.72),S=f+_*.48,C=i(e+m*b+h*x,y-u*x,n+h*b-m*x,d,S);i(e+m*b,y,n+h*b,d,S*1.48),i(e+m*b-h*x,y-u*x,n+h*b+m*x,d,S*.82),a&&r.push(g,C,g+1,C,C+1,g+1,g+1,C+1,g+2,C+1,C+2,g+2),g=C}}function o(e,n,a,o,s,c,l,u){let d=t.length/3;for(let t=0;t<3;t++){let f=t*u7/3,p=l*s7(f),m=l*c7(f);i(e+p,n,a+m,u,.32),i(e+p+o,n+s,a+m+c,u,1);let h=d+t*2,g=d+(t+1)%3*2;r.push(h,g,h+1,h+1,g,g+1)}}let s=new Y(d7[e]),c=new Y(7837499),l=new Y(0xffbf32);if(e===`fern`)for(let e=0;e<6;e++){let t=2.4*e,n=s7(t),r=c7(t),i=.16+.126*c7(e*4.74),o=.344+.13*s7(e*2.7);a(0,0,0,t,o,i,.17,.009,.1,c,.1,9);for(let e=1;e<9;e++){let c=e/9,l=i*c+.17*c7(l7*c),u=.028+.11*c7(l7*c);for(let e of[-1,1])a(n*o*c,l,r*o*c,t+e*1.137,u,.025,.02,.018,.26,s,.12+c*.49,2)}}else if(e===`hosta`||e===`rush`)for(let t=0;t<13;t++){let n=e===`hosta`,r=.16+.131*c7(1.81*t),i=.22+.14*s7(t*1.77);a(0,0,0,2.4*t,i,r+(n?0:.19),.074,n?.065:.011,.33,s,.067)}else{let t=e===`lily`,n=e===`iris`;for(let e=0;e<8;e++)a(0,0,0,e*2.4,.15+.07*c7(e),.13+.095*s7(e*4.1),.093,n?.025:.014,.24,c,.12,4);for(let e=0;e<(n?2:3);e++){let r=e*2.4,i=.117*s7(r),u=.12*c7(r),d=(n?.57:t?.49:.31)+.115*c7(3.91*e);o(i*.32,0,u*.32,.68*i,d,.68*u,.0047,c);let f=n?6:t?11:10;for(let e=0;e<f;e++){let c=r+u7*e/f;if(n)a(i,d,u,c,e%2?.052:.091,e%2?.086:-.061,.059,.034,.29,s,e%2?1:.56,5);else if(t){a(i,d,u,c,.104,e%2?.044:-.038,.052,.016,.32,s,1.04,4);let t=i+.064*s7(c),n=u+.064*c7(c);o(i,d,u,t-i,.093,n-u,.0029,s),o(t,d+.093,n,.025*s7(c),.012,.025*c7(c),.0025,l)}else a(i,d,u,c,.061,.019+.018*c7(c),.005,.014,.1,s,.95,3);a(i,d+.007,u,c,.021,.015,.007,.013,.21,l,1.13,2)}}}let u=new dc;return u.setAttribute(`position`,new ws(t,3)),u.setAttribute(`color`,new ws(n,3)),u.setIndex(r),u.computeVertexNormals(),u}function p7(e){let t={},n={value:0},r=[],i=[[`hosta`,`lily`],[`rush`,`pink`],[`fern`,`hosta`],[],[],[`rush`],[`rush`,`aster`],[`hosta`,`iris`]];return{plant:function(a,o,s){for(let{mesh:t}of r)e.remove(t),t.material.dispose(),t.dispose();r.length=0;let c=3419+a*2769+o*91,l=()=>(c=Math.imul(c,1664525)+0x3c6ef35f>>>0)/4294967296;for(let o of i[a]){t[o]??=f7(o);let i=new fp({side:2,roughness:.89,vertexColors:!0});i.onBeforeCompile=e=>{e.uniforms.seconds=n,e.vertexShader=`uniform float seconds;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
     #include <begin_vertex>
     float h=position.y;
     vec2 base=instanceMatrix[3].xz;
     float sway=sin(seconds*2.43+base.x*.56+base.y*.94);
     transformed.xz+=h*h*vec2(.13*sway+.051*sin(base.y*1.74+seconds*4.53),.046*sway);
    `),e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
     if(smoothstep(16.,23.,length(vViewPosition))>fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837)))))discard;
     float leaf=dot(diffuseColor.rgb,vec3(.17,.61,.22));
     outgoingLight+=diffuseColor.rgb*(.25+.13*leaf);
     #include <opaque_fragment>`)};let c=new od(t[o],i,360);c.receiveShadow=!0,c.frustumCulled=!1,c.count=0,c.instanceMatrix.setUsage(ir),e.add(c);let u=[],d=new q,f=new q,p=o===`hosta`||o===`rush`||o===`fern`;for(let e=-9;e<434;e+=p?.47:1.04)for(let t of[-1,1]){if(a===1&&t>0)continue;let n=.45+.34*c7(e*.79+t*1.76)+.19*s7(e*.53-t);if(!p&&l()>n||a===5&&l()>.21)continue;let r=p?2:1+ +(l()<.44);for(let i=0;i<r;i++){let r=1.79+.56*l()+i*(p?.54:.15)+.43*(1-n),a=e+l()*.45,o=(.61+.62*l())*(p?.612+.68*n:.83+.27*n);if(s.bridge&&Math.abs(a-s.bridge)<8.6)continue;s.point(t*r,a,d),d.y-=.03;let c=new J().makeRotationY(l()*u7).scale(f.setScalar(o)).setPosition(d);u.push({matrix:c,station:a})}}r.push({mesh:c,objects:u,cursor:0})}},move:function(e,t){n.value=t;for(let t of r){let{mesh:n,objects:r}=t;for(;t.cursor&&r[t.cursor-1].station>e-6;)t.cursor--;for(;r[t.cursor]?.station<e-6;)t.cursor++;n.count=0;for(let i=t.cursor;i<r.length;i++){let{matrix:t,station:a}=r[i];if(a>e+24||n.count>=n.instanceMatrix.count)break;n.setMatrixAt(n.count++,t)}n.instanceMatrix.needsUpdate=!0}}}}function m7(e){let t=[],n=[],r=[];for(let e=0;e<12;e++){let i=e*2.4,a=Math.sin(i),o=Math.cos(i),s=.05+.21*Math.random(),c=.49+.51*Math.random(),l=t.length/3;for(let i=0;i<=4;i++){let u=i/4,d=(1-u*u)*(.008+e%4*.0017),f=s*(.44+u*u*1.28);for(let e of[-1,1])t.push(a*f+o*e*d,c*u-.16*u**3,o*f-a*e*d),n.push(.07+u*1.7,.1+u*1.43,.05+u*.88);let p=l+2*i;i&&r.push(p-2,p-1,p,p,p-1,p+1)}}let i=new dc;i.setAttribute(`position`,new ws(t,3)),i.setAttribute(`color`,new ws(n,3)),i.setIndex(r),i.computeVertexNormals();let a=new od(i,new fp({side:2,vertexColors:!0,roughness:.8}),e);return a.receiveShadow=!0,a}var h7={"9-0":[245,350,[74,57,132,65,41,67,104],[191,65,250,57,42,68,218]],"9-1":[258,285,[65,60,125,69,38,70,98],[192,68,251,57,38,69,216]],"9-2":[356,288,[73,53,138,68,39,68,97],[192,72,245,53,39,74,211]],"9-3":[168,320,[21,58,115,74,36,74,69],[207,73,294,57,38,73,247]],"10-0":[242,201,[76,63,134,61,45,63,109],[191,61,249,65,46,63,214]],"10-1":[259,224,[31,65,112,65,42,68,75],[208,65,286,64,43,69,242]],"10-2":[253,205,[56,63,128,66,46,66,99],[189,66,257,58,44,66,218]],"10-3":[329,210,[69,48,134,63,38,59,101],[188,70,245,73,52,74,215]],"13-0":[348,321,[69,43,137,68,33,63,101],[198,75,235,60,56,75,212]],"13-1":[439,324,[71,29,148,59,22,55,99],[200,72,244,64,54,81,213]],"13-2":[323,344,[88,38,151,56,25,54,118],[185,71,216,58,49,77,199]],"14-0":[170,402,[59,68,122,64,57,71,92],[196,59,259,44,43,59,232]],"14-1":[225,330,[56,67,132,63,53,69,92],[187,57,255,48,41,57,227]],"14-2":[243,394,[59,66,127,59,51,70,89],[190,48,261,50,40,54,227]],"14-3":[229,374,[44,55,123,62,49,66,83],[194,62,273,51,43,66,234]],"15-0":[234,409,[57,65,121,68,58,73,91],[188,57,243,40,41,57,219]],"15-1":[195,392,[59,89,136,68,60,92,102],[189,67,264,31,29,60,231]],"15-2":[242,368,[48,66,121,73,56,74,96],[183,67,266,45,38,66,236]],"16-0":[230,312,[63,65,127,64,46,68,98],[191,59,258,48,38,58,219]],"16-1":[245,326,[63,54,126,60,42,62,97],[192,66,260,62,49,69,220]],"16-2":[245,310,[48,57,121,58,44,59,92],[198,62,268,62,47,66,227]],"16-3":[231,343,[57,53,122,62,46,65,99],[196,64,262,60,48,68,224]]},{sin:g7,PI:_7}=Math,{lerp:v7,smoothstep:y7}=ri;function b7(e,t,n){let[r,i,...a]=h7[e],{position:o,uv:s}=t.attributes,c=[],l=[],u=[],d=[],f=[],p=[];for(let[t,m,h,g,_,v,y]of a){let a=[];for(let e=0;e<o.count;e++){let c=800*s.getX(e)-r,l=(1-s.getY(e))*n-i;c>t-16&&c<h+16&&l>_-26&&l<v+26&&a.push([c,l,o.getZ(e)])}if(!a.length)throw Error(`Missing socket geometry for `+e);function b(e,t,o,s){let c=0,l=0;for(let[n,r,i]of a){let a=(e-n)**2+(t-r)**2;if(a>188)continue;let o=1/(3+a)**2;c+=o,l+=o*i}let u=l/(c||1)+.0018+o*.0045,d=(1-u/1.65)/n;s.push((e+r-400)*d,(n*.5-i-t)*d,u)}let x=h-t,S=(m+g)*.5;p.push(new Si((r+y)/800,1-(i+(_+v)*.5)/n,x/800,(v-_)/n));for(let e of[!0,!1])for(let a=0;a<=8;a++)for(let o=0;o<=28;o++){let s=o/28,p=a/8,y=v7(t-3,h+3,s),C=v7(m,g,s),w=Math.max(0,g7(s*_7))**.66,T=C+(_-S-3)*w,E=C+(v-S+2)*w,D=v7(T,E,.78)+x*.057*w,O=e?T:E,k=e?-1:1,A=O+k*x*.123*w,j=w*p*(1-.58*p);b(y,v7(A,O,p),j,c),b(y,v7(A,D+(e?.74:-.74)*w,p),j,l);let M=e?.26:.12,N=v7(y,(t+h)*.5,p*M),P=e?Math.max(4,x*.061):2;u.push((N+r)/800,1-(i+v7(A,O+k*P,p))/n),d.push(s,p,+!!e);let F=c.length/3-1;o&&a&&f.push(F-28-2,F-28-1,F-1,F-1,F-28-1,F)}}let m=new dc;for(let[e,t,n]of[[`position`,c,3],[`closed`,l,3],[`uv`,u,2],[`seam`,d,3]])m.setAttribute(e,new ws(t,n));return m.setIndex(f),{geo:m,pupils:p}}function x7(e,t,n){let[r,i]=e.split(`-`).map(Number),a=r*.53+i*1.72,o=8.9+1.24*g7(a),s=t%o,c=e=>y7(e,0,.074)*(1-y7(e,.113,.258)),l=Math.max(c(s-1.42-.39*g7(a)),c(s-o*.68),c(n-.21)),u=y7(n,.03,.44)*(1-y7(n,.44,1.12)),d=y7(n,.46,1.19)*(1-y7(n,1.77,3.54));return{close:v7(.061*y7(g7(t*1.8+a),.38,1),1,l),nod:u*(.053+.014*g7(a)),turn:d*.067*Math.cos(a)}}var S7=new mb().setMeshoptDecoder(S6),C7=new Tm,{sin:w7,cos:T7}=Math,E7=1.65;function e9(e){let t=new po,n=new fh(33,1,.1,10),r=new wi(1,1,{minFilter:pe,generateMipmaps:!0}),i=new su(new ep(2,2),new up({uniforms:{image:{value:r.texture},ratio:{value:1}},depthTest:!1,depthWrite:!1,vertexShader:`
   varying vec2 coord;
   void main(){coord=uv;gl_Position=vec4(position.xy,1.,1.);}`,fragmentShader:`
   uniform sampler2D image;
   uniform float ratio;
   varying vec2 coord;
   void main(){
    vec2 p=coord-.5;
    float r=dot(p,p);
    float radius=.004+.005*r;
    vec3 c=vec3(0.);
    // The soft bright circles are samples through the lens opening.
    for(int i=0;i<9;i++){
     float a=2.39996*float(i);
     vec2 offset=vec2(cos(a)/ratio,sin(a))*sqrt(float(i))*radius;
     c+=textureLod(image,coord+offset,1.35).rgb;
    }
    c*=.096*(1.-r*.86);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`}));i.renderOrder=-2,i.frustumCulled=!1,t.add(i);let a={value:null},o={value:null},s={value:.8},c={value:0},l={value:new K},u={value:new Y},d={value:new Y},f={value:new q},p={value:[new Si,new Si]},m=new up({uniforms:{cloth:a,edge:o,size:s,time:c,shift:l,tint:u,shade:d,action:f,pupils:p},alphaToCoverage:!0,vertexShader:`
   uniform float size,time;
   uniform vec2 shift;
   uniform vec3 action;
   #ifdef LIDS
    attribute vec3 closed,seam;
    varying vec3 lash;
   #endif
   varying vec3 n,projected;
   varying vec3 eye;
   void main(){
    vec3 p=position;
    #ifdef LIDS
     p=mix(p,closed,action.x);
     lash=seam;
    #endif
    // Keep the original lens projection attached to the surface during
    // neck rotation. Foreground strands remain in front of the cheeks.
    float w=1.-p.z/1.65;
    projected=vec3((uv-.5)*w,w);
    float head=smoothstep(-.216,.061,p.y);
    float yaw=head*(.042*sin(time*.89)+.022*cos(time*1.35)+action.z);
    float nod=head*(.022*sin(time*1.49)+.017*cos(time*.72)+action.y);
    mat3 turn=mat3(cos(yaw),0.,-sin(yaw),0.,1.,0.,sin(yaw),0.,cos(yaw));
    mat3 bow=mat3(1.,0.,0.,0.,cos(nod),sin(nod),0.,-sin(nod),cos(nod));
    vec3 pivot=vec3(.0,-.144,-.037);
    p=pivot+turn*bow*(p-pivot);
    p.y+=.005*sin(time*2.15)*(.78+.22*head);
    p.z+=.007*cos(time*2.15)*(1.-head);
    n=normalMatrix*turn*bow*normal;
    vec4 mv=modelViewMatrix*vec4(p,1.);
    eye=-mv.xyz;
    gl_Position=projectionMatrix*mv;
    gl_Position.xy+=shift*gl_Position.w;
   }`,fragmentShader:`
   varying vec3 n,projected,eye;
   uniform vec3 action;
   uniform vec4 pupils[2];
   #ifdef LIDS
    varying vec3 lash;
   #endif
   uniform sampler2D cloth,edge;
   uniform vec3 tint,shade;
   uniform float time;
   void main(){
    vec2 uv=projected.xy/projected.z+.5;
    float edgeDist=max(0.,abs(uv.x-.5)-.5);
    float side=smoothstep(.0,.11,edgeDist);
    float seam=edgeDist*(.41+.23*cos(94.*uv.y+6.*edgeDist));
    vec2 weave=vec2(uv.x<.5?max(uv.x,seam):min(uv.x,1.-seam),uv.y);
    weave.y+=side*.014*sin(uv.y*29.+edgeDist*13.);
    vec3 surface=texture2D(cloth,weave).rgb;
    float a=texture2D(edge,uv).r;
    surface*=1.-.84*side;
    a*=smoothstep(.0,.008,min(uv.y,1.-uv.y));
    if(a<.29)discard;
    vec3 N=normalize(n);
    #ifdef LIDS
     N=normalize(cross(dFdx(eye),dFdy(eye)));
     if(N.z<0.)N=-N;
    #endif
    vec3 V=normalize(eye);
    vec3 L=normalize(vec3(.71*sin(time*.47)-.45,.78,1.));
    float key=clamp(dot(N,L),0.,1.);
    float glint=pow(max(0.,dot(N,normalize(V+L))),25.);
    float rim=pow(1.-clamp(dot(N,V),0.,1.),2.)*smoothstep(.0,.89,N.x);
    vec3 base=surface*(shade*.43+(.3+.38*key)*tint);
    float light=smoothstep(.04,.71,dot(surface,vec3(.26,.65,.09)));
    vec3 radiance=base+glint*light*tint*.085+rim*tint*.086;
    float flame=(.18+.017*sin(time*7.)+.01*cos(time*9.))*pow(1.-uv.y,2.);
    radiance+=vec3(1.,.47,.16)*flame*sqrt(surface);
    #ifdef LIDS
     float arch=sin(lash.x*3.14159265);
     float sweep=action.x;
     float contact=smoothstep(.80,.963,lash.y)*lash.z;
     float crease=exp(-525.*(lash.y-.32)*(lash.y-.32))*lash.z;
     float lightWrap=1.+.22*arch*sin(3.14*lash.y)-.24*crease;
     // Soft occlusion at the folding crease. Keep the shadow of
     // the lashes separate from the stretched skin of the lid.
     radiance=pow(max(radiance,vec3(.001)),vec3(.94))*lightWrap*(1.-.98*contact);
     radiance*=.87+.11*arch;
     float blend=smoothstep(0.,.26,lash.y)*smoothstep(.0,.37,arch);
     gl_FragColor=vec4(radiance,blend*smoothstep(.02,.23,sweep));
    #else
     // A catchlight from the swinging lantern moves across each cornea.
     for(int i=0;i<2;i++){
      vec4 socket=pupils[i];
      vec2 p=(uv-socket.xy)/socket.zw;
      vec2 offset=vec2(-.058+.036*sin(time*.78),.092+.048*sin(time*.62));
      float glimmer=length((p-offset)*vec2(1.,.345));
      float shine=(1.-smoothstep(.0,.045,glimmer))*.53+.075*exp(-19.*glimmer);
      radiance+=vec3(1.,.88,.69)*shine*(1.-action.x);
     }
     gl_FragColor=vec4(radiance,smoothstep(.29,.83,a));
    #endif
    #include <colorspace_fragment>
   }`}),h=new up({uniforms:m.uniforms,vertexShader:m.vertexShader,fragmentShader:m.fragmentShader,defines:{LIDS:1},transparent:!0,side:2,depthWrite:!1,forceSinglePass:!0}),g=null,_=0,v=0,y=0,b=!1,x=0,S=``,C=-1,w=null,T=0,E=0;return{dress:async function(e,n,r,i){let c=++_;b=!1,v=0,y=0,C=-1,T=0,E=0,S=e,w&&=(t.remove(w),w.geometry.dispose(),null),g&&=(t.remove(g),g.geometry.dispose(),null),a.value?.dispose(),o.value?.dispose();let[l,f]=e.split(`-`).map(Number);x=({9:[.51,.52,.64,.41],10:[.5,.52,.52,.61],12:[.52,.5,.53,.49],13:[.63,.744,.612,.705],14:[.41,.48,.5,.49],15:[.49,.45,.5],16:[.49,.51,.5,.49]}[l]?.[f]??.5)-.5,s.value=l<11?.8:800/1062;try{let[{scene:s},l,f]=await Promise.all([S7.loadAsync(`./speakers/`+e+`.glb`),C7.loadAsync(`./art/`+e+`.webp`),C7.loadAsync(`./speakers/`+e+`.png`)]),v;if(s.updateMatrixWorld(!0),s.traverse(e=>{e.isMesh&&(v=e)}),c!==_){v.geometry.dispose(),l.dispose(),f.dispose();return}let y=v.geometry,x=y.getAttribute(`position`),S=new Float32Array(x.count*3),C=new q;for(let e=0;e<x.count;e++)C.fromBufferAttribute(x,e).applyMatrix4(v.matrixWorld).toArray(S,e*3);y.setAttribute(`position`,new bs(S,3)),y.computeBoundingSphere(),l.colorSpace=Tn,l.anisotropy=4,a.value=l,o.value=f,u.value.set(0xffffff).lerp(new Y(r),n===3||n===5?.61:.39),d.value.set(0xffffff).lerp(new Y(i),.56),g=new su(y,m),g.frustumCulled=!1;let T=b7(e,y,l.image.height);p.value=T.pupils,w=new su(T.geo,h),w.frustumCulled=!1,t.add(g,w),b=!0}catch(e){c===_&&console.warn(`Standard distance witness selected`,e)}},draw:function(a,o,u,d,p,m){let h=o.aspect,g=h<=1,_=Math.min(512,Math.round(740/h));r.setSize(Math.round(_*h),_),i.material.uniforms.ratio.value=h,e.setRenderTarget(r),e.render(a,o),e.setRenderTarget(null),v+=u,y+=(Number(!!p)-y)*(m?1:1-Math.exp(-u*9));let b=m?0:d;c.value=b,p!==T&&(C=-1,T=p),E+=(+(p===2)-E)*(m?1:1-Math.exp(-u*3.1)),C=p?Math.max(0,C)+u:-1;let D=x7(S,v,C);m?f.value.set(0,0,0):f.value.set(D.close,D.nod,D.turn),w.visible=f.value.x>.02;let O=ri.smoothstep(y,0,1),k=m?0:1-Math.exp(-v*.68),A=(g?.93:1.04)+.046*k+.02*O+.083*E;n.fov=2*Math.atan(.5/(E7*A))*180/Math.PI,n.aspect=h,n.updateProjectionMatrix(),n.position.set(.051*w7(b*.34),.018*T7(b*.56),E7),n.lookAt(0,0,0);let j=g?x*s.value*1.81/h:0;l.value.set(-j-(g?0:.51*O),(g?-.112+.324*O:.006)-E*.026),e.render(t,n)},dispose:function(){_++,b=!1,g?.geometry.dispose(),w?.geometry.dispose(),a.value?.dispose(),o.value?.dispose(),m.dispose(),h.dispose(),r.dispose(),i.geometry.dispose(),i.material.dispose()},available:()=>b,reset(){v=0,y=0,C=-1,T=0,E=0}}}var t9={"9-0":[.4387,.5785,.593,.532,.473],"9-1":[.45,.5949,.657,.583,.519],"9-2":[.5745,.7141,.655,.577,.512],"9-3":[.3005,.5187,.624,.503,.413],"10-0":[.4417,.5676,.743,.678,.619],"10-1":[.4222,.6265,.72,.607,.514],"10-2":[.4414,.5903,.739,.647,.572],"10-3":[.5414,.6787,.733,.646,.577],"14-0":[.323,.501,.569,.468,.398],"14-1":[.4,.558,.637,.552,.485],"14-2":[.417,.588,.578,.497,.429],"14-3":[.394,.581,.597,.505,.423],"15-0":[.406,.566,.559,.469,.409],"15-1":[.37,.535,.578,.492,.414],"15-2":[.417,.587,.601,.519,.451],"16-0":[.414,.562,.657,.584,.524],"16-1":[.431,.583,.641,.572,.513],"16-2":[.425,.589,.658,.582,.516],"16-3":[.412,.565,.624,.545,.486],"13-0":[.568,.701,.643,.559,.504],"13-1":[.684,.82,.607,.561,.493],"13-2":[.556,.652,.625,.554,.49],"13-3":[.65,.763,.652,.563,.499]},n9=sb;function r9(e){let t=e.pilgrim.clone(),n=e.witnessHead.clone(),r=e.witnessHair.clone(),i=e.witnessWrap.clone(),a=e.witnessBeard.clone();t.add(n);for(let e of[i,r,a])e.position.set(0,0,0),n.add(e);let o=e.kabuto.clone();o.position.set(0,.15,0),o.scale.setScalar(.87),n.add(o);let s={value:null},c={value:new Si},l={value:.5},u=0;return{root:t,paint:function(e){let t=e.onBeforeCompile;e.customProgramCacheKey=()=>`witness`,e.onBeforeCompile=e=>{t(e),Object.assign(e.uniforms,{portrait:s,anchor:c,mouth:l}),e.fragmentShader=`uniform sampler2D portrait;uniform vec4 anchor;uniform float mouth;
`+e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`
    float height=localPos.y-.069;
    float vertical=height>0.?mix(anchor.w,anchor.z,height/.032):mix(anchor.w,mouth,-height/.033);
    float horizontal=anchor.x+localPos.x*anchor.y;
    vec3 albedo=texture2D(portrait,vec2(horizontal,vertical)).rgb;
    float skin=smoothstep(.04,.081,localPos.z)*(1.-smoothstep(.059,.081,abs(localPos.x)));
    skin*=smoothstep(-.086,-.043,height)*(1.-smoothstep(.071,.098,height));
    // Keep the curved eye sockets, eyes and eyelids lit independently.
    skin*=smoothstep(.002,.006,length(vec2((abs(localPos.x)-.031)*.52,height-.032)));
    vec3 base=vec3(.5,.253,.148);
    diffuseColor.rgb=mix(diffuseColor.rgb,mix(base,albedo*1.18,.88),skin);
    #include <roughnessmap_fragment>`)}},dress:function(e){let[d,f]=e.split(`-`).map(Number),p=d===10,m=d===14||d===15,h=d===13||d===16,g=t9[e]?e:`14-2`,[_,v,y,b,x]=t9[g];c.value.set((_+v)*.5,(v-_)/.063,y,b),l.value=x,s.value?.dispose(),s.value=n9.load(`./art/`+g+`.webp`),s.value.colorSpace=Tn,u=+!!p,a.visible=p||e===`14-1`||e===`14-3`,a.scale.y=[.79,1,1.08,.72][f],i.visible=h||e===`9-0`,r.visible=!m,o.visible=m,n.scale.set(1+(p?.09:h?-.044:0),1+(f-1.5)*.032,1),t.scale.set(1+(m?.14:p?.063:0),m?1.091:p?1.031:h?1.025:1,1),t.traverse(e=>{e.material&&(e.material.name===`locks`&&e.material.color.set(p?6841953:1381913),e.material.name===`streak`&&e.material.color.set(p?8616816:2958625),e.material.name===`tie`&&e.material.color.set([8626834,0xb85c26,7943985,4351331][f]),e.material.name===`robe`&&e.material.color.set((p?[8405286,5132371,3292472,6894883]:d===15?[6370092,5514530,6497319][f]:m?[1451817,3355443,4409666,2367795]:d===16?[5861738,4801079,4154724,4678503]:h?[5464146,4668725,6895917,3490107]:[8537393,2907219,3748150,2578776])[f]))})},greet:function(e,r){n.rotation.set(.031+.027*Math.sin(e*1.72)+u*.1+.17*Math.sin(r*Math.PI),.043*Math.sin(e*.74)+.14*(1-r),.032*Math.sin(e*.96)),t.rotation.z=.008*Math.sin(e*1.35),n.position.y=1.371+.006*Math.sin(e*2.35)},dispose(){s.value?.dispose()}}}var{sin:i9,cos:a9,PI:o9}=Math,s9=o9*2,c9=(e=0,t=0,n=0)=>new q(e,t,n),l9=c9(0,-1,0),u9=ri.lerp,d9=(e,t,n)=>ri.smoothstep(n,e,t),f9=(e,t,n)=>Math.max(e,Math.min(t,n));function p9(e,t,n,r,i,a,o){let s=r.clone().sub(n),c=f9(Math.abs(a-o)+1e-4,s.length(),a+o-1e-4);s.normalize();let l=(c*c+a*a-o*o)/(2*c),u=Math.sqrt(Math.max(0,a*a-l*l)),d=i.addScaledVector(s,-i.dot(s)).normalize().multiplyScalar(u).addScaledVector(s,l).add(n),f=s.multiplyScalar(c).add(n);return e.position.copy(n),t.position.copy(d),e.quaternion.setFromUnitVectors(l9,d.clone().sub(n).normalize()),t.quaternion.setFromUnitVectors(l9,f.clone().sub(d).normalize()),f}var m9=[.035,-.263,.37,-.068,.43,-.14,0],h9=[.17,.23,.302,.44,1.96,.52,-.082],g9=[.36,-.246,.21,1.74,.22,.93,-.083],_9=[[0,m9],[.28,h9],[.39,[.086,.16,.414,.14,1.15,.26,.08]],[re,[0,-.078,.49,0,.048,-.13,.478]],[.7,[-.18,-.34,.353,-.87,-.57,-.62,.35]],[1,m9]],v9=[[0,m9],[.27,g9],[.39,[.29,-.309,.342,1.05,-.13,.49,.069]],[re,[0,-.335,.454,0,-.245,-.145,.5]],[.71,[-.28,-.234,.29,-1.62,.091,-.931,.32]],[1,m9]],y9=[[0,m9],[.25,[-.29,-.352,.24,-1.42,-.75,-.79,-.062]],[.4,[-.138,-.27,.407,-.75,-.43,-.48,.13]],[re,[0,-.138,.49,0,.088,.064,.466]],[.72,[.25,.04,.305,.98,1.17,.77,.263]],[1,m9]];function b9(e,t,n=!1){if(n&&t>.52){let n=(t-re)/(1-re),r=b9(e,re),i=e===1?[.155,-.307,.347,.78,-.19,.25,.19]:e===2?[-.16,-.28,.337,-.76,-.34,-.53,.145]:[.121,.056,.325,.51,.883,.225,.21];return r.map((e,t)=>u9(u9(e,i[t],1-(1-Math.min(1,n/.48))**2),m9[t],d9(.34,1,n)))}let r=[_9,v9,y9][e],i=r.findIndex(([e])=>e>=t);if(i<=0)return m9.slice();let[a,o]=r[i-1],[s,c]=r[i],[l,u]=r[Math.max(0,i-2)],[d,f]=r[Math.min(r.length-1,i+1)],p=(t-a)/(s-a),m=1-p;return o.map((e,t)=>{let n=i===1||i===2?0:(c[t]-u[t])/(s-l),o=i===1||i===r.length-1?0:(f[t]-e)/(d-a);return e+(c[t]-e)*p*p*(3-2*p)+(s-a)*p*m*(m*n-p*o)})}var x9=2.38;function S9(e,t){let n=ri.euclideanModulo(e/s9+(t===1?0:.5),1),r=.268,i=x9*r*.5;if(n<r)return{z:i-n*x9,y:0,pitch:0};let a=(n-r)/.732;return{z:u9(-.31892,i,d9(.15,.91,a))-.148*i9(s9*a),y:.27*i9(o9*a)**2*(1+.58*a9(o9*a)),pitch:.84*i9(o9*a)**2*(1+a9(o9*a))-.24*i9(o9*a)**3}}function C9(e,{t,gait:n,pace:r,ready:i,cut:a,style:o=0,guarding:s=0,wind:c=0,hurt:l=0,dead:u=0,kneel:d=!1,duck:f=0,stagger:p=0,brace:m=0,low:h=!1,back:g=1,sideStep:_=0,deflect:v=!1,finish:y=0,feet:b=null,impactSide:x=1}){let S=i9(n+.72)*r,C=i9(t*2.15),w=(1-i)*(1-r),T=o===1?g9:h9,E=c*c,D=b9(o,a,v),O=f9(0,s+m,1),k=h?[-.187,-.375,.362,.68,-.46,-.31,-.047]:[-.187,-.226,.385,.68,.236,-.38,-.045],A=e=>d9(0,.71,e)*(1-d9(.71,1,e)),j=f9(0,A(l)+A(p)*.86,1),M=x*j,N=rb(a,o,v),P=d9(.15,.55,u),F=d?0:d9(.43,.88,u),I=d9(.045,.23,u),ee=d9(.02,.23,u),te=d9(.13,.41,y)*(1-d9(.76,1,y));for(let e=0;e<7;e++){let t=u9(D[e],T[e],E*(1-d9(.2,.34,a)));t=u9(t,k[e],O),t=u9(t,[.231,-.336,.26,1.06,-.34,.19,-.15][e],j),t=u9(t,[.235,-.28,.201,.615,-.63,.43,-.093][e],te),t=u9(t,[.31,-.42,.206,1.25,-.63,-.43,-.07][e],I),D[e]=u9(t,[.18,-.204,.284,.026,.008,.036,-.1][e],f)}let[L,ne,R,re,z,ie,ae]=D,oe=i9(o9*a),B=Math.max(i,f,d9(0,.15,a)*(1-d9(.86,1,a))),se=ae*B,ce=.029*i9(o9*d9(.44,.62,u))+.022*i9(o9*d9(.8,.96,u)),le=e.body,ue=-.038*a9(n*2-1.6)*r,de=b?(b[0].lift-b[1].lift)*.71:0,fe=.019*i9(t*1.6)+.03*_+de+.046*M,pe=.872-.096*i+C*.007-.018*E-.026*j-.023*O+ue-.058*r-.09*oe-.292*f-.337*P-.175*F-ce;le.position.set(fe-.021*S-.08*F,pe,se+.055*i-.22*ee+.08*F),le.rotation.set(.061+.21*r+.052*i+.2*oe-.285*j+.987*f+(d?.14:.37)*P+.96*F-.23*i9(o9*d9(0,.33,u)),u9(-.162*w-.23*S,ie,B)+.22*M,-.052*S-.05*f+.185*M-.33*F,`YXZ`),e.head.rotation.set(.065+.025*C-.13*r-.084*i+(d?-.24:.17)*P-.19*F+.561*f,-le.rotation.y*.76-.044*i9(t*1.53)-.28*M,-.024*S-.18*M);let me=c9(0,.446,0).applyQuaternion(le.quaternion).add(le.position),he=c9(L,ne+.009*C,R).add(me),ge=new ii().setFromEuler(new la(-z,re,-.22+(o===1?1.48:o===2?-.72:0)*Math.max(E,d9(.05,.29,a)*(1-d9(.71,.994,a))),`YXZ`)),_e=new ii().setFromEuler(new la(.32-.27*r+.149*S,.95+.72*r,.2,`YXZ`)),ve=e.blade;ve.quaternion.copy(_e).slerp(ge,B);let ye=c9(0,0,1).applyQuaternion(ve.quaternion),be=e=>c9(.235*e,0,0).applyQuaternion(le.quaternion).add(me);for(let e=0;e<3;e++)for(let e of[1,-1]){let t=he.clone().addScaledVector(ye,e*.074).sub(be(e));t.length()>.629&&he.addScaledVector(t,.629/t.length()-1)}for(let t of[-1,1]){let o=t===1?`R`:`L`,s=be(t),c=c9(t*(.313+.042*r),pe-.132+.129*r+.048*t,.143-S*t*.293+.05*r);t===1&&(c.z-=.18*r);let l=c.lerp(he.clone().addScaledVector(ye,t*.074),B);l.lerp(t===1?c9(.365,.796,-.05):c9(-.292,.739,.146),I),d?l.lerp(c9(.255*t,.47,-.02+.18*t),P):l.lerp(t===1?c9(.298,.096,.566):c9(-.372,.095,.47),P);let u=e[`hand`+o];u.position.copy(p9(e[`arm`+o],e[`fore`+o],s,l,c9(.71*t,-.96,-.76),.297,.336)),u.quaternion.copy(ve.quaternion),t===-1&&u.quaternion.slerp(e.foreL.quaternion,1-B),u.quaternion.slerp(e[`fore`+o].quaternion,I),t===1&&ve.position.copy(u.position).addScaledVector(ye,-.074);let p=S9(n,t),m=t===1,h=b?.[+!!m],_=(1-d9(.08,.47,a))*(1-P)*(1-f),v=m?N.z*B:Math.min(0,se)*1.1,y=m?0:d9(.22,.51,se),x=.625*y,C=.19*i9(x)+.087*(a9(x)-1),T=c9(t*(.139+.098*i+.037*w),.09+r*p.y+C+(m?N.lift*B:0),t*(.134*w+.206*i)+r*p.z*g+v+.118*y);h&&(T.y+=h.lift*_,T.x+=h.dx*_,T.z+=h.dz*_),t===-1&&(T.z-=.255*ee,T.y+=.087*i9(o9*ee));let E=d&&m?0:P;T.z=u9(T.z,d&&m?.29:-.584+.079*t,P),T.y+=E*.044;let D=d9(.3,1,f);T.lerp(c9(t*.162,.274+.057*t,-.229+.067*t),D);let O=c9(t*.111+le.position.x,pe-.014,se+.018*i-.22*ee+.08*F),k=e[`foot`+o];k.position.copy(p9(e[`thigh`+o],e[`shin`+o],O,T,c9(t*(.13+.33*i),0,1),.423,.373)),k.rotation.set(p.pitch*r+x+.84*E+.74*D+(m?N.roll*B:0),t*(.097+.264*i)+(h?.turn||0)*_,0,`YXZ`)}}var{sin:w9,cos:T9,PI:E9}=Math,eS=2*E9;ri.clamp;var tS=[[`pagoda`,`maple`,2,9287342,0xffe6be,0xb7bd99],[`ferry`,`pine`,1,9555418,0xffe6bc,0xc0ad8e],[`bellhouse`,`bamboo`,2,7968128,0xf4ffbc,7698770],[`gatehouse`,`pine`,3,4472152,0xffad6b,5656408],[`pagoda`,`fir`,1,0xaec5d5,0xeaf6ff,0xd4e3ef],[`kiln`,`pine`,5,9523262,0xff773f,6373427],[`granary`,`maple`,4,0xc8b689,0xffda8a,0xa78242],[`pagoda`,`maple`,0,0xbea6ae,0xffe6d3,0xac968b]];async function nS({renderer:e,i:t,parts:n,player:r,glow:a,shadow:o,step:s,lighting:f,texture:p}){let[m,h,g,_,v,y]=tS[t],b=t===3||t===5,x=t===4,S=new po,C=new fh(54,1,.08,230),w=new Set,T=[],E=[],D=function(e){return[{x:0,z:13},{x:0,z:-17},...c[e%4].map(([t,n])=>({x:e>=4?-t:t,z:n}))]}(t),O=[],k=[],A=61893+t*2727,j=()=>(A=Math.imul(A,1664525)+0x3c6ef35f>>>0)/4294967296,M=e=>(w.add(e),e),N=(e,t)=>{let n=new su(M(e),M(t));return S.add(n),n};S.background=new Y(_),S.fog=new uo(_,b?.019:t===1?.014:.022);let P=new yh(v,b?1.34:x?3.5:5.21);P.position.set(-14,25,-21),P.castShadow=!0,Object.assign(P.shadow.camera,{left:-27,right:27,top:27,bottom:-27,near:1,far:90}),P.shadow.mapSize.set(1536,1536),P.shadow.normalBias=.027,P.shadow.bias=-2e-4;let F=new eh(x?0xe5f2ff:b?7695778:0xd5e9f4,b?6370867:6376770,b?.88:1.26),I=new yh(b?0xff9441:0xffe6c6,b?.56:.71);I.position.set(6,4,9),S.add(P,P.target,F,I);let ee=N(new tp(177,48,20),new up({uniforms:{sky:{value:S.background},light:{value:new Y(v)},zenith:{value:new Y(b?725025:t===1?2123400:3427425)},cloud:{value:wx(`mossc`)},time:{value:0}},side:1,depthWrite:!1,vertexShader:`varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 dir;uniform vec3 sky,light,zenith;uniform sampler2D cloud;uniform float time;
  void main(){vec3 v=normalize(dir);float h=max(.0,v.y);
   vec2 st=v.xz/(.08+h)*.33+vec2(time*.001,0.);
   float n=texture2D(cloud,st).g+texture2D(cloud,st*3.).g*.3;
   vec3 tint=mix(sky,zenith,smoothstep(.03,.81,h));
   tint=mix(tint,sky*1.6,smoothstep(.13,.41,n)*.65*smoothstep(.02,.24,h));
   float halo=max(0.,dot(v,normalize(vec3(-.69,.39,-.74))));
   gl_FragColor=vec4(tint+light*(.34*pow(halo,12.)+3.*pow(halo,480.)),1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`}));for(let e=0;e<2;e++){let n=new ep(1,1,160,12),r=n.attributes.position;for(let i=0;i<r.count;i++){let a=i%161*eS/160,o=1-Math.floor(i/161)/12,s=17+w9(5*a+t+e)*7+T9(12*a+2*t)*3+w9(23*a+e)*1.7+w9(47*a)*.97,c=44+e*21+o*23+w9(a*14+e)*3;r.setXYZ(i,w9(a)*c,-6+o*(s+e*11+6),T9(a)*c),n.attributes.uv.setXY(i,a*7,o*4)}n.computeVertexNormals(),N(n,new fp({side:2,map:wx(`mossc`),color:x?0xcbd6de:4478530,roughness:.96}))}let te=[],L=new to,ne=1057+983*t,R=()=>(ne=Math.imul(ne,1664525)+0x3c6ef35f>>>0)/4294967296,re=new Map;function z(e,t,n,r=1,i=0,a=0,o=1){re.has(e)||re.set(e,[]);let s=new J().makeRotationY(i).scale(new q(r*o,r,r*o)).setPosition(t,a,n);re.get(e).push({x:t,z:n,matrix:s})}function ie(e,t,n,r){T.push({x:e,z:t,w:n,h:r})}function ae(e,t,n){let r=a(0xff9f40,1.57,.57);r.position.set(e,n,t),M(r.material),S.add(r),O.push(r)}for(let e of[-27,-9,9,27])for(let n of[-27,-9,9,27]){let r=Math.sign(e),i=t===1&&e>18,a=(t===1||t===3)&&e===9&&Math.abs(n)===9,o=[2,4,6].includes(t);if((n===9&&(e===-9&&[2,5,6].includes(t)||e===9&&[4,5,7].includes(t))||e===-9&&n===-9||e===27&&n===27||e===9&&n===-27)&&t!==1&&t!==3)z(m,e,n,t===4?1.12:1,-r*.61),ie(e,n,4.3,4.3),t===5&&ae(e-r*1.4,n+1.91,.73);else if(a){z(`ferry`,e,n,1.14,n>0?.47:-.68),ie(e,n,6.17,6.17);for(let t of[-1,1])z(`toro`,e+t*5.88,n+5.88,.97),ae(e+t*5.88,n+5.88,1.21)}else if(i)z(`ferry`,27,n,1.27,-1.58),ie(28,n,6.56,6.41),Math.abs(n)===27&&ie(28,Math.sign(n)*34,6.56,1);else if(o&&j()<.52){for(let r=0;r<5;r++)z(h,e+j()*5-2.5,n+j()*5-2.5,t===2?.81:6+j()*5,j()*eS);z(`rocks`,e,n,5.5,j()*eS,-.34),ie(e,n,3.8,3.8)}else{let i=t===3||j()<.45?`shop`:`inn`,a=-r*E9/2;z(i,e-r*1.36,n,1,a),ie(e,n,2.52,3.99),z(`basket`,e-r*2.83,n+1.86,.89),z(`crate`,e-r*2.62,n-1.72,.69,.34);for(let t of[-1,1])ae(e-r*2.12,n+t*2.88,1.99)}if(!(i||a))for(let r of[-1,1]){let i=e+r*4.79,a=n+r*4.27;z(h,i,a,t===2?.85:6.7+j()*3.8,j()*eS,-.05),ie(i,a,.56,.56),te.push([i,a,3.54]);for(let e=0;e<5;e++)z(`shrub`,i+j()*2.2-1.1,a+j()*2-1,j()*.76+.36,j()*eS)}}for(let e of[-1,1]){for(let n=-5;n<=5;n++){let r=n*7.7;(t!==1||e<0)&&z(`wall`,e*36,r,1.09,-e*E9/2),n===0?z(`gatehouse`,0,e*35,1.24,e<0?0:E9):z(`wall`,r,e*36,1.1,e<0?0:E9),t===1&&e>0?n%3==0&&z(`ferry`,39,r,1.22,1.7):z(h,e*(39+j()*4),r,t===2?1.32:9+j()*6,j()*eS),z(h,r,e*(39+j()*4),t===2?1.38:9+j()*5,j()*eS)}for(let t of[-26,-7,7,26])z(`toro`,e*2.91,t,1.21,.35),ie(e*2.91,t,.64,.64),ae(e*2.91,t,1.47)}if([0,2,7].includes(t)){z(`gatehouse`,0,-7,1.26);for(let e of[-1,1])ie(e*3.3,-7,.88,1.3)}for(let e of[-1,1])for(let n of[-31,-21,-14,-4,4,14,22,31]){if(e===1&&(t===1||t===3)&&Math.abs(n)<=14||(t===5||t===6||t===1)&&Math.abs(n)===14)continue;let r=e*(3.25+R()*.92),i=n+R()*.92;if(z(h,r,i,t===2?1.14:9.1+R()*5,R()*eS,-.17,t===2?1:1.21),ie(r,i,.67,.67),te.push([r,i,2.52+R()*.79]),n===14||n===-21){let t=e*2.48;z(`toro`,t,i,1.43,R()),ie(t,i,.53,.53),ae(t,i,1.74)}}let oe=M(new Tf(1,1)),B=oe.attributes.position;for(let e=0;e<B.count;e++){let t=B.getX(e),n=B.getY(e),r=B.getZ(e),i=1+.09*w9(9*t+3*n+2*r)+.08*T9(4*r+8*n);B.setXYZ(e,t*i,n*i,r*i)}oe.computeVertexNormals();let se=M(new od(oe,M(new fp({map:wx(`mossc`),roughness:.88,bumpMap:wx(`mossc`),bumpScale:.042})),te.length*11));se.receiveShadow=se.castShadow=!0,re.set(`pebble`,[]);let ce=0;for(let[e,n,r]of te)for(let i=0;i<11;i++){let i=R()*eS,a=R()*r*.77,o=e+a*T9(i),s=n+a*w9(i);if(e7(o,s)<1.64)continue;let c=(.13+.61*R()**2)*Math.min(1,(e7(o,s)-1.21)*.78);L.position.set(o,-.089*c,s),L.rotation.set(R()*.34,R()*eS,R()*.42),L.scale.set(c*(.8+R()*.58),c*(.51+R()*.53),c*.88),L.updateMatrix(),se.setMatrixAt(ce,L.matrix),se.setColorAt(ce++,new Y(x?0xf9fcff:t===5?0x996c49:R()<.5?8883814:0x9ea197).multiplyScalar(.69+R()*.78)),re.get(`pebble`).push({x:o,z:s,matrix:L.matrix.clone()})}if(se.count=ce,S.add(se),L.rotation.set(0,0,0),t===3)for(let e of[-22,0,23]){z(m,0,e,1.08);for(let t of[-1,1])ie(t*2.7,e,.78,1.34)}for(let e=0;e<D.length;e++){let{x:r,z:s}=D[e];if(e<2){let a=r9(n);a.root.traverse(e=>{e.material&&(e.material=M(e.material.clone()),f.fabric(e.material),e.material.name===`complexion`&&a.paint(e.material),e.castShadow=!0)}),a.dress(i[t].people[e][1]);let c=o(1.7,1.1);M(c.material),M(c.geometry),a.root.add(c),a.root.position.set(r,.012,s),S.add(a.root),E.push(a)}else{z([`basket`,`pot`,`crate`,`bucket`][(t+e)%4],r,s,.88,.38,.012);let n=o(1.85,1.85);M(n.material),M(n.geometry),n.position.set(r,.038,s),S.add(n)}ie(r,s,.69,.69);let c=new su(M(new Ef(.144)),M(new gl({color:0xffdc72}))),l=a(0xffb025,1.1);M(l.material),c.add(l),S.add(c),k.push(c)}let{layer:le,mirror:ue}=r7({scene:S,renderer:e,i:t,texture:p,own:M,lights:O,beds:te,groups:re,rand:R,soil:y,floor:g});re.delete(`pebble`),(t===1||t===3)&&i7({i:t,scene:S,layer:le,mirror:ue,own:M,time:ee.material.uniforms.time});let de=M(new od(M(f7([`lily`,`pink`,`fern`,`hosta`,`rush`,`rush`,`aster`,`iris`][t])),M(new fp({side:2,vertexColors:!0,roughness:.87})),te.length*12));de.receiveShadow=!0;let fe=M(m7(te.length*104));M(fe.geometry),M(fe.material),fe.material.color.set([6583350,8684364,4547377,3756851,0xc1d4e5,7954739,0xd4a03e,5599289][t]),fe.material.onBeforeCompile=e=>{e.uniforms.seconds=ee.material.uniforms.time,e.vertexShader=`uniform float seconds;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
   #include <begin_vertex>
   vec2 root=instanceMatrix[3].xz;
   transformed.x+=.22*position.y*position.y*sin(seconds*2.+dot(root,vec2(.73,.41)));
  `)};let pe=0,me=0;for(let[e,n,r]of te)for(let i=0;i<104;i++){let a=t===6?4.7:r,o=j()*eS,s=j()*a,c=e+s*w9(o),l=n+s*T9(o);e7(c,l)<1.44||(L.position.set(c,.004,l),L.rotation.y=j()*eS,L.scale.setScalar((.34+j()*.77)*(t===6?1.38:t===3||x?.34:.84)),L.updateMatrix(),fe.setMatrixAt(pe++,L.matrix),i<12&&!x&&(L.scale.setScalar(.68+j()*.63),L.updateMatrix(),de.setMatrixAt(me++,L.matrix)))}fe.count=pe,de.count=me,S.add(fe,de);let he=new Float32Array(2040),ge=M(new dc);ge.setAttribute(`position`,new bs(he,3));let _e=new of(ge,M(new ef({color:[0xffb360,0xfffdca,0xd9fba2,0xff9f42,0xffffff,0xff6419,0xffcd6c,0xffdef5][t],size:x?.046:t===7?.058:.023,opacity:x?.81:.7,transparent:!0,depthWrite:!1})));_e.frustumCulled=!1,S.add(_e);let ve=Array.from({length:680},()=>[j()*35,j()*12,j()*35,j()+.41]),ye=[0,2,6,7].includes(t)?o7():null;if(ye){ye.season(t,[0xef4813,0,0xa9d342,0,0,0xf3631b,0xfca834,0xffbdde][t]);let e=M(ye.mesh);M(e.material),M(e.geometry),S.add(e);let n=M(new od(e.geometry,e.material,3400));for(let e=0;e<3400;e++){let[r,i]=te[e%te.length],a=R()*eS,o=R()*4.91;L.position.set(r+o*T9(a),.029,i+o*w9(a)),L.rotation.set(0,eS*R(),0),L.scale.setScalar((.54+R()*.83)*(t===7?.049:.085)),L.updateMatrix(),n.setMatrixAt(e,L.matrix),n.setColorAt(e,new Y(.31+R()*.51,.17+R()*.94,.22+R()*.41))}S.add(n)}let be=[fe,de].map(e=>{let t=new Map;for(let n=0;n<e.count;n++){let r=new J;e.getMatrixAt(n,r);let i=Math.floor(r.elements[12]/6),a=Math.floor(r.elements[14]/6),o=i*32+a;t.has(o)||t.set(o,{bounds:new tc(new q(i*6+3,.6,a*6+3),6.5),items:[]}),t.get(o).items.push(r)}return e.frustumCulled=!1,{mesh:e,cells:t}}),xe=[];await Promise.all([...re].map(async([e,n])=>{let r=await r5(e);r.updateMatrixWorld(!0);let i=new ts,a=new q,o=new J;[`maple`,`pine`,`fir`].includes(e)&&(r.traverse(e=>{if(e.material?.name!==`bark`)return;let t=e.geometry.attributes.position;for(let n=0;n<t.count;n++)a.fromBufferAttribute(t,n).applyMatrix4(e.matrixWorld),a.y<.044&&i.expandByPoint(a)}),i.getCenter(a),o.makeTranslation(-a.x,0,-a.z)),r.traverse(r=>{if(!r.isMesh)return;let i=M(r.material.clone());i.name.endsWith(`Leaf`)&&(e===`maple`&&(i.color.set(t===0?0xff4915:t===7?0xffc2d1:0xffae24),i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
       vec4 leaf=texture2D(map,vMapUv);
       diffuseColor.a*=leaf.a;
       diffuseColor.rgb*=.14+leaf.g*4.;
      `).replace(`#include <opaque_fragment>`,`
       outgoingLight+=diffuseColor.rgb*(.17+.38*leaf.g);
       #include <opaque_fragment>`)}),x&&i.color.set(0xa6c7cb));let a=M(new od(r.geometry,i,n.length));a.frustumCulled=!1,a.receiveShadow=!0,a.castShadow=![`shrub`,`rocks`,`wall`].includes(e),r.geometry.boundingSphere||r.geometry.computeBoundingSphere();let s=n.map(({matrix:e})=>{let t=e.clone().multiply(o).multiply(r.matrixWorld);return{m:t,sphere:r.geometry.boundingSphere.clone().applyMatrix4(t)}});xe.push({mesh:a,placements:s}),S.add(a)})}));let Se=i[t].people.map(()=>M(e9(e)));await Promise.all([cb(),...Se.map((e,n)=>e.dress(i[t].people[n][1],t,v,_))]);let Ce=null,we=new ud,Te=new J,V={x:0,z:22,yaw:0,pitch:.19},Ee=E9,et=0,tt=0;return{draw:function(e,n,i,a,o,c,f){V.yaw+=o*e*2.19;let p=a*T9(V.yaw)+i*w9(V.yaw),m=a*w9(V.yaw)-i*T9(V.yaw),h=Math.hypot(p,m),g=e*4.25/Math.max(1,h),_=V.x,v=V.z;d(V,p*g,m*g,T);let y=Math.hypot(V.x-_,V.z-v);if(h>.02){let t=Math.atan2(p,m)-Ee;Ee+=Math.atan2(w9(t),T9(t))*(1-Math.exp(-e*15))}tt+=((y?Math.min(1,h):0)-tt)*(1-Math.exp(-e*14));let b=et;et+=y*eS/x9,Math.floor(b/E9)!==Math.floor(et/E9)&&s(t,`step`);let w=r.root;w.parent!==S&&S.add(w),w.visible=!0,w.position.set(V.x,.038,V.z),w.rotation.set(0,Ee,0,`YXZ`),r.animate({dt:e,t:n,gait:et,pace:tt,ready:0,cut:0,duck:0,windStrength:1});for(let[e,[r,i,a,o]]of ve.entries()){let s=ri.euclideanModulo,c=t===5?1.27:x?-1.08:t===7?-.81:-.23;he[3*e]=V.x+s(r-V.x+n*.46+.61*w9(n*o+r),35)-17.5,he[3*e+1]=s(i+c*n*o,12),he[3*e+2]=V.z+s(a-V.z+.35*w9(n+a),35)-17.5}if(ye){let e=ye.mesh;for(let r=0;r<e.count;r++){let[i,a,o,s]=ve[r],c=ri.euclideanModulo(a-n*.87*s,12);L.position.set(he[3*r],c,he[3*r+2]),L.rotation.set(i+w9(n*s*3),o+n*s,T9(n*3*s+a)),L.scale.setScalar((t===7?.049:.082)*s*Math.min(1,c*2,(12-c)*2)),L.updateMatrix(),e.setMatrixAt(r,L.matrix)}e.instanceMatrix.needsUpdate=!0}ge.attributes.position.needsUpdate=!0,ee.position.copy(w.position),ee.material.uniforms.time.value=n,P.position.set(V.x-14,25,V.z-21),P.target.position.copy(w.position);let A=innerWidth<innerHeight;C.aspect=innerWidth/innerHeight,C.fov=A?66:54,C.updateProjectionMatrix();let j=A?4.7:4.15,M=w9(V.yaw),N=T9(V.yaw),F=A?.54:1.04;for(let e=.46;e<j;e+=.175){let t=V.x-e*M+F*N*e/j,n=V.z+e*N+F*M*e/j;if(Math.max(Math.abs(t),Math.abs(n))>35.48||T.some(e=>e.w>1&&Math.abs(t-e.x)<e.w+.04&&Math.abs(n-e.z)<e.h+.04)){j=e;break}}let I=Math.max(0,2.78-j),te=j*F/(A?4.7:4.15);C.position.set(V.x-j*M+N*te,1.35+j*Math.tan(V.pitch)+I,V.z+j*N+M*te);let ne=te*.91;C.lookAt(V.x+M*2.35+N*ne,.87+tt*.018*w9(et),V.z-N*2.35+M*ne),w.visible=j>.87;let R=l(c);for(let[e,t]of k.entries())t.visible=R.includes(e),t.visible&&(t.position.set(D[e].x,(e<2?2.16:1.26)+w9(n*3)*.06,D[e].z),t.rotation.y=n*1.6);for(let[e,t]of E.entries())t.root.rotation.y=Math.atan2(V.x-D[e].x,V.z-D[e].z),t.greet(n+e*3,+(u(D[e],V)<3));for(let[e,t]of O.entries())t.material.opacity=(.54+.084*w9(n*6+e))*(1-ri.smoothstep(t.position.distanceTo(C.position),14,32));C.updateMatrixWorld(),we.setFromProjectionMatrix(Te.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse));for(let{mesh:e,cells:t}of be){e.count=0;for(let{bounds:n,items:r}of t.values())if(we.intersectsSphere(n))for(let t of r)e.setMatrixAt(e.count++,t);e.instanceMatrix.needsUpdate=!0}for(let{mesh:e,placements:t}of xe){e.count=0;for(let n of t)!we.intersectsSphere(n.sphere)&&(!e.castShadow||n.sphere.distanceToPoint(w.position)>14)||e.setMatrixAt(e.count++,n.m);e.instanceMatrix.needsUpdate=!0}return ue.reflect(C,t,f),{scene:S,camera:C,sun:P}},points:D,p:V,blocks:T,meet:function(e){return Ce=Se[e],Ce.reset(),Ce.available()},converse:function(e,t,n,i){for(let e of E)e.root.visible=!1;let a=r.root.visible;r.root.visible=!1,C.aspect=innerWidth/innerHeight,C.updateProjectionMatrix();try{Ce.draw(S,C,e,t,n,i)}finally{r.root.visible=a;for(let e of E)e.root.visible=!0}},dispose(){for(let e of E)e.dispose();for(let e of w)e.dispose();P.shadow.dispose()}}}var{sin:rS,cos:iS,PI:aS}=Math,oS=2*aS;function sS(){let e=[];function t(t,n){let r=t.attributes.position.count,i=new Y(n),a=[];for(let e=0;e<r;e++)a.push(i.r,i.g,i.b);t.setAttribute(`color`,new ws(a,3)),e.push(t)}for(let e=0;e<8;e++){let n=new mf(.159+.052*rS(e*13),18,0,oS-.32).rotateX(-aS*.5),r=n.attributes.position;for(let t=1;t<r.count;t++)r.setY(t,.012+.008*rS(t*2+e));let i=e*2.39;t(n.rotateY(i+.25).translate(.216*Math.sqrt(e)*iS(i),.002*e,.216*Math.sqrt(e)*rS(i)),[4612903,8427560,5731360][e%3])}for(let e=0;e<16;e++){let n=e<9?.36:.92;t(new tp(.041,6,4).scale(.65,.39,1.51).translate(0,0,.048).rotateX(-n).rotateY(e*2.79).translate(0,.026,0),e<9?0xeb76a0:0xffe6d1)}t(new tp(.031,7,5).translate(0,.071,0),0xffbd30);let n=new od(lb(e),new fp({side:2,vertexColors:!0,roughness:.65}),24);for(let e=0;e<24;e++){let t=e<12?-1:1,r=new J().makeRotationY(e*1.72),i=.72+.27*rS(e*5.36);n.setMatrixAt(e,r.scale(new q(i,i,i)).setPosition(t*(5.32+.81*rS(e*3.86)),.008,(e%12-5.5)*.939))}return n.receiveShadow=!0,n}function cS(){let e=[],t=[],n=[];function r(t,r,i,a){return e.push(t,r,i),n.push(...new Y(a).toArray()),e.length/3-1}for(let e=0;e<=23;e++){let n=e/23,i=.34-.637*n,a=.116*Math.sqrt(rS(aS*n))*(1.09-n)**.52+.004;for(let o=0;o<14;o++){let s=o*oS/14,c=iS(s)*a,l=rS(s)*a*1.28,u=rS(n*18+1.41*iS(s*3))+iS(s*3-n*7),d=r(c,l,i,e===3&&(o===1||o===6)?1444872:u>-.036||e<3?0xff5807:u<-1.46?2432282:0xffefcf);if(e){let e=o===13?d+1-14:d+1;t.push(d-14,d,e,e,e-14,d-14)}}}for(let e of[-1,1]){let n=r(0,0,-.196,0xff800a);r(.02,e*.103,-.425,0xffebc4),r(-.015,0,-.364,0xff7143),r(.068*e,0,.192,0xf6b33e),r(.174*e,-.053,.036,0xffebbc),r(.058*e,-.042,-.011,0xf76318),t.push(n,n+1,n+2,n+3,n+4,n+5)}let i=r(.002,.088,.14,0xff8d42);r(.001,.166,.024,0xffdaa1),r(0,.05,-.164,0xff711a),t.push(i,i+1,i+2);let a=new dc;for(let[t,r]of[[`position`,e],[`color`,n]])a.setAttribute(t,new ws(r,3));return a.setIndex(t),a.computeVertexNormals(),a}function lS(e,t,n){let r=new no,i={value:0},a=Array.from({length:8},()=>new K),o=new su(new ep(17.92,15.92,64,52).rotateX(-aS/2),new up({uniforms:{...t,clock:i,noiseMap:{value:n},centres:{value:a}},transparent:!0,depthWrite:!1,vertexShader:`
    varying vec3 p;
    varying vec2 basin;
    uniform float clock;
    void main(){
     basin=position.xz;
     vec3 q=position;
     q.y+=.008*sin(basin.x*3.1+clock)*cos(basin.y*4.4-clock*1.3);
     p=(modelMatrix*vec4(q,1.)).xyz;
     gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:`
    uniform sampler2D mirrorImage,noiseMap;
    uniform mat4 mirrorMatrix;
    uniform float mirrorStrength,clock;
    uniform vec2 centres[8];
    varying vec2 basin;
    varying vec3 p;
    void main(){
     vec2 st=basin*.33;
     vec2 n=texture2D(noiseMap,st+clock*vec2(.018,.051)).rg-.48;
     float height=sin(st.x*14.+clock+n.x*3.)+cos(st.y*13.+clock*1.43+n.y*3.);
     vec2 ripple=.007*n+.002*height;
     float light=0.;
     for(int i=0;i<8;i++){
      vec2 delta=basin-centres[i];
      float r=length(delta);
      float crest=sin(r*42.-clock*4.3)*exp(-r*3.1);
      ripple+=.037*crest*delta;
      light+=max(0.,crest)*.12;
     }
     vec3 eye=normalize(cameraPosition-p);
     float fres=pow(1.-clamp(eye.y,0.,1.),2.);
     vec4 projected=mirrorMatrix*vec4(p,1.);
     vec2 lookup=.5+.5*projected.xy/max(.01,projected.w);
     vec3 sky=mix(vec3(.021,.162,.144),vec3(.57,.84,.72),fres);
     vec4 reflection=textureLod(mirrorImage,clamp(lookup+ripple,.001,.999),.78);
     vec3 colour=mix(sky,reflection.rgb+sky*(1.-reflection.a),mirrorStrength);
     float glint=pow(max(0.,dot(normalize(vec3(ripple.x*10.,1.,ripple.y*10.)),normalize(eye+vec3(.12,.52,-.89)))),77.);
     colour=mix(vec3(.009,.106,.08),colour,.41+.59*fres);
     float shadow=smoothstep(1.76,3.54,abs(basin.x));
     float bank=smoothstep(5.42,7.88,max(abs(basin.y),abs(basin.x)));
     colour*=.42+.58*shadow-.22*bank;
     gl_FragColor=vec4(colour+light+.48*shadow*glint*vec3(1.,.89,.54),.44+.53*fres);
     #include <colorspace_fragment>
    }`}));o.renderOrder=-2;let s=new fp({vertexColors:!0,side:2,roughness:.62,emissive:4199680});s.onBeforeCompile=e=>{e.uniforms.seconds=i,e.vertexShader=`uniform float seconds;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
   #include <begin_vertex>
   float u=.34-position.z;
   transformed.x+=.165*u*u*sin(6.7*seconds+position.z*7.+float(gl_InstanceID));
   `)};let c=new od(cS(),s,8);c.frustumCulled=!1;let l=sS();r.add(o,l,c),r.visible=!1,e.add(r);let u=new J,d=new q;return{enter:function(e){r.visible=!1,e.bridge&&(e.point(0,e.bridge,r.position),r.position.y=e.pondY,r.rotation.y=-e.course(e.bridge))},move:function(t,n,o){let s=!!t.bridge&&n>t.bridge-30&&n<t.bridge+16;if(r.visible=s,!s)return null;i.value=o;for(let[e,t]of a.entries()){let n=e<4?-1:1,r=e*2.62,i=o*(.22+.054*iS(r))+r,a=n*(3.92+.84*rS(i)+.21*iS(r)),s=2.62*iS(i)+1.85*rS(r),l=Math.atan2(n*.84*iS(i),-2.62*rS(i));t.set(a,s),u.makeRotationY(l).scale(d.setScalar(.92+.26*rS(r))),c.setMatrixAt(e,u.setPosition(a,-.203+.055*rS(i*3),s))}return c.instanceMatrix.needsUpdate=!0,t.pondY+e.position.y},group:r}}var{clamp:uS,smoothstep:dS}=ri,fS=new q(0,1,0),pS=new q(1,0,0),mS=new q(0,0,1);function hS(e,t){let n=new q,r=new ii,i=new ii,a=new q,o=new q,s=new ii,c=new ii,l=new q(0,0,.32),u=!1,d=!1,f=0,p=0;function m(){u=d=!1}return{reset:m,update:function(h,g,_){if(h<.08){m();return}u||=(a.set(-g*Math.sin(_),1,g*Math.cos(_)).normalize(),r.copy(e.quaternion),n.copy(l).applyQuaternion(r).add(e.position),p=n.dot(a),f=(.75+Math.sqrt(.75**2+19.62*Math.max(.2,p-.061)))/9.81,i.setFromUnitVectors(fS,a).multiply(s.setFromAxisAngle(fS,1.93)),!0);let v=(h-.08)/.88,y=uS(v/f,0,1),b=Math.max(0,v-f),x=Math.min(.205,b),S=y<1?p+.75*v-4.905*v*v:.061+4.905*x*(.205-x),C=Math.min(.275,b),w=y*f+C*(1-C/.55);o.copy(n).addScaledVector(pS,w*1.39).addScaledVector(mS,w*.305),o.addScaledVector(a,S-o.dot(a)),c.copy(i).multiply(s.setFromAxisAngle(pS,.055-.18*Math.sin(x/.205*Math.PI))).multiply(s.setFromAxisAngle(mS,Math.PI*.5)),e.quaternion.copy(r).slerp(c,dS(y,0,1)),s.setFromAxisAngle(a,2*Math.PI*y+.31*dS(b,0,.285)),e.quaternion.premultiply(s),e.position.copy(l).applyQuaternion(e.quaternion).negate().add(o),y===1&&!d&&(d=!0,t?.(o))}}}var{sin:gS,cos:_S,PI:vS}=Math,yS=vS*2,bS=[[`#172935`,`#722118`,`#e9b86b`],[`#113845`,`#107688`,`#c5dcdb`],[`#153c32`,`#527045`,`#d6cf91`],[`#3c162a`,`#ad4425`,`#ffc175`],[`#aebac0`,`#304059`,`#25394a`],[`#392321`,`#8d270e`,`#fca967`],[`#80532b`,`#3e2715`,`#ffda80`],[`#221938`,`#67355b`,`#e2c29b`]];function xS(e,t){let n=e.getContext(`2d`),[r,i,a]=bS[t];n.globalAlpha=1,n.fillStyle=r,n.fillRect(0,0,640,1024);let o=(e,t=2,r=a)=>{n.strokeStyle=r,n.lineWidth=t,n.stroke(new Path2D(e))},s=(e,t,r,i)=>{n.beginPath(),n.arc(e,t,r,0,yS),n.lineWidth=i,n.strokeStyle=a,n.stroke()};n.save(),n.translate(320,246),n.scale(1.24,1),n.globalAlpha=.89,s(0,0,86,7),s(0,0,75,2),n.fillStyle=a;for(let e=-1;e<=1;e++)n.save(),n.translate(0,51),n.rotate(e*.51),n.fill(new Path2D(`M0 5 Q-2 -18 -11 -52 Q-21 -81 0 -115 Q22 -80 10 -54 Q2 -19 0 5`)),n.restore();n.restore(),n.fillStyle=i,n.fillRect(0,0,31,1024),n.fillRect(609,0,31,1024),n.fillRect(0,949,640,75),n.globalAlpha=.7;for(let e of[18,31,609,622])o(`M`+e+` 0v1024`,e===31||e===609?3:6);for(let e of[944,953,990,1002])o(`M0 `+e+`h640`,e===953?10:4);n.save(),n.beginPath(),n.rect(31,360,578,584),n.clip();for(let e=0;e<9;e++){let r=935-e*57,i=[93,131,82,132,113,87,104,161][t];n.globalAlpha=(1-e/9)**2*.64;for(let s=-1;s<10;s++){let c=(s+e%2*.5)*i;if(n.save(),n.translate(c,r),t===1||t===0)for(let e=0;e<5;e++)n.beginPath(),n.arc(0,0,i*(.48-e*.084),vS,yS),n.lineWidth=e===0?5:3,n.strokeStyle=a,n.stroke();else if(t===2||t===6)n.rotate(.27*gS(e+s)),o(`M-28 31 Q-18 -9 33 -41`,4),n.fillStyle=a,n.fill(new Path2D(`M-11 0 Q-35 2 -42 -33 Q-19 -31 -11 0 M3 -17 Q22 -25 44 -18 Q34 -2 3 -17`));else if(t===3||t===5)for(let e=0;e<3;e++)o(`M-`+i/2+` 0L0 -`+(45-e*9)+`L`+i/2+` 0`,4);else for(let e=0;e<(t===4?6:5);e++)n.rotate(yS/(t===4?6:5)),o(`M0 0 Q-27 -25 0 -43 Q27 -25 0 0`,4);n.restore()}}n.restore(),n.globalAlpha=.86,o(`M316 520v504 M324 520v504`,3),n.globalAlpha=.23;for(let e=1;e<90;e++)o(`M26 `+e*11+`h588`,.82);n.globalAlpha=1}function SS(e){let t=document.createElement(`canvas`);t.width=640,t.height=1024;let n=new lf(t);n.flipY=!1,n.colorSpace=Tn,n.anisotropy=4;let r=e.material;r.map=n,r.normalMap=wx(`linenn`),r.normalScale.set(.27,.27),r.side=2,e.geometry=e.geometry.clone();let i=e.geometry,a=i.attributes.position,o=i.attributes.uv;a.setUsage(ir);let s=a.array.slice(),c=[];for(let e=0;e<a.count;e++){let t=o.getX(e)*2-1,n=o.getY(e);c.push({i:e,u:Math.abs(t),side:t<0?-1:1,row:Math.round(n*40),weight:ri.smoothstep(n,.18,.96),free:ri.smoothstep(n,.495,1)})}let l=-1,u=0,d=0,f=0,p=new Float32Array(41),m=p.slice();function h(){u=0,f=0,d=0,p.fill(0),m.fill(0)}function g(r,i){e.visible=i,i&&l!==r&&(xS(t,r),l=r,n.needsUpdate=!0),h()}return g(0,!0),{wear:g,animate:function(t,n,{pace:r,gait:o,ready:l,cut:h,duck:g,windStrength:_}){if(!e.visible)return;let v=1/120;for(d+=Math.min(.066,t);d>=v;){u+=v,d-=v,f+=(n.rotation.y-f)*(1-Math.exp(-14*v)),p[0]=f;for(let e=1;e<=40;e++){let t=p[e-1]+p[Math.min(40,e+1)]-2*p[e];m[e]+=(4100*t+96*(f-p[e])-18*m[e])*v}for(let e=1;e<=40;e++)p[e]+=m[e]*v}for(let{i:e,u:t,side:i,row:d,weight:m,free:v}of c){let c=gS(5.2*u-d*.3+t*3.1*i)+.44*gS(u*8.81-t*6+i),y=gS(o+.72)*r,b=v*(.122*r+.045*l+.048*g+.021*c*_),x=m*ri.clamp((f-p[d])*.29+n.rotation.y*.21,-.19,.19),S=.063*gS(h*vS)+.028*r+.061*g,C=s[3*e]+v*(i*S+.033*y+.023*c)-x*s[3*e+2],w=s[3*e+1]+v*(.053*r+.029*i*y+.024*c+S+g*.107)+.023*m*c*r,T=s[3*e+2]-b+.063*y*i*v+x*s[3*e];a.setXYZ(e,C,w,T)}a.needsUpdate=!0,i.computeVertexNormals()},reset:h}}var{sin:CS,cos:wS}=Math,TS=24,ES=1.19/TS,eC=1/96,tC=ri.clamp,nC=()=>new q;function rC(){let e=Array.from({length:25},nC),t=e.map(nC),n=nC(),r=nC(),i=nC(),a=new Float32Array(25),o=a.slice(),s=0,c=0,l=!0,u=0;function d(t,n,r,a){let o=i.subVectors(e[n],e[t]),s=o.length();s<1e-6||(o.multiplyScalar(a*(s-r)/s*(t===0?1:.5)),t&&e[t].add(o),e[n].sub(o))}return{advance:function(f,p,{t:m,pace:h,ready:g,gait:_,duck:v=0,sideStep:y=0},b=1){n.set(.069,.555,-.168).applyQuaternion(f.quaternion).add(f.position);let x=f.rotation.y;if(l||r.distanceToSquared(n)>.65){for(let r=0;r<=TS;r++){let s=r/TS;e[r].copy(n).addScaledVector(i.set(.959,-.396+.24*h,-.568),s),e[r].y+=.061*CS(7*s)*s,t[r].copy(e[r]),o[r]=0,a[r]=.32*CS(4*s)}l=!1,r.copy(n),u=x,s=m,c=0}c+=tC(p,0,.066);let S=Math.floor((c+1e-8)/eC);if(!S)return;let C=tC((x-u)/(S*eC),-5,5);for(let i=1;i<=S;i++){s+=eC;let c=s,l=b*(1+.21*CS(c*1.76)+.086*wS(c*4.4));e[0].lerpVectors(r,n,i/S);for(let n=1;n<=TS;n++){let r=n/TS,i=e[n],s=t[n],u=c*6.34-r*9.34+.34*CS(c*1.1),d=(i.x-s.x)*.958,f=(i.y-s.y)*.966,p=(i.z-s.z)*.946;s.copy(i),i.x+=d+eC*eC*(14*l+5.8*h+6.6*y-1.6*C),i.y+=f+eC*eC*(-9.81+h*6.92+1.23*g+b*(14.8*CS(u)+5.8*wS(u*1.4))+1.3*CS(_)*h),i.z+=p+eC*eC*(-6.3*l-10.9*h-3*v+8.1*wS(u*1.31));let m=.25+.68*CS(u*.83)+.175*C*(1-r)+.16*wS(r*18-c*7);o[n]+=(m-a[n])*138*eC,o[n]*=.874,a[n]+=o[n]*eC}for(let t=0;t<5;t++){for(let e=0;e<21;e++)d(e,e+4,ES*3.93,.36);for(let e=TS;e>0;e--)d(e-1,e,ES,.93);for(let t=1;t<=TS;t++){d(t-1,t,ES,1);let n=e[t],r=t/TS;n.z=Math.min(n.z,e[0].z-.11*tC(r*4,0,1)),n.y=Math.min(n.y,e[0].y+.082+Math.max(0,r-.4)*.79)}}}r.copy(n),u=x,c-=S*eC},line:e,twist:a,reset(){l=!0}}}function iC(e){let{line:t,twist:n,advance:r,reset:i}=rC(),a=new ep(1,1,48,10),o=new fp({name:`sash`,color:0xe3291b,normalMap:e,roughness:.72,side:2});o.normalScale.set(.27,.27);let s=new su(a,o);s.frustumCulled=!1;let c=a.attributes.position.setUsage(ir),l=nC(),u=nC(),d=nC(),f=nC(),p=nC(),m=new wf(t,!1,`catmullrom`),h=Array.from({length:11},(e,t)=>.016+.088*Math.sin(t*28.415)**8);return{mesh:s,fly:function(e,t,i,o){r(e,t,i,o);for(let e=0;e<=48;e++){let t=e/48,r=i.t;m.getPoint(t,l),m.getTangent(t,u);let a=ri.lerp(n[e>>1],n[Math.min(TS,(e>>1)+1)],e%2*.5);d.set(0,wS(a),CS(a)),f.crossVectors(u,d).normalize(),d.crossVectors(f,u).normalize();for(let n=0;n<=10;n++){let i=n/10-.5,a=h[n]*t**13+.007*CS(t*8+n*4.1)*t,o=.018*CS(i*15+t*5.8-r*2.7)+.008*wS(28*i-t*8+r*4)+.037*i*i;p.copy(l).addScaledVector(u,-a).addScaledVector(d,i*(.09+.13*(1-Math.exp(-t*9)))).addScaledVector(f,o),c.setXYZ(n*49+e,p.x,p.y,p.z)}}c.needsUpdate=!0,a.computeVertexNormals()},reset:i}}function aC(e,t){let n=new Tu(new Float32Array(26).fill(-60),1),r=new ep(.236,.416);r.setAttribute(`born`,n);let i={value:0},a={value:0},o=new od(r,new up({uniforms:{time:i,place:a},transparent:!0,side:2,depthWrite:!1,forceSinglePass:!0,vertexShader:`
   attribute float born;
   uniform float time;
   varying float elapsed;
   varying vec2 mark;
   void main(){
    elapsed=time-born;mark=position.xy;
    gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
   }`,fragmentShader:`
   varying float elapsed;
   varying vec2 mark;
   uniform float place;
   void main(){
    vec2 p=mark/vec2(.078,.158);
    p.x*=1.+.088*p.y+.16*exp(-20.*(p.y-.18)*(p.y-.18));
    float edge=length(p)+.019*sin(21.*p.y+4.*sin(12.*p.x));
    float ridge=smoothstep(.86,1.03,edge)*(1.-smoothstep(1.02,1.24,edge));
    float sole=(1.-smoothstep(.76,1.06,edge))*(.87+.13*sin(61.*p.y+9.*abs(p.x)));
    float fade=1.-smoothstep(1.,place==1.?4.:14.,elapsed);
    float compression=smoothstep(-.07,.08,elapsed);
    vec3 tint=place==4.?vec3(.012,.036,.061):vec3(.035,.02,.012);
    vec3 light=place==4.?vec3(1.36):vec3(.76,.52,.33);
    vec3 colour=mix(tint,light,ridge*smoothstep(-.68,.64,p.y-p.x));
    gl_FragColor=vec4(colour,(.74*sole+.48*ridge)*compression*fade);
    #include <colorspace_fragment>
   }`}),26);o.frustumCulled=!1,o.renderOrder=-4.5,e.add(o);let s=new dc,c=[],l=new bs(new Float32Array(336).fill(-60),1),u=new bs(new Float32Array(1008),3);for(let e=0;e<336;e++){let t=e*2.399963,n=.16+Math.random()*.91;c.push(Math.cos(t)*n,.45+Math.random()*1.24,Math.sin(t)*n+.67)}s.setAttribute(`position`,u),s.setAttribute(`velocity`,new ws(c,3)),s.setAttribute(`born`,l);let d=new of(s,new up({uniforms:{time:i,place:a},transparent:!0,depthWrite:!1,vertexShader:`
   attribute vec3 velocity;
   attribute float born;
   uniform float time,place;
   varying float strength;
   void main(){
    float dt=time-born;
    if(dt>.5){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;strength=0.;return;}
    vec3 pos=position;
    pos+=velocity*dt*(place==4.?1.21:.91);
    pos.y+=.027-4.905*dt*dt;
    strength=(1.-smoothstep(.15,.43,dt))*smoothstep(-.02,.04,pos.y-position.y);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
    gl_PointSize=clamp(16./max(.3,gl_Position.w),1.,7.);
   }`,fragmentShader:`
   varying float strength;
   uniform float place;
   void main(){
    vec3 tint=place==5.||place==6.?vec3(.74,.37,.09):vec3(.84,.93,1.);
    float fade=1.-smoothstep(.07,.49,distance(gl_PointCoord,vec2(.5)));
    gl_FragColor=vec4(tint,fade*strength*(place==4.?.86:.49));
   }`}));d.frustumCulled=!1,e.add(d);let f=new J,p=new to,m=new q,h=new q,g=new q,_=new q,v=[!1,!1],y=0,b=0,x=0,S=0,C=1,w=0;function T({x:e,y:t,z:n},r){for(let i=0;i<48;i++){let a=b*48+i;u.setXYZ(a,e+.061*Math.cos(i),t,n+.131*Math.sin(i*7.7)),l.setX(a,r)}l.needsUpdate=!0,u.needsUpdate=!0,b=(b+1)%7}return{enter:function(e){a.value=e,x=S=w=0,C=1,o.visible=[1,2,4,5,6].includes(e),d.visible=e!==2,o.count=0,y=0,v.fill(!1),l.array.fill(-60),l.needsUpdate=!0},move:function(e,r,s,c,l){i.value=c;for(let[i,u]of[r.j.footL,r.j.footR].entries()){let d=u.position.y<.103,b=d&&!v[i];if(v[i]=d,!l||!b)continue;m.set(0,0,.067),u.localToWorld(m);let x=s-m.z,S=e.course(x);e.point(m.x,x,p.position);let C=e.bridge&&Math.abs(x-e.bridge)<8;if(t?.(a.value,C?`timber`:e.garden?`slab`:`step`),C)continue;let w=e.level(x+.5)-e.level(x-.5);h.set(Math.cos(S),0,Math.sin(S)),g.set(Math.sin(S),w,-Math.cos(S)).normalize(),_.crossVectors(h,g),p.matrix.makeBasis(h,g,_),p.matrix.multiply(f.makeRotationZ(r.root.rotation.y+u.rotation.y-Math.PI)),p.matrix.setPosition(p.position),p.matrix.elements[13]+=.009,o.setMatrixAt(y%26,p.matrix),o.count=Math.min(26,y+1),n.setX(y%26,c),n.needsUpdate=!0,o.instanceMatrix.needsUpdate=!0,T(p.position,c),y++}},strike:function(e,n,r,i,o,s,c,l,u){let d=(i,o)=>{i.getWorldPosition(m),e.point(m.x,n-m.z,p.position),T(p.position,r),o&&t?.(a.value)};C<.985&&l.turn>=.985&&l.tuck>.08&&d(i.j.footL,!0),x<.49&&s>=.49&&d(i.j.footR,!1),o.root.visible&&(S<.49&&c>=.49&&d(o.j.footR,!1),w<.48&&u>=.48&&d(o.j.shinL,!0),w<.79&&u>=.79&&d(o.j.handR,!0)),C=l.turn,x=s,S=c,w=u}}}var{cos:oC,sin:sC,abs:cC}=Math,{smoothstep:lC,lerp:uC}=ri;function dC(e,t){let n=[.68,-1.7,-.34,2.44][t]+[0,0,.24,-.58,-.35,1.38,1.93,-1.17][e],r=[.42,0,.57,.193,.54,.35,.55,.28][e],i=[0,0,.102,0,.159,.087,.117,0][e],a=[.2,0,1.42,.015,1.16,.33,.41,.19][e],o=.074+.007*t,s=L(e,t),c=e=>r*(sC(o*e+n)+.188*sC(.159*e+.7*n)),l=t=>i*(12*sC(t/12+n)-2*oC(.18*t-n)+(e===4?t*.66:0)),u=l(s),d=s?e=>uC(c(s),c(e),lC(cC(e-s),10,23)):c,f=s?e=>{let t=cC(e-s);return t<=8?u+.43*(1+oC(Math.PI*t/8)):uC(u,l(e),lC(t,10,26))}:l,p=u-.24,m=(e,t)=>{let n=t-s,r=cC(e)+.34*sC(n*1.6)+.25*sC(e*2+n);return u-1.24*(1-lC(r,6.37,8.48))*(1-lC(cC(n)+.27*sC(e*2),5.41,7.63))},h=[0],g=[0];for(let e=-15.75;e<472;e+=.5){let t=d(e);h.push(h.at(-1)+.5*sC(t)),g.push(g.at(-1)-.5*oC(t))}function _(e,t){if(s&&cC(t-s)<9&&cC(e)>2.27)return uC(f(t),m(e,t),lC(cC(e),2.27,2.52));if(!a)return f(t);let r=.84+.26*sC(t*.71+e)+.19*oC(t*1.94-e*3)+.09*sC(4*t+e*5),i=.54+.35*sC(t*.223+n+Math.sign(e)*2.1)+.14*sC(.37*t+e*.5);return f(t)+a*lC(cC(e),2.27,6.6)*r*i}function v(e,t,n){let r=(t- -16)*2,i=Math.floor(r),a=d(t);return n.set(uC(h[i],h[i+1],r-i)+e*oC(a),_(e,t),uC(g[i],g[i+1],r-i)+e*sC(a))}let y=new q,b=new q;return{point:v,follow:function(e,t){let n=d(e);return t.rotation.y=n,v(0,e,y),t.position.copy(y).negate().applyQuaternion(t.quaternion),t.updateMatrix(),v(0,e+8,b).applyMatrix4(t.matrix),b},height:_,course:d,level:f,garden:e===2,bridge:s,bankY:u,pondY:p,bed:m}}function fC(e){let t=[-14,-10,-8,-7,-6,-5.5,-5,-4.5,-4,-3.5,-3,-2.75,-2.5,-2.25,-2,-1.5,-1,-.5,0,.5,1,1.5,2,2.25,2.5,2.75,3,3.5,4,4.5,5,5.5,6,7,8,10,14],n=[],r=[],i=[],a=new q,o=t.length;for(let s=-12;s<=460;s+=.5)for(let[c,l]of t.entries()){let t=n.length/3;e.point(l,s,a),e.garden&&cC(l)<=1.71&&(a.y-=.036),e.bridge&&cC(s-e.bridge)<8&&(a.y=e.bed(l,s)),n.push(a.x,a.y,a.z),r.push(l,s),s>-12&&c>0&&i.push(t-1-o,t-o,t-1,t-1,t-o,t)}let s=new dc;s.setAttribute(`position`,new ws(n,3)),s.setAttribute(`uv`,new ws(r,2)),s.setIndex(i),s.computeVertexNormals();let c=(o-1)*6;return s.userData.nearby=e=>s.setDrawRange(Math.max(0,Math.floor((e-10- -12)*2))*c,152*c),s.userData.nearby(0),s}var pC=`
 uniform float seconds,metres;
 float tideLine(float z){
  return 1.31+1.68*sin(.14*z+seconds*1.03)+.42*cos(.84*z-.71*seconds)
    +.21*sin(1.87*z+seconds*1.5)-.83*cos(.116*z);
 }
 void swell(inout vec3 p,inout float compression,vec2 xz,vec2 direction,float height,float k,float phase){
  float a=k*dot(direction,xz)-sqrt(9.81*k)*seconds+phase;
  float roll=height*(cos(a)-.17*sin(2.*a));
  p.xz+=direction*roll;
  p.y+=height*(sin(a)-.17*cos(2.*a));
  compression+=k*height*(sin(a)+.34*cos(2.*a));
 }
 vec3 water(vec2 base,out float crest){
  vec2 xz=base-vec2(0.,metres);
  float fetch=base.x-tideLine(xz.y);
  float bar=smoothstep(.04,4.7,fetch);
  float push=1.-smoothstep(-.4,1.9,fetch);
  vec3 p=vec3(base.x,.015+.088*bar,base.y);
  crest=0.;
  float size=mix(.022,1.,bar);
  swell(p,crest,xz,vec2(-.988,.156),size*.195,1.61,.3);
  swell(p,crest,xz,vec2(-.86,-.51),size*.089,2.77,.4);
  swell(p,crest,xz,vec2(-.73,.682),size*.041,5.69,1.2);
  // Shallow water climbs the sand. The upper shore drains into the
  // next swell, leaving a very thin reflecting film.
  p.y+=.021*push*clamp(fetch,-1.,.86)+.01*sin(xz.y*3.+seconds*3.)*push;
  p.y=max(.008,p.y);
  return p;
 }
`;function mC(e,t){let n=new no;e.add(n);let r={...t,seconds:{value:0},metres:{value:0},foam:{value:wx(`foam`)},bump:{value:wx(`linenn`)},sky:{value:null},wake:{value:Array.from({length:6},()=>new q(0,0,-12))}},i=new ep(18,30,160,216);i.rotateX(-Math.PI/2),i.translate(5,0,-8);let a=new su(i,new up({transparent:!0,uniforms:r,side:2,forceSinglePass:!0,vertexShader:pC+`
   varying vec3 pos;
   varying float crush;
   void main(){
    pos=water(position.xz,crush);
    gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
   }`,fragmentShader:pC+`
   varying vec3 pos;
   varying float crush;
   uniform sampler2D foam,bump,sky,mirrorImage;
   uniform mat4 mirrorMatrix;
   uniform float mirrorStrength;
   uniform vec3 wake[6];
   void main(){
    vec2 path=pos.xz-vec2(0.,metres);
    float z=path.y;
    float shore=pos.x-tideLine(z);
    if(shore<-.41)discard;
    vec3 froth=texture2D(foam,path*.119+vec2(.079,.018)*seconds).rgb;
    float cell=.48*froth.r+.32*froth.g+.2*froth.b;
    vec3 web=texture2D(foam,path*.237+vec2(.126,-.021)*seconds+froth.gb*.011).rgb;
    float spray=.36*web.r+.36*web.g+.28*web.b;
    float run=shore+(cell-.35)*.59+.08*sin(4.2*z-seconds*2.35);
    if(run<-.18)discard;
    vec3 n=normalize(cross(dFdx(pos),dFdy(pos)));
    if(n.y<0.)n=-n;
    vec2 curl=texture2D(bump,path*vec2(.24,.09)+vec2(.053,-.011)*seconds).rg-.5;
    n.xz+=curl*.28+.032*vec2(sin(29.*path.x+6.*seconds+4.*sin(path.y)),sin(34.*path.y+seconds*5.+11.*path.x));
    float bubbles=0.;
    for(int i=0;i<6;i++){
     float age=seconds-wake[i].z;
     if(age<1.46){
      vec2 dir=path-wake[i].xy;
      float radius=length(dir);
      float radial=radius-.125-age*.68;
      float pulse=(1.-smoothstep(.0,.194,abs(radial)))*(1.-age/1.46);
      bubbles+=pulse*max(.0,sin(radial*56.));
      n.xz+=dir/(.002+radius)*cos(radial*48.)*pulse*.156;
     }
    }
    n=normalize(n);
    vec3 look=normalize(cameraPosition-pos);
    float fres=pow(1.-clamp(dot(n,look),0.,1.),4.);
    vec3 ref=reflect(-look,n);
    vec3 skyLight=texture2D(sky,vec2(.5+atan(ref.x,-ref.z)*.159,.48+.4*ref.y)).rgb;
    vec3 colour=mix(vec3(.13,.62,.65),vec3(.012,.215,.223),smoothstep(.4,6.,shore));
    colour*=.76+.32*n.y+.6*max(0.,crush);
    if(mirrorStrength>0.){
     vec4 coord=mirrorMatrix*vec4(pos,1.);
     vec4 glint=textureLod(mirrorImage,coord.xy/coord.w*.5+.5+n.xz*.19,1.75);
     skyLight=mix(skyLight,glint.rgb,.68*glint.a);
    }
    colour=mix(colour,skyLight+vec3(.12,.22,.24),.22+.6*fres);
    float sun=max(0.,dot(ref,normalize(vec3(.36,.42,-.8))));
    colour+=vec3(1.,.91,.73)*(pow(sun,350.)*4.+pow(sun,24.)*.19);
    float breaker=smoothstep(.19,.42,crush+cell*.22);
    float backwash=1.-smoothstep(.04,1.72,run+cell*.37);
    float fringe=1.-smoothstep(.05,.34,abs(run-.13));
    float lace=smoothstep(.16,.55,spray+cell*.39);
    float white=clamp(breaker*(.52+spray)+backwash*lace*.74+fringe*(.29+lace)+bubbles*.75,0.,1.);
    colour=mix(colour,vec3(1.07,1.16,1.15)*(.72+spray*.56),white);
    float opaque=smoothstep(-.18,.06,run)*mix(.14,.92,smoothstep(.0,3.8,shore));
    float fade=1.-smoothstep(10.,19.,length(cameraPosition-pos));
    gl_FragColor=vec4(colour,max(opaque,white)*fade);
    #include <colorspace_fragment>
   }`}));a.renderOrder=-4,a.frustumCulled=!1,n.add(a);let o=new dc,s=[];for(let e=0;e<2300;e++)s.push(Math.random()*7.8+.6,Math.random(),Math.random()*24);o.setAttribute(`position`,new ws(s,3));let c=new of(o,new up({uniforms:r,depthWrite:!1,transparent:!0,vertexShader:pC+`
   varying float weight;
   void main(){
    float crush;
    float z=mod(position.z+metres,24.)-18.;
    vec3 p=water(vec2(position.x,z),crush);
    float age=fract(position.y*9.+seconds*1.91)*.52;
    float lift=age*(1.68+position.y*1.15)-4.905*age*age;
    weight=smoothstep(.21,.41,crush)*(1.-smoothstep(.28,.51,age));
    if(lift<0.)weight=0.;
    p.y+=lift;p.x-=age*1.6;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    gl_PointSize=clamp(22./gl_Position.w,1.,6.);
   }`,fragmentShader:`
   varying float weight;
   void main(){
    gl_FragColor=vec4(.9,1.,1.,weight*(1.-smoothstep(.23,.48,distance(gl_PointCoord,vec2(.5)))));
   }`}));c.frustumCulled=!1,n.add(c);let l=0;return{sea:n,enter:function(e,t){n.visible=e===1,r.sky.value=t;for(let e of r.wake.value)e.z=-12},move:function(e,t,i){if(n.visible){r.metres.value=e,r.seconds.value=t;for(let n of[i.j.footL,i.j.footR]){let i=n.position.y<=.107;if(i&&!n.userData.planted){let i=r.wake.value[l++%6];n.getWorldPosition(i),i.set(i.x,i.z-e,t)}n.userData.planted=i}}}}}function hC(e,t,n,r,i){let a=new wi(1,1,{depthBuffer:!1}),o=new po,s=new J,c=new J,l={value:null},u=new q,d=new q,f=new Si,p=new up({uniforms:{depth:{value:t},lens:{value:n},source:l,clip:{value:s},ray:{value:c},direction:{value:u},glow:{value:d},canopy:{value:i},cloud:{value:f}},depthWrite:!1,depthTest:!1,vertexShader:`
   varying vec2 coord;
   void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
   precision highp sampler2DShadow;
   uniform sampler2DShadow source;
   uniform sampler2D depth,canopy;
   uniform mat4 ray,clip;
   uniform vec4 lens,cloud;
   uniform vec3 direction,glow;
   varying vec2 coord;
   void main(){
    float z=texture2D(depth,coord).r;
    float metres=lens.x*lens.y/(lens.y-(lens.y-lens.x)*z);
    // ray maps a pixel to the road coordinate system at unit view depth.
    vec3 travel=(ray*vec4(coord*2.-1.,1.,1.)).xyz;
    vec3 origin=ray[3].xyz;
    float phase=max(0.,dot(normalize(travel),direction));
    float path=min(metres,13.);
    float start=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    float stepLength=path/28.;
    vec3 stepRay=travel*stepLength;
    vec3 point=origin+stepRay*start;
    vec3 shadowPoint=(clip*vec4(point,1.)).xyz;
    vec3 advance=(clip*vec4(stepRay,0.)).xyz;
    float light=0.;
    for(int k=0;k<28;k++){
     vec3 box=abs(shadowPoint-.5);
     float reach=1.-smoothstep(.39,.5,max(box.x,max(box.y,box.z)));
     float transmission=texture(source,shadowPoint)*reach;
     // Intersect this light ray with the higher boughs outside the shadow
     // frustum. The pattern stays fixed to the landscape during travel.
     vec2 branch=point.xz+direction.xz*((6.5-point.y)/direction.y);
     branch=vec2(dot(branch,cloud.xy),dot(branch,vec2(-cloud.y,cloud.x)))+cloud.zw;
     float gaps=textureLod(canopy,branch*.082,1.4).g;
     transmission*=.058+1.23*smoothstep(.316,.435,gaps);
     light+=transmission*smoothstep(.04,1.5,point.y);
     shadowPoint+=advance;point+=stepRay;
    }
    float radiant=light*stepLength*(.025+.157*pow(phase,6.));
    gl_FragColor=vec4(glow*radiant,smoothstep(.2,12.,metres));
   }`});o.add(new su(new ep(2,2),p));let m={value:!1};return{mist:{value:a.texture},enabled:m,draw(t,n,i,p,h,g){let _=[.66,.25,1.08,0,.4,0,.55,.72][p];if(l.value=i.shadow.map?.depthTexture,m.value=!!(_&&l.value?.compareFunction),!m.value)return;a.setSize(Math.ceil(n.x/3),Math.ceil(n.y/3));let v=t.projectionMatrix.elements;c.set(1/v[0],0,0,0,0,1/v[5],0,0,0,0,-1,0,0,0,0,1),c.premultiply(t.matrixWorld),s.copy(i.shadow.matrix),u.subVectors(i.position,i.target.position).normalize(),d.set(i.color.r,i.color.g,i.color.b).multiplyScalar(_);let y=h.matrixWorld.clone().invert().elements;f.set(y[0],y[8],y[12]+.13*Math.sin(g*.4),y[14]+.04*Math.sin(g*.76)),e.setRenderTarget(a),e.render(o,r)}}}function gC(e,t){let n=e.getContext(),r=(t,n)=>e.render(t,n);if(!e.extensions.has(`EXT_color_buffer_float`)&&!e.extensions.has(`EXT_color_buffer_half_float`))return r;let i=new K,a=new wi(1,1,{type:xe,depthTexture:new uf(1,1,ye),samples:0,minFilter:pe,generateMipmaps:!0}),o=new po,s=new _h(-1,1,1,-1,0,1),c=new Si,l=new Si,u=hC(e,a.depthTexture,c,s,t),d=new up({uniforms:{mist:u.mist,grade:{value:l},airborne:u.enabled,image:{value:a.texture},zbuffer:{value:a.depthTexture},size:{value:i},lens:{value:c}},depthWrite:!1,depthTest:!1,vertexShader:`
   varying vec2 coord;
   void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}
  `,fragmentShader:`
   varying vec2 coord;
   uniform sampler2D image,zbuffer,mist;
   uniform bool airborne;
   uniform vec2 size;
   uniform vec4 lens,grade;
   float rangeAt(vec2 st){
    float z=texture2D(zbuffer,st).x;
    return lens.x*lens.y/(lens.y-(lens.y-lens.x)*z);
   }
   // Opposing samples cancel on a sloping floor. A foreground object
   // nearby obscures part of the hemisphere and darkens the contact.
   float horizon(vec2 offset,float z,float radius){
    float dz=z-rangeAt(coord+offset);
    return dz*inversesqrt(radius*radius+dz*dz)*(1.-smoothstep(.056,.53,abs(dz)));
   }
   float shade(float z){
    float occlusion=0.;
    const mat2 turn=mat2(.362,.932,-.932,.362);
    vec2 dir=vec2(.904,.427);
    for(int i=0;i<6;i++){
     float r=.013+float(i)*.013;
     vec2 offset=dir*min(26.,r*lens.z/z)/size;
     float a=horizon(offset,z,r);
     float b=horizon(-offset,z,r);
     occlusion+=max(0.,a+b-.092);
     dir=turn*dir;
    }
    return max(.54,1.-occlusion*.089);
   }
   vec3 bloom(float lod){
    vec3 wide=textureLod(image,coord,lod).rgb;
    float peak=max(wide.r,max(wide.b,wide.g));
    return wide*smoothstep(.22,1.1,peak);
   }
   // Filter across very short highlights, along the tangent of longer
   // contours. Work in a compressed range so a hot pixel on lacquer cannot
   // bleach a dark sleeve. The full HDR image still feeds the bloom pass.
   float lightness(vec3 c){return sqrt(max(0.,dot(c,vec3(.23,.66,.11))));}
   vec3 resolve(vec3 center){
    vec2 px=1./size;
    vec3 n=textureLod(image,coord+vec2(0.,px.y),0.).rgb;
    vec3 s=textureLod(image,coord-vec2(0.,px.y),0.).rgb;
    vec3 w=textureLod(image,coord-vec2(px.x,0.),0.).rgb;
    vec3 e=textureLod(image,coord+vec2(px.x,0.),0.).rgb;
    float l=lightness(center);
    vec4 edges=vec4(lightness(n),lightness(s),lightness(w),lightness(e));
    float low=min(l,min(min(edges.x,edges.y),min(edges.z,edges.w)));
    float high=max(l,max(max(edges.x,edges.y),max(edges.z,edges.w)));
    float contrast=high-low;
    if(contrast<max(.037,high*.135))return center;
    vec2 tangent=vec2(edges.y-edges.x,edges.w-edges.z);
    vec2 tap=.76*px*tangent/max(length(tangent),.044);
    vec3 across=(textureLod(image,coord+tap,0.).rgb+textureLod(image,coord-tap,0.).rgb)*.5;
    float ridge=abs(l-dot(edges,vec4(.25)))/contrast;
    vec3 mean=(n+s+w+e)*.25;
    vec3 along=mix(center,across,.61);
    return mix(along,mix(center,mean,.48),smoothstep(.15,.83,ridge));
   }
   void main(){
    float z=rangeAt(coord);
    // Circle of confusion relative to the focus plane. Hold both fighters
    // in focus and soften distant foliage during a duel.
    float diff=abs(1./z-1./lens.w);
    float blur=smoothstep(.123,.345,diff);
    float stop=lens.w<4.2?2.19:1.26;
    vec4 raw=textureLod(image,coord,blur*stop);
    vec3 c=blur>.36?raw.rgb:resolve(raw.rgb);
    if(z<12.)c*=mix(shade(z),1.,smoothstep(8.,12.,z));
    float spread=clamp(log2(size.y/880.),-.88,1.);
    c+=.16*bloom(3.42+spread)+.145*bloom(5.41+spread);
    if(airborne){
     // Reject samples from the opposite side of the silhouette so the light
     // behind a helmet never bleeds through its brim.
     float visibility=smoothstep(.2,12.,z);
     vec4 shaft=texture2D(mist,coord);
     vec3 flux=shaft.rgb;
     for(int i=0;i<4;i++){
      vec2 side=vec2((i==0||i==1)?1.:-1.,(i==0||i==2)?1.:-1.);
      vec4 neighbour=texture2D(mist,coord+side*2.7/size);
      float blend=1.-smoothstep(.03,.24,abs(neighbour.a-visibility));
      flux+=mix(shaft.rgb,neighbour.rgb,blend);
     }
     c+=flux*.2*min(1.,(.064+visibility)/(.064+shaft.a));
    }
    // Film shoulder retains colour in bright paper lanterns and sunlight.
    vec2 edge=(coord-.5)*vec2(.91,1.);
    float exposure=grade.x*(1.-.24*smoothstep(.072,.55,dot(edge,edge)));
    c=max(vec3(0.),c*exposure-.0019);
    // Split tone the shadows separately from the sunlit mist.
    float level=dot(c,vec3(.21,.72,.07));
    c*=mix(grade.yzw,vec3(1.),smoothstep(.017,.30,level));
    c*=.84+.23*smoothstep(.015,.42,level);
    vec3 high=max(c-.54,0.);
    c=min(c,vec3(.54))+.46*high/(.46+high);
    float lum=dot(c,vec3(.21,.72,.07));
    c=mix(vec3(lum),c,1.085);
    c+=vec3(.0007,.0021,.0026)*(1.-smoothstep(.0,.13,lum));
    gl_FragColor=vec4(max(c,vec3(0.)),raw.a);
    #include <colorspace_fragment>
   }
  `});o.add(new su(new ep(2,2),d));let f=!0;return(t,d,p,m,h,g,_,v,y,b)=>{if(!f||p<.78)return r(t,d);e.getDrawingBufferSize(i);let x=a.width!==i.x||a.height!==i.y;if(a.setSize(i.x,i.y),l.fromArray([[1.23,.84,1.04,1.13],[1.13,.91,1.05,1.12],[1.36,.88,1.12,.98],[1.17,.82,1,1.24],[1.18,.87,1.04,1.17],[1.19,.95,.94,1.13],[1.18,.97,1.04,.92],[1.22,.96,1,1.1]][_]),c.set(d.near,d.far,.5*i.y/Math.tan(d.fov*Math.PI/360),ri.lerp(h?5.3:4.7,h?4.7:3.64,m)),c.w=ri.lerp(c.w,b.focus,b.blend),e.setRenderTarget(a),x&&n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE)return e.setRenderTarget(null),a.dispose(),f=!1,r(t,d);e.render(t,d),u.draw(d,i,g,_,v,y),e.setRenderTarget(null),e.render(o,s)}}var _C=257,vC=145,yC=new Tm;function bC(e){let t=new Float32Array(e);for(let e of[1,_C]){let n=e===1?vC:_C,r=e===1?_C:vC;for(let i=0;i<n;i++){let n=e===1?i*_C:i;for(let i=1;i<r;i++){let r=n+e*i;t[r]=Math.min(t[r],t[r-e]+9)}for(let i=r-2;i>=0;i--){let r=n+e*i;t[r]=Math.min(t[r],t[r+e]+9)}}}return t}function xC(){let e=new ep(1,1,256,144),t=new xs(new Uint8Array(_C*vC),1,!0);e.setAttribute(`proximity`,t);let n={value:null},r={value:0},i={value:0},a={value:new Si},o=new su(e,new up({uniforms:{source:n,clock:r,place:i,view:a},vertexShader:`
    attribute float proximity;
    uniform vec4 view;
    uniform float place,clock;
    varying vec3 projected;
    varying float nearField;
    varying vec3 surfacePoint;
    void main(){
     float distanceM=place>=8.?1./mix(1./38.,1./20.,proximity):1./mix(1./72.,1./17.,proximity);
     vec2 ray=(uv-.5)*view.xy+view.zw;
     vec3 p=vec3(ray,-1.)*distanceM;
     projected=vec3(uv*distanceM,distanceM);
     nearField=proximity;
     surfacePoint=p;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,fragmentShader:`
    uniform sampler2D source;
    uniform float place,clock;
    varying vec3 projected,surfacePoint;
    varying float nearField;
    void main(){
     vec2 uv=projected.xy/projected.z;
     vec3 c=texture2D(source,uv).rgb;
     float sun=dot(c,vec3(.21,.72,.07));
     float widthM=surfacePoint.x+surfacePoint.z*.23-surfacePoint.y*.52;
     float pulse=sin(widthM*.74+clock*.33)+sin(widthM*.27-clock*.27);
     float haze=pow(1.-nearField,2.);
     if(place==3.||place==5.){
      // Warm lantern light and embers along the slopes of the kilns.
      float warm=smoothstep(.04,.31,c.r-c.b);
      float flicker=sin(clock*6.3+surfacePoint.z*3.1)+sin(clock*9.41+surfacePoint.x*1.1);
      c*=1.+warm*(.11*flicker+.09);
     }else{
      vec3 colour=place==4.?vec3(.65,.81,1.):vec3(1.,.89,.62);
      float shaft=smoothstep(.12,1.9,pulse);
      c+=colour*haze*(.008+.074*shaft)*(.35+sun);
     }
     if(place==2.||place==7.||place==0.){
      // Low parts of the far bank merge into mist below the tree line.
      float bank=max(1.-smoothstep(.25,.68,uv.y),smoothstep(.69,.96,nearField)*.72);
      c=mix(c,textureLod(source,uv,3.8).rgb,bank*.83);
      bank*=.69+.22*nearField;
      c=mix(c,place==2.?vec3(.084,.219,.164):vec3(.237,.296,.252),bank);
     }
     if(place>=8.){
      // A slow shift of the key light separates foreground cloth and metal
      // from the haze behind the subject. Keep shadows on faces intact.
      vec3 normal=normalize(cross(dFdx(surfacePoint),dFdy(surfacePoint)));
      vec3 key=normalize(vec3(cos(clock*.46)*.74,.61,.8));
      float sheen=pow(max(0.,dot(normal,key)),10.);
      c+=vec3(1.,.91,.73)*nearField*sheen*smoothstep(.18,.61,sun)*.13;
     }
     gl_FragColor=vec4(c,1.);
     #include <colorspace_fragment>
    }`}));o.visible=!1,o.frustumCulled=!1,o.renderOrder=-15;let s=0,c=``;return{mesh:o,select:async function(e,r){if(e===c&&n.value&&(!r||n.value===r))return;c=e,o.visible=!1;let a=++s;n.value&&!n.value.userData.road&&n.value.dispose(),n.value=null,r&&(r.userData.road=!0);try{let[c,l]=await Promise.all([r||yC.loadAsync(`./art/`+e+`.webp`),fetch(`./depth/`+e+`.bin`).then(t=>{if(!t.ok)throw Error(`Missing depth `+e);return t.arrayBuffer()})]);if(a!==s){r||c.dispose();return}if(l.byteLength!==t.count)throw Error(`Invalid depth `+e);c.colorSpace=Tn,c.anisotropy=4,n.value=c,i.value=Number(e.split(`-`)[0]);let u=new Uint8Array(l);t.array.set(r?bC(u):u),t.needsUpdate=!0,o.visible=!0}catch(e){a===s&&console.warn(`Using still artwork`,e)}},frame:function(e,t,i,o,s=.5,c=.45){let l=Math.tan(t*Math.PI/360),u=n.value.image,d=u.width/u.height,f=2*l*Math.max(1,e/d)*i,p=f*d;a.value.set(p,f,(.5-s)*(p-2*l*e),(c-.5)*(f-2*l)),r.value=o},ready:()=>!!n.value?.image}}function SC(e){let t=xC(),n=t.mesh;n.material.depthWrite=!1,e.add(n);let r=new la(0,0,0,`YXZ`),i=new q;return{align:function(e,a,o,s,c,l){if(n.visible=t.ready(),!n.visible)return;r.setFromQuaternion(e.quaternion,`YXZ`);let u=ri.clamp(r.y*.34+l*(e.aspect<1?.112:.22),-.16,.16),d=ri.clamp((r.x+.15)*.64,-.036,.036);n.rotation.set(r.x-d,r.y-u,0,`YXZ`);let f=1.48*(1-Math.exp(-a/124));i.set(1.04*Math.tanh((.84-e.position.x)*.63),.72*Math.tanh((1.6-e.position.y)*.61),f+(3.06-e.position.z)*.27),n.position.copy(e.position).add(i.applyQuaternion(n.quaternion));let p=Math.max(e.fov,e.aspect<.87?62:51);t.frame(e.aspect,p,1.16+.143*Math.abs(l)+.035*s+.02*c,o)},select:t.select}}var CC=[[.64,.65,.42,.52],[.52,.51,.64,.41],[.5,.51,.52,.62],[.53,.48,.54,.5],[.5,.47,.54,.5],[.64,.75,.6,.7],[.41,.48,.5,.49],[.49,.45,.5],[.49,.51,.5,.49]],wC=[[.5,.5,.5,.5],[.593,.657,.655,.624],[.743,.72,.739,.733],[.63,.63,.63,.63],[.59,.59,.571,.59],[.643,.643,.625,.652],[.569,.637,.578,.597],[.559,.578,.601],[.657,.641,.658,.624]],{sin:TC,cos:EC}=Math;function ew(e){let t=new po,n=new fh(42,1,.1,95),r=xC();t.add(r.mesh);let{mesh:i,season:a}=o7();i.count=86,t.add(i);let o=new dc,s=[];for(let e=0;e<320;e++)s.push(35*TC(e*7.7),19*EC(e*.107),-5-26*Math.abs(TC(e*57.1)));o.setAttribute(`position`,new ws(s,3));let c=new of(o,new up({transparent:!0,blending:2,depthWrite:!1,uniforms:{moment:{value:0}},vertexShader:`
   uniform float moment;
   varying float opacity;
   void main(){
    vec3 p=position;
    p.y=mod(p.y+moment*.27,24.)-12.;
    p.x+=.92*sin(moment*.29+p.z)+.9*cos(moment*.2);
    opacity=(.7+.3*sin(p.x*35.+moment*2.7))*(1.-smoothstep(8.,12.,abs(p.y)));
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    gl_PointSize=clamp(72./gl_Position.w,1.,19.);
   }`,fragmentShader:`
   varying float opacity;
   void main(){
    float r=distance(gl_PointCoord,vec2(.5));
    gl_FragColor=vec4(1.,.79,.45,(1.-smoothstep(.0,.48,r))*.77*opacity);
   }`}));c.frustumCulled=!1,t.add(c);let l=new to,u=``,d=8,f=0,p=0,m=-1,h=0,g=0,_=!1;return{render:function(o,s,v,y){if(o!==u&&function(e){u=e,p=0,m=-1,[d,f]=e.split(`-`).map(Number);let t=d===8?0:d;a(t,[0xd34b18,0xfaeee3,8560974,0xff963a,0xeaf5ff,0xd64615,0xdfb07b,0xffccd9][t]),i.visible=d<=8,r.select(e)}(o),!r.ready())return!1;let b=e.domElement,x=b.clientWidth,S=b.clientHeight;if(!x||!S)return!1;p+=v;let C=x!==h||S!==g||!_;if(!C&&m>=0&&(y||p-m<1/32))return!0;C&&(h=x,g=S,e.setPixelRatio(Math.min(2,devicePixelRatio,2100/Math.max(h,g))),e.setSize(h,g,!1),n.aspect=h/g,n.updateProjectionMatrix()),_=!0,m=p;let w=y?2:p,T=1-Math.exp(-w*.52),E=CC[d-8]?.[f]??.5,D=s?h/g<1.24?.68:.5:E,O=Math.min(1,(d<11?.8:.753)/n.aspect),k=wC[d-8]?.[f]??.57,A=d<9?.28:ri.clamp((1-k-.376*O)/Math.max(.05,1-O),.12,.54),j=Math.min(1,n.aspect),M=TC(.47*w);n.position.set((.51*EC(.39*w)-.24*T)*j,.14*TC(.37*w)+.23*(1-T),-.99*T-.11*M),n.lookAt(0,0,-24);let N=r.mesh;N.rotation.y=.005*TC(.39*w),r.frame(n.aspect,n.fov,1.043,w,D,s?.38:A),c.material.uniforms.moment.value=w,c.visible=!y;let P=d===4,F=d===3||d===5;if(i.visible=d<=8&&!y,i.visible){for(let e=0;e<i.count;e++){let t=TC(e*47)*.5+.5,n=6+t*28,r=(P||F?.026:.074)*(.73+.52*TC(e*.36)),a=ri.euclideanModulo(e*38.71-w*(.61+t)*(F?-1:1),26)-13,o=18*TC(e*3.48)+2.4*TC(w*.48+e)+.22*a;l.position.set(o,a,-n),l.rotation.set(w*1.6+e*7,w*.59+e*37,e+TC(w*.72+e)*1.02),l.scale.set(r,r*.49,r),l.updateMatrix(),i.setMatrixAt(e,l.matrix)}i.instanceMatrix.needsUpdate=!0}return e.render(t,n),!0},leave(){return _?(_=!1,u=``,!0):!1}}}var tw=[[`14-1`,`16-0`,`14-2`,`16-2`],[`15-2`,`14-0`,`16-3`,`14-3`],[`16-2`,`16-1`,`15-1`,`14-0`],[`14-3`,`15-2`,`16-0`,`15-0`],[`14-0`,`16-3`,`15-0`,`14-2`],[`16-1`,`15-1`,`14-3`,`14-1`],[`15-0`,`16-2`,`14-2`,`15-1`],[`16-3`,`14-1`,`15-2`,`10-3`]],nw={"14-0":[.014,.011,.014],"14-1":[.012,-.003,-.002],"14-2":[.004,.003,.004],"14-3":[.002,-.006,-.007],"15-0":[.017,.014,.017],"15-1":[.031,.019,.016],"15-2":[.004,-.009,-.008],"16-0":[.003,.002,.003],"16-1":[-.009,-.007,-.009],"16-2":[.001,.001,0],"16-3":[-.006,-.004,-.006],"10-3":[-.014,.02,.018]},{sin:rw,cos:iw}=Math,{smoothstep:aw}=ri;function ow(e){let t={value:null},n={value:new Si},r={value:new Si},i={value:new Si},a={value:new K},o=``,s=0,c=0;return{dress:function(i,a){c=0,s=i*1.78+a*2.35;let l=(a+[0,3,1,2,2,0,3,1][i])%4;e.guardMask.visible=l>=2,e.guardFangs.visible=l===2,e.guardMoustache.visible=l===3;let u={helm:[5317918,1913916,2503467,4070179,4278605,5512726,3943455,2366771][i],lace:[9578264,4813697,7422244,9585713,2702676,9905425,7689766,6833520][i],mask:[4789526,2237217,2370348,1714468,3487044,6301468,5257760,3288116][i],whisker:[0xbbac8b,5457467,3420717,1512210][(i+a)%4]};e.body.traverse(e=>{let t=u[e.material?.name];t&&e.material.color.set(t)});let d=tw[i][a];if(o===d)return;o=d;let[f,p,m,h,g]=t9[d];n.value.set((f+p)*.5,(p-f)/.06888,m,h),r.value.set(g,...nw[d]),t.value?.dispose(),t.value=sb.load(`./art/`+d+`.webp`),t.value.colorSpace=Tn,t.value.anisotropy=4},paint:function(e){let o=e.name===`guardSkin`,s=e.onBeforeCompile;e.customProgramCacheKey=()=>o?`guardSkin`:`cornea`,e.onBeforeCompile=e=>{s(e),Object.assign(e.uniforms,{portrait:t,mapping:n,mouth:r,acting:i,gaze:a}),e.fragmentShader=`uniform sampler2D portrait;uniform vec4 mapping,mouth,acting;uniform vec2 gaze;
`+e.fragmentShader,o?(e.vertexShader=`uniform vec4 acting;
`+e.vertexShader.replace(`localPos=position;`,`
    localPos=position;
    // Curl the upper and lower lids over the globe, keeping the outer
    // corners stationary. The UV fit travels with the skin.
    float eyeX=abs(position.x)-.03444;
    float eyeY=position.y-.122;
    float close=(.346+.654*acting.x)*(1.-smoothstep(.009,.021,abs(eyeX)))*(1.-smoothstep(.004,.016,abs(eyeY)))*smoothstep(.11,.12,position.z);
    transformed.y+=close*(-.0016-eyeY)*1.08;
    float dome=.1147+sqrt(max(0.,.000219-eyeX*eyeX-pow(abs(transformed.y-.124),2.)));
    transformed.z=mix(position.z,max(position.z,dome),close);
    float jaw=(1.-smoothstep(.023,.055,abs(position.x)))*smoothstep(.066,.122,position.z);
    transformed.y-=acting.y*.004*jaw*(1.-smoothstep(.041,.059,position.y));
    transformed.z+=acting.z*jaw*.0018*(1.-smoothstep(.0,.018,abs(position.y-.05)));
   `),e.fragmentShader=e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`
    float h=.122-localPos.y;
    float a=clamp(h/.038,0.,1.),b=clamp((h-.038)/.037,0.,1.);
    float x=localPos.x;
    float sx=mapping.x+mapping.y*x+mix(mouth.z*a,mouth.w,b);
    float sy=h<.038?mix(mapping.z,mapping.w,h/.038):mix(mapping.w,mouth.x,(h-.038)/.037);
    sy+=mouth.y*(x/.06888)*(1.-.8*a);
    vec2 sampleAt=vec2(sx,sy);
    vec3 plate=texture2D(portrait,sampleAt).rgb;
    float skin=smoothstep(.073,.112,localPos.z)*(1.-smoothstep(.063,.093,abs(x)));
    skin*=smoothstep(-.017,.014,localPos.y)*(1.-smoothstep(.162,.207,localPos.y));
    float orbit=length(vec2((abs(x)-.03444)*.46,h));
    skin*=smoothstep(.0035,.009,orbit);
    vec3 tone=vec3(.43,.198,.113)*(.55+.84*wear);
    vec3 flesh=mix(tone,plate*1.1+.055*tone,skin);
    diffuseColor.rgb=flesh;
    #include <roughnessmap_fragment>
   `).replace(`#include <opaque_fragment>`,`
    // Light scattered from the lower face and the inside of the brim.
    outgoingLight=outgoingLight*.63+flesh*vec3(.41,.366,.345);
    #include <opaque_fragment>
   `)):e.fragmentShader=e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`
     vec2 q=vec2(localPos.x-.03444*sign(localPos.x),localPos.y-.122)-gaze;
     float r=length(q);
     float radial=.6+.2*sin(39.*atan(q.x,q.y))+.18*cos(62.*atan(q.x,q.y)+r*600.);
     vec3 iris=mix(vec3(.006,.004,.003),vec3(.118,.05,.019)*radial,smoothstep(.0021,.003,r)*(1.-smoothstep(.0047,.006,r)));
     diffuseColor.rgb=mix(iris,vec3(.212,.163,.136),smoothstep(.0057,.0064,r));
     diffuseColor.rgb*=1.-.7*smoothstep(-.003,.005,q.y);
     #include <roughnessmap_fragment>
    `).replace(`#include <opaque_fragment>`,`
     float glimmer=1.-smoothstep(.00022,.0012,length(q-vec2(.0016,.0014)));
     outgoingLight=outgoingLight*.41+glimmer*vec3(1.,.96,.79)*1.14+diffuseColor.rgb*.14;
     #include <opaque_fragment>
    `)}},animate:function(t,n,r,l){let u=r.yields?aw(r.dead,.45,1):0;c=u?c+t:0;let{close:d,nod:f,turn:p}=x7(o,n+s,c-.29),m=u*(1-aw(c,4.52,5.08)),h=Math.max(0,.34+.53*rw(18*c)+.27*rw(31*c))*aw(rw(4.1*c+.28),-.94,-.4),g=Math.tanh(6*rw(2.07*c+s));if(a.value.set(.001*g*u-6e-4,4e-4+.0013*u+5e-4*iw(c*2.4)),i.value.set(l?0:Math.max(d,r.hit*.72),m*h,m*rw(c*13),0),!u)return;let _=e.head;_.rotation.y+=u*(.22+.066*rw(s)+p-.065*g),_.rotation.x+=u*(.086+f+.028*rw(2.4*c+s)-.026*h),_.rotation.z+=u*(.034*rw(s+.91*c))}}}function sw(e,t,n){let r=new dc,i=new Float32Array(144),a=new bs(i,3),o=[],s=[],c=[],l=.094;for(let e=0;e<24;e++){o.push(0,e/23,1,e/23);let t=e*2;e&&s.push(t-2,t-1,t,t-1,t+1,t)}r.setIndex(s),r.setAttribute(`position`,a),r.setAttribute(`uv`,new ws(o,2));let u={value:0},d=new su(r,new up({uniforms:{tint:{value:new Y(n)},gain:u},transparent:!0,side:2,blending:2,depthWrite:!1,vertexShader:`varying vec2 coord;
    void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 coord;uniform vec3 tint;uniform float gain;
   void main(){
    float rim=pow(coord.x,29.);
    float streak=pow(max(0.,cos(coord.x*47.+1.4*coord.y)),10.);
    float light=(.073+.064*streak)*coord.x*coord.x+rim*.59;
    gl_FragColor=vec4(tint+rim*.5,light*pow(1.-coord.y,2.4)*gain);
   }`}));e.add(d),d.frustumCulled=!1,d.renderOrder=3;let f=new q,p=new q,m=new q,h=new ii;return(e,n)=>{if(!n){c.length=0,d.visible=!1;return}for(n>.22&&n<.82&&e!==c[0]?.t&&(t.updateWorldMatrix(!0,!1),c.unshift({t:e,pos:new q().setFromMatrixPosition(t.matrixWorld),q:new ii().setFromRotationMatrix(t.matrixWorld)}));c.length>2&&c.at(-2).t<e-l;)c.pop();if(d.visible=c.length>1&&e-c[0].t<l,!d.visible)return;let r=0;for(let t=0;t<24;t++){let n=e-t*l/23;for(;r<c.length-2&&n<c[r+1].t;)r++;let a=c[r],o=c[r+1],s=ri.clamp((a.t-n)/(a.t-o.t),0,1);f.lerpVectors(a.pos,o.pos,s),h.slerpQuaternions(a.q,o.q,s),p.set(0,.002,.25).applyQuaternion(h).add(f).toArray(i,t*6),m.set(0,.042,1.066).applyQuaternion(h).add(f).toArray(i,t*6+3)}u.value=ri.smoothstep(c[0].q.angleTo(c[1].q)/(c[0].t-c[1].t),2,11),a.needsUpdate=!0}}function cw(e,t){let n=new gh(0xffbb60,0,2.4),r=t(0xffcf78,1.1),i=new dc,a=[],o=[],s=[];for(let e=0;e<82;e++){let t=e*4;a.push(-1,0,1,0,-1,1,1,1),o.push(t,t+1,t+2,t+1,t+3,t+2);let n=.8+Math.random()*5.6,r=.125+Math.random()*.356,i=new q().randomDirection();for(let e=0;e<4;e++)s.push(i.x,i.y,i.z,n,r)}i.setIndex(o),i.setAttribute(`uv`,new ws(a,2));let c=new fc(new Float32Array(s),5);i.setAttribute(`position`,new hc(c,3,0)),i.setAttribute(`flight`,new hc(c,2,3));let l={age:{value:0},energy:{value:0},axis:{value:new q},cold:{value:0},height:{value:0}},u=new su(i,new up({uniforms:l,transparent:!0,side:2,forceSinglePass:!0,blending:2,depthWrite:!1,vertexShader:`
   attribute vec2 flight;
   uniform vec3 axis;
   uniform float age,energy,height;
   varying vec2 coord;
   varying float heat;
   vec3 path(vec3 v,float t){
    vec3 p=v*((1.-exp(-2.6*t))/2.6);
    p.y-=4.905*t*t;
    if(p.y< -height)p.y=-height+min(.075,(-height-p.y)*.17);
    return (modelViewMatrix*vec4(p,1.)).xyz;
   }
   void main(){
    coord=uv;
    float t=age+.009;
    heat=1.-smoothstep(.2,1.,t/(flight.y*energy));
    vec3 v=normalize(position+sign(position.y)*axis*.76)*flight.x*energy;
    v.y+=1.17;
    vec3 tip=path(v,t),base=path(v,max(0.,t-.006-.023*heat));
    vec3 p=mix(base,tip,uv.y);
    vec2 d=tip.xy*base.z-base.xy*tip.z;
    vec2 across=vec2(-d.y,d.x)/max(.00001,length(d));
    p.xy+=across*uv.x*(.002+.008*uv.y)*(.74+flight.y)*heat;
    gl_Position=projectionMatrix*vec4(p,1.);
   }`,fragmentShader:`
   uniform float cold;
   varying vec2 coord;
   varying float heat;
   void main(){
    float core=1.-abs(coord.x);
    vec3 spark=mix(vec3(1.,.32,.044),vec3(.39,.75,1.),cold);
    vec3 hot=mix(spark,vec3(1.,.94,.76),heat*pow(core,4.)*coord.y);
    gl_FragColor=vec4(hot,heat*core*core*coord.y*2.35);
   }`}));u.frustumCulled=!1,u.renderOrder=4;let d=new q;e.add(n,r,u);let f=null,p=-1,m=0,h=e=>new _g(e.localToWorld(new q(0,0,.225)),e.localToWorld(new q(0,.042,1.065)));function g(e,t,i){let a=[`Blocked`,`Parry`,`Guarded`].includes(f),o=[`Wounded`,`Parry`,`Guarded`].includes(f),s=o?i:t,c=o?t:i,g=h(s.blade),_=h(c.blade),v=c.body.localToWorld(new q(0,.26,.086));if(a){let e=new q;for(let t=0;t<5;t++)g.closestPointToPoint(v,!0,e),_.closestPointToPoint(e,!0,v)}g.closestPointToPoint(v,!0,d),n.position.copy(d),r.position.copy(d),u.position.copy(d),m=f===`Parry`?1.29:a?.85:f===`Victory`?1:.58;let y=f===`Parry`;n.color.set(y?0x9edfff:0xff9a38),r.material.color.set(y?0xc3eeff:0xffdb94),l.energy.value=m,l.height.value=d.y,l.cold.value=+!!y,g.delta(l.axis.value).normalize(),p=e,f=null}return{draw:function(e,t,i){f&&g(e,t,i);let a=e-p,o=Math.max(0,1-a/.15)**2;n.intensity=o*5.2*m,r.visible=a<.15,r.material.opacity=o*.88,r.scale.setScalar(.81*m+a*2.7),u.visible=a<.481*m,l.age.value=a},trigger(e){f=e},reset(){p=-1,f=null}}}function lw(e,t,n,r){let i={value:0},a={value:0},o={value:0},s={value:null},c={elapsed:i,progressM:a,climate:o,plate:s,grain:{value:n}};function l(e,t){Object.assign(e.uniforms,c),e.vertexShader=`varying vec3 street;
`+e.vertexShader.replace(`#include <project_vertex>`,`
   #include <project_vertex>
   street=(modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=`
  uniform sampler2D plate,grain;
  uniform float elapsed,progressM,climate;
  varying vec3 street;
  float canopy(vec3 pos){
   vec2 st=(pos.xz-vec2(0.,progressM)+pos.y*vec2(.73,-.84))*.056;
   float gap=texture2D(grain,st+vec2(.013*sin(elapsed*.44),.0)).g;
   gap+=texture2D(grain,st*3.).g*.36;
   return smoothstep(.49,.81,gap);
  }
  vec3 toneGlass(vec3 p){
   vec3 N=normalize(p);
   vec2 uv=vec2(atan(N.x,-N.z)*.159+.5,.43+N.y*.49);
   return texture2D(plate,uv).rgb;
  }
`+e.fragmentShader.replace(`#include <opaque_fragment>`,t+`
#include <opaque_fragment>`)}t.material.onBeforeCompile=e=>{Object.assign(e.uniforms,r),e.fragmentShader=`uniform sampler2D mirrorImage;uniform mat4 mirrorMatrix;uniform float mirrorStrength;
`+e.fragmentShader,e.vertexShader=`varying vec2 lane;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
lane=uv;`),e.fragmentShader=`varying vec2 lane;
`+e.fragmentShader,l(e,`
  float edge=smoothstep(1.57,3.67,abs(lane.x));
  vec2 path=vec2(lane.x,-lane.y);
  float patches=texture2D(grain,path*.062).r;
  float wet=climate==0.||climate==3.?1.:climate==7.||climate==1.?.43:.02;
  float puddle=smoothstep(.35,.68,patches)*wet;
  float opening=canopy(street);
  float shade=climate==0.||climate==2.||climate==7.?mix(.36,1.28,opening):1.;
  vec3 reflected=reflect(-normalize(vViewPosition),normal);
  vec3 sheen=toneGlass(inverseTransformDirection(reflected,viewMatrix));
  float fres=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);
  outgoingLight*=shade*(1.-edge*.74)*(1.-wet*.35);
  vec3 reflectedScene=sheen;
  if(mirrorStrength>0.){
   vec4 projection=mirrorMatrix*vec4(street,1.);
   vec2 lookup=projection.xy/projection.w*.5+.5;
   vec2 deviation=inverseTransformDirection(normal,viewMatrix).xz;
   vec2 disturbance=deviation*(.066-.044*puddle);
   if(climate==0.||climate==3.){
    vec2 grid=path*1.7;
    vec2 cell=floor(grid);
    float h=fract(sin(dot(cell,vec2(34.15,73.91)))*2425.62);
    float age=fract(h+elapsed*(.71+.36*h));
    vec2 diff=fract(grid)-.5+.33*vec2(sin(h*37.),cos(h*41.));
    float radial=length(diff)-age*.31;
    float ripple=sin(radial*105.)*exp(-abs(radial)*27.)*(1.-age);
    disturbance+=diff*ripple*.071;
    outgoingLight+=vec3(.09,.132,.16)*max(ripple,0.);
   }
   vec4 sceneSample=textureLod(mirrorImage,clamp(lookup+disturbance,vec2(.001),vec2(.999)),2.42-1.6*puddle);
   reflectedScene=mix(sheen,sceneSample.rgb+sheen*(1.-sceneSample.a),mirrorStrength);
  }
  outgoingLight+=reflectedScene*(puddle+.27*wet)*(.21+1.62*fres)*(1.-.78*edge);
  if(climate==0.||climate==2.||climate==7.){
   float carpet=texture2D(grain,path*.66).g;
   float tufts=smoothstep(1.41,2.44,abs(lane.x)+.79*carpet-.26*patches);
   vec3 moss=mix(vec3(.016,.038,.004),vec3(.104,.179,.023),smoothstep(.2,.8,carpet));
   outgoingLight=mix(outgoingLight,outgoingLight*.34+moss*(.29+1.26*opening),tufts);
  }
  if(climate==1.){
   float wetSand=smoothstep(-1.9,.13,street.x+.56*sin(path.y*1.24));
   outgoingLight*=vec3(1.,.929,.862)*(1.-.42*wetSand);
   outgoingLight+=reflectedScene*(.3+.36*fres)*wetSand;
  }
  diffuseColor.a=(1.-smoothstep(36.,54.,length(vViewPosition)))*(1.-smoothstep(10.,13.9,abs(lane.x)));
 `)};let u=new su(new ep(34,17),new up({uniforms:c,transparent:!0,blending:2,depthWrite:!1,vertexShader:`varying vec2 coord;
    void main(){coord=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 coord;
   uniform sampler2D grain;
   uniform float elapsed,progressM,climate;
   void main(){
    float band=coord.x-.57*coord.y;
    float s=band*.055+progressM*.012+sin(elapsed*.57)*.022;
    float mist=texture2D(grain,vec2(s,.28)).g+.31*texture2D(grain,vec2(s*3.,.5)).g;
    float flux=pow(smoothstep(.29,.91,mist),2.);
    float spread=exp(-.073*pow(abs(band-1.6),2.));
    float falloff=smoothstep(-2.,4.,coord.y);
    gl_FragColor=vec4(climate==4.?vec3(.66,.93,1.):vec3(1.,.9,.61),(.047+.215*flux)*spread*falloff);
   }`}));return u.position.set(0,1.1,-3.3),u.renderOrder=2,e.add(u),{fabric:function(e){let t=e.name===`sash`,n=e.name===`jinbaori`,r=e.name.endsWith(`Hair`),i=[`jinbaori`,`sash`,`indigo`,`robe`,`braid`,`scarf`,`tie`,`lace`,`lining`].includes(e.name),a=e.name===`robe`,o=[`urushi`,`bronze`,`gilt`,`charcoal`].includes(e.name),s=[`helm`,`mask`,`patina`,`blackIron`,`rivet`,`hide`].includes(e.name),c=[`steel`,`edge`,`bladeBack`].includes(e.name);e.customProgramCacheKey=()=>s?`forged`:c?e.name:r?`hair`:t?`sash`:n?`coat`:a?`brocade`:i?`woven`:o?`lacquer`:`other`,e.onBeforeCompile=u=>{u.uniforms.weave={value:wx(`linenc`)},l(u,`
    vec3 n=inverseTransformDirection(normal,viewMatrix);
    vec3 reflected=reflect(-normalize(vViewPosition),normal);
    vec3 env=toneGlass(inverseTransformDirection(reflected,viewMatrix));
    float glint=pow(clamp(1.-abs(dot(normal,normalize(vViewPosition))),0.,1.),2.1);
    ${r?`glint*=.084;`:``}
    float gap=climate==0.||climate==2.||climate==7.?canopy(street):.74;
    outgoingLight*=.64+gap*.56;
    if(climate==3.){
     // The lanterns stand on either side of the doorways at eight-metre intervals.
     float dz=mod(street.z-progressM+2.2,8.)-4.;
     vec3 toLamp=vec3(sign(n.x)*2.77-street.x,2.-street.y,sign(dz)*2.88-dz);
     float front=max(0.,dot(n,normalize(toLamp)));
     float glimmer=pow(max(0.,dot(normalize(toLamp),inverseTransformDirection(reflected,viewMatrix))),12.);
     outgoingLight+=vec3(1.,.31,.068)*(front*diffuseColor.rgb*1.4+glimmer*.6)/(.38+.25*dot(toLamp,toLamp));
    }
    outgoingLight+=env*(.018+metalnessFactor*.27+glint*.11);
    outgoingLight+=glint*max(dot(n,normalize(vec3(.85,.47,-.42))),.0)*vec3(1.,.75,.41)*(.29+.64*gap);
    ${s?`// A hammered surface reflects a broken image of the sky.
    // The thin film of lacquer is interrupted by the exposed bevels.
    outgoingLight*=.69+.38*hammer;
    outgoingLight+=chipped*vec3(.13,.071,.022)*(.42+.79*gap);
    outgoingLight+=env*pow(glint,2.)*.23;
    `:``}
    ${c?`// Temper line follows the curved cutting edge. A thin band of
    // reflected skylight travels down the blade as the wrist turns.
    float lengthwise=clamp((localPos.z-.194)/.872,0.,1.);
    float bevel=localPos.y-.042*lengthwise*lengthwise;
    float wave=.002*sin(localPos.z*85.)+.001*sin(localPos.z*173.);
    float hamon=1.-smoothstep(-.009,-.005,bevel+wave);
    float ridge=dot(inverseTransformDirection(reflected,viewMatrix),vec3(.41,.78,-.47));
    float shine=1.-smoothstep(.012,.14,abs(ridge-.7*lengthwise+.31));
    outgoingLight+=vec3(.69,.85,.98)*(.104*hamon+.031+shine*shine*${e.name===`edge`?`1.55`:`.52`})*(.52+.58*gap);
    `:``}
   `),u.vertexShader=`varying vec3 localPos;
`+u.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
localPos=position;`),u.fragmentShader=`uniform sampler2D weave;varying vec3 localPos;
`+u.fragmentShader.replace(`#include <color_fragment>`,`
    #include <color_fragment>
    vec2 st=${t?`vNormalMapUv*vec2(1.48,.29)`:n?`vNormalMapUv*vec2(.6,1.08)`:`localPos.xy+vec2(.65,.39)*localPos.z`};
    ${t?`vec2 cloth=vNormalMapUv;
    float hem=min(cloth.y,1.-cloth.y);
    float stitch=1.-smoothstep(.006,.026,abs(hem-.076));
    float bars=1.-smoothstep(.002,.005,abs(cloth.x-.838));
    bars+=1.-smoothstep(.001,.004,abs(cloth.x-.856));
    float badge=abs(length((cloth-vec2(.756,.5))*vec2(5.36,1.))-.229);
    float ring=1.-smoothstep(.008,.04,badge);
    diffuseColor.rgb*=.69+.43*smoothstep(.03,.095,hem);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.69,.37,.11),.78*max(max(stitch,ring),bars));
    `:``}
    ${n?`if(!gl_FrontFacing)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.21,.036,.012),.68);
    diffuseColor.rgb*=1.24-.33*smoothstep(.71,.99,vNormalMapUv.y);`:``}
    float wear=texture2D(grain,st*2.).g;
    diffuseColor.rgb*=.31+wear*1.43;
    ${i?`vec3 bolt=texture2D(weave,st*4.).rgb;
    float thread=dot(bolt,vec3(.25,.58,.17));
    diffuseColor.rgb*=.54+thread*1.58;`:``}
    ${a?`// Overlapping embroidered fans, filtered out at distance.
    vec2 q=vec2(localPos.x+.81*localPos.z,localPos.y+.17*localPos.z)*17.;
    float blur=max(length(dFdx(q)),length(dFdy(q)));
    vec2 tile=vec2(fract(q.x)-.5,mod(q.y,.5));
    float arc=length(tile);
    if(arc>.5)arc=length(vec2(abs(tile.x)-.5,tile.y-.25));
    float stitch=smoothstep(.72,1.,cos(arc*50.2655));
    diffuseColor.rgb*=.87+thread*.42;
    diffuseColor.rgb+=vec3(.132,.078,.032)*stitch*(1.-smoothstep(.028,.115,blur));
    diffuseColor.rgb*=.92+.08*sin(localPos.y*187.+12.*sin(localPos.x*18.+localPos.z*15.));`:``}
    ${s?`vec3 hammerMap=texture2D(grain,st*4.8).rgb;
    float hammer=clamp(hammerMap.g*1.5-.22,0.,1.);
    float groove=texture2D(grain,st*vec2(4.,38.)).g;
    float chipped=smoothstep(.57,.71,hammerMap.r)*(.41+.59*groove);
    diffuseColor.rgb*=.38+.96*hammer+.38*groove;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.176,.099,.034),.64*chipped);
    `:``}
    ${o?`float scratch=texture2D(grain,st*vec2(1.7,6.)).r;
    diffuseColor.rgb*=.68+scratch*.74;`:``}
   `).replace(`#include <roughnessmap_fragment>`,`
    #include <roughnessmap_fragment>
    ${s?`roughnessFactor=clamp(roughnessFactor+.44*(hammer-.47)+.25*chipped,.18,.79);`:``}
    ${o?`roughnessFactor=clamp(roughnessFactor+.3*(scratch-.48),.17,.76);`:``}
   `).replace(`#include <normal_fragment_maps>`,`
    #include <normal_fragment_maps>
    ${s?`normal=normalize(normal+vec3(dFdx(hammer),dFdy(hammer),0.)*.29);`:``}
    ${i?`normal=normalize(normal+vec3(dFdx(thread),dFdy(thread),0.)*.29);`:``}
    ${o?`normal=normalize(normal+vec3(dFdx(scratch),dFdy(scratch),0.)*.16);`:``}
   `)}},stone:function(e){e.onBeforeCompile=e=>{l(e,`
    vec3 n=inverseTransformDirection(normal,viewMatrix);
    vec3 viewRay=normalize(cameraPosition-street);
    vec3 sky=toneGlass(reflect(-viewRay,n));
    float specks=texture2D(grain,vMapUv*3.1).g;
    float lichens=(1.-smoothstep(.19,.62,vColor.g))*smoothstep(.3,.54,specks);
    float gap=canopy(street);
    float fres=pow(1.-clamp(dot(viewRay,n),0.,1.),3.);
    outgoingLight*=mix(.45,1.51,gap);
    outgoingLight+=sky*(.027+.48*fres)*vColor.g;
    outgoingLight=mix(outgoingLight,vec3(.029,.063,.006)*(.52+1.4*gap),lichens);
   `),e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
    float veil=smoothstep(34.,50.,length(vViewPosition));
    if(veil>fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    #include <opaque_fragment>`).replace(`#include <map_fragment>`,`
    #include <map_fragment>
    float granite=dot(diffuseColor.rgb,vec3(.24,.62,.14));
    diffuseColor.rgb=vec3(.97,1.,1.02)*(.048+1.32*granite);
   `)}},update(e,t){a.value=e,i.value=t},change(e,t){return o.value=e,s.value?.dispose(),s.value=sb.load(`./art/`+e+`-`+t+`.webp`),s.value.colorSpace=Tn,u.visible=[0,2,4,6,7].includes(e),s.value}}}var{sin:uw,cos:dw,random:fw,PI:pw}=Math,mw=(e,t,n)=>Math.max(t,Math.min(e,n)),hw=e=>`./art/`+e+`.webp`,gw=sb,_w=(e,t=!0)=>{let n=gw.load(hw(e));return t&&(n.colorSpace=Tn),n.wrapS=n.wrapT=oe,n.anisotropy=4,n},vw=(...e)=>new q(...e),yw=function(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);for(let[e,t]of[[0,1],[.13,.77],[.36,.32],[.65,.085],[1,0]])n.addColorStop(e,`rgba(255,255,255,`+t+`)`);return t.fillStyle=n,t.fillRect(0,0,128,128),new lf(e)}();function bw(e,t,n=.88){let r=new ll(new Sc({map:yw,color:e,opacity:n,transparent:!0,blending:2,depthWrite:!1}));return r.scale.setScalar(t),r}function xw(e,t){let n=new su(new ep(e,t),new gl({map:yw,color:198149,transparent:!0,opacity:.94,depthWrite:!1}));return n.rotation.x=-pw/2,n.position.y=.018,n}function Sw(e,t){let n=new no,r={};for(let[i,a]of Object.entries(e)){if(t&&(i===`mantle`||i===`head`)||!t&&i.startsWith(`guard`)||i.startsWith(`witness`)||!t&&i.startsWith(`crest`)||[`pilgrim`,`lamp`,`lantern`,`gate`,t?`kasa`:`kabuto`].includes(i))continue;let e=r[i]=a.clone();e.traverse(e=>{e.isMesh&&(e.castShadow=!0,t&&(e.material=e.material.clone(),e.material.name===`urushi`&&e.material.color.set(`#762e20`),e.material.name===`scarf`&&e.material.color.set(`#22191a`)))}),n.add(e)}if(n.updateMatrixWorld(!0),t){r.head=r.guardHead;for(let[e,t]of Object.entries(r))e.startsWith(`guard`)&&t!==r.head&&(e===`guardCollar`?r.body:r.head).attach(t)}if(r.body.attach(r.head),r.head.attach(r.kasa||r.kabuto),t)for(let e=0;e<8;e++)r.kabuto.attach(r[`crest`+e]);let i=[];r.coat.traverse(e=>{if(!e.isMesh)return;e.geometry=e.geometry.clone();let t=e.geometry.attributes.position;t.setUsage(ir);let n=t.array.slice(),r=[];for(let e=0;e<t.count;e++){let t=ri.smoothstep(-n[e*3+1],.035,.488);if(t>0){let i=n[e*3],a=n[e*3+2],o=i>0?1:-1,s=Math.atan2(i,-a);r.push({k:e*3,w:t*t,sign:o,angle:s*7,z:a})}}i.push({pos:t,base:n,points:r})});let a=xw(2.35,1.4);n.add(a);let o=[xw(.49,.74),xw(.49,.74)];n.add(...o),r.mantle&&r.body.attach(r.mantle);let s=t?null:SS(r.mantle),c=t?null:iC(wx(`linenn`));return c&&n.add(c.mesh),{root:n,animate:function(e){C9(r,e);for(let[e,t]of[r.footL,r.footR].entries()){let n=o[e];n.position.set(t.position.x,.012,t.position.z+.067),n.material.opacity=.85*(1-ri.smoothstep(t.position.y,.1,.33))}let{pace:t,t:n,cut:a,gait:l,ready:u}=e,d=r.body.position,f=t*uw(l+.72),p=r.body.rotation.y;for(let n of[r.coat,r.saya])n.position.copy(d),n.rotation.set(.022+t*.046+(n===r.saya?.29:.48)*(e.duck||0),p*.42+f*.12,-.031*f,`YXZ`);let m=uw(pw*a)*.087+u*.035;for(let{pos:r,base:a,points:o}of i){let i=r.array;for(let{k:r,w:s,angle:c,z:l,sign:d}of o){let o=uw(c+n*3.1),h=.12*t+.045*u;i[r]=a[r]+s*(d*(m+.028*t)+.035*p-.027*f+.014*o),i[r+1]=a[r+1]+s*(.047*t+.044*Math.abs(f)+m*.43+.014*o+.125*(e.dead||0)),i[r+2]=l+s*(.11*f*d-h+.017*o+(l>0?.13*u:0))}r.needsUpdate=!0}s?.animate(e.dt,r.body,e),c?.fly(r.body,e.dt,e,e.windStrength)},silk:c,coat:s,j:r,shade:a,soles:o}}var Cw=[[0xfff0ce,7572091,0xb63017,8029230,0],[0xffeece,0x9dbac0,0xfffae8,8549193,1],[0xefffb8,6129266,0xb7d050,4743975,2],[0xff9a5c,4668747,0xffad48,6367251,3],[0xdaedff,0xa6b8c5,0xffffff,0xdfedf1,1],[0xff7322,6571585,0xff8024,5323042,5],[0xffdf96,0xab9d80,0xffeac1,0xc58a32,4],[0xffefcb,0xbbaba6,0xffc7cf,0xae9371,0]],ww=e=>document.querySelector(e),Tw=ww(`#panel`),Ew=ww(`#hud`),eT=ww(`#sky`),tT=[`I`,`II`,`III`,`IV`,`V`,`VI`,`VII`,`VIII`],nT=`samurai.road.v1`,rT=e=>`./art/`+e+`.webp`,iT=e=>String(e).padStart(2,`0`),Z=i3(),aT=!1,oT=!0;try{let e=localStorage.getItem(nT);e&&(Z={...Z,...JSON.parse(e)},aT=!0)}catch{oT=!1}var sT,cT=!1,lT=async function(e,t){let n=new t4({canvas:e,antialias:!0,alpha:!0,powerPreference:`high-performance`});n.shadowMap.enabled=!0,n.shadowMap.type=1;let r=new po,i=new fh(51,1,.05,95),a=p4(),o=ew(n),s=SC(r),c=e9(n),l=matchMedia(`(prefers-reduced-motion: reduce)`),u=(await new mb().setMeshoptDecoder(S6).loadAsync(`./road.glb?rig=16`)).scene,d=Object.fromEntries(u.children.map(e=>[e.name,e]));u.traverse(e=>{e.material?.name===`light`&&(e.material.emissive.set(0xff9c30),e.material.emissiveIntensity=2)});let f=Sw(d,!1),p=Sw(d,!0),m=hS(p.j.blade,()=>t?.(ye,`drop`)),h=sw(r,f.j.blade,0xb8edff),g=sw(r,p.j.blade,0xffac55),_=r9(d),v=_.root,y=ow(p.j);r.add(v);let b=bw(0xffb64a,1.08);b.position.set(0,.69,.34),v.add(b,xw(1.7,1.25));let x=new gh(0xffad48,1.5,2.4);x.position.copy(b.position),v.add(x);let S=_w(`c5`,!1),C=gC(n,S),w=new no;r.add(w);let T=aC(w,t),E,D=new su(new dc,new fp({roughness:.48,transparent:!0})),O=b5(n,r,D),k=lS(w,O.uniforms,S),A=mC(r,O.uniforms),j=lw(r,D,S,O.uniforms);for(let e of[v,f.root,p.root,d.gate,d.lantern])e.traverse(t=>{t.isMesh&&!t.material.transparent&&t.material.name!==`light`&&(t.castShadow=!0,t.receiveShadow=!0,j.fabric(t.material),e===p.root&&[`guardSkin`,`cornea`].includes(t.material.name)&&y.paint(t.material),t.material.name===`complexion`&&_.paint(t.material))});let M=nb(),N=nb(),P=_5(p.root,p.j.crestFrame),F=new yh(0xffdb9e,2.4);F.position.set(-3,2,-5),r.add(F);let I=new eh(0xfff1de,6648432,1.12),ee=new yh(0xffe7ac,3.8);ee.position.set(6,9,-7),ee.castShadow=!0,Object.assign(ee.shadow.camera,{left:-7,right:7,bottom:-7,top:7,near:.2,far:32}),ee.shadow.mapSize.set(1024,1024),ee.shadow.normalBias=.018,ee.shadow.bias=-2e-4;let te=new yh(0xa8cde0,.67);te.position.set(-5,5,3),r.add(f.root,p.root,I,ee,te),D.renderOrder=-5,D.frustumCulled=!1,D.receiveShadow=!0,w.add(D);let L=new su(new dc,new fp({roughness:.48,vertexColors:!0}));L.visible=!1,L.frustumCulled=!1,L.receiveShadow=!0,w.add(L),j.stone(L.material);let ne=[];function ie(e,t,n){e.position.set(t,0,-n),e.userData={x:t,z:n},ne.push(e),r.add(e)}for(let e=0;e<8;e++){let t=d.lantern.clone(),n=bw(0xff9827,1.35);n.position.set(0,1.14,.176),t.add(n,xw(2,1.6)),t.scale.setScalar(.68+fw()*.38),t.traverse(e=>{e.isMesh&&!e.material.transparent&&(e.castShadow=!0)}),ie(t,(e%2?-1:1)*(2.39+fw()*.75),e*9+5)}ie(d.gate.clone(),0,38);let ae=new no,oe=new su(new Ef(.078),new fp({color:0xffc044,emissive:0xfd9c26,emissiveIntensity:.7,metalness:.78,roughness:.24}));oe.scale.y=1.8,ae.add(oe,bw(0xffc44e,1.05)),r.add(ae);let B=new to,se=p7(w),ce=m7(1180),le=new Float32Array(ce.count*2),ue=new q;ce.material.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`if(smoothstep(8.,13.,vViewPosition.z)>fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837)))))discard;
   #include <opaque_fragment>`)},ce.frustumCulled=!1,w.add(ce);let{mesh:de,season:fe}=o7();r.add(de);let pe=Array.from({length:de.count},()=>[fw()*20-10,fw()*8,fw()*24-5,fw(),fw()]),me=Array.from({length:36},()=>{let e=bw(0xffd26b,.12);return r.add(e),e}),he=new dc,ge=new Float32Array(9e3);he.setAttribute(`position`,new bs(ge,3));let _e=new Td(he,new pd({color:0xc2dedc,transparent:!0,opacity:.23,depthWrite:!1}));_e.frustumCulled=!1,r.add(_e);let ve=cw(r,bw),ye=0,be=Cw[0],xe=0,Se=1,Ce=0,we=0,Te=0,V=0,Ee=0,et=(e,t)=>e-t*Math.floor(e/t),tt=i5(w,bw),H=0,nt=null;function U(){nt&&=(w.remove(nt),nt.getObjectByName(`companySilk`).geometry.dispose(),null)}let rt=1,W=0,it=0;function at(){let e=innerWidth,t=innerHeight;Se=e/t,n.setPixelRatio(Math.min(devicePixelRatio,1.7,1750/Math.max(e,t))*rt),n.setSize(e,t,!1),i.aspect=Se,i.fov=Se<.85?62:51,i.updateProjectionMatrix()}at(),addEventListener(`resize`,at);function ot(e){if(W++,(it+=e)>=2.5){let e=W/it,t=mw(rt+(e<23?-.13:e>51?.05:0),.61,1);t!==rt&&(rt=t,at()),W=it=0}}return{draw:function(e,t,n){o.leave()&&at(),ot(t);let{x:u,d,speed:S}=e,F=e.opponent||e.patrol,I=E.follow(d,w),te=E.course(d);ee.position.set(4.5,7.26,-8.65).applyQuaternion(w.quaternion);let ie=(E.level(d+1)-E.level(d-1))*.5,fe=(e,t,n)=>E.point(e,t,n).applyMatrix4(w.matrix);D.geometry.userData.nearby(d),L.visible&&L.geometry.userData.nearby(d);let be=F?.engaged,nt=F?F.d-d:99,U=!e.camera&&e.target?.kind===`meet`&&Math.abs(e.x-e.target.x)<=1.16?1-ri.smoothstep(e.target.d-d,1.8,4.23):0;H+=(U-H)*(1-Math.exp(-t*4.6)),U===0&&H<.001&&(H=0),e.target?.kind!==`meet`&&(H=0),e.speaking&&(H=1);let W=ri.smoothstep(H,0,1);xe+=S*t*2*pw/x9,Ce+=(mw(S/4,0,1)-Ce)*(1-Math.exp(-t*13));let it=Ce;we+=(+!!be-we)*(1-Math.exp(-t*8.6)),Te+=(e.guard-Te)*(1-Math.exp(-t*19));let st=e.evadeDir||-1,ct=a4(e.rollTime??e.evade,st,e.rollFrom,Se<.87),lt=ct.tuck,ut=Se<.87,dt=ut?62:51,ft=Math.min(1,Math.max(0,we)),pt=F?.dead||0,mt=F?.recoil||0,ht=uw(e.cut*pw),gt=tt.vista(d)*(l.matches?.45:1),_t=(ut?.38:1)*(.18+.22*it+.6*gt);i.fov=dt+_t*6.2*(1-ft)+1.62*it-(ut?1:6)*ft+lt*2.7-1.6*ht-1.4*pt,i.fov-=W*(ut?17:15),i.updateProjectionMatrix();let vt=be?e.orbit:0,yt=be?e.footwork:0;V+=(Math.abs(yt)-V)*(1-Math.exp(-t*15)),Ee+=yt*t*9.5;let bt=V*uw(Ee),xt=Math.atan2((F?.x??0)-u,nt)+vt,St=be?1.045*uw(xt):0,Ct=be?1.045*dw(xt):0,wt=be?(u+F.x)*.5:u,Tt=be?-nt*.5:0,Et=ct.travel*(be?.86:.72),en=Math.max(0,wt+.62)*ri.smoothstep(H,0,.72);f.root.position.set(wt-St+Et*dw(xt)-en,0,Tt+Ct+Et*uw(xt)),f.root.position.y=-ie*f.root.position.z,f.root.rotation.y=ri.lerp(pw-e.steer*.47+.19,pw-xt,ft);let tn=be&&ft>.92&&!ct.tuck&&!pt,nn=M.move(f.root,t,tn);f.animate({t:n,dt:t,feet:tn?nn:null,impactSide:-1,windStrength:[1,1.44,.72,.69,1.52,1.19,1.57,.82][ye],gait:xe,pace:it,ready:ft,cut:e.cut,style:e.style||0,guarding:F?.deflect&&F.cut>=.52&&F.cut<.68?1:Te,deflect:e.deflect,finish:pt,hurt:e.hit,duck:lt,back:e.delta<0?-1:1,sideStep:bt}),s4(f,ct,ie),R(f,E.bridge,d,ie),p.root.visible=!!F&&nt<56;let rn=0;if(p.root.visible){p.root.position.set(be?wt+St:F.x,0,be?Tt-Ct:-nt),be?p.root.position.y=-ie*p.root.position.z:fe(F.x,F.d,p.root.position),p.root.rotation.y=be?-xt:Math.atan2(u-p.root.position.x,-p.root.position.z);let r=F.timer<.52*.4?re-F.timer/z:0;rn=F.yields?Math.min(1,F.cut+pt*2.7):F.cut||r;let i=F.patterns[(F.turn-+!!F.cut+F.patterns.length)%F.patterns.length]===`w`,a=e.pending?.outcome===`Blocked`?Math.min(1,e.cut*4):F.brace||0,o=N.move(p.root,t,tn);p.animate({t:n+.86,gait:0,pace:0,feet:tn?o:null,impactSide:e.style===2?-1:1,ready:.63+.37*ft,cut:rn,style:+!!i,wind:F.cut?0:F.wind,hurt:F.hit,dead:pt,kneel:F.yields,stagger:mt,brace:a,low:e.style===1,sideStep:-bt,deflect:F.deflect}),y.animate(t,n,F,l.matches),P.move(p.j.body,n,t,ye),m.update(pt,ie,p.root.rotation.y)}h(n,e.cut),g(n,pt?0:rn);let an=e.target?.kind===`meet`?e.target.d:e.witnessD;v.visible=an-d<56&&an-d>-6,v.visible&&(fe(.94,an,v.position),v.rotation.y=te-E.course(an)-.4+.03*uw(n),_.greet(n,W),x.intensity=.89+.1*uw(n*9)),b.material.opacity=.88*(1-ri.smoothstep(an-d,23,47)),ae.visible=!e.clean&&!e.camera&&!!e.target&&!be&&H<.29&&Math.abs(d-e.target.d)<35,ae.visible&&(fe(e.target.kind===`meet`?.94:e.target.x,e.target.d,ae.position),ae.position.y+=(e.target.kind===`meet`?2.16:1.55)+.1*uw(n*3),oe.rotation.y=n*1.9);let on=e.hit*.048+(F?.hit||0)*.023,sn=.053*uw(xe)*it+.031*uw(n*.73),cn=(u+(F?.x??0))*.5+Et*.51*dw(xt),ln=l.matches?0:Math.max(uw(pw*pt)**2,.66*uw(pw*mt)**2),un=(ut?4.95:3.72)-ln*(ut?.36:.67),dn=l.matches?0:ri.smoothstep(pt,.018,.83),fn=(ut?.16:.654)+.064*uw(n*.72)+dn*(ut?.11:.43)+ln*.13-vt*(ut?.91:.71)+Et*(ut?.42:.155),pn=(e,t)=>e+(t-e)*ft,mn=pn(mw(u*.61+sn+(ut?.18:1.04),-1.42,1.59),cn+un*uw(fn)),hn=ye===4||ye===1?.19:0,gn=pn(2.19+hn+.13*_t+it*.024*uw(xe*2),1.31+.092*dw(n*.81)-.09*ht-.31*pt-.18*ln),_n=pn((ut?4.27:3.74)+hn+_t*.81,-.95+un*dw(fn));i.position.set(mn+Et*.43+on*uw(n*83),gn+on*dw(n*84),_n+lt*.31);let vn=vw(pn(u*.42+(ut?.12:.61),cn),pn(.63+_t*.32,.943-.22*pt),pn(-3.3,-.93));if(vn.y-=.245*lt,vn.x+=Et*.41*(1-ft),vn.z-=.27*dn,fe(mn,d-_n,ue),i.position.x+=(ue.x-mn)*(1-ft),i.position.y+=pn(ue.y,-_n*ie),vn.y+=pn(I.y*.39,ie),vn.x+=pn(I.x*.32,0),E.bridge&&!l.matches&&!be){let e=mw((d-E.bridge)/11,-1,1),t=dw(pw*.5*e)**2;i.position.lerp(vw(ut?2.45:5.56,3.78,3.53),t),vn.lerp(vw(-.58,.48,ut?-1.27:-1.64),t)}if(U>0||H>0){let e=v.position.z,t=v.scale.y,r=vw(v.position.x-.6+.049*uw(.95*n),v.position.y+1.452*t,e+1.53);i.position.lerp(r,W),i.position.x+=.37*uw(pw*W),vn.lerp(vw(v.position.x-.02,v.position.y+1.248*t,e),W)}let yn=F?.yields?ri.smoothstep(pt,.46,.99):0,bn=Se<=1,xn=bn?1.47:1.074;if(yn){let e=p.j.head.localToWorld(vw(0,.106,.106)),t=p.root.rotation.y+.338,n=bn?0:Se*.23;i.position.lerp(vw(e.x+xn*uw(t),e.y-.042,e.z+xn*dw(t)),yn),vn.lerp(vw(e.x+n*dw(t),e.y-(bn?.402:.058),e.z-n*uw(t)),yn)}let Sn=a.frame(i,vn,f.root.position,e.camera,t,ft,W,l.matches,ut);yn&&(Sn.focus=xn-.098,Sn.blend=yn),f.root.visible=W<.98&&yn<.96,i.lookAt(vn),i.rotateZ(.009*e.hit*uw(n*51)+ft*.012*uw(n*.67));for(let[e,t]of ne.entries()){let r=et(t.userData.z-d+5,72)-5;fe(t.userData.x,d+r,t.position),t.rotation.y=te-E.course(d+r),t.visible=r<56&&(e<8?ye===4||ye===5:[0,2,4,7].includes(ye)),E.bridge&&Math.abs(d+r-E.bridge)<10&&(t.visible=!1),t.visible&&e<8&&i.position.distanceToSquared(t.position)<1.2&&(t.visible=!1),e<8&&(t.children.at(-2).material.opacity=(.75+.17*uw(n*7+e))*(1-ri.smoothstep(r,23,42)))}for(let e of[ce]){if(!e.visible)continue;let t=e.instanceMatrix.array;for(let r=0;r<e.count;r++){let i=d-et(le[2*r+1]+d+22,28)+22;E.point(le[2*r],i,ue).toArray(t,r*16+12),t[r*16+13]-=E.bridge&&Math.abs(i-E.bridge)<8?3:.012,e===ce&&(t[r*16+4]=t[r*16+5]*(.17*uw(n*2.1+t[r*16+14]*.69+r*.01)+.08))}e.instanceMatrix.needsUpdate=!0}pe.forEach(([e,t,r,a,o],s)=>{let c=ye===5?-1:1,l=s<170?.016:et(t-n*(.44+a*.7)*c,8);if(B.position.set(e+(s<170?0:1.6*uw(a*30+n*.76)),l,et(d-r+17,23)-17),s<170){let t=d-B.position.z;fe(e,t,B.position),B.position.y+=.016,E.bridge&&Math.abs(t-E.bridge)<9&&Math.abs(e)>2.31&&(B.position.y=-4),B.rotation.set(ie,0,0,`YXZ`),B.rotateY(o*7)}else B.rotation.set(s<170?0:n*1.42+a*7,o*7+n*(s<170?0:1),s<170?0:uw(n+a*32));let u=ri.smoothstep(B.position.distanceTo(i.position),.68,1.87),f=(ye===4||ye===5?.014:ye===0?.049:.031)*(.28+o)*u;B.scale.set(f,f*.58,f),B.updateMatrix(),de.setMatrixAt(s,B.matrix)}),de.instanceMatrix.needsUpdate=!0;for(let[e,t]of me.entries())t.position.set(uw(e*12.3)*5+uw(n*.72+e),et(e*.823+n*.14,4),et(e*1.71+d,16)-13),t.material.opacity=.4+.37*uw(n*2+e);if(_e.visible){for(let e=0;e<ge.length;e+=6){let t=et(e*1.6789-n*8,9),r=et(e*.573+d,18)-14;ge[e]=uw(e*177)*9+t*.18,ge[e+1]=t,ge[e+2]=r,ge[e+3]=ge[e]+.043,ge[e+4]=t+.24,ge[e+5]=r}he.attributes.position.needsUpdate=!0}ve.draw(n,f.j,p.j),j.update(d,n),tt.move(d,n,i),se.move(d,n),s.align(i,d,n,ft,W,te);let Cn=c.available()&&W>.68;A.move(d,n,f),T.move(E,f,d,n,(be?V>.2&&ft>.92:S>.7)&&lt<.03&&W<.61),T.strike(E,d,n,f,p,e.cut,rn,ct,pt),A.sea.visible=!1;let wn=k.move(E,d,n);return k.group.visible=!1,O.reflect(i,ye,Cn||W>.96?0:rt,wn),k.group.visible=wn!==null,A.sea.visible=ye===1,Cn?(f.root.visible=!1,v.visible=!1,c.draw(r,i,t,n,e.speaking,l.matches)):(c.reset(),C(r,i,rt,ft,ut,ee,ye,w,n,Sn)),Cn},explore:async function(){let e=await nS({renderer:n,i:ye,parts:d,player:f,glow:bw,shadow:xw,step:t,lighting:j,texture:_w}),i=()=>{f.silk.reset(),f.coat.reset(),f.root.rotation.set(0,Math.PI,0,`YXZ`)};return i(),{...e,draw(...t){ot(t[0]);let{scene:n,camera:r,sun:i}=e.draw(...t,rt);C(n,r,rt,0,r.aspect<.87,i,ye,n,t[1],{focus:4.7,blend:1})},dispose(){r.add(f.root),i(),e.dispose()}}},leaveDuel:function(){if(!p.root.visible)return;U(),nt=p.root.clone();let e=nt.getObjectByName(`companySilk`);e.geometry=e.geometry.clone(),P.reset(),r.add(nt),w.attach(nt)},setRegion:async function(e,t,n,i){U(),P.dress(e),M.reset(),N.reset(),H=0,_.dress(i);let o=c.dress(i,e,Cw[e][0],Cw[e][1]);m.reset(),ve.reset(),f.silk.reset(),f.coat.reset(),a.reset();let l=j.change(e,n),u=s.select(e+`-`+n,l);A.enter(e,l),y.dress(e,t),E=dC(e,t),k.enter(E),T.enter(e),se.plant(e,t,E),D.geometry.dispose(),D.geometry=fC(E),L.geometry.dispose(),L.visible=E.garden,E.garden?(L.geometry=y5(E,t,c3(e,t).at(-1).d),L.material.map??=_w(`c5`),L.material.normalMap??=_w(`n5`,!1),L.material.normalScale.set(.39,.39)):L.geometry=new dc;let d=tt.plant(e,t,E);ye=e,be=Cw[e],we=0,Ce=0,Te=0,V=0,Ee=0;for(let t=0;t<8;t++)p.j[`crest`+t].visible=t===e;let h={indigo:[2433832,2372934,2109468,4199971,0x99a9b5,3677206,5257245,1643567],braid:[8467739,7186090,7558184,0xb97831,2175309,0x9b2b15,9000736,7617653],scarf:[2692898,2244693,4348202,1447715,0xc0cddb,9512212,7947300,0xcdab60]};p.root.traverse(t=>{let n=h[t.material?.name];n&&t.material.color.set(n[e])});for(let[t,n]of[[p.root,`urushi`]])t.traverse(t=>{t.material?.name===n&&t.material.color.set([7878182,1659498,4741430,7350092,7373973,9255965,9593379,4337758][e])});F.color.set(be[0]),F.intensity=[2,2.6,1.4,1.9,3,3,2.6,2][e],ee.color.set(be[0]),I.color.set(be[0]),ee.intensity=[3,5].includes(e)?2.4:4.5,r.fog=new fo(new Y(be[1]).multiplyScalar(.64),11,61);let g=D.material;g.map?.dispose(),g.normalMap?.dispose(),g.map=_w(`c`+be[4]),g.normalMap=_w(`n`+be[4],!1);for(let e of[g.map,g.normalMap])e.repeat.set(.221,.221);g.color.set([7575965,0xffedd2,0xb4c9a4,8542795,0xf5ffff,0xa28177,0xddd0ac,0xeedcd9][e]),g.emissive.set(e===4?0x9badbb:0),g.needsUpdate=!0,ce.material.color.set(be[3]),fe(e,be[2]);for(let t of[ce]){for(let n=0;n<t.count;n++){let r=fw(),i=(.095+fw()*(e===6?1.46:.69))*Math.min(1,.27+3*r);B.position.set((n%2?-1:1)*(1.37+r*2.17),-.009,-fw()*28),le[2*n]=B.position.x,le[2*n+1]=B.position.z,B.rotation.set(fw()*.17,fw()*6,(fw()-.5)*.29),B.scale.set(i,i,i),B.updateMatrix(),t.setMatrixAt(n,B.matrix),t.setColorAt(n,new Y().setScalar(.35+fw()*.96))}t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0}ce.visible=![1,3,4,7].includes(e),_e.visible=e===0||e===3,wx(`mossc`),wx(`linenc`),await Promise.all([d,o,u]),await cb()},canSpeak:c.available,cinema:o.render,burst(e){ve.trigger(e)},dye(e,t=0,n=!0){f.silk.mesh.material.color.set(e),f.j.body.traverse(t=>{t.material?.name===`scarf`&&t.material.color.set(e)}),f.coat.wear(t,n)}}}(ww(`#world`),(e,t=`step`)=>N(t,e)).then(e=>sT=e).catch(e=>{console.error(e),cT=!0}),Q,uT,dT,fT,pT,mT,hT,gT=`title`,_T=0,vT=0,yT=0,bT,xT=0,ST={},CT=[0,0],wT=[],TT=()=>{aT=!0;try{localStorage.setItem(nT,JSON.stringify(Z))}catch{oT=!1}},$=(e,t,n=``)=>{let r=wT.push(t)-1;return`<button class="`+n+`" data-b="`+r+`">`+e+`</button>`};function ET(){ST={},CT=[0,0],ww(`#stick i`).style.transform=`none`,Q&&(Q.guard=0)}var eE=ww(`#world`),tE=matchMedia(`(prefers-reduced-motion: reduce)`),nE=``;function rE(){eE.parentElement!==document.body&&eT.after(eE),eE.classList.remove(`screen`,`revealed`),nE=``}function iE(e,t,n=!1){if(rE(),gT=e,ET(),ww(`#effect`).style.opacity=0,wT=[],Ew.hidden=!0,Tw.hidden=!1,Tw.className=e,Tw.style.removeProperty(`--view`),Tw.innerHTML=t(),Tw.scrollTop=0,Tw.querySelector(`section`)?.scrollTo(0,0),n)Tw.classList.add(`conversation`);else if(e===`story`||e===`title`){let e=Tw.querySelector(`.portrait`)||Tw;nE=e.dataset.face||`8-0`,eE.classList.add(`screen`),e.prepend(eE)}document.body.className=e===`title`?`cover`:Q?`playing`:`cover`}Tw.addEventListener(`click`,e=>{let t=e.target.closest(`[data-b]`);if(!t)return;let n=wT[+t.dataset.b];n&&(j(!Z.silent),n())});function aE(){rE(),Q.speaking=!1,gT=`walk`,Tw.hidden=!0,Ew.hidden=!1,ET(),document.body.className=`playing`}function oE(e,t=2){ww(`#notice`).textContent=e,yT=_T+t}function sE(){A(-1),Q=null,ww(`#effect`).style.opacity=0,iE(`title`,()=>`<div class="coverArt"><div class="crest"></div><h1>Samurai<span>Legends</span></h1>
 <small class="sub">The Book of the Drowned</small>
 <nav>${$(aT?`Continue`:`Begin journey`,()=>aT?nD(Z.road):dE(),`primary`)}
 ${$(`Eight roads`,()=>CE())}${$(`How to play`,pE)}
 ${aT?$(`New journey`,lE):``}</nav></div>
 <footer>Oana Rinaldi</footer><aside>${$(Z.silent?`Sound off`:`Sound on`,()=>{cE(),sE()})}</aside>`)}function cE(){Z.silent=!Z.silent,j(!Z.silent),Q&&!Z.silent&&A(uT),aT&&TT()}function lE(){uE(`New journey`,`Start over?`,`This replaces your saved story, choices and keepsakes on this device. Store purchases stay with your account.`,()=>$(`Keep save`,sE)+$(`Start over`,()=>{Z={...i3(),silent:Z.silent},TT(),dE()},`primary`))}function uE(e,t,n,r,i=!1){iE(`sheet`,()=>`<section><small>${e}</small><h2>${t}</h2><p>${n}</p><nav>${r()}</nav></section>`,i)}function dE(){fE(`8-2`,`The first frost`,`Ren`,`A letter found me at the northern wall. My father was dead. After ten years in the service of Lord Sadanobu I was to come home and carry his ashes to the sea.`,`I knew the voice of the priest before I saw him. Then I heard him read the name on the coffin. It was mine.`,()=>nD(0),`Take the road`)}function fE(e,t,n,r,i,a,o=`Continue`){iE(`story`,()=>`<div class="portrait" data-face="${e}" style="background-image:url('${rT(e)}')"></div><section><small>${t}</small><h2>${n}</h2><p>${r}</p>${i?`<p class="thought">`+i+`</p>`:``}<nav>${$(o,a,`primary`)}</nav></section>`)}function pE(){uE(`Field guide`,`How to play`,`Win a white cord by parrying straight strikes and rolling through sweeps at the first patrol in a passage. Do not cut. A wound resets your knots. Collect four accounts on a road to make a choice in the journal. Select Explore or press V to leave the road and investigate a district. Drag to look around. Follow the gold light. Move with WASD, arrows or the left thumb pad. Press E or tap Inspect within reach. Stray to the sides to restore torn prints, or find them later in the journal. After each passage, choose Hide supplies to help the families. Both side missions are in the journal.<br><br>Move sideways to circle your rival and choose which way to cut or roll. Cut with Space. Hold Q to guard, or tap as the timing line turns white to parry. Roll with Shift through a red sweep. Strike when the guard opens. The gold bar is stamina. Let go to recover.<br><br>M opens Roads. J opens the journal. Escape pauses. Press H to hide or restore the interface while playing. Tap an empty area to bring it back. C opens the camera. Drag to frame a shot, tap to hide the controls and tap again to bring them back. Progress saves at encounters on this device.`,()=>$(`Return`,Q?xE:sE,`primary`))}function mE(){sT.dye(n3[Z.dye].dye,Z.dye,Z.coat)}var hE=null;function gE(){iE(`camera`,()=>`<div class="frame"><small>Drag to frame · Tap to hide</small>
 <nav><button data-smaller aria-label="Zoom out">−</button><output></output><button data-bigger aria-label="Zoom in">+</button>
 <button data-pan></button><button data-hide>Hide</button><button data-exit>Resume</button></nav></div>`),hE=f4(Tw,!tE.matches,()=>{hE.dispose(),hE=null,aE()})}Ew.addEventListener(`click`,e=>{Q?.clean&&e.target===Ew&&_E()});function _E(){Q.clean=!Q.clean,Ew.classList.toggle(`clean`,Q.clean)}var vE=null,yE=null;async function bE(){if(vE||!Q||Q.opponent?.engaged)return;Q.speaking=!1,iE(`loading`,()=>`<small>`+i[uT].name+`</small>`);let e;try{e=await sT.explore()}catch(e){console.error(e),uE(fT.name,`Unable to visit`,`Check your connection and try again.`,()=>$(`Resume`,aE,`primary`));return}vE=ee({save:Z,i:uT,place:e,button:$,sheet:uE,commit:TT,resume:aE,returnToRoad:()=>{yE=vE=null,Ew.classList.remove(`visiting`),ww(`#advice`).className=``,Ew.classList.toggle(`clean`,Q.clean),ww(`#place`).textContent=tT[uT]+`  /  `+fT.name,ww(`#goal`).textContent=pT[0],aE()}}),Q.clean=!1,Ew.classList.remove(`clean`,`meeting`,`dueling`),Ew.classList.add(`visiting`),ww(`#notice`).hidden=!0,aE(),vE.tick(0,_T,ST,CT)}ww(`#explore`).onclick=bE,ww(`#homeward`).onclick=()=>vE?.leave(),ww(`#notes`).onclick=()=>vE?.notes(),Ew.addEventListener(`pointerdown`,e=>{!vE||e.target.closest(`button,#stick`)||yE||(yE={id:e.pointerId,x:e.clientX,y:e.clientY},Ew.setPointerCapture(e.pointerId))}),Ew.addEventListener(`pointermove`,e=>{if(!vE||yE?.id!==e.pointerId)return;let t=vE.p;t.yaw-=(e.clientX-yE.x)*.006,t.pitch=Math.max(.035,Math.min(.83,t.pitch+(e.clientY-yE.y)*.004)),yE.x=e.clientX,yE.y=e.clientY}),Ew.addEventListener(`lostpointercapture`,e=>{yE?.id===e.pointerId&&(yE=null)});function xE(){vE?(vE.store(),vE.notes()):uE(fT.name,pT[0],oT?`Progress saves after each encounter.`:`Storage is unavailable. Progress will be lost on exit.`,()=>$(`Resume`,aE,`primary`)+$(`Camera`,gE)+$(Q.clean?`Show interface`:`Hide interface`,()=>{_E(),aE()})+$(`How to play`,pE)+$(Z.calm?`Difficulty · Story`:`Difficulty · Duel`,()=>{Z.calm=!Z.calm,TT(),nD(uT,dT)})+$(Z.silent?`Sound off`:`Sound on`,()=>{cE(),TT(),xE()})+$(Z.coat?`Remove riding coat`:`Wear riding coat`,()=>{Z.coat=!Z.coat,mE(),TT(),aE()})+$(`Title`,sE))}function SE(){Q?aE():sE()}function CE(e=``,t=Z.road){let n=e=>v6(e,Z.earned),r=C4.map((e,t)=>`<path class="${Z.legs[t]===4?`traced`:``}" d="${w4(t)}"/>`).join(``);iE(`map`,()=>`<section>
 <header><div><small>Shun’s survey</small><h2>Eight roads</h2></div>${$(`Back`,SE)}</header>
 <div class="survey"></div>
 <div class="cards">
 <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${r}</svg>
 ${n3.map((e,t)=>{let[r,i]=S4[t];return`<div class="station" style="left:${r}%;top:${i}%">${$(`<b>${tT[t]}</b><span>${e.name}</span>${n(t)?``:`<i aria-label="Locked"></i>`}`,()=>wE(t),n(t)?t===Z.road?`here`:``:`locked`)}</div>`}).join(``)}</div>
 <nav>${a3(Z)?$(`The hearing`,uD,`primary`):``}${f6?$(`Restore purchases`,async()=>{try{await b6(!0),CE(`Purchases checked.`)}catch{CE(`Store unavailable. Try again later.`)}}):``}
 <p>${e||`Finish each road to open the next one for free.`}</p></nav></section>`),Tw.classList.add(`atlas`);let a=Tw.querySelectorAll(`.station button`);function o(e){let t=n3[e],r=t=>t.filter(t=>Math.floor(t/4)===e).length;a.forEach((t,n)=>t.classList.toggle(`viewing`,e===n)),ww(`.survey`).innerHTML=`<div class="print" style="background-image:url(${rT(e+`-`+t.views[0])})"></div>
  <div class="margin"><small>${tT[e]}　·　${t.season}</small><h3>${t.name}</h3>
  <p>${T4[e]}</p>
  <dl>${n(e)?[[`Passages`,Z.legs[e]],[`Keepsakes`,r(Z.keeps)],[`Guard stories`,r(Z.cords)],[i[e].name,Z.inquiries?.[e]?.chapter||0]].map(([e,t])=>`<div><dt>${e}</dt><dd>${t} / 4</dd></div>`).join(``):`<dt>Complete ${n3[e-1].name} to enter.</dt>`}</dl></div>`}a.forEach((e,t)=>{e.onfocus=()=>o(t),e.onpointerenter=e=>{e.pointerType===`mouse`&&o(t)}}),o(t)}function wE(e){let t=n3[e],n=v6(e,Z.earned);uE(`Road `+tT[e],t.name,n?t.season+` · `+Z.legs[e]+` of 4 complete`:`Complete `+n3[e-1].name+` for free access.`+(f6?` Optional passes open roads early. The final hearing still requires all eight stories.`:``),()=>{let r=$(`Back`,()=>CE(``,e));if(n)t.legs.forEach(([t],n)=>{Z.legs[e]>=n&&(r+=$((Z.keeps.includes(4*e+n)?`✧ `:``)+t,()=>nD(e,n),n===Z.legs[e]?`primary`:``))});else if(f6)for(let t of[e,8]){let e=_6.products.get(m6(t));e&&(r+=$((t===8?`All roads`:`This road`)+` · `+e.priceString,async()=>{try{await x6(t,Z.earned),CE()}catch{CE(`Purchase not completed.`)}}))}return r}),Tw.classList.add(`roadDetail`),Tw.style.setProperty(`--view`,`url(`+new URL(rT(e+`-`+t.views[0]),document.baseURI).href+`)`),n&&Tw.querySelectorAll(`nav button`).forEach((t,n)=>{if(n===0)return;let r=4*e+n-1,i=[Z.keeps.includes(r)?`Keepsake`:``,Z.cords.includes(r)?`Guard story`:``].filter(Boolean);t.dataset.record=i.join(` · `)||(Z.seals.includes(r)?`Complete`:``)})}function TE(n){let i=e[n],a=r(Z,n),o=i.choices[Z.stitches[n]],s=i.voices.map(([e,t],r)=>Z.cords.includes(4*n+r)?`<details><summary>`+e+`</summary><p>`+t+`</p></details>`:``).join(``);return`<details class="cord"><summary>The White Cord · `+a+`/4</summary><p>`+i.title+`</p>`+s+(o?`<p>`+o.join(`<br>`)+`</p>`:a===4?$(`Decide · `+i.title,()=>EE(n,tD)):`<p>At the first patrol in each passage, leave Cut alone. Parry straight strikes and roll through sweeps. Earn `+t(n)+` knots to hear the guard. A wound undoes your knots.</p>`+i.voices.map((e,t)=>Z.cords.includes(n*4+t)?``:`<p>◇ `+n3[n].legs[t][0]+`</p>`).join(``))+`</details>`}function EE(t,n){let r=e[t];uE(`The White Cord  ·  `+tT[t],r.title,r.dilemma,()=>r.choices.map(([e,r],i)=>$(e,()=>{Z.stitches[t]=i,TT(),fE(n3[t].face,`The White Cord`,e,r,`Recorded in Ren’s journal.`,n)})).join(``)+$(`Decide later`,n))}function eD(){let t=4*uT+dT,[n,i]=e[uT].voices[dT];Z.cords.includes(t)||Z.cords.push(t);let a=r(Z,uT);Q.guard=0,Q.steer=0,Q.footwork=0,Q.speed=0;let o=Q.opponent;rD(),Q.surrender={...Q,opponent:o,target:null},Q.hp=Math.min(s3(Z),Q.hp+18);let s=a===4&&Z.stitches[uT]==null;uE(`The White Cord  ·  `+a+` / 4`,n,`“`+i+`”`,()=>$(s?`Decide · `+e[uT].title:`Continue`,()=>{sT.leaveDuel?.(),Q.surrender=null,s?EE(uT,aE):aE()},`primary`),!0),Tw.classList.add(`surrender`)}function tD(){iE(`map`,()=>`<section><header><div><small>${Z.seals.length} / 32 passages · ${Z.keeps.length} / 32 keepsakes · ${Z.rescues.length} / 96 caches · ${Z.heard.length} / 32 replies</small><h2>Ren’s journal</h2></div>${$(`Back`,aE)}</header>
 <div class="entries">${n3.map((e,t)=>`<article><small>Road ${tT[t]}</small><h3>${e.name}</h3>
 ${v6(t,Z.earned)?TE(t):``}
 ${Z.inquiries?.[t]?`<details><summary>`+i[t].name+` · `+Z.inquiries[t].chapter+`/4</summary><p>`+(i[t].ends[Z.inquiries[t].decision]||i[t].cases[Z.inquiries[t].chapter][0])+`</p></details>`:``}
 ${function(e,t){return f[e].flatMap(([e,n],r)=>t?.testimony&1<<r?[{question:e,reply:n,n:r}]:[])}(t,Z.inquiries?.[t]).map(({question:e,reply:n,n:r})=>`<details><summary>${i[t].people[r%2][0]} · ${e}</summary><p>${n}</p></details>`).join(``)}
 ${e.legs.map((e,n)=>Z.seals.includes(t*4+n)?`<details><summary>`+e[4]+`</summary><p>`+e[5]+` `+e[6]+`</p></details>`:``).join(``)}
 ${e.legs.map((e,n)=>{let r=t*4+n;if(!Z.heard.includes(r))return``;let[i,a]=t3[r];return`<details class="record"><summary>`+e[1].split(`,`)[0]+` · `+e[0]+`</summary><img loading="lazy" src="`+rT(e[2])+`" alt=""><p><em>`+i+`</em></p><p>“`+a+`”</p></details>`}).join(``)}
 ${Z.choices[t]==null?``:`<p>`+e.reply[Z.choices[t]]+`</p>`}
 <div class="prints">${[0,1,2,3].map(e=>Z.keeps.includes(t*4+e)||Z.seals.includes(t*4+e)?$((Z.keeps.includes(t*4+e)?`✧ `:`Restore · `)+E4[t*4+e][0],()=>iD(t*4+e,tD)):``).join(``)}</div>
 <p>${[0,1,2,3].filter(e=>Z.keeps.includes(t*4+e)).length} of 4 keepsakes</p>
 <div class="prints">${[0,1,2,3].map(e=>{let n=4*t+e;return Z.seals.includes(n)?$(`Hide supplies · `+(e+1)+`　`+Z.rescues.filter(e=>Math.floor(e/3)===n).length+`/3`,()=>sD(n,tD)):``}).join(``)}</div>
 ${Z.legs[t]===4?$(`Wear road colour`,()=>{Z.dye=t,mE(),TT(),aE()}):``}</article>`).join(``)}</div></section>`)}async function nD(e,t){if(!v6(e,Z.earned)){wE(e);return}let n=++xT;if(iE(`loading`,()=>`<small>Following the road…</small>`),await lT,n!==xT)return;if(cT){uE(`Unable to load`,`The road is closed`,`Check that WebGL 2 is enabled and reload the game.`,()=>$(`Reload`,()=>location.reload()));return}uT=e,fT=n3[e];let r=Z.checkpoint[e];dT=t??r?.l??Math.min(3,Z.legs[e]),pT=fT.legs[dT],mT=c3(uT,dT),hT=r?.l===dT?r.idx:0,Z.road=e;let i=hT?mT[hT-1].d+1:0;Ew.classList.remove(`clean`),Q={x:0,d:i,bridge:L(e,dT),delta:0,clean:!1,hp:s3(Z),stamina:100,held:0,guard:0,cut:0,cool:0,evade:0,hit:0,speed:0,steer:0,opponent:null,target:null};let a=mT[2].d-12;bT=Z.keeps.includes(uT*4+dT)?null:{kind:`keep`,label:E4[uT*4+dT][0],d:a,x:mT[2].x>0?-1.65:1.65},eT.style.backgroundImage=`url("`+rT(e+`-`+fT.views[dT])+`")`,A(e),Q.witnessD=mT[0].d;try{await sT.setRegion(e,dT,fT.views[dT],pT[2])}catch(e){if(n!==xT)return;console.error(e),uE(fT.name,`The road is closed`,`Some scenery could not load. Check the connection and reload.`,()=>$(`Reload`,()=>location.reload(),`primary`));return}n===xT&&(mE(),ww(`#place`).textContent=tT[e]+`  /  `+fT.name,ww(`#goal`).textContent=pT[0],ww(`#boss`).hidden=!0,rD(!1),sT.draw(Q,0,_T),aE(),oE(fT.season+`  ·  `+pT[0],2.7))}function rD(e=!0){e&&hT++;let n=mT[hT];Z.checkpoint[uT]={l:dT,idx:hT},TT(),Q.target=n,Q.opponent=null;let r=mT.findIndex((e,t)=>t>hT&&e.kind===`duel`);Q.patrol=n.kind!==`duel`&&r!==-1?{...u3(uT,dT,r,Z.calm),d:mT[r].d}:null,n.kind===`duel`&&(Q.opponent={...u3(uT,dT,hT,Z.calm),d:n.d,cord:hT===1?t(uT):0,knots:0},Q.target=null)}function iD(e,t){let n=e>>2,r=n3[n],i=rT(n+`-`+r.views[e%4]),{cols:a,rows:o,tiles:s}=e3(e),[c,l]=E4[e];if(Z.keeps.includes(e)){fE(n+`-`+r.views[e%4],r.name,c,l,``,t);return}let u=-1;function d(i,a){[s[i],s[a]]=[s[a],s[i]],u=-1,Z.prints[e]=s,TT(),M(1),s.every((e,t)=>e===t)?(Z.keeps.push(e),delete Z.prints[e],TT(),fE(n+`-`+r.views[e%4],`Keepsake `+Z.keeps.length+` of 32`,c,l,Z.keeps.length%4?``:`Maximum health increased.`,t,`Keep walking`)):p()}Z.prints[e]&&s.splice(0,s.length,...Z.prints[e]);let f=e=>{if(e!==s[e]){if(e===u)u=-1;else if(u<0)u=e;else return d(u,e);p()}},p=()=>{iE(`puzzle`,()=>`<section><div class="info"><small>Memory ${iT(e+1)} / 32</small><h2>${c}</h2><p>Select two scraps to swap them. Gold edges lock in place.</p>
   <img alt="Finished print" src="${i}"><nav>${$(`Hint`,()=>{let e=s.findIndex((e,t)=>e!==t);d(e,s.indexOf(e))})}${$(`Save & leave`,t)}</nav></div>
   <div class="tiles" style="grid-template-columns:repeat(${a},1fr)">${s.map((e,t)=>$(`<i aria-label="Scrap `+(t+1)+`" style="background-image:url(`+i+`);background-size:`+a*100+`% `+o*100+`%;background-position:`+e%a/(a-1)*100+`% `+Math.floor(e/a)/(o-1)*100+`%"></i>`,()=>f(t),e===t?`fixed`:t===u?`selected`:``)).join(``)}</div></section>`)};p()}var aD;function oD(e,t){let n=x4(e),r=Math.floor(e/12),i=Math.floor(e/3),a=e%3,o=n3[r],s=g4[r],c=new URL(rT(r+`-`+o.views[i%4]),document.baseURI).href,l=Z.loads[e]||[],u=n.start;for(let e of l)u=v4(n,u,e);function d(i){if(gT!==`convoy`)return;let c=v4(n,u,i);if(!c){N(`swish`);return}let d=u.boxes.includes(c.at);if(u=c,l.push(i),_4(n,u)){M(0),Z.rescues.includes(e)||Z.rescues.push(e),delete Z.loads[e],TT();let n=Z.rescues.filter(e=>Math.floor(e/12)===r).length;uE(o.name+` · `+n+` of 12 caches`,h4[r]+` hidden`,n===12?s[1]:o.witness+` receives the load. `+Z.rescues.length+` of 96 caches secured.`,()=>(a<2?$(`Next load`,()=>oD(e+1,t),`primary`):``)+$(`Return`,t))}else d&&n.goals.includes(c.at+i)?M(1):N(`step`),f()}aD=d;function f(){Z.loads[e]=l,TT(),iE(`convoy`,()=>`<section style="--art:url('${c}')"><div class="order"><small>${o.name} · Load ${a+1} / 3</small>
   <h2>${h4[r]}</h2><p>${s[0]}</p><p class="task">Move the gold token with arrows or tap a neighboring square. Push every crate onto a flower. Crates cannot be pulled.</p>
   <small>${l.length} moves · ${u.boxes.filter(e=>n.goals.includes(e)).length} of ${n.goals.length} hidden</small>
   <nav>${$(`Undo`,()=>{l.length&&(l.pop(),u=l.reduce((e,t)=>v4(n,e,t),n.start),f())})}
   ${$(`Reset`,()=>{l.length=0,u=n.start,f()})}${$(`Save & leave`,t)}</nav></div>
   <div class="yard">${Array.from({length:64},(e,t)=>{if(n.walls.includes(t))return`<i class="stone"></i>`;let r=u.boxes.includes(t),i=n.goals.includes(t),a=u.at===t;return $(a?`◆`:r?`<i></i>`:i?`✿`:``,()=>d(t-u.at),[a?`actor`:``,r?`crate`:``,i?`goal`:``,m4.includes(t-u.at)?`adjacent`:``].join(` `))}).join(``)}</div></section>`)}f()}function sD(e,t){let n=e>>2;uE(`The hidden stores`,n3[n].legs[e%4][0],g4[n][0],()=>[0,1,2].map(n=>$((Z.rescues.includes(e*3+n)?`✧ `:``)+[`First load`,`Second load`,`Last load`][n],()=>oD(e*3+n,()=>sD(e,t)))).join(``)+$(`Return`,t))}function cD(){if(gT!==`walk`||Q.opponent?.engaged)return;let e=Q.target;if(!e||Math.abs(Q.d-e.d)>3.6||Math.abs(Q.x-e.x)>1.16){oE(`Move closer to the gold light`);return}if(e.kind===`keep`){iD(uT*4+dT,()=>{Z.keeps.includes(uT*4+dT)&&(bT=null),aE()});return}let t=()=>{rD(),aE()};if(e.kind===`meet`){let e=uT*4+dT,[n,r]=t3[e],a=()=>{Z.heard.includes(e)||(Z.heard.push(e),TT()),o(!0)};function o(e){let o=sT.canSpeak?.();Q.speaking=o?e?2:1:!1,Q.speed=0,Q.delta=0;let s=o?``:`<div class="portrait" data-face="`+pT[2]+`" style="background-image:url(`+rT(pT[2])+`)"></div>`;iE(`story`,()=>s+`<section class="hearing"><small>${e?`Recorded in the journal`:pT[0]}</small><h2>${pT[1]}</h2>
   <p aria-live="polite">“${e?r:pT[3]}”</p>
   ${e?``:$(`<span aria-hidden="true">◇</span> `+n,a,`question`)}
   <nav>${$(`Continue`,t,`primary`)}${$(`Explore `+i[uT].name,()=>{rD(),bE()})}</nav></section>`,o)}o(!1)}if(e.kind===`find`&&fE(uT+`-`+fT.views[dT],`Evidence`,pT[4],pT[5],`Ren  /  `+pT[6],t,`Record clue`),e.kind===`bell`&&lD(),e.kind===`oath`&&uE(fT.name,`Your word`,pT[3],()=>fT.oath.map((e,n)=>$(e,()=>{Z.choices[uT]=n,TT(),fE(fT.face,pT[0],fT.witness,fT.reply[n],``,t)})).join(``)),e.kind===`finish`){l3(Z,uT,dT),TT();let e=dT<3?()=>nD(uT,dT+1):uT<7&&v6(uT+1,Z.earned)?()=>nD(uT+1):()=>CE(),t=()=>uE(fT.name,pT[0],pT[6]+(dT===3?`<br><br>Coat pattern and scarf colour unlocked. Equip it in the journal.`:``),()=>$(a3(Z)?`The hearing`:dT<3?`Next passage`:`Leave the road`,a3(Z)?uD:e,`primary`)+$(`Hide supplies`,()=>sD(uT*4+dT,t))+$(`Roads`,()=>CE()));t()}}function lD(){let[e,t,n]=fT.trial,r=``,i=!1;function a(o=``){uE(fT.witness,e,t+`<br><br>`+[...n].map((e,t)=>r[t]||`◇`).join(`　`)+`<br>`+o,()=>[`1 · Small`,`2 · Middle`,`3 · Great`].map((e,t)=>$(e,()=>{i||(M(t),r+=t+1,n.startsWith(r)?r===n?(rD(),aE(),oE(`The watch answers.`)):a():(r=``,a(`Listen again from the beginning.`)))})).join(``)+$(`Hear the call`,async()=>{if(!i){i=!0;for(let e of n){if(gT!==`sheet`)break;M(e-1);let t=Tw.querySelectorAll(`button`)[e-1];t.classList.add(`lit`),await new Promise(e=>setTimeout(e,450)),t.classList.remove(`lit`),await new Promise(e=>setTimeout(e,155))}i=!1}})+$(`Leave`,aE))}a()}function uD(){a3(Z)?uE(`The spring muster`,`Who will testify?`,`One hearth owes one soldier. The clerk has left room for three hundred and twelve.`+(o3(Z)?``:` Recover all 32 keepsakes to call the villages.`),()=>r3.map(([t,n,r],a)=>a===2&&!o3(Z)?``:$(t,()=>{Z.ending=a,TT();let t=g4.filter((e,t)=>Z.rescues.filter(e=>Math.floor(e/12)===t).length===12).map(e=>[g4.indexOf(e),e[1]]);for(let[e,n]of Object.entries(Z.inquiries||{}))n.chapter===4&&t.push([Number(e),s[e][n.decision]]);for(let[n,r]of Object.entries(Z.stitches))t.push([Number(n),e[n].choices[r][1],e[n].title]);let o=e=>{if(e===t.length){sE();return}let[n,r,a]=t[e];fE(n3[n].face,`After the hearing`,a||i[n].name,r,``,()=>o(e+1))};fE(a===2?`7-2`:`8-2`,`The Book of the Drowned`,n,r,a===0&&Object.values(Z.choices).filter(e=>e===0).length>=5?`Before sunrise five witnesses have joined me, each carrying a petition.`:``,()=>o(0),t.length?`Letters from the road`:`Return to title`)})).join(``)+$(`Roads`,()=>CE())):CE()}function dD(e){if(gT!==`walk`)return;if(e===`Escape`||e===`KeyP`){xE();return}if(vE){e===`KeyE`&&vE.inspect(),(e===`KeyM`||e===`KeyJ`)&&vE.notes(),e===`KeyH`&&_E(),e===`KeyV`&&vE.leave();return}if(e===`KeyV`){bE();return}if(e===`KeyC`){gE();return}if(e===`KeyH`){_E();return}if(e===`KeyM`){CE();return}if(e===`KeyJ`){tD();return}if(e===`KeyE`){cD();return}let t=Q.opponent;if(e===`ShiftLeft`&&Q.evade<=0&&Q.stamina>=18&&!Q.cut&&!t?.dead){Q.evade=.48,Q.rollTime=ie,Q.rollFrom=Q.orbit||0;let e=(ST.KeyD||ST.ArrowRight?1:0)-(ST.KeyA||ST.ArrowLeft?1:0)+CT[0];Q.evadeDir=Math.abs(e)>.15?Math.sign(e):Q.rollFrom<-.1?-1:Q.rollFrom>.1?1:-1,t?.engaged||(Q.evadeDir=function(e,t,n,r){return e&&Math.abs(t-e)<13.6&&Math.abs(n)>.28?-Math.sign(n):r}(Q.bridge,Q.d,Q.x,Q.evadeDir)),Q.stamina-=18,N(`roll`,uT,Q.evadeDir*.39)}e===`Space`&&(t?.engaged?d3(Q,t)&&N(`swing`,uT,-.27):!Q.cut&&!Q.evade&&(Q.cut=.001,Q.deflect=!1,N(`swing`,uT,-.27)))}function fD(e){ST[e]||(ST[e]=!0,dD(e))}function pD(e){ST[e]=!1}addEventListener(`keydown`,e=>{if(hE){if(e.code===`Enter`&&e.target.closest?.(`button`)||[`Tab`,`Enter`].includes(e.code))return;e.preventDefault(),(!e.repeat||e.code.startsWith(`Arrow`))&&hE.key(e.code)}else if(!e.repeat){if(gT===`convoy`){let t=[`ArrowUp`,`ArrowRight`,`ArrowDown`,`ArrowLeft`,`KeyW`,`KeyD`,`KeyS`,`KeyA`].indexOf(e.code);t>=0?(e.preventDefault(),aD(m4[t%4])):e.code===`Escape`&&Tw.querySelector(`nav button:last-child`).click()}else gT===`walk`?([`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`].includes(e.code)&&e.preventDefault(),fD(e.code)):gT===`story`&&Tw.querySelector(`.hearing`)&&(e.code===`KeyE`||[`Enter`,`Space`].includes(e.code)&&!e.target?.closest?.(`button`))?(e.preventDefault(),Tw.querySelector(`.primary`).click()):e.code===`Escape`&&gT===`map`?SE():e.code===`Escape`&&gT===`sheet`&&Tw.classList.contains(`roadDetail`)?Tw.querySelector(`nav button`).click():e.code===`Escape`&&gT===`sheet`&&Tw.textContent.includes(`Resume`)?aE():[`Space`,`Enter`,`KeyE`].includes(e.code)&&Tw.querySelectorAll(`button`).length===1&&(e.preventDefault(),Tw.querySelector(`button`).click())}}),addEventListener(`keyup`,e=>pD(e.code)),addEventListener(`blur`,()=>{ET(),gT===`walk`&&xE()}),document.addEventListener(`visibilitychange`,()=>{document.hidden?(j(!1),gT===`walk`&&xE()):Q&&(j(!Z.silent),Z.silent||A(uT))});for(let e of document.querySelectorAll(`[data-menu]`))e.onclick=()=>({map:CE,book:tD,pause:xE})[e.dataset.menu]();for(let e of document.querySelectorAll(`[data-key]`))e.dataset.key===`KeyE`?e.onclick=()=>dD(`KeyE`):(e.onpointerdown=t=>{e.setPointerCapture(t.pointerId),fD(e.dataset.key)},e.onlostpointercapture=()=>pD(e.dataset.key));var mD=ww(`#stick`);function hD(e){let t=mD.getBoundingClientRect(),n=e.clientX-t.left-t.width/2,r=e.clientY-t.top-t.height/2,i=Math.max(t.width*.3,Math.hypot(n,r));CT=[n/i,-r/i],mD.firstChild.style.transform=`translate(`+CT[0]*29+`px,`+-CT[1]*29+`px)`}mD.onpointerdown=e=>{mD.setPointerCapture(e.pointerId),hD(e)},mD.onpointermove=e=>{mD.hasPointerCapture(e.pointerId)&&hD(e)},mD.onlostpointercapture=()=>{CT=[0,0],mD.firstChild.style.transform=`none`};function gD(e){let t=Math.min(.06,(e-vT)/1e3);if(vT=e,requestAnimationFrame(gD),hE){_T+=t,sT.draw({...Q,delta:0,speed:0,steer:0,camera:hE.shot},t,_T);return}if(gT!==`walk`){gT===`sheet`&&Q?.surrender?(_T+=t,sT.draw(Q.surrender,t,_T)):gT===`sheet`&&vE&&Tw.classList.contains(`conversation`)?(_T+=t,vE.converse(t,_T,tE.matches)):gT===`story`&&Q?.speaking?(_T+=t,sT.draw(Q,t,_T)):nE&&sT?.cinema?.(nE,gT===`title`,t,tE.matches)&&eE.classList.add(`revealed`);return}if(Z.time+=t,vE){_T+=t,vE.tick(t,_T,ST,CT);return}Q.impact>0&&(Q.impact=Math.max(0,Q.impact-t),t*=.26),_T+=t;let r=Q.opponent,i=mT[hT],a=r?.engaged;Q.hit=Math.max(0,Q.hit-3*t),Q.cool=Math.max(0,Q.cool-t),Q.evade=Math.max(0,Q.evade-t),Q.rollTime=Math.max(0,(Q.rollTime||0)-t);let o=f3(Q,r,t);Q.guard=ST.KeyQ&&!Q.cut&&!Q.evade?1:0,Q.held=Q.guard?Q.held+t:0,Q.guard||Q.cut||Q.evade||(Q.stamina=Math.min(100,Q.stamina+t*31));let s=ww(`#boss`);s.hidden=!a,Ew.classList.toggle(`dueling`,!!a);let c=``;Q.delta=0;let l=(e,t)=>ST[e]||ST[t]?1:0,u=l(`KeyD`,`ArrowRight`)-l(`KeyA`,`ArrowLeft`)+CT[0];if(a){Q.speed=0,Q.steer=Math.max(-1,Math.min(1,u));let e=Q.orbit;Q.evade?Q.orbit=a4(Q.rollTime,Q.evadeDir,Q.rollFrom).orbit:!Q.cut&&!r.dead&&(Q.orbit=Math.max(-.56,Math.min(.56,Q.orbit-Q.steer*t*(Q.guard?.57:.95)))),Q.footwork=Q.evade?0:(Q.orbit-e)/Math.max(.001,t),Q.x+=(-.43-Q.x)*(1-Math.exp(-t*12));let a=r.timer,l=p3(Q,r,t);if(!r.dead&&a>.121&&r.timer<=.121&&N(`pass`,uT,.32),o&&(oE(o,.43),N(o,uT,.28),sT.burst(o),Q.impact=o===`Victory`?.163:o===`Hit`?.061:.038),l===`Won`&&r.yields){eD();return}if(l===`Won`){sT.leaveDuel?.(),Q.hp=Math.min(s3(Z),Q.hp+18),rD(),oE(`Road clear`);return}if(l===`Defeat`){uE(`Defeated`,i.label,`Guard a straight cut. Roll through a sweep. After an opening, cut twice. Retry from the last encounter.`,()=>$(`Retry`,()=>nD(uT,dT),`primary`)+$(`Use story difficulty`,()=>{Z.calm=!0,nD(uT,dT)}));return}l&&(n(r,l),oE(r.yields?`I yield`:l,.46),N(l,uT,-.15),l!==`Evaded`&&sT.burst(l),l===`Parry`&&(Q.impact=.12));let d=r.patterns[r.turn%r.patterns.length]===`w`,f=ww(`#knots`);f.hidden=!r.cord||!!r.dead,f.hidden||(f.textContent=`White cord  `+`◆`.repeat(r.knots)+`◇`.repeat(r.cord-r.knots)+`  ·  Parry or roll without cutting`),s.querySelector(`label`).textContent=i.label,s.querySelector(`i`).style.width=r.hp/r.max*100+`%`,s.querySelector(`b`).textContent=r.dead?``:r.exposed>0?r.knots&&r.cord?`Hold your blade`:`Opening  ·  Cut`:r.wind>0?d?`Sweep  ·  Roll`:`Strike  ·  Guard`:`Cut`,s.dataset.open=r.exposed>0?`yes`:`no`,s.className=d&&r.wind>0?`alert`:``,s.style.setProperty(`--wind`,r.wind*100+`%`),s.classList.toggle(`now`,r.wind>0&&r.timer<.35),Ew.dataset.answer=r.wind>0&&r.timer<.42?d?`roll`:`guard`:r.exposed>0?`cut`:``,c=`A D  Circle     Space  Cut     Q  Guard     Shift  Roll`}else{let e=l(`KeyW`,`ArrowUp`)-l(`KeyS`,`ArrowDown`)+CT[1];Q.steer=u;let n=ne(Q.bridge,Q.d);Q.rollTime>0&&Q.bridge&&Math.abs(Q.d-Q.bridge)<13.6&&(Q.steer=0,Q.x*=Math.exp(-t*3.46)),Q.x=Math.max(-n,Math.min(n,Q.x+t*Q.steer*3.4));let a=Math.min(i.d-(r?1.87:1.55),Math.max(0,Q.d+t*(e*4.8+(Q.evade?2:0))));Q.delta=a-Q.d,Q.d=a,Q.speed=Math.hypot(Q.steer*2.8,Q.delta/t||0),r&&r.d-Q.d<2.1&&(r.engaged=!0,Q.orbit=0,Q.footwork=0,Q.stamina=100,Q.chain=0,oE(`Duel`,.65)),Q.target=bT&&Math.abs(bT.d-Q.d)<8?bT:r?null:i;let o=Q.target||i,s=o.x-Q.x,d=o.d-Q.d;ww(`#distance`).textContent=o.label+`  ·  `+Math.round(Math.abs(d))+` m`+(d<-3?`  ↓`:Math.abs(s)>1.16?s<0?`  ←`:`  →`:``);let f=!r&&Math.abs(d)<3.6;c=f?Math.abs(s)>1.16?s<0?`Move left`:`Move right`:`E  ·  Inspect`:Q.d<10?`W A S D   ·   Move`:``,ww(`#advice`).className=f?`near`:``}ww(`#vitals .bar i`).style.width=Q.hp/s3(Z)*100+`%`,ww(`.ki i`).style.width=Q.stamina+`%`,ww(`#notice`).hidden=_T>yT||Q.target?.kind===`meet`&&Q.target.d-Q.d<4.2,ww(`#advice`).textContent=c,ww(`#effect`).style.opacity=Q.hit*.81,Ew.classList.toggle(`meeting`,!!sT.draw(Q,t,_T))}sE(),b6().catch(()=>{}),requestAnimationFrame(gD);export{b3 as n,y3 as r,d6 as t};