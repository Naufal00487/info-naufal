/* animasi default NYALA (tidak mengikuti prefers-reduced-motion, sama seperti situs referensi). Matikan lewat ?motion=off, nyalakan lagi lewat ?motion=on */
(function(){var d=document.documentElement,q=location.search,off=false;try{if(/[?&]motion=off/.test(q))localStorage.setItem("motion","off");else if(/[?&]motion=on/.test(q))localStorage.removeItem("motion");off=localStorage.getItem("motion")==="off"}catch(e){off=/[?&]motion=off/.test(q)}if(!off)d.classList.add("mo","js")})();
var $=function(s){return document.querySelector(s)},B=document.body,still=!document.documentElement.classList.contains("mo")&&matchMedia("(prefers-reduced-motion:reduce)").matches,mob=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
var IM={p1:"images/project-fundamental.webp",p2:"images/project-forex.webp",p3:"images/project-pump.webp"};
var P=[
 {i:"📈",th:"images/thumb-forex.webp",t:"Engulfing Alert Forex",n:"Engulfing Alert Forex",d:"Bot Telegram berbasis Rust yang memantau 15 pasangan mata uang forex pada timeframe 4H. Mengombinasikan deteksi pola Engulfing, Support & Resistance (SNR), serta analisis kondisi pasar untuk menghasilkan notifikasi peluang entry beserta jenis order dan harga masuk.",s:'Rust · Repository di {gh}.',u:"https://github.com/Naufal00487/EngulfingAlertForex",img:IM.p2},
 {i:"🚀",th:"images/thumb-pump.webp",t:"PumpScanner 4H",n:"PumpScanner 4H",d:"Scanner berbasis Python yang memantau 500+ aset kripto berdasarkan kapitalisasi pasar pada timeframe 4H. Mengidentifikasi potensi breakout melalui pola Bullish Engulfing dengan filter momentum, volume, dan likuiditas, kemudian mengirimkan notifikasi peluang pergerakan harga ke Telegram.",s:'Python · Repository di {gh}.',u:"https://github.com/Naufal00487/PumpScanner",img:IM.p3},
 {i:"🔍",th:"images/thumb-fundamental.webp",t:"Crypto Fundamental Alert",n:"Crypto Fundamental Alert",d:"Bot berbasis Rust yang memantau fundamental protokol kripto melalui tiga indikator utama: pertumbuhan revenue, aktivitas alamat pengguna, dan holders revenue sebagai proksi buyback. Mengirimkan notifikasi Telegram ketika seluruh kriteria yang ditentukan terpenuhi secara bersamaan.",s:'Rust · Repository di {gh}.',u:"https://github.com/Naufal00487/CryptoFundamentalScanner",img:IM.p1}
];
var W=function(t,b){return '<div class="win"><div class="wh">'+t+'<i><s>–</s><s>▢</s><s>×</s></i></div><div class="wm">'+b+'</div></div>'};
var dt=$("#dt"),t1;
function replay(){dt.classList.remove("on");void dt.offsetWidth;clearTimeout(t1);t1=setTimeout(function(){if(still||$("#projects").classList.contains("ani"))dt.classList.add("on")},30)}
var curTab=0;
function show(k,nr){
  var p=P[k];curTab=k;
  var gh='<a href="'+p.u+'" target="_blank" rel="noopener">GitHub</a>',st=tr("pj.s"+k,p.s).replace("{gh}",gh),ds=tr("pj"+k+".d",p.d),al=tr("pj.alt","Contoh alert dan chart {t}").replace("{t}",p.t);
  [].forEach.call($("#tabs").children,function(b,j){b.setAttribute("aria-selected",j===k?"true":"false")});
  dt.innerHTML='<div class="im">'+W("project-image.png",(p.img?'<div class="pic pim"><img src="'+p.img+'" alt="'+al+'"></div>':'<div class="pic"><div>'+p.i+'<small>gambar menyusul</small></div></div>'))+'</div><div class="dd">'+W("name-status.txt",'<p class="nm">'+p.n+'</p><p class="st">'+st+'</p>')+W("description.txt",'<p class="ds">'+ds+'</p>')+'</div>';
  if(!nr)replay();
}
P.forEach(function(p,k){var b=document.createElement("button");b.className="tab";b.setAttribute("role","tab");b.style.transitionDelay=(k*80)+"ms";b.innerHTML='<span class="fd"></span><span class="ic" aria-hidden="true">'+(p.th?'<img src="'+p.th+'" alt="">':p.i)+'</span><span class="tlb">'+p.t+'</span>';b.onclick=function(){show(k)};$("#tabs").appendChild(b)});
show(0);

