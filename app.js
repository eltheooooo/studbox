{
/* ================= interface text ================= */
const T={fr:{
nShop:"Boutique",nColl:"Collection",nOdds:"Taux",nFight:"Combat",nTrade:"Échange",soon:"Disponible bientôt",soonT:"{n} arrive dans une prochaine mise à jour.",level:"Niveau",
heroT:"Des objets.<br>En briques.<br><em>Avec des yeux.</em>",heroP:"Le savon, le canard, le marteau… 152 objets du quotidien devenus des personnages à collectionner. Ouvre des boîtes, découvre leurs cartes et chasse les plus rares.",heroCta:"Ouvrir une boîte",heroCta2:"Ma collection",
fCards:"cartes à trouver",fRar:"raretés",fSets:"séries",
s1T:"Choisis ta boîte",s1P:"Une boîte par série. Chacune contient 5 cartes.",s2T:"Fais-la craquer",s2P:"Tape dessus jusqu'à ce qu'elle s'ouvre, puis retourne tes cartes une à une.",s3T:"Complète ta collection",s3P:"De la Commune à la Mythique : remplis ton classeur et gagne des bonus.",
shopT:"Les boîtes",shopP:"La dernière carte de chaque boîte est toujours Rare ou mieux.",
bath:"Salle de bain",bathS:"Série 1 · 55 cartes · 5 par boîte",xmas:"Noël",xmasS:"Événement limité · 41 cartes · 3 par boîte",brico:"Bricolage",bricoS:"Série 2 · 56 cartes · 5 par boîte",tagBath:"Série 1",tagXmas:"Événement",tagBrico:"Nouveau",
chase:"Les plus rares",open:"Ouvrir",owned:"{a} / {b}",
freeT:"Boîte gratuite",claim:"Récupérer",freeReady:"{n} boîte prête.",freeReadyP:"{n} boîtes prêtes.",freeNext:"Prochaine dans {t}.",freeInfo:"Une boîte Salle de bain offerte toutes les 2 minutes, jusqu'à 3 en réserve.",freeFull:"Ta réserve est pleine : ouvre-les !",
misT:"Défis du jour",mReset:"Nouveaux défis dans {t}",mAll:"Tous les défis du jour sont faits. Nouveaux défis dans {t}.",mOpen:"Ouvre {g} boîtes",mNew:"Trouve {g} nouvelles cartes",mRare:"Obtiens {g} cartes Rares ou mieux",mTake:"Prendre la récompense",
pityT:"Jauge Légendaire",pityL:"Boîtes sans Légendaire",pityN:"À 30, ta prochaine boîte contient une Légendaire ou mieux, à coup sûr.",
bestT:"Tes plus belles prises",bestE:"Tes cartes les plus rares s'exposeront ici. Ouvre ta première boîte !",
collP:"Toutes les cartes de toutes les séries. Les silhouettes sont celles qui te manquent.",allSets:"Toutes les séries",all:"Toutes",own:"Possédées",miss:"Manquantes",allR:"Toutes raretés",none:"Aucune carte ici pour l'instant.",setBonus:"Série complète : +1 000 pièces",
oddsT:"Taux d'obtention",oddsP:"Les chances exactes de chaque carte, pour savoir ce que tu chasses.",c14:"Chaque carte de la boîte",c5:"Dernière carte de la boîte",finT:"Finitions",finN:"Chaque carte peut sortir numérotée sur 1000 (holographique) ou noir et or sur 100. La première sortie porte le n° 1, la suivante le n° 2, et ainsi de suite.",dupT:"Doublons",dupN:"Une carte classique déjà possédée se transforme en pièces. Les cartes numérotées et en or sont uniques : elles rejoignent toujours ta collection, numérotées dans l’ordre de sortie.",
fin0:"Classique",fin1:"Numérotée / 1000",fin2:"Or / 100",
foot:"Les pièces sont fictives : rien ne s'achète avec de l'argent réel. Ta progression est sauvegardée sur ton compte.",reset:"Recommencer",resetC:"Clique encore pour tout effacer",
boxOf:"Boîte {n}",tap:"Tape sur la boîte !",tapFlip:"Touche la carte pour la retourner",tapNext:"Touche pour la carte suivante",revealAll:"Tout révéler",isNew:"Nouvelle",numbered:"Numérotée",gold:"Or",
resT:"Boîte ouverte !",res10:"10 boîtes ouvertes !",rNew:"nouvelles cartes",rCoins:"pièces",rXp:"XP",again:"Rouvrir",again10:"Encore ×10",toColl:"Collection",close:"Fermer",
lvlUp:"Niveau {n} !",lvlUpT:"+100 pièces.",noCoins:"Pas assez de pièces",noCoinsT:"Récupère une boîte gratuite ou relève un défi.",fresh:"Nouveau départ",freshT:"1 000 pièces à dépenser.",setDone:"Série complète !",misDone:"Défi réussi !",
ownN:"Possédée ×{n}",tapGo:"Touche pour continuer",x10:"Ouvre 10 boîtes d'un coup"},
en:{
nShop:"Shop",nColl:"Collection",nOdds:"Odds",nFight:"Battle",nTrade:"Trade",soon:"Coming soon",soonT:"{n} is coming in a future update.",level:"Level",
heroT:"Objects.<br>Made of bricks.<br><em>With eyes.</em>",heroP:"The soap, the duck, the hammer… 152 everyday objects turned into collectible characters. Open boxes, discover their cards and hunt the rarest ones.",heroCta:"Open a box",heroCta2:"My collection",
fCards:"cards to find",fRar:"rarities",fSets:"sets",
s1T:"Pick your box",s1P:"One box per set. Each one holds 5 cards.",s2T:"Crack it open",s2P:"Tap it until it bursts open, then flip your cards one by one.",s3T:"Complete your collection",s3P:"From Common to Mythic: fill your binder and earn bonuses.",
shopT:"The boxes",shopP:"The last card of every box is always Rare or better.",
bath:"Bathroom",bathS:"Series 1 · 55 cards · 5 per box",xmas:"Christmas",xmasS:"Limited event · 41 cards · 3 per box",brico:"DIY",bricoS:"Series 2 · 56 cards · 5 per box",tagBath:"Series 1",tagXmas:"Event",tagBrico:"New",
chase:"Rarest",open:"Open",owned:"{a} / {b}",
freeT:"Free box",claim:"Claim",freeReady:"{n} box ready.",freeReadyP:"{n} boxes ready.",freeNext:"Next in {t}.",freeInfo:"A free Bathroom box every 2 minutes, up to 3 in stock.",freeFull:"Your stash is full: open them!",
misT:"Daily challenges",mReset:"New challenges in {t}",mAll:"All of today's challenges are done. New ones in {t}.",mOpen:"Open {g} boxes",mNew:"Find {g} new cards",mRare:"Pull {g} Rare or better cards",mTake:"Collect reward",
pityT:"Legendary meter",pityL:"Boxes without a Legendary",pityN:"At 30, your next box holds a Legendary or better, guaranteed.",
bestT:"Your best pulls",bestE:"Your rarest cards will be shown here. Open your first box!",
collP:"Every card of every set. Silhouettes are the ones you are missing.",allSets:"All sets",all:"All",own:"Owned",miss:"Missing",allR:"All rarities",none:"No card here yet.",setBonus:"Full set: +1,000 coins",
oddsT:"Drop rates",oddsP:"The exact chances of every card, so you know what you are hunting.",c14:"Every card of the box",c5:"Last card of the box",finT:"Finishes",finN:"Any card can drop numbered out of 1000 (holo) or black and gold out of 100. The first one out is no. 1, the next no. 2, and so on.",dupT:"Duplicates",dupN:"A classic card you already own turns into coins. Numbered and gold cards are unique: they always join your collection, numbered in the order they come out.",
fin0:"Classic",fin1:"Numbered / 1000",fin2:"Gold / 100",
foot:"Simulation: coins are fictional and nothing can be bought with real money. Your progress is saved to your account.",reset:"Start over",resetC:"Click again to erase everything",
boxOf:"{n} box",tap:"Tap the box!",tapFlip:"Tap the card to flip it",tapNext:"Tap for the next card",revealAll:"Reveal all",isNew:"New",numbered:"Numbered",gold:"Gold",
resT:"Box opened!",res10:"10 boxes opened!",rNew:"new cards",rCoins:"coins",rXp:"XP",again:"Open another",again10:"Again ×10",toColl:"Collection",close:"Close",
lvlUp:"Level {n}!",lvlUpT:"+100 coins.",noCoins:"Not enough coins",noCoinsT:"Claim a free box or finish a challenge.",fresh:"Fresh start",freshT:"1,000 coins to spend.",setDone:"Set complete!",misDone:"Challenge done!",
ownN:"Owned ×{n}",tapGo:"Tap to continue",x10:"Open 10 boxes at once"}};
const RN={fr:["Commune","Peu commune","Rare","Super rare","Épique","Légendaire","Mythique"],en:["Common","Uncommon","Rare","Super rare","Epic","Legendary","Mythic"]};

/* ================= rules ================= */
const TIERS=["","dark","rare","sr","epic","leg","myth"];
const TC=["#c5d0dd","#3fd17a","#4aa3ff","#2f6bff","#b06bff","#ffb800","#ff7a1a"];
const GI=[0,.05,.22,.4,.65,.95,1.25];
const MARK=["●","◆","◆","◆","★","★","✦"];
const ODD1=[62,24,9,3,1.4,.45,.15],ODD2=[0,0,64,22,9,3.8,1.2],FINP=[97.5,2,.5];
const DUP=[5,10,20,40,80,150,400],XP=[10,20,40,80,150,300,600];
const SETS={bath:{price:100,n:5,list:BATH,img:"boitebain.webp",acc:"#39c6dd"},xmas:{price:150,n:3,list:XMAS,img:"boitenoel.webp",acc:"#e2303e"},brico:{price:100,n:5,list:BRICO,img:"boitebrico.webp",acc:"#f2b000"}};
const BTN={bath:"aq",xmas:"red",brico:"yl"},TAG={bath:"tagBath",xmas:"tagXmas",brico:"tagBrico"};
const CARDS={};
for(const k in SETS)SETS[k].cards=SETS[k].list.map(r=>{const c={id:k+":"+r[1],set:k,en:r[0],img:r[1],w:r[2],x:r[3],y:r[4],rot:r[5],t:TIERS.indexOf(r[6]),enT:r[7],bub:r[8]};CARDS[c.id]=c;return c});
const OFFSET={};   // cards kept out of a box banner
const FREE_MS=120000,FREE_MAX=3,PITY=30;
const UPS=[["spd",250],["luck",400],["disc",300],["fin",500]],UPMAX=5;
function upL(k){return (S.up&&S.up[k])||0}
function upCost(k){return UPS.find(u=>u[0]===k)[1]*2**upL(k)}
function beltSpeed(){return 2.4*(1+.25*upL("spd"))}
function shinyP(){return .06*upL("luck")}
const FREE_BELT=600000;                                   // a free box on the belt every 10 minutes
function freeReady(){return Date.now()>=(S.freeBeltAt||0)}
function priceOf(k){return freeReady()?0:Math.round(SETS[k].price*(1-.05*upL("disc")))}
function finP(){const m=1+.25*upL("fin");return[100-2.5*m,2*m,.5*m]}
function upVal(k,l){const x=v=>"×"+String(Math.round(v*100)/100).replace(".",",");return k==="spd"?x(1+.25*l):k==="luck"?Math.round(6*l)+" %":k==="disc"?(l?"−"+5*l+" %":"0 %"):x(1+.25*l)}
function drawUps(){if(!$("ups"))return;$("ups").innerHTML=UPS.map(([k])=>{const l=upL(k),mx=l>=UPMAX,c=upCost(k);
  return `<div class="up"><div class="upt"><b>${t("up_"+k)}</b><span class="upv">${upVal(k,l)}${mx?"":` → <em>${upVal(k,l+1)}</em>`}</span></div><p>${t("up_"+k+"D")}</p><div class="upr"><div class="pips" aria-label="${l} / ${UPMAX}">${Array.from({length:UPMAX},(_,i)=>`<i class="${i<l?"on":""}"></i>`).join("")}</div><button class="bk yl sm" data-up="${k}"${mx||S.coins<c?" disabled":""}>${mx?t("upMax"):COIN+nf(c)}</button></div></div>`}).join("")}
const MIS=[["open",3,150],["new",5,200],["rare",2,150]];

/* ================= state ================= */
const KEY=window.SB_KEY||"studbox-v1";
const fresh=()=>({coins:1000,xp:0,lvl:1,own:{},opened:0,pity:0,best:[],freeAt:Date.now()+FREE_MS,freeStock:1,mute:false,lang:"fr",mis:null,misLv:1,sets:{}});
let S;
try{S=JSON.parse(localStorage.getItem(KEY)||"null")}catch(e){S=null}
if(!S||typeof S.coins!=="number")S=fresh();
S.lang=window.SB_LANG||S.lang||"fr";if(typeof S.freeBeltAt!=="number")S.freeBeltAt=0;   // every player starts with the Soap card
S.up=Object.assign({spd:0,luck:0,disc:0,fin:0},S.up||{});S.sets=S.sets||{};S.misLv=S.misLv||1;S.best=S.best||[];
const newMis=()=>MIS.map(([k,g,r])=>({k,g,r,p:0,ok:false}));
// challenges are daily: a fresh set each local day
const today=()=>{const d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()};
function checkDay(){if(S.misDay!==today()){S.misDay=today();S.mis=newMis();setTimeout(refreshState,0);return true}return false}
if(!Array.isArray(S.mis))S.mis=newMis();
checkDay();
S.ser=S.ser||{};
// numbered and gold copies are cards of their own: key "id|1" (numbered / 1000) and "id|2" (gold / 100), classic copies stay under "id"
for(const id of Object.keys(S.own)){const o=S.own[id];if(id.includes("|")||!o.f)continue;
  for(const fin of [1,2])if(o.f[fin]){const k=id+"|"+fin;S.own[k]={n:o.f[fin],sers:Array.from({length:o.f[fin]},(_,i)=>i+1)};S.ser[k]=o.f[fin]}
  if(o.f[0])S.own[id]={n:o.f[0],sers:[],fresh:o.fresh};else delete S.own[id]}
// the screwdriver moved from the bathroom set to the DIY set: owned copies, serials, best pulls and battle team follow it
{const mv=k=>typeof k==="string"&&k.startsWith("bath:tournevis")?k.replace("bath:","brico:"):k;
  for(const o of [S.own,S.ser])for(const k of Object.keys(o))if(mv(k)!==k){o[mv(k)]=o[k];delete o[k]}
  S.best.forEach(b=>b.id=mv(b.id));if(Array.isArray(S.deck))S.deck=S.deck.map(mv)}
const keyOf=(id,fin)=>fin?id+"|"+fin:id;
/* ================= server ================= */
// coins, level, collection, upgrades and challenges belong to the server; the browser only shows them
let SKEW=0;                                                // server clock minus this computer's clock
async function rpc(name,args){const {data,error}=await window.SB.rpc(name,args||{});if(error)throw error;return data}
function applyState(st,init){if(!st)return;const old=S.own||{},om=S.mis||[];
  S.coins=st.coins;S.xp=st.xp;S.lvl=st.lvl;S.up=Object.assign({spd:0,luck:0,disc:0,fin:0},st.up||{});S.sets=st.sets||{};
  if(st.now)SKEW=st.now-Date.now();S.freeBeltAt=(st.freeBeltAt||0)-SKEW;
  const own={};for(const k in st.own){const o=st.own[k],p=old[k];own[k]={n:o.n,sers:o.sers||[],fresh:p?(!!p.fresh||o.n>p.n):!init}}
  S.own=own;if(Array.isArray(S.deck))S.deck=S.deck.filter(k=>own[k]);
  if(Array.isArray(st.mis)&&st.mis.length){if(!init)st.mis.forEach((m,i)=>{const o=om[i];if(m.p>=m.g&&!m.ok&&o&&o.p<o.g)setTimeout(()=>toast(t("misDone"),misLabel(m)),900)});S.mis=st.mis;S.misDay=today()}
  S.fPaid=st.fPaid;S.fDay=today();if(typeof st.elo==="number")S.elo=st.elo;if(Array.isArray(st.wl))S.wl=st.wl}
async function refreshState(){try{applyState(await rpc("player_state"));save();drawHead();if(view==="shop"){drawProducts();drawShop()}if(view==="coll")drawColl()}catch(e){}}
const netFail=()=>toast(t("netT"),t("netTry"));
applyState(window.SB_PLAYER,true);
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")refreshState()});
const has=c=>!!(S.own[c.id]||S.own[c.id+"|1"]||S.own[c.id+"|2"]);
const save=()=>{S._t=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(window.SB_SAVE)SB_SAVE(S)};
const $=id=>document.getElementById(id);
const rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
const need=l=>Math.round(100*Math.pow(l,1.45));
Object.assign(T.fr,{upT:"Améliorer le tapis",upN:"Dépense tes pièces pour un tapis plus rapide et plus généreux.",up_spd:"Vitesse",up_spdD:"Le tapis tourne plus vite : plus de boîtes à attraper chaque minute.",up_luck:"Boîtes brillantes",up_luckD:"Chance qu'une boîte brillante passe. Même prix, mais chaque carte est tirée deux fois et tu gardes la meilleure.",up_disc:"Remise",up_discD:"Toutes les boîtes du tapis coûtent moins cher.",up_fin:"Finitions",up_finD:"Plus de chances de tirer des cartes numérotées et dorées.",upMax:"MAX",upDone:"Tapis amélioré !",shiny:"Brillante"});
Object.assign(T.en,{upT:"Upgrade the belt",upN:"Spend your coins on a faster, more generous belt.",up_spd:"Speed",up_spdD:"The belt runs faster: more boxes to grab every minute.",up_luck:"Shiny boxes",up_luckD:"Chance for a shiny box to come by. Same price, but every card is drawn twice and you keep the best.",up_disc:"Discount",up_discD:"Every box on the belt costs less.",up_fin:"Finishes",up_finD:"Better odds of numbered and gold cards.",upMax:"MAX",upDone:"Belt upgraded!",shiny:"Shiny"});
Object.assign(T.fr,{xevT:"Événement de Noël",xevP:"La boîte de Noël passe sur le tapis jusqu'au samedi 9 janvier.",xevIn:"Fin dans {t}"});
Object.assign(T.en,{xevT:"Christmas event",xevP:"The Christmas box rides the belt until Saturday, January 9.",xevIn:"Ends in {t}"});
Object.assign(T.fr,{fbT:"Boîte gratuite",fbIn:"dans {t}",fbReady:"Boîte gratuite prête !",fbReadyS:"Toutes les boîtes du tapis sont à 0"});
Object.assign(T.en,{fbT:"Free box",fbIn:"in {t}",fbReady:"Free box ready!",fbReadyS:"Every box on the belt is 0"});
Object.assign(T.fr,{mkSellOne:"Vendre une carte",mkPick:"Quelle carte veux-tu vendre ?"});
Object.assign(T.en,{mkSellOne:"Sell a card",mkPick:"Which card do you want to sell?"});
Object.assign(T.fr,{beltHint:"Les boîtes défilent sur le tapis : achète celle qui te plaît avant qu'elle parte.",buy:"Acheter"});
Object.assign(T.en,{beltHint:"Boxes roll by on the belt: buy the one you like before it's gone.",buy:"Buy"});
Object.assign(T.fr,{lbT:"Classement",lbP:"Les 100 meilleurs joueurs, par Elo.",lbMe:"Ta place",lbEmpty:"Personne pour l'instant.",lbV:"V",lbD:"D",delAcc:"Supprimer mon compte",lgM:"Mentions légales",lgP:"Confidentialité",lgC:"Cookies",lgT:"Conditions d'utilisation",xevGone:"La boîte de Noël n'est plus disponible pour l'instant.",netTry:"Le serveur ne répond pas. Réessaie dans un instant.",logout:"Se déconnecter",netT:"Connexion perdue",netSer:"Pas de numéro libre récupéré : les cartes numérotées de cette boîte restent classiques.",nMarket:"Marché",mkP:"Mets tes cartes aux enchères et enchéris sur celles des autres joueurs. Les ventes qui finissent le plus tôt sont en haut. Une taxe de 5 % est prélevée sur chaque vente.",mkAll:"En cours",mkMine:"Mes ventes",mkBids:"Mes enchères",mkEmpty:"Aucune enchère pour l'instant.",mkLoad:"Chargement du marché…",mkSlow:"Le marché ne répond pas encore. Les enchères affichées peuvent être en retard.",mkOff:"Connecte-toi pour accéder au marché.",mkRO:"Connecte-toi pour vendre ou enchérir.",mkSell:"Mettre en vente",mkStart:"Prix de départ",mkDur:"Durée de l'enchère",mkGo:"Lancer l'enchère",mkCancel:"Annuler",mkBid:"Enchérir",mkBidT:"Ton enchère",mkMin:"Minimum {n}",mkNoBid:"Prix de départ",mkCur:"Enchère actuelle",mkBidsN:"{n} enchère(s)",mkBy:"Vendu par {n}",mkYou:"toi",mkTop:"Tu es en tête",mkOut:"Tu as été dépassé",mkEnded:"Terminée",mkWith:"Retirer la vente",mkLow:"L'enchère minimum est de {n}.",mkPoor:"Tu n'as pas assez de pièces.",mkBusy:"Quelqu'un enchérit en même temps, réessaie.",mkGone:"Cette enchère est terminée.",mkFail:"Impossible d'enregistrer, réessaie.",mkMany:"Tu as déjà 20 cartes en vente.",mkListed:"Carte mise en vente",mkListedT:"Fin dans {n}.",mkBidOk:"Enchère placée",mkBidOkT:"{n} pièces bloquées jusqu'à la fin.",mkRefund:"Enchère dépassée",mkRefundT:"Tes {n} pièces te sont rendues.",mkSold:"Carte vendue !",mkSoldT:"+{n} pièces ({b} moins 5 % de taxe).",mkUnsold:"Pas d'acheteur",mkUnsoldT:"La carte revient dans ta collection.",mkWon:"Enchère gagnée !",mkWonT:"{n} rejoint ta collection.",mkBack:"Vente retirée",mkBackT:"La carte revient dans ta collection.",mkLast:"C'est ta dernière carte de ce type, elle quittera ton équipe de combat.",player:"Joueur"});
Object.assign(T.en,{lbT:"Leaderboard",lbP:"The 100 best players, by Elo.",lbMe:"Your place",lbEmpty:"Nobody yet.",lbV:"W",lbD:"L",delAcc:"Delete my account",lgM:"Legal notice",lgP:"Privacy",lgC:"Cookies",lgT:"Terms of use",xevGone:"The Christmas box isn't available right now.",netTry:"The server isn't answering. Try again in a moment.",logout:"Sign out",netT:"Connection lost",netSer:"Couldn't get a free number: this box's numbered cards stay classic.",nMarket:"Market",mkP:"Put your cards up for auction and bid on other players' cards. Auctions ending soonest are at the top. A 5% tax is taken on every sale.",mkAll:"Live",mkMine:"My sales",mkBids:"My bids",mkEmpty:"No auctions yet.",mkLoad:"Loading the market…",mkSlow:"The market isn't answering yet. Auctions shown may be out of date.",mkOff:"Sign in to use the market.",mkRO:"Sign in to sell or bid.",mkSell:"Put up for sale",mkStart:"Starting price",mkDur:"Auction length",mkGo:"Start the auction",mkCancel:"Cancel",mkBid:"Bid",mkBidT:"Your bid",mkMin:"Minimum {n}",mkNoBid:"Starting price",mkCur:"Current bid",mkBidsN:"{n} bid(s)",mkBy:"Sold by {n}",mkYou:"you",mkTop:"You're winning",mkOut:"You've been outbid",mkEnded:"Ended",mkWith:"Withdraw",mkLow:"The minimum bid is {n}.",mkPoor:"You don't have enough coins.",mkBusy:"Someone is bidding at the same time, try again.",mkGone:"This auction has ended.",mkFail:"Couldn't save, try again.",mkMany:"You already have 20 cards for sale.",mkListed:"Card listed",mkListedT:"Ends in {n}.",mkBidOk:"Bid placed",mkBidOkT:"{n} coins held until the end.",mkRefund:"Outbid",mkRefundT:"Your {n} coins are back.",mkSold:"Card sold!",mkSoldT:"+{n} coins ({b} minus 5% tax).",mkUnsold:"No buyer",mkUnsoldT:"The card is back in your collection.",mkWon:"Auction won!",mkWonT:"{n} joins your collection.",mkBack:"Sale withdrawn",mkBackT:"The card is back in your collection.",mkLast:"It's your last copy, it will leave your battle team.",player:"Player"});
const t=(k,v)=>{let s=(T[S.lang]||T.fr)[k]??k;if(v)for(const x in v)s=s.replace("{"+x+"}",v[x]);return s};
const nf=n=>new Intl.NumberFormat(S.lang==="fr"?"fr-FR":"en-US").format(n);
const rn=i=>RN[S.lang][i];
const cname=c=>S.lang==="fr"?FR[c.img][0]:c.en;
const ctext=c=>S.lang==="fr"?FR[c.img][1]:c.enT;
const plain=n=>n.replace(/-<br>/g,"").replace(/<br>/g," ");
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const esc=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const COIN='<span class="coin" aria-hidden="true"></span>';

/* ================= sound ================= */
let ac;
const actx=()=>ac||(ac=new(window.AudioContext||window.webkitAudioContext)());
function tone(f,d,t0=0,type="triangle",v=.15,f2){if(S.mute)return;try{const a=actx(),o=a.createOscillator(),g=a.createGain(),tt=a.currentTime+t0;o.type=type;o.frequency.setValueAtTime(f,tt);if(f2)o.frequency.exponentialRampToValueAtTime(f2,tt+d);g.gain.setValueAtTime(0,tt);g.gain.linearRampToValueAtTime(v,tt+.01);g.gain.exponentialRampToValueAtTime(.001,tt+d);o.connect(g).connect(a.destination);o.start(tt);o.stop(tt+d+.05)}catch(e){}}
function noise(d,v=.25,t0=0,fq=1400){if(S.mute)return;try{const a=actx(),n=Math.floor(a.sampleRate*d),b=a.createBuffer(1,n,a.sampleRate),ch=b.getChannelData(0);for(let i=0;i<n;i++)ch[i]=(Math.random()*2-1)*(1-i/n);const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();f.type="highpass";f.frequency.value=fq;s.buffer=b;g.gain.value=v;s.connect(f).connect(g).connect(a.destination);s.start(a.currentTime+t0)}catch(e){}}
const sfx={
 click(){tone(820,.05,0,"sine",.06)},
 knock(i){tone(140+i*60,.12,0,"sine",.35,90+i*40);noise(.06,.12,0,600)},
 burst(){noise(.55,.45,0,500);tone(180,.4,0,"sine",.3,60);[523,784,1047].forEach((f,i)=>tone(f,.3,.05+i*.05,"triangle",.1))},
 deal(i){tone(600+i*70,.07,0,"sine",.06)},
 charge(tt){for(let i=0;i<8;i++)tone(200+i*60*(tt-2),.09,i*.07,"sawtooth",.035)},
 flip(tt){noise(.14,.12,0,2000);const b=[523,587,659,784,880,988,1047][tt],n=1+Math.min(tt,4);for(let i=0;i<n;i++)tone(b*Math.pow(1.26,i),.24,.05+i*.06,tt>3?"square":"triangle",tt>3?.07:.11)},
 big(){[392,523,659,784,1047,1319,1568,2093].forEach((f,i)=>tone(f,.42,i*.07,"square",.065));tone(60,.9,0,"sine",.4,38)},
 swoosh(){noise(.18,.1,0,3000)},
 coin(){tone(1568,.07,0,"square",.05);tone(2093,.12,.06,"square",.05)},
 lvl(){[523,659,784,1047,784,1047,1319,1568].forEach((f,i)=>tone(f,.25,i*.08,"square",.065))}};

/* ================= fx: confetti and flying bricks ================= */
const cv=$("fx"),cx=cv.getContext("2d");let P=[],raf=0;
const fit=()=>{cv.width=innerWidth*devicePixelRatio;cv.height=innerHeight*devicePixelRatio};addEventListener("resize",fit);fit();
function burst(x,y,n,cols,pw=1,k="conf"){if(rm)return;for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,s=(2+Math.random()*9)*pw;P.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-4*pw,g:.28,r:4+Math.random()*6,c:cols[i%cols.length],rot:Math.random()*6,vr:(Math.random()-.5)*.4,life:1,dec:.008+Math.random()*.012,k})}if(!raf)raf=requestAnimationFrame(tick)}
function rain(cols,n=160){if(rm)return;for(let i=0;i<n;i++)P.push({x:Math.random()*innerWidth,y:-20-Math.random()*innerHeight*.6,vx:(Math.random()-.5)*2,vy:2+Math.random()*4,g:.05,r:5+Math.random()*6,c:cols[i%cols.length],rot:Math.random()*6,vr:(Math.random()-.5)*.3,life:1,dec:.004,k:Math.random()<.35?"brick":"conf"});if(!raf)raf=requestAnimationFrame(tick)}
function tick(){const d=devicePixelRatio;cx.clearRect(0,0,cv.width,cv.height);P=P.filter(p=>p.life>0&&p.y<innerHeight+40);for(const p of P){p.vx*=.985;p.vy+=p.g;p.x+=p.vx;p.y+=p.vy;p.rot+=p.vr;p.life-=p.dec;cx.save();cx.globalAlpha=Math.max(0,Math.min(1,p.life*1.6));cx.translate(p.x*d,p.y*d);cx.rotate(p.rot);cx.fillStyle=p.c;const r=p.r*d;
  if(p.k==="spark"){cx.beginPath();cx.arc(0,0,r*.5,0,7);cx.fill()}
  else if(p.k==="brick"){cx.fillRect(-r,-r*.5,r*2,r);cx.fillRect(-r*.75,-r*.85,r*.6,r*.4);cx.fillRect(r*.15,-r*.85,r*.6,r*.4);cx.fillStyle="rgba(255,255,255,.35)";cx.fillRect(-r,-r*.5,r*2,r*.22)}
  else cx.fillRect(-r*.5,-r*.3,r,r*.6);cx.restore()}raf=P.length?requestAnimationFrame(tick):0}
