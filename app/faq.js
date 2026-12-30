/* Questions and answers. "# " starts a topic: name | web name | short line | button page | button text.
   "? " starts a question, and the line under it is the answer. {shop} and {cut} are filled in from Shop details. */
const FAQ=(t=>{const o=[];for(const l of t.trim().split('\n')){const x=l.trim();if(!x)continue;if(x.startsWith('# ')){const[name,id,line,to,go]=x.slice(2).split('|').map(y=>y.trim());o.push({name,id,line,to,go,qs:[]})}else if(x.startsWith('? '))o.at(-1).qs.push([x.slice(2),'']);else{const q=o.at(-1).qs.at(-1);q[1]+=(q[1]?'\n':'')+x}}return o})(`
# First-time owners | first | Start here if this is your first dog. | breeds | Find a breed that suits you
? I have never owned a dog. Where do I start?
Work out your time, space and budget first. Then use our breed finder, read the breed’s page, meet adult dogs of that breed, and only then look at puppies.
? Am I ready for a dog?
You are if you can give it time every day, pay for a vet in an emergency, and plan for the next 10 to 15 years. If a move, a baby or a new job is coming soon, waiting is a kind choice.
? How much time does a dog need each day?
At least two hours in total for an adult, for walks, meals, training, play and company. A puppy needs someone nearby for most of the day in the first months.
? What should I buy before the dog arrives?
A cage or bed in the adult size, bowls, complete food for its age, a collar and tag, a lead, chew toys, poo bags, tick and flea treatment for its weight, and a dog shampoo.
? What will the first month look like?
Broken sleep, puddles, chewed shoes and a lot of joy. Keep the same times for food, toilet, play and sleep. Most new owners feel overwhelmed at some point, and it passes.
? What must I do in the first week?
See a vet, keep the same food, start toilet training, let your dog sleep near you, and keep visitors to a few calm people. Update the microchip details to your name.
? What are the most common mistakes new owners make?
Choosing by looks, too much freedom too soon, too many treats, skipping tick and worm control, punishing accidents, and not meeting people and places early enough.
? Which medicines should a new owner keep at home?
Tick, flea and worm treatment for your dog’s weight, saline for washing eyes and wounds, and bandages. Never keep human painkillers for the dog. Everything else should come from your vet.
? Which breeds should a beginner avoid?
Strong guard dogs, livestock guardians, sled dogs and high-drive working lines, such as the Boerboel, Caucasian Shepherd, Belgian Malinois and Siberian Husky. They are wonderful dogs with an experienced owner.
? How do I choose a vet?
Pick one close to home, ask about after-hours emergencies and prices, and see how they handle your dog. Register before you need them, and save the emergency number.
? What does my dog need every month?
Weigh it, check teeth, ears, nails and skin, give tick and flea treatment on the date it is due, check whether worm treatment is due, and wash the bed.
? What does my dog need every year?
A vet check-up, the vaccinations that are due, a look at its teeth, and new contact details on the tag and microchip if anything changed.
? What if I realise I made a mistake?
Ask for help early. A trainer or your vet can solve most first-year problems. If the home really is wrong, contact us or the breeder before the dog suffers.
# Choosing a dog | choosing | Finding the dog that fits your home, time and budget. | breeds | Search all breeds
? Which breed is best for a first-time owner?
Look for an easy-going breed that likes to learn, such as a Labrador, Golden Retriever, Cavalier King Charles Spaniel or Miniature Poodle. The dog’s own temperament and your time for training matter as much as the breed.
? Which dogs are good with children?
Many Labradors, Golden Retrievers, Beagles and Cavaliers do well in families. Meet the parents, choose a puppy that is relaxed with people, and always supervise. No breed is safe to leave alone with a small child.
? Which dogs suit a flat or small home?
Calm dogs do best, whatever their size. French Bulldogs, Cavaliers and many small companion breeds settle well indoors. Busy breeds such as Border Collies and Jack Russells often struggle unless they get a lot of exercise.
? Which breeds make good guard dogs?
Boerboels, German Shepherds and Rottweilers are common choices. They need early training, plenty of socialising, secure fencing and an experienced owner. A well-raised dog that lives with the family guards better than a lonely one on a chain.
? Which dogs shed the least?
Poodles, Bichon Frises, Maltese and Yorkshire Terriers shed very little. Their hair keeps growing, so they need regular brushing and clipping.
? Is any dog truly hypoallergenic?
No. Allergens come from skin, saliva and urine as well as hair. Some people react less to certain dogs, so spend time with the actual dog before you decide.
? Should I get a male or a female?
The difference between individual dogs is bigger than the difference between the sexes. Males are often a little larger. An unsterilised female comes into heat about twice a year, and an unsterilised male may roam and mark more.
? Puppy or adult dog?
A puppy needs months of training and company during the day. An adult has a known size and temperament and often settles faster. If you work long hours, an adult is usually the kinder choice.
? Should I get two puppies at once?
Usually not. Two puppies are more than twice the work, and they can bond with each other more than with you. Train one well first, then add a second dog after a year or so.
? Can I have a dog if I work full time?
Yes, if someone can break up the day. An adult dog should not regularly be left for more than about four hours, and a puppy far less. Plan for a dog walker, a neighbour, day care or going home at lunch.
? How much does it cost to keep a dog?
The purchase price is the small part. Plan for food, yearly vaccinations and check-ups, tick, flea and worm control, sterilising, bedding, a cage and an emergency fund. Large dogs cost more in almost every one of these.
? How long do dogs live?
Many small breeds reach 12 to 16 years, medium breeds about 10 to 14, and giant breeds often 7 to 10. Keeping your dog slim is one of the best ways to add healthy years.
? What is the difference between a purebred, a crossbreed and a mixed breed?
A purebred has parents of the same breed. A crossbreed has two known breeds as parents, such as a Labradoodle. A mixed breed has several or unknown breeds. All can be loving dogs. Our purebreds are registered, and crossbreeds are listed on their own page.
? What does pedigree or registered mean?
It means a registry, such as the Kennel Union of Southern Africa (KUSA), has recorded the dog’s parents and ancestors. It proves family, not health or good breeding, so still ask for health tests and see where the puppy was raised.
? Are some breeds restricted or banned?
Yes, in some countries, cities and housing complexes. Check national law, local by-laws, your lease and your body corporate or insurer before you choose.
? Do I need permission to keep a dog?
If you rent or live in a complex, get permission in writing first. Some municipalities also limit the number of dogs on a property or require a licence.
? Can someone who is older or less mobile keep a dog?
Yes, and it can be a great joy. Choose a small, calm adult rather than a puppy, and arrange who will help with walks and who will take the dog if needed.
? Are teacup or miniature versions a good idea?
Be careful. Dogs bred to be extremely small often have fragile bones, low blood sugar and dental trouble. Choose a healthy dog within the normal size for its breed.
? Are rare colours worth paying more for?
No. Unusual colours do not make a better dog, and some, such as double merle, are linked to deafness and blindness. Pay for health tests and good care instead.
? Which breeds have the most health problems?
Very flat-faced breeds often have trouble breathing and keeping cool. Some giant breeds have heart and joint disease, and long-backed breeds can have back trouble. Ask which tests are advised for the breed, then ask to see the results.
? Should I adopt from a shelter instead?
It is a wonderful option, and many great dogs are waiting. Choose the dog that fits your home, whether it comes from a shelter or a careful breeder.
# Buying a puppy | buying | How to buy safely, and how buying through us works. | puppies | See the puppies
? Are all your puppies registered?
All our purebred puppies must be registered, or have a litter registration that has been lodged. Crossbreeds cannot be, so we list them on their own page and mark them clearly. The listing names the registry, and you can check the number with it yourself.
? What papers do I get with a KUSA-registered puppy?
A registration certificate and, if you order it, a certified pedigree. KUSA requires its registered dogs to be microchipped, so match the chip to the papers. Agree in writing who sends the transfer of ownership, and by when.
? What do your puppies cost?
From R3 000. The price depends on the breed, the parents, the health tests and whether breeding rights are included. Popular and rare breeds cost much more.
? What does pet only or no breeding rights mean?
The breeder sells the puppy as a companion, and its own puppies may not be registered. It often costs less. Have it written into the agreement before you pay.
? What if the papers are not ready on collection day?
Registration can take some weeks. Ask for the litter registration number and a written date for the certificate, and check with the registry. Do not accept “papers can be arranged later” without a number.
? What is a bloodline?
A family of related dogs bred for the same goal, such as show looks, working drive or a calm pet. Two lines of one breed can differ a lot in energy and build. Our breed pages list the main ones.
? Working line or show line: which should I choose?
For most families, show or pet lines are easier to live with. Working lines suit people who will train every day for sport or a job. Meet adult dogs from the line before you decide.
? Does coat colour affect health or temperament?
Usually not, with exceptions. Two merle parents can produce deaf or blind puppies, blue coats can lose hair, and very white coats carry more risk of deafness in some breeds. Colour does not predict temperament.
? How do I buy a puppy through {shop}?
Choose a puppy and press the button to ask for a visit. We arrange it with the breeder, answer your questions and handle the payment. Puppies are never sold through the basket.
? Can I visit the puppy first?
Yes, please do. See the puppy with its mother, where it was raised. If you live far away, ask us for a live video call.
? The breed I want is not listed. Can you find one?
Yes. Open Breeds, choose the breed and send us a request. We contact you when we find a suitable breeder. We cannot promise a date, because good breeders do not have litters all year.
? Who is the breeder, you or someone else?
Many puppies come from other breeders who advertise through us. We deal with you from the first question to the payment, then pay the breeder.
? How old must a puppy be to leave its mother?
At least eight weeks. Puppies learn bite control and confidence from their mother and litter. Very small breeds often do better staying until ten to twelve weeks.
? What papers should come with a puppy?
A vaccination card with vaccine stickers and a vet’s signature or stamp, deworming dates, the microchip number if it has one, and its registration papers. Ask for a written agreement too.
? What should I ask the breeder?
Ask to meet the mother, which health tests the parents had, what the puppy eats, how it has been socialised, how many litters the mother has had, and whether the breeder will take the dog back if things go wrong.
? What health tests should the parents have?
It depends on the breed. Hips and elbows matter in many large breeds, eyes in many breeds, hearts in Cavaliers, and breathing in flat-faced dogs. A normal vet check is not the same as a health test.
? How do I spot a puppy scam?
Warning signs are a price that is far too low, pressure to pay today, no visit or video call, copied photos, and extra fees for a crate, insurance or permits after you pay. Stop if you see any of these.
? Should I pay before I see the puppy?
Never pay in full for a puppy you have not seen in person or on a live video call. Get the price, what it includes and any deposit terms in writing before you pay anything.
? How do I choose a puppy from the litter?
Look for bright eyes, a clean nose and bottom, an easy walk and a curious, relaxed manner. The boldest may be a handful and the most fearful may need an experienced home. Ask the breeder, who knows them best.
? What does a healthy puppy look like?
Clear eyes, clean ears, pink gums, a shiny coat, a full but not swollen belly and plenty of energy between naps. Coughing, runny stools, a runny nose or visible ribs are reasons to wait and ask a vet.
? Is the runt of the litter a bad choice?
Not always. Many small puppies catch up and live full lives. Have a vet check the heart, the bite and the weight gain first.
? What if my puppy gets sick soon after I bring it home?
Take it to a vet straight away, then tell us and send the vet’s report. Get a check-up within the first few days anyway, so any problem is found early.
? What if I can no longer keep my dog?
Contact us or the breeder first. Life changes, and a good breeder would rather help than see a dog abandoned. Do not give a dog away to strangers online without checks.
? Can I reserve a puppy?
Ask us. A puppy marked Reserved is promised to someone else, but plans do change, so you can ask to be told if it becomes available.
? Is a puppy a good surprise present?
No. The person who will care for the dog should choose it and be ready for it. Give a book, a bowl or a visit to meet puppies instead.
? Can I buy a puppy from another country?
Often, but not always as a young puppy. Some countries require dogs to be several months old because of rabies rules. Check the route on our Worldwide page before you choose.
# Crossbreeds | crossbreeds | What to expect when two breeds are mixed. | cross | Compare two breeds
? Can I ask for a specific crossbreed?
Yes. Choose the two parents on our Crossbreeds page and send the request. We tell you whether it is a good idea, whether we can find a careful breeder, how long it may take and the cost.
? Do you have crossbreeds ready now?
Sometimes, and only a few at a time. They are listed on the Crossbreeds page, apart from our registered purebreds.
? What will a crossbreed puppy look like?
Somewhere between its parents, but not always in the middle. Puppies in one litter can differ in size, coat and colour. See both parents and, if you can, an earlier litter.
? How will a crossbreed behave?
Expect a mix of what both breeds were made for. Plan for the more active and more demanding parent, and be glad if your dog turns out easier.
? Which crosses are a good choice?
Those with parents of similar size, similar energy and sound temperaments, both health tested. Two friendly gundog or companion breeds are usually easier than two guarding breeds.
? Which crosses are a bad idea?
Very small with very large dogs, two flat-faced breeds, two powerful guarding breeds, and any two merle parents. We do not take requests for crosses our page marks as not a good choice.
? Are crossbreeds healthier than purebreds?
Mixing can lower the risk of some inherited diseases, but both parents can carry the same problem, such as bad hips. Test both parents either way.
? Can a crossbreed be registered?
Not as a pedigree dog. Both parents may be registered, so ask for their papers. Be careful of sellers who offer pedigree papers for a designer cross.
? What do F1 and F1b mean?
F1 has two purebred parents of different breeds. F1b is an F1 crossed back to one of the parent breeds, often a Poodle for a curlier coat. Neither guarantees a coat type.
? Do doodles shed?
Some do. A Poodle parent raises the chance of low shedding but cannot promise it. Their coats mat easily, so plan for brushing most days and a groomer every six to eight weeks.
? Why do crossbreeds sometimes cost as much as purebreds?
Demand, health tests and careful raising all cost money. A high price alone proves nothing, so ask what was tested and see the results.
? Do you sell wolf hybrids?
No. They are very hard to keep safely, are restricted in many places, and rarely do well as pets.
? My crossbreed puppy is already growing bigger than expected. Is that normal?
Yes, it can take after the larger parent. Weigh it monthly, choose food for the larger adult size, and buy the cage with room to spare.
# Puppies at home | puppies | The first weeks, from the drive home to teething. | food | Shop puppy food
? What do I need before my puppy arrives?
A cage or bed, a washable mat, food and water bowls, the same food the breeder uses, a collar with a tag, a light lead, safe chew toys, poo bags and an enzyme cleaner. Book a vet visit too.
? How do I puppy-proof my home?
Lift electric cords, medicine, cleaning products, shoes and small toys out of reach. Block stairs and pools, check the fence for gaps, and remove poisonous plants and snail bait from the garden.
? What should I do on the first night?
Put the cage next to your bed so your puppy can hear and smell you. Go outside just before bed, and expect one or two quiet toilet trips in the night.
? Should I let my puppy cry at night?
No, not alone in a dark room. It has just lost its mother and litter. Keep it close, comfort it calmly, and move the bed further away a little at a time over the next weeks.
? How much should a puppy sleep?
About 18 to 20 hours a day. If your puppy turns wild and bitey, try a nap before anything else.
? How often should a puppy eat?
Four small meals a day until about three months, three until about six months, then two. Follow the amount on the bag for the adult weight you expect, and adjust to body shape.
? Can puppies drink milk?
Cow’s milk often causes diarrhoea. After weaning, puppies need only fresh water. Orphan puppies need a puppy milk replacer from a vet or pet shop.
? How long does house training take?
Most puppies are reliable somewhere between four and eight months. Small breeds often take longer. Frequent trips and quick praise speed it up, and punishment slows it down.
? How long can a puppy hold its bladder?
As a rough guide, one hour for each month of age during the day. Take it out after every sleep, meal and game as well.
? How do I stop puppy biting?
Stop the game the moment teeth touch skin, and offer a toy. If it carries on, step away for a few seconds. Do not smack, shout or hold the mouth shut, because that makes biting worse.
? When do puppies lose their baby teeth?
From about three to four months, and most have all their adult teeth by six to seven months. Offer rubber toys chilled in the fridge. Ask a vet about baby teeth that stay in after the adult tooth has come through.
? When can my puppy go outside?
It can use your own secure garden from the start if no unvaccinated or sick dogs have been there. Wait for your vet’s go-ahead, usually one to two weeks after the last puppy vaccination, before walking where unknown dogs go.
? How do I socialise a puppy before it is fully vaccinated?
Carry it. Let it see traffic, people, umbrellas and children from your arms or the car. Visit healthy, vaccinated dogs you know. The best time for this ends at about 14 weeks, so do not wait.
? When should I start training?
On the first day. Begin with its name, coming when called and the toilet spot. Keep lessons to a minute or two, and use small pieces of food.
? How much exercise does a puppy need?
Play and short, gentle walks, with plenty of rest. Avoid long runs, repeated jumping and stairs while the joints are growing. If your puppy lies down or lags behind, it has had enough.
? When can a puppy have its first bath?
From about eight weeks, if it needs one. Use warm water and puppy shampoo, and dry it well so it does not get cold.
? When is a puppy fully grown?
Small breeds at about 10 to 12 months, medium breeds at about a year, and large and giant breeds at 18 to 24 months.
? Why does my puppy have hiccups?
Hiccups are common and harmless, often after eating or getting excited. See a vet if they last for hours or come with coughing or poor breathing.
? Why is my puppy’s belly swollen?
A round belly right after a meal is normal. A belly that stays swollen often means worms. A tight, painful belly, or one with vomiting, needs a vet at once.
? How do I introduce a puppy to my older dog?
Meet on neutral ground with both on loose leads. At home, feed them apart, give the older dog a place the puppy cannot reach, and let it walk away. A growl is a fair warning, so do not punish it.
? Can I leave my puppy alone at home?
Only for short times at first. Start with minutes and build up. For the first months, plan for someone to be there every two to three hours during the day.
# Training | training | Kind, simple methods that work at any age. | training | Ask about training
? Do you train dogs?
Yes. {shop} trains dogs for obedience and for work such as guarding and protection. Tell us about your dog on the Training page and we will quote.
? What does training cost?
It depends on your dog, the goal and the number of sessions. We look at the dog first and give you the price before you agree.
? What is the best way to train a dog?
Reward what you want, straight away, and make the wrong choice impossible or boring. Food, play and praise teach faster than punishment, and they do not cause fear.
? Which commands should I teach first?
Its name, come, sit, wait, leave it, drop it and walking on a loose lead. Those seven cover most of daily life and safety.
? How long should a training session be?
Three to five minutes, a few times a day. Stop while your dog is still winning.
? How do I teach my dog to come when called?
Start indoors with a great treat and a happy voice. Move to the garden, then a long line outside. Never call your dog to scold it or to end every bit of fun, or it will learn to stay away.
? How do I teach sit?
Hold a treat at the nose and move it slowly up and back. As the bottom touches the ground, say yes and give the treat. Add the word once the movement is easy.
? How do I teach leave it?
Close a treat in your fist. When your dog stops sniffing and backs off, reward it with a different treat from the other hand. Build up to food on the floor.
? How do I stop my dog jumping up on people?
Turn away and ignore the jump. Greet your dog the moment all four feet are on the floor. Everyone must follow the same rule, or the jumping will go on.
? How do I stop my dog pulling?
Stop walking whenever the lead goes tight, and reward your dog beside your leg. A well-fitted harness helps while you teach.
? Are choke, prong or shock collars a good idea?
No. They work through pain, and they can injure the neck and cause fear or aggression. Several countries ban shock collars. Reward training gets the same result without the harm.
? Can you teach an old dog new tricks?
Yes. Adult dogs often concentrate better than puppies. Keep sessions short and be patient with old habits, stiff joints and poor hearing.
? How do I use a cage for training?
Feed meals inside with the door open, then close it for a minute at a time. It must never be a punishment. Our article on cage training has the full steps.
? Is it cruel to use a cage?
Not when it is large enough, introduced slowly and used for rest. It is cruel to leave a dog in one all day, or to lock in a dog that panics.
? Does my dog need puppy classes?
They help a lot, mainly by getting your dog used to other dogs and people. Look for a trainer who uses rewards, keeps groups small and asks for vaccination cards.
? How do I train a deaf dog?
Use clear hand signals and reward as usual. A gentle stamp on the floor or a flash of light can get attention. Keep it on a lead or in a fenced area, because it cannot hear cars or your call.
? Should I be the alpha or pack leader?
No. That idea came from flawed studies of captive wolves and has been left behind. Dogs need clear, fair routines and safety, not to be dominated.
? My dog knows a command at home but not at the park. Why?
Dogs learn in one place at a time. Practise in slightly busier places step by step, with better rewards, before you expect it at the park.
? How do I stop my dog stealing food?
Clear the counters so it never pays off, teach leave it, and reward your dog for lying on its bed while you cook or eat. Do not feed from the table.
? How do I train a dog to stay home alone?
Give a filled chew, leave for a few seconds and come back calmly. Add time slowly. If your dog howls, drools or damages doors, go back a step and ask a behaviourist for help.
# Behaviour | behaviour | Why dogs do what they do, and what helps. | advice | See all dog advice
? Why does my dog bark so much?
It may be alarm, boredom, excitement, fear or a habit that gets attention. Find the trigger, then take it away or teach something else to do. Shouting only adds noise.
? How do I know if my dog has separation anxiety?
Look for howling, drooling, toileting or scratching at doors within minutes of you leaving. Film your dog to check. It is panic, not naughtiness, and a vet or behaviourist can help.
? Why does my dog eat poo?
It is common in puppies and many grow out of it. Pick up quickly and reward your dog for coming away. See a vet if it starts suddenly or your dog is losing weight.
? Why does my dog eat grass?
Most dogs simply enjoy it. Make sure it has not been sprayed. Frequent grass eating with vomiting or a poor appetite needs a vet.
? Why does my dog dig holes?
For fun, to cool down, to chase moles or out of boredom. Give more exercise and shade, and a sandpit where digging is allowed. If it digs at the fence, find out what it is trying to reach or escape.
? Why does my dog growl, and should I punish it?
A growl means your dog is uncomfortable and wants space. Do not punish it, or your dog may learn to bite without warning. Move away, find the cause and get help if it happens often.
? My dog bit someone. What should I do?
Separate everyone, wash the wound with soap and running water, and get medical care. Check your dog’s rabies vaccination. Then see a vet, since pain is a common cause, and a qualified behaviourist.
? How do I stop my dogs fighting?
Never put your hands between them. Make a loud noise, throw water or a blanket, or slide a board between them. Keep them apart afterwards and get professional help, especially if injuries are serious.
? Why does my dog guard food or toys?
It is afraid of losing them. Do not take things away by force. Walk past and drop something better into the bowl, so people coming near is good news. Keep children away while your dog eats.
? Why is my dog scared of thunder or fireworks?
The noise is sudden and very loud to a dog. Make a den, close the curtains and stay with it. Ask your vet well ahead about medicine if your dog panics.
? Why does my dog follow me everywhere?
Mostly because it likes you and hopes something will happen. If it cannot settle when you leave the room, practise short, calm separations.
? Why does my dog hump things?
Excitement, stress, play or habit, in both males and females. Interrupt calmly and give it something else to do. Ask a vet if it is constant, as it can come with irritation or infection.
? Why does my dog roll in smelly things?
Nobody is sure, but it seems to be natural and enjoyable. A strong recall and a leave it are the best protection. After that, dog shampoo.
? Why does my dog lick its paws?
Often because of allergies, a thorn, a cut, sore joints or boredom. If the paws are red, swollen or brown from licking, or it goes on for days, see a vet.
? Why does my dog tilt its head?
Usually to hear or see you better, and because it makes you smile. A head that stays tilted, or comes with stumbling or ear scratching, needs a vet.
? Why does my dog scoot on its bottom?
Full anal glands, worms, allergies or irritation. A vet can tell which. Do not squeeze the glands yourself unless you have been shown how.
? What does a wagging tail mean?
Excitement, not always happiness. A loose, wide wag with a soft body is friendly. A stiff, high, fast wag with a tense body is a warning.
? How do I know if my dog is happy?
A loose body, soft eyes, a relaxed mouth, good appetite, deep sleep and interest in play. A tucked tail, yawning, lip licking, hiding or trembling often mean stress.
? Why does my dog chase its tail?
Now and then it is play. If it happens daily, is hard to interrupt or causes wounds, see a vet, because it can be compulsive or come from pain.
? Why has my dog suddenly changed its behaviour?
Sudden change is often pain or illness. New aggression, hiding, toileting indoors or restlessness all deserve a vet visit before you call a trainer.
? Can dogs and cats live together?
Yes, with slow introductions. Swap bedding, meet with the dog on a lead, and give the cat high places and its own room. Some dogs with a strong hunting drive should never be left alone with a cat.
? How do I introduce a dog to a new baby?
Practise new routines weeks before. Let the dog sniff a blanket first, then meet calmly on a lead. Reward gentle behaviour, and never leave them alone together, not even for a moment.
# Food and feeding | food | What, when and how much to feed. | food | Use the food calculator
? How much should I feed my dog?
Start with the amount on the bag for your dog’s ideal weight, or use our food calculator. Weigh it on a kitchen scale, then adjust every two weeks by looking at body shape.
? How do I know if my dog is overweight?
You should feel the ribs easily under a thin layer, see a waist from above and a tucked belly from the side. If you have to press to find the ribs, your dog needs to lose some weight.
? How do I help my dog lose weight?
Cut the daily food by about a tenth, count every treat, and walk a little more. Weigh your dog every two weeks and lose weight slowly. Ask a vet first if it is very overweight or old.
? How often should an adult dog eat?
Twice a day suits most dogs. Large, deep-chested dogs should have at least two smaller meals, which may lower the risk of bloat.
? What does complete food mean?
It contains every nutrient a dog needs at that life stage in the right amounts. Complementary food does not, so it is only a topper or treat.
? Is dry or wet food better?
Both can be complete and healthy. Dry food is cheaper and stores well. Wet food has more water and flavour, which helps fussy or thirsty dogs. You can mix them if you count both.
? Is expensive food always better?
No. Look for “complete”, the right life stage, clear feeding amounts and a company that answers questions. Judge it by your dog’s weight, coat, energy and stools.
? Does my dog need grain-free food?
Most do not. True grain allergy is uncommon, and some grain-free diets have been investigated for a possible link to heart disease. Ask your vet before you choose one.
? Is raw food safe?
It carries germs that can make dogs and people ill, and home-made raw diets are often unbalanced. Speak to your vet first, especially if you have small children, older people or anyone unwell at home.
? Can I cook for my dog?
Yes, but plain chicken and rice is not complete for long. Ask your vet or a veterinary nutritionist for a recipe with the right supplements, and do not change it.
? Can dogs be vegetarian or vegan?
It is possible with a carefully made complete diet and vet checks, but easy to get wrong. It is not suitable for puppies or pregnant dogs without expert help.
? Which foods are poisonous to dogs?
Grapes and raisins, chocolate, onion, garlic, xylitol, macadamia nuts, alcohol, caffeine and raw bread dough are the main ones. Use our food checker for others, and phone a vet at once if your dog eats any.
? Can my dog eat bones?
Never cooked bones, which splinter. Raw bones can still break teeth, block the gut and carry germs. Rubber chews are safer.
? Can dogs eat dairy?
A little plain yoghurt or cheese suits some dogs. Many cannot digest lactose well and get diarrhoea.
? Can my dog eat cat food?
A mouthful will not hurt. As a daily food it is too rich in protein and fat, and can cause weight gain or an upset stomach.
? Can adult dogs eat puppy food?
It has more energy than most adults need, so they gain weight. Pregnant and nursing dogs are the exception, and are often fed puppy food on a vet’s advice.
? How many treats can I give?
Keep treats under a tenth of the day’s food. Break them small. Your dog counts pieces, not size.
? How much water should my dog drink?
Roughly 50 to 60 ml for each kilogram of body weight a day, and more in heat or after exercise. Drinking much more than usual for a few days needs a vet visit.
? Why is my dog not eating?
Heat, stress, a new food or too many treats can do it. Call a vet if an adult eats nothing for a day, sooner if it is also vomiting or dull. A puppy that misses more than a meal or two should be seen the same day.
? Why does my dog eat so fast, and is it a problem?
Fast eating can cause choking and vomiting. Use a slow-feeder bowl, scatter the food on a clean floor, or split the meal in two.
? How do I change my dog’s food?
Over about seven days, mixing in a little more of the new food each day. Slow down if stools become soft.
? Does my dog have a food allergy?
Possible signs are year-round itching, ear infections and loose stools. The reliable test is a strict diet trial of about eight weeks with your vet. Hair and saliva tests are not reliable.
? Do dogs need supplements?
Not if they eat complete food. Too much calcium harms large-breed puppies. Use joint, skin or other supplements only when your vet suggests them.
? How should I store dry food?
Keep it in its own bag, closed tightly, inside a clean container in a cool, dry place. Use it within about six weeks of opening, and wash the container between bags.
? Can I leave food out all day?
It is better not to. Meals show you at once if your dog has lost its appetite, help house training, and keep ants and rats away.
# Health and vet care | health | Vaccinations, sterilising and knowing when to call. | medication | Shop daily care
? Which vaccinations does my puppy need?
The core ones protect against parvovirus, distemper, adenovirus and rabies. Your vet may add others, such as kennel cough or leptospirosis, depending on where you live.
? When are puppy vaccinations given?
Usually from six to eight weeks, then every three to four weeks until about 16 weeks, with a booster around one year. Your vet sets the exact dates.
? How often do adult dogs need vaccinations?
It depends on the vaccine and the area. Some core vaccines last about three years after the first boosters, while others are yearly. Keep the card and follow your vet’s dates.
? Is a rabies vaccination required by law?
In South Africa, yes, and in many other countries too. The first is usually given at about three months, with a booster within the next year. Rabies kills people as well as dogs, so never skip it.
? Can I buy vaccines and give them myself?
No. A vet must check that your dog is well, keep the vaccine cold and sign the card. We do not sell vaccines.
? What is parvo?
A very contagious virus that causes vomiting, bloody diarrhoea and collapse, mostly in unvaccinated puppies. It can kill within days, so go to a vet immediately. The virus can live in soil for a year or longer.
? What is distemper?
A serious virus that starts like a cold, with runny eyes and coughing, and can go on to cause fits. There is no cure, but vaccination prevents it.
? What is kennel cough?
A contagious cough that sounds like honking or gagging. Most healthy dogs recover within one to three weeks. Keep them away from other dogs, and see a vet if they are dull, not eating or very young.
? How often should my dog see a vet?
Once a year for a healthy adult, and every six months from about seven years for large breeds or ten for small ones. Puppies go more often for vaccinations.
? When should I sterilise my dog?
Often around six months for small breeds, and later for large breeds, once they have finished growing. Your vet will advise for your dog.
? Should a female have one litter before she is sterilised?
No. There is no health benefit. Sterilising before the first or second heat greatly lowers the risk of mammary tumours.
? Will sterilising change my dog’s personality?
It will not change who your dog is. Roaming, marking and mating behaviour often drop in males. Fear and aggression are not reliably cured by it, so speak to a vet or behaviourist about those.
? What is a normal temperature for a dog?
About 38 to 39.2 °C, taken in the bottom with a digital thermometer. Phone a vet above 39.5 °C, and treat 41 °C or more as an emergency.
? Is a dry, warm nose a sign of illness?
Not on its own. Noses change through the day. Energy, appetite, gum colour and breathing tell you far more.
? What should my dog’s gums look like?
Pink and moist in most dogs, though some have black patches. Pale, white, blue, yellow or brick-red gums are an emergency.
? Can I give my dog human medicine?
Not unless a vet tells you to. Paracetamol, ibuprofen and many others can kill a dog, even in small amounts.
? What can I give my dog for pain?
Only medicine a vet has prescribed for that dog. Let it rest somewhere warm and quiet and make the appointment. Pain is always a reason to see a vet.
? My dog has diarrhoea. What should I do?
A bright adult can have small, plain meals and plenty of water for a day. See a vet if it lasts longer, if there is blood or vomiting, or if your dog is dull. Puppies should be seen the same day.
? My dog vomited. Is it serious?
Once, with a dog that is otherwise bright, is usually not. Repeated vomiting, blood, a swollen belly, retching with nothing coming up, or a possible poison means go now.
? Why is my dog scratching?
Fleas are the first suspect, even if you see none. Mites, allergies and infections are others. Treat for fleas, then see a vet if the itching goes on or the skin is broken.
? Why does my dog’s breath smell?
Usually tartar and gum disease. Your vet can check the teeth. Breath that smells sweet or like ammonia can point to diabetes or kidney trouble, so have it checked soon.
? Why is my dog limping?
Check the paw for thorns, cuts and broken nails. Rest your dog for a day if it is mild. See a vet if it does not improve, and at once if the leg is swollen, hangs or carries no weight.
? Why is my dog coughing?
Kennel cough, heart disease, a sensitive windpipe or something stuck. A cough that lasts more than a few days, or comes with tiredness or fast breathing, needs a vet.
? Why are my dog’s eyes runny or red?
Dust, allergy, infection or a scratch. Wipe gently with clean water. Squinting, a cloudy eye, a bulge or thick discharge needs a vet the same day.
? I found a lump on my dog. What now?
Many are harmless fatty lumps, but nobody can tell by feel. Have any new lump checked, and quickly if it is growing, bleeding or sore.
? What are the signs of an ear infection?
Head shaking, scratching, a bad smell, redness or dark discharge. Do not put drops in before a vet has checked the eardrum.
? Can my dog make me sick?
Sometimes. Worms, ringworm, some gut germs and rabies can pass to people. Wash your hands, pick up droppings, deworm on time and keep vaccinations up to date.
? Can my dog catch my cold or flu?
Dogs do not catch the common cold from people. If your dog is coughing, it probably has a dog illness and may need a vet.
? What is hip dysplasia?
The hip joint does not fit well, which leads to arthritis. It is partly inherited and is common in large breeds. Choose puppies from tested parents, feed a large-breed puppy food and keep your dog slim.
? How long is a female in heat?
About two to three weeks, roughly every six months. The first is usually between six and 15 months, later in large breeds. Keep her away from males for at least three to four weeks.
? Is pet insurance worth it?
It can be, because one operation may cost more than years of premiums. Compare the limits, waiting periods and exclusions, especially for inherited problems. If you do not insure, save a set amount every month.
? Does a microchip track my dog?
No. It is a number that a scanner reads, not a GPS. It only works if your phone number is up to date with the microchip company.
# Ticks, fleas and worms | parasites | Prevention that protects your dog and your family. | medication | Shop tick, flea and worm care
? How often should I treat for ticks and fleas?
As often as the label says, which ranges from every month to every three months or more. In warm areas, treat all year.
? What is the best tick and flea treatment?
The one that suits your dog’s weight, age and health, and that you will repeat on time. Chewable tablets do not wash off. Spot-ons and collars suit other dogs. Ask your vet if your dog has ever had seizures.
? How do I remove a tick?
Grip it close to the skin with fine tweezers or a tick hook, and pull steadily. Do not burn it or cover it in oil. Clean the spot and watch your dog for the next few weeks.
? What is biliary?
A disease spread by ticks, also called babesiosis, which destroys red blood cells. Signs are tiredness, not eating, pale or yellow gums and dark red urine. It can kill within days, so see a vet the same day.
? What is tick bite fever in dogs?
People use the name for different tick diseases, most often ehrlichiosis and sometimes biliary. Fever, tiredness, weight loss, bruising or nosebleeds need a vet and a blood test. Early treatment works well.
? How do I know if my dog has fleas?
Comb the back and tail base over damp white paper. Black specks that turn red-brown are flea dirt. You may never see a flea, because dogs lick them off.
? How do I get fleas out of my house?
Treat every dog and cat with its own product, wash bedding hot, and vacuum daily for a few weeks, including cracks and sofas. Most of the problem is eggs and young fleas in the home, so keep going for about three months.
? Can I use dog tick treatment on my cat?
No. Some dog products contain permethrin, which kills cats. Keep cats away from a dog treated with a spot-on until it has dried.
? Can I use livestock dip on my dog?
No. It is far too easy to overdose, and it can be deadly, especially for Collies and related breeds. Use only products made for dogs, at the right weight.
? How often should I deworm my dog?
Puppies every two weeks until about 12 weeks, then monthly until six months. Most adults need it about every three months. Dogs that hunt or eat raw meat may need more, so ask your vet.
? How does a dog get worms?
From its mother, from soil and droppings, from fleas, and from raw meat or prey. Healthy, well-kept dogs get them too.
? What are the signs of worms?
A pot belly, a dull coat, weight loss, diarrhoea, scooting, or worms and rice-like pieces in the stool. Many dogs show no signs at all, so deworm on schedule.
? Can people get worms from dogs?
Yes, mainly children who play where dogs have toileted. Pick up droppings every day, deworm on time and wash hands before eating.
? What is heartworm?
A worm spread by mosquitoes that lives in the heart and lungs. It is common in parts of the world and rare in others. Ask your vet whether your area, or a place you are travelling to, needs prevention.
? What is mange?
A skin disease caused by mites. One kind spreads to other dogs and can make people itch. Hair loss, crusts and strong itching need a vet, who can treat it well.
? What are the worms under my dog’s skin?
They may be mango or putsi fly larvae, which look like boils with a small hole. Do not squeeze hard, because a burst larva causes infection. Let a vet remove them, and dry bedding off the ground or iron it.
? Do natural remedies work against ticks and fleas?
There is little proof that garlic, vinegar or essential oils protect a dog, and garlic and some oils are poisonous. In a tick area the risk is too high to rely on them.
? At what age can I start tick and flea treatment?
Many products start at eight weeks and a minimum weight, and some can be used earlier. Read the label. For tiny puppies, use a flea comb and ask a vet.
# Emergencies and first aid | emergencies | If in doubt, phone your vet now. | advice | See the emergency signs
? When is it an emergency?
Trouble breathing, collapse, a seizure, a swollen belly, suspected poison, heatstroke, snake bite, heavy bleeding, pale or blue gums, not being able to urinate, or being hit by a car. Go at once and phone on the way.
? My dog ate something poisonous. What do I do?
Phone a vet immediately with what it was, how much, when and your dog’s weight. Take the packet with you. Do not wait for signs.
? Should I make my dog vomit?
Only if a vet tells you to. Some poisons burn twice, and a drowsy dog can choke. Never use salt water, because it can kill.
? Does milk help a poisoned dog?
No. It wastes time, and with some poisons it makes things worse. Phone a vet instead.
? What are the signs of heatstroke?
Heavy panting, drooling, bright red gums, stumbling, vomiting or collapse. Move to shade, pour cool water over the body, keep air moving and drive to a vet. Do not wrap your dog in wet towels, which trap heat.
? A snake bit my dog. What do I do?
Keep your dog still, carry it to the car and drive to a vet. Do not cut, suck, ice or tie off the bite, and do not try to catch the snake. A photo from a safe distance can help.
? A bee stung my dog. Is it dangerous?
One sting is usually just sore. Scrape out the sting and cool the area. Swelling of the face or throat, vomiting, weakness or many stings mean go to a vet immediately.
? My dog is having a seizure. What should I do?
Move furniture away, darken the room, time it, and keep your hands away from the mouth. Go to a vet at once if it lasts over five minutes or another follows. Even after a short first seizure, phone your vet the same day.
? What is bloat?
The stomach fills with gas and may twist, mostly in large, deep-chested dogs. The signs are a swollen belly, restlessness and retching with nothing coming up. It kills within hours, so leave for a vet immediately.
? My dog is choking. What should I do?
If it can still cough, let it. If not, look in the mouth and remove only what you can see and grip. For a small dog, hold it head down and give firm blows between the shoulders. For a large dog, give quick upward thrusts behind the ribs. Then see a vet.
? How do I stop bleeding?
Press a clean cloth firmly on the wound for five minutes without lifting it. Add more cloth on top if it soaks through. Keep pressing on the way to the vet.
? How do I do CPR on a dog?
If it is not breathing and does not respond, lay it on its side and press the chest by a third to a half of its width, 100 to 120 times a minute. After every 30 presses, close the mouth and give two breaths into the nose. Have someone drive you to a vet.
? My dog was hit by a car but looks fine. Must I go to a vet?
Yes, right away. Internal bleeding and lung damage may not show for hours. Move your dog on a board or blanket, and be careful, because a hurt dog may bite.
? How do I move an injured dog?
Slide it onto a board, blanket or car mat and keep the back straight. Use a soft muzzle or strip of cloth if it is in pain, but never if it is vomiting or struggling to breathe.
? What should be in a dog first aid kit?
Gauze, bandage, tape, blunt scissors, tweezers or a tick hook, saline, a digital thermometer, a clean towel, a soft muzzle, and the numbers of your vet and the nearest after-hours clinic.
? My dog has a burn. What do I do?
Cool it under gently running water for at least ten minutes. Do not use ice, butter or human creams. Cover it loosely with a clean, damp cloth and see a vet.
? What if my dog falls into the pool?
Lift it out, let water drain with the head low, and check its breathing. See a vet even if it seems well, because breathing trouble can start hours later. Fence the pool and teach your dog where the steps are.
? My dog swallowed a sock or toy. Should I wait?
Phone your vet now. It may be easy to remove in the first hours. Vomiting, no appetite, a sore belly or no stools point to a blockage, which needs surgery.
? A toad was in my dog’s mouth. Is that dangerous?
It can be. Wipe the gums with a wet cloth and rinse the mouth sideways so water runs out and is not swallowed. Drooling, wobbling or a seizure means go to a vet immediately.
? A strange or wild animal bit my dog. What about rabies?
Do not touch your dog’s wound with bare hands. Phone a vet at once, even if your dog is vaccinated. If a person was bitten or licked on broken skin, wash for 15 minutes with soap and water and go to a clinic that same day.
# Grooming and teeth | grooming | Coat, nails, ears and teeth, without the drama. | medication | Shop grooming care
? How often should I bath my dog?
Every one to three months suits most dogs, or when they are dirty. Bathing too often dries the skin.
? Can I use human shampoo?
Better not. It is made for a different skin and can cause itching. Use a dog shampoo and rinse until the water runs clear.
? How often should I brush my dog?
Once a week for short coats, two or three times for thick coats, and most days for long or curly ones. Brush down to the skin, or mats will form underneath.
? Should I shave my dog in summer?
Not a double-coated dog such as a Husky or German Shepherd. The coat helps against sun and heat, and may not grow back well. Brush out the loose undercoat instead.
? How do I stop shedding?
You cannot stop it, but regular brushing with the right tool and a complete food keep it down. Bald patches or itching are not normal shedding and need a vet.
? How do I cut my dog’s nails?
Take a small slice at a time and stop before the pink quick. On black nails, stop when a grey or dark dot shows in the centre. Reward every nail. One paw a day is fine.
? The nail is bleeding. What now?
Press styptic powder, or cornflour if you have none, onto the tip for a few minutes. It looks worse than it is. See a vet if it still bleeds after about ten minutes.
? How often should nails be cut?
About every three to four weeks. If they click on a hard floor, they are too long. Remember the dewclaws on the inside of the legs.
? How do I clean my dog’s ears?
Use a dog ear cleaner, rub the base, let your dog shake, and wipe what you can see. Do not push cotton buds in. Leave healthy, clean ears alone.
? How do I brush my dog’s teeth?
Start with dog toothpaste on your finger, then a soft brush on the outside of the teeth. Aim for every day. Never use human toothpaste.
? Do dental chews work?
They help a little. They do not replace brushing or a dental clean by a vet, and they count towards the day’s food.
? Does a dental clean need anaesthetic?
A proper one does, so the vet can clean under the gums and take X-rays. Scraping while a dog is awake only makes teeth look better.
? How do I get rid of matted hair?
Work through small mats from the tip with a comb and detangler. Do not cut them with scissors, because skin is easily caught in the mat. A groomer can clip out large ones safely.
? What are the stains under my dog’s eyes?
Usually tears that dry and turn reddish-brown, most visible on white coats. Wipe daily with a damp cloth. New or heavy tearing should be checked for a blocked duct or eye problem.
? My dog hates being groomed. What can I do?
Start with a few seconds of touch and a treat, and stop before it struggles. Try a different brush. If it suddenly dislikes being touched somewhere, check for pain.
? Can dogs get sunburnt?
Yes, mainly on pink noses, ears and bellies. Keep them in the shade at midday, and use a sun cream made for dogs. Many human creams contain zinc oxide, which is poisonous if licked.
# Cages, kennels and beds | cages | The right size, the right spot and custom work. | cages | See cages and the size finder
? What size cage does my dog need?
Long enough to stretch out and high enough to stand and turn. Measure nose to tail base and add about 10 cm, then floor to the top of the head and add about 8 cm. Our size finder does it for you.
? Should I buy a cage for the puppy or for the adult?
Buy for the adult and use a divider. A puppy with too much space may use one end as a toilet.
? What is the difference between a wire cage and a welded cage?
A folding wire cage is light and suits calm dogs at home. A welded cage does not fold and is much stronger, which suits powerful chewers and escape artists.
? Can you weld a cage to my own size?
Yes. Fill in the custom cage form on the Cages page with your sizes and we send a quote.
? Do you make cages for bakkies and breeders?
Yes. We have bakkie cages and double-stack breeder cages, and can quote for your own measurements. Send the make and model of your bakkie.
? How long can a dog stay in a cage?
Overnight is fine for a trained adult. In the day, keep it to about four hours at a time, with a proper walk before and after. Puppies need far more breaks.
? Where should I put the cage?
In a quiet corner of a room where the family spends time, away from sun, heaters and draughts. Next to your bed is best for a new puppy.
? Should I cover the cage?
A light cover on three sides helps some dogs settle. Leave the front open for air, and remove it in hot weather or if your dog pulls it in.
? What should I put inside the cage?
A washable mat, a safe chew and water for longer stays. Take off the collar if it could catch on the bars. Leave out blankets if your dog eats them.
? What size kennel does my dog need?
Big enough to stand, turn and lie stretched out, but small enough to hold body warmth. A door just taller than the shoulder keeps out wind and rain.
? Where should I put an outdoor kennel?
On a raised, dry base with shade all day, facing away from wind and afternoon sun. Keep it close enough to the house that your dog is still part of the family.
? Can my dog live outside?
Some hardy dogs manage well with an insulated kennel, shade, clean water and daily company. Small, thin-coated, flat-faced, very young and old dogs should sleep inside. All dogs need time with people.
? Is it all right to chain a dog?
No. Chained dogs become frustrated, often aggressive, and get injured. A secure fence or a roomy run is safer. Long-term chaining is illegal in some places.
? How big should a kennel run be?
As big as you can manage, and at least large enough to trot, with separate areas to sleep and toilet. A run is not a replacement for a daily walk.
? How do I keep a kennel warm in winter?
Raise the floor, add a door flap, and use thick straw or a dry bed. Wet bedding is colder than none, so check it daily. Avoid loose heaters and cords that can be chewed.
? How do I clean a cage or kennel?
Remove waste daily and wash weekly with a dog-safe disinfectant. Rinse and dry before your dog goes back in. Never mix bleach with other cleaners.
? Which bed is best for my dog?
A thick, supportive bed for large and older dogs, a raised bed for hot weather and outdoors, and a tough, washable one for chewers. It should be long enough for your dog to stretch out.
? My dog keeps escaping. What will hold it?
A welded cage with double latches is much stronger than a folding one. If your dog hurts itself trying to get out, the cause may be panic, so get help from a behaviourist too.
# Working and protection dogs | working | Choosing, training and living with a dog that has a job. | training | Ask about training
? Can you train my dog for protection work?
If the dog suits it. We check age, health and temperament first, and obedience comes before any protection work. Not every dog should do this, and we will tell you.
? Which breeds are best for protection?
German Shepherds, Rottweilers, Boerboels, Dobermanns, Belgian Malinois, Giant Schnauzers and Cane Corsos are the best known. The line, the training and the owner matter more than the name.
? What is the difference between a watchdog, a guard dog and a protection dog?
A watchdog barks to warn you. A guard dog also discourages people from entering. A protection dog is trained to act on command and to stop on command. Most homes only need the first or second.
? Do I need to train my dog to bite?
No. Obedience, confidence and a good bark are enough for most homes. Bite work belongs with a qualified trainer and a stable adult dog. Done badly, it makes a dangerous animal.
? Does keeping a dog hungry or chained make it a better guard?
No. It makes a dog weak, frightened and unpredictable. A healthy dog that lives close to its family has a reason to protect it.
? Is a male or a female a better guard?
Both guard well. Males are usually bigger, and females are often quicker to alert. Choose by temperament.
? At what age does a dog start guarding?
Most show it between about 12 and 24 months, as they mature. A puppy that growls at strangers is usually scared, not protective, and needs gentle socialising.
? Will socialising make my guard dog too friendly?
No. It teaches the dog what normal looks like, so it can recognise what is not. An unsocialised dog may bite a guest or a child.
? Can a protection dog live with children?
Yes, if it is stable, trained and raised with them, and an adult is always present. Never leave them alone together, and keep it apart when friends visit.
? Am I responsible if my dog bites someone?
Usually, yes. In South Africa an owner can be held liable even without being careless, and other countries have similar rules. Put up a warning sign, secure the property and ask a lawyer or insurer about your position.
? What is IGP, Schutzhund or ring sport?
Sports that test tracking, obedience and controlled protection. Good clubs are the best place to see working lines and to learn.
? Which dogs are best for guarding livestock?
Livestock guardians such as the Anatolian Shepherd, Great Pyrenees and Maremma. They live with the flock from about eight weeks and are not herding dogs.
? Which dogs are best for working sheep or cattle?
Border Collies and Kelpies for gathering sheep, Australian Cattle Dogs for driving cattle. Buy from parents that work, and ask to see them do it.
? Which dogs are used for detection and search work?
Belgian Malinois, German Shepherds, Labradors, Springer Spaniels and Beagles. They are picked for drive and nose, and many never pass the test.
? Can a working-line dog be a family pet?
Some can, with an active owner who trains every day. Without a job, many become destructive, noisy or reactive. For most families, choose a calmer line.
? How should I feed a working dog?
A complete food with more energy on working days, split into two meals, with rest for an hour before and after hard work. Offer water often in small amounts.
? How do I keep a working dog healthy?
Check paws, ears and skin after each day, keep tick and worm control up to date, warm up before work and build fitness slowly. See a vet at the first sign of lameness.
# Exercise and everyday life | daily | Walks, sport, safety and living with people. | breeds | Find a breed for your lifestyle
? How much exercise does my dog need?
Most adults need 30 minutes to two hours a day. Herding, hunting and working breeds need the most, and flat-faced or old dogs the least. A settled dog at home is a good sign you have it right.
? Is a big garden enough exercise?
No. Most dogs do not exercise themselves. They need walks for new smells, sights and time with you.
? Can my dog run with me?
Once it has finished growing, yes. Start short, run on soft ground in cool hours, and carry water. Flat-faced breeds should not run distances.
? Is it too hot to walk my dog?
Hold the back of your hand on the paving for about seven seconds. If you cannot, it is too hot. Walk early or late, and skip walks on very hot or humid days.
? How do I keep my dog busy indoors?
Hide food for it to find, use puzzle toys, teach a trick, or play gentle tug. Ten minutes of sniffing and thinking can tire a dog as much as a walk.
? Can all dogs swim?
No. Heavy, short-legged and flat-faced dogs can sink. Start in shallow water, use a life jacket, and never throw a dog in.
? Is it safe to throw sticks?
No. Sticks can stab the mouth or throat. Use a ball too large to swallow or a rubber toy.
? Are tennis balls safe?
For short games. The fuzz wears down teeth, and strong jaws can split a ball and choke on it. Rubber balls of the right size are better.
? Should my dog wear a collar or a harness?
A collar for the name tag and a harness for walking suit most dogs, especially small, flat-faced and pulling ones. You should fit two fingers under either.
? How do I transport my dog safely in a car?
In a secured cage or carrier, behind a dog guard, or on a harness clipped to the seat belt. An open bakkie without a cage is dangerous.
? How do I stop my dog getting carsick?
Travel on an empty stomach, open a window a little, and begin with very short trips. Your vet can prescribe medicine for long journeys.
? Can I leave my dog in the car for five minutes?
No. A parked car becomes deadly within minutes, even on a mild day with the windows open.
? What should I do if my dog goes missing?
Search nearby at once and leave something that smells of home outside. Phone vets, shelters and your microchip company, put up clear posters, and post in local groups. Go in person to shelters every day.
? I found a lost dog. What should I do?
Check for a tag, approach slowly, and take it to a vet to be scanned for a chip. Report it to local shelters. Ask anyone who claims it for proof, such as photos or vet records.
? How should children behave around dogs?
Ask first, stroke the chest or side, and never hug, climb on or disturb a dog that is eating or sleeping. An adult should always be in the room.
? How do I meet a strange dog?
Ask the owner, stand side-on, and let the dog come to you. Avoid staring or reaching over its head.
? Who should look after my dog when I go on holiday?
A trusted friend, a house sitter or a good boarding kennel. Visit the kennel first, ask which vaccinations it requires, and leave your vet’s number.
? Which plants are poisonous to dogs?
Sago palm, or cycad, is one of the worst. Oleander, yesterday-today-and-tomorrow, and foxglove are also very dangerous. Remove them, and phone a vet if your dog chews one.
? How old is my dog in human years?
Not simply seven times. A one-year-old is roughly 15 in human years, a two-year-old about 24, and each year after adds about four to five, or more in large breeds.
? Do dogs see in colour?
Yes, but fewer colours than we do. They see blue and yellow well, while red and green look brownish or grey. Blue toys are easiest to find on grass.
? Why do dogs smell so well?
They have many times more scent receptors than people, and a much larger part of the brain for smell. That is why sniffing on a walk matters so much to them.
? How much sleep does an adult dog need?
Around 12 to 14 hours over a day, and more for large and older dogs. A sudden change in sleep can be a sign of pain or illness.
? Can dogs feel cold?
Yes, above all small, thin, short-haired, young and old dogs. Shivering, lifting paws and hunching mean go inside. A well-fitted jacket helps.
# Breeding and litters | breeding | For owners who breed, or are thinking about it. | cages | See whelping boxes
? Should I breed my dog?
Only if both dogs are healthy, tested, good-natured and old enough, and you have time, money and homes ready for every puppy. If you are unsure, do not.
? How old should a female be before she is bred?
At least 18 to 24 months in most breeds, once she is fully grown and her health tests are done. Never on her first heat. Your kennel union may set age limits.
? How many litters may a female have?
Rules differ between kennel unions and countries. Many responsible breeders stop at three or four in a lifetime, with rest between them, and retire her by about six to eight years.
? How long is a dog pregnant?
About 63 days from ovulation, and usually between 58 and 68 days from mating.
? How can I tell if my dog is pregnant?
A vet can confirm it with an ultrasound from about four weeks, and count puppies on an X-ray near the end. A bigger belly and nipples on their own can be a false pregnancy.
? What should a pregnant dog eat?
Her normal complete food at first. From about week five or six, change slowly to more energy, often a complete puppy food in smaller, more frequent meals. Do not add calcium unless your vet tells you to.
? What do I need for the birth?
A whelping box with rails, clean towels, a warm area of about 28 to 30 °C with a cooler side, a scale, a thermometer, your vet’s number and a way to get there at night.
? How do I know birth is near?
Her temperature often drops below about 37.2 °C within a day before. She may pant, shiver, dig a nest and refuse food.
? When must I call the vet during birth?
If she strains hard for 20 to 30 minutes with no puppy, rests more than two hours with puppies still inside, has green discharge before the first puppy, bleeds heavily or becomes weak.
? How often should newborn puppies feed?
About every two hours in the first week. They should be warm, quiet and gaining weight every day. Weigh them daily. A cold or crying puppy, or one that is not gaining, needs help quickly.
? When do puppies open their eyes?
Between about 10 and 16 days. They begin to hear at around three weeks. Never force the eyes open.
? When can puppies start solid food?
From about three to four weeks, as soft, wet puppy food. Most are fully weaned by seven to eight weeks.
? What is milk fever?
A sudden drop in the mother’s calcium, usually in the first weeks after birth. Restlessness, stiffness, trembling and seizures are an emergency. Take the puppies off her and go to a vet at once.
? What is a false pregnancy?
Hormones make a female act pregnant some weeks after her heat, with swollen teats, nesting or guarding toys. It often passes by itself within three weeks. See a vet if it is severe or keeps returning.
? What is pyometra?
An infected womb, usually some weeks after a heat. Watch for drinking a lot, not eating, vomiting, a swollen belly or discharge. It can kill quickly, so go to a vet the same day.
? My dog mated by accident. What can I do?
Phone your vet within a day or two. There are safe options early on. Never use home remedies.
? How do I raise confident puppies?
From three weeks, handle them gently every day and introduce new floors, sounds, people and short car trips. Keep them with their mother and litter until at least eight weeks.
? Should tails be docked or ears cropped?
Not for looks. It hurts and gives the dog no benefit. Vets in South Africa may not dock tails for appearance, and many countries ban both.
# Older dogs | senior | Comfort, health and saying goodbye. | kennels | Shop raised beds
? When is a dog considered old?
Giant breeds at about six, large breeds at about seven, and small breeds at about ten.
? How often should an old dog see the vet?
Every six months. Blood and urine tests can find kidney, liver and hormone problems before you notice them.
? My old dog is stiff in the morning. Is that just age?
It is often arthritis, and it hurts. Your vet has several good treatments. Weight loss, soft bedding, rugs and short, regular walks help too.
? Why does my old dog drink and urinate more?
Kidney disease, diabetes and hormone problems are common causes. Do not limit the water. Take a urine sample to your vet.
? Can dogs get dementia?
Yes. Signs are getting stuck in corners, pacing at night, forgetting house training and not greeting people. Keep routines the same and ask your vet, because some diets and medicines help.
? My dog is going blind or deaf. How can I help?
Keep furniture in the same place, use scent, touch or hand signals, and always keep your dog on a lead outside. Most dogs adapt very well.
? What should an old dog eat?
A complete food that keeps it at a healthy weight, with good protein. Dogs with kidney, heart or other disease may need a special diet from a vet.
? Why is my old dog losing weight?
Sore teeth, kidney disease, cancer, diabetes and muscle loss are possible causes. Do not put it down to age. Book a vet visit within days.
? Is it too risky to give an old dog anaesthetic?
Age alone is not a disease. With blood tests and careful monitoring, many old dogs do well, and removing painful teeth can change their lives.
? Should I get a puppy to keep my old dog company?
Only if your old dog is healthy and enjoys other dogs. A puppy can exhaust a sore or grumpy senior. Give it a quiet place the puppy cannot reach.
? How do I know when it is time to say goodbye?
Look at appetite, pain, breathing, movement, cleanliness and joy. When bad days outnumber good ones, talk to your vet honestly. Choosing a peaceful end is an act of love.
? What happens when a dog is put to sleep?
The vet gives an injection, often after a sedative. Your dog falls asleep, and the heart stops within minutes. You can stay, and some vets come to your home.
? How do I cope with losing my dog?
Grief for a dog is real, so give yourself time. Talk to people who understand, keep a photo or paw print, and tell children the truth in simple words. There is no right time to get another dog.
# Travel and moving abroad | travel | Taking a dog across a border or an ocean. | travel | Check a route
? Can you help me send a dog to another country?
Yes. We quote for vet work, permits, the crate, the flight and arrival fees, working with licensed pet transporters. Send your route on the Worldwide page.
? Which documents does a dog need to travel abroad?
Usually a microchip, rabies vaccination, a health certificate from an official vet, and often an import permit, blood tests or treatments. The arrival country decides.
? How long does it take to arrange?
From a few weeks to more than six months. A rabies blood test and waiting time are often the slowest part, so start as soon as you know you are moving.
? Why must the microchip come before the rabies vaccination?
The chip proves which dog was vaccinated. Many countries do not count a vaccination given before the chip, and you would have to start again.
? What is a rabies titre test?
A blood test showing that the vaccine worked. An approved laboratory must do it, and some countries make you wait months after it before your dog may enter.
? Will my dog have to go into quarantine?
In some countries, such as Australia, yes. Others only do it if papers are missing or wrong. Check the route and book quarantine space early.
? Can my dog fly in the cabin?
Some airlines allow small dogs in a soft carrier under the seat. Others carry all dogs as cargo, and some countries only accept dogs that arrive as cargo. Ask the airline first.
? Is flying in the hold safe?
Most dogs arrive safely in a heated, pressurised hold. The risk is higher for flat-faced, old or ill dogs. Choose a direct flight and a cool time of day.
? Can flat-faced dogs fly?
Many airlines refuse or limit them, because they struggle to breathe in heat and stress. Ask your vet and airline before you book anything else.
? What crate does an airline need?
One that meets IATA rules: rigid, ventilated, leak-proof, and large enough for your dog to stand, turn and lie down. Our Worldwide page has a crate calculator.
? Should I sedate my dog for the flight?
Generally no. Sedation can affect breathing, balance and blood pressure, and many airlines refuse sedated dogs. Crate training in the weeks before works better.
? Can a pregnant dog or young puppy fly?
Very young puppies and heavily pregnant dogs are normally refused. Minimum ages differ by country and airline, and some countries set six months.
? Do I pay import tax on a dog?
Possibly. It depends on the country, the value, and whether the dog was bought or is moving with you. We show known fees line by line in the quote.
? What about travelling by road to a neighbouring country?
You still need papers. Most borders ask for a rabies certificate, a health certificate and often a permit. Check both the way out and the way back, because returning home has rules too.
? How do I help my dog settle after a move?
Keep the same food, bed and routine for the first weeks. Walk on a lead until it knows the area, update the microchip details, and register with a local vet.
# Orders, delivery and your account | orders | How shopping with {shop} works. | contact | Contact us
? How do I order?
Add products to the basket, fill in your details and prepare the order. Check it and send it to us. We reply to confirm stock, delivery cost and payment.
? Do I pay on the website?
No. The website takes no card details. We confirm your order first, then tell you how to pay.
? How do I know payment details are really from you?
Check them against the contact details on our Contact page, and phone us if anything looks different. Be careful of messages that say our bank details have changed.
? How much is delivery?
If there is a fixed fee, the basket shows it. If not, we quote for your address when we confirm the order. Large cages and kennels cost more to move than food or medicine.
? How long does delivery take?
It depends on your area, the stock and whether an item is made to size. We give you an expected date when we confirm.
? Do you deliver to other countries?
Ask us. Cages, food and medicine each have their own import rules and freight costs, so we quote for them one by one.
? Can I change or cancel my order?
Contact us as soon as you can. Tell us before we send the goods or start welding a cage made to your size.
? I ordered the wrong size. What now?
Contact us before you assemble or open it, with your order details and your dog’s measurements.
? My order arrived damaged. What should I do?
Take photos of the box and the product, keep the packaging, and contact us straight away.
? How do prescription items work?
Your vet examines your dog and writes the prescription. Send us a copy with your order. We cannot supply the item without it.
? Can you tell me which medicine my dog needs?
We can explain what a product is for and help with the weight size. We cannot diagnose. If your dog is ill, on other medicine, pregnant or very young, ask your vet first.
? What do I get from an account?
A page made for your dog: breeds and topics you like, puppies and products that match, care reminders and the requests you have prepared.
? Can I use my account on another phone?
Not yet. Your account, basket and saved puppies are kept in the browser you made them in. Clearing your browser data removes them.
? What do you do with my details?
We see them only when you send us a request, and we use them to answer it. Ask us at any time to remove them.
? Do you sell in bulk to breeders and kennels?
Ask us for a quote. Tell us how many dogs you have and what you use each month.
? I have a question that is not here. Who can help?
Use the question form on the Advice page or contact us. For anything medical, phone your vet.
# Breeders: selling through us | sell | For breeders who want to advertise their puppies here. | breeders | Apply as a breeder
? What puppies do you accept?
Purebred puppies registered with KUSA or another recognised registry, priced from R3 000, at least eight weeks old when they leave. We take a small number of crossbreeds from registered, health-tested parents. We do not list unregistered purebred litters.
? How do I advertise my puppies?
Fill in the application on the Breeders page. We check the details with you, then put your puppies on the site.
? What does it cost?
You do not pay to apply. When a puppy is sold and paid for, we keep {cut} and send you the rest.
? Who talks to the clients?
We do. We answer questions, arrange visits and handle the payment, so you can look after the puppies.
? When do I get my money?
After the client has paid us, we take our percentage and send you the rest. We agree the payment details with you before your puppies are listed.
? What do you ask from breeders?
Clear photos, birth date, vaccination and deworming details, registration papers, parent information and any health tests. We may ask for a video call or a visit.
? Which breeders do you turn down?
Anyone who sells puppies under eight weeks, will not let clients visit or call, breeds dogs too young or too often, or cannot show registration and vaccination records.
? Can I advertise from another country?
Yes. Choose your country and currency in the application. Tell us if you are able to export, because not every puppy may travel.
? Will clients see my contact details?
No. Your phone number and email stay private, and clients deal with us. Your kennel name may be shown with your puppies.
? What photos sell a puppy best?
Daylight, a clean background and the camera at the puppy’s eye level. Send one from the front, one from the side and one with the mother. Never edit the colour or hide a fault.
? What if a puppy is sold elsewhere?
Tell us at once so we can take it off the site. Clients should never travel to see a puppy that is gone.
? What do I send home with a puppy?
The vaccination card, deworming dates, microchip number, a few days of its food, a feeding guide, and a blanket that smells of its mother.
`);

/* Dog training: [name, who it is for, what we work on] */
const TRAIN=[['Puppy start','For puppies settling into a new home.',['Name, eye contact and coming when called','Toilet habits, crate and alone time','Calm handling for the vet and groomer','Gentle mouth and polite greetings']],
['Obedience','For dogs of any age and breed.',['Sit, down, stay and wait at the gate','Walking on a loose lead','A reliable recall around distractions','Manners with visitors, children and other dogs']],
['Guarding and protection','For stable adult dogs of suitable breeds, with an owner who takes part.',['Solid obedience first','Alerting, and stopping on command','Controlled protection work','Handling lessons for you and your family']],
['Other work','For dogs with a job to do.',['Scent and search work','Farm and livestock manners','Fitness and focus for working dogs','Tell us the job, and we say if your dog suits it']]];
