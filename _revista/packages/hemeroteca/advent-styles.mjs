export const stripStyles=`
.ad-strip{position:relative;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:.22rem 1.6rem;min-height:4.5rem;padding:.7rem 8rem;text-align:center;text-wrap:balance;line-height:1.28;text-decoration:none;color:#fff4dc;background:linear-gradient(100deg,#31070b,#760f29 47%,#39080f);border-bottom:2px solid #d5a35b}
.ad-strip:before,.ad-strip:after{content:'';position:absolute;inset-block:0;width:8rem;background:url('/marca/advent-salo.webp') no-repeat 0 40%/32rem auto;mask-image:linear-gradient(to right,#000 65%,transparent)}
.ad-strip:before{left:0}
.ad-strip:after{right:0;background-size:26rem auto;background-position:right 80%;mask-image:linear-gradient(to left,#000 70%,transparent)}
.ad-strip strong{font:bold clamp(1.13rem,1.7vw,1.38rem)/1.2 Georgia,serif}
.ad-strip span{font-weight:bold;text-decoration:underline;text-underline-offset:.2em;color:#ffdc91}
.ad-strip:hover span,.ad-strip:focus-visible span{color:white;text-decoration-thickness:2px}
.ad-strip:focus-visible{outline:3px solid #ffdc91;outline-offset:-4px}
@media(max-width:43rem){
  .ad-strip{padding-inline:1rem 5.5rem;flex-direction:column;text-align:left;align-items:start}
  .ad-strip:before{display:none}
  .ad-strip:after{width:5.5rem;background-position:right -1.35rem top 76%}
}
@media print{.ad-strip{display:none}}
`;

export const promoStyles=`
.ad-promo{display:block;position:relative;overflow:hidden;padding:1.55rem 1.15rem 1.2rem;background:linear-gradient(90deg,#28070afb 0%,#350913e8 40%,#35091300 81%),url('/marca/advent-salo.webp') right center/auto 100% no-repeat,#310a0d;color:#fff4d9;border-top:4px solid var(--accent);text-decoration:none}
.ad-promo strong{display:block;font:bold clamp(1.7rem,2.1vw,2.15rem)/1.01 Georgia,serif;letter-spacing:-.04em;max-width:67%;text-shadow:0 2px 6px #160306}
.ad-promo em{color:#ffdc91}.ad-promo>span{display:block;font-size:1rem;margin:1rem 0 .75rem;line-height:1.4;max-width:min(19ch,61%)}
.ad-promo b{display:inline-block;background:#ffdea6;color:#420c16;padding:.4rem .8rem;border-radius:.2rem}
.ad-promo:hover b{background:#fff4d9}
`;