function shake(){if(rm)return;document.body.classList.remove("shk");void document.body.offsetWidth;document.body.classList.add("shk");setTimeout(()=>document.body.classList.remove("shk"),500)}
function floatTxt(x,y,txt){const e=document.createElement("div");e.className="float";e.textContent=txt;e.style.left=x+"px";e.style.top=y+"px";document.body.append(e);setTimeout(()=>e.remove(),1400)}
function toast(a,b){const e=document.createElement("div");e.className="toast";e.innerHTML=COIN+`<div><b></b><span></span></div>`;e.querySelector(":scope>div>b").textContent=a;e.querySelector(":scope>div>span").textContent=b;$("toasts").append(e);setTimeout(()=>{e.classList.add("out");setTimeout(()=>e.remove(),400)},3400)}

/* ================= card markup ================= */
const FLAKE=(()=>{const rows=["...#...",".#.#.#.","..###..","#######","..###..",".#.#.#.","...#..."];let o="";rows.forEach((r,y)=>{for(let x=0;x<7;x++)if(r[x]==="#")o+=`<rect x='${x*10}' y='${y*10}' width='10' height='10' fill='%23f4f9ff'/><circle cx='${x*10+5}' cy='${y*10+5}' r='2.9' fill='%23c9dcf0'/>`});return `url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 70 70'>${o}</svg>")`})();
document.documentElement.style.setProperty("--flake",FLAKE);
const SNOW=Array.from({length:12},(_,k)=>`<i class="fl" style="--x:${(k*37)%98-3}%;--s2:${[18,26,34,22,30][k%5]}px;--o:${.7+((k*7)%4)*.1};--dd:${5.5+((k*3)%5)*1.1}s;--t:-${(k*1.37).toFixed(2)}s"></i>`).join("");
const WAVES=(()=>{const set=y0=>{let d="";for(let y=y0;y<236;y+=26)d+=`M0 ${y} q20 -9 40 0 `+"t40 0 ".repeat(15);return `<g><path d="${d}"/></g>`};return `<svg class="k-waves" viewBox="0 0 640 216" aria-hidden="true">${set(4)+set(17)}</svg>`})();
const BUBS=[["bubble1",54,-4,44,12,30,6.4,-1.2],["bubble2",46,112,12,66,6,7.6,-4.1],["bubble2",46,238,38,-70,-4,5.8,-2.6],["bubble1",58,238,104,-8,42,8.2,-6.3]];   // november card: each bubble pops and respawns at +dx,+dy
function nameFs(n){const ls=n.split("<br>"),m=Math.max(...ls.map(l=>l.length));return Math.max(30,Math.min(ls.length>1?68:94,Math.floor(236/(.47*m))))}
// dynamic numbered cards: [sprite, left%, top%, width%, anim, delay s, extra style]
const FX={
  chocolatchaud:{W:673,H:781,L:[["fxsteam",-4,20,22,"rise",0,"--sx:-18%"],["fxsteam",66,16,24,"rise",-1.3,"--sx:16%"],["fxsteam",6,12,18,"rise",-2.6,"--sx:-8%"],["fxsteam",62,6,18,"rise",-3.3,"--sx:22%"]]},
  bougie:{W:422,H:760,nf:1,L:[["bougie_fl",28.44,0,42.65,"flick",0],["fxsmoke",56,16,15,"smoke",0,"--sx:40%"],["fxsmoke",30,20,13,"smoke",-1.6,"--sx:-40%"]]},
  crotte:{W:615,H:760,nf:1,orbit:3},
  guirlande:{W:810,H:769,L:[["guirlande_red",5.06,62.81,25.43,"bulb",0,"--gc:#ff3b3b"],["guirlande_blue",78.02,70.22,21.98,"bulb",-1.2,"--gc:#3aa0ff"]]},
};
function fxHTML(c){const f=FX[c.img];if(!f)return"";const box=`width:${c.w}px;left:${c.x}px;top:${c.y}px;aspect-ratio:${f.W}/${f.H};transform:rotate(${c.rot}deg)`;
  if(f.orbit){const fl=k=>Array.from({length:f.orbit},(_,i)=>`<i class="fxo" style="--od:${(4.2+i*.7).toFixed(1)}s;animation-delay:${(-i*1.9).toFixed(1)}s;top:${14+i*6}%"><img src="fxfly.webp" alt="" style="animation-delay:${(-i*1.9).toFixed(1)}s"></i>`).join("");
    return `<div class="k-fx back" style="${box}">${fl()}</div><div class="k-fx front" style="${box}">${fl()}</div>`}
  return `<div class="k-fx front" style="${box}">${f.L.map(l=>`<img class="fx-${l[4]}" src="${l[0]}.webp" alt="" style="left:${l[1]}%;top:${l[2]}%;width:${l[3]}%;animation-delay:${l[5]}s;${l[6]||""}">`).join("")}</div>`}
function cardHTML(c,fin,serial){
  const gold=fin===2,num=fin>0,tier=TIERS[c.t],n=cname(c);
  const ser=num?(gold?String(serial).padStart(3,"0")+" / 100":String(serial).padStart(4,"0")+" / 1000"):"";
  const bubs=c.bub?BUBS.map(b=>`<div class="bub" style="--s2:${b[1]}px;--x:${b[2]}px;--y:${b[3]}px;--dx:${b[4]}px;--dy:${b[5]}px;--d:${b[6]}s;--t:${b[7]}s"><img src="${b[0]}.webp" alt=""></div>`).join(""):"";
  return `<div class="card${num?" numbered":""}${tier?" "+tier:""}${gold?" gold":""}"><div class="k-top"><b>${MARK[c.t]} ${rn(c.t)}</b><span>${ser}</span></div><div class="k-win">${gold?WAVES:""}${c.set==="xmas"?SNOW:""}</div>${num?'<div class="k-holo"></div>':""}${gold?'<div class="k-sparks"><i></i><i></i><i></i><i></i></div>':""}`+
   `<div class="k-art"><img class="k-mon" src="${c.img}${num&&FX[c.img]&&FX[c.img].nf?"_nf":""}.webp" alt="${esc(plain(n))}" style="width:${c.w}px;left:${c.x}px;top:${c.y}px;transform:rotate(${c.rot}deg)">${bubs}${num?fxHTML(c):""}</div>`+
   `<div class="k-name" style="--fs:${nameFs(n)}px"><h3>${n}</h3></div><div class="k-foot"><p>${esc(ctext(c))}</p></div><div class="kshine"></div></div>`;
}
const wrapCard=(c,fin,serial,s)=>`<div class="cw" style="--s:${s}">${cardHTML(c,fin,serial)}</div>`;
const back=(k,s)=>`<div class="kb ${k}" style="--s:${s}"><img src="${SETS[k].img}" alt=""></div>`;

