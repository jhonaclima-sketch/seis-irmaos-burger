
var WA = '5542999999999';
var BRL = function(v){ return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'}); };
var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* marquee */
(function(){
  var words = ['Esmagado','Empilhado','Selado','245°C','Queijo derretendo','Picles da casa','Molho secreto'];
  var html = words.concat(words).map(function(w){return '<span>'+w+'</span>';}).join('');
  document.getElementById('marquee').innerHTML = html + html;
})();

/* header */
var header = document.getElementById('header');
addEventListener('scroll', function(){ header.classList.toggle('scrolled', scrollY > 40); }, {passive:true});

/* brasas na abertura */
(function(){
  if (reduced) return;
  var cv = document.getElementById('embers'), ctx = cv.getContext('2d'), W, H, parts = [];
  function size(){ W = cv.width = cv.offsetWidth; H = cv.height = cv.offsetHeight; }
  size(); addEventListener('resize', size);
  for (var i=0;i<70;i++) parts.push({x:Math.random(),y:Math.random(),r:.8+Math.random()*2.4,s:.0006+Math.random()*.0018,drift:(Math.random()-.5)*.0006,hue:14+Math.random()*32,a:.25+Math.random()*.65});
  (function tick(){
    ctx.clearRect(0,0,W,H);
    parts.forEach(function(p){
      p.y -= p.s; p.x += p.drift + Math.sin((p.y*14)+p.r)*.0004;
      if (p.y < -0.02){ p.y = 1.02; p.x = Math.random(); }
      var flick = .65 + Math.sin(Date.now()/130 + p.r*9)*.35;
      ctx.beginPath(); ctx.arc(p.x*W, p.y*H, p.r, 0, 7);
      ctx.fillStyle = 'hsla('+p.hue+',96%,58%,'+(p.a*flick)+')';
      ctx.shadowColor = 'rgba(255,110,26,.9)'; ctx.shadowBlur = 12; ctx.fill(); ctx.shadowBlur = 0;
    });
    requestAnimationFrame(tick);
  })();
})();

/* inclinação 3D do burger da abertura */
(function(){
  var stage = document.getElementById('heroStage'), img = document.getElementById('heroImg');
  if (reduced || !stage) return;
  function tilt(cx, cy){
    var r = stage.getBoundingClientRect();
    var x = (cx - r.left)/r.width - .5, y = (cy - r.top)/r.height - .5;
    img.style.transform = 'rotateY('+(x*16)+'deg) rotateX('+(-y*13)+'deg)';
  }
  stage.addEventListener('pointermove', function(e){ tilt(e.clientX, e.clientY); });
  stage.addEventListener('pointerleave', function(){ img.style.transform = ''; });
})();

/* revelar ao rolar + contadores */
var io = new IntersectionObserver(function(es){
  es.forEach(function(e){
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    e.target.querySelectorAll('[data-count]').forEach(function(el){
      var end = +el.dataset.count, t0 = performance.now();
      (function step(t){
        var p = Math.min(1,(t-t0)/1400);
        el.textContent = Math.round(end * (1-Math.pow(1-p,3)));
        if (p<1) requestAnimationFrame(step);
      })(t0);
    });
    io.unobserve(e.target);
  });
},{threshold:.18});
document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });

/* parallax suave */
var pxEls = [].slice.call(document.querySelectorAll('[data-parallax]'));
function parallax(){
  pxEls.forEach(function(img){
    var r = img.parentElement.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    var p = (r.top + r.height/2 - innerHeight/2) / innerHeight;
    img.style.transform = 'translateY('+(p * -90 * (+img.dataset.parallax) * 4)+'px)';
  });
}
if (!reduced){ addEventListener('scroll', function(){ requestAnimationFrame(parallax); }, {passive:true}); parallax(); }

/* 01 camadas: explode conforme a rolagem */
(function(){
  var pin = document.getElementById('layersPin'), stack = document.getElementById('stack'),
      labels = [].slice.call(document.querySelectorAll('.layer-label')),
      temp = document.getElementById('tempNum');
  function update(){
    var r = pin.getBoundingClientRect();
    var total = pin.offsetHeight - innerHeight;
    var p = Math.min(1, Math.max(0, -r.top / total));
    var eased = p*p*(3-2*p);
    stack.style.setProperty('--spread', eased.toFixed(3));
    temp.textContent = Math.round(25 + eased*220);
    var on = Math.floor(eased * labels.length + .0001);
    labels.forEach(function(l,i){ l.classList.toggle('on', i < on || eased > .96); });
  }
  addEventListener('scroll', function(){ requestAnimationFrame(update); }, {passive:true});
  addEventListener('resize', update); update();
})();

