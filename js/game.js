/* Lógica del Buscaminas de Lagrange. Usa el arreglo Q de data/questions.js */
var LV=[{n:8,m:8,s:40},{n:10,m:15,s:36},{n:12,m:24,s:30}];

var $=function(i){return document.getElementById(i)};
var B,N,M,S,lives,flagMode,over,started,left,pend,deck=[];
function shuf(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function init(){
  var L=LV[+$("lvl").value];N=L.n;M=L.m;S=L.s;lives=3;over=false;started=false;left=N*N-M;pend=null;
  flagMode=false;$("flag").classList.remove("on");$("flag").setAttribute("aria-pressed","false");
  B=[];for(var i=0;i<N*N;i++)B.push({m:0,r:0,f:0,n:0,x:0});
  var bd=$("board");bd.style.gridTemplateColumns="repeat("+N+",var(--s))";bd.style.setProperty("--s",Math.min(S,Math.floor((Math.min(window.innerWidth,560)-44)/N)-3)+"px");
  bd.innerHTML="";
  for(var k=0;k<N*N;k++){var b=document.createElement("button");b.className="c";b.setAttribute("aria-label","Casilla "+(Math.floor(k/N)+1)+","+(k%N+1));b.dataset.k=k;bd.appendChild(b)}
  $("msg").textContent="Toca una casilla para empezar. La primera siempre es segura.";
  hud();
}
function hud(){
  var f=0;B.forEach(function(c){if(c.f)f++});
  $("lives").textContent="Vidas: "+"❤️".repeat(lives)+"🖤".repeat(3-lives);
  $("mines").textContent="Minas: "+(M-f);
}
function nb(k){var r=Math.floor(k/N),c=k%N,o=[];for(var a=-1;a<=1;a++)for(var b=-1;b<=1;b++){if(!a&&!b)continue;var y=r+a,x=c+b;if(y>=0&&y<N&&x>=0&&x<N)o.push(y*N+x)}return o}
function plant(safe){
  var ban=nb(safe).concat([safe]),p=[];
  for(var i=0;i<N*N;i++)if(ban.indexOf(i)<0)p.push(i);
  shuf(p).slice(0,M).forEach(function(k){B[k].m=1});
  B.forEach(function(c,k){c.n=nb(k).filter(function(j){return B[j].m}).length});
}
function draw(k){
  var c=B[k],e=$("board").children[k];
  e.className="c";e.textContent="";
  if(c.r){e.classList.add("r");
    if(c.m){e.classList.add(c.x==1?"safe":"boom");e.textContent=c.x==1?"✓":"💥"}
    else if(c.n){e.textContent=c.n;e.classList.add("n"+c.n)}
  }else if(c.f)e.textContent="🚩";
}
function reveal(k){
  var st=[k];
  while(st.length){
    var i=st.pop(),c=B[i];
    if(c.r||c.f||c.m)continue;
    c.r=1;left--;draw(i);
    if(!c.n)nb(i).forEach(function(j){st.push(j)});
  }
}
function tap(k){
  if(over||pend!==null)return;
  var c=B[k];
  if(flagMode){if(!c.r){c.f=!c.f;draw(k);hud()}return}
  if(c.r||c.f)return;
  if(!started){started=true;plant(k)}
  if(c.m){ask(k);return}
  reveal(k);hud();check();
}
function check(){
  if(!over&&left<=0){over=true;$("msg").textContent="🎉 ¡Ganaste! Despejaste todo el tablero con "+lives+" vida"+(lives==1?"":"s")+".";}
}
function ask(k){
  pend=k;
  if(!deck.length)deck=shuf(Q.map(function(_,i){return i}));
  var q=Q[deck.pop()],ops=shuf(q.o.map(function(t,i){return{t:t,ok:i===0}}));
  $("qq").textContent=q.q;$("fb").innerHTML="";$("go").style.display="none";
  var w=$("opts");w.innerHTML="";
  ops.forEach(function(o){
    var b=document.createElement("button");b.className="opt";b.textContent=o.t;
    b.onclick=function(){answer(o.ok,b,q)};
    w.appendChild(b);
  });
  $("ov").classList.add("show");
  w.firstChild.focus();
}
function answer(ok,btn,q){
  var all=$("opts").children;
  for(var i=0;i<all.length;i++){all[i].disabled=true;if(all[i].textContent===q.o[0])all[i].classList.add("good")}
  if(!ok)btn.classList.add("bad");
  var c=B[pend];c.r=1;c.x=ok?1:2;
  if(!ok)lives--;
  draw(pend);hud();
  $("fb").innerHTML="<b>"+(ok?"✅ ¡Correcto! Mina desactivada.":"❌ Incorrecto. Pierdes una vida.")+"</b>"+q.e;
  var g=$("go");g.style.display="block";g.focus();
}
$("go").onclick=function(){
  $("ov").classList.remove("show");pend=null;
  if(lives<=0){
    over=true;
    B.forEach(function(c,k){if(c.m&&!c.r){c.r=1;c.x=2;draw(k)}});
    $("msg").textContent="💥 Te quedaste sin vidas. Pulsa “Nueva partida” para reintentar.";
  }else{check();if(!over)$("msg").textContent="Sigue adelante. Te quedan "+lives+" vida"+(lives==1?"":"s")+"."}
};
$("board").addEventListener("click",function(e){var t=e.target.closest(".c");if(t)tap(+t.dataset.k)});
$("board").addEventListener("contextmenu",function(e){
  e.preventDefault();var t=e.target.closest(".c");
  if(!t||over||pend!==null)return;var c=B[+t.dataset.k];
  if(!c.r){c.f=!c.f;draw(+t.dataset.k);hud()}
});
$("flag").onclick=function(){flagMode=!flagMode;this.classList.toggle("on",flagMode);this.setAttribute("aria-pressed",flagMode)};
$("new").onclick=init;
$("lvl").onchange=init;
init();
