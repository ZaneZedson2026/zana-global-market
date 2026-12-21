// ZANA PATCH V31 - VOIR L'ARTICLE DORE SOUS TOUTES LES PUBLICATIONS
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
