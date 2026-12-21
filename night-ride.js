(() => {
'use strict';
// Original cel artwork. All coordinates use a 1280 x 720 stage.
const stage = document.querySelector('#ride-scene'), c = stage.getContext('2d');
const {sin,cos,PI:pi}=Math, tau=pi*2;
const K='100f21', W='fff5cd', G='ffad39', M='67ffce', B='76deff';
let T=0, random;
function rng(seed){
  const uniform=(lo,hi)=>lo+(hi-lo)*((seed=seed*16807%2147483647)/2147483647);
  return {uniform,randint:(a,b)=>Math.floor(uniform(a,b+1)),randrange:(a,b)=>Math.floor(uniform(a,b))};
}
function* range(x,y,step=1){
  if(y===undefined){y=x;x=0}
  for(;x<y;x+=step)yield x;
}
function S(t,d=.6){const u=Math.max(0,Math.min(1,(T-t)/d));return u*u*(3-2*u)}
function grad(y,z,...colors){
  const g=c.createLinearGradient(0,y,0,z);
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),'#'+v));return g;
}
function push(x=0,y=0,s=1,r=0,v=s){c.save();c.translate(x,y);c.rotate(r);c.scale(s,v)}
function pop(){c.restore()}
function startPath(x,y){c.beginPath();c.moveTo(x,y)}
const ink=h=>typeof h==='string'?'#'+h:h;
function end(h,k,w,a){
  c.globalAlpha=a;
  if(h){c.fillStyle=ink(h);c.fill()}
  if(k){c.strokeStyle=ink(k);c.lineWidth=w;c.stroke()}
  c.globalAlpha=1;
}
function p(h,...pts){
  const {k=K,w=4,a=1}=typeof pts.at(-1)==='object'?pts.pop():{};
  startPath(pts[0],pts[1]);
  for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);
  if(h)c.closePath();end(h,k,w,a);
}
function l(k,w,...pts){
  const opts=typeof pts.at(-1)==='object'?pts.pop():{};
  p(null,...pts,{k,w,...opts})
}
function box(h,x,y,b,d,a=1){c.globalAlpha=a;c.fillStyle=ink(h);c.fillRect(x,y,b,d);c.globalAlpha=1}
function e(h,x,y,r,...args){
  const opts=typeof args.at(-1)==='object'?args.pop():{};
  const [d=r,k=opts.k,w=opts.w??3,a=opts.a??1]=args;
  c.beginPath();c.ellipse(x,y,r,d,0,0,tau);end(h,k,w,a);
}
function glow(h,x,y,r,a=1){
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,'#'+h);g.addColorStop(.35,'#'+h+'59');g.addColorStop(1,'#'+h+'00');
  box(g,x-r,y-r,2*r,2*r,a)
}
function txt(s,y,size,h,delay){
  const u=S(delay,.48);c.globalAlpha=u;c.fillStyle=ink(h);c.textAlign='center';
  c.font='bold '+size+'px Impact, sans-serif';c.fillText(s,0,y+24*(1-u),1050);c.globalAlpha=1;
}

