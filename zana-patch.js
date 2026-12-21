// ZANA PATCH V29 - CORRECTION COMPLETE PROPRE, 1 SEUL CODE PAR BOUTON
(function(){
var ZANA_FB="https://zana-market-default-rtdb.firebaseio.com";
var WHATSAPP_CHEF="2250700000000"; // <-- BOSS, METS TON VRAI NUMERO ICI
function key(n){return encodeURIComponent(String(n).replace(/[^a-zA-Z0-9]/g,'_'));}
async function fbInc(c){try{var r=await fetch(ZANA_FB+'/'+c+'.json');var v=await r.json();var nv=(Number(v)||0)+1;await fetch(ZANA_FB+'/'+c+'.json',{method:'PUT',body:JSON.stringify(nv)});return nv;}catch(e){return 0;}}
async function fbGet(c){try{var r=await fetch(ZANA_FB+'/'+c+'.json');return Number(await r.json())||0;}catch(e){return 0;}}
function toast2(m){try{toast(m);}catch(e){alert(m);}}
window.zanaComOuverts=window.zanaComOuverts||{};

var css=document.createElement('style');
css.innerHTML="*{box-sizing:border-box}body{overflow-x:hidden!important}.post{width:100%!important;max-width:100%!important;margin:0 0 20px 0!important;border-radius:20px!important;overflow:hidden!important;background:#fff!important;box-shadow:0 4px 16px rgba(0,0,0,.10)!important;grid-column:1/-1!important}.post img,.post video{width:100%!important;height:auto!important;object-fit:contain!important;background:#f5f5f5!important;display:block!important}.post-body{padding:14px 16px!important}.post-body b{font-size:26px!important}.post-body span{font-size:24px!important;font-weight:800}.post-actions button{padding:13px 8px!important;font-size:15px!important;border-radius:14px!important}.products,#products,#productsGrid,.grid,.product-grid{display:grid!important;grid-template-columns:1fr!important;gap:20px!important;width:100%!important}#zanaViewer{position:fixed;inset:0;background:#000;z-index:20000;display:none;align-items:center;justify-content:center}#zanaViewer img{max-width:100%;max-height:100%;object-fit:contain}#zanaViewerBtn{position:fixed;top:12px;right:12px;z-index:20001;background:#FFD500;border:none;width:44px;height:44px;border-radius:50%;font-size:22px;font-weight:800}body.zana-panier-ouvert #zanaBtnParametre{display:none!important}.zana-dore{background:linear-gradient(135deg,#FFE27A,#FFD500,#D4AF37)!important;color:#000!important}";
document.head.appendChild(css);

// ZOOM PHOTO
var viewer=document.createElement('div');viewer.id='zanaViewer';
viewer.innerHTML='<img id="zanaViewerImg"><button id="zanaViewerBtn">X</button>';
document.body.appendChild(viewer);
document.getElementById('zanaViewerBtn').onclick=function(){viewer.style.display='none';document.body.style.overflow='';};
setInterval(function(){document.querySelectorAll('.post img').forEach(function(im){if(im.dataset.zv)return;im.dataset.zv=1;im.style.cursor='zoom-in';im.onclick=function(e){e.stopPropagation();document.getElementById('zanaViewerImg').src=im.src;viewer.style.display='flex';document.body.style.overflow='hidden';};});},2000);

// VUES SITE + PRODUIT + REACTIONS
try{if(localStorage.getItem('zana_chef_connecte')!=='1'&&!sessionStorage.getItem('zana_vue_site')){sessionStorage.setItem('zana_vue_site','1');fbInc('stats_site/vues_total');}}catch(e){}
window.compterVueZana=function(nom){try{if(localStorage.getItem('zana_chef_connecte')==='1')return;}catch(e){}var d=Number(sessionStorage.getItem('vu_'+nom)||0);if(Date.now()-d<10000)return;sessionStorage.setItem('vu_'+nom,Date.now());fbInc('stats_prod/'+key(nom)+'/vues');};
window.reagirZana=function(nom,type){var cle='zana_moi_'+key(nom),moi=localStorage.getItem(cle)||'';if(moi===type){fbInc('reacts/'+key(nom)+'/'+type+'_moins');localStorage.removeItem(cle);}else{if(moi)fbInc('reacts/'+key(nom)+'/'+moi+'_moins');fbInc('reacts/'+key(nom)+'/'+type);localStorage.setItem(cle,type);}fetch(ZANA_FB+'/notifications.json',{method:'POST',body:JSON.stringify({msg:'❤️ Quelqu\'un a réagi sur '+nom,temps:Date.now(),produit:nom})}).catch(function(){});toast2('✅ Réaction enregistrée');};

// PARTAGER
window.partagerProduit=function(nom,img,prix){var lien='https://zana-global-market.vercel.app/';var txt='🌍 ZANA GLOBAL MARKET\n🛍️ '+nom+' - '+(prix||'')+'\n👉 '+lien;fbInc('stats_prod/'+key(nom)+'/partage');if(navigator.share)navigator.share({title:'ZANA GLOBAL MARKET',text:txt,url:lien}).catch(function(){});else{navigator.clipboard.writeText(txt);toast2('✅ Lien copié');}};

// PANIER : 1 SEULE SOURCE, TOTAL AUTOMATIQUE, SUPPRIMER SANS RECHARGER
function lirePanier(){try{return JSON.parse(localStorage.getItem('zana_cart')||'[]');}catch(e){return[];}}
function ecrirePanier(c){localStorage.setItem('zana_cart',JSON.stringify(c));localStorage.setItem('panier',JSON.stringify(c));try{zana_cart=c;panier=c;majNb();}catch(e){}}
window.ajouter=function(n,p){var num=parseInt(String(p).replace(/\D/g,'')||'0',10)||0;var c=lirePanier();var d=c.find(function(x){return x.nom===n;});if(d)d.qte=Number(d.qte||1)+1;else c.push({nom:n,prix:num,qte:1,prixText:String(p)});ecrirePanier(c);toast2('✅ '+n+' ajouté au panier');if(document.getElementById('zanaPanierBox'))afficherPanier();};
function afficherPanier(){
  var ancien=document.getElementById('zanaPanierBox');if(ancien)ancien.remove();
  var c=lirePanier(),total=0,html='';
  if(!c.length)html='<p>Panier vide pour le moment.</p>';
  c.forEach(function(it,i){var sous=(Number(it.prix)||0)*(Number(it.qte)||1);total+=sous;
    html+='<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 0;border-bottom:1px solid rgba(0,0,0,.15)"><span><b>'+it.nom+'</b> x'+it.qte+'<br>'+sous.toLocaleString('fr-FR')+' FCFA</span><button data-sup-panier="'+i+'" style="background:red;color:#fff;border:none;border-radius:10px;padding:9px 12px;font-weight:800">🗑️ Supprimer</button></div>';});
  html+='<div style="display:flex;justify-content:space-between;font-size:20px;margin:14px 0"><b>MONTANT TOTAL</b><b>'+total.toLocaleString('fr-FR')+' FCFA</b></div>';
  if(c.length)html+='<button id="zanaCmdPanier" style="width:100%;background:#25D366;color:#fff;border:none;padding:14px;border-radius:50px;font-weight:800;font-size:16px">💬 Commander via WhatsApp Chef</button>';
  var box=document.createElement('div');box.id='zanaPanierBox';box.className='zana-dore';
  box.style.cssText='position:fixed;top:95px;left:10px;right:10px;z-index:20000;border:3px solid #000;border-radius:18px;padding:16px;box-shadow:0 10px 30px rgba(0,0,0,.4);max-height:80vh;overflow-y:auto';
  box.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:22px">🛒 Mon Panier Doré</b><button id="zanaFermerPanier" style="background:#000;color:#fff;border:none;width:32px;height:32px;border-radius:50%;font-weight:800">X</button></div>'+html;
  document.body.appendChild(box);document.body.classList.add('zana-panier-ouvert');
  document.getElementById('zanaFermerPanier').onclick=function(){box.remove();document.body.classList.remove('zana-panier-ouvert');};
  box.querySelectorAll('[data-sup-panier]').forEach(function(b){b.onclick=function(){var cc=lirePanier();var nom=cc[Number(b.dataset.supPanier)].nom;if(confirm('Supprimer '+nom+' du panier ?')){cc.splice(Number(b.dataset.supPanier),1);ecrirePanier(cc);afficherPanier();toast2('✅ Supprimé, total recalculé');}};});
  var cmd=document.getElementById('zanaCmdPanier');if(cmd)cmd.onclick=function(){window.open('https://wa.me/'+WHATSAPP_CHEF+'?text='+encodeURIComponent('Bonjour Chef ZANA, je commande : '+c.map(function(x){return x.nom+' x'+x.qte;}).join(', ')+' | Total : '+total.toLocaleString('fr-FR')+' FCFA'),'_blank');};
}
window.voirPanierZana=afficherPanier;

// TELECHARGER VRAIE PHOTO
function telechargerPhoto(src,nom){if(!src){toast2('❌ Pas de photo');return;}fetch(src).then(function(r){return r.blob();}).then(function(b){var u=URL.createObjectURL(b);var a=document.createElement('a');a.href=u;a.download=nom.replace(/[^a-z0-9]/gi,'_')+'.jpg';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u);},1000);toast2('✅ Photo téléchargée');}).catch(function(){window.open(src,'_blank');toast2('✅ Photo ouverte, appuie long pour enregistrer');});}