var V=[{l:"Forex Trader × Crypto Investor",c:"Mengembangkan <em>sistem otomatis</em> untuk analisis pasar."},{l:"Digital Art × Hobi",c:"Menuangkan imajinasi menjadi <em>karya digital</em>."}],hero=$(".hero");
function heroTxt(){var i=+hero.dataset.v||0;$("#lb2").textContent=tr("hero.l"+i,V[i].l);$("#ct").innerHTML=tr("hero.c"+i,V[i].c)}
function pop(){hero.classList.remove("pop");void hero.offsetWidth;setTimeout(function(){hero.classList.add("pop")},40)}
[].forEach.call(document.querySelectorAll(".th button"),function(b){b.onclick=function(){
  var i=+b.dataset.i;if(hero.dataset.v==i){pop();return}
  hero.dataset.v=i;[].forEach.call(document.querySelectorAll(".ph .hi"),function(x,j){x.classList.toggle("on",j===i)});heroTxt();
  [].forEach.call(document.querySelectorAll(".th button"),function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});pop();
}});

var menu=$("#menu"),mb=$("#mb");
function tm(o){menu.classList.toggle("on",o);mb.setAttribute("aria-expanded",o)}
mb.onclick=function(){tm(true)};$("#mx").onclick=function(){tm(false)};
document.addEventListener("keydown",function(e){if(e.key==="Escape")tm(false)});

/* smooth scroll 1000ms easeOutQuart seperti situs referensi */
function pad(){return parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0}
function go(y){var s=scrollY,d=y-s,t0=performance.now();if(still){scrollTo(0,y);return}(function f(n){var k=Math.min(1,(n-t0)/1000);scrollTo(0,s+d*(1-Math.pow(1-k,4)));if(k<1)requestAnimationFrame(f)})(t0)}
document.addEventListener("click",function(e){
  var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;
  var h=a.getAttribute("href"),t=h==="#top"||h==="#"?null:$(h);if(h!=="#top"&&h!=="#"&&!t)return;
  e.preventDefault();tm(false);go(t?t.getBoundingClientRect().top+scrollY-pad()+1:0);
});
var S=[].slice.call(document.querySelectorAll("[data-s]"));
$("#dn").onclick=function(){var n=S.filter(function(s){return s.getBoundingClientRect().top>pad()+40})[0];go(n?n.getBoundingClientRect().top+scrollY-pad()+1:document.documentElement.scrollHeight)};
var trk=$("#trk");
$("#pv").onclick=function(){trk.scrollBy({left:-trk.clientWidth*.8,behavior:"smooth"})};
$("#nx").onclick=function(){trk.scrollBy({left:trk.clientWidth*.8,behavior:"smooth"})};

/* reveal saat section masuk layar (rootMargin -30%) */
function reveal(){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("ani");if(e.target.id==="projects")replay();io.unobserve(e.target)}})},{rootMargin:"-30% 0px"});document.querySelectorAll(".sc").forEach(function(s){io.observe(s)})}

/* loading: teks berputar + 2 candle, 1.4s lalu keluar */
var ld=$("#ld");
if(still){ld.remove();reveal()}else{
  B.style.overflow="hidden";
  setTimeout(function(){ld.classList.add("go");setTimeout(function(){ld.style.opacity=0;B.style.overflow="";pop();setTimeout(function(){ld.remove();reveal()},400)},600)},1400);
}

