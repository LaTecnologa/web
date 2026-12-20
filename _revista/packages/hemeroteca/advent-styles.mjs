export const promoStyles=`
.ad-promo{display:block;position:relative;overflow:hidden;padding:1.55rem 1.15rem 1.2rem;background:#0b3738;color:#fff4d9;border-top:5px solid #efbc57;text-decoration:none}
.ad-promo strong{display:block;font:bold clamp(1.7rem,2.1vw,2.15rem)/1.01 Georgia,serif;letter-spacing:-.04em;max-width:63%}
.ad-promo em{color:#fac962}.ad-promo>span:nth-child(3){display:block;font-size:1rem;margin:1rem 0 .75rem;line-height:1.4;max-width:22ch}
.ad-promo b{display:inline-block;background:#ffcd68;color:#142f30;padding:.4rem .8rem;border-radius:.2rem}
.ad-promo:hover b{background:#fff4d9}
.ad-baubles{position:absolute;right:4%;top:0;width:27%;height:8rem}
.ad-baubles i{position:absolute;left:45%;height:5.7rem;border-left:1px solid #e6d9bb}
.ad-baubles i:after{content:'';position:absolute;bottom:-1rem;left:-1rem;width:2rem;height:2rem;background:repeating-linear-gradient(45deg,#cd3948 0 6px,#fff0cf 6px 10px);border-radius:50%}
.ad-baubles i:first-child{left:10%;height:2.5rem}.ad-baubles i:first-child:after{background:#ffd06d}
.ad-baubles i:last-child{left:85%;height:1.6rem}.ad-baubles i:last-child:after{background:#74c9b0}
`;