// COMMENTAIRES : 1 CLIQUE OUVRE, 1 CLIQUE FERME
setInterval(function(){
  document.querySelectorAll('.post').forEach(function(post){
    if(post.dataset.zanaCom)return;
    var zone=null;post.querySelectorAll('div').forEach(function(d){if(!zone&&(d.textContent||'').indexOf('Commentaire')!==-1&&d.querySelector('input,textarea'))zone=d;});
    if(!zone)return;post.dataset.zanaCom=1;zone.classList.add('zana-zone-com');zone.style.display='none';
    var btn=document.createElement('button');btn.textContent='💬 Commentaires - Clique ici pour ouvrir 👆';
    btn.style.cssText='width:100%;background:#FFD500;border:2px solid #000;padding:12px;border-radius:12px;font-weight:800;margin:8px 0;font-size:15px';
    btn.onclick=function(){var nom=(post.querySelector('.post-body b')||{}).textContent||'';var ouvert=zone.style.display==='none';zone.style.display=ouvert?'block':'none';window.zanaComOuverts[nom.trim()]=ouvert?1:0;btn.textContent=ouvert?'💬 Commentaires - Clique ici pour fermer 👆':'💬 Commentaires - Clique ici pour ouvrir 👆';};
    zone.parentElement.insertBefore(btn,zone);
  });
  // Bouton Voir panier à côté de Ajouter
  document.querySelectorAll('button').forEach(function(b){var t=b.textContent||'';if(t.indexOf('Ajouter')!==-1&&t.indexOf('Voir panier')===-1&&!b.dataset.zvPanier&&b.closest('.post')){b.dataset.zvPanier=1;var v=document.createElement('button');v.textContent='👁️ Voir panier';v.style.cssText='flex:1;background:#FFD500;color:#000;border-radius:14px;padding:13px 8px;font-weight:800';v.onclick=function(e){e.stopPropagation();afficherPanier();};if(b.parentElement){b.parentElement.style.display='flex';b.parentElement.style.gap='8px';b.style.flex='1';b.parentElement.appendChild(v);}}});
},2000);

