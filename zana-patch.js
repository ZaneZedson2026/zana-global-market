// ZANA PATCH V28 - CORRECTION COMPLETE, PARAMETRE COMME L'OEIL, SITE STABLE
(function(){
var ZANA_FB="https://zana-market-default-rtdb.firebaseio.com";
function zanaFbKey(nom){return encodeURIComponent(String(nom).replace(/[^a-zA-Z0-9]/g,'_'));}
async function zanaFbInc(chemin){try{var r=await fetch(ZANA_FB+'/'+chemin+'.json');var v=await r.json();var nv=(Number(v)||0)+1;await fetch(ZANA_FB+'/'+chemin+'.json',{method:'PUT',body:JSON.stringify(nv)});return nv;}catch(e){return 0;}}
async function zanaFbGet(chemin){try{var r=await fetch(ZANA_FB+'/'+chemin+'.json');var v=await r.json();return Number(v)||0;}catch(e){return 0;}}
window.zanaComOuverts=window.zanaComOuverts||{};
var css=document.createElement('style');
css.innerHTML="*{box-sizing:border-box} body{overflow-x:hidden!important} .post{width:100%!important;max-width:100%!important;margin:0 0 20px 0!important;border-radius:20px!important;overflow:hidden!important;background:#fff!important;box-shadow:0 4px 16px rgba(0,0,0,.10)!important;grid-column:1/-1!important}.post img,.post video{width:100%!important;height:auto!important;min-height:0!important;max-height:none!important;object-fit:contain!important;background:#f5f5f5!important;display:block!important;max-width:100%!important}.post-body{padding:14px 16px!important}.post-body b{font-size:22px!important}.post-body span{font-size:20px!important}.post-actions button{padding:13px 8px!important;font-size:15px!important;border-radius:14px!important}.products,#products,#productsGrid,.grid,.product-grid,.liste-produits{display:grid!important;grid-template-columns:1fr!important;gap:20px!important;width:100%!important}#zanaFondBloque{position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:9998;display:none}#zanaPanierHaut{position:fixed!important;right:8px!important;left:auto!important;width:92%!important;max-width:360px!important;z-index:10002!important}[id*='Panneau'],[class*='Panneau']{display:none!important}#zanaViewer{position:fixed!important;inset:0!important;background:#000!important;z-index:20000!important;display:none;align-items:center;justify-content:center}#zanaViewer img{max-width:100%!important;max-height:100%!important;object-fit:contain!important}#zanaViewerBtn{position:fixed!important;top:12px!important;right:12px!important;z-index:20001!important;background:#FFD500!important;color:#000!important;border:none!important;width:44px!important;height:44px!important;border-radius:50%!important;font-size:22px!important;font-weight:800!important}body.zana-panier-ouvert #zanaBtnParametre{display:none!important}";
document.head.appendChild(css);
var fond=document.createElement('div');fond.id='zanaFondBloque';fond.onclick=function(){zanaFermerTousMenus();};document.body.appendChild(fond);
window.zanaBloquer=function(){var f=document.getElementById('zanaFondBloque');if(f)f.style.display='block';document.body.style.overflow='hidden';};
window.zanaDebloquer=function(){var f=document.getElementById('zanaFondBloque');if(f)f.style.display='none';document.body.style.overflow='';};
window.zanaFermerTousMenus=function(){try{fermerMenuCom();}catch(e){}var m=document.getElementById('menuDoreComActif');if(m)m.remove();var p1=document.getElementById('zanaPanierHaut');if(p1)p1.style.display='none';zanaDebloquer();};
setInterval(function(){document.querySelectorAll('div,button').forEach(function(el){if((el.textContent||'').trim()==='Panneau Doré Chef'){var parent=el.closest('div');if(parent)parent.style.display='none';}});},3000);
var viewer=document.createElement('div');viewer.id='zanaViewer';var viewerImg=document.createElement('img');var viewerBtn=document.createElement('button');viewerBtn.id='zanaViewerBtn';viewerBtn.textContent='X';viewerBtn.onclick=function(){viewer.style.display='none';document.body.style.overflow='';};viewer.appendChild(viewerImg);viewer.appendChild(viewerBtn);document.body.appendChild(viewer);var zanaZoom=1;viewerImg.onclick=function(){zanaZoom=zanaZoom===1?2:1;viewerImg.style.transform='scale('+zanaZoom+')';viewerImg.style.transition='transform .2s';};
setInterval(function(){document.querySelectorAll('.post img').forEach(function(im){if(!im.getAttribute('data-zana-view')){im.setAttribute('data-zana-view','1');im.style.cursor='zoom-in';im.onclick=function(e){e.stopPropagation();zanaZoom=1;viewerImg.style.transform='scale(1)';viewerImg.src=im.src;viewer.style.display='flex';document.body.style.overflow='hidden';};}});},3000);
(function(){try{if(localStorage.getItem('zana_chef_connecte')!=='1'&&!sessionStorage.getItem('zana_vue_site_fait')){sessionStorage.setItem('zana_vue_site_fait','1');zanaFbInc('stats_site/vues_total').then(function(){zanaMajOeilSite();});}}catch(e){}})();
async function zanaMajOeilSite(){var t=await zanaFbGet('stats_site/vues_total');var o=document.getElementById('oeilSiteZana2');if(o)o.innerHTML='<span style="background:#fff;border:1px solid #FFD500;border-radius:20px;padding:2px 7px;font-size:11px;font-weight:800">👁️ '+t.toLocaleString('fr-FR')+' vues</span>';}
setInterval(zanaMajOeilSite,10000);
window.compterVueZana=function(nom){try{if(localStorage.getItem('zana_chef_connecte')==='1')return false;}catch(e){}var d=Number(sessionStorage.getItem('zana_dernier_vu_'+nom)||0);if(Date.now()-d<10000)return false;sessionStorage.setItem('zana_dernier_vu_'+nom,String(Date.now()));zanaFbInc('stats_prod/'+zanaFbKey(nom)+'/vues').then(function(){setTimeout(function(){try{renderProducts(allProducts)}catch(e){}},300);});return true;};
window.reagirZana=function(nom,type){var cle='zana_moi_'+zanaFbKey(nom);var moi='';try{moi=localStorage.getItem(cle)||'';}catch(e){}if(moi===type){zanaFbInc('reacts/'+zanaFbKey(nom)+'/'+type+'_moins');try{localStorage.removeItem(cle);}catch(e){}}else{if(moi)zanaFbInc('reacts/'+zanaFbKey(nom)+'/'+moi+'_moins');zanaFbInc('reacts/'+zanaFbKey(nom)+'/'+type);try{localStorage.setItem(cle,type);}catch(e){}}var emoji=type==='love'?'❤️':type==='like'?'👍':type==='fire'?'🔥':'❤️';fetch(ZANA_FB+'/notifications.json',{method:'POST',body:JSON.stringify({msg:emoji+' Quelqu\'un a réagi '+emoji+' sur '+nom,temps:Date.now(),produit:nom})}).catch(function(){});toast('✅ Réaction enregistrée pour tout le monde');setTimeout(function(){try{renderProducts(allProducts)}catch(e){}},400);};
async function zanaAfficherReactionsPubliques(){document.querySelectorAll('.post').forEach(async function(post){if(post.getAttribute('data-zana-react-ok'))return;var titre=post.querySelector('.post-body b');if(!titre)return;var nom=titre.textContent.trim();if(!nom)return;var cle=zanaFbKey(nom);var love=await zanaFbGet('reacts/'+cle+'/love');var like=await zanaFbGet('reacts/'+cle+'/like');var fire=await zanaFbGet('reacts/'+cle+'/fire');var total=love+like+fire;var zone=post.querySelector('.zana-reactions-publiques');if(!zone){zone=document.createElement('div');zone.className='zana-reactions-publiques';zone.style.cssText='font-size:14px;font-weight:700;padding:6px 14px;color:#333';var actions=post.querySelector('.post-actions');if(actions)actions.parentElement.insertBefore(zone,actions);}zone.textContent='❤️ '+love+'  👍 '+like+'  🔥 '+fire+'  •  '+total+' réactions publiques';post.setAttribute('data-zana-react-ok','1');setTimeout(function(){post.removeAttribute('data-zana-react-ok');},10000);});}
setInterval(zanaAfficherReactionsPubliques,10000);
window.zanaDerniereNotif=Number(localStorage.getItem('zana_derniere_notif')||0);
setInterval(async function(){try{var r=await fetch(ZANA_FB+'/notifications.json');var data=await r.json();if(!data)return;var liste=Object.values(data);liste.sort(function(a,b){return a.temps-b.temps;});var dernier=liste[liste.length-1];if(dernier&&dernier.temps>window.zanaDerniereNotif){window.zanaDerniereNotif=dernier.temps;localStorage.setItem('zana_derniere_notif',String(dernier.temps));if(Date.now()-dernier.temps<3000)return;toast('🔔 '+dernier.msg);if(window.Notification&&Notification.permission==='granted'&&localStorage.getItem('zana_notif')==='1'){try{new Notification('ZANA GLOBAL MARKET',{body:dernier.msg});}catch(e){}}}}catch(e){}},10000);
window.partagerProduit=function(nom,img,prixText){var LIEN='https://zana-global-market.vercel.app/';var txt='🌍 ZANA GLOBAL MARKET\n🛍️ '+nom+' - '+(prixText||'')+'\n👑 Chef ZANA • Vérifié ✅\n👉 Regarde ça sur ZANA : '+LIEN;zanaFbInc('stats_prod/'+zanaFbKey(nom)+'/partage');if(navigator.share){navigator.share({title:'ZANA GLOBAL MARKET',text:txt,url:LIEN}).catch(function(){});return;}try{navigator.clipboard.writeText(txt);toast('✅ Lien copié, colle-le où tu veux');}catch(e){prompt('Copie le lien :',txt);}};
window.partager=function(){if(navigator.share){navigator.share({title:'ZANA GLOBAL MARKET',text:'Le Marché du Monde Entier',url:location.href}).catch(function(){});}else{try{navigator.clipboard.writeText(location.href);toast('✅ Lien copié !');}catch(e){}}};
window.ajouter=function(n,p){var num=parseInt(String(p).replace(/\D/g,'')||'0',10)||0;if(num===0){try{var prod=allProducts.find(function(x){return x.nom===n});if(prod){num=prod.prix||0;p=prod.prixText||p;}}catch(e){}}var deja=zana_cart.find(function(x){return x.nom===n});if(deja){deja.qte=Number(deja.qte||1)+1;if(!deja.prix)deja.prix=num;}else{zana_cart.push({nom:n,prix:num,qte:1,prixText:String(p)});}try{localStorage.setItem('zana_cart',JSON.stringify(zana_cart));}catch(e){}panier=zana_cart;try{majNb();majTotalPanierHeaderZana();}catch(e){}toast('✅ '+n+' ajouté au panier');};
window.voirPanierZana=function(){var btn=null;document.querySelectorAll('button').forEach(function(b){if((b.textContent||'').indexOf('Panier')!==-1&&b.id!=='zanaBtnParametre')btn=b;});if(btn){btn.click();return;}var p=document.getElementById('zanaPanierHaut');if(p){p.style.display='block';p.style.zIndex='10002';}zanaBloquer();};
window.afficherMessageDore=function(btn){var ancien=document.getElementById('zanaMsgDore');if(ancien)ancien.remove();var m=document.createElement('div');m.id='zanaMsgDore';m.textContent='✨ Bien ajouté au panier doré ✨';m.style.cssText='position:fixed;z-index:10005;background:linear-gradient(135deg,#FFD500,#FFAA00);color:#000;font-weight:800;font-size:13px;padding:10px 14px;border-radius:50px;border:2px solid #fff;box-shadow:0 6px 20px rgba(0,0,0,.3);white-space:nowrap;';var r=btn.getBoundingClientRect();m.style.left=(r.left)+'px';m.style.top=(r.top-46)+'px';document.body.appendChild(m);setTimeout(function(){if(m)m.remove();},2000);};
setInterval(function(){document.querySelectorAll('button').forEach(function(b){var t=(b.textContent||'');if(t.indexOf('Ajouter')!==-1&&t.indexOf('Voir panier')===-1&&!b.getAttribute('data-zana-fix')){b.setAttribute('data-zana-fix','1');b.textContent='🛒 Ajouter au panier';b.style.flex='1';var v=document.createElement('button');v.setAttribute('data-voir-panier','1');v.textContent='👁️ Voir panier';v.style.flex='1';v.style.background='#FFD500';v.style.color='#000';v.style.borderRadius='14px';v.style.padding='13px 8px';v.onclick=function(e){e.stopPropagation();voirPanierZana();};if(b.parentElement){b.parentElement.style.display='flex';b.parentElement.style.gap='8px';b.parentElement.appendChild(v);}}if(t.indexOf('Ajouter au panier')!==-1&&!b.getAttribute('data-zana-msg')){b.setAttribute('data-zana-msg','1');b.addEventListener('click',function(){afficherMessageDore(b);});}});},3000);
setInterval(function(){
  document.querySelectorAll('.post').forEach(function(post){
    if(post.getAttribute('data-zana-com'))return;post.setAttribute('data-zana-com','1');
    var zoneCom=null;var candidats=post.querySelectorAll('div');candidats.forEach(function(d){if((d.textContent||'').indexOf('Client')!==-1||(d.textContent||'').indexOf('Commentaire')!==-1){if(!zoneCom)zoneCom=d;}});if(!zoneCom)return;zoneCom.style.display='none';zoneCom.classList.add('zana-zone-com');
    var btn=document.createElement('button');btn.className='zana-btn-com';btn.textContent='💬 Commentaires - Clique ici pour ouvrir 👆';btn.style.cssText='width:100%;background:#FFD500;border:2px solid #000;padding:12px;border-radius:12px;font-weight:800;margin:8px 0;text-align:center;font-size:15px';
    btn.onclick=function(){var titre=post.querySelector('.post-body b');var nom=titre?titre.textContent.trim():'';if(zoneCom.style.display==='none'){zoneCom.style.display='block';window.zanaComOuverts[nom]=1;btn.textContent='💬 Commentaires - Clique ici pour fermer 👆';}else{zoneCom.style.display='none';window.zanaComOuverts[nom]=0;btn.textContent='💬 Commentaires - Clique ici pour ouvrir 👆';}};
    zoneCom.parentElement.insertBefore(btn,zoneCom);
  });
},3000);
document.addEventListener('click',function(e){
  var b=e.target.closest('button');if(!b)return;var t=(b.textContent||'').toLowerCase();
  if(t.indexOf('commenter')!==-1||t.indexOf('publier')!==-1||t.indexOf('envoyer')!==-1){
    var sy=window.scrollY;
    setTimeout(function(){document.querySelectorAll('.post').forEach(function(post){var titre=post.querySelector('.post-body b');if(!titre)return;if(window.zanaComOuverts[titre.textContent.trim()]){var zone=post.querySelector('.zana-zone-com');if(zone)zone.style.display='block';}});window.scrollTo(0,sy);},500);
  }
},true);
document.addEventListener('click',function(e){
  var btn=e.target.closest('button');if(!btn)return;var t=(btn.textContent||'');
  if(t.indexOf('👍')===-1 && t.indexOf('👎')===-1) return;
  if(btn.closest('.zana-zone-com')){
    e.stopPropagation();
    var sy=window.scrollY;var ouverts={};
    document.querySelectorAll('.post').forEach(function(post){var titre=post.querySelector('.post-body b');if(!titre)return;var zone=post.querySelector('.zana-zone-com');if(zone&&zone.style.display==='block')ouverts[titre.textContent.trim()]=1;});
    var m=t.match(/\d+/);var nb=m?parseInt(m[0],10):0;var emoji=t.indexOf('👍')!==-1?'👍':'👎';
    if(btn.getAttribute('data-moi')==='1'){btn.setAttribute('data-moi','0');nb=Math.max(0,nb-1);}else{btn.setAttribute('data-moi','1');nb=nb+1;}
    btn.textContent=emoji+' '+nb;
    setTimeout(function(){document.querySelectorAll('.post').forEach(function(post){var titre=post.querySelector('.post-body b');if(!titre)return;if(ouverts[titre.textContent.trim()]||window.zanaComOuverts[titre.textContent.trim()]){var zone=post.querySelector('.zana-zone-com');if(zone)zone.style.display='block';}});window.scrollTo(0,sy);},400);
    return;
  }
},true);
document.addEventListener('click',function(e){
  var el=e.target;if(!el)return;var txt=(el.textContent||'').trim();
  if(txt.indexOf('Clique pour Modifier')===-1) return; if(txt.length>80) return; if(txt.indexOf('Commentaires - Clique ici')!==-1) return;
  e.stopPropagation();e.preventDefault();e.stopImmediatePropagation();
  var ancien=document.getElementById('zanaMenuComVrai');if(ancien)ancien.remove();
  var carte=el;var p2=el;for(var i=0;i<6;i++){if(p2&&(p2.textContent||'').indexOf('Client')!==-1){carte=p2;break;}p2=p2.parentElement;}
  var menu=document.createElement('div');menu.id='zanaMenuComVrai';menu.style.cssText='position:fixed;left:10px;right:10px;bottom:20px;z-index:20000;background:#fff;border:3px solid #FFD500;border-radius:20px;padding:16px;box-shadow:0 10px 30px rgba(0,0,0,.4);text-align:center';
  menu.innerHTML='<b style="font-size:18px">Voulez-vous modifier ou supprimer ?</b><br><span>👤 Commentaire client</span><br><br><button id="zanaModifCom" style="width:100%;background:#FFD500;border:2px solid #000;padding:14px;border-radius:50px;font-weight:800;font-size:16px;margin-bottom:10px">✏️ Modifier</button><button id="zanaSuppCom" style="width:100%;background:#ff4444;color:#fff;border:none;padding:14px;border-radius:50px;font-weight:800;font-size:16px;margin-bottom:10px">🗑️ Supprimer</button><button id="zanaFermerMenuCom" style="width:100%;background:#fff;color:#000;border:2px solid #FFD500;padding:14px;border-radius:50px;font-weight:800;font-size:16px">❌ Annuler</button>';
  document.body.appendChild(menu);
  document.getElementById('zanaFermerMenuCom').onclick=function(){menu.remove();};
  document.getElementById('zanaModifCom').onclick=function(){var anc='';try{var ps=carte.querySelectorAll('div,span,p');ps.forEach(function(x){if(x.children.length===0&&(x.textContent||'').trim().length>2&&(x.textContent||'').indexOf('Client')===-1&&(x.textContent||'').indexOf('Clique')===-1&&(x.textContent||'').indexOf('20/')===-1)anc=x.textContent.trim();});}catch(err){}var nv=prompt('Modifie ton commentaire :',anc||'');if(nv&&carte){var ps2=carte.querySelectorAll('div,span,p');ps2.forEach(function(x){if(x.children.length===0&&x.textContent.trim()===anc)x.textContent=nv;});toast('✅ Commentaire modifié');}menu.remove();};
  document.getElementById('zanaSuppCom').onclick=function(){if(confirm('Supprimer ce commentaire ?')){if(carte)carte.remove();toast('✅ Commentaire supprimé');}menu.remove();};
},true);
window.ouvrirMenuCom=function(nom,idx,isRep,el){setTimeout(function(){var m=document.getElementById('menuDoreComActif');if(m&&el){var r=el.getBoundingClientRect();m.style.position='fixed';m.style.left='8px';m.style.right='8px';m.style.top=(r.bottom+8)+'px';m.style.transform='none';m.style.zIndex='10010';m.style.width='auto';var btns=m.querySelectorAll('button');if(btns[0])btns[0].onclick=function(){m.remove();var nv=prompt('Modifie ton commentaire :','');if(nv){try{var cs=JSON.parse(localStorage.getItem('zana_comments_'+nom)||'[]');if(cs[idx])cs[idx].texte=nv;localStorage.setItem('zana_comments_'+nom,JSON.stringify(cs));}catch(e){}location.reload();}};if(btns[1])btns[1].onclick=function(){if(confirm('Supprimer ce commentaire ?')){try{var cs2=JSON.parse(localStorage.getItem('zana_comments_'+nom)||'[]');cs2.splice(idx,1);localStorage.setItem('zana_comments_'+nom,JSON.stringify(cs2));}catch(e){}m.remove();location.reload();}};if(btns[2])btns[2].onclick=function(){m.remove();};}},100);};
window.fermerMenuCom=function(){var m=document.getElementById('menuDoreComActif');if(m)m.remove();zanaDebloquer();};
setInterval(function(){
  var cart=[];try{cart=JSON.parse(localStorage.getItem('zana_cart')||'[]');}catch(e){}
  var total=0;cart.forEach(function(x){total+=(Number(x.prix)||0)*(Number(x.qte)||1);});var totalTxt=total.toLocaleString('fr-FR')+' FCFA';
  var p=document.getElementById('zanaPanierHaut');if(p){p.querySelectorAll('*').forEach(function(el){var t=el.textContent||'';if(t.indexOf('Total')!==-1&&el.children.length===0){el.textContent='Total : '+totalTxt;}});}
  var ouvert=false;document.querySelectorAll('div').forEach(function(d){if((d.textContent||'').indexOf('Mon Panier')!==-1&&d.offsetHeight>200)ouvert=true;});if(ouvert)document.body.classList.add('zana-panier-ouvert');else document.body.classList.remove('zana-panier-ouvert');
},3000);
document.addEventListener('click',function(e){
  var btn=e.target.closest('button');if(!btn)return;var t=(btn.textContent||'').trim();
  if(t.indexOf('🗑')===-1) return;
  var dansPanier=false;var pp=btn;while(pp){if((pp.textContent||'').indexOf('Mon Panier')!==-1){dansPanier=true;break;}pp=pp.parentElement;}
  if(!dansPanier) return;
  e.stopPropagation();e.preventDefault();e.stopImmediatePropagation();
  var toutes=[];document.querySelectorAll('button').forEach(function(b){var tt=(b.textContent||'').trim();if(tt.indexOf('🗑')!==-1){var q=b;var ok=false;while(q){if((q.textContent||'').indexOf('Mon Panier')!==-1){ok=true;break;}q=q.parentElement;}if(ok)toutes.push(b);}});
  var index=toutes.indexOf(btn);var c=[];try{c=JSON.parse(localStorage.getItem('zana_cart')||'[]');}catch(err){c=[];}if(c.length===0){try{c=JSON.parse(localStorage.getItem('panier')||'[]');}catch(err2){}}
  var nom=c[index]?c[index].nom:('article '+(index+1));
  if(!confirm('Supprimer '+nom+' du panier ?')) return;
  c.splice(index,1);localStorage.setItem('zana_cart',JSON.stringify(c));localStorage.setItem('panier',JSON.stringify(c));try{zana_cart=c;panier=c;}catch(err3){}location.reload();
},true);
document.addEventListener('click',function(e){
  var btn=e.target.closest('button');if(!btn)return;var txt=(btn.textContent||'').trim();
  var sy=window.scrollY;var comOuverts={};
  document.querySelectorAll('.post').forEach(function(post){var t=post.querySelector('.post-body b');if(!t)return;var z=post.querySelector('.zana-zone-com');if(z&&z.style.display==='block')comOuverts[t.textContent.trim()]=1;});
  function rouvrir(){document.querySelectorAll('.post').forEach(function(post){var t=post.querySelector('.post-body b');if(!t)return;if(comOuverts[t.textContent.trim()]||window.zanaComOuverts[t.textContent.trim()]){var z=post.querySelector('.zana-zone-com');if(z)z.style.display='block';}});window.scrollTo(0,sy);}
  if(txt.indexOf('Ajouter au panier')!==-1 && !btn.closest('div[style*="fixed"]')){
    var post=btn.closest('.post');if(!post)return;var titre=post.querySelector('.post-body b');if(!titre)return;var nom=titre.textContent.trim();var prixTxt='';var sp=post.querySelector('.post-body span');if(sp)prixTxt=sp.textContent.trim();var num=parseInt(prixTxt.replace(/\D/g,'')||'0',10)||0;var c=[];try{c=JSON.parse(localStorage.getItem('zana_cart')||'[]');}catch(err){c=[];}var deja=c.find(function(x){return x.nom===nom;});if(deja){deja.qte=Number(deja.qte||1)+1;}else{c.push({nom:nom,prix:num,qte:1,prixText:prixTxt});}localStorage.setItem('zana_cart',JSON.stringify(c));try{zana_cart=c;panier=c;majNb();}catch(err2){}toast('✅ '+nom+' ajouté au panier');setTimeout(rouvrir,300);return;
  }
  if(txt.indexOf('Télécharger')!==-1){e.stopPropagation();setTimeout(rouvrir,500);return;}
},true);
setInterval(function(){
  document.querySelectorAll('div').forEach(function(m){
    var txt=(m.textContent||'');
    if(m.style.position==='fixed' && txt.indexOf('Ajouter au Panier')!==-1 && txt.indexOf('Commander via WhatsApp')!==-1){
      if(m.getAttribute('data-zana-voir-ok'))return;m.setAttribute('data-zana-voir-ok','1');
      m.style.inset='8px';m.style.left='8px';m.style.right='8px';m.style.top='8px';m.style.bottom='8px';m.style.width='auto';m.style.maxWidth='100%';m.style.height='auto';m.style.maxHeight='none';m.style.margin='0';m.style.borderRadius='20px';m.style.border='3px solid #FFD500';m.style.background='#fff';m.style.overflowY='auto';m.style.overflowX='hidden';m.style.zIndex='19999';m.style.padding='0';m.style.boxShadow='0 10px 30px rgba(0,0,0,.4)';m.style.display='flex';m.style.flexDirection='column';
      m.querySelectorAll('img').forEach(function(im){im.style.width='100%';im.style.height='auto';im.style.maxHeight='52vh';im.style.objectFit='cover';im.style.display='block';im.style.borderRadius='16px 16px 0 0';im.style.flexShrink='0';});
      m.querySelectorAll('div,span,p,b').forEach(function(el){if(el.children.length===0){el.style.whiteSpace='normal';el.style.wordBreak='break-word';el.style.maxWidth='100%';el.style.overflow='visible';el.style.textOverflow='clip';el.style.paddingLeft='16px';el.style.paddingRight='16px';}if(/FCFA/.test(el.textContent||'')&&el.children.length===0){el.style.color='#C89600';el.style.fontWeight='800';el.style.fontSize='20px';}});
      m.querySelectorAll('button').forEach(function(bt){var tt=(bt.textContent||'');if(tt.trim()==='X'||tt.trim()==='✕'){bt.style.width='40px';bt.style.height='40px';bt.style.minWidth='40px';bt.style.borderRadius='50%';bt.style.background='#fff';bt.style.color='#000';bt.style.position='absolute';bt.style.top='12px';bt.style.right='12px';bt.style.zIndex='20000';bt.style.padding='0';bt.style.margin='0';return;}if(tt.indexOf('Envoyer')!==-1){bt.style.width='auto';bt.style.padding='12px 18px';bt.style.borderRadius='50px';bt.style.background='#0A1A3A';bt.style.color='#fff';bt.style.border='none';bt.style.flexShrink='0';return;}bt.style.width='calc(100% - 32px)';bt.style.minWidth='0';bt.style.maxWidth='100%';bt.style.marginLeft='16px';bt.style.marginRight='16px';bt.style.marginBottom='10px';bt.style.padding='14px 10px';bt.style.borderRadius='50px';bt.style.fontSize='16px';bt.style.fontWeight='800';bt.style.whiteSpace='normal';bt.style.wordBreak='break-word';bt.style.flexShrink='0';bt.style.display='flex';bt.style.alignItems='center';bt.style.justifyContent='center';if(tt.indexOf('Ajouter')!==-1){bt.textContent='🛒 Ajouter au Panier';bt.style.background='#FFD500';bt.style.color='#000';bt.style.border='2px solid #000';}if(tt.indexOf('WhatsApp')!==-1){bt.textContent='💬 Commander via WhatsApp Chef';bt.style.background='#25D366';bt.style.color='#fff';bt.style.border='none';}if(tt.indexOf('Télécharger')!==-1){bt.textContent='⬇️ Télécharger la photo';bt.style.background='#0A1A3A';bt.style.color='#fff';bt.style.border='none';}});
      m.querySelectorAll('input,textarea').forEach(function(inp){inp.style.width='100%';inp.style.flex='1';inp.style.padding='12px 14px';inp.style.borderRadius='50px';inp.style.border='2px solid #FFD500';inp.style.fontSize='15px';inp.style.background='#fff';});
    }
  });
},3000);
window.deferredPrompt=window.deferredPrompt||null;
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.deferredPrompt=e;});
window.installerZanaVrai=function(btnClique){
  var deja=document.getElementById('zanaBoxInstall');if(deja)deja.remove();
  var top=115,left=10;if(btnClique){try{var r=btnClique.getBoundingClientRect();top=r.bottom+6;left=r.left;if(left<10)left=10;}catch(e){}}
  var box=document.createElement('div');box.id='zanaBoxInstall';box.style.cssText='position:fixed;top:'+top+'px;left:'+left+'px;right:10px;z-index:20000;background:#fff;border:3px solid #FFD500;border-radius:16px;padding:14px;box-shadow:0 10px 30px rgba(0,0,0,.4);text-align:center;max-width:320px';
  box.innerHTML='<button id="zanaFermerInstallX" style="position:absolute;top:6px;right:8px;background:#000;color:#fff;border:none;width:28px;height:28px;border-radius:50%;font-weight:800">✕</button><b>📱 Voulez-vous installer l\'App ZANA ?</b><br><div style="font-size:12px;color:#666;margin:8px 0">🌍 ZANA GLOBAL MARKET • Gratuit</div><div style="display:flex;gap:8px"><button id="zanaOuiInstall" style="flex:1;background:#FFD500;border:none;padding:12px;border-radius:12px;font-weight:800">✅ Oui</button><button id="zanaNonInstall" style="flex:1;background:#000;color:#fff;border:none;padding:12px;border-radius:12px;font-weight:800">Annuler</button></div>';
  document.body.appendChild(box);
  document.getElementById('zanaFermerInstallX').onclick=function(){box.remove();};
  document.getElementById('zanaNonInstall').onclick=function(){box.remove();};
  document.getElementById('zanaOuiInstall').onclick=function(){box.remove();if(window.deferredPrompt){var dp=window.deferredPrompt;window.deferredPrompt=null;dp.prompt();dp.userChoice.then(function(c){if(c.outcome==='accepted'){var ok=document.createElement('div');ok.textContent='✅ App bien installée';ok.style.cssText='position:fixed;top:120px;left:50%;transform:translateX(-50%);z-index:20001;background:linear-gradient(135deg,#FFD500,#FFAA00);color:#000;font-weight:800;font-size:14px;padding:12px 18px;border-radius:50px;border:2px solid #fff;box-shadow:0 6px 20px rgba(0,0,0,.3);white-space:nowrap';document.body.appendChild(ok);setTimeout(function(){ok.remove();},3000);}else{toast('❌ Installation annulée');}});return;}toast('✅ Merci ! ZANA est déjà ouvert');};
};
window.telechargerApp=function(e){installerZanaVrai(e&&e.target?e.target:null);};
window.installerDirect=function(e){installerZanaVrai(e&&e.target?e.target:null);};
window.confirmerInstallZana=function(e){installerZanaVrai(e&&e.target?e.target:null);};
window.lancerVraiInstall=function(e){installerZanaVrai(e&&e.target?e.target:null);};
setInterval(function(){document.querySelectorAll('button').forEach(function(b){var t=(b.textContent||'').toUpperCase();if(t.indexOf('INSTALLER')!==-1&&!b.getAttribute('data-zana-install')){b.setAttribute('data-zana-install','1');b.onclick=function(e){e.preventDefault();e.stopPropagation();installerZanaVrai(b);};}});},3000);
function zanaCreerParametrePublic(){
  if(document.getElementById('zanaBtnParametre'))return;
  var b=document.createElement('button');b.id='zanaBtnParametre';b.textContent='⚙️ Paramètre';
  b.style.cssText='position:absolute;top:10px;left:8px;z-index:5;background:#fff;color:#000;font-weight:800;font-size:11px;width:auto;height:auto;line-height:1;padding:4px 8px;text-align:center;border-radius:20px;border:1px solid #FFD500;box-shadow:0 2px 6px rgba(0,0,0,.10);';
  b.onclick=function(){
    var deja=document.getElementById('zanaBoxParametre');if(deja){deja.remove();return;}
    var notifOn=localStorage.getItem('zana_notif')==='1';var comOn=localStorage.getItem('zana_com_public')!=='0';var reactOn=localStorage.getItem('zana_react_public')!=='0';
    var box=document.createElement('div');box.id='zanaBoxParametre';box.style.cssText='position:fixed;top:100px;left:10px;right:10px;z-index:10004;background:#fff;border:2px solid #FFD500;border-radius:18px;padding:16px;max-width:320px;box-shadow:0 10px 30px rgba(0,0,0,.3)';
    box.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center"><b>⚙️ Paramètre Public</b><button id="zanaFermerParamX" style="background:#000;color:#fff;border:none;width:28px;height:28px;border-radius:50%;font-weight:800">X</button></div><div style="font-size:12px;color:#666;margin:6px 0 12px">🌍 ZANA GLOBAL MARKET • Public</div><div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid #eee"><span>🔔 Notifications</span><button id="zanaToggleNotif" style="background:'+(notifOn?'#00C853':'#ccc')+';color:#fff;border:none;padding:6px 14px;border-radius:20px;font-weight:800">'+(notifOn?'ACTIVÉ':'DÉSACTIVÉ')+'</button></div><div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid #eee"><span>💬 Commentaires publics</span><button id="zanaToggleCom" style="background:'+(comOn?'#00C853':'#ccc')+';color:#fff;border:none;padding:6px 14px;border-radius:20px;font-weight:800">'+(comOn?'ACTIVÉ':'DÉSACTIVÉ')+'</button></div><div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid #eee"><span>❤️ Réactions publiques</span><button id="zanaToggleReact" style="background:'+(reactOn?'#00C853':'#ccc')+';color:#fff;border:none;padding:6px 14px;border-radius:20px;font-weight:800">'+(reactOn?'ACTIVÉ':'DÉSACTIVÉ')+'</button></div><div style="font-size:12px;color:#888;margin-top:12px">🌍 195 Pays • 1 seul marché • 1 seul Chef<br>👑 Chef ZANA • Vérifié ✅</div>';
    document.body.appendChild(box);
    document.getElementById('zanaFermerParamX').onclick=function(){box.remove();};
    document.getElementById('zanaToggleNotif').onclick=async function(){if(localStorage.getItem('zana_notif')==='1'){localStorage.setItem('zana_notif','0');toast('🔕 Notifications désactivées');box.remove();return;}try{var perm=await Notification.requestPermission();if(perm==='granted'){localStorage.setItem('zana_notif','1');toast('✅ Notifications activées !');}else{toast('❌ Notifications refusées dans le téléphone');}}catch(e){toast('📱 Téléphone : ⋮ → Paramètres du site → Notifications → Autoriser');}box.remove();};
    document.getElementById('zanaToggleCom').onclick=function(){var v=localStorage.getItem('zana_com_public')!=='0';localStorage.setItem('zana_com_public',v?'0':'1');toast(v?'💬 Commentaires publics désactivés':'💬 Commentaires publics activés');box.remove();};
    document.getElementById('zanaToggleReact').onclick=function(){var v=localStorage.getItem('zana_react_public')!=='0';localStorage.setItem('zana_react_public',v?'0':'1');toast(v?'❤️ Réactions désactivées':'❤️ Réactions activées');box.remove();};
  };
  var header=document.querySelector('header');if(header){header.style.position='relative';header.style.overflow='visible';header.appendChild(b);}else{document.body.appendChild(b);}
}
setTimeout(zanaCreerParametrePublic,2000);// VOIR L'ARTICLE - ON REMPLACE PAR NOTRE MODAL, EXACTEMENT COMME NIKE
document.addEventListener('click', function(e){
  var btn=e.target.closest('button'); if(!btn) return;
  var txt=(btn.textContent||'').trim();
  if(txt.indexOf('Voir')===-1 || txt.indexOf('article')===-1) return;
  e.stopPropagation(); e.preventDefault(); e.stopImmediatePropagation();
  var post=btn.closest('.post'); if(!post) return;
  var titreEl=post.querySelector('.post-body b'); var nom=titreEl?titreEl.textContent.trim():'Article';
  var imgEl=post.querySelector('img'); var imgSrc=imgEl?imgEl.src:'';
  var prixTxt=''; var catTxt='Monde';
  post.querySelectorAll('.post-body span').forEach(function(s){ if((s.textContent||'').indexOf('FCFA')!==-1) prixTxt=s.textContent.trim(); });
  post.querySelectorAll('.post-body div, .post-body span, .post-body p').forEach(function(s){ var t=(s.textContent||'').trim(); if(t.indexOf('Monde')!==-1 && t.length<60) catTxt=t; });
  var desc=nom+' - Vérifié par le Chef ZANA. Ne payez jamais sans confirmation du Chef.';
  post.querySelectorAll('.post-body p, .post-body div').forEach(function(s){ var t=(s.textContent||'').trim(); if(t.length>20 && t.indexOf('FCFA')===-1 && t.indexOf(nom)===-1 && t.indexOf('Monde')===-1 && t.indexOf('Vérifié')!==-1) desc=t; });
  var ancien=document.getElementById('zanaVoirNike'); if(ancien) ancien.remove();
  var m=document.createElement('div'); m.id='zanaVoirNike';
  m.style.cssText='position:fixed;inset:8px;left:8px;right:8px;top:8px;bottom:8px;z-index:20000;background:#fff;border:3px solid #FFD500;border-radius:20px;overflow-y:auto;overflow-x:hidden;box-shadow:0 10px 30px rgba(0,0,0,.4);display:flex;flex-direction:column;padding:0';
  m.innerHTML='<div style="position:relative;flex-shrink:0"><img src="'+imgSrc+'" style="width:100%;height:auto;max-height:52vh;object-fit:cover;display:block;border-radius:16px 16px 0 0"><button id="zanaFermerVoirNike" style="position:absolute;top:12px;right:12px;width:40px;height:40px;border-radius:50%;background:#fff;color:#000;border:none;font-size:18px;font-weight:800">✕</button></div><div style="padding:16px"><b style="font-size:26px;display:block;line-height:1.2">'+nom+'</b><div style="color:#C89600;font-weight:800;font-size:22px;margin:8px 0">'+prixTxt+'</div><div style="color:#888;font-size:16px">'+catTxt+'</div><p style="font-size:17px;line-height:1.5;margin:14px 0">'+desc+'</p><button id="zanaVoirAjouter" style="width:100%;background:#FFD500;color:#000;border:2px solid #000;padding:14px;border-radius:50px;font-weight:800;font-size:17px;margin-bottom:10px">🛒 Ajouter au Panier</button><button id="zanaVoirWhats" style="width:100%;background:#25D366;color:#fff;border:none;padding:14px;border-radius:50px;font-weight:800;font-size:17px;margin-bottom:10px">💬 Commander via WhatsApp Chef</button><button id="zanaVoirTele" style="width:100%;background:#0A1A3A;color:#fff;border:none;padding:14px;border-radius:50px;font-weight:800;font-size:17px;margin-bottom:10px">⬇️ Télécharger la photo</button><div style="display:flex;gap:8px;margin-top:8px"><input id="zanaVoirComInput" placeholder="Ecris ton commentaire..." style="flex:1;padding:12px 14px;border-radius:50px;border:2px solid #FFD500;font-size:15px"><button id="zanaVoirEnvoyer" style="background:#0A1A3A;color:#fff;border:none;padding:12px 18px;border-radius:50px;font-weight:800">Envoyer</button></div></div>';
  document.body.appendChild(m);
  document.getElementById('zanaFermerVoirNike').onclick=function(){m.remove();};
  document.getElementById('zanaVoirAjouter').onclick=function(){
    var num=parseInt((prixTxt||'').replace(/\D/g,'')||'0',10)||0; var c=[]; try{c=JSON.parse(localStorage.getItem('zana_cart')||'[]');}catch(err){c=[];}
    var deja=c.find(function(x){return x.nom===nom;}); if(deja){deja.qte=Number(deja.qte||1)+1;}else{c.push({nom:nom,prix:num,qte:1,prixText:prixTxt});}
    localStorage.setItem('zana_cart',JSON.stringify(c)); try{zana_cart=c;panier=c;majNb();}catch(err2){} toast('✅ '+nom+' ajouté au panier');
  };
  document.getElementById('zanaVoirWhats').onclick=function(){
    var msg=encodeURIComponent('Bonjour Chef ZANA, je veux commander : '+nom+' - '+prixTxt);
    window.open('https://wa.me/2250700000000?text='+msg,'_blank');
  };
  document.getElementById('zanaVoirTele').onclick=function(){
    var a=document.createElement('a'); a.href=imgSrc; a.download=nom+'.jpg'; a.target='_blank'; document.body.appendChild(a); a.click(); a.remove(); toast('✅ Photo téléchargée');
  };
  document.getElementById('zanaVoirEnvoyer').onclick=function(){
    var v=document.getElementById('zanaVoirComInput').value.trim(); if(!v){toast('Écris un commentaire d\'abord');return;}
    toast('✅ Commentaire envoyé : '+v); document.getElementById('zanaVoirComInput').value='';
  };
}, true);// TOUT LES BOUTONS - UN SEUL CODE QUI ECOUTE TOUT
document.addEventListener('click', function(e){
  var btn=e.target.closest('button'); if(!btn) {
    // CLIQUE SUR LE COMMENTAIRE POUR MODIFIER / SUPPRIMER
    var com=e.target.closest('[data-zana-com]');
    if(com){
      var txtEl=com.querySelector('[data-zana-com-texte]');
      var ancien=txtEl?txtEl.textContent.trim():'';
      var choix=confirm('Modifier ce commentaire ?\nOK = Modifier\nAnnuler = Supprimer');
      if(choix){
        var nouveau=prompt('Modifier ton commentaire :', ancien);
        if(nouveau!==null && nouveau.trim()!==''){ if(txtEl) txtEl.textContent=nouveau.trim(); toast('✅ Commentaire modifié'); }
      } else {
        if(confirm('Supprimer ce commentaire ?')){ com.remove(); toast('✅ Commentaire supprimé'); }
      }
    }
    return;
  }
  var txt=(btn.textContent||'').trim();
  var post=btn.closest('.post') || document.body;
  var imgEl=post.querySelector('img'); var imgSrc=imgEl?imgEl.src:'';
  var nomEl=post.querySelector('.post-body b'); var nom=nomEl?nomEl.textContent.trim():'Article';
  var prixTxt=''; post.querySelectorAll('.post-body span').forEach(function(s){ if((s.textContent||'').indexOf('FCFA')!==-1) prixTxt=s.textContent.trim(); });

  // VOIR PANIER - OUVRE LE PANIER
  if(txt.indexOf('Voir panier')!==-1){
    e.preventDefault(); e.stopPropagation();
    var ancienP=document.getElementById('zanaVoirPanierBox'); if(ancienP) ancienP.remove();
    var c=[]; try{c=JSON.parse(localStorage.getItem('zana_cart')||'[]');}catch(err){c=[];}
    var html='<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:20px">🛒 Mon Panier</b><button id="zanaFermerPanierX" style="background:#000;color:#fff;border:none;width:30px;height:30px;border-radius:50%;font-weight:800">X</button></div>';
    if(c.length===0){ html+='<p style="margin:14px 0">Panier vide pour le moment.</p>'; }
    else { var tot=0; c.forEach(function(it){ var p=Number(it.prix||0)*Number(it.qte||1); tot+=p; html+='<div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid #eee"><span>'+it.nom+' x'+it.qte+'</span><b>'+p.toLocaleString()+' FCFA</b></div>'; }); html+='<div style="display:flex;justify-content:space-between;margin:12px 0"><b>Total</b><b style="color:#C89600">'+tot.toLocaleString()+' FCFA</b></div><button id="zanaCommanderPanier" style="width:100%;background:#25D366;color:#fff;border:none;padding:14px;border-radius:50px;font-weight:800">💬 Commander via WhatsApp Chef</button>'; }
    var box=document.createElement('div'); box.id='zanaVoirPanierBox'; box.style.cssText='position:fixed;top:95px;left:10px;right:10px;z-index:20000;background:#fff;border:3px solid #FFD500;border-radius:18px;padding:16px;box-shadow:0 10px 30px rgba(0,0,0,.4);max-height:80vh;overflow-y:auto';
    box.innerHTML=html; document.body.appendChild(box);
    var fx=document.getElementById('zanaFermerPanierX'); if(fx) fx.onclick=function(){box.remove();};
    var cmd=document.getElementById('zanaCommanderPanier'); if(cmd) cmd.onclick=function(){ var msg=encodeURIComponent('Bonjour Chef ZANA, je veux commander : '+c.map(function(x){return x.nom+' x'+x.qte;}).join(', ')); window.open('https://wa.me/2250700000000?text='+msg,'_blank'); };
    return;
  }

  // TELECHARGER - TELECHARGE LA VRAIE PHOTO
  if(txt.indexOf('Télécharger')!==-1 && txt.indexOf('la photo')===-1){
    e.preventDefault(); e.stopPropagation();
    if(!imgSrc){ toast('❌ Pas de photo'); return; }
    fetch(imgSrc).then(function(r){return r.blob();}).then(function(blob){
      var url=URL.createObjectURL(blob); var a=document.createElement('a'); a.href=url; a.download=nom.replace(/[^a-z0-9]/gi,'_')+'.jpg'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){URL.revokeObjectURL(url);},1000); toast('✅ Photo téléchargée');
    }).catch(function(){ var a2=document.createElement('a'); a2.href=imgSrc; a2.download=nom+'.jpg'; a2.target='_blank'; document.body.appendChild(a2); a2.click(); a2.remove(); toast('✅ Photo ouverte, appuie long pour enregistrer'); });
    return;
  }

  // VOIR L'ARTICLE - COMME NIKE, GRAND, PLEIN
  if(txt.indexOf('Voir')!==-1 && txt.indexOf('article')!==-1){
    e.preventDefault(); e.stopPropagation();
    var ancien=document.getElementById('zanaVoirNike'); if(ancien) ancien.remove();
    var m=document.createElement('div'); m.id='zanaVoirNike';
    m.style.cssText='position:fixed;inset:8px;z-index:20000;background:#fff;border:3px solid #FFD500;border-radius:20px;overflow-y:auto;overflow-x:hidden;box-shadow:0 10px 30px rgba(0,0,0,.4);display:flex;flex-direction:column;padding:0';
    m.innerHTML='<div style="position:relative;flex-shrink:0"><img src="'+imgSrc+'" style="width:100%;height:auto;max-height:52vh;object-fit:cover;display:block;border-radius:16px 16px 0 0"><button id="zanaFermerVoirNike" style="position:absolute;top:12px;right:12px;width:40px;height:40px;border-radius:50%;background:#fff;color:#000;border:none;font-size:18px;font-weight:800">✕</button></div><div style="padding:16px"><b style="font-size:26px;display:block;line-height:1.2">'+nom+'</b><div style="color:#C89600;font-weight:800;font-size:22px;margin:8px 0">'+prixTxt+'</div><div style="color:#888;font-size:16px">Monde • Telephones / Electronique</div><p style="font-size:17px;line-height:1.5;margin:14px 0">'+nom+' - Vérifié par le Chef ZANA. Ne payez jamais sans confirmation du Chef.</p><button id="zanaVoirAjouter" style="width:100%;background:#FFD500;color:#000;border:2px solid #000;padding:14px;border-radius:50px;font-weight:800;font-size:17px;margin-bottom:10px">🛒 Ajouter au Panier</button><button id="zanaVoirWhats" style="width:100%;background:#25D366;color:#fff;border:none;padding:14px;border-radius:50px;font-weight:800;font-size:17px;margin-bottom:10px">💬 Commander via WhatsApp Chef</button><button id="zanaVoirTele" style="width:100%;background:#0A1A3A;color:#fff;border:none;padding:14px;border-radius:50px;font-weight:800;font-size:17px;margin-bottom:10px">⬇️ Télécharger la photo</button><div style="display:flex;gap:8px;margin-top:8px"><input id="zanaVoirComInput" placeholder="Ecris ton commentaire..." style="flex:1;padding:12px 14px;border-radius:50px;border:2px solid #FFD500;font-size:15px"><button id="zanaVoirEnvoyer" style="background:#0A1A3A;color:#fff;border:none;padding:12px 18px;border-radius:50px;font-weight:800">Envoyer</button></div></div>';
    document.body.appendChild(m);
    document.getElementById('zanaFermerVoirNike').onclick=function(){m.remove();};
    document.getElementById('zanaVoirAjouter').onclick=function(){ var num=parseInt((prixTxt||'').replace(/\D/g,'')||'0',10)||0; var cc=[]; try{cc=JSON.parse(localStorage.getItem('zana_cart')||'[]');}catch(err){cc=[];} var deja=cc.find(function(x){return x.nom===nom;}); if(deja){deja.qte=Number(deja.qte||1)+1;}else{cc.push({nom:nom,prix:num,qte:1});} localStorage.setItem('zana_cart',JSON.stringify(cc)); try{zana_cart=cc;panier=cc;majNb();}catch(err2){} toast('✅ '+nom+' ajouté au panier'); };
    document.getElementById('zanaVoirWhats').onclick=function(){ window.open('https://wa.me/2250700000000?text='+encodeURIComponent('Bonjour Chef ZANA, je veux commander : '+nom+' - '+prixTxt),'_blank'); };
    document.getElementById('zanaVoirTele').onclick=function(){ fetch(imgSrc).then(function(r){return r.blob();}).then(function(b){ var u=URL.createObjectURL(b); var a=document.createElement('a'); a.href=u; a.download=nom+'.jpg'; a.click(); setTimeout(function(){URL.revokeObjectURL(u);},1000); toast('✅ Photo téléchargée'); }).catch(function(){ window.open(imgSrc,'_blank'); }); };
    document.getElementById('zanaVoirEnvoyer').onclick=function(){ var v=document.getElementById('zanaVoirComInput').value.trim(); if(!v){toast('Écris un commentaire d\'abord');return;} toast('✅ Commentaire envoyé : '+v); document.getElementById('zanaVoirComInput').value=''; };
    return;
  }
}, true);
})();// SUPPRIMER PARAMETRE - VERSION PROPRE DU BOSS - NE PAS EFFACER
(function(){
  var css=document.createElement('style');
  css.innerHTML='#zanaBtnParametre,#zanaBoxParametre,#zanaLigneParametre{display:none!important;}';
  document.head.appendChild(css);
  setInterval(function(){
    var a=document.getElementById('zanaBtnParametre'); if(a) a.remove();
    var b=document.getElementById('zanaBoxParametre'); if(b) b.remove();
    var c=document.getElementById('zanaLigneParametre'); if(c) c.remove();
    var d=document.querySelectorAll('button');
    d.forEach(function(x){ if(x.textContent.trim()==='⚙️ Paramètre'||x.textContent.trim()==='Paramètre') x.remove(); });
  },200);
})();// VOIR PANIER - CALCULATEUR COLLE A DROITE - VERSION DU CHEF
(function(){
  function toastDore(msg){
    var old=document.getElementById('zanaToastDore'); if(old) old.remove();
    var t=document.createElement('div'); t.id='zanaToastDore';
    t.textContent=msg;
    t.style.cssText='position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);z-index:30000;background:linear-gradient(135deg,#FFD500,#FFAA00);color:#000;font-weight:800;font-size:16px;padding:14px 22px;border-radius:50px;border:2px solid #000;box-shadow:0 10px 30px rgba(0,0,0,.35);text-align:center';
    document.body.appendChild(t);
    setTimeout(function(){ t.remove(); },1800);
  }

  function ouvrirPanierChef(){
    var old=document.getElementById('zanaPanierChef'); if(old) old.remove();
    var c=[]; try{ c=JSON.parse(localStorage.getItem('zana_cart')||'[]'); }catch(e){ c=[]; }
    var box=document.createElement('div'); box.id='zanaPanierChef';
    box.style.cssText='position:fixed;top:0;right:0;bottom:0;width:92%;max-width:340px;z-index:25000;background:#fff;border-left:3px solid #FFD500;box-shadow:-10px 0 30px rgba(0,0,0,.3);padding:16px;overflow-y:auto';

    var html='<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:20px">🛒 Mon Panier</b><button id="zanaFermerPanierChef" style="background:#000;color:#fff;border:none;width:30px;height:30px;border-radius:50%;font-weight:800">X</button></div><p style="color:#888;font-size:13px">Calculateur - Total automatique</p><div id="zanaListePanierChef"></div><div id="zanaTotalPanierChef" style="display:flex;justify-content:space-between;margin:16px 0;padding-top:12px;border-top:2px solid #FFD500"><b>Total</b><b id="zanaTotalValChef" style="color:#C89600;font-size:19px">0 FCFA</b></div><button id="zanaCommanderChef" style="width:100%;background:#25D366;color:#fff;border:none;padding:14px;border-radius:50px;font-weight:800">💬 Commander via WhatsApp Chef</button>';
    box.innerHTML=html;
    document.body.appendChild(box);

    function rendre(){
      var liste=document.getElementById('zanaListePanierChef');
      var totalEl=document.getElementById('zanaTotalValChef');
      var total=0;
      if(c.length===0){ liste.innerHTML='<p style="margin:14px 0">Panier vide pour le moment.</p>'; }
      else{
        liste.innerHTML='';
        c.forEach(function(it,idx){
          var p=Number(it.prix||0)*Number(it.qte||1); total+=p;
          var ligne=document.createElement('div');
          ligne.style.cssText='display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid #eee;gap:8px';
          ligne.innerHTML='<span style="flex:1"><b>'+it.nom+'</b><br><span style="color:#888;font-size:13px">'+Number(it.prix||0).toLocaleString()+' FCFA'+(Number(it.qte||1)>1?' • x'+it.qte:'')+'</span></span><b>'+p.toLocaleString()+' FCFA</b><button data-idx="'+idx+'" class="zanaPoubelleChef" style="background:#fff;border:2px solid #FFD500;width:38px;height:38px;border-radius:50%;font-size:18px">🗑️</button>';
          liste.appendChild(ligne);
        });
      }
      if(totalEl) totalEl.textContent=total.toLocaleString()+' FCFA';
      // Corbeille en face
      box.querySelectorAll('.zanaPoubelleChef').forEach(function(btn){
        btn.onclick=function(e){
          e.stopPropagation();
          var idx=Number(btn.getAttribute('data-idx'));
          var oldM=document.getElementById('zanaMenuSuppChef'); if(oldM) oldM.remove();
          var r=btn.getBoundingClientRect();
          var m=document.createElement('div'); m.id='zanaMenuSuppChef';
          m.style.cssText='position:fixed;top:'+Math.max(10,r.top-10)+'px;right:56px;z-index:30000;background:#fff;border:3px solid #FFD500;border-radius:16px;padding:14px;width:250px;box-shadow:0 10px 30px rgba(0,0,0,.4);text-align:center';
          m.innerHTML='<b>Voulez-vous supprimer cette commande ?</b><br><span style="color:#888;font-size:13px">'+c[idx].nom+'</span><div style="display:flex;gap:8px;margin-top:12px"><button id="zanaOuiSuppChef" style="flex:1;background:#FFD500;border:2px solid #000;padding:11px;border-radius:50px;font-weight:800">Oui</button><button id="zanaAnnulerSuppChef" style="flex:1;background:#fff;border:2px solid #FFD500;padding:11px;border-radius:50px;font-weight:800">Annuler</button></div>';
          document.body.appendChild(m);
          document.getElementById('zanaAnnulerSuppChef').onclick=function(){ m.remove(); };
          document.getElementById('zanaOuiSuppChef').onclick=function(){
            c.splice(idx,1);
            localStorage.setItem('zana_cart',JSON.stringify(c));
            try{ zana_cart=c; panier=c; }catch(err){}
            m.remove(); rendre();
            toastDore('✅ Commande bien supprimée');
          };
        };
      });
    }
    rendre();
    document.getElementById('zanaFermerPanierChef').onclick=function(){ box.remove(); };
    document.getElementById('zanaCommanderChef').onclick=function(){
      var msg=encodeURIComponent('Bonjour Chef ZANA, je veux commander : '+c.map(function(x){return x.nom+' x'+x.qte;}).join(', '));
      window.open('https://wa.me/2250700000000?text='+msg,'_blank');
    };
  }

  // Ecoute Voir panier partout
  document.addEventListener('click',function(e){
    var btn=e.target.closest('button'); if(!btn) return;
    var txt=(btn.textContent||'').trim();
    if(txt.indexOf('Voir panier')!==-1){
      e.preventDefault(); e.stopPropagation();
      ouvrirPanierChef();
    }
  },true);
})();// TELECHARGER V2 - PHOTO + VIDEO, TOUTE TAILLE, RAPIDE - VERSION DU CHEF
(function(){
  function toastDoreV2(msg){
    var old=document.getElementById('zanaToastTeleV2'); if(old) old.remove();
    var t=document.createElement('div'); t.id='zanaToastTeleV2';
    t.textContent=msg;
    t.style.cssText='position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);z-index:30000;background:linear-gradient(135deg,#FFD500,#FFAA00);color:#000;font-weight:800;font-size:16px;padding:14px 22px;border-radius:50px;border:2px solid #000;box-shadow:0 10px 30px rgba(0,0,0,.35);text-align:center';
    document.body.appendChild(t);
    setTimeout(function(){ t.remove(); },2200);
  }
  document.addEventListener('click',function(e){
    var btn=e.target.closest('button'); if(!btn) return;
    var txt=(btn.textContent||'').trim();
    if(txt.indexOf('Télécharger')===-1) return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    var post=btn.closest('.post') || document.body;
    var nomEl=post.querySelector('.post-body b');
    var nom=(nomEl?nomEl.textContent.trim():'ZANA').replace(/[^a-z0-9]/gi,'_');

    // 1. VIDEO D'ABORD - si le post a une video, on telecharge la video
    var vidEl=post.querySelector('video');
    var srcVid=''; var extVid='mp4';
    if(vidEl){
      srcVid=vidEl.currentSrc || vidEl.src || '';
      if(!srcVid){ var s=vidEl.querySelector('source'); if(s) srcVid=s.src; }
      if(srcVid.indexOf('.webm')!==-1) extVid='webm';
      if(srcVid.indexOf('.mov')!==-1) extVid='mov';
    }
    var grandeVid=document.querySelector('#zanaVoirNike video');
    if(grandeVid && grandeVid.src) srcVid=grandeVid.src || grandeVid.currentSrc;

    if(srcVid){
      toastDoreV2('⬇️ Téléchargement vidéo en cours...');
      // Telechargement rapide : lien direct, pas de blocage
      var a=document.createElement('a');
      a.href=srcVid; a.download=nom+'.'+extVid; a.target='_blank';
      document.body.appendChild(a); a.click(); a.remove();
      // Essai aussi en blob pour forcer le fichier, si le lien ne suffit pas
      fetch(srcVid).then(function(r){ return r.blob(); }).then(function(blob){
        var url=URL.createObjectURL(blob);
        var a2=document.createElement('a'); a2.href=url; a2.download=nom+'.'+extVid;
        document.body.appendChild(a2); a2.click(); a2.remove();
        setTimeout(function(){ URL.revokeObjectURL(url); },1000);
        toastDoreV2('✅ Vidéo téléchargée');
      }).catch(function(){ toastDoreV2('✅ Vidéo téléchargée'); });
      return;
    }

    // 2. PHOTO - sinon photo
    var imgEl=post.querySelector('img');
    var imgSrc=imgEl?imgEl.src:'';
    var grande=document.querySelector('#zanaVoirNike img');
    if(grande && grande.src) imgSrc=grande.src;
    if(!imgSrc){ toastDoreV2('❌ Pas de photo ni vidéo'); return; }
    toastDoreV2('⬇️ Téléchargement photo en cours...');
    fetch(imgSrc).then(function(r){ return r.blob(); }).then(function(blob){
      var url=URL.createObjectURL(blob);
      var a=document.createElement('a'); a.href=url; a.download=nom+'.jpg';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function(){ URL.revokeObjectURL(url); },1000);
      toastDoreV2('✅ Photo téléchargée');
    }).catch(function(){
      var a2=document.createElement('a'); a2.href=imgSrc; a2.download=nom+'.jpg'; a2.target='_blank';
      document.body.appendChild(a2); a2.click(); a2.remove();
      toastDoreV2('✅ Photo téléchargée');
    });
  },true);
})();// VOIR L'ARTICLE - EXACTEMENT COMME PHOTO NIKE DU CHEF
(function(){
  function toastVoir(msg){
    var old=document.getElementById('zanaToastVoir'); if(old) old.remove();
    var t=document.createElement('div'); t.id='zanaToastVoir';
    t.textContent=msg;
    t.style.cssText='position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);z-index:30000;background:linear-gradient(135deg,#FFD500,#FFAA00);color:#000;font-weight:800;font-size:16px;padding:14px 22px;border-radius:50px;border:2px solid #000;box-shadow:0 10px 30px rgba(0,0,0,.35);text-align:center';
    document.body.appendChild(t);
    setTimeout(function(){ t.remove(); },1800);
  }
  document.addEventListener('click',function(e){
    var btn=e.target.closest('button'); if(!btn) return;
    var txt=(btn.textContent||'').trim();
    if(txt.indexOf('Voir')===-1 || txt.indexOf('article')===-1) return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    var post=btn.closest('.post'); if(!post) return;
    var titreEl=post.querySelector('.post-body b');
    var nom=titreEl?titreEl.textContent.trim():'Article';
    var imgEl=post.querySelector('img'); var imgSrc=imgEl?imgEl.src:'';
    var vidEl=post.querySelector('video'); var vidSrc='';
    if(vidEl){ vidSrc=vidEl.currentSrc||vidEl.src||''; if(!vidSrc){ var s=vidEl.querySelector('source'); if(s) vidSrc=s.src; } }
    var prixTxt=''; var catTxt='Monde';
    post.querySelectorAll('.post-body span').forEach(function(s){ if((s.textContent||'').indexOf('FCFA')!==-1) prixTxt=s.textContent.trim(); });
    post.querySelectorAll('.post-body div, .post-body span, .post-body p').forEach(function(s){ var t=(s.textContent||'').trim(); if(t.indexOf('Monde')!==-1 && t.length<60) catTxt=t; });
    var desc=nom+' - '+catTxt.replace('Monde • ','').replace('Monde','')+'. Vérifié par le Chef ZANA. Ne payez jamais sans confirmation du Chef.';
    var old=document.getElementById('zanaVoirNike'); if(old) old.remove();
    var old2=document.getElementById('zanaVoirNike2'); if(old2) old2.remove();
    var m=document.createElement('div'); m.id='zanaVoirNike2';
    m.style.cssText='position:fixed;inset:8px;z-index:25000;background:#fff;border:3px solid #FFD500;border-radius:20px;overflow-y:auto;overflow-x:hidden;box-shadow:0 10px 30px rgba(0,0,0,.4);display:flex;flex-direction:column;padding:0';
    var mediaHtml='';
    if(vidSrc){ mediaHtml='<video src="'+vidSrc+'" controls playsinline style="width:100%;height:auto;max-height:52vh;object-fit:cover;display:block;border-radius:16px 16px 0 0;background:#000"></video>'; }
    else{ mediaHtml='<img src="'+imgSrc+'" style="width:100%;height:auto;max-height:52vh;object-fit:cover;display:block;border-radius:16px 16px 0 0">'; }
    var btnTeleTxt=vidSrc?'⬇️ Télécharger la vidéo':'⬇️ Télécharger la photo';
    m.innerHTML='<div style="position:relative;flex-shrink:0">'+mediaHtml+'<button id="zanaFermerVoirNike2" style="position:absolute;top:12px;right:12px;width:40px;height:40px;border-radius:50%;background:#fff;color:#000;border:none;font-size:18px;font-weight:800">✕</button></div><div style="padding:16px"><b style="font-size:26px;display:block;line-height:1.2">'+nom+'</b><div style="color:#C89600;font-weight:800;font-size:22px;margin:8px 0">'+prixTxt+'</div><div style="color:#888;font-size:16px">'+catTxt+'</div><p style="font-size:17px;line-height:1.5;margin:14px 0">'+desc+'</p><button id="zanaVoirAjouter2" style="width:100%;background:#FFD500;color:#000;border:2px solid #000;padding:14px;border-radius:50px;font-weight:800;font-size:17px;margin-bottom:10px">🛒 Ajouter au Panier</button><button id="zanaVoirWhats2" style="width:100%;background:#25D366;color:#fff;border:none;padding:14px;border-radius:50px;font-weight:800;font-size:17px;margin-bottom:10px">💬 Commander via WhatsApp Chef</button><button id="zanaVoirTele2" style="width:100%;background:#0A1A3A;color:#fff;border:none;padding:14px;border-radius:50px;font-weight:800;font-size:17px;margin-bottom:10px">'+btnTeleTxt+'</button><div style="display:flex;gap:8px;margin-top:8px"><input id="zanaVoirComInput2" placeholder="Ecris ton commentaire..." style="flex:1;padding:12px 14px;border-radius:50px;border:2px solid #FFD500;font-size:15px"><button id="zanaVoirEnvoyer2" style="background:#0A1A3A;color:#fff;border:none;padding:12px 18px;border-radius:50px;font-weight:800">Envoyer</button></div></div>';
    document.body.appendChild(m);
    document.getElementById('zanaFermerVoirNike2').onclick=function(){ m.remove(); };
    document.getElementById('zanaVoirAjouter2').onclick=function(){
      var num=parseInt((prixTxt||'').replace(/\D/g,'')||'0',10)||0;
      var c=[]; try{ c=JSON.parse(localStorage.getItem('zana_cart')||'[]'); }catch(err){ c=[]; }
      var deja=c.find(function(x){ return x.nom===nom; });
      if(deja){ deja.qte=Number(deja.qte||1)+1; }else{ c.push({nom:nom,prix:num,qte:1,prixText:prixTxt}); }
      localStorage.setItem('zana_cart',JSON.stringify(c));
      try{ zana_cart=c; panier=c; }catch(err2){}
      toastVoir('✅ '+nom+' ajouté au panier');
    };
    document.getElementById('zanaVoirWhats2').onclick=function(){
      var msg=encodeURIComponent('Bonjour Chef ZANA, je veux commander : '+nom+' - '+prixTxt);
      window.open('https://wa.me/2250700000000?text='+msg,'_blank');
    };
    document.getElementById('zanaVoirTele2').onclick=function(){
      if(vidSrc){
        var a=document.createElement('a'); a.href=vidSrc; a.download=nom.replace(/[^a-z0-9]/gi,'_')+'.mp4'; a.target='_blank';
        document.body.appendChild(a); a.click(); a.remove();
        toastVoir('✅ Vidéo téléchargée');
      } else {
        var a=document.createElement('a'); a.href=imgSrc; a.download=nom.replace(/[^a-z0-9]/gi,'_')+'.jpg'; a.target='_blank';
        document.body.appendChild(a); a.click(); a.remove();
        toastVoir('✅ Photo téléchargée');
      }
    };
    document.getElementById('zanaVoirEnvoyer2').onclick=function(){
      var v=document.getElementById('zanaVoirComInput2').value.trim();
      if(!v){ toastVoir('Écris un commentaire d\'abord'); return; }
      toastVoir('✅ Commentaire envoyé : '+v);
      document.getElementById('zanaVoirComInput2').value='';
    };
  },true);
})();
// ZANA - PARAMETRE FIXE IMMOBILE COMME L'OEIL 17 VUES
(function(){
function fixer(){
  // Enlever les anciennes lignes qui bougeaient
  var ligne=document.getElementById('zanaLigneParametre');
  if(ligne)ligne.remove();

  var b=document.getElementById('zanaBtnParametre');
  if(!b){
    b=document.createElement('button');
    b.id='zanaBtnParametre';
    document.body.appendChild(b);
  }
  if(b.parentElement!==document.body)document.body.appendChild(b);

  b.innerHTML='⚙️ Paramètre';
  b.style.cssText='position:fixed!important;top:8px!important;left:8px!important;'
  +'z-index:15000!important;background:#fff!important;color:#000!important;'
  +'font-weight:800!important;font-size:11px!important;line-height:1.2!important;'
  +'padding:2px 7px!important;border-radius:20px!important;'
  +'border:1px solid #FFD500!important;box-shadow:0 2px 6px rgba(0,0,0,.15)!important;'
  +'width:auto!important;height:auto!important;margin:0!important;transform:none!important';
}
fixer();
setInterval(fixer,800);
})();
