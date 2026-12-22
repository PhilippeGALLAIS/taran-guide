/* Crée la page d'accueil de chaque langue (/en/, /de/…) et le plan du site, à partir de index.html et de lang/xx.js.
   À relancer après un changement dans l'en-tête de index.html, ou de titre, description ou langue :  node outils/pages.mjs */
import {readFileSync,writeFileSync,mkdirSync} from "node:fs";
const DOSSIER=new URL("../",import.meta.url),SITE="https://philippegallais.github.io/taran-guide/";
const lire=f=>readFileSync(new URL(f,DOSSIER),"utf8"),ecrire=(f,t)=>writeFileSync(new URL(f,DOSSIER),t);
const js=lire("guide.js"),codes=JSON.parse(js.match(/const TRADUITES=(\[.*?\])/)[1]);
const noms=Object.fromEntries(JSON.parse(js.match(/const LANGUES=(\[\[.*?\]\])/)[1]).map(([c,,n])=>[c,n]));
const TRAD={};for(const l of codes)new Function("TRAD",lire(`lang/${l}.js`))(TRAD);
const adresse=l=>SITE+(l==="fr"?"":l+"/"),toutes=["fr",...codes];
const echap=s=>s.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");
const liens=(balise,fin)=>[...toutes.map(l=>[l,adresse(l)]),["x-default",adresse("fr")]].map(([l,a])=>`${balise} rel="alternate" hreflang="${l}" href="${a}"${fin}`).join("\n");
const entre=(t,nom,neuf)=>{const r=new RegExp(`(<!-- ${nom} -->\\n)[\\s\\S]*?(<!-- /${nom} -->)`);if(!r.test(t))throw Error(nom);return t.replace(r,(_,a,b)=>a+neuf+"\n"+b)};
const choix=racine=>`<p>${toutes.map(l=>`<a href="${racine}${l==="fr"?"":l+"/"}" lang="${l}">${noms[l]}</a>`).join(" · ")}</p>`;
let base=entre(lire("index.html"),"langues",liens("<link",">"));
base=entre(base,"choix",choix("./"));
ecrire("index.html",base);
const remplacer=(t,a,b)=>{if(!t.includes(a))throw Error("introuvable : "+a);return t.replace(a,()=>b)};
for(const l of codes){
 const u=TRAD[l].ui;let p=base;
 p=remplacer(p,'<html lang="fr">',`<html lang="${l}" data-langue="${l}" data-racine="../">`);
 p=p.replace(/(<meta name="description" content=")[^"]*/,(_,a)=>a+echap(u.desc)).replace(/<title>.*?<\/title>/,()=>`<title>${echap(u.titreDoc)}</title>`);
 p=remplacer(p,`<link rel="canonical" href="${SITE}">`,`<link rel="canonical" href="${adresse(l)}">`);
 p=remplacer(p,'href="guide.css"','href="../guide.css"');p=remplacer(p,'src="guide.js"','src="../guide.js"');
 p=p.replace(/<noscript><h1>.*?<\/h1><p>.*?<\/p>/,()=>`<noscript><h1>${echap(u.titre)}</h1><p>${echap(u.intro)}</p>`);
 p=entre(p,"choix",choix("../"));
 mkdirSync(new URL(l+"/",DOSSIER),{recursive:true});ecrire(l+"/index.html",p);
}
ecrire("sitemap.xml",`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${toutes.map(l=>`  <url><loc>${adresse(l)}</loc>\n${liens("    <xhtml:link","/>")}\n  </url>`).join("\n")}
${["diagramme-fonctionnel","functional-diagram"].map(p=>`  <url><loc>${SITE}doc/${p}.html</loc>\n${[["fr","diagramme-fonctionnel"],["en","functional-diagram"],["x-default","functional-diagram"]].map(([l,q])=>`    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE}doc/${q}.html"/>`).join("\n")}
  </url>`).join("\n")}
</urlset>
`);
console.log(toutes.length+" langues");