/* ================= pulls and rewards ================= */
const pickTier=a=>{let r=Math.random()*100;for(let i=0;i<a.length;i++){r-=a[i];if(r<0)return i}return a.length-1};
const misLabel=m=>t(m.k==="open"?"mOpen":m.k==="new"?"mNew":"mRare",{g:m.g});
function prog(k,n){for(const m of S.mis)if(m.k===k&&!m.ok&&m.p<m.g){m.p=Math.min(m.g,m.p+n);if(m.p>=m.g){const lab=misLabel(m);setTimeout(()=>toast(t("misDone"),lab),900)}}}
function grant(p){
  if(p.g)return p.g;
  const key=keyOf(p.c.id,p.fin),o=S.own[key]||(S.own[key]={n:0,sers:[]});
  const isNew=p.fin>0||o.n===0;          // every numbered or gold copy is a unique card
  o.n++;if(p.fin)o.sers.push(p.serial);
  const coins=0,xp=isNew?XP[p.c.t]*2*(1+p.fin*2):Math.ceil(XP[p.c.t]/2);
  if(isNew){o.fresh=true;prog("new",1)}if(p.c.t>=2)prog("rare",1);
  const score=p.c.t*10+p.fin*7;
  if(score>=40){S.best.push({id:p.c.id,fin:p.fin,ser:p.serial,score});S.best.sort((a,b)=>b.score-a.score);S.best=S.best.slice(0,12)}
  S.coins+=coins;
  if(isNew&&!S.sets[p.c.set]&&SETS[p.c.set].cards.every(has)){S.sets[p.c.set]=1;S.coins+=1000;setTimeout(()=>{toast(t("setDone"),t("setBonus"));sfx.lvl();rain(["#ffcf0a","#fff","#e2303e"],200)},1200)}
  p.g={isNew,coins,xp};return p.g;
}
function addXP(x){S.xp+=x;let up=0;while(S.xp>=need(S.lvl)){S.xp-=need(S.lvl);S.lvl++;up++;S.coins+=100;S.freeStock=Math.min(FREE_MAX+2,S.freeStock+1)}return up}

/* ================= shop ================= */
let shownCoins=S.coins,view="shop";
function drawHead(){
  const tg=S.coins,from=shownCoins;shownCoins=tg;
  if(from!==tg&&!rm){const t0=performance.now();const st=n=>{const k=Math.min(1,(n-t0)/650);$("cn").textContent=nf(Math.round(from+(tg-from)*(1-Math.pow(1-k,3))));if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st);$("coins").classList.remove("pop");void $("coins").offsetWidth;$("coins").classList.add("pop")}else $("cn").textContent=nf(tg);
  $("lvn").textContent=S.lvl;$("lvx").textContent=`${nf(S.xp)} / ${nf(need(S.lvl))} XP`;$("ring").style.setProperty("--p",(S.xp/need(S.lvl)*100)+"%");
  document.querySelectorAll("button[data-open]").forEach(b=>b.disabled=S.coins<priceOf(b.dataset.open));
  drawUps();
  document.querySelectorAll("button[data-x10]").forEach(b=>b.disabled=S.coins<SETS[b.dataset.x10].price*10);
  if(typeof BeltShop!=="undefined")BeltShop.refresh();
  $("wv").style.display=S.mute?"none":"";
}
let heroK="bath";
const KEYS=Object.keys(SETS);
function drawHeroBox(dir){
  const k=heroK,img=$("hbox");img.src=SETS[k].img;img.dataset.belt="1";delete img.dataset.open;img.setAttribute("aria-label",t("open")+" : "+t(k));
  $("hname").textContent=t(k);$("hprice").textContent=SETS[k].price;$("show").style.setProperty("--hc",SETS[k].acc);
  $("hdots").innerHTML=KEYS.map(x=>`<i class="${x===k?"on":""}"></i>`).join("");
  const cta=document.querySelector(".ctas [data-belt]");cta.className="bk "+BTN[k];
  if(dir){img.style.setProperty("--dir",dir);img.classList.remove("swap");void img.offsetWidth;img.classList.add("swap");setTimeout(()=>img.classList.remove("swap"),460)}
}
function heroStep(d){heroK=KEYS[(KEYS.indexOf(heroK)+d+KEYS.length)%KEYS.length];sfx.swoosh();drawHeroBox(d)}
$("hprev").addEventListener("click",e=>{e.stopPropagation();heroStep(-1)});
$("hnext").addEventListener("click",e=>{e.stopPropagation();heroStep(1)});
function drawHero(){
  drawHeroBox(0);
}
function drawProducts(){
  for(const k in SETS){if(!$("p-"+k))continue;const s=SETS[k],have=s.cards.filter(has).length;
    $("p-"+k).innerHTML=`<div class="stage2" data-open="${k}" role="button" tabindex="0" aria-label="${t("open")} : ${t(k)}"><span class="price">${COIN}${s.price}</span><span class="badge">${t(TAG[k])}</span><img src="${s.img}" alt=""></div>`+
    `<div class="body"><h3>${t(k)}</h3><div class="sub">${t(k+"S")}</div>`+
    `<div class="pcast" aria-hidden="true"><div style="--sp:${k==="xmas"?70:90}s">${(l=>l+l)(s.cards.filter(c=>!OFFSET[c.id]).map(c=>`<img src="${c.img}.webp" alt="" title="${esc(plain(cname(c)))}">`).join(""))}</div></div>`+
    `<div class="setp"><span>${t("owned",{a:have,b:s.cards.length})}</span><div class="bar"><i style="width:${have/s.cards.length*100}%"></i></div></div>`+
    `<div class="prow"><button class="bk ${BTN[k]}" data-open="${k}">${t("open")} ${COIN}${s.price}</button><button class="bk wh sm" data-x10="${k}" title="${t("x10")}">×10</button></div></div>`;}
  drawHead();
}
function drawShop(){
  $("mis").innerHTML=S.mis.map((m,i)=>`<div class="mi${m.p>=m.g?" ok":""}"><b>${misLabel(m)}</b><span class="rw">${COIN}${m.r}</span><div class="bar"><i style="width:${m.p/m.g*100}%"></i></div>${m.p>=m.g&&!m.ok?`<button class="bk grn sm" data-mis="${i}">${t("mTake")}</button>`:""}</div>`).join("");
  $("pitn").textContent=`${S.pity} / ${PITY}`;$("pitb").style.width=(S.pity/PITY*100)+"%";
  $("best").innerHTML=S.best.length?S.best.map(b=>CARDS[b.id]?`<div class="ci" data-id="${keyOf(b.id,b.fin)}" tabindex="0">${wrapCard(CARDS[b.id],b.fin,b.ser,.5)}</div>`:"").join(""):`<p class="empty">${t("bestE")}</p>`;
}
function drawFree(){
  const now=Date.now();
  while(S.freeStock<FREE_MAX&&now>=S.freeAt){S.freeStock++;S.freeAt+=FREE_MS}
  if(S.freeStock>=FREE_MAX)S.freeAt=now+FREE_MS;
  const left=Math.max(0,S.freeAt-now),tm=`${Math.floor(left/60000)}:${String(Math.floor(left/1000)%60).padStart(2,"0")}`,ready=S.freeStock>0;
  $("fdt").textContent=S.freeStock;$("fdt").style.display=ready?"":"none";$("fdial").style.setProperty("--p",(ready?100:(1-left/FREE_MS)*100)+"%");
  $("fdp").textContent=ready?(S.freeStock>=FREE_MAX?t("freeFull"):t(S.freeStock>1?"freeReadyP":"freeReady",{n:S.freeStock})+" "+t("freeNext",{t:tm})):t("freeNext",{t:tm})+" "+t("freeInfo");
  $("fclaim").disabled=!ready;$("free").classList.toggle("ready",ready);
}
function drawReset(){const n=new Date(),m=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1),left=m-n,h=Math.floor(left/3600000),mi=Math.floor(left/60000)%60,tm=h?`${h} h ${String(mi).padStart(2,"0")}`:`${mi} min`;
  if(checkDay()){save();drawShop()}const e=$("mreset");if(e)e.textContent=t(S.mis.every(z=>z.ok)?"mAll":"mReset",{t:tm})}
const XMAS_END=new Date(2027,0,10).getTime();               // Christmas event: box on the belt until Saturday 9 January (midnight)
function xmasOn(){return Date.now()<XMAS_END}
function drawXmas(){const el=$("xev");if(!el)return;const on=xmasOn();el.hidden=!on;if(!on)return;
  const l=XMAS_END-Date.now(),d=Math.floor(l/864e5),h=Math.floor(l/36e5)%24,m=Math.floor(l/6e4)%60,sec=Math.floor(l/1e3)%60;
  $("xevc").textContent=t("xevIn",{t:d?`${d} ${S.lang==="en"?"d":"j"} ${h} h ${String(m).padStart(2,"0")} min`:`${h} h ${String(m).padStart(2,"0")} min ${String(sec).padStart(2,"0")} s`})}
let freeWas=null;
function drawFreeBar(){if(!$("fbar"))return;const r=freeReady(),left=Math.max(0,(S.freeBeltAt||0)-Date.now());
  $("fbar").classList.toggle("ready",r);$("fbt").textContent=t(r?"fbReady":"fbT");
  $("fbs").textContent=r?t("fbReadyS"):t("fbIn",{t:`${Math.floor(left/60000)}:${String(Math.floor(left/1000)%60).padStart(2,"0")}`});
  $("fbi").style.width=(r?100:(1-left/FREE_BELT)*100)+"%";
  if(freeWas!==r){freeWas=r;drawHead();if(typeof BeltShop!=="undefined")BeltShop.refresh()}}
setInterval(()=>{drawFree();drawReset();drawFreeBar();drawXmas()},1000);setTimeout(()=>{drawFreeBar();drawXmas()},0);
function applyLang(){
  document.documentElement.lang=S.lang;
  document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));
  document.querySelectorAll("[data-th]").forEach(e=>{e.innerHTML=t(e.dataset.th);if(e.tagName==="H1")e.innerHTML=e.innerHTML.split(/<br\s*\/?>/i).map((l,i)=>`<span class="ln" style="--i:${i}">${l}</span>`).join("<br>")});
  document.querySelectorAll(".lang button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.l===S.lang));
  drawHero();drawProducts();drawShop();drawFree();drawReset();drawHead();
  if(view==="coll")drawColl();if(view==="odds")drawOdds();if(view==="fight")drawFight();
}

/* ================= views ================= */
function show(v){view=v;document.querySelectorAll("nav button").forEach(b=>b.setAttribute("aria-selected",b.dataset.v===v));for(const id of["shop","coll","odds","fight","market"])$("v-"+id).hidden=id!==v;if(v==="coll")drawColl();if(v==="market")MK.open();if(v==="fight")drawFight();if(v==="shop"){drawProducts();drawShop()}if(v==="odds")drawOdds();scrollTo(0,0)}
document.querySelector("nav").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;sfx.click();
  if(b.dataset.soon){b.classList.remove("nope");void b.offsetWidth;b.classList.add("nope");toast(t("soon"),t("soonT",{n:b.textContent}));return}
  show(b.dataset.v)});
const F={set:"all",own:"all",tier:-1};
function drawChips(){
  $("fset").innerHTML=[["all","allSets"],...Object.keys(SETS).map(k=>[k,k])].map(([f,k])=>`<button class="chip" data-f="${f}" aria-pressed="${F.set===f}">${t(k)}</button>`).join("");
  $("fown").innerHTML=[["all","all"],["own","own"],["miss","miss"]].map(([f,k])=>`<button class="chip" data-f="${f}" aria-pressed="${F.own===f}">${t(k)}</button>`).join("");
  $("ftier").innerHTML=`<button class="chip" data-r="-1" aria-pressed="${F.tier<0}">${t("allR")}</button>`+RN[S.lang].map((n,i)=>`<button class="chip" data-r="${i}" aria-pressed="${F.tier===i}" style="--c:${TC[i]}"><i></i>${n}</button>`).join("");
}
$("fset").addEventListener("click",e=>{const b=e.target.closest("button");if(b){sfx.click();F.set=b.dataset.f;drawColl()}});
$("fown").addEventListener("click",e=>{const b=e.target.closest("button");if(b){sfx.click();F.own=b.dataset.f;drawColl()}});
$("ftier").addEventListener("click",e=>{const b=e.target.closest("button");if(b){sfx.click();F.tier=+b.dataset.r;drawColl()}});
function drawColl(){
  drawChips();
  $("sets").innerHTML=Object.keys(SETS).map(k=>{const s=SETS[k],have=s.cards.filter(has).length,p=have/s.cards.length*100;return `<div class="pn setc" style="--acc:${s.acc}"><img src="${s.img}" alt=""><div><h3>${t(k)}</h3><p>${t("owned",{a:have,b:s.cards.length})} · ${t("setBonus")}</p><div class="bar"><i style="width:${p}%"></i></div></div></div>`}).join("");
  const s=innerWidth<640?140/300:.5;
  const cards=Object.values(CARDS).filter(c=>(F.set==="all"||c.set===F.set)&&(F.tier<0||c.t===F.tier));
  cards.sort((a,b)=>a.set.localeCompare(b.set)||b.t-a.t||plain(cname(a)).localeCompare(plain(cname(b))));
  const tiles=[];
  for(const c of cards){const keys=[2,1,0].map(f=>keyOf(c.id,f)).filter(k=>S.own[k]);
    if(!keys.length){if(F.own!=="own")tiles.push(`<div class="miss" style="width:${300*s}px;height:${420*s}px;--c:${TC[c.t]}"><span></span><img src="${c.img}.webp" alt=""><b>${rn(c.t)}</b></div>`);continue}
    if(F.own==="miss")continue;
    for(const k of keys){const o=S.own[k],fin=+(k.split("|")[1]||0),ser=fin?o.sers[0]:0;
      tiles.push(`<div class="ci" data-id="${k}" tabindex="0">${o.n>1?`<span class="cnt">×${o.n}</span>`:""}${o.fresh?`<span class="nw">${t("isNew")}</span>`:""}${wrapCard(c,fin,ser,s)}</div>`)}}
  $("grid").innerHTML=tiles.join("")||`<p class="empty">${t("none")}</p>`;
}
function drawOdds(){
  const rows=a=>a.map((v,i)=>v?`<div class="orow" style="--c:${TC[i]}"><span><i></i>${rn(i)}</span><div class="bar"><i style="width:${v/Math.max(...a)*100}%"></i></div><b>${nf(v)} %</b></div>`:"").join("");
  $("o1").innerHTML=rows(ODD1);$("o2").innerHTML=rows(ODD2);
  $("o3").innerHTML=finP().map(v=>Math.round(v*100)/100).map((v,i)=>`<div class="orow" style="--c:${["#c5d0dd","#6ee7f0","#ffb800"][i]}"><span><i></i>${t("fin"+i)}</span><div class="bar"><i style="width:${Math.max(v,.8)}%"></i></div><b>${nf(v)} %</b></div>`).join("");
  $("o4").innerHTML=DUP.map((v,i)=>`<div class="orow" style="--c:${TC[i]}"><span><i></i>${rn(i)}</span><div class="bar"><i style="width:${v/4}%"></i></div><b style="display:flex;align-items:center;justify-content:flex-end;gap:4px">${v}${COIN}</b></div>`).join("");
}

/* ================= viewer ================= */
function tilt(k){if(!k||rm)return;k.addEventListener("pointermove",ev=>{const r=k.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width,y=(ev.clientY-r.top)/r.height;k.style.setProperty("--ry",((x-.5)*18).toFixed(1)+"deg");k.style.setProperty("--rx",((.5-y)*16).toFixed(1)+"deg");k.style.setProperty("--mx",(x*100).toFixed(0)+"%");k.style.setProperty("--my",(y*100).toFixed(0)+"%")});k.addEventListener("pointerleave",()=>["--rx","--ry","--mx","--my"].forEach(p=>k.style.removeProperty(p)))}
function openViewer(key){
  const [id,f]=key.split("|"),fin=+(f||0),c=CARDS[id],o=S.own[key];if(!c||!o)return;o.fresh=false;save();
  const s=Math.min(1.25,(innerHeight-170)/420,(innerWidth-32)/300);
  $("vcard").innerHTML=wrapCard(c,fin,fin?o.sers[0]:0,s);
  const pad=n=>String(n).padStart(fin===2?3:4,"0");
  $("vinfo").innerHTML=`<span style="color:${TC[c.t]}">${rn(c.t)}</span>`+(fin?`<span>${t(fin===2?"gold":"numbered")} · N° ${o.sers.map(pad).join(", ")}</span>`:`<span>${t("ownN",{n:o.n})}</span>`);
  $("vact").innerHTML="";const sb=document.createElement("button");sb.className="bk yl";sb.textContent=t("mkSell");sb.onclick=()=>MK.sellDlg(key);$("vact").append(sb);
  $("vw").classList.add("on");tilt($("vcard").querySelector(".card"));sfx.swoosh();
}
const closeViewer=()=>{$("vw").classList.remove("on");if(view==="coll")drawColl()};
$("vclose").addEventListener("click",closeViewer);
$("vw").addEventListener("click",e=>{if(e.target===$("vw"))closeViewer()});

/* ================= opening ================= */
let O=null,spotEl=null,busy=false;
const stage=$("stage"),tray=$("tray"),act=$("oact"),ov=$("ov");
function setAcc(c,o){ov.style.setProperty("--acc",c);ov.style.setProperty("--ro",o)}
const HITS=3,REST=[0,5,10,15],LAST=29;
// the opening is a sequence rendered in Blender: open/<set>/f00..f29 (lid lifting, light inside) and b0..b3 (eyes closed at each resting angle)
const frameCache={};
function loadFrames(k){if(frameCache[k])return frameCache[k];
  const L=n=>new Promise(res=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>res(null);im.src=`open/${k}/${n}.webp`});
  return frameCache[k]=Promise.all([...Array.from({length:LAST+1},(_,i)=>L("f"+String(i).padStart(2,"0"))),...REST.map((_,i)=>L("b"+i))]).then(a=>a.every(Boolean)?{f:a.slice(0,LAST+1),b:a.slice(LAST+1)}:null)}
// the server takes the coins, draws the cards and hands out the numbers; the box opening just plays it back
let opening=false;
async function openPack(k,how,n=1,shiny=false){
  const s=SETS[k];if(opening)return;
  if(S.coins<(n===1&&freeReady()?0:priceOf(k)*n)){toast(t("noCoins"),t("noCoinsT"));return}
  opening=true;let r=null;
  try{r=await rpc("open_box",{p_set:k,p_n:n,p_shiny:!!shiny})}catch(e){r=null}
  opening=false;
  if(!r){netFail();return}
  if(r.err){if(r.err==="poor"){applyState(r.state);drawHead();toast(t("noCoins"),t("noCoinsT"))}else if(r.err==="gone")toast(t("xevT"),t("xevGone"));else netFail();return}
  const before={lvl:S.lvl,xp:S.xp};
  S.coins-=r.paid;S.freeBeltAt=r.state.freeBeltAt-SKEW;if(r.free)setTimeout(drawFreeBar,0);
  const packs=r.packs.map(pk=>pk.map(x=>({c:CARDS[x.id],fin:x.fin,serial:x.ser,g:{isNew:x.isNew,coins:0,xp:x.xp}})).filter(p=>p.c));
  S.opened=(S.opened||0)+n;save();drawHead();
  O={k,n,packs,cards:packs[0],i:0,hits:0,gain:{coins:0,xp:0,news:0},done:false,fr:0,boxBusy:false,frames:null,st:r.state,before,setsDone:r.setsDone||[]};busy=false;
  $("otitle").textContent=t("boxOf",{n:t(k)})+(n>1?" ×"+n:"");$("ocnt").textContent="";
  setAcc(s.acc,.5);ov.classList.add("on");document.body.style.overflow="hidden";tray.innerHTML="";tray.style.display="none";
  O.best=Math.max(...packs.flat().map(p=>p.c.t));
  stage.innerHTML=`<div class="obox" id="obox" tabindex="0" role="button" aria-label="${t("tap")}"><img id="oimg" src="${s.img}" alt=""></div><div class="hint"><span>${t("tap")}</span><div class="pips">${"<i></i>".repeat(HITS)}</div></div>`;
  act.innerHTML="";
  const bx=$("obox");bx.addEventListener("click",hit);bx.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();hit()}});bx.focus({preventScroll:true});
  const o=O;loadFrames(k).then(F=>{if(O!==o||!F)return;O.frames=F;showFrame(F.f[O.fr]);bx.classList.add("seq");idleBlink(o)});
}
// the box's result becomes the real state: collection, XP, level coins, completed sets
function finishPack(){if(!O||O.applied)return;O.applied=true;applyState(O.st);save();
  if(O.setsDone.length)setTimeout(()=>{toast(t("setDone"),t("setBonus"));sfx.lvl();rain(["#ffcf0a","#fff","#e2303e"],200)},1200)}
