/* Starter articles. The owner can edit, remove and add more under Admin, News and articles.
   In the text: a blank line starts a new paragraph, "## " starts a heading, "- " starts a list line. */
const ARTICLES=[
{id:'firstdog',title:'Your first dog: a plan from today to day thirty',topic:'Puppies',breeds:'',date:'2026-12-30',pic:'dog:cavalier',intro:'New owners who prepare for two weeks save themselves two hard months. Here is the order to do it in.',body:`## Two weeks before
- Use the breed finder, then meet adult dogs of the breeds you like
- Check fences, gates, the pool and the garden plants
- Choose a vet and save the after-hours number
- Buy the cage, bed, bowls, collar, tag, lead and chews

## Days 1 to 7
Keep life quiet. Same food as the breeder, same meal times, and out to the toilet spot after every sleep, meal and game. See your vet, and take the vaccination card.

## Days 8 to 14
Begin short lessons: its name, come and sit. Practise being alone for a few minutes at a time. Let your puppy see the world from your arms until your vet says walks are safe.

## Days 15 to 30
Start brushing, touching paws and looking in ears, with a treat each time. Change the food slowly if you plan to. Put the next vaccination, worm, tick and flea dates in your calendar.

## Ask for help early
Biting, crying at night and accidents are normal. Vomiting, diarrhoea, not eating or a tired, floppy puppy are not. Phone your vet the same day.`},
{id:'lines',title:'Bloodlines explained: two dogs, one breed, different lives',topic:'Breeds',breeds:'German Shepherd, Belgian Malinois, Labrador Retriever, Rottweiler, Border Collie, Golden Retriever',date:'2026-12-29',pic:'dog:gsd',intro:'The breed tells you the outline. The line tells you what the dog will be like on a rainy Monday.',body:`Within many breeds, people have bred towards different goals for decades. The dogs share a name and a registry, and can still differ in size, coat and energy.

## Working lines
Bred for drive, stamina and nerve. They need daily training and suit sport, service work and farms.

## Show lines
Bred to match the written standard. Many are calmer and heavier, but they are still true to their breed and need exercise.

## Regional lines
German Shepherds have West German, Czech, East German and American lines. Labradors have a stocky English type and a lean American one.

## How to check a line
- Ask for the pedigree and look at three generations
- Look for working titles, show titles and health results, not only names
- Meet the parents, and if possible an adult from an earlier litter
- Be careful with words such as “teacup”, “imperial” or “rare”. They are used to sell, and are not lines`},
{id:'protect',title:'Do you need a protection dog, or just a dog that barks?',topic:'Training',breeds:'Boerboel, Rottweiler, German Shepherd, Dobermann, Cane Corso, Belgian Malinois',date:'2026-12-28',pic:'dog:rottie',intro:'Most homes need a confident dog that warns early. Very few need one that is trained to bite.',body:`## Three different jobs
- A watchdog sees something and barks. Many small dogs are excellent at it.
- A guard dog has the size and presence to make someone think twice.
- A protection dog is trained to act, and to stop, on command. It needs a skilled handler for life.

## Choose the dog
Look for steady parents that accept a guest their owner welcomes. Fear is not courage. Ask for hip and elbow results, and for heart tests in Dobermanns.

## Raise the dog
Introduce people, children, traffic and visitors early. Train every day. Let it live with the family, because a dog protects what it belongs to.

## Secure the property
Good fences, a lockable gate, a warning sign and a separate area for when friends or workers visit protect everybody, including your dog.`},
{id:'registered',title:'What registered really means, and how to check it',topic:'Puppies',breeds:'',date:'2026-12-27',pic:'dog:golden',intro:'Papers prove who the parents are. They do not prove that the puppy is healthy or well raised, so check both.',body:`A registered puppy has been recorded by a registry, such as the Kennel Union of Southern Africa (KUSA) or a recognised breed society. Its parents and ancestors are on record.

## Ask for these
- The name of the registry and the litter or puppy number
- The registration certificate, or a written date for when it will come
- The microchip number, matched to the puppy in front of you
- A pedigree, if you plan to show or breed

## Check them yourself
Contact the registry with the number. A real breeder will not mind.

## What papers cannot tell you
Ask separately for health tests, vaccination records and a visit. See the mother, and see how the puppies live.

## Breeding rights
Some puppies are sold as pets only. That is fair, if you were told before you paid and it is in writing.`},
{id:'fireworks',title:'Help your dog through New Year’s fireworks',topic:'Health',breeds:'',date:'2026-12-30',pic:'dog:beagle',intro:'Fireworks send many dogs running. A little preparation in the afternoon makes the night safer.',body:`## Before dark
- Walk your dog in daylight and feed an early supper.
- Bring your dog inside, even one that always sleeps out. Frightened dogs go through fences and windows.
- Check that the collar tag has your current number, and that your details are up to date with the microchip company.

## During the noise
Close curtains and leave a radio or television on. Set up a den: a covered cage with the door open, or a corner with blankets. Stay close and stay calm. Comforting a scared dog does not teach it to be scared.

## Do not
- Tie your dog up. A panicked dog can strangle itself.
- Give human sedatives or painkillers. Many are poisonous to dogs.

If your dog panics every year, speak to your vet weeks ahead. There are safe medicines, but they must be prescribed for your dog.`},
{id:'ticks',title:'Ticks and biliary: what every owner should know',topic:'Health',breeds:'',date:'2026-12-29',pic:'art:box:#c9281f:TICK + FLEA',intro:'Tick bite fever, or biliary, is common in South Africa and can kill a healthy dog within days.',body:`Biliary is caused by a parasite that ticks pass on as they feed. It destroys red blood cells, so the dog becomes anaemic.

## Signs to act on
- Tired, weak or not eating
- Pale or yellow gums
- Dark red or brown urine
- Fever or fast breathing

These need a vet the same day. Do not wait to see if it passes, and do not try to treat it at home.

## Prevention
Use a tick treatment matched to your dog’s weight, all year if you live in a tick area. Repeat it on the day the label says, not when you next see a tick. Check ears, armpits, between toes and under the tail after walks.

Keep grass short around kennels and wash bedding often. Remove a tick by gripping it close to the skin and pulling straight out.`},
{id:'heat',title:'Keeping dogs cool in hot weather',topic:'Health',breeds:'French Bulldog, Pug, English Bulldog, Boston Terrier, Boxer',date:'2026-12-27',pic:'dog:frenchie',intro:'Dogs cool themselves mostly by panting. Flat-faced, overweight and heavy-coated dogs struggle first.',body:`Walk early or late. If the paving is too hot for the back of your hand, it is too hot for paws. Never leave a dog in a parked car, even in the shade with the windows open.

## At the kennel
Face the door away from the afternoon sun and make sure there is shade all day, not only at noon. Give more than one bowl of water, in case one tips. A raised bed lets air move underneath.

## Heatstroke
Heavy panting, drooling, stumbling, vomiting or collapse are an emergency. Move the dog to shade, wet it with cool water, keep air moving over it, and leave for the vet at once. Phone ahead on the way.`},
{id:'boerboel',title:'Boerboel: is South Africa’s farm dog right for you?',topic:'Breeds',breeds:'Boerboel',date:'2026-12-26',pic:'dog:boerboel',intro:'Steady, devoted and very strong. A wonderful dog for the right home, and too much for the wrong one.',body:`The Boerboel was bred on South African farms to guard the homestead and live alongside the family. It bonds closely with its people and takes its job seriously.

## What to expect
Adults commonly weigh from about 50 kg to well over 70 kg. The short coat is easy to care for. Food, medicine and cages all cost more at this size.

## Suits you if
- You have a securely fenced property and time every day
- You have owned dogs before
- You will train and socialise from the first week home

## Questions for the breeder
Ask to see hip and elbow results for both parents, and spend time with the mother. A sound Boerboel is calm around people its owner welcomes.

Feed a large-breed puppy food. Growing too fast is hard on big joints.`},
{id:'ridgeback',title:'Rhodesian Ridgeback: the runner with a stripe',topic:'Breeds',breeds:'Rhodesian Ridgeback',date:'2026-12-23',pic:'dog:ridge',intro:'A hound developed in Southern Africa, known for the ridge of hair growing the wrong way along its back.',body:`Ridgebacks were used to track and hold large game. Today they are athletic, dignified family dogs that need a proper run most days.

They are clever but independent. Short, fair training sessions work better than drilling. A high fence is wise, because they jump and love to chase.

## Health questions
Ask the breeder about hip and elbow checks, and about dermoid sinus. This is a skin defect of the breed that a vet can feel for in young puppies.

A Ridgeback is a good match for runners, hikers and patient owners, and a poor one for a small garden and long days alone.`},
{id:'choose',title:'How to choose a breed that fits your life',topic:'Breeds',breeds:'',date:'2026-12-20',pic:'dog:golden',intro:'Start with your days, not with a photo. The best match is the dog whose needs you can meet on a tired Tuesday.',body:`## Time
Herding and working breeds need training and exercise every day. Without it they invent jobs, such as digging up the garden. Many toy and companion breeds are happy with short walks and company.

## Space
A big calm dog can live in less space than a small busy one. Security matters more than size: check fences and gates first.

## Coat
Low-shedding coats such as the Poodle’s need regular grooming. Short coats shed all year. No breed is completely free of allergens.

## Cost
Plan for food, tick and worm control, vaccinations, grooming and an emergency fund. Big dogs cost more in all of them.

Use our breed list to compare sizes and groups, then ask us which breeders we would introduce you to.`},
{id:'firstweek',title:'Your puppy’s first week at home',topic:'Puppies',breeds:'',date:'2026-12-18',pic:'dog:choc',intro:'Quiet, routine and plenty of sleep matter more than toys.',body:`## Day one
Let your puppy explore one room and the toilet spot. Keep visitors for later. Feed the same food the breeder used, at the same times.

## Nights
Put the cage beside your bed for the first nights. Expect one or two trips outside. Keep them short and boring.

## House training
Go out after every sleep, meal and game, and praise at the right spot. Clean accidents without scolding.

## First vet visit
Book one within a few days. Take the vaccination card, and ask when your puppy may safely walk where other dogs go. Until then, carry it to see traffic, people and sounds.

Puppies sleep up to 18 hours or more a day. A wild, biting puppy is often a tired one.`},
{id:'cage',title:'Cage training without tears',topic:'Training',breeds:'',date:'2026-12-15',pic:'art:crate',intro:'A cage should be a bedroom, never a punishment. Go slowly and most dogs choose it themselves.',body:`## Get the size right
Your dog must be able to stand, turn around and stretch out. For a puppy, use a divider so the sleeping area is not large enough to use as a toilet.

## Step by step
- Leave the door open and drop treats inside.
- Feed meals in the cage, still open.
- Close the door while your dog eats, then open it.
- Add a minute at a time, then short absences.

## Limits
Young puppies cannot hold on for long. As a rough guide, allow one hour for each month of age, and no dog should spend its whole day in a cage. If your dog drools, howls or hurts itself trying to get out, stop and ask a behaviourist.`},
{id:'food',title:'Changing your dog’s food without an upset stomach',topic:'Food',breeds:'',date:'2026-12-12',pic:'art:bag:#7a4524:ADULT',intro:'Take a week, and mix a little more of the new food in each time.',body:`- Days 1 and 2: a quarter new food
- Days 3 and 4: half and half
- Days 5 and 6: three quarters new food
- Day 7: all new food

Slow down if stools turn soft. Stop and see a vet if there is vomiting, blood, or diarrhoea that lasts more than a day. Puppies should be seen the same day.

## Choosing
Look for the word “complete” and the right life stage on the bag. Large-breed puppies need food made for them. Weigh meals on a kitchen scale, because a cup is easy to overfill, and count treats as part of the day’s food.`},
{id:'papers',title:'Read a puppy’s papers like a breeder',topic:'Puppies',breeds:'',date:'2026-12-08',pic:'dog:gsd',intro:'Five minutes with the paperwork can save you from a scam or a sick puppy.',body:`## Vaccination card
It should have the puppy’s description, dates, vaccine stickers and a vet’s signature or stamp. A list written on plain paper is not a card.

## Microchip
Ask for the puppy to be scanned in front of you, and match the number to the card and any registration.

## Registration
For a pedigree puppy, the papers name the kennel union. Contact that union yourself to confirm them. Registration records parentage. It does not guarantee health.

## Walk away if
- You may not visit, or only meet in a parking lot
- The price drops if you pay today
- The photos turn up elsewhere online
- The puppy is younger than eight weeks`},
{id:'toilet',title:'Toilet training that sticks',topic:'Training',breeds:'',date:'2026-12-05',pic:'dog:jack',intro:'Most puppies learn within a few months. Timing and praise do nearly all the work.',body:`## The routine
Take your puppy to the same spot after waking, eating, drinking and playing, and last thing at night. Stand still, wait, and praise the moment it finishes. A treat within a second or two teaches far more than one at the door.

## When there is an accident
Clean it with an enzyme cleaner, because ordinary soap leaves a smell only your dog notices. Never rub a nose in it or shout. Your puppy will learn to hide from you, not to go outside.

## If it stalls
- Go back to more frequent trips for a week
- Limit the rooms your puppy can wander into
- See a vet if a trained dog starts again, strains, or drinks far more than usual`},
{id:'lead',title:'Stop your dog pulling on the lead',topic:'Training',breeds:'',date:'2026-12-03',pic:'dog:collie',intro:'Dogs pull because it works. Make it stop working, and make walking beside you worth it.',body:`- Start indoors, where nothing is exciting.
- Reward your dog beside your leg, every few steps.
- When the lead goes tight, stop. Move only once it is loose.
- Change direction often, and praise your dog for coming with you.

Use a well-fitted harness while you teach. Avoid choke and prong collars, which can hurt the neck and make a worried dog worse.

Five calm minutes, twice a day, beats one long battle. Let your dog sniff too: it is the best part of the walk.`},
{id:'bark',title:'Why your dog barks, and what helps',topic:'Behaviour',breeds:'',date:'2026-12-01',pic:'dog:rottie',intro:'Barking is a message. Find the reason first and the cure is usually simple.',body:`## At the gate
Your dog sees people leave after it barks, so it believes barking works. Block the view, call your dog in and reward it for coming.

## When left alone
Barking, scratching doors and wet patches within minutes of you leaving point to distress, not naughtiness. Build up absences slowly, and ask a vet or behaviourist for help.

## From boredom
Give a real walk, food puzzles and something safe to chew. A dog that sleeps after exercise is a quiet neighbour.

Shouting sounds like joining in. Shock collars stop the sound and leave the fear.`},
{id:'chew',title:'Saving your shoes from a chewing dog',topic:'Behaviour',breeds:'',date:'2026-11-28',pic:'dog:choc',intro:'Puppies chew because teething hurts. Adults chew because they are bored, anxious or enjoy it.',body:`Put away what matters, and offer something better. When your dog has the wrong thing, swap it for a treat or toy. Chasing turns it into a game.

## Safe chews
- Rubber toys, stuffed with food and frozen for teething
- Chews with some give when you press them with a thumbnail

## Not safe
- Cooked bones, which splinter
- Stones and very hard chews, which break teeth
- Anything small enough to swallow whole

A dog that swallows a sock, corn cob or toy may have a blockage. Phone your vet before you see signs.`},
{id:'groom',title:'Grooming at home, coat by coat',topic:'Grooming',breeds:'Miniature Poodle, Yorkshire Terrier, Golden Retriever, German Shepherd',date:'2026-11-25',pic:'dog:poodle',intro:'A few minutes a week keeps skin healthy, and lets you find ticks and lumps early.',body:`- Short coats: a rubber brush once a week
- Double coats: an undercoat rake twice a week, more when shedding. Do not shave them, because the coat also protects from sun and heat
- Long and silky coats: comb most days, down to the skin
- Curly coats: comb most days, and clip every six to eight weeks

## Bathing
Every month or two suits most dogs. Use dog shampoo, because ours is wrong for their skin. Rinse twice.

## Nails and ears
If you hear nails on the floor, they are too long. Trim a little at a time and stay clear of the pink quick. Look in ears weekly. A smell, redness or head shaking needs a vet.`},
{id:'teeth',title:'Dog teeth: five minutes that save an operation',topic:'Health',breeds:'',date:'2026-11-22',pic:'art:box:#2f7f86:DENTAL',intro:'Gum disease is one of the commonest problems in adult dogs, and brushing is the best way to prevent it.',body:`Use a dog toothbrush and dog toothpaste. Human toothpaste can contain xylitol, which is poisonous to dogs.

## Getting started
- Days 1 to 3: let your dog lick the paste from your finger
- Days 4 to 7: rub the outer teeth with your finger
- After that: brush the outside of the top teeth, a few seconds at first

Daily is best. Dental chews help a little but do not replace a brush.

See a vet for very bad breath, bleeding gums, dropped food or a swollen face.`},
{id:'senior',title:'Caring for an older dog',topic:'Older dogs',breeds:'',date:'2026-11-18',pic:'dog:golden',intro:'Big breeds are senior from about seven, small ones from about ten. Slowing down is often pain, and pain can be treated.',body:`## Make life easier
- Put rugs on slippery floors
- Use a ramp for the car and a thick bed away from draughts
- Take two short walks instead of one long one
- Lift food and water bowls for tall dogs with stiff necks

## Watch and tell your vet
Drinking more, losing weight, new lumps, bad breath, stiffness after rest, getting lost at home or night-time pacing. A check-up every six months finds trouble early.

Keep your dog slim. It is the kindest thing you can do for old joints. Never give human painkillers.`},
{id:'sterilise',title:'Should you sterilise your dog?',topic:'Health',breeds:'',date:'2026-11-14',pic:'dog:husky',intro:'For most family dogs, yes. The question for your vet is when.',body:`## The benefits
Sterilising prevents unwanted litters and pyometra, a womb infection that kills. It lowers the risk of mammary tumours in females when done early, and prevents testicular cancer in males.

## Timing
Small breeds are often done at around six months. Large breeds may benefit from waiting until they have finished growing. Your vet will weigh this up for your dog.

## Afterwards
Expect about ten to fourteen quiet days with a cone or body suit. Sterilised dogs need less food, so weigh your dog monthly and adjust.

Breeding is a serious commitment: health tests, a good match, money for an emergency caesarean, and homes for every puppy.`},
{id:'abroad',title:'Moving a dog to another country: a calm plan',topic:'Travel',breeds:'',date:'2026-12-30',pic:'art:carrier:#c9281f',intro:'The flight is one day. The paperwork can take half a year, so begin with the rules and work backwards.',body:`## Start with the arrival country
Its government decides the vaccinations, tests, permits, minimum age and quarantine. Read its own page, not only a blog. Check whether your breed is allowed, and whether the airline will carry it.

## Do things in the right order
- Microchip first. Many countries do not accept a rabies vaccination given before the chip.
- Then the rabies vaccination, and any blood test after the waiting time.
- Then permits, and the final vet visit a few days before the flight.

## Help your dog feel at home in the crate
Bring the crate home weeks early. Feed meals in it, then close the door for longer and longer. Sedation can be dangerous in the air, so never give any without a vet’s advice.

## On the day
Give a light meal some hours before, a good walk and a full water dish. Fix copies of the papers to the crate and keep a set with you.

Think hard before flying a flat-faced, elderly or unwell dog. Sometimes the kindest choice is a different route or a later date.`}];
