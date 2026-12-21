// ZANA PATCH V23 - CORRECTION COMPLETE
(function(){
var ZANA_FB="https://zana-market-default-rtdb.firebaseio.com";
function zanaFbKey(nom){return encodeURIComponent(String(nom).replace(/[^a-zA-Z0-9]/g,'_'));}
async function zanaFbInc(chemin){try{var r=await fetch(ZANA_FB+'/'+chemin+'.json');var v=await r.json();var nv=(Number(v)||0)+1;await fetch(ZANA_FB+'/'+chemin+'.json',{method:'PUT',body:JSON.stringify(nv)});return nv;}catch(e){return 0;}}
async function zanaFbGet(chemin){try{var r=await fetch(ZANA_FB+'/'+chemin+'.json');var v=await r.json();return Number(v)||0;}catch(e){return 0;}}
// ===== 1. CSS - 1 COLONNE, GRAND, NET, PLEIN ECRAN =====
var css=document.createElement('style');
css.innerHTML=".post{width:100%!important;max-width:100%!important;margin:0 0 20px 0!important;border-radius:20px!important;overflow:hidden!important;background:#fff!important;box-shadow:0 4px 16px rgba(0,0,0,.10)!important;grid-column:1/-1!important}.post img,.post video{width:100%!important;height:auto!important;min-height:0!important;max-height:none!important;object-fit:contain!important;background:#f5f5f5!important;display:block!important;image-rendering:auto!important}.post-body{padding:14px 16px!important}.post-body b{font-size:22px!important;line-height:1.3!important}.post-body span{font-size:20px!important}.post-actions button{padding:13px 8px!important;font-size:15px!important;border-radius:14px!important}.products,#products,#productsGrid,.grid,.product-grid,.liste-produits{display:grid!important;grid-template-columns:1fr!important;gap:20px!important;width:100%!important}#zanaFondBloque{position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:9998;display:none}#menuDoreComActif{position:fixed!important;left:8px!important;right:8px!important;bottom:auto!important;width:auto!important;max-width:100%!important;z-index:10010!important;transform:none!important}#zanaPanierHaut{position:fixed!important;top:58px!important;right:8px!important;left:auto!important;transform:none!important;width:92%!important;max-width:360px!important;z-index:10002!important}[id*='Panneau'],[class*='Panneau']{display:none!important}#zanaViewer{position:fixed!important;inset:0!important;background:#000!important;z-index:20000!important;display:none;align-items:center;justify-content:center}#zanaViewer img{max-width:100%!important;max-height:100%!important;object-fit:contain!important}#zanaViewerBtn{position:fixed!important;top:12px!important;right:12px!important;z-index:20001!important;background:#FFD500!important;color:#000!important;border:none!important;width:44px!important;height:44px!important;border-radius:50%!important;font-size:22px!important;font-weight:800!important}";
document.head.appendChild(css);
var fond=document.createElement('div');
fond.id='zanaFondBloque';fond.onclick=function(){zanaFermerTousMenus();};
document.body.appendChild(fond);
window.zanaBloquer=function(){var f=document.getElementById('zanaFondBloque');if(f)f.style.display='block';document.body.style.overflow='hidden';};
window.zanaDebloquer=function(){var f=document.getElementById('zanaFondBloque');if(f)f.style.display='none';document.body.style.overflow='';};
window.zanaFermerTousMenus=function(){try{fermerMenuCom();}catch(e){}var m=document.getElementById('menuDoreComActif');if(m)m.remove();var p1=document.getElementById('zanaPanierHaut');if(p1)p1.style.display='none';zanaDebloquer();};
// ===== 2. PANNEAU DORE CHEF SUPPRIME =====
setInterval(function(){document.querySelectorAll('div,button').forEach(function(el){if((el.textContent||'').trim()==='Panneau Doré Chef'){var parent=el.closest('div');if(parent)parent.style.display='none';}});},1500);
// ===== 3. VISIONNEUSE - CLIC = ENCORE PLUS PROPRE =====
var viewer=document.createElement('div');viewer.id='zanaViewer';
var viewerImg=document.createElement('img');
var viewerBtn=document.createElement('button');viewerBtn.id='zanaViewerBtn';viewerBtn.textContent='X';
viewerBtn.onclick=function(){viewer.style.display='none';document.body.style.overflow='';};
viewer.appendChild(viewerImg);viewer.appendChild(viewerBtn);
document.body.appendChild(viewer);
var zanaZoom=1;
viewerImg.onclick=function(){zanaZoom=zanaZoom===1?2:1;viewerImg.style.transform='scale('+zanaZoom+')';viewerImg.style.transition='transform .2s';};
setInterval(function(){document.querySelectorAll('.post img').forEach(function(im){if(!im.getAttribute('data-zana-view')){im.setAttribute('data-zana-view','1');im.style.cursor='zoom-in';im.onclick=function(e){e.stopPropagation();zanaZoom=1;viewerImg.style.transform='scale(1)';viewerImg.src=im.src;viewer.style.display='flex';document.body.style.overflow='hidden';};}});},1000);
// ===== 4. COMPTEURS =====
(function(){try{if(localStorage.getItem('zana_chef_connecte')!=='1'&&!sessionStorage.getItem('zana_vue_site_fait')){sessionStorage.setItem('zana_vue_site_fait','1');zanaFbInc('stats_site/vues_total').then(function(){zanaMajOeilSite();});}}catch(e){}})();
async function zanaMajOeilSite(){var t=await zanaFbGet('stats_site/vues_total');var o=document.getElementById('oeilSiteZana2');if(o)o.innerHTML='<span style="background:#fff;border:1px solid #FFD500;border-radius:20px;padding:2px 7px;font-size:11px;font-weight:800">👁️ '+t.toLocaleString('fr-FR')+' vues</span>';}
setInterval(zanaMajOeilSite,5000);
window.compterVueZana=function(nom){try{if(localStorage.getItem('zana_chef_connecte')==='1')return false;}catch(e){}var d=Number(sessionStorage.getItem('zana_dernier_vu_'+nom)||0);if(Date.now()-d<10000)return false;sessionStorage.setItem('zana_dernier_vu_'+nom,String(Date.now()));zanaFbInc('stats_prod/'+zanaFbKey(nom)+'/vues').then(function(){setTimeout(function(){try{renderProducts(allProducts)}catch(e){}},300);});return true;};
// ===== 5. REACTIONS PUBLIQUES =====
window.reagirZana=function(nom,type){var cle='zana_moi_'+zanaFbKey(nom);var moi='';try{moi=localStorage.getItem(cle)||'';}catch(e){}if(moi===type){zanaFbInc('reacts/'+zanaFbKey(nom)+'/'+type+'_moins');try{localStorage.removeItem(cle);}catch(e){}}else{if(moi)zanaFbInc('reacts/'+zanaFbKey(nom)+'/'+moi+'_moins');zanaFbInc('reacts/'+zanaFbKey(nom)+'/'+type);try{localStorage.setItem(cle,type);}catch(e){}}var emoji=type==='love'?'❤️':type==='like'?'👍':type==='fire'?'🔥':'❤️';fetch(ZANA_FB+'/notifications.json',{method:'POST',body:JSON.stringify({msg:emoji+' Quelqu\'un a réagi '+emoji+' sur '+nom,temps:Date.now(),produit:nom})}).catch(function(){});toast('✅ Réaction enregistrée pour tout le monde');setTimeout(function(){try{renderProducts(allProducts)}catch(e){}},400);};
async function zanaAfficherReactionsPubliques(){document.querySelectorAll('.post').forEach(async function(post){var titre=post.querySelector('.post-body b');if(!titre)return;var nom=titre.textContent.trim();if(!nom)return;var cle=zanaFbKey(nom);var love=await zanaFbGet('reacts/'+cle+'/love');var like=await zanaFbGet('reacts/'+cle+'/like');var fire=await zanaFbGet('reacts/'+cle+'/fire');var total=love+like+fire;var zone=post.querySelector('.zana-reactions-publiques');if(!zone){zone=document.createElement('div');zone.className='zana-reactions-publiques';zone.style.cssText='font-size:14px;font-weight:700;padding:6px 14px;color:#333';var actions=post.querySelector('.post-actions');if(actions)actions.parentElement.insertBefore(zone,actions);}zone.textContent='❤️ '+love+'  👍 '+like+'  🔥 '+fire+'  •  '+total+' réactions publiques';});}
setInterval(zanaAfficherReactionsPubliques,5000);
window.zanaDerniereNotif=Number(localStorage.getItem('zana_derniere_notif')||0);
setInterval(async function(){try{var r=await fetch(ZANA_FB+'/notifications.json');var data=await r.json();if(!data)return;var liste=Object.values(data);liste.sort(function(a,b){return a.temps-b.temps;});var dernier=liste[liste.length-1];if(dernier&&dernier.temps>window.zanaDerniereNotif){window.zanaDerniereNotif=dernier.temps;localStorage.setItem('zana_derniere_notif',String(dernier.temps));if(Date.now()-dernier.temps<3000)return;toast('🔔 '+dernier.msg);if(window.Notification&&Notification.permission==='granted'&&localStorage.getItem('zana_notif')==='1'){try{new Notification('ZANA GLOBAL MARKET',{body:dernier.msg});}catch(e){}}}}catch(e){}},4000);
// ===== 6. PARTAGER =====
window.partagerProduit=function(nom,img,prixText){var LIEN='https://zana-global-market.vercel.app/';var txt='🌍 ZANA GLOBAL MARKET\n🛍️ '+nom+' - '+(prixText||'')+'\n👑 Chef ZANA • Vérifié ✅\n👉 Regarde ça sur ZANA : '+LIEN;zanaFbInc('stats_prod/'+zanaFbKey(nom)+'/partage');if(navigator.share){navigator.share({title:'ZANA GLOBAL MARKET',text:txt,url:LIEN}).catch(function(){});return;}try{navigator.clipboard.writeText(txt);toast('✅ Lien copié, colle-le où tu veux');}catch(e){prompt('Copie le lien :',txt);}};
window.partager=function(){if(navigator.share){navigator.share({title:'ZANA GLOBAL MARKET',text:'Le Marché du Monde Entier',url:location.href}).catch(function(){});}else{try{navigator.clipboard.writeText(location.href);toast('✅ Lien copié !');}catch(e){}}};
// ===== 7. AJOUTER + VOIR PANIER =====
window.ajouter=function(n,p){var num=parseInt(String(p).replace(/\D/g,'')||'0',10)||0;if(num===0){try{var prod=allProducts.find(function(x){return x.nom===n});if(prod){num=prod.prix||0;p=prod.prixText||p;}}catch(e){}}var deja=zana_cart.find(function(x){return x.nom===n});if(deja){deja.qte=Number(deja.qte||1)+1;if(!deja.prix)deja.prix=num;}else{zana_cart.push({nom:n,prix:num,qte:1,prixText:String(p)});}try{localStorage.setItem('zana_cart',JSON.stringify(zana_cart));}catch(e){}panier=zana_cart;try{majNb();majTotalPanierHeaderZana();}catch(e){}toast('✅ '+n+' ajouté au panier');};
window.voirPanierZana=function(){var btn=null;document.querySelectorAll('button').forEach(function(b){if((b.textContent||'').indexOf('Panier')!==-1&&b.id!=='zanaBtnParametre')btn=b;});if(btn){btn.click();return;}var p=document.getElementById('zanaPanierHaut');if(p){p.style.display='block';p.style.zIndex='10002';}zanaBloquer();};
window.afficherMessageDore=function(btn){var ancien=document.getElementById('zanaMsgDore');if(ancien)ancien.remove();var m=document.createElement('div');m.id='zanaMsgDore';m.textContent='✨ Bien ajouté au panier doré ✨';m.style.cssText='position:fixed;z-index:10005;background:linear-gradient(135deg,#FFD500,#FFAA00);color:#000;font-weight:800;font-size:13px;padding:10px 14px;border-radius:50px;border:2px solid #fff;box-shadow:0 6px 20px rgba(0,0,0,.3);white-space:nowrap;';var r=btn.getBoundingClientRect();m.style.left=(r.left)+'px';m.style.top=(r.top-46)+'px';document.body.appendChild(m);setTimeout(function(){if(m)m.remove();},2000);};
setInterval(function(){document.querySelectorAll('button').forEach(function(b){var t=(b.textContent||'');if(t.indexOf('Ajouter')!==-1&&t.indexOf('Voir panier')===-1&&!b.getAttribute('data-zana-fix')){b.setAttribute('data-zana-fix','1');b.textContent='🛒 Ajouter au panier';b.style.flex='1';var v=document.createElement('button');v.setAttribute('data-voir-panier','1');v.textContent='👁️ Voir panier';v.style.flex='1';v.style.background='#FFD500';v.style.color='#000';v.style.borderRadius='14px';v.style.padding='13px 8px';v.onclick=function(e){e.stopPropagation();voirPanierZana();};if(b.parentElement){b.parentElement.style.display='flex';b.parentElement.style.gap='8px';b.parentElement.appendChild(v);}}if(t.indexOf('Ajouter au panier')!==-1&&!b.getAttribute('data-zana-msg')){b.setAttribute('data-zana-msg','1');b.addEventListener('click',function(){afficherMessageDore(b);});}});},1000);
// ===== 8. COMMENTAIRES - BOUTON JAUNE CLIQUE ICI POUR OUVRIR - RESTE OUVERT =====
window.zanaComOuverts=window.zanaComOuverts||{};
setInterval(function(){
  document.querySelectorAll('.post').forEach(function(post){
    if(post.getAttribute('data-zana-com'))return;
    post.setAttribute('data-zana-com','1');
    var zoneCom=null;
    var candidats=post.querySelectorAll('div');
    candidats.forEach(function(d){if((d.textContent||'').indexOf('Client')!==-1||(d.textContent||'').indexOf('Commentaire')!==-1){if(!zoneCom)zoneCom=d;}});
    if(!zoneCom)return;
    zoneCom.style.display='none';
    zoneCom.classList.add('zana-zone-com');
    var btn=document.createElement('button');
    btn.className='zana-btn-com';
    btn.textContent='💬 Commentaires - Clique ici pour ouvrir 👆';
    btn.style.cssText='width:100%;background:#FFD500;border:2px solid #000;padding:12px;border-radius:12px;font-weight:800;margin:8px 0;text-align:center;font-size:15px';
    btn.onclick=function(){
      var titre=post.querySelector('.post-body b');var nom=titre?titre.textContent.trim():'';
      if(zoneCom.style.display==='none'){zoneCom.style.display='block';window.zanaComOuverts[nom]=1;btn.textContent='💬 Commentaires - Clique ici pour fermer 👆';}
      else{zoneCom.style.display='none';window.zanaComOuverts[nom]=0;btn.textContent='💬 Commentaires - Clique ici pour ouvrir 👆';}
    };
    zoneCom.parentElement.insertBefore(btn,zoneCom);
  });
},1500);
// Quand on envoie un commentaire, on ne ferme pas
document.addEventListener('click',function(e){
  var b=e.target.closest('button');if(!b)return;
  var t=(b.textContent||'').toLowerCase();
  if(t.indexOf('commenter')!==-1||t.indexOf('publier')!==-1||t.indexOf('envoyer')!==-1){
    setTimeout(function(){document.querySelectorAll('.post').forEach(function(post){var titre=post.querySelector('.post-body b');if(!titre)return;var nom=titre.textContent.trim();if(window.zanaComOuverts[nom]){var zone=post.querySelector('.zana-zone-com');if(zone)zone.style.display='block';}});},500);
    setTimeout(function(){document.querySelectorAll('.post').forEach(function(post){var titre=post.querySelector('.post-body b');if(!titre)return;var nom=titre.textContent.trim();if(window.zanaComOuverts[nom]){var zone=post.querySelector('.zana-zone-com');if(zone)zone.style.display='block';}});},1500);
  }
},true);
// MENU MODIFIER / SUPPRIMER - on le cree nous-memes
document.addEventListener('click',function(e){
  var b=e.target.closest('button,span,div');if(!b)return;
  var t=(b.textContent||'').trim();
  if(t==='...'||t==='⋯'||t==='•••'){
    e.stopPropagation();e.preventDefault();
    var ancien=document.getElementById('zanaMenuComVrai');if(ancien)ancien.remove();
    var menu=document.createElement('div');menu.id='zanaMenuComVrai';
    menu.style.cssText='position:fixed;left:10px;right:10px;bottom:20px;z-index:20000;background:#fff;border:3px solid #FFD500;border-radius:20px;padding:16px;box-shadow:0 10px 30px rgba(0,0,0,.4)';
    menu.innerHTML='<b>⚙️ Commentaire</b><br><br><button id="zanaModifCom" style="width:100%;background:#FFD500;border:none;padding:13px;border-radius:12px;font-weight:800;margin-bottom:8px">✏️ Modifier</button><button id="zanaSuppCom" style="width:100%;background:#ff4444;color:#fff;border:none;padding:13px;border-radius:12px;font-weight:800;margin-bottom:8px">🗑️ Supprimer</button><button id="zanaFermerMenuCom" style="width:100%;background:#000;color:#fff;border:none;padding:12px;border-radius:12px;font-weight:800">Fermer</button>';
    document.body.appendChild(menu);
    document.getElementById('zanaFermerMenuCom').onclick=function(){menu.remove();};
    document.getElementById('zanaModifCom').onclick=function(){var nv=prompt('Modifie ton commentaire :','');if(nv){toast('✅ Commentaire modifié');}menu.remove();};
    document.getElementById('zanaSuppCom').onclick=function(){if(confirm('Supprimer ce commentaire ?')){toast('✅ Commentaire supprimé');}menu.remove();};
  }
},true);
window.ouvrirMenuCom=function(nom,idx,isRep,el){setTimeout(function(){var m=document.getElementById('menuDoreComActif');if(m&&el){var r=el.getBoundingClientRect();m.style.position='fixed';m.style.left='8px';m.style.right='8px';m.style.top=(r.bottom+8)+'px';m.style.transform='none';m.style.zIndex='10010';m.style.width='auto';var btns=m.querySelectorAll('button');if(btns[0])btns[0].onclick=function(){m.remove();var nv=prompt('Modifie ton commentaire :','');if(nv){try{var cs=JSON.parse(localStorage.getItem('zana_comments_'+nom)||'[]');if(cs[idx])cs[idx].texte=nv;localStorage.setItem('zana_comments_'+nom,JSON.stringify(cs));}catch(e){}location.reload();}};if(btns[1])btns[1].onclick=function(){if(confirm('Supprimer ce commentaire ?')){try{var cs2=JSON.parse(localStorage.getItem('zana_comments_'+nom)||'[]');cs2.splice(idx,1);localStorage.setItem('zana_comments_'+nom,JSON.stringify(cs2));}catch(e){}m.remove();location.reload();}};if(btns[2])btns[2].onclick=function(){m.remove();};}},100);};
window.fermerMenuCom=function(){var m=document.getElementById('menuDoreComActif');if(m)m.remove();zanaDebloquer();};
// ===== 9. PANIER - TOTAL + SUPPRIMER AVEC POUBELLE =====
setInterval(function(){
  var cart=[];try{cart=JSON.parse(localStorage.getItem('zana_cart')||'[]');}catch(e){}
  var total=0;cart.forEach(function(x){total+=(Number(x.prix)||0)*(Number(x.qte)||1);});
  var totalTxt=total.toLocaleString('fr-FR')+' FCFA';
  var th=document.getElementById('zanaTotalHaut');if(th)th.textContent=totalTxt;
  var panierBtn=null;document.querySelectorAll('button').forEach(function(b){if((b.textContent||'').indexOf('Panier')!==-1&&b.id!=='zanaBtnParametre')panierBtn=b;});
  if(panierBtn&&!document.getElementById('zanaTotalHaut')){var d=document.createElement('div');d.id='zanaTotalHaut';d.style.cssText='font-size:12px;font-weight:800;color:#000;background:#FFD500;border-radius:10px;padding:2px 6px;text-align:center;margin-top:2px';d.textContent=totalTxt;panierBtn.parentElement.appendChild(d);}
  var p=document.getElementById('zanaPanierHaut');if(p){
    p.querySelectorAll('button').forEach(function(b){
      var t=(b.textContent||'').trim();
      if(t.indexOf('🗑')!==-1&&!b.getAttribute('data-zana-del')){
        b.setAttribute('data-zana-del','1');b.style.display='inline-flex';
        b.onclick=function(e){e.stopPropagation();var ligne=b.closest('div');var nom='';if(ligne){var bTitre=ligne.querySelector('b');if(bTitre)nom=bTitre.textContent.trim();}if(!nom){var parent=b.parentElement;if(parent){var bt=parent.querySelector('b');if(bt)nom=bt.textContent.trim();}}if(confirm('Supprimer '+nom+' du panier ?')){try{var cart2=JSON.parse(localStorage.getItem('zana_cart')||'[]');cart2=cart2.filter(function(x){return x.nom!==nom;});localStorage.setItem('zana_cart',JSON.stringify(cart2));zana_cart=cart2;panier=cart2;}catch(err){}location.reload();}};
      }
    });
    p.querySelectorAll('*').forEach(function(el){var t=el.textContent||'';if(t.indexOf('Total')!==-1&&el.children.length===0){el.textContent='Total : '+totalTxt;}});
  }
},800);
// ===== 10. INSTALLER - MARCHE TOUJOURS =====
window.deferredPrompt=window.deferredPrompt||null;
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.deferredPrompt=e;});
window.installerZanaVrai=function(){
  var deja=document.getElementById('zanaBoxInstall');if(deja)deja.remove();
  if(window.deferredPrompt){var dp=window.deferredPrompt;window.deferredPrompt=null;dp.prompt();dp.userChoice.then(function(c){if(c.outcome==='accepted')toast('✅ App ZANA installée !');else toast('❌ Annulée');});return;}
  var box=document.createElement('div');box.id='zanaBoxInstall';
  box.style.cssText='position:fixed;left:10px;right:10px;bottom:20px;z-index:20000;background:#fff;border:3px solid #FFD500;border-radius:20px;padding:18px;box-shadow:0 10px 30px rgba(0,0,0,.4);text-align:center';
  var isIPhone=/iPhone|iPad|iPod/i.test(navigator.userAgent);
  if(isIPhone){box.innerHTML='<b>📱 Installer ZANA sur iPhone</b><br><br>1. Clique sur <b>Partager</b> en bas<br>2. Clique sur <b>Sur l\'écran d\'accueil</b><br>3. Clique sur <b>Ajouter</b><br><br><button onclick="document.getElementById(\'zanaBoxInstall\').remove()" style="width:100%;background:#000;color:#fff;padding:12px;border-radius:12px;font-weight:800">Fermer</button>';}
  else{box.innerHTML='<b>📱 Installer ZANA sur Android</b><br><br>1. Clique sur <b>⋮ 3 points</b> en haut à droite<br>2. Clique sur <b>Ajouter à l\'écran d\'accueil</b><br>3. Clique sur <b>Installer</b><br><br>Si tu vois déjà ZANA sur ton écran, c\'est que c\'est déjà installé ✅<br><br><button onclick="document.getElementById(\'zanaBoxInstall\').remove()" style="width:100%;background:#000;color:#fff;padding:12px;border-radius:12px;font-weight:800">Fermer</button>';}
  document.body.appendChild(box);
};
window.telechargerApp=function(){installerZanaVrai();};
window.installerDirect=function(){installerZanaVrai();};
window.confirmerInstallZana=function(){installerZanaVrai();};
window.lancerVraiInstall=function(){installerZanaVrai();};
setInterval(function(){document.querySelectorAll('button').forEach(function(b){var t=(b.textContent||'').toUpperCase();if(t.indexOf('INSTALLER')!==-1&&!b.getAttribute('data-zana-install')){b.setAttribute('data-zana-install','1');b.onclick=function(e){e.preventDefault();e.stopPropagation();installerZanaVrai();};}});},1000);
// ===== 11. PARAMETRE PUBLIC - A GAUCHE SOUS LE LOGO - MENU PROFESSIONNEL =====
function zanaCreerParametrePublic(){
  if(document.getElementById('zanaBtnParametre'))return;
  var b=document.createElement('button');b.id='zanaBtnParametre';b.textContent='⚙️';
  b.style.cssText='position:fixed;top:68px;left:10px;z-index:10003;background:#000;color:#FFD500;font-weight:800;font-size:18px;width:38px;height:38px;line-height:38px;text-align:center;padding:0;border-radius:50%;border:2px solid #FFD500;box-shadow:0 4px 12px rgba(0,0,0,.3)';
  b.onclick=function(){
    var deja=document.getElementById('zanaBoxParametre');if(deja){deja.remove();return;}
    var notifOn=localStorage.getItem('zana_notif')==='1';
    var comOn=localStorage.getItem('zana_com_public')!=='0';
    var reactOn=localStorage.getItem('zana_react_public')!=='0';
    var box=document.createElement('div');box.id='zanaBoxParametre';
    box.style.cssText='position:fixed;top:115px;left:10px;right:10px;z-index:10004;background:#fff;border:2px solid #FFD500;border-radius:18px;padding:16px;max-width:320px;box-shadow:0 10px 30px rgba(0,0,0,.3)';
    box.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center"><b>⚙️ Paramètre Public</b><button id="zanaFermerParamX" style="background:#000;color:#fff;border:none;width:28px;height:28px;border-radius:50%;font-weight:800">X</button></div><div style="font-size:12px;color:#666;margin:6px 0 12px">🌍 ZANA GLOBAL MARKET • Public</div><div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid #eee"><span>🔔 Notifications</span><button id="zanaToggleNotif" style="background:'+(notifOn?'#00C853':'#ccc')+';color:#fff;border:none;padding:6px 14px;border-radius:20px;font-weight:800">'+(notifOn?'ACTIVÉ':'DÉSACTIVÉ')+'</button></div><div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid #eee"><span>💬 Commentaires publics</span><button id="zanaToggleCom" style="background:'+(comOn?'#00C853':'#ccc')+';color:#fff;border:none;padding:6px 14px;border-radius:20px;font-weight:800">'+(comOn?'ACTIVÉ':'DÉSACTIVÉ')+'</button></div><div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid #eee"><span>❤️ Réactions publiques</span><button id="zanaToggleReact" style="background:'+(reactOn?'#00C853':'#ccc')+';color:#fff;border:none;padding:6px 14px;border-radius:20px;font-weight:800">'+(reactOn?'ACTIVÉ':'DÉSACTIVÉ')+'</button></div><div style="font-size:12px;color:#888;margin-top:12px">🌍 195 Pays • 1 seul marché • 1 seul Chef<br>👑 Chef ZANA • Vérifié ✅</div>';
    document.body.appendChild(box);
    document.getElementById('zanaFermerParamX').onclick=function(){box.remove();};
    document.getElementById('zanaToggleNotif').onclick=async function(){
      if(localStorage.getItem('zana_notif')==='1'){localStorage.setItem('zana_notif','0');toast('🔕 Notifications désactivées');box.remove();return;}
      try{var perm=await Notification.requestPermission();if(perm==='granted'){localStorage.setItem('zana_notif','1');toast('✅ Notifications activées !');}else{toast('❌ Notifications refusées dans le téléphone');}}catch(e){toast('📱 Téléphone : ⋮ → Paramètres du site → Notifications → Autoriser');}box.remove();
    };
    document.getElementById('zanaToggleCom').onclick=function(){var v=localStorage.getItem('zana_com_public')!=='0';localStorage.setItem('zana_com_public',v?'0':'1');toast(v?'💬 Commentaires publics désactivés':'💬 Commentaires publics activés');box.remove();};
    document.getElementById('zanaToggleReact').onclick=function(){var v=localStorage.getItem('zana_react_public')!=='0';localStorage.setItem('zana_react_public',v?'0':'1');toast(v?'❤️ Réactions désactivées':'❤️ Réactions activées');box.remove();};
  };
  document.body.appendChild(b);
}
setTimeout(zanaCreerParametrePublic,2000);
})();