function sky() {
  let R, h, i, j, u, x, y;
  box(grad(-100, 500, '231c56', '874779', 'fa705c', 'ffcc65'), -400, -300, 2100, 1200);
  glow('ffb735', 880, 311, 410);
  e('fff2ac', 880, 311, 129);
  for (const i of range(8)) {
    box('ff9960', 742, (315 + (i * 14)), 280, (2 + i));
  }
  R = rng(24);
  for (const i of range(34)) {
    x = (R.uniform(-400, 1500) + (T * (2 + (i % 4))));
    y = R.randrange(30, 320);
    p('ffb880', x, y, (x + 78), (y - 5), (x + 97), (y - 13), (x + 130), (y - 11), (x + 145), (y - 6), (x + 234), y, {k: null, a: 0.39});
  }
  for (const [j, h] of ['b74758', '742e54', '392344'].entries()) {
    push(((-35 * S(0, 4)) * (j + 1)), 0);
    for (const x of range(-300, 1700, 140)) {
      y = (R.randint(215, 390) + (j * 36));
      u = R.randrange(24, 94);
      p(h, (x - 140), 485, (x - 22), (y + 60), x, y, (x + u), (y - 5), ((x + u) + 8), (y + 53), ((x + u) + 170), 485, {k: null});
      p('ff9662', (x + u), (y - 5), ((x + u) + 8), (y + 53), ((x + u) + 65), (y + 100), ((x + u) - 5), (y + 66), ((x + u) - 13), (y + 16), {k: null, a: 0.6});
    }
    pop();
  }
  box('311d38', -400, 455, 2200, 90);
  for (const x of [-878, 136, 1150]) {
    l(K, 14, x, 494, (x + 6), 96);
    l(K, 8, (x - 47), 131, (x + 57), 131);
    for (const j of [-35, 0, 45]) {
      l(K, 6, (x + j), 132, (x + j), 111);
      startPath((x + j), 115);
      c.bezierCurveTo((x + 300), (280 + j), (x + 700), 240, ((x + 1014) + j), 115);
      end(null, K, 3, 1);
    }
  }
  for (const i of range(180)) {
    x = R.randrange(-200, 1500);
    y = R.randrange(435, 482);
    e('241931', x, y, 26, R.randrange(4, 23));
  }
  box(grad(490, 740, '604056', '161529'), -400, 490, 2100, 500);
  for (const y of [489, 497, 516, 680]) {
    box((y != 497 ? 'ffac69' : K), -400, y, 2100, 5);
  }
  for (const i of range(120)) {
    box('f79268', R.randrange(-300, 1500), R.randrange(510, 780), R.randrange(10, 110), 2, 0.2);
  }
  for (const x of range(-400, 1800, 440)) {
    p('ffc269', x, 620, (x + 228), 620, (x + 234), 632, (x - 12), 632, {k: null});
  }
  for (const x of range(-300, 1700, 133)) {
    box(K, x, 462, 11, 33);
  }
  box('9e5355', -300, 463, 2100, 13);
  box('ffbc75', -300, 463, 2100, 3);
}