const showFrame=im=>{const el=$("oimg");if(el&&im)el.src=im.src};
// a calm blink now and then while the box waits
async function idleBlink(o){while(O===o&&!O.done&&O.hits<HITS){await wait(2600+Math.random()*2200);if(O!==o||O.hits>=HITS)return;if(!O.boxBusy&&O.frames)await blink()}}
async function blink(){const F=O.frames,ri=REST.indexOf(O.fr);if(ri<0)return;showFrame(F.b[ri]);await wait(rm?0:140);if(O&&O.frames)showFrame(F.f[O.fr])}
async function play(to,ms){const o=O;while(O===o&&O.fr!==to){O.fr+=O.fr<to?1:-1;showFrame(O.frames.f[O.fr]);await wait(rm?0:ms)}}
// each tap: the box blinks, then the lid lifts one step; the last tap swings it open and light comes out
async function hit(){
  if(!O||O.hits>=HITS||O.boxBusy)return;const o=O;O.hits++;O.boxBusy=true;
  stage.querySelectorAll(".pips i").forEach((p,j)=>p.classList.toggle("on",j<O.hits));
  const bx=$("obox"),rare=O.best>=3&&O.hits>=2;
  if(rare){bx.style.setProperty("--gc",TC[O.best]);bx.style.setProperty("--gl",O.best>=5?1:.6)}
  if(O.frames){
    if(O.hits>=HITS){openBox();return}
    const im=$("oimg"),dir=O.hits%2?1:-1,F=O.frames,ri=REST.indexOf(O.fr);
    if(rm){await blink();await play(REST[O.hits],1);O.boxBusy=false;return}
    im.animate([{transform:"translateY(0) scale(1,1)"},{transform:"translateY(8px) scale(1.09,.9)"}],{duration:110,easing:"ease-out",fill:"forwards"});
    await wait(110);if(O!==o)return;
    if(ri>=0)showFrame(F.b[ri]);                                   // eyes shut as it pushes off
    const hop=im.animate([{transform:"translateY(8px) scale(1.09,.9)"},{transform:`translateY(-58px) scale(.95,1.07) rotate(${dir*3.5}deg)`,offset:.42},{transform:"translateY(0) scale(1.1,.9) rotate(0deg)",offset:.78},{transform:"translateY(0) scale(.98,1.03)",offset:.9},{transform:"translateY(0) scale(1,1)"}],{duration:560,easing:"cubic-bezier(.3,.7,.4,1)",fill:"forwards"});
    await wait(130);if(O!==o)return;showFrame(F.f[O.fr]);
    await play(REST[O.hits],30);                                   // the lid lifts while it is in the air
    await hop.finished.catch(()=>{});if(O===o)O.boxBusy=false;
  }else{bx.classList.remove("hit");void bx.offsetWidth;bx.classList.add("hit");await wait(rm?0:320);if(O!==o)return;if(O.hits<HITS)O.boxBusy=false;else openBox()}
}
async function openBox(){
  const o=O;stage.querySelector(".hint")?.remove();
  if(O.frames){
    const im=$("oimg");
    if(rm)await play(LAST,1);
    else{
      im.animate([{transform:"translateY(0) scale(1,1)"},{transform:"translateY(14px) scale(1.14,.84)"}],{duration:200,easing:"ease-out",fill:"forwards"});
      await wait(200);if(O!==o)return;
      const jump=im.animate([{transform:"translateY(14px) scale(1.14,.84)"},{transform:"translateY(-110px) scale(.93,1.1) rotate(-2deg)",offset:.45},{transform:"translateY(0) scale(1.16,.86) rotate(0deg)",offset:.8},{transform:"translateY(0) scale(.97,1.04)",offset:.9},{transform:"translateY(0) scale(1,1)"}],{duration:760,easing:"cubic-bezier(.3,.7,.4,1)",fill:"forwards"});
      await play(LAST,24);                                         // lid swings open in the air
      await jump.finished.catch(()=>{});
    }
    if(O!==o)return;$("obox").classList.add("lit");await wait(rm?0:560)}
  if(O!==o)return;
  $("obox").classList.add("fade");await wait(rm?0:420);if(O!==o)return;
  if(O.n>1)deal10();else dealStack(true);
}
function dealStack(fromBox){
  const ts=Math.min(.22,(innerWidth-32-40)/(O.cards.length*300)),s=Math.max(.42,Math.min(1.08,(innerHeight-330-420*ts)/420,(innerWidth-40)/300));O.s=s;
  tray.style.display="flex";tray.style.setProperty("--ts",ts);tray.innerHTML=O.cards.map(()=>`<div class="slot"></div>`).join("");
  stage.innerHTML=`<div class="stack${fromBox?" fromBox":""}" id="stack" style="--s:${s}">`+O.cards.map((p,i)=>`<div class="rc t${p.c.t}" style="--k:${i};z-index:${10-i};animation-delay:${(4-i)*.08}s"><div class="flip"><div class="face">${back(O.k,s)}</div><div class="face fr">${wrapCard(p.c,p.fin,p.serial,s)}</div></div></div>`).join("")+`</div>`;
  setTop();
  $("stack").addEventListener("click",e=>{if(e.target.closest(".rc.top"))step()});
  act.innerHTML=`<span class="tip" id="tip">${t("tapFlip")}</span><button class="bk wh sm" id="rall">${t("revealAll")}</button>`;
  $("rall").addEventListener("click",revealAll);
}
function setTop(){
  const all=[...stage.querySelectorAll(".rc")];
  all.forEach((rc,i)=>{rc.style.setProperty("--k",Math.max(0,i-O.i));rc.classList.toggle("top",i===O.i)});
  const top=all[O.i];if(top){const kb=top.querySelector(".kb");kb.style.setProperty("--gi",GI[O.cards[O.i].c.t]);kb.style.setProperty("--gc",TC[O.cards[O.i].c.t]);top.tabIndex=0;top.setAttribute("role","button");top.setAttribute("aria-label",t("tapFlip"));top.focus({preventScroll:true})}
  $("ocnt").textContent=`${Math.min(O.i+1,O.cards.length)} / ${O.cards.length}`;
  const tip=$("tip");if(tip)tip.textContent=t("tapFlip");
}
async function step(fast){
  if(busy||!O||O.done||O.n>1)return;busy=true;const o=O;
  const rc=stage.querySelectorAll(".rc")[O.i];
  if(rc){if(!rc.classList.contains("on"))await reveal(rc,O.cards[O.i],fast);else await sendToTray(rc)}
  if(O===o)busy=false;
}
async function reveal(rc,p,fast){
  const tt=p.c.t,o=O;
  stage.querySelector(".rban")?.remove();stage.querySelector(".tags")?.remove();
  if(tt>=3&&!rm){rc.classList.add("charge");sfx.charge(tt);await wait((fast?220:380)+tt*(fast?60:110));rc.classList.remove("charge")}
  if(O!==o)return;
  rc.classList.add("on");const g=grant(p);O.gain.coins+=g.coins;O.gain.xp+=g.xp;if(g.isNew)O.gain.news++;save();
  await wait(rm?0:300);if(O!==o)return;
  setAcc(SETS[O.k].acc,.5);sfx.flip(tt);
  const r=rc.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  burst(x,y,10+tt*16+p.fin*24,[TC[tt],"#fff",p.fin===2?"#ffcf0a":TC[tt]],.7+tt*.16,tt>=3?"spark":"conf");
  const big=tt>=5||p.fin===2;
  if(big){sfx.big();shake();rain([TC[tt],"#ffcf0a","#fff","#e2303e","#39c6dd"],tt>=6?260:170)}
  const col=p.fin===2?"#d2a548":TC[tt],word=p.fin===2&&tt<5?t("gold")+" !":rn(tt)+(tt>=4?" !":"");
  stage.insertAdjacentHTML("beforeend",`<div class="rban${tt<2&&!p.fin?" lo":""}" style="--c:${col};--s:${O.s}" aria-label="${word}">${tt<2&&!p.fin?word:[...word].map((ch,i)=>ch===" "?" ":`<span class="ch" style="--i:${i}" aria-hidden="true">${ch}</span>`).join("")}</div><div class="tags" style="--s:${O.s}">${g.isNew?`<span class="n">${t("isNew")}</span>`:""}${p.fin===1?`<span class="f">${t("numbered")} ${String(p.serial).padStart(4,"0")}/1000</span>`:""}${p.fin===2?`<span class="g">${t("gold")} ${String(p.serial).padStart(3,"0")}/100</span>`:""}${g.coins?`<span class="c">${COIN}+${g.coins}</span>`:""}</div>`);
  if(g.coins)setTimeout(sfx.coin,350);
  tilt(rc.querySelector(".card"));
  const tip=$("tip");if(tip)tip.textContent=t("tapNext");
  if(fast)await wait(rm?0:big?1600:tt>=3?750:420);
}
async function sendToTray(rc){
  const o=O,slot=tray.children[O.i],sr=slot.getBoundingClientRect(),rr=rc.getBoundingClientRect();
  rc.style.setProperty("--tx",(sr.left+sr.width/2-(rr.left+rr.width/2))+"px");rc.style.setProperty("--ty",(sr.top+sr.height/2-(rr.top+rr.height/2))+"px");
  rc.classList.add("away");sfx.swoosh();stage.querySelector(".rban")?.remove();stage.querySelector(".tags")?.remove();
  const p=O.cards[O.i];
  await wait(rm?0:380);if(O!==o)return;
  slot.innerHTML=wrapCard(p.c,p.fin,p.serial,+getComputedStyle(tray).getPropertyValue("--ts"));
  O.i++;setAcc(SETS[O.k].acc,.5);
  if(O.i>=O.cards.length){await wait(250);if(O===o)results()}else setTop();
}
async function revealAll(){
  $("rall")?.remove();const o=O;
  while(O===o&&!O.done&&O.i<O.cards.length){busy=false;await step(true);if(O!==o||O.done)return;busy=false;await step(true)}
}
async function deal10(){
  const o=O,all=O.packs.flat().sort((a,b)=>(a.c.t+a.fin*.5)-(b.c.t+b.fin*.5));O.cards=all;
  const cols=innerWidth<640?5:10,rows=Math.ceil(all.length/cols),gap=10;
  const s=Math.max(.16,Math.min((innerWidth-40-(cols-1)*gap)/(cols*300),(innerHeight-230-(rows-1)*gap)/(rows*420),.3));
  stage.innerHTML=`<div class="grid10" style="--s:${s};grid-template-columns:repeat(${cols},calc(300px*var(--s)))">`+all.map((p,i)=>`<div class="rc t${p.c.t}" style="--k:0;animation-delay:${i*.012}s"><div class="flip"><div class="face">${back(O.k,s)}</div><div class="face fr">${wrapCard(p.c,p.fin,p.serial,s)}</div></div></div>`).join("")+`</div>`;
  await wait(rm?0:900);
  const els=[...stage.querySelectorAll(".rc")];let topP=null;
  for(let i=0;i<els.length;i++){if(O!==o)return;const p=all[i],g=grant(p);O.gain.coins+=g.coins;O.gain.xp+=g.xp;if(g.isNew)O.gain.news++;els[i].classList.add("on");
    if(i%3===0||p.c.t>=3)sfx.flip(Math.min(p.c.t,3));
    if(p.c.t>=3){const r=els[i].getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,10+p.c.t*8,[TC[p.c.t],"#fff"],.6,"spark")}
    if(!topP||p.c.t*10+p.fin*7>topP.c.t*10+topP.fin*7)topP=p;
    await wait(rm?0:p.c.t>=4?260:55)}
  save();if(O!==o)return;
  if(topP&&(topP.c.t>=4||topP.fin===2))await spotlight(topP);
  if(O===o)results();
}
function spotlight(p){
  const tt=p.c.t,c=p.fin===2&&tt<5?"#d2a548":TC[tt];
  sfx.big();shake();rain([c,"#ffcf0a","#fff","#e2303e","#39c6dd"],tt>=6?260:170);
  const s=Math.min(1.05,(innerHeight-240)/420,(innerWidth-40)/300);
  spotEl=document.createElement("div");spotEl.className="spot";spotEl.style.setProperty("--c",c);
  spotEl.innerHTML=`<div class="rays"></div><div class="ban">${p.fin===2&&tt<5?t("gold"):rn(tt)} !</div>${wrapCard(p.c,p.fin,p.serial,s)}<small>${t("tapGo")}</small>`;
  document.body.append(spotEl);tilt(spotEl.querySelector(".card"));
  return new Promise(res=>{const el=spotEl,close=()=>{if(!el.isConnected)return res();el.remove();if(spotEl===el)spotEl=null;res()};el.addEventListener("click",close);setTimeout(close,3600)});
}
function results(){
  if(!O||O.done)return;O.done=true;
  finishPack();const before=O.before,up=S.lvl-before.lvl;drawHead();
  tray.style.display="none";$("ocnt").textContent="";
  const seen=new Set(),cards=O.n>1?[...O.cards].sort((a,b)=>(b.c.t*10+b.fin*7)-(a.c.t*10+a.fin*7)).filter(p=>{const k=keyOf(p.c.id,p.fin);return !seen.has(k)&&seen.add(k)}).slice(0,5):O.cards;
  const s=Math.max(.3,Math.min(.55,(innerWidth-40-4*14)/(5*300),(innerHeight-440)/420));
  const k=O.k,price=SETS[k].price*O.n,n=O.n;
  stage.innerHTML=`<div class="res"><h2>${n>1?t("res10"):t("resT")}</h2><div class="fan2">${cards.map((p,i)=>`<div class="ci" data-id="${keyOf(p.c.id,p.fin)}" style="animation-delay:${i*.08}s">${p.g&&p.g.isNew?`<span class="nw">${t("isNew")}</span>`:""}${wrapCard(p.c,p.fin,p.serial,s)}</div>`).join("")}</div>`+
    `<div class="sumr"><div><b id="rn0">0</b><span>${t("rNew")}</span></div><div><b id="rn2">0</b><span>${t("rXp")}</span></div></div>`+
    `<div class="xpb"><div class="row2"><span>${t("level")} <b id="rlv">${before.lvl}</b></span><span id="rxp">${nf(before.xp)} / ${nf(need(before.lvl))} XP</span></div><div class="bar"><i id="rbar" style="width:${before.xp/need(before.lvl)*100}%"></i></div></div></div>`;
  act.innerHTML=`<button class="bk ${BTN[k]}" id="again"${S.coins<price?" disabled":""}>${n>1?t("again10"):t("again")} ${COIN}${price}</button><button class="bk wh" id="tocoll">${t("toColl")}</button><button class="bk ink sm" id="stop">${t("close")}</button>`;
  [[O.gain.news,"rn0",""],[O.gain.coins,"rn1","+"],[O.gain.xp,"rn2","+"]].forEach(([v,id,pre],i)=>{const t0=performance.now()+i*180;const st=nn=>{const el=$(id);if(!el)return;const kk=Math.max(0,Math.min(1,(nn-t0)/800));el.textContent=pre+nf(Math.round(v*(1-Math.pow(1-kk,3))));if(kk<1)requestAnimationFrame(st);else if(v&&id==="rn1")sfx.coin()};requestAnimationFrame(st)});
  setTimeout(()=>{const b=$("rbar");if(!b)return;const fin=()=>{$("rxp")&&($("rxp").textContent=`${nf(S.xp)} / ${nf(need(S.lvl))} XP`)};
    if(up){b.style.width="100%";setTimeout(()=>{if(!$("rbar"))return;$("rlv").textContent=S.lvl;b.style.transition="none";b.style.width="0";void b.offsetWidth;b.style.transition="";b.style.width=(S.xp/need(S.lvl)*100)+"%";fin();sfx.lvl();rain(["#ffcf0a","#fff","#e2303e"],140);toast(t("lvlUp",{n:S.lvl}),t("lvlUpT"))},900)}
    else{b.style.width=(S.xp/need(S.lvl)*100)+"%";fin()}},500);
  setAcc(SETS[k].acc,.6);
  $("again").addEventListener("click",()=>{sfx.click();openPack(k,"buy",n)});
  $("tocoll").addEventListener("click",()=>{closeOv();show("coll")});
  $("stop").addEventListener("click",closeOv);
  $("again").focus({preventScroll:true});
}
function closeOv(){
  if(O&&!O.done)finishPack();
  ov.classList.remove("on");document.body.style.overflow="";O=null;busy=false;stage.innerHTML="";act.innerHTML="";tray.innerHTML="";if(spotEl){spotEl.remove();spotEl=null}
  drawHead();drawFree();if(view==="shop"){drawProducts();drawShop()}if(view==="coll")drawColl();
}
$("oclose").addEventListener("click",closeOv);

