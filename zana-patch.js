// TETE - ZANA PATCH - LE DEBUT - NE PAS EFFACER
(function(){
var ZANA_FB="https://zana-market-default-rtdb.firebaseio.com";
function zanaFbKey(nom){return encodeURIComponent(String(nom).replace(/[^a-zA-Z0-9]/g,'_'));}
async function zanaFbInc(chemin){try{var r=await fetch(ZANA_FB+'/'+chemin+'.json');var v=await r.json();var nv=(Number(v)||0)+1;await fetch(ZANA_FB+'/'+chemin+'.json',{method:'PUT',body:JSON.stringify(nv)});return nv;}catch(e){return 0;}}
async function zanaFbGet(chemin){try{var r=await fetch(ZANA_FB+'/'+chemin+'.json');var v=await r.json();return Number(v)||0;}catch(e){return 0;}}
window.zanaComOuverts=window.zanaComOuverts||{};
var css=document.createElement('style');
css.innerHTML="*{box-sizing:border-box} body{overflow-x:hidden!important} .post{width:100%!important;max-width:100%!important;margin:0 0 20px 0!important;border-radius:20px!important;overflow:hidden!important;background:#fff!important;box-shadow:0 4px 16px rgba(0,0,0,.10)!important;grid-column:1/-1!important} .post img,.post video{width:100%!important;height:auto!important;object-fit:contain!important;background:#f5f5f5!important;display:block!important;max-width:100%!important} .post-body{padding:14px 16px!important} .post-body b{font-size:22px!important} .post-body span{font-size:20px!important} .post-actions button{padding:13px 8px!important;font-size:15px!important;border-radius:14px!important} .products,#products,#productsGrid,.grid,.product-grid,.liste-produits{display:grid!important;grid-template-columns:1fr!important;gap:20px!important;width:100%!important} #zanaFondBloque{position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:9998;display:none} [id*='Panneau'],[class*='Panneau']{display:none!important} #zanaViewer{position:fixed!important;inset:0!important;background:rgba(0,0,0,.9)!important;z-index:30000!important;display:none!important;align-items:center;justify-content:center} #zanaViewer img{max-width:95%!important;max-height:85vh!important;object-fit:contain!important}";
document.head.appendChild(css);
var fond=document.createElement('div'); fond.id='zanaFondBloque'; fond.onclick=function(){zanaFermerTousMenus();}; document.body.appendChild(fond);
window.zanaBloquer=function(){var f=document.getElementById('zanaFondBloque'); if(f) f.style.display='block'; document.body.style.overflow='hidden';};
window.zanaDebloquer=function(){var f=document.getElementById('zanaFondBloque'); if(f) f.style.display='none'; document.body.style.overflow='';};
window.zanaFermerTousMenus=function(){try{fermerMenuCom();}catch(e){} var m=document.getElementById('menuDoreComActif'); if(m) m.remove(); var p1=document.getElementById('zanaPanierHaut'); if(p1) p1.style.display='none'; zanaDebloquer();};
var viewer=document.createElement('div'); viewer.id='zanaViewer'; var viewerImg=document.createElement('img'); var viewerBtn=document.createElement('button'); viewerBtn.id='zanaViewerBtn'; viewerBtn.textContent='X'; viewerBtn.style.cssText='position:absolute;top:16px;right:16px;width:40px;height:40px;border-radius:50%;background:#fff;color:#000;border:none;font-weight:800;font-size:18px'; viewerBtn.onclick=function(){viewer.style.display='none'; document.body.style.overflow='';}; viewer.appendChild(viewerImg); viewer.appendChild(viewerBtn); document.body.appendChild(viewer);
setInterval(function(){document.querySelectorAll('.post img').forEach(function(im){ if(!im.getAttribute('data-zana-view')){ im.setAttribute('data-zana-view','1'); im.style.cursor='zoom-in'; im.onclick=function(e){ e.stopPropagation(); viewerImg.src=im.src; viewer.style.display='flex'; document.body.style.overflow='hidden'; }; } });},2000);
window.partagerProduit=function(nom,img,prixText){var LIEN='https://zana-global-market.vercel.app/'; var txt='🌍 ZANA GLOBAL MARKET\n🛍️ '+nom+' - '+(prixText||'')+'\n👑 Chef ZANA • Vérifié ✅\n👉 Regarde ça sur ZANA : '+LIEN; zanaFbInc('stats_prod/'+zanaFbKey(nom)+'/partage'); if(navigator.share){navigator.share({title:'ZANA GLOBAL MARKET',text:txt,url:LIEN}).catch(function(){});} else { try{navigator.clipboard.writeText(LIEN); alert('✅ Lien copié !');}catch(e){} }};
window.partager=function(){ if(navigator.share){navigator.share({title:'ZANA GLOBAL MARKET',text:'Le Marché du Monde Entier',url:location.href}).catch(function(){});} else { try{navigator.clipboard.writeText(location.href); alert('✅ Lien copié !');}catch(e){} }};
window.ajouter=function(n,p){ var num=parseInt(String(p).replace(/\D/g,'')||'0',10)||0; var deja=null; try{ deja=zana_cart.find(function(x){return x.nom===n;}); }catch(e){} if(deja){ deja.qte=Number(deja.qte||1)+1; } else { try{ zana_cart.push({nom:n,prix:num,qte:1,prixText:p}); }catch(e){} } try{ localStorage.setItem('zana_cart',JSON.stringify(zana_cart)); }catch(e){} try{ afficherMessageDore(); }catch(e){} };
window.afficherMessageDore=function(){ var ancien=document.getElementById('zanaMsgDore'); if(ancien) ancien.remove(); var m=document.createElement('div'); m.id='zanaMsgDore'; m.textContent='✨ Bien ajouté au panier doré ✨'; m.style.cssText='position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);z-index:30000;background:linear-gradient(135deg,#FFD500,#FFAA00);color:#000;font-weight:800;padding:14px 22px;border-radius:50px;border:2px solid #000;text-align:center'; document.body.appendChild(m); setTimeout(function(){ m.remove(); },1800); };// PARTIE 1 - SUPPRIMER PARAMETRE
(function(){
  var css=document.createElement('style');
  css.innerHTML='#zanaBtnParametre,#zanaBoxParametre,#zanaLigneParametre{display:none!important;}';
  document.head.appendChild(css);
  setInterval(function(){
    var a=document.getElementById('zanaBtnParametre'); if(a) a.remove();
    var b=document.getElementById('zanaBoxParametre'); if(b) b.remove();
    var c=document.getElementById('zanaLigneParametre'); if(c) c.remove();
    document.querySelectorAll('button').forEach(function(x){
      if(x.textContent.trim()==='⚙️ Paramètre'||x.textContent.trim()==='Paramètre') x.remove();
    });
  },200);
})();// PARTIE 2 CORRIGEE - VOIR PANIER CALCULATEUR - LIGNE 30 NEUTRALISEE
window.voirPanierZana=function(){};
(function(){
  function toastDore(msg){
    var old=document.getElementById('zanaToastChef'); if(old) old.remove();
    var t=document.createElement('div'); t.id='zanaToastChef';
    t.textContent=msg;
    t.style.cssText='position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);z-index:30000;background:linear-gradient(135deg,#FFD500,#FFAA00);color:#000;font-weight:800;font-size:16px;padding:14px 22px;border-radius:50px;border:2px solid #000;box-shadow:0 10px 30px rgba(0,0,0,.35);text-align:center';
    document.body.appendChild(t);
    setTimeout(function(){ t.remove(); },2000);
  }
  function ouvrirPanier(){
    var old=document.getElementById('zanaPanierChef'); if(old) old.remove();
    var c=[]; try{ c=JSON.parse(localStorage.getItem('zana_cart')||'[]'); }catch(e){ c=[]; }
    var box=document.createElement('div'); box.id='zanaPanierChef';
    box.style.cssText='position:fixed;top:0;right:0;bottom:0;width:92%;max-width:340px;z-index:25000;background:#fff;border-left:3px solid #FFD500;box-shadow:-10px 0 30px rgba(0,0,0,.3);padding:16px;overflow-y:auto';
    box.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:20px">🛒 Mon Panier</b><button id="zanaFermerPanierChef" style="background:#000;color:#fff;border:none;width:30px;height:30px;border-radius:50%;font-weight:800">X</button></div><p style="color:#888;font-size:13px">Calculateur - Total automatique</p><div id="zanaListePanierChef"></div><div style="display:flex;justify-content:space-between;margin:16px 0;padding-top:12px;border-top:2px solid #FFD500"><b>Total</b><b id="zanaTotalValChef" style="color:#C89600;font-size:19px">0 FCFA</b></div><button id="zanaCommanderChef" style="width:100%;background:#25D366;color:#fff;border:none;padding:14px;border-radius:50px;font-weight:800">💬 Commander via WhatsApp Chef</button>';
    document.body.appendChild(box);
    function rendre(){
      var liste=document.getElementById('zanaListePanierChef');
      var totalEl=document.getElementById('zanaTotalValChef');
      var total=0;
      if(c.length===0){ liste.innerHTML='<p>Panier vide pour le moment.</p>'; }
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
  document.addEventListener('click',function(e){
    var btn=e.target.closest('button'); if(!btn) return;
    if((btn.textContent||'').trim().indexOf('Voir panier')!==-1){
      e.preventDefault(); e.stopPropagation(); ouvrirPanier();
    }
  },true);
})();// PARTIE 3 - TELECHARGER PHOTO + VIDEO
(function(){
  function toastTele(msg){
    var old=document.getElementById('zanaToastTele'); if(old) old.remove();
    var t=document.createElement('div'); t.id='zanaToastTele';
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
    var vidEl=post.querySelector('video'); var srcVid='';
    if(vidEl){ srcVid=vidEl.currentSrc||vidEl.src||''; if(!srcVid){ var s=vidEl.querySelector('source'); if(s) srcVid=s.src; } }
    var grandeVid=document.querySelector('#zanaVoirNike2 video');
    if(grandeVid && (grandeVid.src||grandeVid.currentSrc)) srcVid=grandeVid.src||grandeVid.currentSrc;
    if(srcVid){
      var extVid='mp4'; if(srcVid.indexOf('.webm')!==-1) extVid='webm'; if(srcVid.indexOf('.mov')!==-1) extVid='mov';
      toastTele('⬇️ Téléchargement vidéo en cours...');
      var a=document.createElement('a'); a.href=srcVid; a.download=nom+'.'+extVid; a.target='_blank';
      document.body.appendChild(a); a.click(); a.remove();
      fetch(srcVid).then(function(r){ return r.blob(); }).then(function(blob){
        var url=URL.createObjectURL(blob);
        var a2=document.createElement('a'); a2.href=url; a2.download=nom+'.'+extVid;
        document.body.appendChild(a2); a2.click(); a2.remove();
        setTimeout(function(){ URL.revokeObjectURL(url); },1000);
        toastTele('✅ Vidéo téléchargée');
      }).catch(function(){ toastTele('✅ Vidéo téléchargée'); });
      return;
    }
    var imgEl=post.querySelector('img'); var imgSrc=imgEl?imgEl.src:'';
    var grande=document.querySelector('#zanaVoirNike2 img');
    if(grande && grande.src) imgSrc=grande.src;
    if(!imgSrc){ toastTele('❌ Pas de photo ni vidéo'); return; }
    toastTele('⬇️ Téléchargement photo en cours...');
    fetch(imgSrc).then(function(r){ return r.blob(); }).then(function(blob){
      var url=URL.createObjectURL(blob);
      var a=document.createElement('a'); a.href=url; a.download=nom+'.jpg';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function(){ URL.revokeObjectURL(url); },1000);
      toastTele('✅ Photo téléchargée');
    }).catch(function(){
      var a2=document.createElement('a'); a2.href=imgSrc; a2.download=nom+'.jpg'; a2.target='_blank';
      document.body.appendChild(a2); a2.click(); a2.remove();
      toastTele('✅ Photo téléchargée');
    });
  },true);
})();// PARTIE 4 - VOIR L'ARTICLE COMME NIKE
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
    var desc=nom+' - Vérifié par le Chef ZANA. Ne payez jamais sans confirmation du Chef.';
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
})();})(); 