function torso(){
    p('232339', -42, -182, -19, -204, 25, -202, 44, -173, 34, -128, 40, -105, -41, -105, -33, -136);
    p('414360', -29, -177, -16, -149, -20, -122, 25, -115, -33, -113, {k: null});
    // Back sleeve
    p('2b293e', -33, -191, -52, -180, -61, -132, -51, -103, -31, -112, -35, -135, -22, -159);
    e('b95739', -39, -102, 10, 12, K);
    p('34334e', -16, -194, -44, -210, -27, -227, 19, -220, 38, -197, 9, -176);
    l('f99a53', 3, -36, -208, 8, -183, 31, -200);
    for (const j of [-7, 9]) {
      l(W, 2, j, -181, (j + 2), -160);
    }
    l('86839a', 2, -21, -124, -11, -137, 16, -137, 24, -124);
    push(0, -222, 1, ((-0.12 * S(7.6)) + (0.13 * S(9))));
    p('cf7145', -26, -26, 24, -32, 31, -3, 37, 6, 30, 9, 26, 23, 12, 30, -11, 20, -24, 1);
    p('ffad63', -5, -12, 26, -21, 28, 0, 34, 6, 26, 6, 24, 21, 13, 25, 2, 17, {k: null});
    p(K, -25, 8, -36, -7, -32, -21, -43, -22, -27, -33, -34, -42, -16, -40, 4, -54, 1, -44, 31, -48, 24, -40, 42, -36, 28, -20, 5, -17, -11, -10, -15, 6);
    p('524869', -31, -24, -14, -34, -18, -29, 9, -38, 29, -36, 6, -29, -14, -26, {k: null});
    e('dd7b48', -16, 4, 6, 8, K, 2);
    p(K, -11, -8, 35, -10, 31, 1, 24, 4, 19, -3, 14, -3, 12, 4, 0, 6, -6, 2, {w: 2});
    l('87d7dd', 2, 1, -6, -2, 0);
    l('87d7dd', 2, 7, -6, 2, 2);
    l(K, 2, 12, 14, 21, 13, 25, 11);
    pop();
}
function portal() {
  let i, j, r, u, z;
  u = S(8, 2.6);
  if (!u) {
    return;
  }
  push(889, 335, u);
  glow('ff7e11', 0, 0, 395, 0.9);
  e(grad(-255, 270, '130e30', '39174b', 'ec5026'), 0, 0, 253);
  for (const i of range(75)) {
    r = (((i * 67) + (50 * T)) % 242);
    e(W, (r * cos(i)), (r * sin(i)), 1.7, {a: (r / 250)});
  }
  for (const [j, r] of [208, 232, 249, 260].entries()) {
    e(null, 0, 0, r, {k: 'ff8220', w: (j == 2 ? 9 : 3)});
    e(null, 0, 0, r, {k: W, w: (j == 2 ? 3 : 1)});
    push(0, 0, 1, (T * ((j % 2) ? 0.4 : -0.53)));
    for (const i of range(36)) {
      c.rotate((tau / 36));
      l(G, 2, 0, r, 0, (r - 9));
      if (j == 1) {
        l(W, 2, -7, 213, 0, 226, 8, 216, -7, 213);
      }
      if (j == 0 && i % 6 == 0) {
        l(G, 2, 0, r, 180, -104, {a: 0.6});
      }
    }
    pop();
  }
  for (const i of range(195)) {
    z = (((T * 1.6) + (i * 0.618)) % 1);
    push(0, 0, 1, ((i * 17) + (T * 0.8)));
    l(((i % 3) ? W : G), 2, (249 + ((z * z) * 102)), (90 * z), (249 + ((z * z) * 109)), ((90 * z) + 17), {a: (1 - z)});
    pop();
  }
  pop();
}

function bolt(x, y, X, Y) {
  let a, h, i, pts, w;
  pts = [x, y];
  for (const i of range(1, 10)) {
    pts.push(...[x + (X - x) * i / 10 + random.uniform(-25, 25), y + (Y - y) * i / 10 + random.uniform(-20, 20)]);
  }
  for (const [h,w,a] of [[B,22,.18],[B,8,.8],[W,3,1]]) {
    l(h, w, ...pts, X, Y, {a: a});
  }
}

function hammer() {
  let f, i, j, u, x, y, z;
  u = S(11.65, 2.05);
  f = (T - 13.7);
  if (!u) {
    return;
  }
  x = (888 - (514 * u));
  y = ((323 - (125 * sin((pi * u)))) + (245 * (u ** 5)));
  if (f < 1.8) {
    for (const i of range(3)) {
      bolt(x, y, (x + random.randrange(-300, 360)), (y + random.randrange(-450, 180)));
    }
  }
  if (f >= 0) {
    for (const i of range(11)) {
      push(x, (y + 47), 1, (i * 2.4), 0.36);
      p(K, 0, -12, 95, 9, 142, -11, (190 + (i * 13)), 0, 142, -3, 95, 19, 0, 12, {k: null});
      pop();
    }
    for (const i of range(38)) {
      z = (f * (1 + ((i % 5) * 0.23)));
      if (z < 1) {
        push((x + ((sin((i * 7)) * z) * 490)), (614 - ((1070 * z) * (1 - z))), (0.35 + ((i % 4) * 0.26)), (z * 15));
        p('745566', -12, -8, 7, -15, 16, 5, -6, 10);
        pop();
      }
    }
  }
  push(x, y, (0.06 + (u * 0.94)), (((u - 1) * tau) * 1.6));
  glow('339bff', 0, 0, 209, 0.74);
  p('29304b', -15, 0, -13, -203, 13, -203, 15, 0);
  for (const i of range(10)) {
    l('af7449', 6, -12, (-61 - (i * 14)), 12, (-72 - (i * 14)));
  }
  e(G, 0, -209, 21, 11, K);
  p(grad(-50, 52, 'e2ffff', '637c98', '273554'), -123, -37, -100, -54, -48, -40, 0, -63, 48, -40, 100, -54, 123, -37, 115, 34, 98, 49, -98, 49, -115, 34, {w: 7});
  for (const j of [-1, 1]) {
    push(0, 0, j, 0, 1);
    p('32455f', 46, -24, 96, -39, 89, 32, 40, 26);
    l(B, 5, 48, 0, 73, -9, 71, 13);
    l(W, 4, 119, -34, 111, 30);
    pop();
  }
  p(K, -42, 0, 0, -50, 42, 0, 0, 46);
  p(B, -18, 5, 12, -35, 6, -5, 22, -5, -11, 32, -4, 5, {k: null});
  glow(B, 0, 0, 51, 0.7);
  pop();
}

