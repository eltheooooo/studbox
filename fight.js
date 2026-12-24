// Battle data for every character, keyed by image name.
// ATK: hidden attack stat (life = (rarity budget - attack) x 2, as on the first card version).
// MOVES: [basic FR, basic EN, special FR, special EN, special type]
// special types: burst (big hit), multi (3 hits), drain (hit + heal), heal, shield, stun, poison, buff
const ATK={
soap:5,coton:4,papier:2,pansement:3,rasoir:9,dentifrice:5,tournevis:8,brosse:7,brossewc2:7,parfum:6,gel:5,rasoirelec:10,brosseelec:8,brossecheveux:6,sechecheveux:9,serviette:1,peigne:8,deodorant:9,ventouse:11,coupeongles:11,pince:9,lavabo:4,eponge:2,toilettes:7,canard:9,crotte:13,shampoing:5,thermometre:7,pesepersonne:3,pommeau:12,baignoire:4,pincecheveux:9,desodorisant:6,peignoir:2,vernis:7,rougealevres:8,panierlinge:1,dentier:14,mousseraser:4,fleurdouche:3,ferlisser:12,mouchoirs:2,bainbouche:6,medicament:7,miroir:9,machinelaver:11,bonnetdouche:4,bouillotte:4,tapisbain:1,ganttoilette:3,etendoir:3,bougie:10,cremevisage:5,pincelinge:7,sirop:5,masquetissu:6,
perenoel:14,renne:17,merenoel:10,boulenoel:8,guirlande:7,moufle:3,chaussette:4,bouleneige:9,mandarine:6,papiercadeau:5,echarpe:2,sucreorge:10,chocolatchaud:4,pullnoel:2,clochette:9,buche:3,petard:12,calendrier:6,cadeau:5,bonnetnoel:7,couronne:6,cassenoisette:12,luge:10,patin:13,maisonepices:3,hotte:4,lettre:5,flocon:13,bonhommeneige:7,traineau:11,sapin:9,yeti:15,sable:12,pommepin:11,buchebois:1,pelleneige:10,verrelait:3,lutin:14,pingouin:10,ourspolaire:8,bouleaneige:5};
const PTS={bath:[10,12,14,16,18,20,25],xmas:[12,14,16,18,20,22,28]};
const MOVES={
soap:["Glissade","Slide","Tempête de bulles","Bubble storm","multi"],
coton:["Coup de coton","Swab jab","Curage d'oreille","Ear clean","stun"],
papier:["Rouleau compresseur","Steamroll","Déroulé infini","Endless unroll","shield"],
pansement:["Collage","Stick on","Arrachage","Rip off","drain"],
rasoir:["Coupe nette","Clean cut","Triple lame","Triple blade","multi"],
dentifrice:["Giclée","Squirt","Pression maximale","Max pressure","burst"],
tournevis:["Vissage","Screw in","Dévissage total","Full unscrew","burst"],
brosse:["Brossage","Scrub","Boost au fluor","Fluoride boost","buff"],
brossewc2:["Récurage","Scour","Plongée dans la cuvette","Bowl dive","poison"],
parfum:["Pschitt","Spritz","Nuage enivrant","Heady cloud","stun"],
gel:["Mousse glissante","Slippery lather","Douche froide","Cold shower","stun"],
rasoirelec:["Bourdonnement","Buzz","Tondeuse folle","Mad trimmer","multi"],
brosseelec:["Vibration","Vibrate","Turbo 2 minutes","2-minute turbo","buff"],
brossecheveux:["Démêlage","Detangle","Cheveux électriques","Static hair","stun"],
sechecheveux:["Air chaud","Hot air","Tornade brûlante","Scorching gust","burst"],
serviette:["Coup de serviette","Towel snap","Enroulement douillet","Cosy wrap","heal"],
peigne:["Ratissage","Rake","Dents de scie","Saw teeth","drain"],
deodorant:["Vaporisation","Spray","48 heures","48 hours","shield"],
ventouse:["Succion","Suction","Débouchage","Unclog","drain"],
coupeongles:["Clac","Clip","Rognure surprise","Surprise clipping","burst"],
pince:["Pinçon","Pinch","Épilation express","Express pluck","drain"],
lavabo:["Éclaboussure","Splash","Robinet ouvert","Open tap","heal"],
eponge:["Essorage","Wring","Absorption","Soak up","drain"],
toilettes:["Claque de couvercle","Lid slam","Chasse d'eau royale","Royal flush","burst"],
canard:["Coin-coin","Quack","Raz-de-marée","Tidal wave","burst"],
crotte:["Odeur","Stink","Nuée de mouches","Fly swarm","poison"],
shampoing:["Mousse","Lather","Rincer, répéter","Rinse and repeat","multi"],
thermometre:["Prise de température","Temp check","Fièvre","Fever","poison"],
pesepersonne:["Pesée","Weigh-in","Le verdict","The verdict","burst"],
pommeau:["Jet","Spray","Eau glacée","Ice-cold water","stun"],
baignoire:["Vague","Wave","Bain moussant","Bubble bath","heal"],
pincecheveux:["Morsure","Bite","Mâchoire d'acier","Steel jaw","stun"],
desodorisant:["Bouffée de lavande","Lavender puff","Brume tenace","Lingering mist","poison"],
peignoir:["Coup de ceinture","Belt whip","Câlin moelleux","Fluffy hug","heal"],
vernis:["Coup de pinceau","Brush stroke","Couche brillante","Glossy coat","shield"],
rougealevres:["Bisou","Smooch","Marque indélébile","Permanent mark","poison"],
panierlinge:["Linge sale","Dirty laundry","Avalanche de chaussettes","Sock avalanche","multi"],
dentier:["Croc","Chomp","Fou rire","Laughing fit","drain"],
mousseraser:["Pschhh","Foam blast","Montagne de mousse","Foam mountain","shield"],
fleurdouche:["Frottement","Scrub","Nuée de bulles","Bubble swarm","multi"],
ferlisser:["Pince brûlante","Hot clamp","Lissage extrême","Extreme flatten","burst"],
mouchoirs:["Mouchage","Blow","La boîte entière","The whole box","heal"],
bainbouche:["Gargarisme","Gargle","Fraîcheur extrême","Mint blast","stun"],
medicament:["Comprimé","Pill","Double dose","Double dose","heal"],
miroir:["Reflet","Glare","Effet miroir","Mirror effect","shield"],
machinelaver:["Tambour","Drum spin","Essorage 1400 tours","1400 rpm spin","multi"],
bonnetdouche:["Élastique","Snap band","Imperméable","Waterproof","shield"],
bouillotte:["Brûlure","Scald","Câlin bouillant","Boiling hug","heal"],
tapisbain:["Croche-pied","Trip","Tapis volant","Flying rug","stun"],
ganttoilette:["Frottage","Rub","Derrière les oreilles","Behind the ears","drain"],
etendoir:["Dépliage","Unfold","Piège à linge","Laundry trap","stun"],
bougie:["Flamme","Flame","Cire brûlante","Hot wax","poison"],
cremevisage:["Hydratation","Moisturize","Cure de jouvence","Youth cure","heal"],
pincelinge:["Pince","Clip","Prise d'acier","Iron grip","stun"],
sirop:["Cuillère","Spoonful","Goût cerise","Cherry taste","heal"],
masquetissu:["Masque","Mask","Regard terrifiant","Terrifying stare","stun"],
perenoel:["Ho ho ho","Ho ho ho","Hotte magique","Magic sack","multi"],
renne:["Coup de bois","Antler bash","Nez rouge","Red nose","stun"],
merenoel:["Rouleau à pâtisserie","Rolling pin","Fournée de biscuits","Cookie batch","heal"],
boulenoel:["Roulade","Roll","Éclat de verre","Glass shatter","burst"],
guirlande:["Clignotement","Blink","Court-circuit","Short circuit","stun"],
moufle:["Coup de moufle","Mitten punch","Chaleur douce","Cosy warmth","heal"],
chaussette:["Coup de chaussette","Sock whip","Surprise au fond","Surprise inside","drain"],
bouleneige:["En pleine face","Face hit","Avalanche","Avalanche","multi"],
mandarine:["Pépin","Pip shot","Jus acide","Acid juice","poison"],
papiercadeau:["Coupure","Paper cut","Emballage","Gift wrap","stun"],
echarpe:["Fouettée","Lash","Étreinte serrée","Tight hug","drain"],
sucreorge:["Crochet","Hook","Coup de sucre","Sugar rush","buff"],
chocolatchaud:["Éclaboussure","Splash","Chocolat brûlant","Scalding cocoa","poison"],
pullnoel:["Laine qui gratte","Itchy wool","Col roulé","Turtleneck","shield"],
clochette:["Ding","Ding","Carillon assourdissant","Deafening chime","stun"],
buche:["Glaçage","Frosting","Crème au beurre","Buttercream","heal"],
petard:["Pétard","Pop","Grosse explosion","Big bang","burst"],
calendrier:["Petite porte","Little door","24 surprises","24 surprises","multi"],
cadeau:["Coup de ruban","Ribbon lash","Pas des chaussettes","Not socks","burst"],
bonnetnoel:["Pompon","Pompom","Sur les yeux","Over the eyes","stun"],
couronne:["Houx piquant","Prickly holly","Porte close","Closed door","shield"],
cassenoisette:["Craquage","Crack","Garde royale","Royal guard","shield"],
luge:["Descente","Downhill","Sans freins","No brakes","burst"],
patin:["Lame","Blade","Triple axel","Triple axel","multi"],
maisonepices:["Tir de bonbon","Candy shot","Murs de glaçage","Icing walls","shield"],
hotte:["Coup de sac","Sack swing","Pluie de cadeaux","Gift rain","multi"],
lettre:["Coup de papier","Paper slap","Liste de souhaits","Wish list","heal"],
flocon:["Éclat de glace","Ice shard","Gel total","Deep freeze","stun"],
bonhommeneige:["Boule de neige","Snowball","Cœur froid","Cold heart","drain"],
traineau:["Charge","Ram","Décollage","Lift-off","burst"],
sapin:["Aiguilles","Needles","Étoile filante","Shooting star","burst"],
yeti:["Coup de patte","Paw swipe","Rugissement des cimes","Peak roar","stun"],
sable:["Miettes","Crumbs","Morceau croqué","Bitten piece","drain"],
pommepin:["Chute","Drop","Pluie de pommes de pin","Cone shower","multi"],
buchebois:["Écharde","Splinter","Coin du feu","Fireside","heal"],
pelleneige:["Pelletée","Shovelful","Retour de neige","Snow throwback","burst"],
verrelait:["Lait tiède","Lukewarm milk","Trempette","Dunk","heal"],
lutin:["Coup de marteau","Hammer tap","Atelier express","Workshop rush","buff"],
pingouin:["Glissade sur le ventre","Belly slide","Banquise","Ice floe","shield"],
ourspolaire:["Câlin","Bear hug","Câlin écrasant","Crushing hug","drain"],
bouleaneige:["Secousse","Shake","Tempête dans le globe","Globe storm","stun"]};