/* ================= battle ================= */
const BT={fr:{
 fTitle:"Combat",fSub:"Choisis 3 cartes de ta collection, puis affronte un adversaire de ton niveau en 3 contre 3.",
 rank:"Rang",wins:"victoires",losses:"défaites",deckT:"Ton équipe",deckP:"Touche une carte pour l'ajouter, touche un emplacement pour la retirer.",pickT:"Ta collection",
 empty:"Vide",go:"Lancer le combat",need3:"Choisis 3 cartes",noCards:"Ouvre des boîtes pour avoir des cartes à faire combattre.",sameChar:"Ce personnage est déjà dans ton équipe.",
 search:"Recherche d'un adversaire",range:"Elo {a} à {b}",cancel:"Annuler",noPlayer:"Aucun joueur de ton niveau en ligne. Un bot prend la place !",
 vs:"Contre",bot:"Bot",loading:"Mise en place de l'arène…",
 yourTurn:"À toi de jouer",foeTurn:"Tour de l'adversaire",basic:"Attaque",special:"Spéciale",used:"Déjà utilisée",swap:"Changer",swapT:"Qui entre en jeu ?",back:"Retour",
 dmgApprox:"≈ {n} dégâts",forfeit:"Abandonner",forfeitC:"Abandonner compte comme une défaite. Clique encore pour confirmer.",
 stunned:"{n} est étourdi et passe son tour !",poisoned:"{n} subit le poison",ko:"{n} est K.O. !",enters:"{n} entre en jeu !",crit:"Coup critique !",
 win:"Victoire !",lose:"Défaite…",eloT:"Elo",again:"Rejouer",toDeck:"Changer d'équipe",reward:"Récompense",capT:"Plus de pièces aujourd'hui : les 10 combats payés sont faits. Elo et XP continuent.",
 eff:{burst:"Gros coup : ×2,2 dégâts",multi:"3 coups rapides",drain:"Frappe et se soigne",heal:"Soigne 45 % de sa vie",shield:"Divise par deux les 2 prochains coups reçus",stun:"Frappe et étourdit 1 tour",poison:"Empoisonne pendant 3 tours",buff:"+50 % d'attaque jusqu'à la fin"},
 st:{shield:"Bouclier",stun:"Étourdi",poison:"Poison",buff:"Boost"},atk:"Attaque",hp:"Vie"},
en:{
 fTitle:"Battle",fSub:"Pick 3 cards from your collection, then face an opponent of your level in a 3 versus 3.",
 rank:"Rank",wins:"wins",losses:"losses",deckT:"Your team",deckP:"Tap a card to add it, tap a slot to remove it.",pickT:"Your collection",
 empty:"Empty",go:"Start the battle",need3:"Pick 3 cards",noCards:"Open boxes to get cards to battle with.",sameChar:"This character is already in your team.",
 search:"Looking for an opponent",range:"Elo {a} to {b}",cancel:"Cancel",noPlayer:"No player of your level online. A bot takes the spot!",
 vs:"Versus",bot:"Bot",loading:"Setting up the arena…",
 yourTurn:"Your turn",foeTurn:"Opponent's turn",basic:"Attack",special:"Special",used:"Already used",swap:"Switch",swapT:"Who comes in?",back:"Back",
 dmgApprox:"≈ {n} damage",forfeit:"Forfeit",forfeitC:"Forfeiting counts as a loss. Click again to confirm.",
 stunned:"{n} is stunned and skips the turn!",poisoned:"{n} takes poison damage",ko:"{n} is K.O.!",enters:"{n} enters the fight!",crit:"Critical hit!",
 win:"Victory!",lose:"Defeat…",eloT:"Elo",again:"Play again",toDeck:"Change team",reward:"Reward",capT:"No more coins today: your 10 paid fights are done. Elo and XP still count.",
 eff:{burst:"Big hit: ×2.2 damage",multi:"3 quick hits",drain:"Hits and heals itself",heal:"Heals 45% of its life",shield:"Halves the next 2 hits taken",stun:"Hits and stuns for 1 turn",poison:"Poisons for 3 turns",buff:"+50% attack until the end"},
 st:{shield:"Shield",stun:"Stunned",poison:"Poison",buff:"Boost"},atk:"Attack",hp:"Life"}};
const bt=k=>{const v=BT[S.lang][k];return v};
const btf=(k,v)=>{let s=BT[S.lang][k];for(const x in v)s=s.replace("{"+x+"}",v[x]);return s};
const RANKS=[[0,"Bronze","Bronze","#c98a55"],[1100,"Argent","Silver","#8fa2b8"],[1250,"Or","Gold","#f0b400"],[1400,"Platine","Platinum","#28b8d0"],[1600,"Diamant","Diamond","#6f7dff"],[1800,"Légende","Legend","#ff3d77"]];
S.elo=S.elo??1000;S.wl=S.wl||[0,0];S.deck=Array.isArray(S.deck)?S.deck:[];
const rankOf=e=>{let r=RANKS[0];for(const x of RANKS)if(e>=x[0])r=x;return r};
const rankName=r=>S.lang==="fr"?r[1]:r[2];
function fstats(c,fin,serial){const pts=PTS[c.set][c.t];let atk=ATK[c.img]??Math.round(pts/2),hp=(pts-atk)*2;const ex=fin===2?5:fin===1?1:0;if(ex){if(serial%2)atk+=ex;else hp+=ex*2}return{atk,hp:hp*3}}
const mv=c=>MOVES[c.img]||["Coup","Hit","Super coup","Super hit","burst"];
const mvName=(c,sp)=>{const m=mv(c);return S.lang==="fr"?m[sp?2:0]:m[sp?3:1]};
const deckOk=()=>S.deck.filter(k=>S.own[k]&&CARDS[k.split("|")[0]]);
const parseKey=k=>{const [id,f]=k.split("|"),fin=+(f||0),o=S.own[k];return{c:CARDS[id],fin,serial:fin&&o?o.sers[0]:0,key:k}};

let lbAt=0;
async function drawLb(force){
  if(!force&&Date.now()-lbAt<15000)return;lbAt=Date.now();
  let r;try{r=await rpc("leaderboard")}catch(e){return}
  const L=$("lbl");if(!L)return;
  L.innerHTML=r.top.length?r.top.map(x=>`<li class="${x.me?"me":""}"><span class="rk">${x.r}</span><i class="dot" style="background:${rankOf(x.e)[3]}"></i><span class="nm">${esc(x.n)}</span><span class="wl">${x.w} ${t("lbV")} · ${x.l} ${t("lbD")}</span><span class="el">${x.e}</span></li>`).join(""):`<li class="emp">${t("lbEmpty")}</li>`;
  $("lbme").innerHTML=r.me?`${t("lbMe")}<b>#${r.me.r}</b>`:"";
}
function drawFight(){
  S.deck=deckOk();drawLb();
  $("fsub").textContent=bt("fSub");$("fdeckT").textContent=bt("deckT");$("fdeckP").textContent=bt("deckP");$("fpickT").textContent=bt("pickT");
  const r=rankOf(S.elo),nx=RANKS.find(x=>x[0]>S.elo);
  $("frank").innerHTML=`<div class="emb" style="--c:${r[3]}"><b>${rankName(r)[0]}</b></div><div><small>${bt("rank")}</small><h3>${rankName(r)}</h3><div class="eloL"><b>${S.elo}</b> Elo${nx?` · ${rankName(nx)} : ${nx[0]}`:""}</div><div class="bar"><i style="width:${nx?Math.max(4,(S.elo-r[0])/(nx[0]-r[0])*100):100}%;background:${r[3]}"></i></div><p>${S.wl[0]} ${bt("wins")} · ${S.wl[1]} ${bt("losses")}</p></div>`;
  $("dslots").innerHTML=[0,1,2].map(i=>{const k=S.deck[i];const ds=innerWidth<640?.3:.5,sz=`width:${300*ds}px;height:${420*ds}px`;if(!k)return `<div class="dslot empty" style="${sz}"><span>+</span><small>${bt("empty")}</small></div>`;const p=parseKey(k),st=fstats(p.c,p.fin,p.serial);
    return `<div class="dslot" data-rm="${i}" role="button" tabindex="0" style="${sz}">${wrapCard(p.c,p.fin,p.serial,ds)}<div class="stc"><span>⚔ ${st.atk}</span><span>❤ ${st.hp}</span></div></div>`}).join("");
  $("fgo").disabled=S.deck.length<3;$("fgo").querySelector("span").textContent=S.deck.length<3?bt("need3"):bt("go");
  const keys=[];for(const c of Object.values(CARDS))for(const f of [2,1,0]){const k=keyOf(c.id,f);if(S.own[k])keys.push(k)}
  keys.sort((a,b)=>{const A=parseKey(a),B=parseKey(b);return (B.c.t*3+B.fin)-(A.c.t*3+A.fin)||plain(cname(A.c)).localeCompare(plain(cname(B.c)))});
  const s=innerWidth<640?.42:.45;
  $("fpool").innerHTML=keys.length?keys.map(k=>{const p=parseKey(k),st=fstats(p.c,p.fin,p.serial),inDeck=S.deck.includes(k),same=!inDeck&&S.deck.some(d=>d.split("|")[0]===p.c.id);
    return `<div class="ci fpick${inDeck?" in":""}${same?" same":""}" data-pick="${k}" tabindex="0" role="button">${wrapCard(p.c,p.fin,p.serial,s)}<div class="stc"><span>⚔ ${st.atk}</span><span>❤ ${st.hp}</span></div></div>`}).join(""):`<p class="empty">${bt("noCards")}</p>`;
}
document.addEventListener("click",e=>{
  if(view!=="fight"||e.target.closest(".bt,.vw"))return;
  const pk=e.target.closest("[data-pick]");if(pk){const k=pk.dataset.pick;sfx.click();
    if(S.deck.includes(k))S.deck=S.deck.filter(x=>x!==k);
    else if(S.deck.some(d=>d.split("|")[0]===k.split("|")[0]))toast(bt("sameChar"),"");
    else if(S.deck.length<3)S.deck.push(k);else{S.deck[2]=k}
    save();drawFight();return}
  const rm=e.target.closest("[data-rm]");if(rm){sfx.click();S.deck.splice(+rm.dataset.rm,1);save();drawFight()}
});

/* ---------- three.js, loaded only when a battle starts ---------- */
let threeP=null;
const loadThree=()=>threeP||(threeP=new Promise((res,rej)=>{const s=document.createElement("script");s.src="vendor/three.min.js";s.onload=()=>res(window.THREE);s.onerror=rej;document.head.append(s)}));
const brickCache={};
const loadBricks=img=>brickCache[img]||(brickCache[img]=fetch("bricks/"+img+".json").then(r=>r.ok?r.json():null).catch(()=>null));

let G=null; // the 3D arena
function initArena(){
  const T=THREE,cv=$("bcv");
  const renderer=new T.WebGLRenderer({canvas:cv,antialias:true});renderer.setPixelRatio(Math.min(2,devicePixelRatio));
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.outputEncoding=T.sRGBEncoding;
  const scene=new T.Scene();scene.background=new T.Color("#dfe8f1").convertSRGBToLinear();scene.fog=new T.Fog(scene.background,22,46);
  const cam=new T.PerspectiveCamera(36,1,.1,120);
  scene.add(new T.HemisphereLight(0xffffff,0xaebdd2,.95));
  const sun=new T.DirectionalLight(0xffffff,1.05);sun.position.set(5,12,8);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0005;
  Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:40});scene.add(sun);
  const fill=new T.DirectionalLight(0xdbe6ff,.4);fill.position.set(-7,5,-5);scene.add(fill);
  const lin=h=>new T.Color(h).convertSRGBToLinear();
  const floor=new T.Mesh(new T.CylinderGeometry(7.2,7.6,.6,72),new T.MeshStandardMaterial({color:lin("#7cc0e6"),roughness:.8}));floor.position.y=-.3;floor.receiveShadow=true;scene.add(floor);
  const rim=new T.Mesh(new T.CylinderGeometry(7.75,8.1,.4,72),new T.MeshStandardMaterial({color:lin("#3f8fc0"),roughness:.7}));rim.position.y=-.45;rim.receiveShadow=true;scene.add(rim);
  const line=new T.Mesh(new T.BoxGeometry(.08,.02,9),new T.MeshStandardMaterial({color:lin("#b9e0f4")}));line.position.y=.005;scene.add(line);
  // pooled brick particles
  const PN=420,pmesh=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial({roughness:.5}),PN);pmesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  pmesh.instanceColor=new T.InstancedBufferAttribute(new Float32Array(PN*3),3);pmesh.castShadow=true;scene.add(pmesh);
  const parts=Array.from({length:PN},()=>({life:0}));
  G={T,renderer,scene,cam,lin,pmesh,parts,pi:0,tw:[],chars:[],fx:[],shake:0,clock:performance.now(),run:true};
  const ro=new ResizeObserver(fitArena);ro.observe(cv);G.ro=ro;fitArena();
  requestAnimationFrame(loop);
}
function fitArena(){if(!G)return;const cv=$("bcv"),w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;G.renderer.setSize(w,h,false);G.cam.aspect=w/h;G.port=w/h<1;G.cam.fov=G.port?54:36;G.cam.updateProjectionMatrix();HOME[0][0]=G.port?-1.8:-2.5;HOME[1][0]=-HOME[0][0];for(const si of [0,1]){const c=G.chars[si];if(c&&!c.busy)c.root.position.x=HOME[si][0]}}
// stud texture drawn in the shader from local brick coordinates (1 stud = 0.5 unit), on every face
function studMat(T){T=T||G.T;const m=new T.MeshStandardMaterial({color:0xffffff,roughness:.38,metalness:0});
  m.onBeforeCompile=sh=>{
    sh.vertexShader=sh.vertexShader.replace("#include <common>","#include <common>\nvarying vec3 vLP;varying vec3 vLN;").replace("#include <begin_vertex>","#include <begin_vertex>\n#ifdef USE_INSTANCING\nvLP=(instanceMatrix*vec4(transformed,1.0)).xyz;vLN=normalize(mat3(instanceMatrix)*objectNormal);\n#else\nvLP=transformed;vLN=objectNormal;\n#endif");
    sh.fragmentShader=sh.fragmentShader.replace("#include <common>","#include <common>\nvarying vec3 vLP;varying vec3 vLN;").replace("#include <color_fragment>","#include <color_fragment>\nvec3 an=abs(vLN);vec2 uv=an.x>.5?vLP.zy:(an.y>.5?vLP.xz:vLP.xy);vec2 f=fract(uv*2.0+.5)-.5;float r=length(f);float ring=smoothstep(.16,.2,r)*(1.-smoothstep(.25,.29,r));float hi=1.-smoothstep(0.,.16,r);float g=smoothstep(.44,.5,max(abs(f.x),abs(f.y)));diffuseColor.rgb*=1.-.24*ring-.12*g;diffuseColor.rgb+=.06*hi;")};
  return m}
function buildChar(data,img){
  const T=G.T,root=new T.Group(),bob=new T.Group(),model=new T.Group();root.add(bob);bob.add(model);
  const mat=studMat();
  if(!data){// no brick file: the card picture on a board
    const tex=new T.TextureLoader().load(img+".webp");tex.encoding=T.sRGBEncoding;const sp=new T.Sprite(new T.SpriteMaterial({map:tex}));sp.scale.set(3.2,3.2,1);sp.position.y=1.7;bob.add(sp);
    return{root,bob,model,mat,eyes:null,meshes:[],cols:["#ffffff"],h:3.4}}
  const eyeN=new Set(["Yeux","Pupilles","Reflets","Contour"]),B=data.b;
  let mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9],en=[1e9,1e9,1e9],ex=[-1e9,-1e9,-1e9],ne=0;
  const P=B.map(b=>{const p=[b[0],b[2],-b[1]],s=[b[3],b[5],b[4]],eye=eyeN.has(data.names[b[7]]);
    for(let i=0;i<3;i++){mn[i]=Math.min(mn[i],p[i]-s[i]/2);mx[i]=Math.max(mx[i],p[i]+s[i]/2);if(eye){en[i]=Math.min(en[i],p[i]-s[i]/2);ex[i]=Math.max(ex[i],p[i]+s[i]/2)}}if(eye)ne++;return{p,s,col:data.pal[b[6]],eye}});
  const h=mx[1]-mn[1],wd=Math.max(mx[0]-mn[0],mx[2]-mn[2]),k=Math.min(3.4/h,4.2/wd);
  model.scale.setScalar(k);model.position.set(-(mn[0]+mx[0])/2*k,-mn[1]*k,-(mn[2]+mx[2])/2*k);
  const eyes=new T.Group(),ec=ne?[(en[0]+ex[0])/2,(en[1]+ex[1])/2,(en[2]+ex[2])/2]:[0,0,0];eyes.position.set(...ec);model.add(eyes);
  const geo=new T.BoxGeometry(1,1,1),dummy=new T.Object3D(),meshes=[];
  for(const isEye of [false,true]){const L=P.filter(q=>q.eye===isEye);if(!L.length)continue;
    const m=new T.InstancedMesh(geo,mat,L.length);m.castShadow=true;m.receiveShadow=true;
    L.forEach((q,i)=>{dummy.position.set(q.p[0]-(isEye?ec[0]:0),q.p[1]-(isEye?ec[1]:0),q.p[2]-(isEye?ec[2]:0));dummy.scale.set(q.s[0],q.s[1],q.s[2]);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix);m.setColorAt(i,G.lin(q.col))});
    m.userData.L=L;(isEye?eyes:model).add(m);meshes.push(m)}
  return{root,bob,model,mat,eyes:ne?eyes:null,meshes,cols:[...new Set(P.filter(q=>!q.eye).map(q=>q.col))].slice(0,6),h:3.4,blink:performance.now()+2000+Math.random()*2000}
}
const ease={out:x=>1-Math.pow(1-x,3),in:x=>x*x*x,io:x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,back:x=>1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2),el:x=>x===0||x===1?x:Math.pow(2,-10*x)*Math.sin((x*10-.75)*2.094)+1};
const tween=(dur,fn,e=ease.out)=>new Promise(res=>{if(!G)return res();G.tw.push({t0:performance.now(),dur:rm?1:dur,fn,e,res})});
function spawn(pos,n,cols,pw=1,up=0){if(!G||rm)return;const T=G.T;for(let i=0;i<n;i++){const p=G.parts[G.pi=(G.pi+1)%G.parts.length];const a=Math.random()*Math.PI*2,sp=(1+Math.random()*3)*pw;
  p.pos=new T.Vector3(pos.x+(Math.random()-.5)*.6,pos.y+(Math.random()-.5)*.6,pos.z+(Math.random()-.5)*.6);p.vel=new T.Vector3(Math.cos(a)*sp,(2+Math.random()*4)*pw+up,Math.sin(a)*sp);p.life=1;p.dec=.6+Math.random()*.6;p.size=.08+Math.random()*.14;p.g=up?-2:9;p.col=G.lin(cols[i%cols.length]);p.rot=Math.random()*6}}