function king() {
  let d, i, j, u;
  u = S(14.5, 2.7);
  if (!u) {
    return;
  }
  push((889 + (61 * u)), ((330 + (26 * u)) + (4 * sin((4 * T)))), (u * 1.16), -0.035);
  for (const i of [-1, 1]) {
    push(0, 0, i, 0, 1);
    d = (sin((5 * T)) * 14);
    p('083745', 0, -96, 112, -109, 131, 20, (223 + d), 194, 159, 181, (172 + d), 217, 43, 185, 0, 194);
    p('117468', 86, -66, 144, 114, (197 + d), 186, 136, 153, 118, 177, {k: null});
    p('20223a', 0, 33, 74, 31, 63, 99, 83, 181, 101, 201, 34, 201, 15, 112, 0, 79);
    p('465275', 31, 114, 61, 89, 76, 166, 51, 178, 44, 128);
    l(G, 4, 40, 194, 88, 194);
    pop();
  }
  p('28384e', -99, -75, 0, -116, 99, -75, 56, 50, 0, 75, -56, 50);
  for (const i of [-1, 1]) {
    push(0, 0, i, 0, 1);
    p('68748b', 0, -52, 92, -80, 72, -22, 0, 8);
    p('323650', 0, -44, 82, -69, 51, -29, 0, 5, {k: null});
    for (const j of range(3)) {
      l('a7c5c6', 3, 3, (18 + (j * 16)), 56, (j * 16));
    }
    push(92, -55, 1, (i == 1 ? -0.19 : (-0.45 * S(16.5))));
    p('21263b', -24, -2, 22, -8, 27, 68, -14, 72);
    push(6, 60, 1, (i == 1 ? -0.12 : (-2.25 * S(16.6, 1.2))));
    p('53637a', -25, -10, 30, -16, 15, 60, -17, 60);
    p('21233c', -17, -1, 17, -8, 3, 49, {k: null});
    l(G, 5, -15, 51, 15, 51);
    for (const j of range(4)) {
      push((-14 + (j * 10)), 62, 1, ((1.5 - j) * 0.27));
      p('728297', -6, -5, 6, -5, 6, 17, 1, 27, -6, 14, {w: 2});
      pop();
    }
    pop();
    pop();
    p('29394e', 48, -83, 90, -112, 126, -95, 149, -48, 89, -63, 64, -46);
    l('ffd284', 5, 53, -84, 89, -108, 125, -92, 143, -55);
    p('758397', 77, -84, 92, -101, 119, -89, 131, -71, 99, -86, {k: null});
    pop();
  }
  p('efb353', 0, -70, 28, -35, 0, 0, -28, -35);
  p(M, 0, -60, 16, -35, 0, -10, -16, -35);
  glow(M, 0, -35, 60, 0.55);
  push(0, (-122 + (9 * (1 - S(15.8)))));
  p('1b2338', -50, -30, -23, -62, 23, -62, 50, -30, 38, 28, 0, 62, -38, 28, {w: 6});
  for (const j of [-1, 1]) {
    push(0, 0, j, 0, 1);
    p('ebae52', 0, -40, 24, -55, 59, -102, 47, -27, 0, 3);
    p('fff1ac', 8, -39, 29, -54, 52, -87, 36, -49, {k: null});
    p('56637b', 44, -15, 38, 29, 8, 51, 22, 12);
    p(M, 5, 3, 38, -11, 27, 5, 12, 9, {k: null});
    glow(M, 20, 1, 29, 0.8);
    pop();
  }
  p('95a6ac', 0, -20, 15, 23, 0, 62, -15, 23);
  p('394462', 0, -14, 12, 22, 0, 53, {k: null});
  pop();
  pop();
}