/* cardápio */
var MENU = [
  {id:'duplo',   cat:'burgers', tag:'O queridinho', name:'O Duplo Seis Irmãos', desc:'Dois smash, queijo americano duplo, picles da casa e molho secreto no brioche tostado.', price:36.90, img:'hero.jpg', alt:'Smash burger duplo com queijo derretendo'},
  {id:'defumado',cat:'burgers', tag:'Defumado', name:'O Defumado', desc:'Smash duplo, cheddar, bacon crocante e maionese defumada da casa.', price:38.90, img:'smoke.jpg', alt:'Burger defumado com bacon e queijo'},
  {id:'cebola',  cat:'burgers', tag:'Estilo Oklahoma', name:'Cebola Smash', desc:'Cebola prensada junto com a carne na chapa, queijo derretido e picles.', price:32.90, img:'cebola.jpg', alt:'Smash burger com cebola caramelizada e queijo'},
  {id:'classico',cat:'burgers', tag:'Clássico', name:'O Clássico', desc:'Smash, queijo, alface, tomate e molho da casa. Simples e perfeito.', price:29.90, img:'classico.webp', alt:'Cheeseburger clássico com fritas e refrigerante'},
  {id:'fritas',  cat:'acomp',   tag:'Pra dividir', name:'Fritas Carregadas', desc:'Batata crocante, cheddar cremoso, bacon e cebolinha por cima.', price:24.90, img:'fritas.jpg', alt:'Batatas fritas com cheddar, bacon e cebolinha'},
  {id:'combo',   cat:'combos',  tag:'Combo', name:'Na Caixa — Combo', desc:'Burger com bacon e cheddar, batatas rústicas e molho. Chega fumegando.', price:44.90, img:'caixa.webp', alt:'Combo na caixa com burger, batatas rústicas e molho'}
];
var grid = document.getElementById('menuGrid');
grid.innerHTML = MENU.map(function(m){
  return '<article class="card reveal in" data-cat="'+m.cat+'">'+
    '<div class="ph"><img src="'+m.img+'" alt="'+m.alt+'" loading="lazy"><span class="tag">'+m.tag+'</span></div>'+
    '<div class="body"><h3>'+m.name+'</h3><p>'+m.desc+'</p>'+
    '<div class="row"><span class="price"><small>R$</small> '+m.price.toFixed(2).replace('.',',')+'</span>'+
    '<button class="add" data-add="'+m.id+'">Adicionar +</button></div></div></article>';
}).join('');

document.getElementById('filters').addEventListener('click', function(e){
  var btn = e.target.closest('.chip'); if (!btn) return;
  document.querySelectorAll('.chip').forEach(function(c){ c.classList.remove('active'); });
  btn.classList.add('active');
  var f = btn.dataset.f;
  document.querySelectorAll('.card').forEach(function(card){
    card.classList.toggle('hide', f !== 'todos' && card.dataset.cat !== f);
  });
});

/* carrinho */
var cart = {}; /* id -> {name, price, img, qty} */
var drawer = document.getElementById('drawer'), overlay = document.getElementById('overlay'),
    itemsEl = document.getElementById('cartItems'), toastEl = document.getElementById('toast'), toastTimer;
function toast(msg){
  toastEl.textContent = msg; toastEl.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(function(){ toastEl.classList.remove('show'); }, 2600);
}
function cartCount(){ return Object.values(cart).reduce(function(s,i){ return s+i.qty; },0); }
function cartTotal(){ return Object.values(cart).reduce(function(s,i){ return s+i.qty*i.price; },0); }
function renderCart(){
  document.getElementById('cartCount').textContent = cartCount();
  document.getElementById('cartTotal').textContent = BRL(cartTotal());
  var ids = Object.keys(cart);
  if (!ids.length){
    itemsEl.innerHTML = '<div class="cart-empty">Seu pedido está vazio.<br>Que tal um Duplo Seis Irmãos? 🔥</div>';
    return;
  }
  itemsEl.innerHTML = ids.map(function(id){
    var i = cart[id];
    return '<div class="cart-item"><img src="'+i.img+'" alt="">'+
      '<div class="ci"><strong>'+i.name+'</strong><span>'+BRL(i.price)+' cada</span></div>'+
      '<div class="qty"><button data-dec="'+id+'" aria-label="Diminuir">−</button><b>'+i.qty+'</b>'+
      '<button data-inc="'+id+'" aria-label="Aumentar">+</button></div></div>';
  }).join('');
}
function addToCart(id, name, price, img){
  if (!cart[id]) cart[id] = {name:name, price:price, img:img, qty:0};
  cart[id].qty++; renderCart();
  toast(name + ' entrou no pedido 🔥');
}
grid.addEventListener('click', function(e){
  var btn = e.target.closest('[data-add]'); if (!btn) return;
  var m = MENU.find(function(x){ return x.id === btn.dataset.add; });
  addToCart(m.id, m.name, m.price, m.img);
});
itemsEl.addEventListener('click', function(e){
  var inc = e.target.closest('[data-inc]'), dec = e.target.closest('[data-dec]');
  if (inc) cart[inc.dataset.inc].qty++;
  if (dec){ var id = dec.dataset.dec; cart[id].qty--; if (cart[id].qty <= 0) delete cart[id]; }
  if (inc || dec) renderCart();
});
function openCart(o){ drawer.classList.toggle('open', o); overlay.classList.toggle('open', o); }
document.getElementById('openCart').addEventListener('click', function(){ openCart(true); });
document.getElementById('closeCart').addEventListener('click', function(){ openCart(false); });
overlay.addEventListener('click', function(){ openCart(false); });
addEventListener('keydown', function(e){ if (e.key === 'Escape') openCart(false); });
document.getElementById('checkout').addEventListener('click', function(){
  var ids = Object.keys(cart);
  if (!ids.length){ toast('Adicione um burger primeiro 🍔'); return; }
  var lines = ids.map(function(id){ var i = cart[id]; return '• '+i.qty+'× '+i.name+' — '+BRL(i.qty*i.price); });
  var msg = 'Olá, Seis Irmãos Burger! Quero fazer um pedido:\n\n' + lines.join('\n') + '\n\nTotal: ' + BRL(cartTotal());
  window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(msg), '_blank');
});
renderCart();

