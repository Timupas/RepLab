function goHome(){ location.href="index.html"; }
function openProduct(){ location.href="product.html"; }
function activateTab(el){
  document.querySelectorAll('.nav-links a').forEach(a=>a.classList.remove('active'));
  el.classList.add('active');
}
function changeImage(img){ document.getElementById('mainImage').src = img.src; }
function toggleAgents(){
  const el=document.getElementById('agents');
  el.style.display = el.style.display==='block'?'none':'block';
}
function directBuy(){ window.open("https://acbuy.com","_blank"); }
function buyVia(agent){ alert("Redirect to "+agent); }