function title() {
  let i, j, u, v;
  u = S(17.45, 0.58);
  v = S(18.1, 1.22);
  if (!u) {
    return;
  }
  push((585 + (55 * v)), (192 + (168 * v)), (u * (0.18 + (0.82 * v))));
  box('081321', -655, -375, 1310, 750, (0.89 + (0.11 * v)));
  glow('09655f', 0, 0, 650, 0.41);
  for (const i of range(-16, 17)) {
    l(M, 1, (i * 48), -368, (i * 48), 368, {a: 0.055});
    l(M, 1, -670, (i * 48), 670, (i * 48), {a: 0.055});
  }
  for (const i of [-1, 1]) {
    for (const j of [-1, 1]) {
      l(M, 4, (504 * i), (289 * j), (565 * i), (289 * j), (565 * i), (228 * j));
    }
  }
  for (const i of range(64)) {
    e(M, (((i * 127) % 1260) - 630), (355 - (((i * 79) + (T * 28)) % 710)), (1 + (i % 2)), {a: 0.36});
  }
  txt('P O R T F O L I O    /    0 1', -181, 26, M, 17.5);
  txt('LALTESH', -38, 157, W, 17.6);
  txt('CHAUDHARY', 108, 171, M, 17.78);
  txt('DEVELOPER    /    BUILDER    /    PROBLEM SOLVER', 188, 31, W, 18.92);
  l(G, 4, -40, 235, 40, 235, {a: S(19.25)});
  pop();
}