/* montador */
var builder = { smash:2, extras:{ bacon:false, cebola:false, ovo:false, picles:true, molho:true } };
var EXTRA_NAMES = { bacon:'bacon crocante', cebola:'cebola caramelizada', ovo:'ovo caipira', picles:'picles da casa', molho:'molho secreto' };
var EXTRA_PRICES = { bacon:7, cebola:4, ovo:5, picles:0, molho:3 };
function builderPrice(){
  var p = 25.90 + (builder.smash-1)*8;
  Object.keys(builder.extras).forEach(function(k){ if (builder.extras[k]) p += EXTRA_PRICES[k]; });
  return p;
}
function renderBuilder(){
  var layers = ['<i class="m-bun-t"></i>'];
  if (builder.extras.ovo) layers.push('<i class="m-egg"></i>');
  if (builder.extras.bacon) layers.push('<i class="m-bacon"></i>');
  if (builder.extras.cebola) layers.push('<i class="m-onion"></i>');
  if (builder.extras.picles) layers.push('<i class="m-pickle"></i>');
  for (var s=0; s<builder.smash; s++){ layers.push('<i class="m-cheese"></i>'); layers.push('<i class="m-patty"></i>'); }
  layers.push('<i class="m-bun-b"></i>');
  document.getElementById('miniStack').innerHTML = layers.join('');
  var chosen = Object.keys(builder.extras).filter(function(k){ return builder.extras[k]; })
                 .map(function(k){ return EXTRA_NAMES[k]; });
  document.getElementById('builderPrice').textContent = BRL(builderPrice());
  document.getElementById('builderDesc').textContent =
    builder.smash + ' smash • queijo americano' + (chosen.length ? ' • ' + chosen.join(' • ') : '');
}
document.getElementById('smashOpts').addEventListener('click', function(e){
  var btn = e.target.closest('.opt'); if (!btn) return;
  document.querySelectorAll('#smashOpts .opt').forEach(function(o){ o.classList.remove('sel'); });
  btn.classList.add('sel'); builder.smash = +btn.dataset.v; renderBuilder();
});
document.getElementById('extraOpts').addEventListener('click', function(e){
  var btn = e.target.closest('.opt'); if (!btn) return;
  btn.classList.toggle('sel');
  builder.extras[btn.dataset.k] = btn.classList.contains('sel');
  renderBuilder();
});
document.getElementById('addCustom').addEventListener('click', function(){
  var chosen = Object.keys(builder.extras).filter(function(k){ return builder.extras[k]; })
                 .map(function(k){ return EXTRA_NAMES[k]; });
  var name = 'Burger montado (' + builder.smash + ' smash' + (chosen.length ? ', ' + chosen.join(', ') : '') + ')';
  addToCart('custom-' + Date.now(), name, builderPrice(), 'hero.jpg');
  openCart(true);
});
renderBuilder();

/* corte: destaque ao passar/tocar */
document.querySelectorAll('.cut-item').forEach(function(item){
  item.addEventListener('click', function(){
    document.querySelectorAll('.cut-item').forEach(function(i){ i.classList.remove('on'); });
    item.classList.add('on');
  });
});

/* reserva */
var mode = 'Reserva de mesa';
document.getElementById('modeToggle').addEventListener('click', function(e){
  var btn = e.target.closest('button'); if (!btn) return;
  document.querySelectorAll('#modeToggle button').forEach(function(b){ b.classList.remove('sel'); });
  btn.classList.add('sel'); mode = btn.dataset.mode;
});
var dateInput = document.getElementById('rDate');
dateInput.min = new Date().toISOString().slice(0,10);
document.getElementById('reserveForm').addEventListener('submit', function(e){
  e.preventDefault();
  var name = document.getElementById('rName').value.trim();
  var people = document.getElementById('rPeople').value;
  var date = dateInput.value ? dateInput.value.split('-').reverse().join('/') : '';
  var time = document.getElementById('rTime').value;
  var note = document.getElementById('rNote').value.trim();
  var msg = 'Olá, Seis Irmãos Burger! Quero fazer uma *' + mode.toLowerCase() + '*.\n\n' +
    'Nome: ' + name + '\nPessoas: ' + people + '\nData: ' + date + ' às ' + time +
    (note ? '\nObservação: ' + note : '');
  window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(msg), '_blank');
  toast('Abrindo o WhatsApp pra confirmar 🔥');
});