// Bricolage set
PTS.brico=[10,12,14,16,18,20,25];
Object.assign(ATK,{clou:8,vis:6,boulon:4,ecrou:3,rondelle:1,cheville:2,punaise:9,agrafe:7,crochet:5,charniere:3});
Object.assign(MOVES,{
clou:["Pointe","Jab","Enfoncement","Drive in","burst"],
vis:["Vrille","Twist","Vissage express","Speed screw","multi"],
boulon:["Coup de tête","Headbutt","Serrage à bloc","Full tighten","shield"],
ecrou:["Roulade","Roll","Contre-écrou","Lock nut","stun"],
rondelle:["Lancer de disque","Disc throw","Ricochet","Ricochet","burst"],
cheville:["Expansion","Expand","Tient le mur","Holds the wall","heal"],
punaise:["Piqûre","Prick","Sous le pied","Underfoot","stun"],
agrafe:["Agrafage","Staple","Rafale d'agrafes","Staple burst","multi"],
crochet:["Accroche","Snag","Hameçon","Fishhook","drain"],
charniere:["Claque de porte","Door slam","Grincement","Unbearable creak","poison"]});
Object.assign(ATK,{marteau:9,cleplate:6,cleallen:5,lime:7,spatule:4,papierverre:3,ruban:1,pinceau:2,metre:4});
Object.assign(MOVES,{
marteau:["Coup de marteau","Hammer blow","Coup de masse","Sledge strike","burst"],
cleplate:["Serrage","Wrench","Clé de bras","Arm lock","stun"],
cleallen:["Coup d'angle","Corner hit","Six pans","Six sides","multi"],
lime:["Limage","File","Râpe à fond","Full rasp","drain"],
spatule:["Raclage","Scrape","Enduit épais","Thick filler","shield"],
papierverre:["Ponçage","Sand","Grain 40","40 grit","poison"],
ruban:["Collage","Tape","Emballage complet","Full wrap","stun"],
pinceau:["Coup de pinceau","Brush stroke","Couche fraîche","Fresh coat","heal"],
metre:["Coup de mètre","Tape snap","Retour éclair","Snapback","burst"]});
// Bricolage set: uncommon tools
Object.assign(ATK,{cleamolette:7,pinceuniv:6,pincecoupante:8,tenaille:5,cutter:10,scie:9,niveau:3,equerre:4,burin:9,maillet:6,rabot:5,serrejoint:4,piedbiche:8,tubecolle:2,rouleau:3});
Object.assign(MOVES,{
cleamolette:["Coup de clé","Wrench whack","Réglage parfait","Perfect fit","buff"],
pinceuniv:["Pincement","Pinch","Prise ferme","Firm grip","stun"],
pincecoupante:["Coupe","Snip","Coupe-fil","Wire cutter","burst"],
tenaille:["Arrachage","Yank","Arrache-clou","Nail puller","drain"],
cutter:["Entaille","Slash","Lame neuve","Fresh blade","burst"],
scie:["Coup de scie","Saw cut","Va-et-vient","Back and forth","multi"],
niveau:["Coup de règle","Ruler tap","Remise à niveau","Level up","heal"],
equerre:["Coup droit","Straight hit","Angle parfait","Perfect angle","shield"],
burin:["Ciselage","Chisel","Taille directe","Deep cut","burst"],
maillet:["Coup de maillet","Mallet bonk","Coup sourd","Dull thud","stun"],
rabot:["Rabotage","Plane","Copeaux volants","Flying shavings","multi"],
serrejoint:["Serrage","Clamp","Étau humain","Human vice","stun"],
piedbiche:["Levier","Lever","Effraction","Break-in","burst"],
tubecolle:["Goutte de colle","Glue drop","Colle forte","Super glue","poison"],
rouleau:["Coup de rouleau","Roller bump","Deux couches","Two coats","heal"]});
// Bricolage set: rare items
Object.assign(ATK,{potpeinture:6,bacpeinture:4,bombe:10,silicone:7,collechaude:9,rallonge:5,seau:3,etau:8,casque:2});
Object.assign(MOVES,{
potpeinture:["Éclaboussure","Splash","Pot renversé","Spilled can","poison"],
bacpeinture:["Coup de bac","Tray slap","Bain de peinture","Paint bath","stun"],
bombe:["Pschitt","Spritz","Graffiti géant","Giant graffiti","multi"],
silicone:["Cordon","Bead","Joint étanche","Watertight seal","shield"],
collechaude:["Goutte brûlante","Hot drop","Colle fondue","Molten glue","burst"],
rallonge:["Coup de fil","Cord whip","Court-circuit","Short circuit","stun"],
seau:["Coup de seau","Bucket bash","Mortier frais","Fresh mortar","heal"],
etau:["Serrage","Squeeze","Mâchoires d'acier","Steel jaws","drain"],
casque:["Coup de casque","Helmet butt","Sécurité avant tout","Safety first","shield"]});
// Bricolage set: super rare power tools
Object.assign(ATK,{perceuse:10,visseuse:8,ponceuse:5,sauteuse:12,decapeur:9});
Object.assign(MOVES,{
perceuse:["Perçage","Drill","Mèche béton","Masonry bit","buff"],
visseuse:["Vissage rapide","Quick drive","Frappe à chocs","Impact blows","multi"],
ponceuse:["Ponçage orbital","Orbital sand","Nuage de poussière","Dust cloud","stun"],
sauteuse:["Découpe","Cut","Coupe en courbe","Curve cut","burst"],
decapeur:["Souffle chaud","Hot blast","Air à 600 °C","600 °C air","poison"]});
// Bricolage set: epic items
Object.assign(ATK,{meuleuse:13,escabeau:4,etabli:6,compresseur:10});
Object.assign(MOVES,{
meuleuse:["Disque","Grind","Gerbe d'étincelles","Spark shower","multi"],
escabeau:["Coup de marche","Step kick","Vue d'en haut","High ground","buff"],
etabli:["Coup de plateau","Bench slam","Atelier complet","Full workshop","shield"],
compresseur:["Jet d'air","Air jet","Surpression","Overpressure","burst"]});
// Bricolage set: legendary machines
Object.assign(ATK,{tronconneuse:15,betonniere:7});
Object.assign(MOVES,{
tronconneuse:["Coup de chaîne","Chain swipe","Plein régime","Full throttle","multi"],
betonniere:["Coup de cuve","Drum bash","Prise du béton","Concrete set","stun"]});
// Bricolage set: mythic toolbox
Object.assign(ATK,{caisseoutils:14});
Object.assign(MOVES,{caisseoutils:["Coup de caisse","Box slam","Grand déballage","Grand unpacking","burst"]});