// The pedals drive two articulated legs. The back leg passes behind the frame.
const orange='fe7033',steel='596887',cyan='50fbef',red='ff3057';
function limb(x,y,j,k,u,v,color){
  l(K,30,x,y,j,k,u,v);l(color,22,x,y,j,k,u,v);
  l('797799',3,x-6,y,j-6,k,u-6,v);
}
function bike(x,turn,riding){
  push(x,608);
  e(K,0,-2,161,10,{a:.65});
  function pedal(side){
    let a=turn+side*pi,dx=26*cos(a),dy=26*sin(a);
    l(K,9,0,-46,dx,dy-46);l(W,3,0,-46,dx,dy-46);
    if(!riding)return;
    const hip=-27,hy=-151,fx=dx-6,fy=dy-60;
    const len=Math.hypot(fx-hip,fy-hy),bend=Math.sqrt(Math.max(0,75**2-len**2/4))/len;
    limb(hip,hy,(fx+hip)/2+(fy-hy)*bend,(fy+hy)/2-(fx-hip)*bend,fx,fy,side?steel:'25314c');
    p(orange,fx-14,fy-7,fx+6,fy-9,fx+26,fy+3,fx+25,fy+11,fx-14,fy+11);
    l(W,4,fx-12,fy+10,fx+24,fy+10);
  }
  pedal(1);
  for(const wx of [-99,99]){
    push(wx,-60,1,turn*1.65);
    e(null,0,0,55,{k:K,w:12});e(null,0,0,50,{k:'ffe6b6',w:3});
    for(let j=0;j<12;j++){c.rotate(pi/6);l('ded4c3',1,0,0,7,50)}
    e(orange,0,0,8,8,K);pop();
  }
  for(const [h,w] of [[K,12],[orange,6]]){
    l(h,w,-99,-60,-20,-127,0,-46,-99,-60);
    l(h,w,0,-46,64,-131,-20,-127,-28,-151);
    l(h,w,99,-60,60,-145,78,-164,99,-164);
  }
  l(K,11,-50,-151,-6,-151);l(K,9,84,-164,103,-164);
  e(K,0,-46,16,16,W);pedal(0);
  if(riding){
    push(-26,-45+2*sin(2*turn),1,.27);
    torso();limb(21,-173,53,-126,84,-147,'393955');e('eb925a',84,-147,12,12,K);
    pop();
  }
  pop();
}
function star(x,y,r,h){
  const pts=[];
  for(let i=0;i<20;i++){const a=i*pi/10,d=i%2?r*.36:r;pts.push(x+d*cos(a),y+d*sin(a))}
  p(h,...pts,{k:null})
}
const shots=[6.3,6.54,7.92,8.13,9.35,9.57];
const incoming=[5.4,5.6,7.02,7.24,8.59,8.8,10.12];
function player(x,y,duck,walk){
  push(x,y);
  e(K,0,0,64,9,{a:.64});
  for(const side of [-1,1]){
    const spread=side*(34+12*duck+19*walk);
    limb(13*side-19*duck,-111+60*duck,spread+13+33*duck,-62+20*duck,spread,-14,'36425c');
    p(orange,spread-15,-19,spread+8,-20,spread+28,-9,spread+25,0,spread-15,0);
    l(W,4,spread-13,-2,spread+24,-2)
  }
  const kick=shots.some(t=>T>=t&&T<t+.11);
  const lift=S(10.65,1.07)-S(13.2,.68);
  push(-7*(kick?1:0)-13*(S(12,.1)-S(12.1,.39)),2*sin(T*4));
  // Rotate at the hip as the knees bend.
  c.translate(-19*duck,-111+60*duck);c.rotate(.59*duck);c.translate(0,111);
  torso();
  const aim=S(5.8,.45)-S(10.3,.34);
  if(lift>0){
    push(8,-177,lift,-.48*(1-lift));
    p('36435c',-94,-26,-68,-15,144,-15,144,15,-68,15,-94,26);
    l('93a4af',5,-67,-10,139,-10);
    for(const j of [-58,-46,103,115])l(G,6,j,-14,j,14);
    p(K,15,8,38,8,31,42,12,42);p(K,60,-13,71,-37,83,-37,86,-13);
    box(cyan,66,-33,12,9);
    if(T<12)p(orange,144,-14,175,-14,202,0,175,14,144,14);
    if(T>=12&&T<12.25)star(-110,0,58,W);
    pop();
  }
  const hx=32+61*aim+30*lift,hy=-104-66*aim-47*lift;
  limb(25,-171,42,-132,hx,hy,'34354b');
  if(aim>0){
    push(hx,hy,aim,kick?-.16:0);
    p('445473',-14,-24,61,-24,61,-4,14,-3,8,19,-8,19);
    l(cyan,4,1,-16,55,-16);if(kick)star(73,-14,30,W);pop()
  }
  e('f49956',hx,hy,13,13,K);
  if(T>14&&T<15.1){e(K,hx+7,hy-16,8,14);e(red,hx+7,hy-27,5);glow(red,hx+7,hy-27,36)}
  pop();pop();
}
function drone(x,y,i){
  push(x,y,1,Math.sin(T*4+i)*.08);
  e(K,0,595-y,53,7,{a:.35});
  for(const side of [-1,1]){
    push(0,0,side,0,1);
    p(steel,23,0,58,-36,73,-36,65,13,32,32);
    l(red,5,43,12,60,-8);glow(red,51,18,34);pop()
  }
  p('343246',-45,-21,-22,-44,18,-44,46,-22,38,20,8,38,-26,30,-47,9);
  p('9d8793',-42,-22,-22,-42,17,-42,34,-27,-10,-29,-34,-12);
  p(K,-47,-11,30,-16,19,9,-41,10);
  l(red,7,-39,-2,13,-5);e(W,-27,-3,5);glow(red,-22,-3,32);
  p('4c4760',-60,20,6,20,1,38,-60,38);l(red,5,-54,24,-54,36);
  pop()
}
function tracer(x,y,X,Y,t,h){
  if(t<0||t>.52)return;
  const u=Math.min(1,t/.38),v=Math.max(0,(t-.09)/.38);
  if(t<.46){const line=[x+(X-x)*u,y+(Y-y)*u,x+(X-x)*v,y+(Y-y)*v];
  l(h,14,...line,{a:.4});l(h,7,...line);l(W,2,...line)}
  if(t>.38)star(X,Y,32*(.52-t)/.14,h)
}
function blast(x,y,t){
  if(t<=0||t>1.67)return;
  const u=Math.min(1,t*4),a=Math.max(0,1-t/1.67);
  glow(orange,x,y,375*u,a);
  e(null,x,y,310*t,{k:W,w:10,a:a*a});
  for(let i=0;i<18;i++){
    const q=i*2.4,dx=cos(q),dy=sin(q);
    const X=x+dx*u*92,Y=y+dy*u*85-t*84;
    e(t>.68?'504054':'e84723',X,Y,(61+i%4*9)*a*u,(62+i%4*9)*a*u,K,3,a);
    if(t<.69)e(i%2?W:G,X,Y,65*u*(1-t/.7));
    const px=x+dx*t*312,py=y+dy*t*310+230*t*t;
    if(py<608)l(G,5,px,py,px+dx*19,py+dy*19,{a})
  }
  if(t<.36)star(x,y,245*sin(t*pi/.36),W)
}