// VOIR L'ARTICLE : 1 SEUL MENU DORE, ORDRE PROPRE
function ouvrirArticle(post){
  var nom=((post.querySelector('.post-body b')||{}).textContent||'Article').trim();
  var img=(post.querySelector('img')||{}).src||'';
  var prix='';post.querySelectorAll('.post-body span').forEach(function(s){if(s.textContent.indexOf('FCFA')!==-1)prix=s.textContent.trim();});
  var ancien=document.getElementById('zanaVoirArticle');if(ancien)ancien.remove();
  var m=document.createElement('div');m.id='zanaVoirArticle';
  m.style.cssText='position:fixed;inset:8px;z-index:20000;background:#fff;border:3px solid #FFD500;border-radius:20px;overflow-y:auto;overflow-x:hidden;box-shadow:0 10px 30px rgba(0,0,0,.4)';
  m.innerHTML='<div style="position:relative"><img src="'+img+'" style="width:100%;max-height:52vh;object-fit:cover;display:block;border-radius:16px 16px 0 0"><button id="zFermerArt" style="position:absolute;top:12px;right:12px;width:40px;height:40px;border-radius:50%;background:#fff;border:none;font-size:18px;font-weight:800">✕</button></div>'
  +'<div class="zana-dore" style="margin:14px;padding:16px;border-radius:16px;border:2px solid #000"><b style="font-size:28px;display:block">'+nom+'</b><div style="font-weight:800;font-size:26px;margin:8px 0">'+prix+'</div><div>🌍 Monde • Telephones / Electronique</div><p style="font-size:16px;line-height:1.5">✅ Vérifié par le Chef ZANA. Ne payez jamais sans confirmation du Chef.</p></div>'
  +'<div style="padding:0 14px 16px"><button id="zArtAjouter" style="width:100%;background:#FFD500;border:2px solid #000;padding:14px;border-radius:50px;font-weight:800;font-size:17px;margin-bottom:10px">🛒 Ajouter au Panier</button><button id="zArtVoirPanier" style="width:100%;background:#fff;border:2px solid #FFD500;padding:14px;border-radius:50px;font-weight:800;font-size:17px;margin-bottom:10px">👁️ Voir panier</button><button id="zArtWhats" style="width:100%;background:#25D366;color:#fff;border:none;padding:14px;border-radius:50px;font-weight:800;font-size:17px;margin-bottom:10px">💬 Commander via WhatsApp Chef</button><button id="zArtTele" style="width:100%;background:#0A1A3A;color:#fff;border:none;padding:14px;border-radius:50px;font-weight:800;font-size:17px">⬇️ Télécharger la photo</button></div>';
  document.body.appendChild(m);
  document.getElementById('zFermerArt').onclick=function(){m.remove();};
  document.getElementById('zArtAjouter').onclick=function(){ajouter(nom,prix);};
  document.getElementById('zArtVoirPanier').onclick=function(){m.remove();afficherPanier();};
  document.getElementById('zArtWhats').onclick=function(){window.open('https://wa.me/'+WHATSAPP_CHEF+'?text='+encodeURIComponent('Bonjour Chef ZANA, je veux : '+nom+' - '+prix),'_blank');};
  document.getElementById('zArtTele').onclick=function(){telechargerPhoto(img,nom);};
}

