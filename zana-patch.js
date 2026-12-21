// ZANA PATCH V9 - TOUT CORRIGE
(function(){
var ZANA_FB="https://zana-market-default-rtdb.firebaseio.com";
function zanaFbKey(nom){return encodeURIComponent(String(nom).replace(/[^a-zA-Z0-9]/g,'_'));}
async function zanaFbInc(chemin){try{var r=await fetch(ZANA_FB+'/'+chemin+'.json');var v=await r.json();var nv=(Number(v)||0)+1;await fetch(ZANA_FB+'/'+chemin+'.json',{method:'PUT',body:JSON.stringify(nv)});return nv;}catch(e){return 0;}}
async function zanaFbGet(chemin){try{var r=await fetch(ZANA_FB+'/'+chemin+'.json');var v=await r.json();return Number(v)||0;}catch(e){return 0;}}
// 1 - 1 colonne, grandes publications
var css=document.createElement('style');
css.innerHTML=".post{width:100%!important;max-width:100%!important;margin:0 0 18px 0!important;border-radius:22px!important;box-shadow:0 6px 20px rgba(0,0,0,.12)!important;grid-column:1/-1!important}.post img,.post video{width:100%!important;height:auto!important;min-height:340px!important;max-height:560px!important;object-fit:cover!important}.post-body{padding:16px 18px!important}.post-body b{font-size:24px!important;line-height:1.2!important}.post-body span{font-size:22px!important}.post-actions button{padding:13px 8px!important;font-size:15px!important;border-radius:14px!important}#zanaFondBloque{position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:9998;display:none}.products,#products,#productsGrid,.grid,.product-grid,.liste-produits{display:grid!important;grid-template-columns:1fr!important;gap:18px!important}#menuDoreComActif{position:fixed!important;left:50%!important;top:50%!important;transform:translate(-50%,-50%)!important;bottom:auto!important;width:92%!important;max-width:380px!important;z-index:10000!important}";
document.head.appendChild(css);
var fond=document.createElement('div');
fond.id='zanaFondBloque'; fond.onclick=function(){zanaFermerTousMenus();};
document.body.appendChild(fond);
window.zanaBloquer=function(){document.getElementById('zanaFondBloque').style.display='block';document.body.style.overflow='hidden';};
window.zanaDebloquer=function(){document.getElementById('zanaFondBloque').style.display='none';document.body.style.overflow='';};
window.zanaFermerTousMenus=function(){try{fermerMenuCom();}catch(e){}try{fermerMenuInstallZana();}catch(e){}var m=document.getElementById('menuDoreComActif');if(m)m.remove();var mi=document.getElementById('menuInstallZana');if(mi)mi.style.display='none';var p1=document.getElementById('zanaPanierHaut');if(p1)p1.style.display='none';zanaDebloquer();};
// Compteurs
(function(){try{if(localStorage.getItem('zana_chef_connecte')!=='1'&&!sessionStorage.getItem('zana_vue_site_fait')){sessionStorage.setItem('zana_vue_site_fait','1');zanaFbInc('stats_site/vues_total').then(function(){zanaMajOeilSite();});}}catch(e){}})();
async function zanaMajOeilSite(){var t=await zanaFbGet('stats_site/vues_total');var o=document.getElementById('oeilSiteZana2');if(o)o.innerHTML='<span style="background:#fff;border:1px solid #FFD500;border-radius:20px;padding:2px 7px;font-size:11px;font-weight:800">👁️ '+t.toLocaleString('fr-FR')+' vues</span>';}
setInterval(zanaMajOeilSite,5000);
window.compterVueZana=function(nom){try{if(localStorage.getItem('zana_chef_connecte')==='1')return false;}catch(e){}var d=Number(sessionStorage.getItem('zana_dernier_vu_'+nom)||0);if(Date.now()-d<10000)return false;sessionStorage.setItem('zana_dernier_vu_'+nom,String(Date.now()));zanaFbInc('stats_prod/'+zanaFbKey(nom)+'/vues').then(function(){setTimeout(function(){try{renderProducts(allProducts)}catch(e){}},300);});return true;};
window.reagirZana=function(nom,type){var cle='zana_moi_'+zanaFbKey(nom);var moi='';try{moi=localStorage.getItem(cle)||'';}catch(e){}if(moi===type){zanaFbInc('reacts/'+zanaFbKey(nom)+'/'+type+'_moins');try{localStorage.removeItem(cle);}catch(e){}}else{if(moi)zanaFbInc('reacts/'+zanaFbKey(nom)+'/'+moi+'_moins');zanaFbInc('reacts/'+zanaFbKey(nom)+'/'+type);try{localStorage.setItem(cle,type);}catch(e){}}toast('✅ Réaction enregistrée pour tout le monde');setTimeout(function(){try{renderProducts(allProducts)}catch(e){}},400);};
window.partagerProduit=function(nom,img,prixText){var LIEN='https://zana-global-market.vercel.app/';var txt='🌍 ZANA GLOBAL MARKET\n🛍️ '+nom+' - '+(prixText||'')+'\n👑 Chef ZANA • Vérifié ✅\n👉 Regarde ça sur ZANA : '+LIEN;zanaFbInc('stats_prod/'+zanaFbKey(nom)+'/partage');if(navigator.share){navigator.share({title:'ZANA GLOBAL MARKET',text:txt,url:LIEN}).catch(function(){});return;}try{navigator.clipboard.writeText(txt);toast('✅ Lien copié, colle-le où tu veux');}catch(e){prompt('Copie le lien :',txt);}};
window.partager=function(){if(navigator.share){navigator.share({title:'ZANA GLOBAL MARKET',text:'Le Marché du Monde Entier',url:location.href}).catch(function(){});}else{try{navigator.clipboard.writeText(location.href);toast('✅ Lien copié !');}catch(e){}}};
// Ajouter + Voir panier - 2 boutons
window.ajouter=function(n,p){var num=parseInt(String(p).replace(/\D/g,'')||'0',10)||0;if(num===0){var prod=allProducts.find(function(x){return x.nom===n});if(prod){num=prod.prix||0;p=prod.prixText||p;}}var deja=zana_cart.find(function(x){return x.nom===n});if(deja){deja.qte=Number(deja.qte||1)+1;if(!deja.prix)deja.prix=num;}else{zana_cart.push({nom:n,prix:num,qte:1,prixText:String(p)});}try{localStorage.setItem('zana_cart',JSON.stringify(zana_cart));}catch(e){}panier=zana_cart;majNb();majTotalPanierHeaderZana();toast('✅ '+n+' ajouté au panier');};
window.voirPanierZana=function(){try{ouvrirPanierHaut(null);}catch(e){try{ouvrirPanierBas(null);}catch(e2){}}zanaBloquer();};
setInterval(function(){document.querySelectorAll('button').forEach(function(b){var t=(b.textContent||'');if(t.indexOf('Ajouter')!==-1 && t.indexOf('Voir panier')===-1 && !b.getAttribute('data-zana-fix')){b.setAttribute('data-zana-fix','1');b.textContent='🛒 Ajouter au panier';b.style.flex='1';var v=document.createElement('button');v.setAttribute('data-voir-panier','1');v.textContent='👁️ Voir panier';v.style.flex='1';v.style.background='#FFD500';v.style.color='#000';v.style.borderRadius='14px';v.style.padding='13px 8px';v.onclick=function(e){e.stopPropagation();voirPanierZana();};if(b.parentElement){b.parentElement.style.display='flex';b.parentElement.style.gap='8px';b.parentElement.appendChild(v);}}});},1000);
// Commentaire - collé au centre, ne cache pas tout, Modifier/Supprimer marchent
var _oMC=window.ouvrirMenuCom;window.ouvrirMenuCom=function(nom,idx,isRep,el){zanaBloquer();if(_oMC)return _oMC(nom,idx,isRep,el);};
var _fMC=window.fermerMenuCom;window.fermerMenuCom=function(){if(_fMC)_fMC();zanaDebloquer();};
var _mC=window.modifierCom;window.modifierCom=function(nom,idx,isRep){zanaDebloquer();if(_mC)return _mC(nom,idx,isRep);};
var _sC=window.supprimerCom;window.supprimerCom=function(nom,idx,isRep){zanaDebloquer();if(_sC)return _sC(nom,idx,isRep);};
var _fM=window.fermerModalModifierDore;window.fermerModalModifierDore=function(){if(_fM)_fM();zanaDebloquer();};
var _vM=window.validerModifierDore;window.validerModifierDore=function(){if(_vM)_vM();zanaDebloquer();};
var _oH=window.ouvrirPanierHaut;window.ouvrirPanierHaut=function(btn){zanaBloquer();if(_oH)return _oH(btn);};
var _oB=window.ouvrirPanierBas;window.ouvrirPanierBas=function(btn){zanaBloquer();if(_oB)return _oB(btn);};
// Panier - supprimer Video pub et case jaune vide
setInterval(function(){try{if(window.zana_cart){var avant=zana_cart.length;zana_cart=zana_cart.filter(function(x){return (x.nom||'').toLowerCase().indexOf('video pub')===-1;});if(zana_cart.length!==avant){localStorage.setItem('zana_cart',JSON.stringify(zana_cart));panier=zana_cart;try{majNb();majTotalPanierHeaderZana();}catch(e){}}}}catch(e){}document.querySelectorAll('input').forEach(function(inp){if(inp.value==='' && inp.placeholder==='' && inp.offsetHeight>30 && inp.closest('#zanaPanierHaut, .panier, #panier')){inp.style.display='none';}});},2000);
// Installer - branché de force
window.deferredPrompt=window.deferredPrompt||null;
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.deferredPrompt=e;});
window.installerZanaVrai=function(){if(window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone){toast('✅ App ZANA déjà installée !');return;}if(window.deferredPrompt){var dp=window.deferredPrompt;window.deferredPrompt=null;dp.prompt();dp.userChoice.then(function(c){if(c.outcome==='accepted')toast('✅ App ZANA installée !');else toast('❌ Annulée, reclique sur INSTALLER');});return;}var isIPhone=/iPhone|iPad|iPod/i.test(navigator.userAgent);if(isIPhone){toast('👆 iPhone : Partager ⤴️ → Sur l\'écran d\'accueil → Ajouter');return;}toast('👆 Clique sur ⋮ 3 points → Ajouter à l\'écran d\'accueil → Installer');};
window.telechargerApp=function(){installerZanaVrai();};
window.installerDirect=function(){installerZanaVrai();};
window.confirmerInstallZana=function(){installerZanaVrai();};
window.lancerVraiInstall=function(){installerZanaVrai();};
setInterval(function(){document.querySelectorAll('button').forEach(function(b){var t=(b.textContent||'').toUpperCase();if(t.indexOf('INSTALLER')!==-1 && !b.getAttribute('data-zana-install')){b.setAttribute('data-zana-install','1');b.onclick=function(e){e.preventDefault();e.stopPropagation();installerZanaVrai();};}});},1000);
})();