const targets=[[768,313],[933,430],[1103,307]];
function frame(time,poster=false){
  T=time;random=rng(1+Math.floor(time*12));c.lineJoin='round';
  const stop=S(3.14,.6);
  const shake=16*(S(12.61,.1)-S(12.75,.68)+S(20.61,.09)-S(20.7,.45));
  const zoom=poster?1.49:1+.54*(1-S(2.8,1.6))+.49*(S(10.4,1.15)-S(11.92,.68))+.28*(S(22,1.65)-S(24.7,.6));
  push(640+shake*sin(time*121),360+shake*cos(time*95),zoom);
  if(poster)c.translate(-601,-404);
  else c.translate(-640+221*(1-S(2.8,1.6))+157*(S(10.4,1.15)-S(11.92,.68))-157*(S(22,1.65)-S(24.7,.6)),-360-96*(1-S(2.8,1.6)));
  sky();
  box('130e29',-500,-400,2300,1700,.28*S(4,1)+.42*S(15,3));
  const distance=488*(1-(1-Math.min(1,time/3.2))**2);
  bike(poster?525:-260+distance,distance/91,time<3.15);
  if(time>=3.15){
    const duck=[5.32,6.94,8.52,10.03].reduce((v,t)=>v+S(t,.26)-S(t+.65,.24),0);
    const step=S(3.6,1.15);
    player(201+112*stop+143*step,565+43*stop-49*sin(pi*stop),duck,sin(step*tau*1.5))
  }
  targets.forEach(([x,y],i)=>{
    if(time<12.7+i*.065)drone(x+660*(1-S(3.62+i*.22,1.1)),y+9*sin(4*T+i),i);
  });
  incoming.forEach((t,i)=>{const [x,y]=targets[i%3];tracer(x-60,y+28,310,356,t<=time?time-t:-1,red)});
  shots.forEach((t,i)=>{const [x,y]=targets[Math.floor(i/2)];tracer(610,424,x,y,time-t,cyan)});
  if(time>=12&&time<12.7){
    const x=611+(time-12)*460;
    for(let i=0;i<15;i++)e('ffd480',x-32-i*10,431+sin(i)*6,4+i,{a:(15-i)/16});
    push(x,431);star(-30,0,34,G);p('dddade',-27,-11,14,-11,37,0,14,11,-27,11);
    p(orange,12,-10,35,0,12,10);pop()
  }
  targets.forEach(([x,y],i)=>blast(x,y,time-12.7-i*.065));
  // Resume the portal sequence on its original local timeline.
  T=time-7;
  if(T>=8){portal();king();hammer()}
  pop();
  if(T>17.45)title();
}
const dialog=document.querySelector('#ride-dialog'),watch=document.querySelector('#watch-ride');
const pause=document.querySelector('#ride-pause'),sound=document.querySelector('#ride-sound');
const meter=document.querySelector('#ride-progress'),clock=document.querySelector('#ride-time');
const duration=29;
let running=false,start=0,elapsed=0,raf,last=-1,ctx,master;
const cues=[...shots.map(t=>[t,870,115,.12]),...incoming.map(t=>[t,470,100,.2]),
  [1,830,690,.28],[1.24,1020,835,.32],[11.4,185,75,.28],[12,85,420,.69],
  [12.7,130,28,1.2],[12.81,88,32,1],[14.2,940,650,.13],[15,98,392,1.9],
  [18.65,480,55,2],[20.7,110,25,1.5],[22,55,82,1.6],[24.6,392,392,.4],[25,587,587,.76]];