/* candlestick: logika sama dengan referensi (candle dibuat dari posisi scroll) */
var cw=$("#cw"),nbar=$("#nbar"),cur=0,st=0,hi=0,lo=0,MAXC=mob?30:60;
function prog(){var h=document.documentElement.scrollHeight-innerHeight;return h>0?Math.max(0,Math.min(1,scrollY/h))*100:0}
function el(o,p,h,l){var c=document.createElement("div");c.className="ca";c.dataset.r=o>p?"yang":"yin";c.innerHTML='<div class="cc"><div class="w" style="top:'+h+'%;height:'+(l-h)+'%"></div><div class="b" style="top:'+Math.min(o,p)+'%;height:'+Math.max(.5,Math.abs(o-p))+'%"></div></div>';return c}
function mk(o,p,h,l){cw.appendChild(el(o,p,h,l));while(cw.children.length>MAXC)cw.removeChild(cw.firstChild)}
var ch=$("#ch"),n0=Math.ceil(innerWidth/20)+2,pr=14;
for(var i=0;i<n0;i++){var f=1-i/n0,a=3+46*Math.pow(f,1.3),o=pr;pr=Math.max(-45,Math.min(105,o+(Math.random()-.5)*a*1.7+(14-o)*.06));ch.appendChild(el(o,pr,Math.min(o,pr)-Math.random()*a*.35,Math.max(o,pr)+Math.random()*a*.35))}
cur=st=hi=lo=prog();
var bo=$("#bo"),bk=$("#bk"),SEC=[].slice.call(document.querySelectorAll("[data-s],.ft")),IDS=["top","news","about","projects","experience","roadmap","art","skills","contact","footer"],ML=[].slice.call(menu.querySelectorAll("a"));
function onS(){
  cur=prog();if(cur<hi)hi=cur;if(cur>lo)lo=cur;nbar.style.height=cur+"%";
  var r=bo.getBoundingClientRect();bk.style.opacity=Math.max(0,Math.min(1,(innerHeight-r.top)/r.height));
  var now=B.dataset.now||"top";
  SEC.forEach(function(s,i){var q=s.getBoundingClientRect();if(q.top<=innerHeight/2&&q.bottom>innerHeight/2)now=IDS[i]});
  B.dataset.now=now;
  ML.forEach(function(a){a.classList.toggle("cur",a.getAttribute("href")==="#"+now)});
}
addEventListener("scroll",onS,{passive:true});onS();
function mkc(){
  var e=cur,nx=null;
  if(Math.abs(st-e)<.1){e=Math.max(5,Math.min(95,st+(Math.random()-.5)*(mob?10:20)));hi=Math.min(st,e)-2;lo=Math.max(st,e)+2;nx=e}
  mk(st,e,hi,lo);st=hi=lo=(nx===null?cur:nx);
}
if(!still)setInterval(mkc,mob?10000:2000);

/* forced loss cut: layar menggelap di dasar halaman, lalu efek ala referensi */
var cut=$("#cut"),armed=true,busy=false;
function losscut(){
  if(busy)return;busy=true;cut.style.display="block";B.style.overflow="hidden";
  setTimeout(function(){B.classList.add("nc");scrollTo(0,0);
    setTimeout(function(){B.classList.add("ec");
      setTimeout(function(){cut.style.opacity=0},100);
      setTimeout(function(){B.style.overflow=""},400);
      setTimeout(function(){B.classList.remove("ec","nc");cut.style.display="none";cut.style.opacity="";busy=false},1100);
    },2000);
  },300);
}
new IntersectionObserver(function(e){if(e[0].isIntersecting){if(armed){armed=false;losscut()}}else armed=true}).observe($("#end"));
$("#fn").onclick=losscut;