export const adventStyles=`
.h-foot-grid{display:none}
/* La capçalera comparteix una línia amb el menú en aquest especial. */
@media screen{
 body>header{display:flex;align-items:center;justify-content:center;gap:3vw;padding:.55rem 2.5%;background:#100d10;border-bottom:2px solid var(--accent)}
 .h-brand,.h-nav{background:none}.h-brand{padding:0;flex:none}.h-brand img{width:clamp(10rem,16vw,14.5rem);filter:brightness(1.7)}
 .h-brand p{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}
 .h-nav{flex:1;max-width:70rem}.h-nav-inner{width:100%}.h-nav-list a{padding:.75rem .52rem;font-size:clamp(.77rem,1.05vw,.92rem)}
}
@media screen and (max-width:64rem){
 body>header{position:relative;padding:.7rem 0}.h-brand img{width:clamp(9.2rem,34vw,12rem)}
 .h-nav{display:none}.h-mobile{display:block;position:absolute;left:0;top:50%;transform:translateY(-50%);z-index:10;background:transparent;border:none;color:white}
 .h-mobile summary{display:flex;gap:.55rem;align-items:center;padding:.5rem 1rem;cursor:pointer;list-style:none;font-weight:bold}
 .h-mobile summary::-webkit-details-marker{display:none}
 .h-mobile .h-burger{display:block;width:1.25rem;height:.85rem;border-block:2px solid currentColor;position:relative}
 .h-mobile .h-burger:after{content:'';position:absolute;height:2px;inset:calc(50% - 1px) 0 auto;background:currentColor}
 .h-mobile nav{position:absolute;left:0;top:100%;background:#181519;width:min(22rem,100vw);max-height:75vh;overflow:auto;padding:.65rem 1.1rem}
 .h-mobile ul{list-style:none;padding:0}.h-mobile nav a{display:block;color:white;text-decoration:none;padding:.38em 0}
 .h-mobile nav .h-drop{display:block;position:static;background:none;padding:0 1rem;box-shadow:none}
}
@media screen and (max-width:27rem){.h-mobile summary{font-size:0}.h-mobile .h-burger{font-size:1rem}}
.advent{background:#20090b;color:#ffefda}
.ad-room{position:relative;isolation:isolate;width:min(100%,115rem);margin:auto;container-type:inline-size}
.ad-scene{position:relative;aspect-ratio:1.62;background:#3d0c0f url('/marca/advent-salo.webp') center/100% 100% no-repeat;overflow:hidden}
.ad-scene canvas{width:100%;height:100%;position:absolute;inset:0;pointer-events:none}
.ad-motion{position:absolute;bottom:2.1%;right:1.2%;width:2.6rem;height:2.6rem;border:1px solid #ffd79885;color:#ffedd2;border-radius:50%;background:#240a0ace;cursor:pointer}
.ad-motion:before{content:'';display:block;width:.26rem;height:.86rem;border-inline:3px solid;margin:auto}
.ad-motion[data-still]:before{width:0;height:0;border:.45rem solid transparent;border-left:.68rem solid currentColor;border-right:0;transform:translateX(10%)}
.ad-motion:hover{background:#740729}
.ad-intro{position:absolute;inset:0 18% 73%;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding-top:1.6cqw;color:#fff3dc;text-shadow:0 2px 8px #1c0305}
.ad-kicker{display:flex;align-items:center;gap:1em;font-size:clamp(.72rem,.93cqw,1.1rem);line-height:1.5;letter-spacing:.23em;text-transform:uppercase;font-weight:bold;color:#ffda90}
.ad-kicker:before,.ad-kicker:after{content:'✦';letter-spacing:0;font:1.08em Georgia,serif}
.ad-intro h1{font:bold 4.65cqw/.96 Georgia,'Times New Roman',serif;letter-spacing:-.045em;margin:.1em 0 .2em;text-wrap:balance}
.ad-intro em{display:block;font:italic 1em/1 Georgia,'Times New Roman',serif;letter-spacing:-.038em;color:#ffdc91}
.ad-tools{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:.35rem 1.2rem;line-height:1.35;font-size:clamp(.9rem,1.16cqw,1.3rem)}
.ad-tools a{color:#fff3da;text-decoration:none;font-weight:bold;display:inline-flex;align-items:center;gap:.6em}
.ad-tools a:after{content:'';width:.43em;height:.43em;border:solid #ffd28b;border-width:2px 2px 0 0;transform:rotate(45deg)}
.ad-tools a:hover{color:#ffda90;text-decoration:underline}
.ad-tools>span{color:#f7d8c6}
.advent :is(a,button,summary):focus-visible{outline:3px solid white;outline-offset:3px;z-index:5}
.ad-case{position:absolute;inset:27.5% 22.9% 17.5% 21.9%;padding:1.02cqw;border-radius:.65cqw;background:linear-gradient(130deg,#b46537,#783416 15%,#4b1f10 45%,#97411b 85%,#d87b3b);
 box-shadow:inset 0 0 0 1px #35130a,inset 0 .23cqw .13cqw #ffc37b9e,inset .26cqw 0 .19cqw #ffb36055,inset 0 -.3cqw .18cqw #3c1106,.2cqw .27cqw #5e290f,.22cqw .56cqw #371309,0 .95cqw 1cqw #1d0501d9,0 1.7cqw 2cqw #1905009c}
.ad-case:before{content:'';position:absolute;inset:.46cqw;border-radius:.25cqw;border:1px solid #f1b458a8;box-shadow:0 0 .19cqw #1e0800c7,inset 0 0 .3cqw #300c0491}
.ad-grid{position:relative;height:100%;background:#170806;box-shadow:0 0 0 1px #280c05,0 1px 3px #ffd27b}
.ad-door{position:absolute;top:var(--y);left:var(--x);width:var(--w);height:var(--h);isolation:isolate;container-type:size;display:grid;grid-template:minmax(0,1fr)/minmax(0,1fr);padding:clamp(1.5px,.15cqw,3px);color:#fff0c7;perspective:45rem;text-decoration:none;outline-offset:0}
.ad-door:before{content:'✦';position:absolute;inset:2px;display:grid;place-items:center;font-size:min(40cqmin,2rem);line-height:1;pointer-events:none;overflow:hidden;color:#ffe1a1;background:radial-gradient(ellipse at 42% 60%,#c3681d,#4b1409 49%,#120504 88%);z-index:-1}
.ad-leaf{position:relative;display:grid;place-items:center;pointer-events:none;transform-origin:1% 50%;transition:filter .3s;
 background-color:#7c1723;background-image:url('/marca/advent-portes.webp');background-repeat:no-repeat;
 background-size:300% 321%;background-position:var(--bx,0%) var(--by,0%);border-radius:3px;
 box-shadow:inset 0 1px 1px #ffdb978c,inset 0 -3px 4px #2c0f099c,0 2px 2px #100502;backface-visibility:hidden}
.ad-door:is([data-panel="1"],[data-panel="4"],[data-panel="7"]){--bx:50%}
.ad-door:is([data-panel="2"],[data-panel="5"],[data-panel="8"]){--bx:100%}
.ad-door:is([data-panel="3"],[data-panel="4"],[data-panel="5"]){--by:45.7%}
.ad-door:is([data-panel="6"],[data-panel="7"],[data-panel="8"]){--by:100%}
.ad-door:is([data-panel="6"],[data-panel="7"],[data-panel="8"]) .ad-leaf{background-size:300% 271%}
.ad-leaf strong{font:bold clamp(1.2rem,min(49cqw,55cqh),4.5rem)/1 Georgia,'Times New Roman',serif;letter-spacing:-.045em;text-shadow:0 .04em .04em #301002,0 1px .2em #2b0d01cc}
.ad-door:is([data-panel="1"],[data-panel="5"]){color:#71122a}
.ad-door:is([data-panel="1"],[data-panel="5"]) .ad-leaf{background-color:#ffe6bb}
.ad-door:is([data-panel="1"],[data-panel="5"]) strong{text-shadow:0 .035em 0 #fff8cc,0 -.025em 0 #4b0d11}
.ad-door[aria-current]{z-index:1}
.ad-door[aria-current] .ad-leaf{box-shadow:0 0 0 2px #ffdf86,0 0 1rem #ffad53,inset 0 0 .7rem #ffbc5099}
.ad-leaf b{position:absolute;top:0;left:50%;transform:translate(-50%,-22%);font:bold clamp(.53rem,min(13cqh,22cqw),.84rem)/1.38 Lato,sans-serif;letter-spacing:.065em;text-transform:uppercase;border-radius:.12rem;padding:0 .48em;background:#ffe2a1;color:#61122a;box-shadow:0 .12rem .25rem #290907b3}
span.ad-door .ad-leaf{filter:saturate(.6) brightness(.77)}
span.ad-door strong{transform:translateY(-13%);font-size:clamp(1.14rem,min(42cqw,43cqh),4rem)}
.ad-lock{position:absolute;bottom:13%;left:50%;transform:translateX(-50%);background:currentColor;width:.78em;height:.55em;border-radius:.08em;font-size:clamp(.52rem,13cqh,1rem)}
.ad-lock:before{content:'';position:absolute;bottom:75%;left:15%;width:42%;height:70%;border:.12em solid;border-radius:1em 1em 0 0}
.ad-door.seen .ad-leaf:after{content:'✓';position:absolute;right:9%;bottom:4%;font:bold clamp(.65rem,15cqh,1.1rem)/1.2 Lato,sans-serif}
a.ad-door.opening{z-index:3}a.ad-door.opening .ad-leaf{transition:none;transform:rotateY(-108deg)}
@media(hover:hover){
 a.ad-door:not(.opening):hover{z-index:2}
 a.ad-door:not(.opening):hover .ad-leaf{transition:transform .28s,filter .3s;transform:rotateY(-24deg);filter:brightness(1.15);box-shadow:.3rem .3rem .5rem #130200}
}
.advent>.h-wrap{display:flex;justify-content:center;align-items:baseline;gap:.4rem 1.7rem;flex-wrap:wrap;font-size:.98rem;padding:1.2rem 0 1.6rem}
.ad-guide{display:flex;justify-content:center;flex-wrap:wrap;gap:.4rem 1.7rem;line-height:1.55}
.ad-guide:has(details[open]){flex-basis:100%}
@media(max-width:50rem){
 .ad-scene{aspect-ratio:1.47}
 .ad-intro{inset:0 20% 11%;padding:0}
 .ad-kicker{font-size:clamp(.62rem,2cqw,.95rem);letter-spacing:.13em;gap:.55em}
 .ad-intro h1{font-size:7.8cqw;line-height:.98;margin:.14em 0 .3em}
 .ad-intro em{font-size:.87em;line-height:1.08}
 .ad-tools{flex-direction:column;font-size:clamp(.74rem,2.97cqw,1.02rem);gap:.22rem}
 .ad-motion{right:.3rem;bottom:.22rem;width:2rem;height:2rem}
 .ad-case{position:relative;inset:auto;margin:0 auto;width:min(96%,34rem);aspect-ratio:.62;padding:1.75cqw;border-radius:.9cqw}
 .ad-case:before{inset:.73cqw}
 .ad-room{padding-bottom:1.5rem;background:linear-gradient(#2c0c0c,#4e1415 35%,#28090a)}
 .ad-door{left:var(--mx);top:var(--my);width:var(--mw);height:var(--mh);padding:.34cqw}
 .ad-leaf{border-radius:2px}
 .advent>.h-wrap{display:block;padding:1rem 0 1.5rem}
 .ad-guide{display:block;margin-top:.7rem}
}
.ad-guide details[open]{flex-basis:100%}
.ad-guide details[open]>:not(summary){max-width:76ch}
.ad-guide ul{list-style:none;padding-left:0}
.ad-guide .ad-severity{padding:.15em .5em;background:#fffaf2;border-radius:.2em;margin-right:.45rem}
.ad-guide summary,.ad-guide a{color:#ffdc91}.ad-guide h3{margin:1rem 0 .4rem;font-size:1rem}
.ad-guide p{margin-top:.7rem}.ad-guide a:hover{color:white}
.ad-guide summary,.ad-day summary{font-weight:bold;cursor:pointer;padding:.3rem 0}
.ad-guide summary:focus-visible{outline-color:white}
.ad-guide ol,.ad-day ol{list-style:none;padding:0}
.ad-guide li,.ad-day li{margin:.45rem 0}
.ad-guide li b,.ad-day li b{margin-right:.35rem}
.ad-stories{max-width:51rem;margin:auto;overflow-wrap:anywhere}.ad-stories .ad-day{padding:2rem 1rem}
.ad-heading{display:flex;align-items:center;flex-wrap:wrap;gap:.15rem 1.3rem}
.ad-heading h2{color:var(--accent);font:700 clamp(1.4rem,3vw,2rem)/1.2 Lato,sans-serif;letter-spacing:-.025em}
.ad-heading .ad-severity{font-size:.98rem;line-height:1.4;gap:.45rem}
.ad-overview{padding:1rem 0 .85rem;font-size:1rem;line-height:1.5;color:#514846;border-bottom:1px solid #d5c7bd}
.ad-totals,.ad-facts,.ad-key,.ad-levels{display:flex;align-items:center;flex-wrap:wrap;gap:.3rem 1.1rem}
.ad-totals>strong,.ad-facts>strong{color:var(--ink)}.ad-facts{gap:.15rem .65rem}
.ad-facts span+span:before{content:'·';margin-right:.65rem;color:#847165}
.ad-key{justify-content:space-between;margin-top:.25rem;font-size:.95rem}
.ad-levels{gap:.25rem .8rem;font-variant-numeric:tabular-nums}
.ad-levels span{display:inline-flex;align-items:center;gap:.35rem}
.ad-levels span:before{content:'';border-radius:50%;width:.55em;height:.55em;background:var(--tone)}
.ad-day h4{font:bold clamp(1.45rem,3.2vw,2rem)/1.15 Georgia,serif;letter-spacing:-.025em}
.ad-day p{margin:.75rem 0;font-size:1.0625rem;line-height:1.55}
.ad-day article{padding:1.45rem 0;scroll-margin-top:1rem}
.ad-day article+article,.ad-day article+.ad-extra,.ad-day .ad-group+.ad-group{border-top:1px solid #d5c7bd}
.ad-note{background:#f6eadb;padding:1rem 1.25rem;margin:1.2rem 0;border-radius:.4rem}
.ad-note h3{font:bold 1.35rem/1.2 Georgia,serif}
.ad-note a{display:block;width:fit-content;margin-top:.5rem}
.ad-meta{display:flex;align-items:center;gap:.45rem .8rem;flex-wrap:wrap;font-size:.925rem;line-height:1.4;margin-bottom:.65rem}
.ad-meta .ad-ai{font-weight:bold;color:#59407b}
.ad-severity{display:inline-flex;align-items:center;gap:.35rem;font-weight:bold;color:var(--tone)}
.ad-s1{--tone:#415770;--fill:25%}.ad-s2{--tone:#805200;--fill:50%}
.ad-s3{--tone:#a43d15;--fill:75%}.ad-s4{--tone:#98002c;--fill:100%}
.ad-severity i{width:1.55rem;height:1rem;background:linear-gradient(to right,currentColor var(--fill),#d6ccc5 var(--fill));clip-path:polygon(0 100%,0 60%,18% 60%,18% 100%,27% 100%,27% 40%,45% 40%,45% 100%,54% 100%,54% 20%,72% 20%,72% 100%,81% 100%,81% 0,100% 0,100% 100%)}
.ad-sources{padding:0;list-style:none;font-size:.975rem;line-height:1.45}
.ad-sources b{font-size:.875rem;color:#61534f}
.ad-day details{font-size:1rem;line-height:1.48}
.ad-index summary,.ad-extra>summary{color:var(--accent);width:fit-content}
.ad-index summary:hover,.ad-extra>summary:hover,.ad-related summary:hover{text-decoration:underline;text-underline-offset:.18em}
.ad-index[open]{flex-basis:100%}.ad-index[open] summary{margin-bottom:.55rem}
.ad-index ol{margin:.5rem 0 1rem}
.ad-index .ad-severity{font-size:.875rem;margin-right:.4rem}
.ad-related{margin-top:.65rem}.ad-related summary{width:fit-content;color:var(--accent)}
#ad-reader{--gutter:clamp(1.1rem,4vw,3rem);color:#25212a;padding:0;border:0;border-top:.35rem solid var(--accent);border-radius:.75rem;container-type:inline-size;
  width:min(55rem,96vw);height:min(64rem,94vh);height:min(64rem,94dvh);max-width:none;max-height:none;overflow:hidden;
  overflow-wrap:anywhere;background:#fffaf2;box-shadow:0 1em 4em #0005}
#ad-reader[open]{display:grid;grid-template-rows:auto minmax(0,1fr) auto;grid-template-columns:minmax(0,1fr)}
#ad-reader::backdrop{background:#180508bd;transition:opacity .28s}
#ad-reader[data-phase=opening]::backdrop{animation:ad-dim .48s}
#ad-reader[data-phase=closing]::backdrop{opacity:0}
@keyframes ad-dim{0%,30%{opacity:0}100%{opacity:1}}
#ad-reader form{display:flex;align-items:center;justify-content:space-between;gap:.55rem;padding:.9rem calc(var(--gutter)*.6) .9rem var(--gutter);background:#f6ecde}
#ad-reader form button{display:grid;place-items:center;flex:none;cursor:pointer;width:2.75rem;height:2.75rem;padding:0;border:0;border-radius:50%;background:#30212a;color:white}
#ad-reader form button:before,#ad-reader form button:after{grid-area:1/1;content:'';width:1.3rem;height:2px;background:currentColor;transform:rotate(45deg)}
#ad-reader form button:after{transform:rotate(-45deg)}
#ad-reader form button:hover{background:var(--accent)}
#ad-reader .ad-content{position:relative;overflow:auto;overscroll-behavior:contain;padding:0 var(--gutter);scroll-padding-block:1rem;background:#fffaf2}
#ad-reader .ad-back,#ad-reader .ad-extra>summary{display:none}
#ad-reader nav{display:flex;justify-content:space-between;align-items:center;gap:.5rem;padding:.55rem var(--gutter);background:#f6ecde}
#ad-reader nav button,#ad-reader .ad-toggle:not([hidden]){display:flex;align-items:center;gap:.7em;border:0;cursor:pointer;min-height:2.75rem;font-weight:bold}
#ad-reader nav button{padding:.5rem 0;color:var(--accent);background:none}
#ad-reader nav button:after,#ad-reader .ad-toggle:after{content:'';width:.44em;height:.44em;border:solid currentColor;border-width:0 .13em .13em 0;transform:rotate(-45deg);margin:0 .14em 0 0;flex:none}
#ad-reader nav button:first-child:after{transform:rotate(135deg);margin:0 0 0 .14em;order:-1}
#ad-reader .ad-toggle{max-width:100%;margin:0 auto 1.35rem;background:var(--accent);color:white;line-height:1.3;text-wrap:balance;padding:.65em 1.15em;border-radius:.35rem}
#ad-reader .ad-toggle:after{transform:rotate(45deg);margin:0 .1em .2em 0}
#ad-reader .ad-toggle[aria-expanded=true]:after{transform:rotate(225deg);margin-bottom:-.2em}
#ad-reader .ad-toggle:hover{background:#80002c}
#ad-reader nav [data-step]:enabled:hover{text-decoration:underline;text-underline-offset:.18em}
#ad-reader nav button:disabled{color:#706563;cursor:default}
body:has(#ad-reader[open]){overflow:hidden}
@media(max-width:43rem){
 #ad-reader{height:97vh;height:97dvh}
 #ad-reader form{padding-block:.65rem}
 #ad-reader nav{padding:.35rem .8rem max(.35rem,env(safe-area-inset-bottom));gap:.2rem;font-size:clamp(.875rem,3.8vw,1rem)}
 #ad-reader nav button{gap:.45em}
 #ad-reader .ad-toggle{padding-inline:.75em;margin-bottom:1.15rem}
 .ad-heading .ad-severity{font-size:.9rem}
 .ad-overview{font-size:.94rem;padding-block:.65rem}
 .ad-facts{gap:.2rem .65rem}.ad-facts span+span:before{display:none}
 .ad-totals,.ad-key{gap:.2rem .9rem}.ad-levels{gap:.15rem .65rem}
 .ad-key{font-size:.92rem}.ad-day article{padding-block:1.15rem}
}
@container (max-width:23em){
 #ad-reader nav{padding-inline:.65rem;gap:.2rem;font-size:.875rem}
 #ad-reader nav button{gap:.4em}
}
@container (max-width:19em){
 #ad-reader nav [data-step]>span{display:none}
 #ad-reader nav button[data-step]{min-width:2rem;justify-content:center}
}
@container (max-width:16em){
 #ad-reader form{padding:.35rem .5rem;gap:.3rem}
 #ad-reader form button{width:17cqi;height:17cqi}
 #ad-reader form button:before,#ad-reader form button:after{width:9cqi}
 #ad-reader .ad-heading h2{font-size:8cqi}
 #ad-reader .ad-heading .ad-severity{font-size:6.5cqi}
 #ad-reader nav{padding-inline:1cqi;font-size:6.25cqi}
 #ad-reader nav button[data-step]{min-width:15cqi}
 #ad-reader nav button{min-height:17cqi}
}
@media(max-height:30rem){
 #ad-reader{height:98vh;height:98dvh}
 #ad-reader form,#ad-reader nav{padding-block:.15rem}
 .ad-heading h2{font-size:1.25rem}
}
@media(prefers-reduced-motion:reduce){.ad-leaf,#ad-reader[open],#ad-reader::backdrop{animation:none;transition:none;transform:none!important}}
@media print{
 .ad-scene canvas,.ad-case,.ad-motion,.ad-tools,.advent>.h-wrap,#ad-reader,.ad-back,.ad-index,.ad-guide,.ad-extra>summary,.ad-related{display:none!important}
 .ad-stories[hidden]{display:block}.ad-extra::details-content{content-visibility:visible;display:block}
 .ad-scene{aspect-ratio:auto;background:none}
 .ad-intro{position:static;text-shadow:none}.ad-room{padding:0;background:none}
 .advent,.ad-intro,.ad-intro em,.ad-intro .ad-kicker{color:#000;background:none}
}
`;