// UN SEUL ECOUTEUR POUR TOUS LES BOUTONS
document.addEventListener('click',function(e){
  // Modifier / Supprimer commentaire en cliquant dessus
  var comTxt=e.target.closest&&e.target.closest('[data-zana-com-texte]');
  if(comTxt&&!e.target.closest('button')){
    var carte=comTxt.closest('[data-zana-com]')||comTxt.parentElement;
    var choix=confirm('OK = Modifier\nAnnuler = Supprimer');
    if(choix){var nv=prompt('Modifier ton commentaire :',comTxt.textContent.trim());if(nv&&nv.trim()){comTxt.textContent=nv.trim();toast2('✅ Commentaire modifié');}}
    else if(confirm('Supprimer ce commentaire ?')){carte.remove();toast2('✅ Commentaire supprimé');}
    return;
  }
  var btn=e.target.closest('button');if(!btn)return;
  var txt=(btn.textContent||'').trim();
  if(btn.id==='zanaBtnParametre'||btn.closest('#zanaPanierBox')||btn.closest('#zanaVoirArticle')||btn.closest('#zanaBoxParametre')||btn.closest('#zanaBoxInstall'))return;
  var post=btn.closest('.post');
  if(txt.indexOf('Voir')!==-1&&txt.indexOf('article')!==-1&&post){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();ouvrirArticle(post);return;}
  if(txt.indexOf('Voir panier')!==-1){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();afficherPanier();return;}
  if(txt.indexOf('Télécharger')!==-1&&post){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();telechargerPhoto((post.querySelector('img')||{}).src,((post.querySelector('.post-body b')||{}).textContent||'ZANA').trim());return;}
  if(txt.indexOf('Ajouter')!==-1&&post&&!btn.dataset.zanaAjoute){
    // On laisse le bouton d'origine ajouter 1 fois, on bloque juste le double
    btn.dataset.zanaAjoute=1;setTimeout(function(){delete btn.dataset.zanaAjoute;},800);
  }
},true);