function loop(now){
  if(!G||!G.run)return;const dt=Math.min(.05,(now-G.clock)/1000);G.clock=now;const T=G.T,t=now/1000;
  G.tw=G.tw.filter(w=>{const k=Math.min(1,(now-w.t0)/w.dur);w.fn(w.e(k));if(k>=1){w.res();return false}return true});
  for(const c of G.chars){if(!c||!c.root.visible)continue;
    if(!c.busy){c.bob.position.y=.07*Math.sin(t*2.2+c.ph);const s=1+.025*Math.sin(t*4.4+c.ph);c.bob.scale.set(1/Math.sqrt(s),s,1/Math.sqrt(s))}
    if(c.eyes){if(now>c.blink){c.eyes.scale.y=.12;if(now>c.blink+120){c.eyes.scale.y=1;c.blink=now+2200+Math.random()*2600}}}
    if(c.shieldM){c.shieldM.rotation.y+=dt*.6;c.shieldM.material.opacity=.22+.06*Math.sin(t*5)}
    if(c.stars){c.stars.rotation.y+=dt*4;c.stars.visible=true}
    if(c.poisonOn&&Math.random()<dt*5)spawn(c.root.position.clone().add(new T.Vector3(0,c.h*.6,0)),1,["#7be35a","#b25cff"],.3,1)
    if(c.buffOn&&Math.random()<dt*7)spawn(c.root.position.clone().add(new T.Vector3((Math.random()-.5)*1.6,.2,(Math.random()-.5)*1.2)),1,["#ff8a1f","#ffd60a"],.25,2)}
  const dum=new T.Object3D(),pm=G.pmesh;
  G.parts.forEach((p,i)=>{if(p.life>0){p.life-=p.dec*dt;p.vel.y-=p.g*dt;p.pos.addScaledVector(p.vel,dt);if(p.pos.y<.05&&p.g>0){p.pos.y=.05;p.vel.y*=-.35;p.vel.x*=.7;p.vel.z*=.7}p.rot+=dt*5;
    dum.position.copy(p.pos);dum.rotation.set(p.rot,p.rot*.7,0);dum.scale.setScalar(p.size*Math.min(1,p.life*3));pm.setColorAt(i,p.col)}else dum.scale.setScalar(0);dum.updateMatrix();pm.setMatrixAt(i,dum.matrix)});
  pm.instanceMatrix.needsUpdate=true;if(pm.instanceColor)pm.instanceColor.needsUpdate=true;
  // camera: wide shot, slow sway, shake on hits
  const asp=G.cam.aspect||1.5,tn=Math.tan(G.cam.fov*Math.PI/360),z=G.port?Math.max(9,9/(2*tn*asp)):Math.max(12.5,13.5/(2*tn*asp)),y=3.2+z*.12;G.shake*=.88;G.scene.fog.near=z+4;G.scene.fog.far=z+30;
  G.cam.position.set(Math.sin(t*.25)*.6+(Math.random()-.5)*G.shake,y+(Math.random()-.5)*G.shake,z);G.cam.lookAt(0,1.5,0);
  G.renderer.render(G.scene,G.cam);
  placeTags();
  requestAnimationFrame(loop);
}
function disposeArena(){if(!G)return;G.run=false;G.ro.disconnect();G.renderer.dispose();G=null}

/* ---------- battle state ---------- */
let BB=null; // current battle
const HOME=[[-2.5,0,.6,.62],[2.5,0,.6,-.62]];
function mkF(p){const st=fstats(p.c,p.fin,p.serial);return{...p,atk:st.atk,hpMax:st.hp,hp:st.hp,used:false,shield:0,poison:0,pdmg:0,stun:false,buff:1,ko:false}}
const BOTN=["Brique","Tenon","Plaquette","Charnière","Rotule","Boulon","Cliquet","Tasseau"];
function botDeck(){
  const avg=BB.teams[0].f.reduce((a,f)=>a+f.c.t,0)/3,et=Math.max(0,Math.min(6,(S.elo-900)/140)),T0=Math.round((avg+et)/2);
  const pool=Object.values(CARDS),pick=[];let n=0;
  while(pick.length<3&&n<2000){n++;const c=pool[Math.floor(Math.random()*pool.length)];if(Math.abs(c.t-T0)>(n<1200?1:3))continue;if(pick.some(p=>p.c.img===c.img))continue;
    const r=Math.random(),fin=r<.03?2:r<.15?1:0;pick.push({c,fin,serial:fin?1+Math.floor(Math.random()*(fin===2?100:1000)):0,key:c.id})}
  return pick.map(mkF);
}
const cur=t=>t.f[t.a];
function openBattleScreen(){$("bt").classList.add("on");document.body.style.overflow="hidden"}
function closeBattle(){disposeArena();BB=null;$("bt").classList.remove("on");document.body.style.overflow="";$("bscreen").innerHTML="";$("bact").innerHTML="";$("bme").innerHTML="";$("bfoe").innerHTML="";$("btags").innerHTML="";drawHead();if(view==="fight")drawFight()}
// 1) matchmaking: 10 seconds of search, then a bot
async function startSearch(){
  if(deckOk().length<3)return;
  BB={teams:[{f:S.deck.map(parseKey).map(mkF),a:0,name:S.lang==="fr"?"Toi":"You"},{f:[],a:0}],over:false,id:Math.random()};
  const me=BB;openBattleScreen();
  $("bscreen").className="bscreen on";
  $("bscreen").innerHTML=`<div class="srch"><div class="radar"><i></i><i></i><i></i><b id="scount">10</b></div><h2>${bt("search")}<span class="dots"><i>.</i><i>.</i><i>.</i></span></h2><p id="srange"></p><div class="sdeck">${BB.teams[0].f.map(f=>wrapCard(f.c,f.fin,f.serial,innerWidth<640?.3:.4)).join("")}</div><button class="bk wh sm" id="scancel">${bt("cancel")}</button></div>`;
  $("scancel").onclick=()=>{sfx.click();closeBattle()};
  loadThree().catch(()=>{});
  for(let s=10;s>0;s--){if(BB!==me)return;$("scount").textContent=s;const w=50+(10-s)*25;$("srange").textContent=btf("range",{a:S.elo-w,b:S.elo+w});tone(660,.05,0,"sine",.04);await wait(1000)}
  if(BB!==me)return;
  BB.teams[1]={f:botDeck(),a:0,name:bt("bot")+" "+BOTN[Math.floor(Math.random()*BOTN.length)],elo:Math.max(0,S.elo+Math.round((Math.random()-.5)*120))};
  $("bscreen").innerHTML=`<div class="srch"><h2 class="found">${bt("noPlayer")}</h2></div>`;sfx.coin();
  await wait(1300);if(BB!==me)return;
  await versus(me);
}
// 2) versus screen while the arena loads
async function versus(me){
  const tm=BB.teams,sc=innerWidth<640?.26:.36;
  const side=(t,i)=>`<div class="vside ${i?"r":"l"}"><div class="vname">${esc(t.name)}${i?` · <span>${t.elo} Elo</span>`:` · <span>${S.elo} Elo</span>`}</div><div class="vcards">${t.f.map((f,j)=>`<div style="animation-delay:${j*.1+i*.2}s">${wrapCard(f.c,f.fin,f.serial,sc)}</div>`).join("")}</div></div>`;
  $("bscreen").innerHTML=`<div class="vs">${side(tm[0],0)}<div class="vsb">VS</div>${side(tm[1],1)}<p class="vload">${bt("loading")}</p></div>`;sfx.big();
  const ok=await Promise.all([loadThree().then(()=>true).catch(()=>false),...tm.flatMap(t=>t.f.map(f=>loadBricks(f.c.img)))]);
  await wait(1600);if(BB!==me)return;
  if(!ok[0]){$("bscreen").querySelector(".vload").textContent="3D indisponible / 3D unavailable";return}
  initArena();
  for(const [si,t] of tm.entries())for(const f of t.f){f.m=buildChar(await loadBricks(f.c.img),f.c.img);f.m.ph=Math.random()*6;f.m.root.visible=false;G.scene.add(f.m.root)}
  $("bscreen").className="bscreen";$("bscreen").innerHTML="";
  drawHud();
  await enter(0,true);await enter(1,true);
  battleLoop(me);
}
function placeF(si){const f=cur(BB.teams[si]),h=HOME[si];f.m.root.position.set(h[0],h[1],h[2]);f.m.root.rotation.set(0,h[3],0);G.chars[si]=f.m}
async function enter(si,first){
  const f=cur(BB.teams[si]);placeF(si);const r=f.m.root;r.visible=true;f.m.busy=true;
  if(!first)logMsg(btf("enters",{n:plain(cname(f.c))}));
  sfx.swoosh();await tween(520,k=>{r.position.y=8*(1-k)},ease.in);
  sfx.knock(2);spawn(r.position.clone(),14,[...f.m.cols,"#ffffff"],.8);G.shake=.25;
  await tween(380,k=>{const s=1-.35*Math.sin(k*Math.PI)*(1-k);f.m.bob.scale.set(1/Math.sqrt(s),s,1/Math.sqrt(s))},ease.out);f.m.busy=false;drawHud();
}
// 3) the HUD: teams, active fighters, statuses
function plate(f,si){const pc=Math.max(0,f.hp/f.hpMax*100);
  return `<div class="bplate ${si?"r":""}"><img src="${f.c.img}.webp" alt=""><div><b>${plain(cname(f.c))}</b><small style="color:${TC[f.c.t]}">${rn(f.c.t)}${f.fin?" · "+(f.fin===2?t("gold"):t("numbered")):""}</small><div class="hpb"><i style="width:${pc}%;--hc:${pc>50?"#22c55e":pc>25?"#ffb800":"#e2303e"}"></i></div><span class="hpn">${f.hp} / ${f.hpMax}</span><div class="sts">${f.shield?`<i class="s-sh">${BT[S.lang].st.shield} ${f.shield}</i>`:""}${f.stun?`<i class="s-st">${BT[S.lang].st.stun}</i>`:""}${f.poison?`<i class="s-po">${BT[S.lang].st.poison} ${f.poison}</i>`:""}${f.buff>1?`<i class="s-bu">${BT[S.lang].st.buff}</i>`:""}</div></div></div>`}
function drawHud(){if(!BB)return;
  ["bme","bfoe"].forEach((id,si)=>{const tm=BB.teams[si];$(id).innerHTML=`<div class="tname">${esc(tm.name)}</div>${plate(cur(tm),si)}<div class="bench">${tm.f.map((f,i)=>`<span class="${f.ko?"ko":""}${i===tm.a?" on":""}"><img src="${f.c.img}.webp" alt=""><i style="width:${f.hp/f.hpMax*100}%"></i></span>`).join("")}</div>`})}
function placeTags(){if(!BB||!G)return;for(const el of $("btags").children){const f=BB.teams[+el.dataset.s]&&cur(BB.teams[+el.dataset.s]);if(!f||!f.m)continue;const v=f.m.root.position.clone();v.y+=f.m.h+.6+(+el.dataset.o||0);v.project(G.cam);const cv=$("bcv");el.style.left=((v.x+1)/2*cv.clientWidth)+"px";el.style.top=((1-v.y)/2*cv.clientHeight)+"px"}}
function pop(si,text,cls){const el=document.createElement("div");el.className="dmg "+(cls||"");el.dataset.s=si;el.dataset.o=String(Math.random()*.6);el.textContent=text;$("btags").append(el);placeTags();setTimeout(()=>el.remove(),1300)}
function logMsg(s){const l=$("blog");l.textContent=s;l.classList.remove("in");void l.offsetWidth;l.classList.add("in")}
// 4) moves and their animations
async function lunge(si,dist=1){const f=cur(BB.teams[si]),r=f.m.root,h=HOME[si],dir=si?-1:1,tx=h[0]+dir*(Math.abs(h[0])*2-2.1)*dist;f.m.busy=true;
  sfx.swoosh();await tween(150,k=>{r.position.x=h[0]-dir*.35*k;f.m.bob.rotation.z=dir*.18*k},ease.out);
  await tween(200,k=>{r.position.x=h[0]-dir*.35+(tx-h[0]+dir*.35)*k;r.position.y=Math.sin(k*Math.PI)*.9;f.m.bob.rotation.z=dir*(.18-.5*k)},ease.in)}
async function retreat(si){const f=cur(BB.teams[si]),r=f.m.root,h=HOME[si],x0=r.position.x;await tween(380,k=>{r.position.x=x0+(h[0]-x0)*k;r.position.y=Math.sin(k*Math.PI)*.5;f.m.bob.rotation.z*=.8},ease.out);f.m.bob.rotation.z=0;f.m.busy=false}
async function shoot(si,cols,big){const T=G.T,a=cur(BB.teams[si]).m,d=cur(BB.teams[1-si]).m;a.busy=true;
  await tween(180,k=>{a.bob.scale.set(1+.15*k,1-.15*k,1+.15*k)},ease.out);await tween(120,k=>{a.bob.scale.set(1.15-.25*k,.85+.3*k,1.15-.25*k)});a.bob.scale.set(1,1,1);a.busy=false;
  const n=big?7:4,grp=new T.Group();for(let i=0;i<n;i++){const m=new T.Mesh(new T.BoxGeometry(.32,.32,.32),new T.MeshStandardMaterial({color:G.lin(cols[i%cols.length]),emissive:G.lin(cols[i%cols.length]),emissiveIntensity:.35}));m.position.set((Math.random()-.5)*.6,(Math.random()-.5)*.6,(Math.random()-.5)*.6);m.castShadow=true;grp.add(m)}
  G.scene.add(grp);const p0=a.root.position.clone().add(new T.Vector3(0,a.h*.55,0)),p1=d.root.position.clone().add(new T.Vector3(0,d.h*.5,0));sfx.swoosh();
  await tween(big?420:340,k=>{grp.position.lerpVectors(p0,p1,k);grp.position.y+=Math.sin(k*Math.PI)*1.2;grp.rotation.x+=.3;grp.rotation.y+=.2},ease.io);G.scene.remove(grp)}
async function strike(si,dmg,opts={}){
  const f=cur(BB.teams[si]),m=f.m;let d=Math.max(1,Math.round(dmg));
  if(f.shield&&!opts.raw){d=Math.ceil(d/2);f.shield--;if(!f.shield)setShield(f,false)}
  f.hp=Math.max(0,f.hp-d);
  pop(si,"-"+d,(opts.crit?"crit ":"")+(opts.raw?"poi":""));
  if(!opts.raw){sfx.knock(3);noise(.12,.2,0,800);G.shake=opts.crit?.6:.32;
    spawn(m.root.position.clone().add(new G.T.Vector3(0,m.h*.5,0)),opts.crit?26:14,[...m.cols,"#ffffff"],opts.crit?1.3:.9);
    m.mat.emissive.set(0xffffff);m.mat.emissiveIntensity=.85;setTimeout(()=>{m.mat.emissiveIntensity=0},110)}
  m.busy=true;const dir=si?1:-1,h=HOME[si];
  await tween(420,k=>{const s=1-.3*Math.sin(k*Math.PI)*(1-k*.6);m.bob.scale.set(1/Math.sqrt(s),s,1/Math.sqrt(s));m.root.position.x=h[0]-dir*.45*Math.sin(k*Math.PI)},ease.out);
  m.bob.scale.set(1,1,1);m.root.position.x=h[0];m.busy=false;drawHud();return d}
async function heal(si,v){const f=cur(BB.teams[si]),m=f.m,d=Math.min(f.hpMax-f.hp,Math.round(v));f.hp+=d;pop(si,"+"+d,"heal");tone(880,.3,0,"sine",.1,1320);
  for(let i=0;i<4;i++)setTimeout(()=>spawn(m.root.position.clone().add(new G.T.Vector3(0,.3,0)),6,["#5be37a","#c9ffd6","#ffffff"],.35,2.5),i*90);
  await tween(420,k=>{const s=1+.12*Math.sin(k*Math.PI);m.bob.scale.set(s,s,s)});drawHud()}
function setShield(f,on){const T=G.T,m=f.m;if(on&&!m.shieldM){m.shieldM=new T.Mesh(new T.IcosahedronGeometry(2.3,1),new T.MeshStandardMaterial({color:G.lin("#7fdcff"),transparent:true,opacity:.25,roughness:.1,flatShading:true,depthWrite:false}));m.shieldM.position.y=1.7;m.root.add(m.shieldM)}if(!on&&m.shieldM){m.root.remove(m.shieldM);m.shieldM=null}}
function setStun(f,on){const T=G.T,m=f.m;if(on&&!m.stars){m.stars=new T.Group();for(let i=0;i<3;i++){const s=new T.Mesh(new T.BoxGeometry(.28,.28,.28),new T.MeshStandardMaterial({color:G.lin("#ffd60a"),emissive:G.lin("#ffb800"),emissiveIntensity:.5}));const a=i/3*Math.PI*2;s.position.set(Math.cos(a)*.8,0,Math.sin(a)*.8);m.stars.add(s)}m.stars.position.y=m.h+.5;m.root.add(m.stars)}if(!on&&m.stars){m.root.remove(m.stars);m.stars=null}}
async function ko(si){const f=cur(BB.teams[si]),m=f.m;f.ko=true;logMsg(btf("ko",{n:plain(cname(f.c))}));sfx.burst();G.shake=.7;setShield(f,false);setStun(f,false);m.poisonOn=m.buffOn=false;
  const T=G.T,dum=new T.Object3D(),wp=new T.Vector3();
  const data=m.meshes.map(mesh=>{const L=mesh.userData.L;return L.map((q,i)=>{const mm=new T.Matrix4();mesh.getMatrixAt(i,mm);const p=new T.Vector3(),qq=new T.Quaternion(),s=new T.Vector3();mm.decompose(p,qq,s);return{p,s,v:new T.Vector3((Math.random()-.5)*14,6+Math.random()*10,(Math.random()-.5)*14),r:new T.Vector3()}})});
  spawn(m.root.position.clone().add(new T.Vector3(0,1.5,0)),40,[...m.cols,"#ffffff"],1.6);
  await tween(1100,k=>{m.meshes.forEach((mesh,j)=>{data[j].forEach((d,i)=>{dum.position.set(d.p.x+d.v.x*k,d.p.y+d.v.y*k-22*k*k,d.p.z+d.v.z*k);dum.rotation.set(k*d.v.x,k*d.v.z,0);dum.scale.copy(d.s).multiplyScalar(1-k*.6);dum.updateMatrix();mesh.setMatrixAt(i,dum.matrix)});mesh.instanceMatrix.needsUpdate=true})},x=>x);
  m.root.visible=false;drawHud()}