function tone(a,b,d){
  if(!ctx||ctx.state!=='running')return;
  const o=ctx.createOscillator(),g=ctx.createGain(),now=ctx.currentTime;
  o.type=a<150?'triangle':'sawtooth';o.frequency.value=a;o.frequency.exponentialRampToValueAtTime(b,now+d);
  g.gain.value=.001;g.gain.linearRampToValueAtTime(a<150 ? .2 : .045,now+.012);g.gain.exponentialRampToValueAtTime(.001,now+d);
  o.connect(g).connect(master);o.start();o.stop(now+d)
}
function tick(now){
  if(!running)return;
  const t=Math.max(0,(now-start)/1000);
  if(t>=duration){dialog.close();return}
  if(Math.floor(t*24)!==last){
    if(ctx&&master.gain.value){
      for(const [at,a,b,d] of cues)if(at>elapsed&&at<=t)tone(a,b,d);
      if(Math.floor(t*3)!==Math.floor(elapsed*3)){const f=[73,110,147,110,65,98,130,98][Math.floor(t*3)%8];tone(f,f,.27)}
    }
    elapsed=t;last=Math.floor(t*24);frame(t);meter.value=t;
    clock.textContent='0:'+String(Math.floor(t)).padStart(2,'0')+' / 0:29'
  }
  raf=requestAnimationFrame(tick)
}
function show(){
  elapsed=0;last=-1;running=true;pause.textContent='Pause';
  dialog.showModal();document.documentElement.classList.add('riding');
  start=performance.now();raf=requestAnimationFrame(tick)
}
function toggle(){
  running=!running;pause.textContent=running?'Pause':'Resume';
  if(running){start=performance.now()-elapsed*1000;ctx?.resume();raf=requestAnimationFrame(tick)}
  else{cancelAnimationFrame(raf);ctx?.suspend()}
}
pause.onclick=toggle;
sound.onclick=()=>{
  if(!ctx){
    ctx=new AudioContext();master=ctx.createGain();master.connect(ctx.destination);master.gain.value=0
  }
  if(running)ctx.resume();master.gain.value=master.gain.value?0:.75;
  sound.textContent=master.gain.value?'Sound on':'Sound off';
};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&running)toggle()});
document.querySelector('#ride-skip').onclick=()=>dialog.close();
dialog.onclose=()=>{
  running=false;cancelAnimationFrame(raf);ctx?.close();ctx=null;
  sound.textContent='Sound off';document.documentElement.classList.remove('riding');
  watch.querySelector('strong').textContent='Replay intro';
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.querySelector('#top').animate([{opacity:.2,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:440});
};
frame(2.68,true);
document.querySelector('#ride-cover').getContext('2d').drawImage(stage,0,0);
watch.onclick=show;
try{
  if(!location.hash&&!sessionStorage.getItem('bbx-ride-v1')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    sessionStorage.setItem('bbx-ride-v1','1');show()
  }
}catch{/* Playback stays available if storage is blocked. */}
})();
