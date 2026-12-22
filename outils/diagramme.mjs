/* Crée le diagramme anglais à partir du diagramme français et des textes de outils/diagramme-en.json.
   À relancer après un changement du diagramme français :  node outils/diagramme.mjs
   Un texte français sans traduction arrête le script et s'affiche. */
import {readFileSync,writeFileSync} from "node:fs";
const DOSSIER=new URL("../",import.meta.url),lire=f=>readFileSync(new URL(f,DOSSIER),"utf8");
const TEXTES=JSON.parse(lire("outils/diagramme-en.json"));
const brut=s=>s.replace(/&#x27;/g,"'").replace(/&quot;/g,'"').replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&");
const echap=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
/* Les numéros des flèches ne se traduisent pas. */
const pareil=s=>/^(\d+|!)$/.test(s);
const manque=[];
let svg=lire("doc/diagramme-fonctionnel-taran.svg").replace(/(<(?:text|tspan|title|desc)\b[^>]*>)([^<]+)(?=<)/g,(_,balise,t)=>{
 const s=brut(t);if(s in TEXTES)return balise+echap(TEXTES[s]);if(!pareil(s))manque.push(s);return balise+t});
/* Les titres de section anglais sont un peu plus larges : le trait qui les suit commence plus loin. */
svg=svg.replace(/(letter-spacing="2">[^<]+<\/text><line x1=")([\d.]+)/g,(_,a,x)=>a+(+x+14).toFixed(2));
if(manque.length){console.error("À traduire dans outils/diagramme-en.json :\n"+manque.join("\n"));process.exit(1)}
writeFileSync(new URL("doc/functional-diagram-taran.svg",DOSSIER),svg);
console.log("doc/functional-diagram-taran.svg");