// INSTALLER
window.deferredPrompt=null;
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.deferredPrompt=e;});
function installer(btn){
  var old=document.getElementById('zanaBoxInstall');if(old)old.remove();
  var box=document.createElement('div');box.id='zanaBoxInstall';
  box.style.cssText='position:fixed;top:115px;left:10px;right:10px;z-index:20000;background:#fff;border:3px solid #FFD500;border-radius:16px;padding:14px;box-shadow:0 10px 30px rgba(0,0,0,.4);text-align:center;max-width:320px';
  box.innerHTML='<b>📱 Installer l\'App ZANA ?</b><br><div style="font-size:12px;color:#666;margin:8px 0">🌍 ZANA GLOBAL MARKET • Gratuit</div><div style="display:flex;gap:8px"><button id="zOuiInst" style="flex:1;background:#FFD500;border:none;padding:12px;border-radius:12px;font-weight:800">✅ Oui</button><button id="zNonInst" style="flex:1;background:#000;color:#fff;border:none;padding:12px;border-radius:12px;font-weight:800">Annuler</button></div>';
  document.body.appendChild(box);
  document.getElementById('zNonInst').onclick=function(){box.remove();};
  document.getElementById('zOuiInst').onclick=function(){box.remove();if(window.deferredPrompt){var dp=window.deferredPrompt;window.deferredPrompt=null;dp.prompt();}else toast2('✅ Merci ! ZANA est déjà ouvert');};
}
window.telechargerApp=window.installerDirect=window.confirmerInstallZana=function(e){installer(e&&e.target);};
setInterval(function(){document.querySelectorAll('button').forEach(function(b){if((b.textContent||'').toUpperCase().indexOf('INSTALLER')!==-1&&!b.dataset.zInst){b.dataset.zInst=1;b.onclick=function(e){e.preventDefault();e.stopPropagation();installer(b);};}});},2000);