export const adventStyles=`
.h-brand{padding:1.2rem}.h-brand img{width:24rem}.h-brand p{font-size:.875rem;margin-top:.5rem}
.advent{background-color:#0a3135;color:#ffefd2;padding:clamp(2rem,4vw,4rem) 0 2.5rem;
  background-image:radial-gradient(circle,#fff7df40 1px,transparent 1.6px),radial-gradient(circle,#fff7df29 1px,transparent 2px);
  background-size:87px 83px,131px 107px;background-position:10px 12px,41px 54px}
.advent .h-wrap{max-width:67rem}
.ad-intro,.ad-tools{display:flex;align-items:center;justify-content:space-between;gap:1.2rem}
.ad-intro h1{font:bold clamp(2.6rem,6.1vw,5.1rem)/.98 Georgia,serif;letter-spacing:-.055em;margin:.2em 0 .28em}
.ad-intro em{display:block;color:#ffcc69}
.ad-intro p{font-size:clamp(1rem,1.6vw,1.3rem)}
.ad-intro .ad-kicker{font:bold .9rem/1.5 Lato,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#b1e2cf}
.ad-kicker span{color:#ffcc69;margin:0 .4em}
.ad-tools{margin:2rem 0 1.3rem;padding-top:1.1rem;border-top:1px solid #93ccbe77}
.ad-tools a,#ad-reader nav button{border:0;border-radius:.25rem;padding:.56em 1em;text-decoration:none;cursor:pointer;background:#ffcc69;color:#092e30;font-weight:bold}
.ad-tools a:hover,#ad-reader nav button:enabled:hover{background:#ffe5a7}
.advent a:focus-visible{outline:3px solid white;outline-offset:4px;z-index:3}
.ad-note{font-size:1rem;line-height:1.55;max-width:68ch;color:#dbebe4;margin:2rem auto 0;text-align:center}
.ad-tio{position:relative;margin-right:2%;font-size:clamp(.65rem,1.52vw,1rem);width:19em;height:14em;flex:none;transform:rotate(3deg)}
.ad-tio:before{content:'';position:absolute;inset:auto 0 0 1.5em;height:1.2em;background:#092426;border-radius:50%}
.ad-log,.ad-quilt,.ad-face,.ad-hat,.ad-laptop,.ad-spark,.ad-tio b,.ad-tio i{position:absolute}
.ad-log{inset:4.7em 0 1.7em 5em;border-radius:0 40% 40% 0;background:repeating-linear-gradient(2deg,#ab5432 0 .4em,#713625 .43em .55em,#ab5432 .6em 1.2em);transform:rotate(-8deg)}
.ad-quilt{inset:3.75em 1.3em 3em 6em;transform:rotate(-8deg);border-radius:25% 44% 4% 5%;border-bottom:.5em dashed #ffda84;
  background:repeating-linear-gradient(90deg,transparent 0 1em,#6b20347a 1em 2em),repeating-linear-gradient(transparent 0 1em,#6b20347a 1em 2em),#e34042}
.ad-face{left:3em;top:3.65em;width:9em;height:9em;border-radius:50%;border:.48em solid #7f402b;background:radial-gradient(circle at 21% 60%,#fa9474 7%,transparent 8%),radial-gradient(circle at 77% 60%,#fa9474 7%,transparent 8%),#ffcc83;box-shadow:inset 0 0 0 .22em #e29252;transform:rotate(-10deg)}
.ad-face i{width:.68em;height:.94em;left:2.1em;top:3.35em;border-radius:60%;background:#102527;box-shadow:3.1em 0 #102527}
.ad-face b{width:1.35em;height:1em;top:4.3em;left:3.3em;border-radius:50%;background:#ca422b}
.ad-face:after{content:'';position:absolute;width:2em;height:.88em;top:5.15em;left:3em;border-bottom:.22em solid #49251c;border-radius:50%}
.ad-hat{top:.9em;left:2.5em;width:8.9em;height:5.2em;border-radius:5em 5em .4em .4em;border-bottom:1.25em solid #171d26;background:#eb4542;transform:rotate(-10deg)}
.ad-hat:after{content:'';position:absolute;right:-1.6em;top:-.25em;background:#eb4542;border-radius:4em 4em 1em 3em;width:6em;height:2.8em;transform:rotate(15deg);box-shadow:inset -1em -.4em #bf2c35}
.ad-laptop{background:#98d5c7;bottom:.4em;left:8.6em;width:9em;height:5.7em;border-radius:.5em .5em 0 0;transform:skewX(-11deg) rotate(-5deg);box-shadow:inset 0 .25em #e3f6d8}
.ad-laptop:after{content:'';position:absolute;bottom:-.3em;right:0;width:13em;height:.55em;background:#74ab9b;border-radius:0 0 .8em .8em}
.ad-spark{font:normal 2.1em/1 Georgia;color:#ffcd73;left:0;top:1.5em}.ad-spark:nth-child(2){left:7.8em;top:0}.ad-spark:nth-child(3){left:6.4em;top:.7em;font-size:2em}
.ad-grid{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:clamp(.55rem,1.25vw,1rem)}
.ad-door{--paper:#b82e40;--ink:#fff5da;--accent:#ffd377;--detail:#fff3dd;position:relative;isolation:isolate;display:grid;min-height:6.4rem;aspect-ratio:1/1.06;color:var(--ink);background:#051f22;border-radius:.4rem;perspective:34rem;text-decoration:none}
.ad-door:nth-child(4n+2){--paper:#ffe6bb;--ink:#173b39;--accent:#be2c38;--detail:#0b6b5b}
a.ad-door:nth-child(4n+3){--paper:#156458;--accent:#ffcf74}
.ad-door:nth-child(4n){--paper:#f6bf66;--ink:#3a2322;--accent:#952534;--detail:#103e3e}
.ad-door:nth-child(8n+5),.ad-door:nth-child(8n+8){--paper:#9ad5bd;--ink:#0b383a;--detail:#124240;--accent:#ad2431}
.ad-door:nth-child(8n+6){--paper:#9e2039;--ink:#fff5da;--accent:#ffd377;--detail:#fff3dd}
.ad-door:last-child{grid-column:span 2;aspect-ratio:auto}
.ad-leaf{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.65em;border-radius:inherit;background:var(--paper);box-shadow:inset 0 -3px #0002,0 .22em .4em #0003;transform-origin:left center;transition:transform .4s ease}
.ad-leaf:before{content:'';position:absolute;inset:5px;border:1.5px dashed currentColor;opacity:.55;border-left:0;border-radius:inherit}
.ad-leaf:after{content:'';position:absolute;right:0;top:calc(50% - .45em);width:.46em;height:.9em;background:#0a3135;border-radius:1em 0 0 1em}
.ad-leaf strong{font:bold clamp(2rem,3.8vw,3.25rem)/1 Georgia,serif;letter-spacing:-.045em}
.ad-door[aria-current]{outline:3px solid #ffdc7f;outline-offset:2px}
.ad-leaf b{position:absolute;top:-.4rem;line-height:1.26;transform:rotate(-4deg);font-size:.875rem;text-transform:uppercase;letter-spacing:.04em;border-radius:2px;padding:0 .6em;background:#ffde86;color:#142f30}
.ad-grid span.ad-door{--paper:#1f494b;--ink:#bed7ce;--accent:#8db7aa;--detail:#8db7aa}
span.ad-door .ad-leaf:before{opacity:.26}
.ad-door:before{content:'✦';position:absolute;z-index:-1;inset:0;display:grid;place-items:center;color:#ffcc69;font-size:2rem}
.ad-door.seen .ad-leaf{box-shadow:inset 0 0 0 3px #ffe0aa;filter:saturate(.6)}
.ad-door.seen:after{content:'✓';position:absolute;top:.25rem;right:.4rem;font:bold .94rem Lato;color:inherit}
@media (hover:hover){a.ad-door:hover .ad-leaf{transform:rotateY(-25deg)}}
a.ad-door.opening{z-index:2}a.ad-door.opening .ad-leaf{transform:rotateY(-114deg)}
.ad-leaf i,.ad-lock{position:relative;display:block;width:1.65em;height:1.65em;font-size:clamp(.8rem,1.35vw,1.2rem)}
.ad-leaf i:before,.ad-leaf i:after,.ad-lock:before,.ad-lock:after{content:'';position:absolute}
.ad-fir{background:var(--detail);clip-path:polygon(50% 0,85% 43%,68% 43%,94% 69%,75% 69%,100% 92%,57% 92%,57% 100%,43% 100%,43% 92%,0 92%,25% 69%,6% 69%,32% 43%,15% 43%)}
.ad-star{background:var(--accent);clip-path:polygon(50% 0,64% 34%,100% 37%,72% 61%,81% 100%,50% 78%,18% 100%,28% 61%,0 37%,36% 34%)}
.ad-parcel:before{inset:25% 0 0;background:linear-gradient(90deg,transparent 42%,var(--detail) 42% 58%,transparent 58%),linear-gradient(transparent 25%,var(--detail) 25% 38%,transparent 38%),var(--accent)}
.ad-parcel:after{width:40%;height:25%;left:29%;border-radius:50%;border:.15em solid var(--detail)}
.ad-ball:before{inset:14% 7% 0;border-radius:50%;background:repeating-linear-gradient(40deg,var(--detail) 0 .24em,var(--accent) .24em .44em)}
.ad-ball:after{inset:0 39% 80%;background:var(--detail)}
.ad-heart{background:var(--accent);clip-path:polygon(50% 24%,64% 9%,86% 9%,100% 24%,100% 47%,50% 94%,0 47%,0 24%,14% 9%,36% 9%)}
.ad-lock:before{inset:0 21% 18%;border:.2em solid var(--detail);border-radius:50% 50% 0 0}
.ad-lock:after{inset:39% 9% 0;border-radius:.15em;background:radial-gradient(circle,var(--paper) 12%,transparent 15%),var(--accent)}
.ad-laptop .ad-lock{--paper:#9ed8c5;--detail:#173c3e;--accent:#173c3e;left:3.6em;top:2em;font-size:1em}
.ad-candle:before{inset:44% 27% 0;background:var(--detail)}.ad-candle:after{inset:0 36% 65%;background:var(--accent);border-radius:80% 0 80% 80%;transform:rotate(-25deg)}
.ad-mail:before{inset:15% 0;background:var(--detail)}.ad-mail:after{inset:15% 0 30%;background:var(--accent);clip-path:polygon(0 0,100% 0,50% 90%)}
.ad-sock{transform:rotate(20deg)}.ad-sock:before{inset:0 18% 0 31%;background:var(--accent);border-top:.33em solid var(--detail)}
.ad-sock:after{inset:61% 18% 0 0;border-radius:1em 0 1em 1em;background:var(--accent);border-left:.45em solid var(--detail)}
.ad-stories,.ad-day{max-width:40rem;margin:auto}.ad-stories .ad-day{padding:2rem 1rem}
.ad-day h2{color:#9e2039;font-size:1.15rem;padding:.5rem 2.4rem .6rem 0}
.ad-day h3{font:bold clamp(1.65rem,3.3vw,2.2rem)/1.1 Georgia,serif;letter-spacing:-.03em}
.ad-day p,.ad-day article{margin:.85rem 0}.ad-day article+article{border-top:1px solid #c0b9a9;margin-top:1.5rem;padding-top:1.5rem}
.ad-day .ad-sources{font-size:.96rem;font-weight:bold}
#ad-reader{color:#112f32;padding:0;border:0;border-top:.45rem solid #c12d3c;border-radius:.55rem;width:min(38rem,94vw);max-height:88dvh;overflow:auto;overflow-wrap:anywhere;overscroll-behavior:contain;background:#fff9ed;box-shadow:0 1em 4em #0005}
#ad-reader[open]{animation:ad-unfold .3s .22s backwards}
#ad-reader::backdrop{background:#011819bb;animation:ad-dim .45s}
@keyframes ad-unfold{from{transform:translateY(1.5em) scale(.93);opacity:0}}
@keyframes ad-dim{from{background:transparent}}
#ad-reader form{position:sticky;top:.5rem;height:0;z-index:1}
#ad-reader form button{float:right;cursor:pointer;font:1.8rem/1 Lato;width:2.6rem;height:2.6rem;margin-right:.6rem;border:0;border-radius:50%;background:#103b3b;color:white}
#ad-reader .ad-day{padding:1rem clamp(1.2rem,4vw,2.25rem) .6rem}
#ad-reader .ad-back{display:none}
#ad-reader nav{display:flex;justify-content:space-between;gap:.5rem;padding:1rem clamp(1.2rem,4vw,2.25rem);background:#e5efdf}
#ad-reader nav button:disabled{background:transparent;color:#536861;cursor:default}
body:has(#ad-reader[open]){overflow:hidden}
@media(max-width:55rem){
 .ad-grid{grid-template-columns:repeat(6,minmax(0,1fr))}.ad-door:last-child{grid-column:span 6;min-height:5rem}.ad-door:last-child .ad-leaf{flex-direction:row}
 .ad-intro h1{font-size:5.9vw}
}
@media(max-width:43rem){
 .ad-intro{display:block;text-align:center}.ad-tio{margin:1rem auto 0;font-size:.55rem}
 .ad-intro h1{font-size:clamp(2rem,9.9vw,3.3rem)}.ad-intro .ad-kicker{font-size:.875rem;letter-spacing:.06em}
 .ad-tools{flex-direction:column;text-align:center;gap:.75rem;margin-top:1.3rem}
 .ad-grid{grid-template-columns:repeat(4,minmax(0,1fr))}.ad-door{aspect-ratio:auto;min-height:clamp(5.5rem,24vw,7.2rem)}
 .ad-leaf{gap:.42rem}.ad-door:last-child{grid-column:span 2;min-height:0}.ad-door:last-child .ad-leaf{flex-direction:column}
 .advent .h-wrap{width:calc(100% - 1.7rem)}.ad-note{text-align:left}
}
@media(prefers-reduced-motion:reduce){.ad-leaf,#ad-reader[open],#ad-reader::backdrop{animation:none;transition:none;transform:none!important}}
@media print{.ad-grid,.ad-tools,.ad-tio,#ad-reader,.ad-back{display:none!important}.ad-stories[hidden]{display:block}.advent,.ad-intro em,.ad-intro .ad-kicker,.ad-note{color:#000;background:none}}
`;