/* roadmap: garis chart digambar dari posisi tiap candle */
var rmt=$("#rmt"),rmv=$(".rmv"),rmr=$("#roadmap");
function rmDraw(){
  var L=[].slice.call(rmt.querySelectorAll(".nd")),p=$("#rmp"),a=$("#rma");
  /* chart diskalakan mengikuti lebar kotak (desain 900px). Vertikal hanya di layar kecil (HP/tablet) */
  var W=rmv.clientWidth,DW=900,stk=matchMedia("(max-width:900px)").matches||W<640;
  rmr.classList.toggle("stack",stk);
  if(stk){rmt.style.cssText="";rmv.style.height="";p.setAttribute("d","");a.setAttribute("d","");return}
  var s=Math.min(1,W/DW),cs=getComputedStyle(rmv),ph=parseFloat(cs.paddingTop)+parseFloat(cs.paddingBottom);
  rmt.style.setProperty("--cw",Math.round(Math.max(165,Math.min(200,.17*Math.max(W,DW))))+"px");
  rmt.style.width=s<1?DW+"px":"100%";rmt.style.transformOrigin="0 0";rmt.style.transform=s<1?"scale("+s+")":"none";
  rmv.style.height=s<1?Math.ceil(640*s+ph)+"px":"";
  var q=L.map(function(n){return[n.offsetLeft,n.offsetTop]}),d="M"+q.map(function(z){return z[0]+" "+z[1]}).join(" L");
  p.setAttribute("d",d);a.setAttribute("d",d+" L"+q[q.length-1][0]+" 420 L"+q[0][0]+" 390 Z");
  if(document.documentElement.classList.contains("js")){var n=p.getTotalLength();p.style.strokeDasharray=n;p.style.strokeDashoffset=$("#roadmap").classList.contains("ani")?0:n}
}
rmDraw();addEventListener("resize",rmDraw);addEventListener("load",rmDraw);
/* lightbox galeri: zoom dari thumbnail, fade latar */
var lb=$("#lb"),lbi=$("#lbi"),lbf=null,lbt;
function lbFrom(b){var im=b.querySelector("img"),t=im.getBoundingClientRect(),f=lbi.getBoundingClientRect();
  return "translate("+((t.left+t.width/2)-(f.left+f.width/2))+"px,"+((t.top+t.height/2)-(f.top+f.height/2))+"px) scale("+(Math.min(t.width/f.width,t.height/f.height)||.5)+")"}
function lbOpen(b){
  clearTimeout(lbt);lbf=b;var im=b.querySelector("img");lbi.alt=im.alt;
  function go(){lbi.style.transition="none";lbi.style.transform="none";lbi.style.opacity="0";
    lbi.style.transform=lbFrom(b);void lbi.offsetWidth;
    lbi.style.transition="";lb.classList.add("on");lbi.style.transform="";lbi.style.opacity="";
    setTimeout(function(){$("#lbx").focus({preventScroll:true})},80)}
  if(lbi.getAttribute("src")===b.dataset.src&&lbi.complete)go();else{lbi.onload=go;lbi.src=b.dataset.src}
}
function lbClose(){
  if(!lb.classList.contains("on"))return;
  if(lbf){lbi.style.transform=lbFrom(lbf);lbi.style.opacity="0"}
  lb.classList.remove("on");
  lbt=setTimeout(function(){lbi.style.transform="";lbi.style.opacity=""},520);
  if(lbf)lbf.focus({preventScroll:true});
}
document.addEventListener("click",function(e){
  var b=e.target.closest&&e.target.closest(".gz");
  if(b){lbOpen(b);return}
  if(e.target===lb||e.target.id==="lbx")lbClose();
});
document.addEventListener("keydown",function(e){if(e.key==="Escape")lbClose()});

/* bahasa: ID (default) / EN / 中文 */
window.onLang=function(){heroTxt();show(curTab,true)};
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-l]");if(b)setLang(b.getAttribute("data-l"))});
(function(){var q=(location.search.match(/[?&]lang=(id|en|zh)/)||[])[1],sv=null;try{sv=localStorage.getItem("lang")}catch(e){}setLang(q||sv||"id")})();