async function doMove(si,special){
  const A=cur(BB.teams[si]),D=cur(BB.teams[1-si]),atk=A.atk*A.buff,type=special?mv(A.c)[4]:"basic",nm=mvName(A.c,special);
  logMsg(`${plain(cname(A.c))} : ${nm} !`);
  if(special){A.used=true;pop(si,nm,"mv");sfx.charge(5)}
  const crit=Math.random()<.12,roll=()=>atk*(.9+Math.random()*.2);
  if(type==="basic"){await lunge(si);const p=strike(1-si,roll()*(crit?1.5:1),{crit});if(crit)pop(1-si,bt("crit"),"mv");await retreat(si);await p}
  else if(type==="burst"){await shoot(si,[...A.m.cols,"#ffd60a"],true);await strike(1-si,roll()*2.2,{crit:true})}
  else if(type==="multi"){for(let i=0;i<3;i++){await lunge(si,.9);const p=strike(1-si,roll()*.8);await retreat(si);await p;if(D.hp<=0)break}}
  else if(type==="drain"){await lunge(si);const p=strike(1-si,roll()*1.5);await retreat(si);const d=await p;await heal(si,d*.6)}
  else if(type==="heal"){A.poison=0;A.m.poisonOn=false;await heal(si,A.hpMax*.45)}
  else if(type==="shield"){A.shield=2;setShield(A,true);tone(520,.4,0,"sine",.12,1040);spawn(A.m.root.position.clone().add(new G.T.Vector3(0,1.6,0)),18,["#7fdcff","#ffffff"],.6)}
  else if(type==="stun"){await shoot(si,["#ffd60a","#ffffff"]);await strike(1-si,roll()*.8);if(D.hp>0){D.stun=true;setStun(D,true)}}
  else if(type==="poison"){await shoot(si,["#7be35a","#b25cff"]);await strike(1-si,roll()*.6);if(D.hp>0){D.poison=3;D.pdmg=Math.max(1,Math.round(atk*.5*3));D.m.poisonOn=true}}
  else if(type==="buff"){A.buff=1.5;A.m.buffOn=true;sfx.lvl();spawn(A.m.root.position.clone().add(new G.T.Vector3(0,.4,0)),30,["#ff8a1f","#ffd60a"],.6,2)}
  drawHud();
}
// 5) turns
let choose=null;
function playerChoice(){return new Promise(res=>{choose=res;drawActions(true)})}
function drawActions(on){const tm=BB.teams[0],f=cur(tm);if(!on){$("bact").innerHTML=`<div class="bturn foe">${bt("foeTurn")}</div>`;return}
  const typ=mv(f.c)[4],bench=tm.f.filter((x,i)=>!x.ko&&i!==tm.a).length;
  $("bact").innerHTML=`<div class="bturn me">${bt("yourTurn")}</div><div class="bbtns">`+
   `<button class="mvb" data-mv="b"><small>${bt("basic")}</small><b>${mvName(f.c,0)}</b><span>${btf("dmgApprox",{n:Math.round(f.atk*f.buff)})}</span></button>`+
   `<button class="mvb sp" data-mv="s"${f.used?" disabled":""}><small>${bt("special")} · 1×</small><b>${mvName(f.c,1)}</b><span>${f.used?bt("used"):BT[S.lang].eff[typ]}</span></button>`+
   `<button class="mvb sw" data-mv="w"${bench?"":" disabled"}><small>⇄</small><b>${bt("swap")}</b></button></div>`;
}
$("bact").addEventListener("click",e=>{const b=e.target.closest("[data-mv]");if(!b||b.disabled||!choose)return;sfx.click();
  if(b.dataset.mv==="w"){pickBench(true).then(i=>{if(i==null)return;const r=choose;choose=null;r({swap:i})});return}
  const r=choose;choose=null;r({special:b.dataset.mv==="s"})});
function pickBench(cancel){return new Promise(res=>{const tm=BB.teams[0];
  $("bscreen").className="bscreen on dim";$("bscreen").innerHTML=`<div class="bpick"><h2>${bt("swapT")}</h2><div class="bpl">${tm.f.map((f,i)=>f.ko||i===tm.a?"":`<button class="ci" data-b="${i}">${wrapCard(f.c,f.fin,f.serial,innerWidth<640?.4:.5)}<span class="hpn">❤ ${f.hp} / ${f.hpMax}</span></button>`).join("")}</div>${cancel?`<button class="bk wh sm" id="bpc">${bt("back")}</button>`:""}</div>`;
  const done=v=>{$("bscreen").className="bscreen";$("bscreen").innerHTML="";res(v)};
  $("bscreen").querySelectorAll("[data-b]").forEach(b=>b.onclick=()=>{sfx.click();done(+b.dataset.b)});if(cancel)$("bpc").onclick=()=>done(null)})}
async function swapIn(si,i){const tm=BB.teams[si],old=cur(tm);sfx.swoosh();await tween(300,k=>{old.m.root.position.y=k*6;old.m.root.scale.setScalar(1-k*.5)},ease.in);old.m.root.visible=false;old.m.root.scale.setScalar(1);tm.a=i;await enter(si)}
function botChoice(){const A=cur(BB.teams[1]),D=cur(BB.teams[0]),typ=mv(A.c)[4],est=A.atk*A.buff;
  if(A.used)return{special:false};
  if(typ==="heal")return{special:A.hp<A.hpMax*.45};
  if(["burst","drain","multi"].includes(typ))return{special:D.hp<=est*2.4||Math.random()<.22};
  if(["stun","poison","shield","buff"].includes(typ))return{special:Math.random()<.5};
  return{special:false}}
async function startTurn(si){const f=cur(BB.teams[si]);
  if(f.poison>0){f.poison--;logMsg(btf("poisoned",{n:plain(cname(f.c))}));await strike(si,f.pdmg/3,{raw:true});if(!f.poison)f.m.poisonOn=false;if(f.hp<=0){await ko(si);return "ko"}}
  if(f.stun){f.stun=false;setStun(f,false);logMsg(btf("stunned",{n:plain(cname(f.c))}));await wait(900);drawHud();return "skip"}
  return "go"}
async function afterKO(){for(const si of [1,0]){const tm=BB.teams[si];if(!cur(tm).ko)continue;
  const alive=tm.f.map((f,i)=>f.ko?-1:i).filter(i=>i>=0);if(!alive.length){await endBattle(si===1);return true}
  const i=si===1?alive.sort((a,b)=>tm.f[b].c.t-tm.f[a].c.t)[0]:(alive.length===1?alive[0]:await pickBench(false));tm.a=i;await enter(si)}return false}
async function battleLoop(me){
  while(BB===me&&!BB.over){
    for(const si of [0,1]){if(BB!==me||BB.over)return;
      drawActions(false);
      const s=await startTurn(si);if(BB!==me)return;
      if(s==="ko"){if(await afterKO())return;continue}
      if(s==="skip")continue;
      let c;if(si===0)c=await playerChoice();else{await wait(700);c=botChoice()}
      if(BB!==me)return;drawActions(false);
      if(c.swap!=null){await swapIn(0,c.swap);continue}
      await doMove(si,c.special);if(BB!==me)return;
      const D=cur(BB.teams[1-si]);if(D.hp<=0){await ko(1-si);if(await afterKO())return}
      await wait(250);
    }
  }
}
const FIGHT_PAID=10;                                      // only the first 10 fights of the day pay coins
async function endBattle(won){
  BB.over=true;choose=null;const foe=BB.teams[1],before=S.elo;let d=0;
  let coins=0,fxp=0,up=0;try{const lv=S.lvl,r=await rpc("fight_reward",{won,foe_elo:foe.elo}).catch(()=>rpc("fight_reward",{won}));applyState(r.state);coins=r.coins;fxp=r.xp;d=r.elo_d;up=S.lvl-lv}catch(e){}const paid=coins>0;save();
  if(won){sfx.big();rain(["#ffcf0a","#fff","#39c6dd","#e2303e"],220)}else tone(220,.6,0,"sawtooth",.08,110);
  lbAt=0;const r=rankOf(S.elo),rb=rankOf(before);
  $("bact").innerHTML="";
  $("bscreen").className="bscreen on dim";
  $("bscreen").innerHTML=`<div class="bend ${won?"w":"l"}"><h2>${won?bt("win"):bt("lose")}</h2><div class="emb big" style="--c:${r[3]}"><b>${rankName(r)[0]}</b></div><div class="rk">${rankName(r)}${r!==rb?" !":""}</div>`+
   `<div class="sumr"><div><b id="eloN">${before}</b><span>${bt("eloT")} (${d>=0?"+":""}${d})</span></div><div><b>${COIN}+${coins}</b><span>${bt("reward")} · ${Math.min(S.fPaid,FIGHT_PAID)}/${FIGHT_PAID}</span></div><div><b>+${fxp}</b><span>XP</span></div></div>`+
   `<div class="bendb"><button class="bk ${won?"aq":"red"}" id="bagain">${bt("again")}</button><button class="bk wh" id="bdeck">${bt("toDeck")}</button></div></div>`;
  const t0=performance.now();const st=n=>{const k=Math.min(1,(n-t0)/900),el=$("eloN");if(!el)return;el.textContent=Math.round(before+(S.elo-before)*ease.out(k));if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st);
  if(up)setTimeout(()=>toast(t("lvlUp",{n:S.lvl}),t("lvlUpT")),900);
  if(!paid)setTimeout(()=>toast(bt("reward"),bt("capT")),up?2600:700);
  $("bagain").onclick=()=>{sfx.click();closeBattle();startSearch()};
  $("bdeck").onclick=()=>{sfx.click();closeBattle()};
}
let ffArm=0;
$("bclose").addEventListener("click",()=>{
  if(!BB||BB.over||!G){closeBattle();return}
  if(!ffArm){ffArm=1;toast(bt("forfeit"),bt("forfeitC"));setTimeout(()=>ffArm=0,3500);return}
  ffArm=0;const foe=BB.teams[1];rpc("fight_reward",{won:false,foe_elo:foe.elo||S.elo,forfeit:true}).then(r=>{applyState(r.state);save();if(view==="fight")drawFight()}).catch(()=>{});closeBattle()});
$("fgo").addEventListener("click",()=>{if(deckOk().length<3)return;sfx.click();startSearch()});

/* ================= global events ================= */
document.addEventListener("click",e=>{
  const up=e.target.closest("[data-up]");if(up&&!up.disabled){const k=up.dataset.up,c=upCost(k);if(upL(k)<UPMAX&&S.coins>=c){up.disabled=true;const r=up.getBoundingClientRect();rpc("buy_upgrade",{k}).then(res=>{if(!res||res.err){netFail();drawUps();return}applyState(res.state);save();sfx.lvl();drawHead();drawUps();toast(t("upDone"),`${t("up_"+k)} · ${upVal(k,upL(k))}`);burst(r.left+r.width/2,r.top,24,["#f2b000","#fff","#ffd76a"],.8,"conf")}).catch(netFail);}return}
  if(e.target.closest(".spot,.vw"))return;
  if(e.target.closest(".ov")){const ci=e.target.closest(".res .ci[data-id]");if(ci)openViewer(ci.dataset.id);return}
  const go=e.target.closest("[data-go]");if(go){sfx.click();show(go.dataset.go);return}
  if(e.target.closest("[data-belt]")){sfx.click();$("belt").scrollIntoView({behavior:rm?"auto":"smooth",block:"center"});return}
  const b=e.target.closest("[data-open]");if(b&&!b.disabled){sfx.click();openPack(b.dataset.open,"buy",1,b.dataset.shiny==="1");return}
  const x=e.target.closest("[data-x10]");if(x&&!x.disabled){sfx.click();openPack(x.dataset.x10,"buy",10);return}
  const m=e.target.closest("[data-mis]");if(m){const mi=S.mis[+m.dataset.mis];if(mi&&!mi.ok&&mi.p>=mi.g){const idx=+m.dataset.mis,r=m.getBoundingClientRect();rpc("claim_mission",{i:idx}).then(res=>{if(!res||res.err){refreshState();return}applyState(res.state);sfx.coin();floatTxt(r.left+r.width/2,r.top,"+"+mi.r);burst(r.left+r.width/2,r.top,30,["#ffcf0a","#fff"],.8,"brick");save();drawHead();drawShop()}).catch(netFail)}return}
  const ci=e.target.closest(".ci[data-id]");if(ci)openViewer(ci.dataset.id);
});
$("fclaim").addEventListener("click",()=>{sfx.coin();openPack("bath","free")});
document.addEventListener("keydown",e=>{
  if(e.key==="Escape"){if(spotEl)spotEl.click();else if($("vw").classList.contains("on"))closeViewer();else if(ov.classList.contains("on"))closeOv();return}
  if(e.key!=="Enter"&&e.key!==" ")return;
  if(e.target.matches(".stage2,#hbox")){e.preventDefault();openPack(e.target.dataset.open,"buy")}
  else if(e.target.matches(".ci[data-id]")){e.preventDefault();openViewer(e.target.dataset.id)}
  else if(e.target.matches(".rc.top")){e.preventDefault();step()}
});
document.querySelector(".lang").addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.dataset.l===S.lang)return;S.lang=b.dataset.l;try{localStorage.setItem("studbox-lang",S.lang)}catch(e){}save();sfx.click();applyLang()});
$("snd").addEventListener("click",()=>{S.mute=!S.mute;save();drawHead();sfx.click()});
let armed=0;$("reset").addEventListener("click",e=>{const b=e.currentTarget;if(!armed){armed=1;b.textContent=t("resetC");b.classList.add("arm");setTimeout(()=>{armed=0;b.textContent=t("reset");b.classList.remove("arm")},3000);return}armed=0;b.disabled=true;rpc("reset_player").then(r=>{b.disabled=false;const l=S.lang;S=fresh();S.lang=l;S.own={};applyState(r.state,true);save();shownCoins=S.coins;b.classList.remove("arm");applyLang();show("shop");toast(t("fresh"),t("freshT"))}).catch(()=>{b.disabled=false;netFail()})});
addEventListener("resize",()=>{if(view==="coll")drawColl();if(view==="fight")drawFight()});


/* ================= conveyor: boxes ride the belt, buy one to open it ================= */
const BELT={"fw":2400,"fh":1100,"n":30,"period":3.0,"L":40.0,"layers":{"base":[0.01958,0.50545,0.9475,0.48545],"front":[0.02167,0.59818,0.94542,0.29818],"band":[0.01958,0.52182,0.94375,0.32091]},"boxes":{"bath":[0.32042,0.33,0.29125,0.42,0.6216],"xmas":[0.32042,0.32727,0.29292,0.42273,0.6181],"brico":[0.32042,0.30818,0.2925,0.44182,0.6189]},"track":[[-56,-0.15588,0.78127,1.08043],[-52,-0.10555,0.77226,1.07425],[-48,-0.05579,0.76335,1.06815],[-44,-0.0066,0.75453,1.06212],[-40,0.04204,0.74582,1.05616],[-36,0.09014,0.7372,1.05026],[-32,0.1377,0.72868,1.04443],[-28,0.18474,0.72026,1.03866],[-24,0.23126,0.71193,1.03295],[-20,0.27727,0.70368,1.02731],[-16,0.32279,0.69553,1.02173],[-12,0.36781,0.68747,1.01621],[-8,0.41235,0.67949,1.01075],[-4,0.45641,0.67159,1.00535],[0,0.5,0.66379,1.0],[4,0.54313,0.65606,0.99471],[8,0.58581,0.64841,0.98948],[12,0.62804,0.64085,0.9843],[16,0.66983,0.63336,0.97917],[20,0.71119,0.62596,0.9741],[24,0.75212,0.61862,0.96908],[28,0.79263,0.61137,0.96412],[32,0.83273,0.60418,0.9592],[36,0.87243,0.59707,0.95433],[40,0.91172,0.59003,0.94951],[44,0.95062,0.58307,0.94474],[48,0.98912,0.57617,0.94002],[52,1.02725,0.56934,0.93535],[56,1.065,0.56258,0.93072]],"win":[0.0782,0.8823,0.233,0.9919],"winM":[0.2543,0.7317,0.2535,0.9541]};
const BeltShop=(()=>{
  const B=BELT,stage=$("bstage"),scene=$("bscene"),band=$("bband"),lay=$("bboxes");
  const GAP=24,PAD=78,T=B.track;                      // belt speed in studs/s, distance between boxes
  const at=x=>{let i=0;while(i<T.length-2&&T[i+1][0]<x)i++;const a=T[i],b=T[i+1],k=(x-a[0])/(b[0]-a[0]);return[a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k,a[3]+(b[3]-a[3])*k]};
  const A0=at(0),rect=(el,r)=>{el.style.left=r[0]*100+"%";el.style.top=r[1]*100+"%";el.style.width=r[2]*100+"%";el.style.height=r[3]*100+"%"};
  rect($("bbase"),B.layers.base);rect($("bfront"),B.layers.front);rect(band,B.layers.band);
  band.style.backgroundImage="url(tapis/band.webp)";band.style.backgroundSize=`100% ${B.n*100}%`;
  let boxes=[],u=0,last=0,sw=1,sh=1,lastPick="";const hov=new Set();
  function layout(){const win=innerWidth<640?B.winM:B.win,W=stage.clientWidth;sw=W/(win[1]-win[0]);sh=sw*B.fh/B.fw;
    Object.assign(scene.style,{width:sw+"px",height:sh+"px",left:(-win[0]*sw)+"px",top:(PAD-win[2]*sh)+"px"});
    stage.style.height=(PAD+(win[3]-win[2])*sh)+"px";for(const b of boxes){size(b);place(b)}}
  function size(b){const r=B.boxes[b.k];b.el.style.width=r[2]*sw+"px";b.el.style.height=r[3]*sh+"px"}
  function place(b){const t=at(b.x),r=B.boxes[b.k],s=t[2];
    b.el.style.transform=`translate(${((t[0]+(r[0]-A0[0])*s)*sw).toFixed(1)}px,${((t[1]+(r[1]-A0[1])*s)*sh).toFixed(1)}px) scale(${s.toFixed(4)})`;
    b.el.style.zIndex=1000-Math.round(b.x);
    const p0=at(b.x-3),p1=at(b.x+3);b.el.style.setProperty("--sk",(Math.atan2((p1[1]-p0[1])*sh,(p1[0]-p0[0])*sw)*180/Math.PI).toFixed(2)+"deg")}
  function pick(){const W=xmasOn()?{bath:60,brico:30,xmas:10}:{bath:66,brico:34};let r=Math.random()*100;for(const k in W){r-=W[k];if(r<0)return k}return "bath"}   // belt odds: 60 % bath, 30 % DIY, 10 % Christmas
  function spawn(x){const k=pick(),el=document.createElement("div");el.className="bb";el.dataset.open=k;
    const sh=Math.random()<shinyP();if(sh){el.classList.add("shiny");el.dataset.shiny="1"}
    el.style.setProperty("--im",`url(tapis/box_${k}.webp)`);
    el.innerHTML=`<button class="tagp" data-open="${k}"${sh?' data-shiny="1"':""}></button><div class="bimg" aria-hidden="true" style="background-image:url(tapis/box_${k}.webp)"></div>`;
    const b={el,k,x,sh,blink:performance.now()+1200+Math.random()*3500};tag(b);
    lay.append(el);boxes.push(b);size(b);place(b);return b}
  function tag(b){const bt=b.el.querySelector("button"),p=priceOf(b.k);b.el.classList.toggle("gratis",p===0);bt.innerHTML=`<span class="tn">${t(b.k)}</span><span class="tp">${COIN}${p}</span>`;const C=TAGC[b.k];b.el.classList.add("tag-"+b.k);bt.style.cssText=`--tc:${C};left:${(B.boxes[b.k][4]??.5)*100}%`;
    bt.setAttribute("aria-label",`${t("buy")} : ${t(b.k)}${b.sh?" ("+t("shiny")+")":""}, ${p}`);bt.disabled=S.coins<p}
  const TAGC={bath:"#1a8fa8",xmas:"#c81f2e",brico:"#a87800"};
  function fill(){lay.innerHTML="";boxes=[];hov.clear();
    for(let x=rm?-GAP:30;x>=-56;x-=GAP)spawn(x)}
  function tick(now){requestAnimationFrame(tick);
    const dt=Math.min(.05,(now-(last||now))/1e3);last=now;
    for(const b of boxes){if(now>b.blink){b.el.classList.add("cl");if(now>b.blink+150){b.el.classList.remove("cl");b.blink=now+2200+Math.random()*4200}}}
    if(rm||document.hidden||view!=="shop")return;
    const SPEED=beltSpeed();u+=SPEED*dt;const fi=Math.floor((u%B.period)/B.period*B.n)%B.n;
    band.style.backgroundPosition=`0 ${(fi/(B.n-1)*100).toFixed(4)}%`;
    for(const b of boxes)b.x+=SPEED*dt;
    const W=stage.clientWidth;
    boxes=boxes.filter(b=>{if(b.x>B.L&&b.el.getBoundingClientRect().left>stage.getBoundingClientRect().left+W+10){b.el.remove();return false}return true});
    const first=Math.min(...boxes.map(b=>b.x));if(first-GAP>=-56)spawn(first-GAP);
    for(const b of boxes)place(b)}
  // the bought box lifts off the belt; the usual box opening plays
  lay.addEventListener("click",e=>{const o=e.target.closest("[data-open]");if(!o||o.disabled)return;const k=o.dataset.open;if(S.coins<priceOf(k))return;
    const el=o.closest(".bb"),b=boxes.find(z=>z.el===el);if(!b)return;el.classList.add("gone");hov.delete(b);
    setTimeout(()=>{boxes=boxes.filter(z=>z!==b);el.remove()},300)},true);
  function refresh(){for(const b of boxes)tag(b)}
  new ResizeObserver(layout).observe(stage);
  requestAnimationFrame(()=>{layout();fill();requestAnimationFrame(tick)});
  return{refresh,fill};
})();
/* ================= market: shared auctions (db capability) =================
   Coins and collections live in each player's own save, so the market holds them in escrow:
   listing a card takes one copy out of the seller's save, a bid takes the coins out of the bidder's save.
   When an auction ends, whichever party opens the site next collects: the seller gets the coins (or the card back),
   the winner gets the card. An outbid player gets the coins back as soon as their page sees the new top bid. */
