// ZANA PATCH V29 + V30 - FINAL PROPRE
// V29 = tout le site / V30 = Voir l'article doré sous toutes les publications
(function(){
var ZANA_FB="https://zana-market-default-rtdb.firebaseio.com";
var WHATSAPP_CHEF="2250748071924"; // <-- NUMERO DU CHEF ZANA
function key(n){return encodeURIComponent(String(n).replace(/[^a-zA-Z0-9]/g,'_'));}
function nettoyer(t){return (t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
async function fbInc(c){try{var r=await fetch(ZANA_FB+'/'+c+'.json');var v=await r.json();var nv=(Number(v)||0)+1;await fetch(ZANA_FB+'/'+c+'.json',{method:'PUT',body:JSON.stringify(nv)});return nv;}catch(e){return 0;}}
function toast2(m){try{toast(m);}catch(e){alert(m);}}
window.zanaComOuverts=window.zanaComOuverts||{};

var css=document.createElement('style');
css.innerHTML="*{box-sizing:border-box}body{overflow-x:hidden!important}.post{width:100%!important;max-width:100%!important;margin:0 0 20px 0!important;border-radius:20px!important;overflow:hidden!important;background:#fff!important;box-shadow:0 4px 16px rgba(0,0,0,.10)!important;grid-column:1/-1!important}.post img,.post video{width:100%!important;height:auto!important;object-fit:contain!important;background:#f5f5f5!important;display:block!important}.post-body{padding:14px 16px!important}.post-body b{font-size:26px!important}.post-body span{font-size:24px!important;font-weight:800}.post-actions button{padding:13px 8px!important;font-size:15px!important;border-radius:14px!important}.products,#products,#productsGrid,.grid,.product-grid{display:grid!important;grid-template-columns:1fr!important;gap:20px!important;width:100%!important}#zanaViewer{position:fixed;inset:0;background:#000;z-index:20000;display:none;align-items:center;justify-content:center}#zanaViewer img{max-width:100%;max-height:100%;object-fit:contain}#zanaViewerBtn{position:fixed;top:12px;right:12px;z-index:20001;background:#FFD500;border:none;width:44px;height:44px;border-radius:50%;font-size:22px;font-weight:800}.zana-dore{background:linear-gradient(135deg,#FFE27A,#FFD500,#D4AF37)!important;color:#000!important}";
document.head.appendChild(css);

// ZOOM
var viewer=document.createElement('div');viewer.id='zanaViewer';
viewer.innerHTML='<img id="zanaViewerImg"><button id="zanaViewerBtn">X</button>';
document.body.appendChild(viewer);
document.getElementById('zanaViewerBtn').onclick=function(){viewer.style.display='none';document.body.style.overflow='';};
setInterval(function(){document.querySelectorAll('.post img').forEach(function(im){if(im.dataset.zv)return;im.dataset.zv=1;im.onclick=function(e){e.stopPropagation();document.getElementById('zanaViewerImg').src=im.src;viewer.style.display='flex';document.body.style.overflow='hidden';};});},2000);

// VUES / REACTIONS / PARTAGER
try{if(localStorage.getItem('zana_chef_connecte')!=='1'&&!sessionStorage.getItem('zana_vue_site')){sessionStorage.setItem('zana_vue_site','1');fbInc('stats_site/vues_total');}}catch(e){}
window.compterVueZana=function(nom){var d=Number(sessionStorage.getItem('vu_'+nom)||0);if(Date.now()-d<10000)return;sessionStorage.setItem('vu_'+nom,Date.now());fbInc('stats_prod/'+key(nom)+'/vues');};
window.reagirZana=function(nom,type){var cle='zana_moi_'+key(nom),moi=localStorage.getItem(cle)||'';if(moi===type){fbInc('reacts/'+key(nom)+'/'+type+'_moins');localStorage.removeItem(cle);}else{if(moi)fbInc('reacts/'+key(nom)+'/'+moi+'_moins');fbInc('reacts/'+key(nom)+'/'+type);localStorage.setItem(cle,type);}toast2('✅ Réaction enregistrée');};
window.partagerProduit=function(nom,img,prix){var lien='https://zana-global-market.vercel.app/';var txt='🌍 ZANA GLOBAL MARKET\n🛍️ '+nom+' - '+(prix||'')+'\n👉 '+lien;if(navigator.share)navigator.share({title:'ZANA GLOBAL MARKET',text:txt,url:lien}).catch(function(){});else{navigator.clipboard.writeText(txt);toast2('✅ Lien copié');}};

// PANIER DORE CALCULATEUR
function lirePanier(){try{return JSON.parse(localStorage.getItem('zana_cart')||'[]');}catch(e){return[];}}
function ecrirePanier(c){localStorage.setItem('zana_cart',JSON.stringify(c));localStorage.setItem('panier',JSON.stringify(c));try{zana_cart=c;panier=c;majNb();}catch(e){}}
window.ajouter=function(n,p){var num=parseInt(String(p).replace(/\D/g,'')||'0',10)||0;var c=lirePanier();var d=c.find(function(x){return x.nom===n;});if(d)d.qte=Number(d.qte||1)+1;else c.push({nom:n,prix:num,qte:1,prixText:String(p)});ecrirePanier(c);toast2('✅ '+n+' ajouté au panier');if(document.getElementById('zanaPanierBox'))afficherPanier();};
function afficherPanier(){
  var old=document.getElementById('zanaPanierBox');if(old)old.remove();
  var c=lirePanier(),total=0,html=c.length?'':'<p>Panier vide.</p>';
  c.forEach(function(it,i){var sous=(Number(it.prix)||0)*(Number(it.qte)||1);total+=sous;
    html+='<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 0;border-bottom:1px solid rgba(0,0,0,.15)"><span><b>'+it.nom+'</b> x'+it.qte+'<br>'+sous.toLocaleString('fr-FR')+' FCFA</span><button data-sup="'+i+'" style="background:red;color:#fff;border:none;border-radius:10px;padding:9px 12px;font-weight:800">🗑️ Supprimer</button></div>';});
  html+='<div style="display:flex;justify-content:space-between;font-size:20px;margin:14px 0"><b>MONTANT TOTAL</b><b>'+total.toLocaleString('fr-FR')+' FCFA</b></div>';
  if(c.length)html+='<button id="zCmdPanier" style="width:100%;background:#25D366;color:#fff;border:none;padding:14px;border-radius:50px;font-weight:800">💬 Commander via WhatsApp Chef</button>';
  var box=document.createElement('div');box.id='zanaPanierBox';box.className='zana-dore';
  box.style.cssText='position:fixed;top:95px;left:10px;right:10px;z-index:20000;border:3px solid #000;border-radius:18px;padding:16px;box-shadow:0 10px 30px rgba(0,0,0,.4);max-height:80vh;overflow-y:auto';
  box.innerHTML='<div style="display:flex;justify-content:space-between"><b style="font-size:22px">🛒 Mon Panier Doré</b><button id="zFermerPanier" style="background:#000;color:#fff;border:none;width:32px;height:32px;border-radius:50%;font-weight:800">X</button></div>'+html;
  document.body.appendChild(box);
  document.getElementById('zFermerPanier').onclick=function(){box.remove();};
  box.querySelectorAll('[data-sup]').forEach(function(b){b.onclick=function(){var cc=lirePanier();if(confirm('Supprimer '+cc[Number(b.dataset.sup)].nom+' ?')){cc.splice(Number(b.dataset.sup),1);ecrirePanier(cc);afficherPanier();}};});
  var cmd=document.getElementById('zCmdPanier');if(cmd)cmd.onclick=function(){window.open('https://wa.me/'+WHATSAPP_CHEF+'?text='+encodeURIComponent('Bonjour Chef ZANA, je commande : '+c.map(function(x){return x.nom+' x'+x.qte;}).join(', ')+' | Total : '+total.toLocaleString('fr-FR')+' FCFA'),'_blank');};
}
window.voirPanierZana=afficherPanier;

function telechargerPhoto(src,nom){if(!src)return;fetch(src).then(function(r){return r.blob();}).then(function(b){var u=URL.createObjectURL(b);var a=document.createElement('a');a.href=u;a.download=nom.replace(/[^a-z0-9]/gi,'_')+'.jpg';a.click();setTimeout(function(){URL.revokeObjectURL(u);},1000);toast2('✅ Photo téléchargée');}).catch(function(){window.open(src,'_blank');});}

// ===== V30 : PANNEAU DORE SOUS TOUTES LES PUBLICATIONS =====
function infosPost(post){
  var nom=((post.querySelector('.post-body b')||{}).textContent||'Article').trim(),prix='',cat='Monde';
  post.querySelectorAll('*').forEach(function(el){var t=(el.textContent||'').trim();
    if(!prix&&t.indexOf('FCFA')!==-1&&t.length<30)prix=t;
    if(t.indexOf('Monde •')===0&&t.length<60)cat=t;});
  return {nom:nom,prix:prix,cat:cat};
}
function creerPanneau(post){
  var i=infosPost(post),p=document.createElement('div');
  p.className='zana-article-dore';
  p.style.cssText='display:none;background:linear-gradient(135deg,#FFE27A,#FFD500,#D4AF37);border:2px solid #000;border-radius:16px;padding:16px;margin:12px;font-family:Arial;color:#000';
  p.innerHTML='<b style="font-size:20px">👁️ Voir l\'article — Informations</b>'
  +'<p>📦 <b>Modèle :</b> '+i.nom+'</p><p>💰 <b>Prix :</b> '+i.prix+'</p>'
  +'<p>🌍 <b>Origine :</b> '+i.cat+'</p><p>✅ <b>État :</b> Vérifié par le Chef ZANA</p>'
  +'<p>🛡️ <b>Garantie :</b> ZANA GLOBAL MARKET</p><p>🚚 <b>Livraison :</b> 24h - 48h</p>'
  +'<p style="background:#fff;padding:10px;border-radius:10px">Produit original, testé et vérifié par ZANA GLOBAL MARKET. Ne payez jamais sans confirmation du Chef.</p>'
  +'<button class="z-ajouter-dore" style="width:100%;background:#000;color:#FFD500;border:none;padding:13px;border-radius:50px;font-weight:800">🛒 Ajouter au Panier</button>';
  p.querySelector('.z-ajouter-dore').onclick=function(){ajouter(i.nom,i.prix);};
  return p;
}

// COMMENTAIRES + V30 + VOIR PANIER, TOUTES LES PUBLICATIONS
setInterval(function(){
  document.querySelectorAll('.post').forEach(function(post){
    if(!post.querySelector('.zana-article-dore'))post.appendChild(creerPanneau(post));
    var panneau=post.querySelector('.zana-article-dore');
    if(!post.dataset.zanaCom){
      var zone=null;post.querySelectorAll('div').forEach(function(d){if(!zone&&(d.textContent||'').indexOf('Commentaire')!==-1&&d.querySelector('input,textarea'))zone=d;});
      if(zone){post.dataset.zanaCom=1;zone.style.display='none';
        var btn=document.createElement('button');btn.textContent='💬 Commentaires - Clique ici pour ouvrir 👆';
        btn.style.cssText='width:100%;background:#FFD500;border:2px solid #000;padding:12px;border-radius:12px;font-weight:800;margin:8px 0;font-size:15px';
        btn.onclick=function(){var o=zone.style.display==='none';zone.style.display=o?'block':'none';btn.textContent=o?'💬 Commentaires - Clique ici pour fermer 👆':'💬 Commentaires - Clique ici pour ouvrir 👆';};
        zone.parentElement.insertBefore(btn,zone);}
    }
    post.querySelectorAll('button').forEach(function(b){
      var t=nettoyer(b.textContent);
      if(t.indexOf('voir')!==-1&&t.indexOf('article')!==-1&&!b.dataset.z30){
        var neuf=b.cloneNode(true);neuf.dataset.z30='1';neuf.removeAttribute('onclick');
        neuf.onclick=function(e){e.preventDefault();e.stopPropagation();var o=panneau.style.display==='none';panneau.style.display=o?'block':'none';neuf.textContent=o?'👁️ Fermer l\'article':'👁️ Voir l\'article';if(o)panneau.scrollIntoView({behavior:'smooth',block:'nearest'});};
        b.parentNode.replaceChild(neuf,b);
      }
      if(t.indexOf('ajouter')!==-1&&t.indexOf('voir panier')===-1&&!b.dataset.zvPanier){
        b.dataset.zvPanier=1;var v=document.createElement('button');v.textContent='👁️ Voir panier';
        v.style.cssText='flex:1;background:#FFD500;color:#000;border-radius:14px;padding:13px 8px;font-weight:800';
        v.onclick=function(e){e.stopPropagation();afficherPanier();};
        if(b.parentElement){b.parentElement.style.display='flex';b.parentElement.style.gap='8px';b.style.flex='1';b.parentElement.appendChild(v);}
      }
    });
  });
},1000);

// TELECHARGER + VOIR PANIER + MODIFIER/SUPPRIMER COMMENTAIRE
document.addEventListener('click',function(e){
  var com=e.target.closest&&e.target.closest('[data-zana-com-texte]');
  if(com&&!e.target.closest('button')){
    if(confirm('OK = Modifier\nAnnuler = Supprimer')){var nv=prompt('Modifier :',com.textContent.trim());if(nv&&nv.trim())com.textContent=nv.trim();}
    else if(confirm('Supprimer ce commentaire ?'))(com.closest('[data-zana-com]')||com.parentElement).remove();
    return;
  }
  var btn=e.target.closest('button');if(!btn||btn.closest('#zanaPanierBox'))return;
  var txt=btn.textContent||'',post=btn.closest('.post');
  if(txt.indexOf('Voir panier')!==-1){e.preventDefault();e.stopPropagation();afficherPanier();}
  if(txt.indexOf('Télécharger')!==-1&&post){e.preventDefault();e.stopPropagation();telechargerPhoto((post.querySelector('img')||{}).src,infosPost(post).nom);}
},true);

// INSTALLER
window.deferredPrompt=null;
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.deferredPrompt=e;});
function installer(){
  var old=document.getElementById('zanaBoxInstall');if(old)old.remove();
  var box=document.createElement('div');box.id='zanaBoxInstall';
  box.style.cssText='position:fixed;top:115px;left:10px;right:10px;z-index:20000;background:#fff;border:3px solid #FFD500;border-radius:16px;padding:14px;text-align:center;max-width:320px;box-shadow:0 10px 30px rgba(0,0,0,.4)';
  box.innerHTML='<b>📱 Installer l\'App ZANA ?</b><div style="display:flex;gap:8px;margin-top:12px"><button id="zOuiInst" style="flex:1;background:#FFD500;border:none;padding:12px;border-radius:12px;font-weight:800">✅ Oui</button><button id="zNonInst" style="flex:1;background:#000;color:#fff;border:none;padding:12px;border-radius:12px;font-weight:800">Annuler</button></div>';
  document.body.appendChild(box);
  document.getElementById('zNonInst').onclick=function(){box.remove();};
  document.getElementById('zOuiInst').onclick=function(){box.remove();if(window.deferredPrompt){window.deferredPrompt.prompt();window.deferredPrompt=null;}else toast2('✅ ZANA est déjà ouvert');};
}
window.telechargerApp=window.installerDirect=window.confirmerInstallZana=installer;
setInterval(function(){document.querySelectorAll('button').forEach(function(b){if((b.textContent||'').toUpperCase().indexOf('INSTALLER')!==-1&&!b.dataset.zInst){b.dataset.zInst=1;b.onclick=function(e){e.preventDefault();installer();};}});},2000);

// PARAMETRE PROPRE EN HAUT
setTimeout(function(){
  if(document.getElementById('zanaBtnParametre'))return;
  var b=document.createElement('button');b.id='zanaBtnParametre';b.textContent='⚙️ Paramètre';
  b.style.cssText='position:absolute;top:6px;left:8px;z-index:5;background:#fff;font-weight:800;font-size:11px;padding:4px 8px;border-radius:20px;border:1px solid #FFD500';
  b.onclick=function(){
    var old=document.getElementById('zanaBoxParametre');if(old){old.remove();return;}
    var box=document.createElement('div');box.id='zanaBoxParametre';
    box.style.cssText='position:fixed;top:100px;left:10px;right:10px;z-index:20000;background:#fff;border:2px solid #FFD500;border-radius:18px;padding:16px;max-width:320px;box-shadow:0 10px 30px rgba(0,0,0,.3)';
    box.innerHTML='<div style="display:flex;justify-content:space-between"><b>⚙️ Paramètre Public</b><button id="zFermerParam" style="background:#000;color:#fff;border:none;width:28px;height:28px;border-radius:50%;font-weight:800">X</button></div><p style="font-size:13px;color:#666">🌍 ZANA GLOBAL MARKET<br>👑 Chef ZANA • Vérifié ✅</p>';
    document.body.appendChild(box);
    document.getElementById('zFermerParam').onclick=function(){box.remove();};
  };
  var header=document.querySelector('header');
  if(header){header.style.position='relative';header.style.paddingTop='34px';header.appendChild(b);}
},1500);
})();
