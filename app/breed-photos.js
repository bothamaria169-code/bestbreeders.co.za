/* Photos: breed page name -> [author, licence, licence link, photo page]. Pictures go in photos/<name>.webp */
const BPHOTO=Object.fromEntries('border-collie pug samoyed beagle pembroke-welsh-corgi german-shepherd golden-retriever cavalier-king-charles-spaniel labrador-retriever dobermann siberian-husky french-bulldog afghan-hound yorkshire-terrier chihuahua jack-russell-terrier american-bully dachshund australian-shepherd'.split(' ').map(k=>[k,['Unsplash','Unsplash licence','https://unsplash.com/license','']]));
/* Origin, height, weight and article: from Wikipedia, December 2026 */
const BFACT=Object.fromEntries(`
Boerboel|South Africa|55 to 66 cm||Boerboel
Rhodesian Ridgeback|Southern Africa|61 to 69 cm|32 to 36 kg|Rhodesian_Ridgeback
Brittany|France|47 to 51 cm||Brittany_Spaniel
American Cocker Spaniel|United States|||American_Cocker_Spaniel
English Cocker Spaniel|England|||English_Cocker_Spaniel
English Springer Spaniel|England|||English_Springer_Spaniel
Field Spaniel|England|||Field_Spaniel
Kooikerhondje|Netherlands|||Kooikerhondje
Lagotto Romagnolo|Italy|41 to 48 cm|11 to 16 kg|Lagotto_Romagnolo
Nova Scotia Duck Tolling Retriever|Canada|45 to 51 cm|17 to 23 kg|Nova_Scotia_Duck_Tolling_Retriever
Portuguese Water Dog|Portugal|43 to 57 cm|16 to 25 kg|Portuguese_Water_Dog
Sussex Spaniel|England|38 to 41 cm|20 to 23 kg|Sussex_Spaniel
Welsh Springer Spaniel|Wales|43 to 48 cm||Welsh_Springer_Spaniel
Bracco Italiano|Italy|55 to 67 cm|25 to 40 kg|Bracco_Italiano
Chesapeake Bay Retriever|United States|56 to 66 cm|30 to 45 kg|Chesapeake_Bay_Retriever
Clumber Spaniel|England|||Clumber_Spaniel
Curly Coated Retriever|England|||Curly-coated_Retriever
English Pointer|England|61 to 69 cm|20 to 34 kg|Pointer_(dog_breed)
English Setter|England|||English_Setter
Flat-Coated Retriever|England|56 to 62 cm|25 to 36 kg|Flat-coated_Retriever
German Shorthaired Pointer|Germany|58 to 66 cm||German_Shorthaired_Pointer
German Wirehaired Pointer|Germany|57 to 68 cm||German_Wirehaired_Pointer
Golden Retriever|Great Britain|51 to 61 cm|25 to 34 kg|Golden_Retriever
Gordon Setter|Scotland|58 to 69 cm|20 to 36 kg|Gordon_Setter
Hungarian Vizsla|Hungary|53 to 64 cm|18 to 30 kg|Vizsla
Irish Setter|Ireland|||Irish_Setter
Irish Water Spaniel|Ireland|||Irish_Water_Spaniel
Italian Spinone|Italy|58 to 70 cm|28 to 37 kg|Spinone_Italiano
Labrador Retriever|United Kingdom|54 to 57 cm|25 to 36 kg|Labrador_Retriever
Large Munsterlander|Germany|58 to 67 cm||Large_M%C3%BCnsterl%C3%A4nder
Weimaraner|Germany|57 to 70 cm|25 to 40 kg|Weimaraner
Dachshund|Germany|||Dachshund
Miniature Dachshund|Germany|||Dachshund
Petit Basset Griffon Vendéen|France|34 to 38 cm||Petit_Basset_Griffon_Vend%C3%A9en
Basenji|Democratic Republic of the Congo|40 to 43 cm|9.5 to 11 kg|Basenji
Basset Hound|France, developed in Britain|28 to 38 cm|20 to 34 kg|Basset_Hound
Beagle|England|33 to 41 cm|9.1 to 11 kg|Beagle
Harrier|United Kingdom|||Harrier_(dog_breed)
Norwegian Elkhound|Norway|||Norwegian_Elkhound
Pharaoh Hound|Malta|53 to 64 cm||Pharaoh_Hound
Portuguese Podengo|Portugal|||Portuguese_Podengo
Whippet|United Kingdom|44 to 51 cm|11 to 18 kg|Whippet
Afghan Hound|Afghanistan|61 to 73 cm|20 to 27 kg|Afghan_Hound
Azawakh|Mali, Niger and Burkina Faso|60 to 74 cm|15 to 25 kg|Azawakh
Bloodhound|Belgium, France and Britain|58 to 72 cm|40 to 54 kg|Bloodhound
Borzoi|Russia|68 to 85 cm|27 to 48 kg|Borzoi
Foxhound|England|58 to 64 cm||English_Foxhound
Grand Basset Griffon Vendéen|France|39 to 44 cm||Grand_Basset_Griffon_Vend%C3%A9en
Greyhound|England|||Greyhound
Ibizan Hound|Spain|60 to 72 cm||Ibizan_Hound
Irish Wolfhound|Ireland|71 to 86 cm|40 to 54 kg|Irish_Wolfhound
Otterhound|England|61 to 69 cm|36 to 52 kg|Otterhound
Saluki|Fertile Crescent|58 to 71 cm|18 to 27 kg|Saluki
Scottish Deerhound|Scotland|71 to 76 cm|36 to 45 kg|Scottish_Deerhound
Sloughi|North Africa|61 to 72 cm|18 to 28 kg|Sloughi
Shetland Sheepdog|Scotland|33 to 40 cm||Shetland_Sheepdog
Australian Cattle Dog|Australia|43 to 51 cm|15 to 22 kg|Australian_Cattle_Dog
Australian Kelpie|Australia|39 to 51 cm|13 to 19 kg|Australian_Kelpie
Border Collie|The border of England and Scotland|46 to 60 cm|12 to 25 kg|Border_Collie
Cardigan Welsh Corgi|Wales|||Cardigan_Welsh_Corgi
Finnish Lapphund|Finland|||Finnish_Lapphund
Hungarian Puli|Hungary|||Puli_dog
Hungarian Pumi|Hungary|40 to 45 cm|10 to 13 kg|Pumi_dog
Pembroke Welsh Corgi|Wales|25 to 30 cm|11 to 14 kg|Pembroke_Welsh_Corgi
Polish Lowland Sheepdog|Poland|||Polish_Lowland_Sheepdog
Swedish Vallhund|Sweden|||Swedish_Vallhund
Australian Shepherd|United States|46 to 58 cm|16 to 32 kg|Australian_Shepherd
Bearded Collie|Scotland|51 to 56 cm|18 to 27 kg|Bearded_Collie
Beauceron|France|61 to 70 cm||Beauceron
Belgian Malinois|Belgium|||Belgian_Shepherd#Malinois
Belgian Groenendael|Belgium|||Belgian_Shepherd#Groenendael
Belgian Tervuren|Belgium|||Belgian_Shepherd#Tervuren
Bouvier des Flandres|Belgium and France|59 to 68 cm|27 to 55 kg|Bouvier_des_Flandres
Briard|France|56 to 68 cm||Briard
German Shepherd|Germany|55 to 65 cm|22 to 40 kg|German_Shepherd
Komondor|Hungary|||Komondor
Old English Sheepdog|England|||Old_English_Sheepdog
Rough Collie|United Kingdom|51 to 61 cm||Rough_Collie
Smooth Collie|Scotland|||Smooth_Collie
White Swiss Shepherd|Switzerland|55 to 66 cm|25 to 40 kg|White_Swiss_Shepherd_Dog
Siberian Husky|Siberia|51 to 60 cm|16 to 27 kg|Siberian_Husky
Standard Schnauzer|Germany|45 to 50 cm|14 to 20 kg|Standard_Schnauzer
Akita|Japan, developed in the United States|||Akita_(dog_breed)
Alaskan Malamute|Alaska|58 to 64 cm||Alaskan_Malamute
Anatolian Shepherd|Turkey|||Kangal_Shepherd_Dog
Bernese Mountain Dog|Switzerland|58 to 70 cm|34 to 55 kg|Bernese_Mountain_Dog
Boxer|Germany|53 to 64 cm|25 to 32 kg|Boxer_(dog_breed)
Bullmastiff|England|61 to 69 cm|41 to 59 kg|Bullmastiff
Cane Corso|Italy|58 to 70 cm|40 to 50 kg|Cane_Corso
Caucasian Shepherd|Caucasus|||Caucasian_Shepherd_Dog
Dobermann|Germany|63 to 72 cm|32 to 45 kg|Dobermann
Dogo Argentino|Argentina|60 to 68 cm|40 to 48 kg|Dogo_Argentino
Dogue de Bordeaux|France|58 to 69 cm|45 to 68 kg|Dogue_de_Bordeaux
English Mastiff|United Kingdom|70 to 77 cm||English_Mastiff
Entlebucher Mountain Dog|Switzerland|||Entlebucher_Mountain_Dog
Giant Schnauzer|Germany|60 to 70 cm|35 to 47 kg|Giant_Schnauzer
Great Dane|Germany|72 to 90 cm||Great_Dane
Great Pyrenees|France and Spain|65 to 80 cm||Pyrenean_Mountain_Dog
Greater Swiss Mountain Dog|Switzerland|60 to 72 cm|36 to 64 kg|Greater_Swiss_Mountain_Dog
Hovawart|Germany|58 to 73 cm|30 to 50 kg|Hovawart
Leonberger|Germany|65 to 80 cm||Leonberger
Maremma Sheepdog|Italy|60 to 73 cm|30 to 45 kg|Maremmano-Abruzzese_Sheepdog
Neapolitan Mastiff|Italy|60 to 75 cm|50 to 70 kg|Neapolitan_Mastiff
Newfoundland|Newfoundland, Canada|66 to 71 cm|55 to 80 kg|Newfoundland_dog
Rottweiler|Germany|56 to 69 cm|35 to 60 kg|Rottweiler
Russian Black Terrier|Soviet Union (Russia)|||Black_Russian_Terrier
Saint Bernard|Switzerland|65 to 90 cm|54 to 82 kg|St._Bernard_(dog_breed)
Samoyed|Russia|46 to 56 cm||Samoyed_dog
Tibetan Mastiff|Tibetan Plateau|61 to 66 cm||Tibetan_Mastiff
Australian Terrier|Australia|||Australian_Terrier
Border Terrier|United Kingdom||5 to 7 kg|Border_Terrier
Cairn Terrier|Scotland|28 to 31 cm|6 to 7.5 kg|Cairn_Terrier
Cesky Terrier|Czech Republic|||Cesky_Terrier
Dandie Dinmont Terrier|Scotland|20 to 28 cm|8.2 to 11 kg|Dandie_Dinmont_Terrier
Jack Russell Terrier|United Kingdom|25 to 30 cm|5 to 6 kg|Jack_Russell_Terrier
Lakeland Terrier|United Kingdom|||Lakeland_Terrier
Miniature Bull Terrier|England|||Miniature_Bull_Terrier
Norfolk Terrier|Great Britain|25 to 30 cm|5 to 7 kg|Norfolk_Terrier
Norwich Terrier|East Anglia, England|24 to 26 cm|5 to 5.5 kg|Norwich_Terrier
Parson Russell Terrier|England|||Parson_Russell_Terrier
Scottish Terrier|Scotland||8 to 10 kg|Scottish_Terrier
Sealyham Terrier|Wales|||Sealyham_Terrier
Skye Terrier|Scotland||12 to 18 kg|Skye_Terrier
Toy Fox Terrier|United States|||Toy_Fox_Terrier
Welsh Terrier|Wales|||Welsh_Terrier
West Highland White Terrier|Scotland|25 to 28 cm|6.8 to 9.1 kg|West_Highland_White_Terrier
American Bully|United States|||American_Bully
American Staffordshire Terrier|United States|43 to 48 cm|23 to 36 kg|American_Staffordshire_Terrier
Bedlington Terrier|England|38 to 44 cm|7.7 to 10 kg|Bedlington_Terrier
Bull Terrier|England|||Bull_Terrier
Irish Terrier|Ireland|41 to 46 cm|11 to 12 kg|Irish_Terrier
Kerry Blue Terrier|Ireland|44 to 48 cm|10 to 15 kg|Kerry_Blue_Terrier
Smooth Fox Terrier|England|||Smooth_Fox_Terrier
Soft Coated Wheaten Terrier|Ireland|46 to 48 cm|18 to 20 kg|Soft-coated_Wheaten_Terrier
Staffordshire Bull Terrier|United Kingdom|36 to 41 cm|11 to 17 kg|Staffordshire_Bull_Terrier
Wire Fox Terrier|England|||Wire_Fox_Terrier
Airedale Terrier|England|56 to 61 cm|16 to 23 kg|Airedale_Terrier
Affenpinscher|Germany|25 to 30 cm|4 to 6 kg|Affenpinscher
Australian Silky Terrier|Australia|23 to 26 cm||Australian_Silky_Terrier
Bichon Frise||23 to 30 cm||Bichon_Fris%C3%A9
Biewer Terrier|Germany|18 to 28 cm|1.8 to 3.6 kg|Biewer_Terrier
Bolognese|Italy|25 to 30 cm|2.5 to 4 kg|Bolognese_(dog_breed)
Brussels Griffon|Belgium|||Griffon_Bruxellois
Cavalier King Charles Spaniel|United Kingdom||5.4 to 8 kg|Cavalier_King_Charles_Spaniel
Chihuahua|Mexico||1 to 3 kg|Chihuahua_(dog_breed)
Chinese Crested||||Chinese_Crested_Dog
Coton de Tulear|Madagascar|22 to 30 cm|3.5 to 6 kg|Coton_de_Tulear
English Toy Terrier|England|||English_Toy_Terrier_(Black_%26_Tan)
Havanese|Cuba|||Havanese_dog
Italian Greyhound|Italy|32 to 38 cm||Italian_Greyhound
Japanese Chin|Japan|||Japanese_Chin
King Charles Spaniel|England|23 to 28 cm|3.6 to 6.4 kg|King_Charles_Spaniel
Löwchen||28 to 36 cm|4.5 to 8.1 kg|L%C3%B6wchen
Maltese|Italy|20 to 25 cm|3 to 4 kg|Maltese_dog
Miniature Pinscher|Germany|25 to 30 cm|4 to 6 kg|Miniature_Pinscher
Papillon|Belgium and France||1.5 to 5 kg|Continental_Toy_Spaniel
Pekingese|China|||Pekingese
Pomeranian|Pomerania, now in Germany and Poland|||Pomeranian
Pug|China||6.3 to 8.2 kg|Pug
Russian Toy|Russia|||Russian_Toy
Toy Poodle|Germany or France|||Poodle
Yorkshire Terrier|Yorkshire, England|||Yorkshire_Terrier
Boston Terrier|United States|23 to 38 cm|3 to 11 kg|Boston_Terrier
French Bulldog|France|24 to 35 cm|8 to 14 kg|French_Bulldog
German Spitz|Germany|||German_Spitz
Lhasa Apso|Tibet|||Lhasa_Apso
Miniature Poodle|Germany or France|||Poodle
Miniature Schnauzer|Germany|30 to 35 cm|4 to 8 kg|Miniature_Schnauzer
Schipperke|Belgium|31 to 34 cm|3 to 9 kg|Schipperke
Shih Tzu|Tibet|||Shih_Tzu
Tibetan Spaniel|Tibet||4.1 to 6.8 kg|Tibetan_spaniel
Tibetan Terrier|Tibet|||Tibetan_Terrier
American Bulldog|United States|50 to 65 cm|27 to 52 kg|American_Bulldog
Canaan Dog|Israel|45 to 60 cm|18 to 25 kg|Canaan_Dog
Chow Chow|China|43 to 56 cm|16 to 41 kg|Chow_Chow
English Bulldog|England||23 to 25 kg|Bulldog
Eurasier|Germany|48 to 60 cm|18 to 32 kg|Eurasier
Japanese Spitz|Japan|||Japanese_Spitz
Keeshond|Netherlands|40 to 48 cm|15 to 20 kg|Keeshond
Shar Pei|China|44 to 51 cm|16 to 29 kg|Shar_Pei
Shiba Inu|Japan|35 to 41 cm|8 to 10 kg|Shiba_Inu
Dalmatian|Croatia|56 to 61 cm||Dalmatian_dog
Japanese Akita Inu|Japan|||Akita_(dog_breed)
Standard Poodle|Germany or France|||Poodle
Xoloitzcuintli|Mexico|||Xoloitzcuintle`.trim().split('\n').map(l=>{const[n,o,h,w,u]=l.split('|');return[n,{o,h,w,u}]}));