const MK=(()=>{
  const DURS=[1,3,6,9,12,24],HOUR=3600e3;
  let db=null,ME="",RO=false,state="load",docs=[],fromCache=true,tab="all",started=false,unsub=null,names={};
  const busy=new Set();
  const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const minBid=d=>d.bid>0?d.bid+Math.max(1,Math.ceil(d.bid*.05)):d.start;
  const left=ms=>{if(ms<=0)return t("mkEnded");const s=Math.floor(ms/1e3),h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return h?`${h} h ${String(m).padStart(2,"0")} min`:m?`${m} min ${String(x).padStart(2,"0")} s`:`${x} s`};
  // a listing from the shared store is untrusted: keep only well-formed fields
  function clean(snap){const r=snap.data()||{},[id,f]=String(r.key||"").split("|"),fin=+(f||0);
    if(!CARDS[id]||![0,1,2].includes(fin)||(f!==undefined&&!fin))return null;
    const n=v=>Math.max(0,Math.floor(Number(v)||0));
    return{id:snap.id,key:r.key,c:CARDS[id],fin,ser:n(r.ser),seller:String(r.seller||""),start:Math.max(1,n(r.start)),bid:n(r.bid),bidder:String(r.bidder||""),n:n(r.n),ends:n(r.ends),sc:!!r.sc,bc:!!r.bc}}

  // the market lives in the shared Supabase table "listings"; any change is pushed live to every player
  async function refresh(){
    const {data,error}=await db.from("listings").select("*").order("ends",{ascending:true}).limit(500);
    if(error){state="slow";return draw()}
    fromCache=false;state="ok";docs=data.map(r=>clean({id:r.id,data:()=>({...r,bidder:r.bidder||""})})).filter(Boolean);
    resolveNames();draw();
    if(docs.some(d=>d.ends<=Date.now()+SKEW*0))try{if(await rpc("settle_due"))refreshSoon()}catch(e){}
    notices()}
  // what happened to this player's sales and bids while away: the server leaves a message, shown once
  let nBusy=false;
  async function notices(){if(nBusy)return;nBusy=true;
    try{const {data}=await db.from("notices").select("*").order("id",{ascending:true}).limit(50);
      if(data&&data.length){
        for(const m of data){const d=m.data||{},c=CARDS[String(d.key||"").split("|")[0]];
          if(m.kind==="refund")toast(t("mkRefund"),t("mkRefundT",{n:nf(d.n||0)}));
          else if(m.kind==="sold"){toast(t("mkSold"),t("mkSoldT",{n:nf(d.n||0),b:nf(d.b||0)}));sfx.coin()}
          else if(m.kind==="won"){toast(t("mkWon"),t("mkWonT",{n:c?cname(c):""}));sfx.lvl()}
          else if(m.kind==="unsold")toast(t("mkUnsold"),t("mkUnsoldT"))}
        await db.from("notices").delete().in("id",data.map(m=>m.id));
        await refreshState()}}catch(e){}
    nBusy=false}
  let rt=0;const refreshSoon=()=>{clearTimeout(rt);rt=setTimeout(refresh,250)};
  async function init(){
    if(started)return;started=true;
    db=window.SB;ME=window.SB_UID||"";
    if(!db||!ME){state="off";return draw()}
    const timer=setTimeout(()=>{if(state==="load"){state="slow";draw()}},10000);
    await refresh();clearTimeout(timer);
    unsub=db.channel("market").on("postgres_changes",{event:"*",schema:"public",table:"listings"},refreshSoon)
      .on("postgres_changes",{event:"INSERT",schema:"public",table:"notices",filter:"user_id=eq."+ME},()=>notices()).subscribe();
    setInterval(refresh,60000);                       // safety net if the live link drops
  }
  async function resolveNames(){const ids=[...new Set(docs.flatMap(d=>[d.seller,d.bidder]).filter(x=>x&&!(x in names)))];if(!ids.length)return;
    try{const {data}=await db.from("profiles").select("id,username").in("id",ids);for(const id of ids)names[id]="";for(const p of data||[])names[p.id]=p.username;fillNames()}catch(e){}}
  const nameOf=id=>id===ME?t("mkYou"):(names[id]||t("player"));
  function fillNames(){document.querySelectorAll("#mkgrid [data-seller]").forEach(e=>e.textContent=t("mkBy",{n:nameOf(e.dataset.seller)}))}

  const MK_TAX=.05;                                       // 5 % of every sale leaves the game (taken by the server)

  function draw(){
    if(!$("mkgrid"))return;
    $("mkf").innerHTML=[["all","mkAll"],["mine","mkMine"],["bids","mkBids"]].map(([k,l])=>`<button class="chip" data-mk="${k}" aria-pressed="${tab===k}">${t(l)}</button>`).join("");
    const note={load:t("mkLoad"),slow:t("mkSlow"),off:t("mkOff")}[state]||(RO?t("mkRO"):"");
    $("mkn").textContent=note;
    if(state==="off"||(state==="load"&&!docs.length)){$("mkgrid").innerHTML="";return}
    const now=Date.now();
    let list=docs.filter(d=>tab==="all"?d.ends>now:tab==="mine"?d.seller===ME:d.bidder===ME);
    list.sort((a,b)=>(a.ends<=now)-(b.ends<=now)||a.ends-b.ends);
    const s=.5;
    $("mkgrid").innerHTML=list.map(d=>{const end=d.ends<=now,ms=d.ends-now,own=d.seller===ME,top=d.bidder===ME;
      const tag=top?`<span class="tag top">${t("mkTop")}</span>`:"";
      const btn=end?"":own?(d.n===0?`<button class="bk wh" data-wd="${esc(d.id)}">${t("mkWith")}</button>`:""):`<button class="bk yl" data-bid="${esc(d.id)}"${RO||!ME?" disabled":""}>${t("mkBid")} · ${nf(minBid(d))}</button>`;
      return `<article class="pn mk" data-id="${esc(d.id)}">${wrapCard(d.c,d.fin,d.ser,s)}<div><h3>${cname(d.c)}</h3></div><div class="who" data-seller="${esc(d.seller)}"></div>
        <div class="row"><div><div class="price">${COIN}${nf(d.bid||d.start)}<small>${d.bid?t("mkBidsN",{n:d.n}):t("mkNoBid")}</small></div></div><span class="tm${end?" end":ms<HOUR?" soon":""}" data-ends="${d.ends}">${left(ms)}</span></div>${tag}${btn}</article>`}).join("")||`<p class="empty">${t("mkEmpty")}</p>`;
    fillNames();
  }
  // live countdowns: patch the clocks in place, redraw when an auction crosses its end
  setInterval(()=>{if(view!=="market")return;const now=Date.now();let ended=false;
    document.querySelectorAll("#mkgrid .tm[data-ends]").forEach(e=>{const ms=+e.dataset.ends-now;e.textContent=left(ms);e.classList.toggle("soon",ms>0&&ms<HOUR);if(ms<=0&&!e.classList.contains("end"))ended=true});
    if(ended){refresh()}},1000);

  // ---------- dialogs ----------
  const dlg=$("mkd"),box=$("mkbox");
  const close=()=>dlg.classList.remove("on");
  dlg.addEventListener("click",e=>{if(e.target===dlg)close()});
  addEventListener("keydown",e=>{if(e.key==="Escape"&&dlg.classList.contains("on"))close()});
  function frame(c,fin,ser,title,body){box.classList.remove("wide");box.innerHTML=`<h3></h3>${wrapCard(c,fin,ser,.42)}${body}<p class="err" aria-live="polite"></p>`;box.querySelector("h3").textContent=plain(String(title));dlg.classList.add("on");}
  function pickDlg(){
    if(state!=="ok"&&state!=="slow"){toast(t("nMarket"),state==="off"?t("mkOff"):t("mkLoad"));return}
    if(RO||!ME){toast(t("nMarket"),t("mkRO"));return}
    const keys=Object.keys(S.own).filter(k=>S.own[k].n>0&&CARDS[k.split("|")[0]]).sort((a,b)=>{const A=CARDS[a.split("|")[0]],B=CARDS[b.split("|")[0]],fa=+(a.split("|")[1]||0),fb=+(b.split("|")[1]||0);return (B.t+fb*3)-(A.t+fa*3)});
    box.classList.add("wide");
    box.innerHTML=`<h3>${t("mkPick")}</h3>`+(keys.length?`<div class="mkpick">${keys.map(k=>{const [id,f]=k.split("|"),fin=+(f||0),o=S.own[k];return `<button class="mkpc" data-k="${k}" aria-label="${esc(plain(cname(CARDS[id])))}">${o.n>1?`<span class="cnt">×${o.n}</span>`:""}${wrapCard(CARDS[id],fin,fin?o.sers[0]:0,.3)}</button>`}).join("")}</div>`:`<p class="mkh">${t("none")}</p>`)+`<div class="acts"><button class="bk wh" data-x>${t("mkCancel")}</button></div>`;
    dlg.classList.add("on");
    box.querySelector("[data-x]").onclick=close;
    box.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{sfx.click();box.classList.remove("wide");sellDlg(b.dataset.k)});
  }
  function sellDlg(key){
    const [id,f]=key.split("|"),fin=+(f||0),c=CARDS[id],o=S.own[key];if(!c||!o)return;
    if(state!=="ok"&&state!=="slow"){toast(t("nMarket"),state==="off"?t("mkOff"):t("mkLoad"));return}
    if(RO||!ME){toast(t("nMarket"),t("mkRO"));return}
    let hours=24;const def=Math.max(1,DUP[c.t]*2);
    frame(c,fin,fin?o.sers[0]:0,cname(c),`<label>${t("mkStart")}<input id="mks" type="number" inputmode="numeric" min="1" step="1" value="${def}"></label>
      <div><div class="mkh" style="margin-bottom:8px">${t("mkDur")}</div><div class="durs">${DURS.map(h=>`<button class="chip" data-h="${h}" aria-pressed="${h===hours}">${h} h</button>`).join("")}</div></div>
      ${o.n===1&&(S.deck||[]).includes(key)?`<p class="mkh">${t("mkLast")}</p>`:""}
      <div class="acts"><button class="bk wh" data-x>${t("mkCancel")}</button><button class="bk yl" data-go>${t("mkGo")}</button></div>`);
    box.querySelector(".durs").onclick=e=>{const b=e.target.closest("[data-h]");if(!b)return;hours=+b.dataset.h;box.querySelectorAll("[data-h]").forEach(x=>x.setAttribute("aria-pressed",x===b))};
    box.querySelector("[data-x]").onclick=close;
    const go=box.querySelector("[data-go]");
    go.onclick=async()=>{const start=Math.floor(+box.querySelector("#mks").value);const err=box.querySelector(".err");
      if(!(start>=1)){err.textContent=t("mkLow",{n:1});return}
      if(!S.own[key]||S.own[key].n<1){close();return}
      go.disabled=true;const ser=fin?S.own[key].sers[0]:0;
      let r=null;try{r=await rpc("list_card",{k:key,want:ser,start,hours})}catch(e){}
      if(!r||r.err){go.disabled=false;err.textContent=r&&r.err==="many"?t("mkMany"):t("mkFail");if(r&&r.err==="none")refreshState();return}
      applyState(r.state);save();drawHead();close();closeViewer();refresh();toast(t("mkListed"),t("mkListedT",{n:hours+" h"}));sfx.coin();
      if(view==="coll")drawColl();tab="mine";show("market")};
    setTimeout(()=>box.querySelector("#mks").focus(),50);
  }
  function bidDlg(id){
    const d=docs.find(x=>x.id===id);if(!d)return;
    if(d.ends<=Date.now()){toast(t("nMarket"),t("mkGone"));return}
    const min=minBid(d);
    frame(d.c,d.fin,d.ser,cname(d.c),`<p class="mkh">${d.bid?t("mkCur")+" : "+nf(d.bid):t("mkNoBid")+" : "+nf(d.start)}</p>
      <label>${t("mkBidT")}<input id="mkb" type="number" inputmode="numeric" min="${min}" step="1" value="${min}"></label><p class="mkh">${t("mkMin",{n:nf(min)})}</p>
      <div class="acts"><button class="bk wh" data-x>${t("mkCancel")}</button><button class="bk yl" data-go>${t("mkBid")}</button></div>`);
    box.querySelector("[data-x]").onclick=close;
    const go=box.querySelector("[data-go]");
    go.onclick=async()=>{const amt=Math.floor(+box.querySelector("#mkb").value),err=box.querySelector(".err");go.disabled=true;
      const r=await placeBid(id,amt);go.disabled=false;
      if(r!=="ok"){err.textContent=r==="low"?t("mkLow",{n:nf(minBid(docs.find(x=>x.id===id)||d))}):r==="poor"?t("mkPoor"):r==="busy"?t("mkBusy"):r==="gone"?t("mkGone"):r==="ro"?t("mkRO"):t("mkFail");return}
      close();toast(t("mkBidOk"),t("mkBidOkT",{n:nf(amt)}));sfx.coin()};
    setTimeout(()=>box.querySelector("#mkb").select(),50);
  }
  // the server locks the listing, checks the minimum and the coins, holds them, and refunds the previous bidder
  async function placeBid(id,amt){
    const d=docs.find(x=>x.id===id);if(!d||d.ends<=Date.now())return "gone";
    if(!(amt>=minBid(d)))return "low";
    const owe=d.bidder===ME?amt-d.bid:amt;if(owe>S.coins)return "poor";
    let r=null;try{r=await rpc("place_bid",{lid:id,amt})}catch(e){return "fail"}
    if(!r)return "fail";if(r.err){if(r.err==="low")refresh();return r.err}
    applyState(r.state);save();drawHead();d.bid=amt;d.bidder=ME;d.n++;refresh();return "ok";
  }
  async function withdraw(id){const d=docs.find(x=>x.id===id);if(!d||d.seller!==ME||d.n>0||busy.has(id))return;busy.add(id);
    try{const r=await rpc("withdraw_listing",{lid:id});if(!r||r.err){toast(t("nMarket"),t("mkFail"));return}
      applyState(r.state);save();drawHead();toast(t("mkBack"),t("mkBackT"));refresh()}catch(e){toast(t("nMarket"),t("mkFail"))}finally{busy.delete(id)}}

  $("mkf").addEventListener("click",e=>{const b=e.target.closest("[data-mk]");if(b){sfx.click();tab=b.dataset.mk;draw()}});
  $("mkgrid").addEventListener("click",e=>{const b=e.target.closest("[data-bid]");if(b&&!b.disabled){sfx.click();bidDlg(b.dataset.bid);return}
    const w=e.target.closest("[data-wd]");if(w){sfx.click();withdraw(w.dataset.wd)}});
  // start listening early so owed coins and cards arrive even if the player never opens the tab
  setTimeout(init,1500);
  $("mksell").addEventListener("click",()=>{sfx.click();pickDlg()});
  return{open(){init();draw()},sellDlg,pickDlg,draw};
})();

addEventListener("keydown",e=>{if(e.key==="Tab")document.documentElement.classList.add("kbd")},true);
addEventListener("pointerdown",()=>document.documentElement.classList.remove("kbd"),true);
applyLang();
(()=>{const R=document.documentElement;if(rm)return;R.classList.add("js-in");setTimeout(()=>R.classList.remove("js-in"),2600);
const sh=$("show");if(matchMedia("(hover:hover) and (min-width:1024px)").matches&&sh){let tx=0,ty=0,x=0,y=0,raf=0;const hb=$("hbox"),ha=sh.querySelector(".halo"),fl=sh.querySelector(".floor");const tick=()=>{x+=(tx-x)*.12;y+=(ty-y)*.12;hb.style.translate=`calc(-50% + ${(x*16).toFixed(2)}px) calc(-50% + ${(y*10).toFixed(2)}px)`;ha.style.translate=`calc(-50% - ${(x*10).toFixed(2)}px) calc(-50% - ${(y*8).toFixed(2)}px)`;fl.style.translate=`${(x*10).toFixed(2)}px 0`;raf=Math.abs(tx-x)+Math.abs(ty-y)>.002?requestAnimationFrame(tick):0};
addEventListener("pointermove",e=>{const r=sh.getBoundingClientRect();tx=Math.max(-1,Math.min(1,(e.clientX-(r.left+r.width/2))/(r.width)));ty=Math.max(-1,Math.min(1,(e.clientY-(r.top+r.height/2))/(r.height)));if(!raf)raf=requestAnimationFrame(tick)},{passive:true})}
if(!("IntersectionObserver"in window))return;const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){const el=en.target;el.classList.add("on");io.unobserve(el);setTimeout(()=>el.classList.remove("rv","on"),1300)}}),{threshold:.15});
const arm=root=>root.querySelectorAll(".sech,.prod,.shop>.side>*,.sets>*,#best>*").forEach((el,i)=>{if(el.classList.contains("rv"))return;const r=el.getBoundingClientRect();if(r.top<innerHeight*.9)return;el.classList.add("rv");el.style.setProperty("--rd",(i%3)*.1+"s");io.observe(el)});
arm(document);setTimeout(()=>document.querySelectorAll(".rv:not(.on)").forEach(el=>{const r=el.getBoundingClientRect();if(r.top<innerHeight)el.classList.add("on")}),2500)})();
setTimeout(()=>{loadFrames("bath");setTimeout(()=>loadFrames("xmas"),2500);setTimeout(()=>loadFrames("brico"),5000)},1500);   // the opening frames are ready before the first box is opened
}