// PARAMETRE EN HAUT, NE CACHE NI LOGO NI Z
setTimeout(function(){
  if(document.getElementById('zanaBtnParametre'))return;
  var b=document.createElement('button');b.id='zanaBtnParametre';b.textContent='⚙️ Paramètre';
  b.style.cssText='position:absolute;top:6px;left:8px;z-index:5;background:#fff;color:#000;font-weight:800;font-size:11px;padding:4px 8px;border-radius:20px;border:1px solid #FFD500';
  b.onclick=function(){
    var old=document.getElementById('zanaBoxParametre');if(old){old.remove();return;}
    var box=document.createElement('div');box.id='zanaBoxParametre';
    box.style.cssText='position:fixed;top:100px;left:10px;right:10px;z-index:20000;background:#fff;border:2px solid #FFD500;border-radius:18px;padding:16px;max-width:320px;box-shadow:0 10px 30px rgba(0,0,0,.3)';
    box.innerHTML='<div style="display:flex;justify-content:space-between"><b>⚙️ Paramètre Public</b><button id="zFermerParam" style="background:#000;color:#fff;border:none;width:28px;height:28px;border-radius:50%;font-weight:800">X</button></div><p style="font-size:13px;color:#666">🌍 ZANA GLOBAL MARKET<br>195 Pays • 1 seul marché • 1 seul Chef<br>👑 Chef ZANA • Vérifié ✅</p><button id="zNotif" style="width:100%;background:#FFD500;border:none;padding:12px;border-radius:12px;font-weight:800">🔔 Activer les notifications</button>';
    document.body.appendChild(box);
    document.getElementById('zFermerParam').onclick=function(){box.remove();};
    document.getElementById('zNotif').onclick=async function(){try{var p=await Notification.requestPermission();toast2(p==='granted'?'✅ Notifications activées':'❌ Notifications refusées');}catch(e){toast2('📱 ⋮ → Paramètres du site → Notifications → Autoriser');}box.remove();};
  };
  var header=document.querySelector('header');
  if(header){header.style.position='relative';header.style.paddingTop='34px';header.appendChild(b);}else document.body.appendChild(b);
},1500);
})();// ZANA PATCH V31 - VOIR L'ARTICLE DORE SOUS TOUTES LES PUBLICATIONS
(function(){
function nettoyer(t){return (t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}

function creerPanneauDore(post){
  var nom=((post.querySelector('.post-body b')||{}).textContent||'Article').trim();
  var prix='',cat='Monde';
  post.querySelectorAll('*').forEach(function(el){
    var t=(el.textContent||'').trim();
    if(!prix&&t.indexOf('FCFA')!==-1&&t.length<30)prix=t;
    if(t.indexOf('Monde •')===0&&t.length<60)cat=t;
  });
  var p=document.createElement('div');
  p.className='zana-article-dore';
  p.style.cssText='display:none;background:linear-gradient(135deg,#FFE27A,#FFD500,#D4AF37);border:2px solid #000;border-radius:16px;padding:16px;margin:12px;font-family:Arial;color:#000';
  p.innerHTML=
    '<b style="font-size:20px">👁️ Voir l\'article — Informations</b>'
    +'<p>📦 <b>Modèle :</b> '+nom+'</p>'
    +'<p>💰 <b>Prix :</b> '+prix+'</p>'
    +'<p>🌍 <b>Origine :</b> '+cat+'</p>'
    +'<p>✅ <b>État :</b> Vérifié par le Chef ZANA</p>'
    +'<p>🛡️ <b>Garantie :</b> ZANA GLOBAL MARKET</p>'
    +'<p>🚚 <b>Livraison :</b> 24h - 48h</p>'
    +'<p style="background:#fff;padding:10px;border-radius:10px">Produit original, testé et vérifié par ZANA GLOBAL MARKET. Ne payez jamais sans confirmation du Chef.</p>'
    +'<button class="z31-ajouter" style="width:100%;background:#000;color:#FFD500;border:none;padding:13px;border-radius:50px;font-weight:800;font-size:16px;margin-top:6px">🛒 Ajouter au Panier</button>';
  p.querySelector('.z31-ajouter').onclick=function(){try{ajouter(nom,prix);}catch(e){alert('✅ Ajouté au panier');}};
  return p;
}

setInterval(function(){
  document.querySelectorAll('.post').forEach(function(post){
    // 1 panneau doré sous CHAQUE publication, une seule fois
    var panneau=post.querySelector('.zana-article-dore');
    if(!panneau){
      panneau=creerPanneauDore(post);
      post.appendChild(panneau); // <-- SOUS la publication
    }
    // Brancher le bouton Voir l'article de CETTE publication sur SON panneau
    post.querySelectorAll('button').forEach(function(b){
      var t=nettoyer(b.textContent);
      if(t.indexOf('voir')===-1||t.indexOf('article')===-1)return;
      if(b.dataset.z31)return;
      var neuf=b.cloneNode(true);
      neuf.dataset.z31='1';
      neuf.removeAttribute('onclick');
      neuf.onclick=function(e){
        e.preventDefault();e.stopPropagation();
        var ouvert=panneau.style.display==='none';
        panneau.style.display=ouvert?'block':'none';
        neuf.textContent=ouvert?'👁️ Fermer l\'article':'👁️ Voir l\'article';
        if(ouvert)panneau.scrollIntoView({behavior:'smooth',block:'nearest'});
      };
      b.parentNode.replaceChild(neuf,b);
    });
  });
},1000);
})();
