// Velvet: satu file. Pages: simpan sebagai functions/_middleware.js. Worker: simpan sebagai worker.js.
// Butuh: binding KV bernama VIDEOS dan secret ADMIN_PASSWORD.
// Untuk paket "Tanpa iklan" (QRIS): secret PAYKITA_API_KEY (opsional PAYKITA_API_BASE, PASS_SECRET).
const INDEX = "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\">\n<meta name=\"referrer\" content=\"no-referrer\">\n<meta name=\"color-scheme\" content=\"light dark\">\n<title>Velvet</title>\n<style>\n:root{--bg:#f6f7fb;--surface:#fff;--text:#12141c;--muted:#5b6275;--line:#e3e6ef;--accent:#6d4aff;--accent2:#ff4a8d}\n@media (prefers-color-scheme:dark){:root{--bg:#0d0f16;--surface:#171a24;--text:#f1f3fa;--muted:#9aa2b8;--line:#272b3a}}\n*{box-sizing:border-box}\nbody{margin:0;background:var(--bg);color:var(--text);font:16px/1.55 system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif}\n.wrap{max-width:1100px;margin:0 auto;padding:0 16px}\nheader{position:sticky;top:0;z-index:5;background:var(--bg);border-bottom:1px solid var(--line)}\nheader .wrap{display:flex;align-items:center;justify-content:space-between;height:60px}\n.logo{font-weight:800;font-size:20px;letter-spacing:-.02em}\n#nm{background:linear-gradient(90deg,var(--accent),var(--accent2));-webkit-background-clip:text;background-clip:text;color:transparent}\n.age{font-style:normal;font-size:12px;font-weight:700;border:1.5px solid var(--accent2);color:var(--accent2);border-radius:6px;padding:1px 6px;vertical-align:middle;margin-left:4px}\nnav a{color:var(--muted);text-decoration:none;margin-left:16px;font-size:14px}\n.btn{display:inline-block;border:0;border-radius:10px;padding:11px 18px;font:600 15px system-ui,sans-serif;cursor:pointer;color:#fff;background:linear-gradient(90deg,var(--accent),var(--accent2));text-decoration:none}\n.btn.ghost{background:transparent;color:var(--text);border:1px solid var(--line)}\n.hero{padding:44px 0 20px}\n.hero h1{font-size:clamp(30px,7vw,52px);line-height:1.1;margin:0 0 12px;letter-spacing:-.03em}\n.hero p{color:var(--muted);max-width:560px;margin:0 0 20px}\n.row{display:flex;gap:10px;flex-wrap:wrap}\nh2{font-size:24px;margin:30px 0 14px;letter-spacing:-.02em}\n.chips{display:flex;gap:8px;overflow-x:auto;padding-bottom:6px}\n.chip{flex:none;border:1px solid var(--line);background:var(--surface);color:var(--text);border-radius:999px;padding:7px 14px;font-size:14px;cursor:pointer}\n.chip[aria-pressed=\"true\"]{background:var(--accent);border-color:var(--accent);color:#fff}\n.grid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-top:14px}\n@media (min-width:760px){.grid{grid-template-columns:repeat(3,1fr);gap:16px}}\n.card{display:block;background:var(--surface);border:1px solid var(--line);border-radius:14px;overflow:hidden;text-decoration:none;color:inherit}\n.thumb{position:relative;aspect-ratio:16/9;display:flex;align-items:flex-end;justify-content:flex-end;padding:10px;color:#fff;font-size:12px;font-weight:600}\n.ti{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\n.thumb b{position:relative;z-index:1;background:rgba(0,0,0,.55);border-radius:6px;padding:2px 7px}\n.thumb b.lock{background:var(--accent2);margin-right:auto}\n.meta{padding:12px 14px 14px}\n.meta h3{margin:0 0 2px;font-size:16px}\n.meta small{color:var(--muted)}\n.adbox{margin:24px 0;text-align:center;overflow:hidden}\n.adbox::before{content:\"Iklan\";display:block;font-size:11px;color:var(--muted);margin-bottom:4px}\n.adbox img{max-width:100%;border-radius:10px}\n.plans{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px}\n.plan{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:22px}\n.plan.pop{border:2px solid var(--accent)}\n.plan h3{margin:0}\n.price{font-size:30px;font-weight:800;margin:8px 0}\n.price small{font-size:14px;font-weight:400;color:var(--muted)}\n.plan ul{padding-left:18px;color:var(--muted);margin:10px 0 18px}\n.plan .btn{width:100%;text-align:center}\nfooter{margin-top:48px;padding:24px 0;border-top:1px solid var(--line);color:var(--muted);font-size:13px}\n#watch{padding:18px 0 8px}\n.player{background:#000;border-radius:14px;margin:14px 0;display:flex;align-items:center;justify-content:center;min-height:120px;color:#cfd3e0;text-align:center;font-size:14px;overflow:hidden}\n.player:not(:has(video)){padding:16px}\n.player video{display:block;width:100%;height:auto;max-height:80vh;background:#000}\n.player p{margin:0 0 12px}\n#watch h2{margin:8px 0 2px}\n#dsc{color:var(--muted);white-space:pre-line}\n.player{position:relative}\n.player.cov{aspect-ratio:16/9;min-height:0;padding:0;display:block}\n.cvr{position:absolute;inset:0;width:100%;height:100%;border:0;padding:0;cursor:pointer;background:#000 center/cover no-repeat;display:flex;align-items:center;justify-content:center}\n.cvr i{width:68px;height:68px;border-radius:50%;background:linear-gradient(90deg,var(--accent),var(--accent2));display:flex;align-items:center;justify-content:center}\n.cvr i::after{content:\"\";margin-left:5px;border-left:20px solid #fff;border-top:12px solid transparent;border-bottom:12px solid transparent}\n.cvr.ld i{opacity:.5}\n.adv{position:absolute;inset:0;z-index:3;background:#000}\n.player .adv video{width:100%;height:100%;max-height:none;object-fit:contain;background:#000}\n.adv .tag{position:absolute;left:10px;top:10px;background:rgba(0,0,0,.6);color:#fff;font-size:12px;padding:3px 8px;border-radius:6px}\n.adv .skip{position:absolute;right:10px;bottom:12px;background:rgba(0,0,0,.7);color:#fff;border:1px solid rgba(255,255,255,.4);border-radius:8px;padding:8px 14px;font:600 13px system-ui,sans-serif}\n.adv .skip:disabled{opacity:.7}\n#katalog{scroll-margin-top:70px}\n.pager{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:22px 0 0}\n.pager button{min-width:40px;height:40px;padding:0 10px;border:1px solid var(--line);background:var(--surface);color:var(--text);border-radius:10px;font:600 14px system-ui,sans-serif;cursor:pointer}\n.pager button[aria-current=\"page\"]{background:linear-gradient(90deg,var(--accent),var(--accent2));border-color:transparent;color:#fff}\n.pager button:disabled{opacity:.4;cursor:default}\n.pager span{align-self:center;color:var(--muted);padding:0 2px}\n.player.emb{padding:0;display:block;aspect-ratio:16/9;min-height:0}\n.player iframe{width:100%;height:100%;border:0;display:block}\n#passbar{position:sticky;top:60px;z-index:4;background:linear-gradient(90deg,var(--accent),var(--accent2));color:#fff;font-size:14px;font-weight:600;text-align:center;padding:7px 12px}\n.ov{position:fixed;inset:0;z-index:50;background:rgba(8,10,16,.65);display:flex;align-items:center;justify-content:center;padding:16px}\n.ov[hidden]{display:none}\n.mdl{background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:22px;max-width:360px;width:100%;text-align:center;max-height:94vh;overflow:auto}\n.mdl h3{margin:0 0 4px}.mdl .sub{color:var(--muted);font-size:14px;margin:0 0 12px}\n#qr{background:#fff;border-radius:12px;padding:12px;display:inline-block;min-width:120px;min-height:80px;color:#333}\n#qr canvas,#qr img{display:block;max-width:100%;height:auto}\n.mdl .row{justify-content:center;margin-top:10px}\n#gate{z-index:100;background:var(--bg)}#gate .mdl{max-width:380px;padding:28px 24px}#gate .big{display:inline-grid;place-items:center;width:64px;height:64px;border-radius:50%;background:linear-gradient(135deg,var(--accent),var(--accent2));color:#fff;font-weight:800;font-size:22px;margin-bottom:14px}#gate .row{gap:10px;flex-wrap:wrap}#gate button{border:0;border-radius:12px;padding:12px 20px;font-weight:700;font-size:15px;cursor:pointer;font-family:inherit}#gate .yes{background:linear-gradient(135deg,var(--accent),var(--accent2));color:#fff}#gate .no{background:var(--bg);color:var(--text);border:1px solid var(--line)}\n.st{font-size:14px;color:var(--muted);margin:10px 0 0}.st.err{color:#e5484d}\n</style>\n</head>\n<body>\n<header><div class=\"wrap\">\n<div class=\"logo\"><span id=\"nm\">Velvet</span><em class=\"age\" id=\"age\">18+</em></div>\n<nav><a href=\"#katalog\">Kategori</a><a href=\"#paket\">Paket</a></nav>\n</div></header>\n<div id=\"passbar\" hidden></div>\n<main class=\"wrap\">\n<div id=\"home\">\n<section class=\"hero\"><h1 id=\"ht\"></h1><p id=\"hp\" style=\"display:none\"></p>\n<div class=\"row\"><a class=\"btn\" href=\"#katalog\">Mulai Nonton</a><a class=\"btn ghost\" href=\"#paket\">Lihat Paket</a></div>\n<div class=\"row\" id=\"soc\" style=\"margin-top:10px\"></div></section>\n<div class=\"adbox\" id=\"adTop\" hidden></div>\n<section id=\"katalog\"><h2>Kategori</h2>\n<div class=\"chips\" id=\"chips\"></div>\n<div class=\"grid\" id=\"grid\"></div>\n<nav class=\"pager\" id=\"pager\" aria-label=\"Halaman\"></nav>\n<div class=\"adbox\" id=\"adGrid\" hidden></div>\n</section>\n<section id=\"paket\"><h2>Pilih paket</h2>\n<div class=\"plans\">\n<div class=\"plan\"><h3>Gratis</h3><div class=\"price\">Rp0</div>\n<ul><li>Semua video bisa ditonton</li><li>Diselingi iklan</li></ul>\n<a class=\"btn ghost\" href=\"#katalog\">Mulai nonton</a></div>\n<div class=\"plan pop\" id=\"pl2\"><h3>Tanpa iklan</h3><div class=\"price\"><span id=\"pr\"></span><small> <span id=\"ph\"></span></small></div>\n<ul><li>Semua iklan disembunyikan</li><li>Aktif <span id=\"ph2\"></span>, dihitung sejak pembayaran berhasil</li><li>Ada hitung mundur sisa waktu</li><li>Bayar pakai QRIS</li></ul>\n<button class=\"btn\" id=\"buy\">Beli tanpa iklan</button></div>\n</div></section>\n</div>\n<section id=\"watch\" hidden>\n<button class=\"btn ghost\" id=\"back\">← Kembali ke kategori</button>\n<div class=\"player\" id=\"player\"></div>\n<h2 id=\"dt\"></h2><small id=\"dm\"></small><p id=\"dsc\"></p>\n<div class=\"adbox\" id=\"adPlayer\" hidden></div>\n</section>\n</main>\n<footer><div class=\"wrap\">© <span id=\"fn\"></span>. <span id=\"ft\"></span></div></footer>\n<div class=\"ov\" id=\"gate\"><div class=\"mdl\" id=\"gbox\"><div class=\"big\">18+</div><h3 id=\"gt\">Khusus dewasa</h3><p class=\"sub\" id=\"gp\">Situs ini berisi konten dewasa. Dengan melanjutkan, kamu menyatakan sudah berusia minimal 18 tahun dan berhak mengakses konten tersebut di wilayahmu.</p><div class=\"row\"><button class=\"yes\" id=\"g18y\">Saya 18 tahun ke atas</button><button class=\"no\" id=\"g18n\">Keluar</button></div></div></div>\n<div class=\"ov\" id=\"payov\" hidden><div class=\"mdl\">\n<h3>Bayar dengan QRIS</h3><p class=\"sub\" id=\"pmS\"></p>\n<div id=\"qr\"></div>\n<p class=\"st\" id=\"pmTm\"></p>\n<p class=\"st\" id=\"pmSt\">Menyiapkan QR…</p>\n<div class=\"row\"><button class=\"btn ghost\" id=\"pmDl\">Simpan QR</button><button class=\"btn\" id=\"pmChk\">Cek pembayaran</button></div>\n<div class=\"row\"><button class=\"btn ghost\" id=\"pmX\">Tutup</button></div>\n</div></div>\n<script src=\"https://cdn.jsdelivr.net/npm/hls.js@1.4.14/dist/hls.min.js\"></script>\n<script>\nconst $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>\"']/g,c=>({\"&\":\"&amp;\",\"<\":\"&lt;\",\">\":\"&gt;\",'\"':\"&quot;\",\"'\":\"&#39;\"}[c]));\nlet V=[],SH=[],S={ads:{}},cat=\"Umum\",hls=null,PASS=null,off=0;\nconst shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};\nconst fmtD=s=>{s=Math.round(s);if(!(s>0))return\"\";const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=String(s%60).padStart(2,\"0\");return h?h+\":\"+String(m).padStart(2,\"0\")+\":\"+x:m+\":\"+x};\nconst PUT=/^https?:\\/\\/([^\\/]*pu(?:ta|te)rin\\.(?:biz|xyz|com))\\/(?:e|v|d)\\/([\\w-]+)/i;\nconst rp=n=>\"Rp\"+Number(n||0).toLocaleString(\"id-ID\"),hrs=n=>Number(n||0).toLocaleString(\"id-ID\")+\" jam\";\nconst clock=ms=>{ms=Math.max(0,Math.floor(ms/1000));return[Math.floor(ms/3600),Math.floor(ms%3600/60),ms%60].map(x=>String(x).padStart(2,\"0\")).join(\":\")};\nconst LS={get(k){try{return localStorage.getItem(k)||\"\"}catch{return\"\"}},set(k,v){try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch{}}};\nfunction ad(el,a){el.innerHTML=\"\";el.hidden=true;if(PASS||!a||!a.on)return;\nif(a.type===\"code\"){if(!a.code)return;el.appendChild(document.createRange().createContextualFragment(a.code))}\nelse{if(!a.img)return;const l=document.createElement(\"a\");if(a.link){l.href=a.link;l.target=\"_blank\";l.rel=\"noopener sponsored nofollow\"}\nconst i=document.createElement(\"img\");i.src=a.img;i.alt=a.alt||\"Iklan\";l.appendChild(i);el.appendChild(l)}\nel.hidden=false}\nfunction site(){document.title=S.name;$(\"#nm\").textContent=S.name;$(\"#fn\").textContent=S.name;$(\"#age\").hidden=!S.badge18;\n$(\"#ht\").textContent=S.heroT;$(\"#hp\").textContent=S.heroP;$(\"#ft\").textContent=S.footer;\n$(\"#pr\").textContent=rp(S.adfreePrice);$(\"#ph\").textContent=\"/ \"+hrs(S.adfreeHours);$(\"#ph2\").textContent=hrs(S.adfreeHours);\n$(\"#pl2\").hidden=S.adfreeOn===false;\n{const b=$(\"#buy\");b.disabled=!S.payReady||!!PASS;b.textContent=PASS?\"Sedang aktif\":S.payReady?\"Beli tanpa iklan\":\"Pembayaran belum aktif\"}\n{const so=$(\"#soc\");so.innerHTML=\"\";[[\"tg\",\"Telegram\",\"#229ED9\"],[\"wa\",\"WhatsApp\",\"#25D366\"]].forEach(([k,n,c])=>{if(!S[k])return;const a=document.createElement(\"a\");a.className=\"btn\";a.style.background=c;a.href=S[k];a.target=\"_blank\";a.rel=\"noopener\";a.textContent=n;so.appendChild(a)})}ad($(\"#adTop\"),(S.ads||{}).top);ad($(\"#adGrid\"),(S.ads||{}).grid)}\nconst catList=()=>{const a=[...new Set(V.map(v=>v.c))];return a.includes(\"Umum\")?[\"Umum\",...a.filter(c=>c!==\"Umum\")]:a};\nconst mix=(L,names)=>{L=[...L];for(const n of names||[]){const ix=[];L.forEach((v,i)=>{if(v.c===n)ix.push(i)});const it=shuf(ix.map(i=>L[i]));ix.forEach((p,k)=>L[p]=it[k])}return L};\nfunction chips(){const cs=catList();if(!cs.includes(cat))cat=cs[0]||\"\";\n$(\"#chips\").innerHTML=cs.map(c=>`<button class=\"chip\" aria-pressed=\"${c===cat}\" data-c=\"${esc(c)}\">${esc(c)}</button>`).join(\"\");\ndocument.querySelectorAll(\".chip\").forEach(b=>b.onclick=()=>{cat=b.dataset.c;pg=1;chips();grid()})}\nfunction grid(){const L=SH.filter(v=>v.c===cat),N=Math.max(1,Math.ceil(L.length/PER));if(pg>N)pg=N;\n$(\"#grid\").innerHTML=L.slice((pg-1)*PER,pg*PER).map(v=>`<a class=\"card\" href=\"#tonton-${esc(v.id)}\"><div class=\"thumb\" style=\"background:linear-gradient(135deg,${v.g[0]},${v.g[1]})\">${v.thumb?`<img class=\"ti\" loading=\"lazy\" src=\"${esc(v.thumb)}\" alt=\"\">`:\"\"}${v.d?`<b>${esc(v.d)}</b>`:\"\"}</div><div class=\"meta\"><h3>${esc(v.t)}</h3></div></a>`).join(\"\")||\"<p>Belum ada video.</p>\";pager(N)}\nconst PER=12;let pg=1;\nfunction pager(N){const el=$(\"#pager\");if(N<=1){el.innerHTML=\"\";return}\nconst set=new Set([1,N,pg-1,pg,pg+1]);if(pg<=2){set.add(2);set.add(3)}if(pg>=N-1){set.add(N-1);set.add(N-2)}\nconst ns=[...set].filter(n=>n>=1&&n<=N).sort((a,b)=>a-b);\nlet h='<button data-p=\"'+(pg-1)+'\"'+(pg<=1?\" disabled\":\"\")+' aria-label=\"Sebelumnya\">\\u2039</button>',last=0;\nfor(const n of ns){if(n-last>1)h+=\"<span>\\u2026</span>\";h+='<button data-p=\"'+n+'\"'+(n===pg?' aria-current=\"page\"':\"\")+\">\"+n+\"</button>\";last=n}\nh+='<button data-p=\"'+(pg+1)+'\"'+(pg>=N?\" disabled\":\"\")+' aria-label=\"Berikutnya\">\\u203a</button>';el.innerHTML=h}\n$(\"#pager\").onclick=e=>{const b=e.target.closest(\"button[data-p]\");if(!b||b.disabled)return;pg=+b.dataset.p;grid();$(\"#katalog\").scrollIntoView()};\n\nfunction attachMain(p,v,mid,auto){p.innerHTML=\"\";p.classList.remove(\"emb\");const url=v.src,pm=PUT.exec(url);\nif(pm){p.classList.add(\"emb\");const f=document.createElement(\"iframe\");f.src=\"https://\"+pm[1]+\"/e/\"+pm[2];f.allow=\"autoplay; fullscreen; encrypted-media; picture-in-picture\";f.setAttribute(\"allowfullscreen\",\"\");p.appendChild(f);return}\nconst el=document.createElement(\"video\");el.controls=true;el.playsInline=true;if(v.thumb)el.poster=v.thumb;p.appendChild(el);\nel.onloadedmetadata=()=>{if(!v.d&&isFinite(el.duration)&&el.duration>0){v.d=fmtD(el.duration);$(\"#dm\").textContent=[v.c,v.d].filter(Boolean).join(\" \\u00b7 \")}};\nconst fail=()=>{p.innerHTML='<div><p>Video gagal dimuat.</p><a class=\"btn\" target=\"_blank\" rel=\"noopener\" href=\"'+esc(url)+'\">Buka link asli</a></div>'};\nif(/\\.m3u8(\\?|$)/i.test(url)&&!el.canPlayType(\"application/vnd.apple.mpegurl\")){\nif(window.Hls&&Hls.isSupported()){hls=new Hls();hls.loadSource(url);hls.attachMedia(el);hls.on(Hls.Events.ERROR,(e,d)=>{if(d.fatal)fail()})}\nelse p.textContent=\"Browser ini tidak mendukung HLS.\"}\nelse{el.src=url;el.onerror=fail}\nif(mid)midHook(p,el);if(auto)el.play().catch(()=>{})}\n/* ---- Iklan video VAST (pre-roll & mid-roll) ---- */\nconst VA={tok:0};\nfunction vastOn(k){const v=S.vast||{};return !PASS&&!!v[k+\"On\"]&&!!v[k+\"Url\"]}\nconst vTxt=async u=>{try{const r=await fetch(u.replace(/\\[CACHEBUSTER\\]|%5BCACHEBUSTER%5D|\\{cb\\}/gi,Date.now()).replace(/\\[TIMESTAMP\\]|%5BTIMESTAMP%5D/gi,encodeURIComponent(new Date().toISOString())),{cache:\"no-store\",signal:AbortSignal.timeout(7000)});return r.ok?await r.text():\"\"}catch{return\"\"}};\nasync function vastLoad(slot){\nconst R={media:[],imp:[],err:[],ev:{},click:\"\",clk:[]};\nlet txt=await vTxt(S.vast[slot+\"Url\"]);\nif(!/<VAST/i.test(txt)){try{const r=await fetch(\"/api/vast?slot=\"+slot,{cache:\"no-store\",signal:AbortSignal.timeout(8000)});txt=r.ok?await r.text():\"\"}catch{txt=\"\"}}\nfor(let d=0;d<4;d++){\nif(!/<VAST/i.test(txt))return null;\nconst doc=new DOMParser().parseFromString(txt,\"text/xml\");\nif(doc.getElementsByTagName(\"parsererror\").length)return null;\nconst tx=n=>(n.textContent||\"\").trim(),all=t=>[...doc.getElementsByTagName(t)];\nall(\"Impression\").forEach(n=>tx(n)&&R.imp.push(tx(n)));\nall(\"Error\").forEach(n=>tx(n)&&R.err.push(tx(n)));\nall(\"Tracking\").forEach(n=>{const e=n.getAttribute(\"event\"),u=tx(n);if(e&&u)(R.ev[e]=R.ev[e]||[]).push(u)});\nall(\"ClickTracking\").forEach(n=>tx(n)&&R.clk.push(tx(n)));\nif(!R.click){const c=all(\"ClickThrough\")[0];if(c&&/^https?:\\/\\//.test(tx(c)))R.click=tx(c)}\nall(\"MediaFile\").forEach(n=>{const u=tx(n),t=(n.getAttribute(\"type\")||\"\").toLowerCase();if(/^https:\\/\\//.test(u)&&/^video\\/(mp4|webm)/.test(t))R.media.push({u,w:+n.getAttribute(\"width\")||0})});\nconst w=all(\"VASTAdTagURI\")[0];\nif(w&&!R.media.length){const nu=tx(w);if(!/^https:\\/\\//.test(nu))return null;txt=await vTxt(nu);continue}\nbreak}\nif(!R.media.length)return null;\nR.media.sort((a,b)=>Math.abs(a.w-640)-Math.abs(b.w-640));\nreturn R}\nconst vl=slot=>vastLoad(slot).catch(()=>null);\nconst wait=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(()=>r(null),ms))]);\nfunction playAd(p,R){return new Promise(res=>{\nconst tok=VA.tok,fired={},ping=u=>{try{new Image().src=u.replace(/^http:/i,\"https:\").replace(/\\[ERRORCODE\\]/g,\"900\").replace(/\\[CACHEBUSTER\\]/gi,Date.now())}catch{}};\nconst fire=n=>{if(fired[n])return;fired[n]=1;(R.ev[n]||[]).forEach(ping)};\nconst box=document.createElement(\"div\");box.className=\"adv\";\nconst v=document.createElement(\"video\");v.playsInline=true;v.setAttribute(\"playsinline\",\"\");v.preload=\"auto\";v.src=R.media[0].u;\nconst tag=document.createElement(\"span\");tag.className=\"tag\";tag.textContent=\"Iklan\";\nconst sk=document.createElement(\"button\");sk.className=\"skip\";sk.type=\"button\";sk.hidden=true;\nbox.append(v,tag,sk);p.appendChild(box);\nconst lim=Number((S.vast||{}).skipAfter)||0;let started=false,fin=false,wd=0;\nconst end=ok=>{if(fin)return;fin=true;clearTimeout(wd);v.pause();v.removeAttribute(\"src\");v.load();box.remove();if(!ok)R.err.forEach(ping);res(ok)};\nwd=setTimeout(()=>{if(!started)end(false)},9000);\nv.onerror=()=>end(false);\nv.onplaying=()=>{if(started)return;started=true;clearTimeout(wd);R.imp.forEach(ping);fire(\"start\");fire(\"creativeView\")};\nv.ontimeupdate=()=>{if(tok!==VA.tok){end(true);return}\nconst d=v.duration,t=v.currentTime;if(!(d>0))return;\ntag.textContent=\"Iklan \\u00b7 \"+Math.max(0,Math.ceil(d-t))+\" dtk\";\nconst q=t/d;if(q>=.25)fire(\"firstQuartile\");if(q>=.5)fire(\"midpoint\");if(q>=.75)fire(\"thirdQuartile\");\nif(lim>0){sk.hidden=false;const w=Math.ceil(lim-t);if(w>0){sk.disabled=true;sk.textContent=\"Lewati dalam \"+w}else{sk.disabled=false;sk.textContent=\"Lewati \\u203a\"}}};\nv.onended=()=>{fire(\"complete\");end(true)};\nsk.onclick=()=>{if(sk.disabled)return;fire(\"skip\");end(true)};\nv.onclick=()=>{if(R.click){R.clk.forEach(ping);window.open(R.click,\"_blank\",\"noopener\")}};\nv.play().catch(()=>{v.muted=true;v.play().catch(()=>end(false))})})}\nfunction midHook(p,el){if(!vastOn(\"mid\"))return;const tok=VA.tok,at=Number(S.vast.midAt)||60;let pend=null,fired=false;\nconst prep=()=>{if(!pend)pend=vl(\"mid\")};\nel.addEventListener(\"timeupdate\",async()=>{if(fired||tok!==VA.tok)return;const t=el.currentTime;\nif(t>=at-10)prep();if(t<at)return;\nfired=true;prep();\nif(document.fullscreenElement)try{await document.exitFullscreen()}catch{}\nif(el.webkitDisplayingFullscreen)try{el.webkitExitFullscreen()}catch{}\nel.pause();\nconst R=await wait(pend,4000);\nif(R&&tok===VA.tok)await playAd(p,R);\nif(tok===VA.tok)el.play().catch(()=>{})})}\nfunction attach(p,v){\nconst iframe=PUT.test(v.src),pre=vastOn(\"pre\"),mid=vastOn(\"mid\")&&!iframe;\nif(!pre)return attachMain(p,v,mid,false);\np.innerHTML=\"\";p.classList.remove(\"emb\");p.classList.add(\"cov\");\nconst tok=VA.tok,pend=vl(\"pre\"),b=document.createElement(\"button\");b.type=\"button\";b.className=\"cvr\";b.setAttribute(\"aria-label\",\"Putar video\");\nif(v.thumb)b.style.backgroundImage=\"url(\"+JSON.stringify(v.thumb)+\")\";\nb.appendChild(document.createElement(\"i\"));\nb.onclick=async()=>{if(b.classList.contains(\"ld\"))return;b.classList.add(\"ld\");\nconst R=await wait(pend,6000);\nif(tok!==VA.tok)return;\nif(R)await playAd(p,R);\nif(tok!==VA.tok)return;\np.classList.remove(\"cov\");attachMain(p,v,mid,!iframe)};\np.appendChild(b)}\n\nfunction route(){VA.tok++;const m=/^#tonton-([\\w-]+)$/.exec(location.hash),v=m?V.find(x=>x.id===m[1]):null;\nif(hls){hls.destroy();hls=null}const p=$(\"#player\");p.innerHTML=\"\";p.classList.remove(\"emb\",\"cov\");\n$(\"#home\").hidden=!!v;$(\"#watch\").hidden=!v;\nif(!v){ad($(\"#adPlayer\"),null);const t=document.getElementById(location.hash.slice(1));if(t)t.scrollIntoView();return}\n$(\"#dt\").textContent=v.t;$(\"#dm\").textContent=[v.c,v.d].filter(Boolean).join(\" \\u00b7 \");$(\"#dsc\").textContent=v.desc||\"\";\nif(!v.src)p.textContent=\"Video belum tersedia.\";else attach(p,v);\nad($(\"#adPlayer\"),(S.ads||{}).player);window.scrollTo(0,0)}\n$(\"#back\").onclick=()=>{location.hash=\"katalog\"};\nwindow.addEventListener(\"hashchange\",route);\n\n/* ---- Paket tanpa iklan ---- */\nfunction bar(){const b=$(\"#passbar\");if(!PASS){b.hidden=true;return}const left=PASS.until-(Date.now()+off);\nif(left<=0){LS.set(\"vp_pass\",\"\");location.reload();return}b.hidden=false;b.textContent=\"Tanpa iklan aktif \\u00b7 sisa \"+clock(left)}\nasync function loadPass(){const t=LS.get(\"vp_pass\");if(!t)return;\ntry{const r=await fetch(\"/api/pass?token=\"+encodeURIComponent(t),{cache:\"no-store\"}),j=await r.json();\nif(j.active){PASS={until:j.until};off=j.now-Date.now()}else LS.set(\"vp_pass\",\"\")}catch{}}\nconst pay={ord:\"\",timer:null,tick:null,stop:true};\nfunction loadQr(){if(window.QRCode)return Promise.resolve(true);\nreturn new Promise(res=>{const s=document.createElement(\"script\");s.src=\"https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js\";s.onload=()=>res(!!window.QRCode);s.onerror=()=>res(false);document.head.appendChild(s)})}\nfunction setSt(t,e){const s=$(\"#pmSt\");s.textContent=t;s.classList.toggle(\"err\",!!e)}\nfunction payStop(){pay.stop=true;clearTimeout(pay.timer);clearInterval(pay.tick)}\nfunction payClose(){payStop();$(\"#payov\").hidden=true}\nfunction done(j){payStop();LS.set(\"vp_order\",\"\");LS.set(\"vp_pass\",j.token);setSt(\"Pembayaran berhasil! Iklan dimatikan\\u2026\");setTimeout(()=>location.reload(),1200)}\nasync function payCheck(manual){if(!pay.ord)return false;\ntry{const r=await fetch(\"/api/pay/verify?order=\"+encodeURIComponent(pay.ord),{cache:\"no-store\"}),j=await r.json().catch(()=>null);\nif(j&&j.ok&&j.paid){done(j);return true}\nif(j&&j.status===\"notfound\"){payStop();LS.set(\"vp_order\",\"\");if(manual)setSt(\"Order tidak ditemukan. Tutup lalu coba lagi.\",true);return true}\nif(j&&j.status===\"expired\"){payStop();LS.set(\"vp_order\",\"\");setSt(\"Pembayaran kedaluwarsa. Tutup lalu coba lagi.\",true);return true}\nif(manual)setSt(j&&!j.ok?(j.error||\"Gagal mengecek\"):\"Belum terdeteksi. Tunggu sebentar lalu cek lagi.\",!!(j&&!j.ok))}\ncatch{if(manual)setSt(\"Gagal mengecek status\",true)}\nreturn false}\nasync function showPay(j){payStop();pay.ord=j.order_id;LS.set(\"vp_order\",j.order_id);\n$(\"#pmS\").textContent=rp(j.amount)+\" \\u00b7 tanpa iklan \"+hrs(j.hours);\nconst box=$(\"#qr\");box.innerHTML=\"\";setSt(\"Menunggu pembayaran\\u2026\");$(\"#payov\").hidden=false;\nlet ok=false;if(j.qris&&await loadQr()){try{new QRCode(box,{text:j.qris,width:240,height:240,correctLevel:QRCode.CorrectLevel.M});ok=true}catch{}}\nif(!ok){if(/^https:\\/\\//.test(j.checkout_url||\"\")){box.innerHTML='<a class=\"btn\" target=\"_blank\" rel=\"noopener\" href=\"'+esc(j.checkout_url)+'\">Buka halaman pembayaran</a>'}else box.textContent=\"QR tidak tersedia\"}\nconst tm=$(\"#pmTm\"),exp=j.expires_at?new Date(j.expires_at).getTime():0;tm.textContent=\"\";\nif(exp){const tk=()=>{const l=Math.max(0,Math.floor((exp-Date.now())/1000));tm.textContent=\"Berlaku \"+String(Math.floor(l/60)).padStart(2,\"0\")+\":\"+String(l%60).padStart(2,\"0\");if(l<=0&&!pay.stop){payStop();setSt(\"QR kedaluwarsa. Tutup lalu coba lagi.\",true)}};tk();pay.tick=setInterval(tk,1000)}\npay.stop=false;\nconst poll=async()=>{if(pay.stop)return;const d=await payCheck(false);if(!d&&!pay.stop)pay.timer=setTimeout(poll,3000)};\npay.timer=setTimeout(poll,2500)}\nasync function buy(){if(PASS)return;const b=$(\"#buy\");b.disabled=true;\ntry{const r=await fetch(\"/api/pay/create\",{method:\"POST\"}),j=await r.json().catch(()=>null);\nif(!r.ok||!j||!j.ok){alert((j&&j.error)||\"Gagal membuat pembayaran\");return}await showPay(j)}\ncatch{alert(\"Gagal menghubungi server\")}finally{b.disabled=!!PASS||!S.payReady}}\n$(\"#buy\").onclick=buy;$(\"#pmX\").onclick=payClose;\n$(\"#pmChk\").onclick=async()=>{setSt(\"Mengecek\\u2026\");await payCheck(true)};\n$(\"#pmDl\").onclick=()=>{const c=$(\"#qr canvas\");if(!c){alert(\"QR belum siap\");return}const m=24,o=document.createElement(\"canvas\");o.width=c.width+m*2;o.height=c.height+m*2;\nconst x=o.getContext(\"2d\");x.fillStyle=\"#fff\";x.fillRect(0,0,o.width,o.height);x.drawImage(c,m,m);\nconst a=document.createElement(\"a\");a.href=o.toDataURL(\"image/png\");a.download=\"qris-\"+pay.ord+\".png\";document.body.appendChild(a);a.click();a.remove()};\n\nconst G18=()=>(Number(LS.get(\"vp_18\"))||0)>Date.now()-30*864e5;\nfunction gate(){const g=$(\"#gate\");if(!g)return;const on=S.gate18!==false&&!G18();g.hidden=!on;document.documentElement.style.overflow=on?\"hidden\":\"\"}\n$(\"#g18y\").onclick=()=>{LS.set(\"vp_18\",String(Date.now()));gate()};\n$(\"#g18n\").onclick=()=>{$(\"#gbox\").innerHTML='<div class=\"big\">18+</div><h3>Akses ditolak</h3><p class=\"sub\">Maaf, situs ini hanya untuk pengunjung berusia 18 tahun ke atas.</p>';setTimeout(()=>{location.replace(\"https://www.google.com/\")},1500)};\ngate();\n(async()=>{try{const[r]=await Promise.all([fetch(\"/api/data\"),loadPass()]);if(r.ok){const d=await r.json();S=d.site;V=d.videos;SH=mix(V,S.shuffleCats)}}catch{}\nif(!S.name)S={name:\"Velvet\",heroT:\"\",heroP:\"\",footer:\"\",badge18:true,gate18:true,ads:{},adfreeOn:false};\nsite();gate();chips();grid();route();bar();setInterval(bar,1000);\nconst po=LS.get(\"vp_order\");if(po&&!PASS){pay.ord=po;payCheck(false)}})();\n</script>\n</body>\n</html>\n";
const ADMIN = "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\">\n<meta name=\"robots\" content=\"noindex,nofollow\">\n<meta name=\"referrer\" content=\"no-referrer\">\n<meta name=\"color-scheme\" content=\"light dark\">\n<title>Admin</title>\n<style>\n:root{--bg:#f4f5f9;--surface:#fff;--s2:#f0f1f7;--text:#14161f;--muted:#6a7186;--line:#e2e5ee;--accent:#6d4aff;--accent2:#ff4a8d;--ok:#12a76b;--warn:#e59a0a;--err:#e5484d;--shadow:0 1px 2px rgba(20,22,31,.05),0 8px 24px rgba(20,22,31,.06);--r:14px}\n@media (prefers-color-scheme:dark){:root{--bg:#0c0e15;--surface:#161923;--s2:#1d2130;--text:#eef0f8;--muted:#9097ad;--line:#272b3b;--shadow:0 1px 2px rgba(0,0,0,.4),0 8px 24px rgba(0,0,0,.35)}}\n*{box-sizing:border-box}\n[hidden]{display:none!important}\nhtml{-webkit-text-size-adjust:100%}\nbody{margin:0;background:var(--bg);color:var(--text);font:15px/1.5 system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif;padding-bottom:84px}\nsvg.i{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}\nbutton{font:inherit;color:inherit}\n.hd{position:sticky;top:0;z-index:20;background:color-mix(in srgb,var(--bg) 88%,transparent);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-bottom:1px solid var(--line)}\n.hd .in{max-width:1040px;margin:0 auto;padding:10px 16px;display:flex;align-items:center;gap:12px}\n.brand{display:flex;align-items:center;gap:10px;font-weight:800;letter-spacing:-.02em;font-size:17px}\n.mark{width:32px;height:32px;border-radius:10px;background:linear-gradient(135deg,var(--accent),var(--accent2));display:grid;place-items:center;color:#fff}\n.sp{flex:1}\n.pill{font-size:12px;font-weight:600;padding:3px 10px;border-radius:99px;background:color-mix(in srgb,var(--warn) 18%,transparent);color:var(--warn)}\n.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:1px solid transparent;border-radius:10px;padding:9px 15px;font-weight:600;font-size:14px;cursor:pointer;color:#fff;background:linear-gradient(90deg,var(--accent),var(--accent2));transition:transform .1s,opacity .15s}\n.btn:active{transform:scale(.97)}.btn:disabled{opacity:.5;cursor:default}\n.btn.g{background:var(--surface);color:var(--text);border-color:var(--line)}\n.btn.d{background:color-mix(in srgb,var(--err) 12%,transparent);color:var(--err);border-color:transparent}\n.btn.sm{padding:6px 10px;font-size:13px;border-radius:8px}\n.btn.ic{padding:7px;border-radius:8px}\n#save.pulse{box-shadow:0 0 0 4px color-mix(in srgb,var(--accent) 25%,transparent)}\nnav.tabs{display:flex;gap:4px}\nnav.tabs button{display:flex;align-items:center;gap:8px;border:0;background:transparent;color:var(--muted);padding:8px 14px;border-radius:10px;font-weight:600;font-size:14px;cursor:pointer}\nnav.tabs button[aria-pressed=\"true\"]{background:var(--surface);color:var(--text);box-shadow:var(--shadow)}\n@media (max-width:760px){\n.hd{backdrop-filter:none;-webkit-backdrop-filter:none;background:var(--bg)}\nnav.tabs{position:fixed;left:0;right:0;bottom:0;z-index:25;background:var(--surface);border-top:1px solid var(--line);padding:6px 6px calc(6px + env(safe-area-inset-bottom,0px));justify-content:space-around}\nnav.tabs button{flex-direction:column;gap:2px;font-size:11px;padding:6px 8px;flex:1}\n.hide-m{display:none}}\n.wrap{max-width:1040px;margin:0 auto;padding:18px 16px}\nh2{font-size:20px;margin:0 0 14px;letter-spacing:-.02em}\nh3{font-size:15px;margin:0}\n.card{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:16px;box-shadow:var(--shadow);margin-bottom:14px}\n.card>h3{margin-bottom:12px;display:flex;align-items:center;gap:8px}\n.sub{color:var(--muted);font-size:13px}\n.stats{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-bottom:14px}\n@media (min-width:760px){.stats{grid-template-columns:repeat(4,1fr)}}\n.stat{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:14px 16px;box-shadow:var(--shadow)}\n.stat b{display:block;font-size:28px;letter-spacing:-.03em;line-height:1.1}\n.stat span{color:var(--muted);font-size:13px}\n.two{display:grid;grid-template-columns:1fr;gap:12px}\n@media (min-width:640px){.two{grid-template-columns:1fr 1fr}}\n.f{display:grid;gap:5px;margin-bottom:12px}\n.f>label,.lb{font-size:13px;font-weight:600;color:var(--muted)}\ninput,select,textarea{width:100%;padding:10px 12px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--text);font:inherit;font-size:15px}\ninput:focus,select:focus,textarea:focus{outline:2px solid color-mix(in srgb,var(--accent) 55%,transparent);outline-offset:-1px;border-color:transparent}\ntextarea{resize:vertical}\n.hint{font-size:12px;color:var(--muted)}\n.row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}\n.tool{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px}\n.tool .s{position:relative;flex:1 1 200px}\n.tool .s svg{position:absolute;left:11px;top:50%;transform:translateY(-50%);color:var(--muted)}\n.tool .s input{padding-left:36px}\n.tool select{width:auto;flex:1 1 120px}\n.vi{display:flex;gap:12px;align-items:center;background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:10px;margin-bottom:10px;box-shadow:var(--shadow)}\n.vi.off{opacity:.6}\n.th{width:104px;aspect-ratio:16/9;border-radius:9px;background:var(--s2);object-fit:cover;flex:none;display:grid;place-items:center;color:var(--muted);overflow:hidden}\n.th img{width:100%;height:100%;object-fit:cover}\n.vm{flex:1;min-width:0}\n.vm b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.tags{display:flex;gap:6px;flex-wrap:wrap;margin-top:4px}\n.tg{font-size:11.5px;font-weight:600;padding:2px 8px;border-radius:99px;background:var(--s2);color:var(--muted)}\n.tg.ok{background:color-mix(in srgb,var(--ok) 15%,transparent);color:var(--ok)}\n.tg.wn{background:color-mix(in srgb,var(--warn) 18%,transparent);color:var(--warn)}\n.tg.pk{background:color-mix(in srgb,var(--accent2) 15%,transparent);color:var(--accent2)}\n.acts{display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end}\n@media (max-width:640px){.vi{flex-wrap:wrap}.th{width:92px}.acts{width:100%;justify-content:flex-start}}\n.empty{text-align:center;color:var(--muted);padding:40px 10px;border:1px dashed var(--line);border-radius:var(--r)}\n.bars .b{display:grid;grid-template-columns:110px 1fr 28px;gap:10px;align-items:center;font-size:13px;margin:7px 0}\n.bars .t{height:8px;border-radius:9px;background:var(--s2);overflow:hidden}\n.bars .t i{display:block;height:100%;background:linear-gradient(90deg,var(--accent),var(--accent2));border-radius:9px}\n.attn{display:flex;gap:10px;align-items:center;padding:8px 0;border-top:1px solid var(--line);font-size:14px}\n.attn:first-of-type{border-top:0}\n.sw{position:relative;width:42px;height:24px;flex:none}\n.sw input{position:absolute;inset:0;opacity:0;width:100%;height:100%;margin:0;cursor:pointer;z-index:1}\n.sw i{position:absolute;inset:0;background:var(--line);border-radius:99px;transition:.2s}\n.sw i::after{content:\"\";position:absolute;top:3px;left:3px;width:18px;height:18px;background:#fff;border-radius:50%;transition:.2s;box-shadow:0 1px 3px rgba(0,0,0,.3)}\n.sw input:checked+i{background:var(--accent)}.sw input:checked+i::after{transform:translateX(18px)}\n.seg{display:inline-flex;background:var(--s2);border-radius:10px;padding:3px;gap:2px}\n.seg button{border:0;background:transparent;padding:6px 12px;border-radius:8px;font-weight:600;font-size:13px;color:var(--muted);cursor:pointer}\n.seg button[aria-pressed=\"true\"]{background:var(--surface);color:var(--text);box-shadow:var(--shadow)}\n.chips{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}\n.chip[aria-pressed=true]{background:var(--accent);border-color:var(--accent);color:#fff}.chip i{font-style:normal;opacity:.7;margin-left:4px}\n.cg{display:flex;align-items:center;gap:8px;margin:18px 0 8px;font-weight:700;font-size:14px;cursor:pointer;user-select:none}.cg span{font-size:12px;font-weight:600;color:var(--muted);background:var(--s2);padding:1px 8px;border-radius:99px}.cg svg{width:16px;height:16px;transition:transform .15s}.cg.cl svg{transform:rotate(-90deg)}\n.chip{border:1px solid var(--line);background:var(--surface);padding:4px 10px;border-radius:99px;font-size:12.5px;cursor:pointer}\n.adh{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}\n.bpv{max-width:100%;max-height:120px;border-radius:8px;border:1px solid var(--line)}\n.ov{position:fixed;inset:0;z-index:40;background:rgba(8,10,16,.6);display:flex;align-items:flex-end;justify-content:center;backdrop-filter:blur(3px)}\n.ov[hidden]{display:none}\n.sheet{background:var(--bg);width:100%;max-width:640px;max-height:92vh;border-radius:20px 20px 0 0;display:flex;flex-direction:column;box-shadow:0 -10px 40px rgba(0,0,0,.3)}\n@media (min-width:700px){.ov{align-items:center}.sheet{border-radius:20px;max-height:88vh}}\n.sh{display:flex;align-items:center;justify-content:space-between;padding:14px 18px;border-bottom:1px solid var(--line)}\n.sb{padding:16px 18px;overflow:auto}\n.sf{padding:12px 18px calc(12px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--line);display:flex;gap:8px;justify-content:flex-end}\n.pl{width:100%;aspect-ratio:16/9;background:#000;border-radius:10px}\n#toasts{position:fixed;left:0;right:0;bottom:90px;z-index:60;display:flex;flex-direction:column;align-items:center;gap:8px;pointer-events:none;padding:0 12px}\n@media (min-width:761px){#toasts{bottom:24px}}\n.toast{background:var(--text);color:var(--bg);padding:10px 16px;border-radius:12px;font-size:14px;font-weight:500;box-shadow:var(--shadow);max-width:520px;animation:tin .2s}\n.toast.err{background:var(--err);color:#fff}.toast.ok{background:var(--ok);color:#fff}\n@keyframes tin{from{opacity:0;transform:translateY(8px)}}\n.login{min-height:100vh;display:grid;place-items:center;padding:20px;margin-bottom:-84px}\n.login .card{width:100%;max-width:380px;padding:26px}\n.login .mark{width:46px;height:46px;border-radius:14px;margin-bottom:14px}\n.pbar{height:10px;border-radius:99px;background:var(--s2);overflow:hidden}.pbar i{display:block;height:100%;width:0;background:linear-gradient(90deg,var(--accent),var(--accent2));transition:width .25s}\n.blog{max-height:45vh;overflow:auto;font-size:13px;border:1px solid var(--line);border-radius:10px;padding:8px 10px;margin-top:10px;background:var(--bg)}\n.bl{padding:2px 0;word-break:break-all}.bl.ok{color:var(--ok)}.bl.no{color:var(--err)}.bl.dp{color:var(--warn)}.bl.pn{color:var(--muted)}\n#gp{position:fixed;left:12px;right:12px;bottom:150px;z-index:58;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:10px 14px;box-shadow:var(--shadow);max-width:520px;margin:0 auto;font-size:13px;font-weight:600}#gp .pbar{margin-top:6px}\n@media (min-width:761px){#gp{bottom:80px}}\n</style>\n</head>\n<body>\n<div id=\"login\" class=\"login\" hidden>\n<div class=\"card\">\n<div class=\"mark\"><svg class=\"i\" viewBox=\"0 0 24 24\" style=\"width:24px;height:24px\"><rect x=\"3\" y=\"11\" width=\"18\" height=\"10\" rx=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"/></svg></div>\n<h2 style=\"margin-bottom:4px\">Masuk Admin</h2><p class=\"sub\" style=\"margin:0 0 16px\">Masukkan password untuk mengelola situs.</p>\n<div class=\"f\"><input id=\"pw\" type=\"password\" placeholder=\"Password admin\" autocomplete=\"current-password\"></div>\n<button class=\"btn\" id=\"go\" style=\"width:100%\">Masuk</button>\n<p id=\"lm\" class=\"sub\" style=\"color:var(--err);margin:10px 0 0\"></p>\n</div></div>\n\n<div id=\"panel\" hidden>\n<header class=\"hd\"><div class=\"in\">\n<div class=\"brand\"><div class=\"mark\"><svg class=\"i\" viewBox=\"0 0 24 24\"><path d=\"M6 4l14 8-14 8z\"/></svg></div><span id=\"bn\" class=\"hide-m\">Admin</span></div>\n<nav class=\"tabs\" id=\"tabs\"></nav>\n<div class=\"sp\"></div>\n<span class=\"pill\" id=\"dirty\" hidden>Belum disimpan</span>\n<a class=\"btn g sm hide-m\" href=\"/\" target=\"_blank\" rel=\"noopener\" id=\"vs\"></a>\n<button class=\"btn\" id=\"save\"></button>\n</div></header>\n<main class=\"wrap\" id=\"app\"></main>\n</div>\n\n<div class=\"ov\" id=\"ov\" hidden><div class=\"sheet\" id=\"sheet\"></div></div>\n<div id=\"gp\" hidden><span id=\"gpt\"></span><div class=\"pbar\"><i id=\"gpi\"></i></div></div>\n<div id=\"toasts\"></div>\n<script src=\"https://cdn.jsdelivr.net/npm/hls.js@1.4.14/dist/hls.min.js\"></script>\n<script>\nconst $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];\nconst esc=s=>String(s??\"\").replace(/[&<>\"']/g,c=>({\"&\":\"&amp;\",\"<\":\"&lt;\",\">\":\"&gt;\",'\"':\"&quot;\",\"'\":\"&#39;\"}[c]));\nconst P={dash:'<rect x=\"3\" y=\"3\" width=\"7\" height=\"9\" rx=\"1\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"5\" rx=\"1\"/><rect x=\"14\" y=\"12\" width=\"7\" height=\"9\" rx=\"1\"/><rect x=\"3\" y=\"16\" width=\"7\" height=\"5\" rx=\"1\"/>',video:'<rect x=\"2\" y=\"5\" width=\"14\" height=\"14\" rx=\"2\"/><path d=\"m22 8-6 4 6 4z\"/>',ad:'<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M7 15l2.5-6L12 15M8 13h3M15 9v6\"/>',set:'<path d=\"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6\"/>',db:'<ellipse cx=\"12\" cy=\"5\" rx=\"8\" ry=\"3\"/><path d=\"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3\"/>',plus:'<path d=\"M12 5v14M5 12h14\"/>',search:'<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m21 21-4.3-4.3\"/>',edit:'<path d=\"M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z\"/>',trash:'<path d=\"M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v5M14 11v5\"/>',copy:'<rect x=\"9\" y=\"9\" width=\"12\" height=\"12\" rx=\"2\"/><path d=\"M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1\"/>',eye:'<path d=\"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>',eyeoff:'<path d=\"M17.9 17.9A10 10 0 0 1 12 19C6 19 2 12 2 12a18 18 0 0 1 5-5.9M9.9 5.1A9 9 0 0 1 12 5c6 0 10 7 10 7a18 18 0 0 1-2.2 3.2M1 1l22 22\"/>',up:'<path d=\"m18 15-6-6-6 6\"/>',down:'<path d=\"m6 9 6 6 6-6\"/>',play:'<path d=\"M6 4l14 8-14 8z\"/>',wand:'<path d=\"M15 4l5 5L9 20l-5-5zM13 6l5 5\"/>',out:'<path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9\"/>',save:'<path d=\"M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2zM17 21v-8H7v8M7 3v5h8\"/>',x:'<path d=\"M18 6 6 18M6 6l12 12\"/>',ext:'<path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3\"/>',dl:'<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3\"/>',ul:'<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12\"/>',layers:'<path d=\"m12 2 10 5-10 5L2 7zM2 17l10 5 10-5M2 12l10 5 10-5\"/>',img:'<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><circle cx=\"9\" cy=\"9\" r=\"2\"/><path d=\"m21 15-5-5L5 21\"/>'};\nconst ic=n=>`<svg class=\"i\" viewBox=\"0 0 24 24\">${P[n]}</svg>`;\nconst TABS=[[\"d\",\"dash\",\"Dasbor\"],[\"v\",\"video\",\"Video\"],[\"a\",\"ad\",\"Iklan\"],[\"s\",\"set\",\"Pengaturan\"],[\"b\",\"db\",\"Cadangan\"]];\nconst SLOTS=[[\"top\",\"Iklan atas katalog\"],[\"grid\",\"Iklan bawah katalog\"],[\"player\",\"Iklan bawah pemutar\"]];\nconst G=[[\"#6d4aff\",\"#2b8cff\"],[\"#ff8a4a\",\"#ff4a8d\"],[\"#12b886\",\"#2b8cff\"],[\"#3b2a8f\",\"#ff4a8d\"]];\nconst HOSTS=[\"videocdn.fistrem.com\",\"stream.alflix.cv\"],THOSTS=[\"cdn2.fistrem.com\",\"thumbs.alflix.cv\"];\nconst SW={o:\"\",n:\"\",scope:\"\",target:\"both\",def:true};\nconst hostOf=u=>{const m=String(u||\"\").match(/^https?:\\/\\/([^\\/?#:]+)/i);return m?m[1].toLowerCase():\"\"};\nconst nh=h=>String(h||\"\").trim().replace(/^https?:\\/\\//i,\"\").replace(/[\\/?#].*$/,\"\").toLowerCase();\nconst swapH=(u,o,n)=>hostOf(u)===o?String(u).replace(/^https?:\\/\\/[^\\/?#:]+/i,\"https://\"+n):u;\nconst SLICN=/^https?:\\/\\/(?:[^\\/]+\\.)?slicndrive\\.com\\/[A-Za-z0-9_-]+\\.mp4(?:[?#].*)?$/i;\nconst PUTRE=/^https?:\\/\\/(?:www\\.)?pu(?:ta|te)rin\\.(?:biz|xyz|com)\\/(?:e|v|d)\\/[A-Za-z0-9_-]+/i;\nconst rp=n=>\"Rp\"+Number(n||0).toLocaleString(\"id-ID\");\nconst rpk=n=>{n=Number(n)||0;for(const[u,s]of[[1e9,\"M\"],[1e6,\"Jt\"],[1e3,\"K\"]]){const v=Math.round(n/u*100)/100;if(n>=u&&(v<1000||u===1e9))return\"Rp\"+v.toLocaleString(\"id-ID\",{maximumFractionDigits:2})+s}return\"Rp\"+Math.round(n).toLocaleString(\"id-ID\")};let SALES={count:0,revenue:0,today:{count:0,revenue:0},month:{count:0,revenue:0},items:[]};\nlet D={site:{ads:{}},videos:[]},snap=\"\",tab=\"d\",F={q:\"\",c:\"\",s:\"\"},ed=null;\n\nasync function api(m,u,b,raw){const r=await fetch(u,{method:m,credentials:\"same-origin\",headers:raw?{\"Content-Type\":\"image/jpeg\"}:b?{\"Content-Type\":\"application/json\"}:{},body:raw?b:b?JSON.stringify(b):undefined});return{s:r.status,d:await r.json().catch(()=>({}))}}\nfunction toast(t,k){const e=document.createElement(\"div\");e.className=\"toast \"+(k||\"\");e.textContent=t;$(\"#toasts\").appendChild(e);setTimeout(()=>e.remove(),k===\"err\"?5000:3200)}\nconst isDirty=()=>JSON.stringify(D)!==snap;\nfunction mark(){const d=isDirty();$(\"#dirty\").hidden=!d;$(\"#save\").classList.toggle(\"pulse\",d)}\nfunction show(on){$(\"#login\").hidden=on;$(\"#panel\").hidden=!on}\nconst tp=v=>v.thumb===\"kv\"?`/thumb/${v.id}?v=${v.tv||0}`:v.thumb;\nconst byId=id=>D.videos.find(v=>v.id===id);\nconst cats=()=>[...new Set(D.videos.map(x=>x.c).filter(Boolean))];\n\nfunction nav(){$(\"#tabs\").innerHTML=TABS.map(([k,i,n])=>`<button data-t=\"${k}\" aria-pressed=\"${k===tab}\">${ic(i)}<span>${n}</span></button>`).join(\"\");\n$(\"#save\").innerHTML=ic(\"save\")+\"<span>Simpan</span>\";$(\"#vs\").innerHTML=ic(\"ext\")+\"Lihat situs\";$(\"#bn\").textContent=D.site.name||\"Admin\"}\nfunction draw(){nav();mark();({d:drawDash,v:drawVideos,a:drawAds,s:drawSet,b:drawBackup})[tab]()}\n\nfunction drawDash(){const V=D.videos,n=f=>V.filter(f).length;\nconst attn=V.filter(v=>!v.src||!v.thumb||!v.t);\nconst cs=cats().map(c=>[c,V.filter(v=>v.c===c).length]).sort((a,b)=>b[1]-a[1]),mx=Math.max(1,...cs.map(x=>x[1]));\nconst adsOn=SLOTS.filter(([k])=>(D.site.ads[k]||{}).on).length;\n$(\"#app\").innerHTML=`<h2>Ringkasan</h2>\n<div class=\"stats\"><div class=\"stat\"><b>${V.length}</b><span>Total video</span></div><div class=\"stat\"><b>${n(v=>v.pub!==false)}</b><span>Sedang tayang</span></div><div class=\"stat\"><b>${rpk(SALES.revenue)}</b><span>Total pendapatan \\u00b7 ${SALES.count} pembeli</span></div><div class=\"stat\"><b>${adsOn}/3</b><span>Slot iklan aktif</span></div></div>\n<div class=\"row\" style=\"margin-bottom:14px\"><button class=\"btn\" data-act=\"new\">${ic(\"plus\")}Video baru</button><button class=\"btn g\" data-act=\"bulk\">${ic(\"layers\")}Tambah massal</button><button class=\"btn g\" data-act=\"fixdur\">${ic(\"wand\")}Lengkapi durasi</button></div>\n<div class=\"two\"><div class=\"card\"><h3>Perlu perhatian</h3>${attn.length?attn.slice(0,6).map(v=>`<div class=\"attn\"><div class=\"vm\"><b>${esc(v.t||\"(tanpa judul)\")}</b><span class=\"sub\">${[!v.src&&\"belum ada link video\",!v.thumb&&\"belum ada thumbnail\"].filter(Boolean).join(\" · \")}</span></div><button class=\"btn g sm\" data-act=\"edit\" data-id=\"${esc(v.id)}\">Perbaiki</button></div>`).join(\"\")+(attn.length>6?`<p class=\"sub\">+${attn.length-6} lainnya</p>`:\"\"):'<p class=\"sub\" style=\"margin:0\">Semua video sudah lengkap 👍</p>'}</div>\n<div class=\"card\"><h3>Kategori</h3><div class=\"bars\">${cs.map(([c,k])=>`<div class=\"b\"><span>${esc(c)}</span><div class=\"t\"><i style=\"width:${k/mx*100}%\"></i></div><b>${k}</b></div>`).join(\"\")||'<p class=\"sub\" style=\"margin:0\">Belum ada kategori.</p>'}</div></div></div>\n<div class=\"card\"><h3>Pendapatan tanpa iklan</h3><div style=\"display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:14px\"><div class=\"stat\"><b>${rpk(SALES.today.revenue)}</b><span>Hari ini \\u00b7 ${SALES.today.count}</span></div><div class=\"stat\"><b>${rpk(SALES.month.revenue)}</b><span>Bulan ini \\u00b7 ${SALES.month.count}</span></div><div class=\"stat\"><b>${rpk(SALES.revenue)}</b><span>Total \\u00b7 ${SALES.count}</span></div></div><p class=\"sub\" style=\"margin:0 0 8px\">Pembelian terbaru</p>${SALES.items.length?SALES.items.map(x=>`<div class=\"attn\"><div class=\"vm\"><b>${rp(x.amt)}</b><span class=\"sub\">${new Date(x.at).toLocaleString(\"id-ID\")} \\u00b7 ${x.hrs} jam</span></div></div>`).join(\"\"):'<p class=\"sub\" style=\"margin:0\">Belum ada pembelian.</p>'}</div>`}\n\nfunction drawVideos(){const cl=cats();\n$(\"#app\").innerHTML=`<h2>Video</h2><div class=\"tool\"><div class=\"s\">${ic(\"search\")}<input id=\"q\" placeholder=\"Cari judul, kategori, link…\" value=\"${esc(F.q)}\"></div>\n<select id=\"fs\">${[[\"\",\"Semua status\"],[\"pub\",\"Tayang\"],[\"hid\",\"Disembunyikan\"],[\"nothumb\",\"Tanpa thumbnail\"],[\"nosrc\",\"Tanpa link\"],[\"nodur\",\"Tanpa durasi\"]].map(([v,n])=>`<option value=\"${v}\"${v===F.s?\" selected\":\"\"}>${n}</option>`).join(\"\")}</select></div>\n<div class=\"chips\" style=\"margin:0 0 14px\"><button class=\"chip\" data-act=\"cat\" data-v=\"\" aria-pressed=\"${!F.c}\">Semua<i>${D.videos.length}</i></button>${cl.map(c=>`<button class=\"chip\" data-act=\"cat\" data-v=\"${esc(c)}\" aria-pressed=\"${c===F.c}\">${esc(c)}<i>${D.videos.filter(v=>v.c===c).length}</i></button>`).join(\"\")}</div>\n${F.c?`<div class=\"adh\" style=\"margin-bottom:12px\"><span>Acak kategori “${esc(F.c)}” di halaman depan</span><label class=\"sw\"><input type=\"checkbox\" data-shuf=\"${esc(F.c)}\"${(D.site.shuffleCats||[]).includes(F.c)?\" checked\":\"\"}><i></i></label></div>`:\"\"}\n<div class=\"row\" style=\"margin-bottom:14px\"><button class=\"btn\" data-act=\"new\">${ic(\"plus\")}Video baru</button><button class=\"btn g\" data-act=\"bulk\">${ic(\"layers\")}Tambah massal</button><button class=\"btn g\" data-act=\"fixdur\">${ic(\"wand\")}Lengkapi durasi</button><span class=\"sub\" id=\"cnt\"></span></div><div id=\"list\"></div>`;drawList()}\nfunction filt(){const q=F.q.toLowerCase();return D.videos.filter(v=>(!q||(v.t+\" \"+v.c+\" \"+v.src).toLowerCase().includes(q))&&(!F.c||v.c===F.c)&&(!F.s||(F.s===\"pub\"&&v.pub!==false)||(F.s===\"hid\"&&v.pub===false)||(F.s===\"nothumb\"&&!v.thumb)||(F.s===\"nosrc\"&&!v.src)||(F.s===\"nodur\"&&!v.d)))}\nfunction vrow(v,canMove){return`<div class=\"vi${v.pub===false?\" off\":\"\"}\"><div class=\"th\">${v.thumb?`<img loading=\"lazy\" referrerpolicy=\"no-referrer\" src=\"${esc(tp(v))}\" alt=\"\">`:ic(\"img\")}</div>\n<div class=\"vm\"><b>${esc(v.t||\"(tanpa judul)\")}</b><div class=\"tags\"><span class=\"tg\">${esc(v.c)}</span>${v.d?`<span class=\"tg\">${esc(v.d)}</span>`:\"\"}${v.pub===false?'<span class=\"tg wn\">Tersembunyi</span>':\"\"}${v.src?\"\":'<span class=\"tg wn\">Tanpa link</span>'}</div></div>\n<div class=\"acts\"><button class=\"btn g ic\" title=\"Edit\" data-act=\"edit\" data-id=\"${esc(v.id)}\">${ic(\"edit\")}</button><button class=\"btn g ic\" title=\"${v.pub===false?\"Tayangkan\":\"Sembunyikan\"}\" data-act=\"pub\" data-id=\"${esc(v.id)}\">${ic(v.pub===false?\"eyeoff\":\"eye\")}</button><button class=\"btn g ic\" title=\"Duplikat\" data-act=\"dup\" data-id=\"${esc(v.id)}\">${ic(\"copy\")}</button>${canMove?`<button class=\"btn g ic\" title=\"Naik\" data-act=\"up\" data-id=\"${esc(v.id)}\">${ic(\"up\")}</button><button class=\"btn g ic\" title=\"Turun\" data-act=\"dn\" data-id=\"${esc(v.id)}\">${ic(\"down\")}</button>`:\"\"}<button class=\"btn d ic\" title=\"Hapus\" data-act=\"del\" data-id=\"${esc(v.id)}\">${ic(\"trash\")}</button></div></div>`}\nfunction drawList(){const L=filt(),canMove=!F.q&&!F.s;$(\"#cnt\").textContent=L.length+\" dari \"+D.videos.length+\" video\";\nif(!L.length){$(\"#list\").innerHTML='<div class=\"empty\">Tidak ada video yang cocok.</div>';return}\nconst groups=[];L.forEach(v=>{const c=v.c||\"Umum\";let g=groups.find(x=>x.c===c);if(!g)groups.push(g={c,items:[]});g.items.push(v)});\n$(\"#list\").innerHTML=groups.map(g=>{const cl=FOLD.has(g.c)&&!F.q;return`<div class=\"cg${cl?\" cl\":\"\"}\" data-act=\"fold\" data-c=\"${esc(g.c)}\">${ic(\"down\")}<span style=\"background:none;padding:0;font-size:14px;font-weight:700;color:var(--text)\">${esc(g.c)}</span><span>${g.items.length}</span></div>${cl?\"\":g.items.map(v=>vrow(v,canMove)).join(\"\")}`}).join(\"\")}\n\nfunction adbox(k,n){const a=D.site.ads[k]||(D.site.ads[k]={on:false,type:\"banner\",img:\"\",link:\"\",alt:\"\",code:\"\"});\nreturn`<div class=\"card\"><div class=\"adh\"><h3>${n}</h3><label class=\"sw\"><input type=\"checkbox\" data-a=\"${k}\" data-k=\"on\"${a.on?\" checked\":\"\"}><i></i></label></div>\n<div class=\"seg\" style=\"margin-bottom:12px\"><button data-act=\"adtype\" data-a=\"${k}\" data-v=\"banner\" aria-pressed=\"${a.type!==\"code\"}\">Banner</button><button data-act=\"adtype\" data-a=\"${k}\" data-v=\"code\" aria-pressed=\"${a.type===\"code\"}\">Kode iklan</button></div>\n${a.type===\"code\"?`<div class=\"f\"><textarea data-a=\"${k}\" data-k=\"code\" rows=\"5\" placeholder=\"Tempel kode dari ad network\">${esc(a.code)}</textarea><span class=\"hint\">Dijalankan apa adanya di halaman penonton. Pakai hanya kode dari ad network tepercaya.</span></div>`:\n`<div class=\"f\"><label>Link gambar banner</label><input data-a=\"${k}\" data-k=\"img\" placeholder=\"https://…\" value=\"${esc(a.img)}\">${a.img?`<img class=\"bpv\" referrerpolicy=\"no-referrer\" src=\"${esc(a.img)}\" alt=\"\">`:\"\"}</div><div class=\"two\"><div class=\"f\"><label>Link tujuan</label><input data-a=\"${k}\" data-k=\"link\" placeholder=\"https://…\" value=\"${esc(a.link)}\"></div><div class=\"f\"><label>Teks alternatif</label><input data-a=\"${k}\" data-k=\"alt\" placeholder=\"Deskripsi banner\" value=\"${esc(a.alt)}\"></div></div>`}</div>`}\nfunction vastCard(){const s=D.site.vast||(D.site.vast={preOn:false,preUrl:\"\",midOn:false,midUrl:\"\",midAt:60,skipAfter:5});\nconst sw=(k,t)=>`<div class=\"adh\"><h3>${t}</h3><label class=\"sw\"><input type=\"checkbox\" data-vast=\"${k}\"${s[k]?\" checked\":\"\"}><i></i></label></div>`;\nconst f=(k,l,ph,ty)=>`<div class=\"f\"><label>${l}</label><input${ty?` type=\"${ty}\"`:\"\"} data-vast=\"${k}\" placeholder=\"${ph}\" value=\"${esc(s[k]==null?\"\":s[k])}\"></div>`;\nreturn`<div class=\"card\">${sw(\"preOn\",\"Video pre-roll (sebelum video)\")}${f(\"preUrl\",\"VAST tag URL pre-roll\",\"https://…\")}<span class=\"hint\">Diputar saat penonton menekan play, sebelum video utama.</span></div>\n<div class=\"card\">${sw(\"midOn\",\"Video mid-roll (di tengah video)\")}${f(\"midUrl\",\"VAST tag URL mid-roll\",\"https://…\")}<div class=\"two\">${f(\"midAt\",\"Muncul di detik ke\",\"60\",\"number\")}${f(\"skipAfter\",\"Tombol lewati muncul setelah (detik, 0 = tanpa tombol)\",\"5\",\"number\")}</div><span class=\"hint\">Mid-roll hanya jalan untuk video langsung (.mp4/.m3u8). Video putarin (iframe) hanya mendapat pre-roll. Pembeli paket tanpa iklan tidak melihat keduanya.</span></div>`}\nfunction drawAds(){$(\"#app\").innerHTML=\"<h2>Iklan</h2>\"+vastCard()+SLOTS.map(([k,n])=>adbox(k,n)).join(\"\")}\n\nfunction swItems(){return D.videos.filter(v=>!SW.scope||v.c===SW.scope)}\nfunction swCount(o){let n=0,vs=0;swItems().forEach(v=>{let h=0;if(SW.target!==\"thumb\"&&hostOf(v.src)===o){n++;h=1}if(SW.target!==\"src\"&&hostOf(v.thumb)===o){n++;h=1}if(h)vs++});return[n,vs]}\nfunction swPrev(){const e=$(\"#swp\");if(!e)return;const o=nh(SW.o),n=nh(SW.n);if(!o||!n){e.textContent=\"\";return}if(o===n){e.textContent=\"Site lama dan baru sama\";return}const[c,v]=swCount(o);e.textContent=c?`${c} link di ${v} video akan diganti: ${o} → ${n}`:`Tidak ada link dengan site ${o}`}\nfunction swapCard(){const cnt={};D.videos.forEach(v=>[v.src,v.thumb].forEach(u=>{const h=hostOf(u);if(h)cnt[h]=(cnt[h]||0)+1}));const hs=Object.keys(cnt).sort((x,y)=>cnt[y]-cnt[x]);if(!SW.o)SW.o=hs[0]||HOSTS[1];if(!SW.n)SW.n=HOSTS[0];\nreturn`<div class=\"card\"><h3>Ganti site massal</h3><p class=\"sub\" style=\"margin:0 0 12px\">Kalau site berubah, ganti semua link sekaligus tanpa edit satu per satu.</p>\n<div class=\"two\"><div class=\"f\"><label>Site lama (terdeteksi dari video)</label><input data-sw=\"o\" list=\"swl\" placeholder=\"stream.alflix.cv\" value=\"${esc(SW.o)}\"><datalist id=\"swl\">${hs.map(h=>`<option value=\"${esc(h)}\">${cnt[h]} link</option>`).join(\"\")}</datalist></div>\n<div class=\"f\"><label>Site baru</label><input data-sw=\"n\" id=\"swn\" placeholder=\"videocdn.fistrem.com\" value=\"${esc(SW.n)}\"><div class=\"chips\">${[...HOSTS,...THOSTS].map(h=>`<button class=\"chip\" data-act=\"swpick\" data-v=\"${h}\">${h}</button>`).join(\"\")}</div></div></div>\n<div class=\"two\"><div class=\"f\"><label>Yang diganti</label><select data-sw=\"target\"><option value=\"both\"${SW.target===\"both\"?\" selected\":\"\"}>Link video + thumbnail</option><option value=\"src\"${SW.target===\"src\"?\" selected\":\"\"}>Link video saja</option><option value=\"thumb\"${SW.target===\"thumb\"?\" selected\":\"\"}>Thumbnail saja</option></select></div>\n<div class=\"f\"><label>Cakupan</label><select data-sw=\"scope\"><option value=\"\">Semua video</option>${cats().map(c=>`<option value=\"${esc(c)}\"${SW.scope===c?\" selected\":\"\"}>Kategori: ${esc(c)}</option>`).join(\"\")}</select></div></div>\n<div class=\"adh\"><span>Jadikan default untuk video baru</span><label class=\"sw\"><input type=\"checkbox\" data-sw=\"def\"${SW.def?\" checked\":\"\"}><i></i></label></div>\n<p class=\"sub\" id=\"swp\"></p><button class=\"btn\" data-act=\"swgo\">${ic(\"wand\")}Ganti semua</button></div>`}\nasync function swGo(){const o=nh(SW.o),n=nh(SW.n);if(!o||!n){toast(\"Site lama dan baru harus diisi\",\"err\");return}if(o===n){toast(\"Site lama dan baru sama\",\"err\");return}if(!/^[a-z0-9][a-z0-9.-]*[a-z0-9]$/.test(n)){toast(\"Nama site baru tidak valid\",\"err\");return}\nconst[c]=swCount(o);if(!c&&!SW.def){toast(\"Tidak ada link dengan site \"+o,\"err\");return}if(!confirm(`Ganti ${c} link dari ${o} ke ${n}? Perubahan langsung disimpan.`))return;\nswItems().forEach(v=>{if(SW.target!==\"thumb\")v.src=swapH(v.src,o,n);if(SW.target!==\"src\")v.thumb=swapH(v.thumb,o,n)});\nif(SW.def){if(SW.target!==\"thumb\")D.site.streamHost=n;if(SW.target!==\"src\")D.site.thumbHost=n}\nawait save();SW.o=n;SW.n=\"\";if(tab===\"s\")drawSet()}\nfunction drawSet(){const s=D.site;const F2=(k,l,ph,ex=\"\")=>`<div class=\"f\"><label>${l}</label><input data-s=\"${k}\" placeholder=\"${ph}\" value=\"${esc(s[k])}\" ${ex}></div>`;\n$(\"#app\").innerHTML=`<h2>Pengaturan</h2>\n<div class=\"card\"><h3>Identitas</h3>${F2(\"name\",\"Nama platform\",\"Velvet\")}<div class=\"adh\"><span>Tampilkan lencana 18+</span><label class=\"sw\"><input type=\"checkbox\" data-s=\"badge18\"${s.badge18!==false?\" checked\":\"\"}><i></i></label></div><div class=\"adh\"><span>Gerbang verifikasi 18 tahun</span><label class=\"sw\"><input type=\"checkbox\" data-s=\"gate18\"${s.gate18!==false?\" checked\":\"\"}><i></i></label></div><span class=\"hint\">Pengunjung harus menekan “Saya 18 tahun ke atas” sebelum melihat situs. Pilihan diingat 30 hari di perangkat mereka.</span></div>\n<div class=\"card\"><h3>Beranda</h3>${F2(\"heroT\",\"Judul utama\",\"Judul besar di beranda\")}<div class=\"f\"><label>Deskripsi singkat</label><textarea data-s=\"heroP\" rows=\"3\" placeholder=\"Kalimat pendek di bawah judul\">${esc(s.heroP)}</textarea></div>${F2(\"footer\",\"Teks footer\",\"Teks di bagian bawah\")}</div>\n<div class=\"card\"><h3>Tanpa iklan (QRIS)</h3><div class=\"adh\"><span>Jual paket tanpa iklan</span><label class=\"sw\"><input type=\"checkbox\" data-s=\"adfreeOn\"${s.adfreeOn!==false?\" checked\":\"\"}><i></i></label></div>\n<div class=\"two\"><div class=\"f\"><label>Harga (Rupiah)</label><input type=\"number\" inputmode=\"numeric\" min=\"1000\" step=\"500\" data-s=\"adfreePrice\" placeholder=\"5000\" value=\"${esc(s.adfreePrice)}\"></div><div class=\"f\"><label>Durasi (jam)</label><input type=\"number\" inputmode=\"decimal\" min=\"0.5\" step=\"0.5\" data-s=\"adfreeHours\" placeholder=\"5\" value=\"${esc(s.adfreeHours)}\"></div></div>\n<span class=\"hint\">Waktu mulai dihitung sejak pembayaran berhasil. Pembeli melihat hitung mundur sisa waktu.</span>\n<p class=\"sub\" id=\"payst\" style=\"margin:12px 0 8px\">Mengecek PayKita\\u2026</p>\n<div class=\"row\"><button class=\"btn g sm\" data-act=\"paytest\">${ic(\"play\")}Tes buat QRIS</button></div><pre id=\"payout\" class=\"hint\" style=\"white-space:pre-wrap;word-break:break-all;margin:8px 0 0\" hidden></pre></div>\n<div class=\"card\"><h3>Streaming</h3><div class=\"two\"><div class=\"f\"><label>Host video (link stream)</label><input data-s=\"streamHost\" placeholder=\"videocdn.fistrem.com\" value=\"${esc(s.streamHost)}\"><div class=\"chips\">${HOSTS.map(h=>`<button class=\"chip\" data-act=\"host\" data-v=\"${h}\">${h}</button>`).join(\"\")}</div></div><div class=\"f\"><label>Host thumbnail</label><input data-s=\"thumbHost\" placeholder=\"cdn2.fistrem.com\" value=\"${esc(s.thumbHost)}\"><div class=\"chips\">${THOSTS.map(h=>`<button class=\"chip\" data-act=\"thost\" data-v=\"${h}\">${h}</button>`).join(\"\")}</div></div></div><span class=\"hint\">Dipakai saat link slicndrive otomatis dikonversi.</span></div>\n<div class=\"card\"><h3>Acak kategori</h3><p class=\"sub\" style=\"margin:0 0 4px\">Pilih kategori yang urutan videonya diacak setiap halaman depan dibuka atau di-refresh. Kategori yang tidak dipilih tetap berurutan seperti di admin.</p><div class=\"chips\" style=\"margin-bottom:6px\">${cats().map(c=>`<label class=\"chip\" style=\"display:inline-flex;align-items:center;gap:6px\"><input type=\"checkbox\" data-shuf=\"${esc(c)}\"${(s.shuffleCats||[]).includes(c)?\" checked\":\"\"}>${esc(c)}</label>`).join(\"\")||'<span class=\"hint\">Belum ada kategori.</span>'}</div></div>\n${swapCard()}\n<div class=\"card\"><h3>Filter judul</h3><p class=\"sub\" style=\"margin:0 0 12px\">Dipakai otomatis pada judul video baru (tambah satu, massal, dan judul dari putarin). Satu aturan per baris.</p>\n<div class=\"f\"><textarea data-s=\"titleFilter\" rows=\"6\" placeholder=\"gadis&gt;x&#10;smp&gt;esempe\">${esc(s.titleFilter)}</textarea><span class=\"hint\">Format: <b>kata&gt;x</b> = hapus kata itu, <b>kata&gt;pengganti</b> = ganti kata. Banyak kata sekaligus dipisah “/”, contoh <b>sekolah/sklh/kls/kelas&gt;skul</b>. Tidak peduli huruf besar/kecil, dan hanya kata utuh yang kena.</span></div>\n<div class=\"f\"><label>Coba judul</label><input data-tftest placeholder=\"mis. Gadis SMP sekolah\"><span class=\"hint\" id=\"tfres\"></span></div>\n<button class=\"btn g\" data-act=\"tfall\">${ic(\"wand\")}Terapkan ke semua judul yang sudah ada</button></div>\n<div class=\"card\"><h3>Kontak</h3><div class=\"two\">${F2(\"tg\",\"Link Telegram\",\"https://t.me/…\")}${F2(\"wa\",\"Link WhatsApp\",\"https://wa.me/…\")}</div><span class=\"hint\">Jika diisi, tombolnya tampil di beranda.</span></div>\n<div class=\"card\"><h3>Sesi</h3><button class=\"btn g\" data-act=\"out\">${ic(\"out\")}Keluar</button></div>`;swPrev();payStatus()}\n\nasync function payStatus(){const e=$(\"#payst\");if(!e)return;const r=await api(\"GET\",\"/api/admin/status\");\nif(r.s!==200){e.textContent=\"Gagal mengecek status PayKita\";return}\ne.textContent=r.d.pay?\"PayKita: API key terpasang. Webhook \"+(r.d.webhook?\"aktif\":\"belum aktif (opsional, isi PAYKITA_WEBHOOK_SECRET)\")+\". Putarin API: \"+(r.d.putarin?\"terpasang\":\"PUTARIN_API_KEY belum diatur, pakai halaman embed\")+\". Tekan Simpan dulu kalau baru mengubah harga, lalu tes.\":\"PayKita: PAYKITA_API_KEY belum diatur di Cloudflare (Settings \\u2192 Variables and Secrets).\";e.style.color=r.d.pay?\"\":\"var(--err)\"}\nasync function payTest(){const o=$(\"#payout\");o.hidden=false;o.textContent=\"Membuat QRIS uji\\u2026\";const r=await api(\"POST\",\"/api/admin/paytest\");o.textContent=JSON.stringify(r.d,null,2)}\nfunction drawBackup(){$(\"#app\").innerHTML=`<h2>Cadangan</h2><div class=\"card\"><h3>Ekspor</h3><p class=\"sub\" style=\"margin-top:0\">Unduh seluruh katalog dan pengaturan sebagai file JSON. Thumbnail yang diunggah langsung tidak ikut; hanya yang berupa link.</p><button class=\"btn\" data-act=\"exp\">${ic(\"dl\")}Unduh cadangan</button></div>\n<div class=\"card\"><h3>Impor</h3><p class=\"sub\" style=\"margin-top:0\">Mengganti data di layar dengan isi file cadangan. Belum tersimpan sampai kamu menekan Simpan.</p><label class=\"btn g\">${ic(\"ul\")}Pilih file cadangan<input type=\"file\" accept=\"application/json,.json\" id=\"imp\" hidden></label></div>`}\n\nfunction editor(v){const u=!!v.src;\nreturn`<div class=\"sh\"><h3>${v.t?\"Edit video\":\"Video baru\"}</h3><button class=\"btn g ic\" data-act=\"close\">${ic(\"x\")}</button></div><div class=\"sb\">\n<div class=\"f\"><label>Judul</label><input data-k=\"t\" placeholder=\"Judul video\" value=\"${esc(v.t)}\"></div>\n<div class=\"two\"><div class=\"f\"><label>Kategori</label><input data-k=\"c\" list=\"cl\" placeholder=\"Umum\" value=\"${esc(v.c)}\"><datalist id=\"cl\">${cats().map(c=>`<option value=\"${esc(c)}\">`).join(\"\")}</datalist></div><div class=\"f\"><label>Durasi</label><input data-k=\"d\" placeholder=\"mis. 24:10\" value=\"${esc(v.d)}\">${u?`<div class=\"row\"><button class=\"btn g sm\" data-act=\"dur\">${ic(\"wand\")}Deteksi otomatis</button></div>`:\"\"}</div></div>\n<div class=\"adh\"><span>Isi durasi otomatis saat link ditempel</span><label class=\"sw\"><input type=\"checkbox\" data-durauto${DUR_AUTO?\" checked\":\"\"}><i></i></label></div>\n<div class=\"two\"><div class=\"f\"><label>Status</label><select data-k=\"pub\" data-bool><option value=\"1\"${v.pub!==false?\" selected\":\"\"}>Tayang</option><option value=\"0\"${v.pub===false?\" selected\":\"\"}>Sembunyikan</option></select></div></div>\n<div class=\"f\"><label>Deskripsi</label><textarea data-k=\"desc\" rows=\"2\" placeholder=\"Opsional\">${esc(v.desc)}</textarea></div>\n<div class=\"f\"><label>Link video (.mp4 / .m3u8 / slicndrive / putarin)</label><input data-k=\"src\" id=\"fsrc\" placeholder=\"https://…\" value=\"${esc(v.src)}\"><div class=\"row\">${SLICN.test(v.src)?`<button class=\"btn sm\" data-act=\"conv\">${ic(\"wand\")}Konversi ke link stream</button>`:PUTRE.test(v.src)?`<button class=\"btn sm\" data-act=\"conv\">${ic(\"wand\")}Ambil judul & thumbnail otomatis</button>`:\"\"}${u?`<button class=\"btn g sm\" data-act=\"test\">${ic(\"play\")}Tes putar</button>`:\"\"}</div><span class=\"hint\">Tempel link slicndrive atau putarin: link, judul, durasi, dan thumbnail terisi otomatis.</span></div>\n<div class=\"f\"><label>Thumbnail</label><input data-k=\"thumbLink\" placeholder=\"Link gambar https (atau unggah)\" value=\"${v.thumb&&v.thumb!==\"kv\"?esc(v.thumb):\"\"}\"><div class=\"th\" style=\"width:200px;margin-top:6px\">${v.thumb?`<img referrerpolicy=\"no-referrer\" src=\"${esc(tp(v))}\" alt=\"\">`:ic(\"img\")}</div>\n<div class=\"row\"><label class=\"btn g sm\">${ic(\"ul\")}Unggah gambar<input type=\"file\" accept=\"image/*\" id=\"upf\" hidden></label>${v.thumb?`<button class=\"btn g sm\" data-act=\"nothumb\">Hapus thumbnail</button>`:\"\"}</div></div></div>\n<div class=\"sf\"><button class=\"btn\" data-act=\"close\">Selesai</button></div>`}\nfunction openSheet(h){$(\"#sheet\").innerHTML=h;$(\"#ov\").hidden=false}\nfunction closeSheet(){if(BUSY){toast(\"Sedang memproses, tunggu sampai selesai\",\"err\");return}stopPv();$(\"#ov\").hidden=true;if(ed){const v=byId(ed);if(v&&!v.t&&!v.src&&!v.thumb)D.videos=D.videos.filter(x=>x!==v);ed=null}draw()}\nfunction reEd(){const sb=$(\".sb\"),y=sb?sb.scrollTop:0;openSheet(editor(byId(ed)));const n=$(\".sb\");if(n)n.scrollTop=y}\nfunction newVid(o={}){return{id:crypto.randomUUID(),t:\"\",c:\"Umum\",d:\"\",desc:\"\",free:true,src:\"\",thumb:\"\",tv:0,pub:true,g:G[D.videos.length%4],...o}}\n\nlet BUSY=false,FD=false;\nlet DUR_AUTO=(()=>{try{return localStorage.getItem(\"durAuto\")===\"1\"}catch{return false}})();\nconst setDurAuto=v=>{DUR_AUTO=!!v;try{localStorage.setItem(\"durAuto\",DUR_AUTO?\"1\":\"0\")}catch{}};\nconst FOLD=new Set();\n// ---- Filter judul: \"kata>x\" hapus, \"kata>pengganti\" ganti, pisahkan banyak kata dengan / ----\nfunction parseTF(s){const rules=[];String(s||\"\").split(/\\r?\\n/).forEach(line=>{line=line.trim();if(!line||line[0]===\"#\")return;let l=line,r=\"\";const i=line.indexOf(\">\");if(i>=0){l=line.slice(0,i);r=line.slice(i+1).trim()}if(/^(x|hapus)$/i.test(r))r=\"\";\nconst terms=l.split(/[\\/,]/).map(x=>x.trim()).filter(Boolean).sort((p,q)=>q.length-p.length);if(!terms.length)return;\ntry{rules.push([new RegExp(\"(?<![\\\\p{L}\\\\p{N}])(?:\"+terms.map(x=>x.replace(/[.*+?^${}()|[\\]\\\\]/g,\"\\\\$&\")).join(\"|\")+\")(?![\\\\p{L}\\\\p{N}])\",\"giu\"),r])}catch{}});return rules}\nfunction applyTF(t){const o=String(t||\"\");let s=o;for(const[re,r]of parseTF(D.site.titleFilter))s=s.replace(re,r);if(s===o)return o;\ns=s.replace(/\\(\\s*\\)|\\[\\s*\\]/g,\"\").replace(/\\s{2,}/g,\" \").replace(/^[\\s\\-\\u2013\\u2014|:,]+|[\\s\\-\\u2013\\u2014|:,]+$/g,\"\").trim();return s||o}\n\nconst fmtD=s=>{s=Math.round(s);if(!(s>0))return\"\";const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=String(s%60).padStart(2,\"0\");return h?h+\":\"+String(m).padStart(2,\"0\")+\":\"+x:m+\":\"+x};\nfunction gp(t,p){const e=$(\"#gp\");if(!e)return;if(t==null){e.hidden=true;return}e.hidden=false;$(\"#gpt\").textContent=t;$(\"#gpi\").style.width=(p||0)+\"%\"}\nfunction probeBrowser(src){return new Promise(res=>{if(!/^https:/i.test(src||\"\")||PUTRE.test(src)||SLICN.test(src))return res(\"\");\nconst el=document.createElement(\"video\");el.preload=\"metadata\";el.muted=true;let h=null,done=false,tm=null;\nconst end=d=>{if(done)return;done=true;clearTimeout(tm);try{h&&h.destroy()}catch{}try{el.removeAttribute(\"src\");el.load()}catch{}res(d)};\ntm=setTimeout(()=>end(\"\"),12000);\nel.onloadedmetadata=()=>end(isFinite(el.duration)&&el.duration>0?fmtD(el.duration):\"\");el.onerror=()=>end(\"\");\nif(/\\.m3u8(\\?|#|$)/i.test(src)&&!el.canPlayType(\"application/vnd.apple.mpegurl\")){\nif(window.Hls&&Hls.isSupported()){h=new Hls();h.loadSource(src);h.attachMedia(el);\nh.on(Hls.Events.LEVEL_LOADED,(e,d)=>{const x=d&&d.details&&d.details.totalduration;if(x>0)end(fmtD(x))});\nh.on(Hls.Events.ERROR,(e,d)=>{if(d&&d.fatal)end(\"\")})}else end(\"\")}\nelse el.src=src})}\nasync function autoDur(v,force){if(!v||!v.src||(v.d&&!force))return;\nlet d=\"\";try{const r=await api(\"POST\",\"/api/admin/duration\",{items:[{id:v.id,src:v.src}]});const x=r.s===200&&r.d.results&&r.d.results[0];d=x?x.dur||\"\":\"\"}catch{}\nif(!d)d=await probeBrowser(v.src);\nconst cur=byId(v.id);\nif(d&&cur){cur.d=d;mark();if(ed===v.id)reEd();toast(\"Durasi terdeteksi: \"+d,\"ok\")}\nelse if(force)toast(\"Durasi tidak bisa dibaca dari link ini. Isi manual.\",\"err\")}\nasync function fillDur(auto){if(FD)return;const todo=D.videos.filter(v=>v.src&&!v.d);\nif(!todo.length){if(!auto)toast(\"Semua video sudah punya durasi\",\"ok\");return}\nFD=true;const wasDirty=isDirty();let ok=0,n=0;const T=todo.length;\ngp(\"Mengisi durasi 0/\"+T,0);\ntry{for(let i=0;i<T;i+=4){const chunk=todo.slice(i,i+4);\nconst r=await api(\"POST\",\"/api/admin/duration\",{items:chunk.map(v=>({id:v.id,src:v.src}))}).catch(()=>({s:0,d:{}}));\nif(r.s===401){gp(null);show(false);FD=false;return}\nconst map={};if(r.s===200)(r.d.results||[]).forEach(x=>{if(x&&x.dur)map[x.id]=x.dur});\nawait Promise.all(chunk.map(async v=>{let d=map[v.id]||\"\";if(!d)d=await probeBrowser(v.src);\nif(d){const cur=byId(v.id);if(cur&&!cur.d){cur.d=d;ok++}}}));\nn+=chunk.length;gp(\"Mengisi durasi \"+n+\"/\"+T+\" · \"+ok+\" berhasil\",n/T*100)}}\nfinally{FD=false}\ngp(null);\nif(ok){if(!wasDirty){await save();toast(ok+\" durasi terisi dan tersimpan\"+(ok<T?\", \"+(T-ok)+\" tidak terbaca\":\"\"),ok<T?\"err\":\"ok\")}else{mark();draw();toast(ok+\" durasi terisi. Tekan Simpan.\",\"ok\")}}\nelse toast(\"Tidak ada durasi yang berhasil dibaca (\"+T+\" video)\",\"err\");}\nasync function resolveLinks(urls){const out=[];for(let i=0;i<urls.length;i+=4){const part=urls.slice(i,i+4);let r;\ntry{r=await api(\"POST\",\"/api/admin/resolve\",{urls:part,streamHost:D.site.streamHost,thumbHost:D.site.thumbHost,dur:DUR_AUTO})}catch{r={s:0,d:{error:\"Server tidak bisa dihubungi\"}}}\nif(r.s===401){show(false);throw new Error(\"Sesi habis, masuk lagi\")}\nif(r.s===200&&Array.isArray(r.d.results))out.push(...r.d.results);else out.push(...part.map(()=>({ok:false,error:r.d.error||\"Gagal konversi\"})))}return out}\nasync function conv(v){toast(\"Mengonversi link…\");try{const[x]=await resolveLinks([v.src]);if(x&&x.ok){v.src=x.url;if(!v.thumb&&x.thumb){v.thumb=x.thumb;v.tv=0}if(!v.t&&x.title)v.t=applyTF(x.title);if(DUR_AUTO&&!v.d&&x.dur)v.d=x.dur;const miss=PUTRE.test(x.url)&&!v.thumb;toast(miss?\"Link diproses, tapi thumbnail tidak ditemukan. Isi link gambar atau unggah manual.\":\"Link berhasil diproses\",miss?\"err\":\"ok\")}else toast((x&&x.error)||\"Gagal konversi\",\"err\")}catch(e){toast(e.message,\"err\")}mark();if(ed)reEd();if(DUR_AUTO&&!v.d)autoDur(v)}\n\nlet hls=null;function stopPv(){if(hls){hls.destroy();hls=null}const p=$(\"#pvbox\");if(p)p.remove()}\nfunction testPlay(v){stopPv();const box=document.createElement(\"div\");box.id=\"pvbox\";box.className=\"f\";const pm=/^https?:\\/\\/([^\\/]+)\\/(?:e|v|d)\\/([\\w-]+)/i.exec(v.src);\nif(PUTRE.test(v.src)&&pm){box.innerHTML='<label>Pratinjau</label><iframe class=\"pl\" allowfullscreen allow=\"autoplay; fullscreen; encrypted-media\" style=\"border:0\"></iframe>';box.querySelector(\"iframe\").src=\"https://\"+pm[1]+\"/e/\"+pm[2];$(\".sb\").prepend(box);return}\nbox.innerHTML='<label>Pratinjau</label><video class=\"pl\" controls playsinline></video>';$(\".sb\").prepend(box);const el=box.querySelector(\"video\");if(/\\.m3u8(\\?|$)/i.test(v.src)&&!el.canPlayType(\"application/vnd.apple.mpegurl\")&&window.Hls&&Hls.isSupported()){hls=new Hls();hls.loadSource(v.src);hls.attachMedia(el)}else el.src=v.src;el.onerror=()=>toast(\"Video gagal diputar\",\"err\");el.play().catch(()=>{})}\n\nfunction bulkSheet(){openSheet(`<div class=\"sh\"><h3>Tambah video massal</h3><button class=\"btn g ic\" data-act=\"close\">${ic(\"x\")}</button></div><div class=\"sb\">\n<div class=\"f\"><label>Daftar link (satu per baris)</label><textarea id=\"bl\" rows=\"7\" placeholder=\"https://cdn2.slicndrive.com/xxxx.mp4&#10;https://…\"></textarea><span class=\"hint\">Link slicndrive & putarin diproses otomatis (judul dan thumbnail). Judul otomatis disaring sesuai Filter judul di Pengaturan.</span></div>\n<div class=\"two\"><div class=\"f\"><label>Kategori</label><input id=\"bc\" list=\"cl2\" value=\"Umum\"><datalist id=\"cl2\">${cats().map(c=>`<option value=\"${esc(c)}\">`).join(\"\")}</datalist></div></div>\n<div class=\"adh\"><span>Isi durasi otomatis</span><label class=\"sw\"><input type=\"checkbox\" id=\"bdur\"${DUR_AUTO?\" checked\":\"\"}><i></i></label></div><span class=\"hint\">Mati = durasi dikosongkan (lebih cepat). Bisa diisi nanti lewat tombol “Lengkapi durasi”.</span></div>\n<div class=\"sf\"><button class=\"btn g\" data-act=\"close\">Batal</button><button class=\"btn\" id=\"bgo\">Proses</button></div>`)}\nasync function bulkGo(){const lines=[...new Set($(\"#bl\").value.split(/\\s+/).map(s=>s.trim()).filter(Boolean))];if(!lines.length){toast(\"Isi minimal satu link\",\"err\");return}\nconst bad=lines.filter(l=>!/^https:\\/\\/\\S+$/.test(l));if(bad.length){toast(\"Semua link harus diawali https:// (\"+bad.length+\" tidak valid)\",\"err\");return}\nconst cat=$(\"#bc\").value.trim()||\"Umum\",N=lines.length,wantDur=$(\"#bdur\").checked;setDurAuto(wantDur);\n$(\"#bl\").closest(\".sb\").innerHTML=`<div class=\"f\"><label id=\"bpt\">Memproses 0/${N}</label><div class=\"pbar\"><i id=\"bpi\"></i></div><span class=\"hint\">Jangan tutup jendela ini sampai selesai.</span></div><div id=\"blog\" class=\"blog\"></div>`;\n$(\".sf\").innerHTML=`<button class=\"btn\" id=\"bdone\" data-act=\"close\" disabled>Memproses…</button>`;\nBUSY=true;\nconst have=new Set(D.videos.map(v=>v.src)),added=[],sh=s=>s.length>46?s.slice(0,43)+\"…\":s;let fail=0,dup=0,nodur=0,fatal=\"\";\nconst P=n=>{const t=$(\"#bpt\"),i=$(\"#bpi\");if(t)t.textContent=\"Memproses \"+n+\"/\"+N;if(i)i.style.width=(n/N*100)+\"%\"};\nconst log=(k,t)=>{const b=$(\"#blog\");if(!b)return;const e=document.createElement(\"div\");e.className=\"bl \"+k;e.textContent=t;b.appendChild(e);b.scrollTop=b.scrollHeight};\ntry{for(let i=0;i<N;i+=4){const part=lines.slice(i,i+4);let res;\nlog(\"pn\",\"Memproses link \"+(i+1)+\"–\"+(i+part.length)+\"…\");\ntry{res=await resolveLinks(part)}catch(e){if(/Sesi habis/.test(e.message)){fatal=e.message;break}res=part.map(()=>({ok:false,error:e.message||\"Gagal\"}))}\nconst info=await Promise.all(part.map(async(l,j)=>{const x=res[j]||{ok:false,error:\"Tidak ada jawaban\"};let pd=wantDur&&x.ok?x.dur||\"\":\"\";if(wantDur&&x.ok&&!pd)pd=await probeBrowser(x.url);return{l,x,pd}}));\nfor(const{l,x,pd}of info){let src=l,thumb=\"\",pt=\"\";if(x.ok){src=x.url;thumb=x.thumb||\"\";pt=x.title||\"\"}else fail++;\nif(have.has(src)){dup++;log(\"dp\",\"Duplikat, dilewati: \"+sh(l));continue}\nhave.add(src);const nm=decodeURIComponent((src.split(\"?\")[0].split(\"/\").pop()||\"\").replace(/\\.[a-z0-9]+$/i,\"\")).slice(0,60),t=applyTF(pt||(nm?\"Video \"+nm:\"Video baru\"))||\"Video baru\";\nadded.push(newVid({t,c:cat,free:true,src,thumb,d:pd}));\nif(!x.ok)log(\"no\",\"Gagal diproses (\"+(x.error||\"?\")+\"), link asli disimpan: \"+sh(l));else{if(wantDur&&!pd)nodur++;log(\"ok\",t+(wantDur?\" · \"+(pd||\"durasi tidak terbaca\"):\"\"))}}\nP(Math.min(N,i+part.length))}}\ncatch(e){fatal=e.message||\"Terjadi kesalahan\"}\nfinally{if(added.length)D.videos.unshift(...added);BUSY=false;mark();\nconst t=$(\"#bpt\"),b=$(\"#bdone\");\nif(t)t.textContent=fatal?\"Berhenti: \"+fatal+\" (\"+added.length+\" video sempat ditambahkan)\":\"Selesai: \"+added.length+\" video ditambahkan\"+(dup?\", \"+dup+\" duplikat dilewati\":\"\")+(fail?\", \"+fail+\" gagal dikonversi\":\"\")+(nodur?\", \"+nodur+\" tanpa durasi\":\"\")+\". Tekan Simpan untuk menerapkan.\";\nif(b){b.disabled=false;b.textContent=\"Selesai\"}\nif($(\"#list\"))drawList();\nif(fatal)toast(fatal,\"err\");else toast(added.length+\" video ditambahkan. Jangan lupa Simpan.\",fail||nodur?\"err\":\"ok\")}}\n\nasync function save(){const b=$(\"#save\");b.disabled=true;const r=await api(\"PUT\",\"/api/admin/data\",D);b.disabled=false;\nif(r.s===200){const{warnings,...rest}=r.d;D=rest;D.site.ads=D.site.ads||{};snap=JSON.stringify(D);draw();toast(\"Tersimpan. Bisa butuh ±1 menit tampil di situs.\",\"ok\");(warnings||[]).forEach(w=>toast(w,\"err\"))}\nelse if(r.s===401){show(false)}else toast(r.d.error||\"Gagal menyimpan\",\"err\")}\nasync function load(){const r=await api(\"GET\",\"/api/admin/data\");if(r.s!==200){show(false);return}D=r.d;D.site.ads=D.site.ads||{};snap=JSON.stringify(D);const sr=await api(\"GET\",\"/api/admin/sales\");if(sr.s===200)SALES=sr.d;show(true);draw()}\nasync function login(){const r=await api(\"POST\",\"/api/admin/login\",{password:$(\"#pw\").value});if(r.s!==200){$(\"#lm\").textContent=r.d.error||\"Gagal masuk\";return}$(\"#pw\").value=\"\";$(\"#lm\").textContent=\"\";load()}\n\n$(\"#go\").onclick=login;$(\"#pw\").onkeydown=e=>{if(e.key===\"Enter\")login()};\n$(\"#save\").onclick=save;\n$(\"#tabs\").onclick=e=>{const b=e.target.closest(\"button\");if(b){tab=b.dataset.t;draw();scrollTo(0,0)}};\ndocument.addEventListener(\"keydown\",e=>{if((e.ctrlKey||e.metaKey)&&e.key===\"s\"&&!$(\"#panel\").hidden){e.preventDefault();save()}if(e.key===\"Escape\"&&!$(\"#ov\").hidden)closeSheet()});\nwindow.addEventListener(\"beforeunload\",e=>{if(isDirty()){e.preventDefault();e.returnValue=\"\"}});\n$(\"#ov\").onclick=e=>{if(e.target.id===\"ov\")closeSheet()};\n\nfunction onInput(e){const t=e.target,d=t.dataset;if(t.id===\"q\"){F.q=t.value;drawList();return}\nif(d.sw){SW[d.sw]=t.type===\"checkbox\"?t.checked:t.value;swPrev();return}\nif(d.durauto!=null){setDurAuto(t.checked);return}\nif(d.shuf!=null){const s=D.site.shuffleCats=D.site.shuffleCats||[],i=s.indexOf(d.shuf);if(t.checked&&i<0)s.push(d.shuf);if(!t.checked&&i>=0)s.splice(i,1);mark();if(tab===\"s\")drawSet();return}\nif(d.tftest!=null){const e=$(\"#tfres\");if(e)e.textContent=t.value?\"Hasil: \"+applyTF(t.value):\"\";return}\nconst val=t.type===\"checkbox\"?t.checked:d.bool!=null?t.value===\"1\":t.value;\nif(d.a&&d.k){D.site.ads[d.a][d.k]=val}else if(d.vast){(D.site.vast=D.site.vast||{})[d.vast]=val}else if(d.s){D.site[d.s]=val}\nelse if(ed&&d.k){const v=byId(ed);if(d.k===\"thumbLink\"){v.thumb=val.trim();v.tv=0}else v[d.k]=val}mark()}\ndocument.addEventListener(\"input\",onInput);\ndocument.addEventListener(\"change\",async e=>{const t=e.target;\nif(t.id===\"fc\"){F.c=t.value;drawList();return}if(t.id===\"fs\"){F.s=t.value;drawList();return}\nif(t.dataset.a&&t.dataset.k===\"img\")drawAds();\nif(t.dataset.s===\"name\")$(\"#bn\").textContent=t.value||\"Admin\";\nif(ed&&t.id===\"fsrc\"){const v=byId(ed);v.src=t.value.trim();if(SLICN.test(v.src)||PUTRE.test(v.src))await conv(v);else{reEd();if(DUR_AUTO)autoDur(v)}}\nif(t.id===\"upf\"&&t.files[0]){const v=byId(ed);toast(\"Memproses gambar…\");const img=new Image();img.src=URL.createObjectURL(t.files[0]);try{await img.decode()}catch{toast(\"Gambar tidak bisa dibaca\",\"err\");return}\nconst c=document.createElement(\"canvas\");c.width=640;c.height=360;const x=c.getContext(\"2d\"),k=Math.max(640/img.width,360/img.height),w=img.width*k,h=img.height*k;x.drawImage(img,(640-w)/2,(360-h)/2,w,h);\nconst b=await new Promise(r=>c.toBlob(r,\"image/jpeg\",.82)),r=await api(\"PUT\",\"/api/admin/thumb/\"+v.id,b,true);\nif(r.s===200){v.thumb=\"kv\";v.tv=Date.now();mark();reEd();toast(\"Thumbnail terunggah. Tekan Simpan.\",\"ok\")}else toast(r.d.error||\"Gagal mengunggah\",\"err\")}\nif(t.id===\"imp\"&&t.files[0]){try{const j=JSON.parse(await t.files[0].text());if(!j||!Array.isArray(j.videos)||typeof j.site!==\"object\")throw 0;if(!confirm(\"Ganti semua data di layar dengan cadangan ini (\"+j.videos.length+\" video)?\"))return;D={site:j.site,videos:j.videos};D.site.ads=D.site.ads||{};draw();toast(\"Cadangan dimuat. Tekan Simpan untuk menerapkan.\",\"ok\")}catch{toast(\"File cadangan tidak valid\",\"err\")}t.value=\"\"}});\ndocument.addEventListener(\"click\",async e=>{const b=e.target.closest(\"[data-act]\");if(!b)return;const d=b.dataset,v=d.id?byId(d.id):null,a=d.act;\nif(a===\"new\"){const n=newVid();D.videos.unshift(n);ed=n.id;openSheet(editor(n))}\nelse if(a===\"edit\"&&v){ed=v.id;openSheet(editor(v))}\nelse if(a===\"close\")closeSheet();\nelse if(a===\"bulk\")bulkSheet();\nelse if(b.id===\"bgo\"){}\nelse if(a===\"pub\"&&v){v.pub=v.pub===false;mark();drawList()}\nelse if(a===\"dup\"&&v){const i=D.videos.indexOf(v);D.videos.splice(i+1,0,{...v,id:crypto.randomUUID(),t:v.t+\" (salinan)\",thumb:v.thumb===\"kv\"?\"\":v.thumb});mark();drawList();toast(\"Video diduplikasi\")}\nelse if((a===\"up\"||a===\"dn\")&&v){const i=D.videos.indexOf(v),st=a===\"up\"?-1:1;let j=i+st;while(j>=0&&j<D.videos.length&&D.videos[j].c!==v.c)j+=st;if(j>=0&&j<D.videos.length){[D.videos[i],D.videos[j]]=[D.videos[j],D.videos[i]];mark();drawList()}}\nelse if(a===\"cat\"){F.c=d.v||\"\";drawVideos()}\nelse if(a===\"fold\"){const c=d.c;FOLD.has(c)?FOLD.delete(c):FOLD.add(c);drawList()}\nelse if(a===\"tfall\"){let n=0;D.videos.forEach(v=>{const t=applyTF(v.t);if(t!==v.t){v.t=t;n++}});mark();toast(n?n+\" judul diubah. Tekan Simpan.\":\"Tidak ada judul yang berubah\",n?\"ok\":\"\")}\nelse if(a===\"del\"&&v){if(confirm('Hapus \"'+(v.t||\"video ini\")+'\"?')){D.videos=D.videos.filter(x=>x!==v);mark();drawList()}}\nelse if(a===\"conv\"&&ed)conv(byId(ed));\nelse if(a===\"test\"&&ed)testPlay(byId(ed));\nelse if(a===\"nothumb\"&&ed){const x=byId(ed);x.thumb=\"\";mark();reEd()}\nelse if(a===\"adtype\"){D.site.ads[d.a].type=d.v;mark();drawAds()}\nelse if(a===\"host\"){D.site.streamHost=d.v;mark();drawSet()}\nelse if(a===\"thost\"){D.site.thumbHost=d.v;mark();drawSet()}\nelse if(a===\"swpick\"){SW.n=d.v;const i=$(\"#swn\");if(i)i.value=d.v;swPrev()}\nelse if(a===\"swgo\")swGo();\nelse if(a===\"exp\"){const bl=new Blob([JSON.stringify({site:D.site,videos:D.videos},null,2)],{type:\"application/json\"}),l=document.createElement(\"a\");l.href=URL.createObjectURL(bl);l.download=\"cadangan-\"+new Date().toISOString().slice(0,10)+\".json\";l.click();setTimeout(()=>URL.revokeObjectURL(l.href),1000)}\nelse if(a===\"paytest\")payTest();\nelse if(a===\"fixdur\")fillDur(false);\nelse if(a===\"dur\"&&ed)autoDur(byId(ed),true);\nelse if(a===\"out\"){await api(\"DELETE\",\"/api/admin/login\");show(false)}});\ndocument.addEventListener(\"click\",e=>{if(e.target.id===\"bgo\")bulkGo()});\nload();\n</script>\n</body>\n</html>\n";

const enc = new TextEncoder();
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
async function sign(secret, msg) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", key, enc.encode(msg)));
}
function same(a, b) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...headers } });
const page = (body, extra = {}) =>
  new Response(body, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", ...extra } });
const cookie = (v, age) => `adm=${v}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${age}`;

async function passwordOk(input, env) {
  if (typeof input !== "string") return false;
  return same(await sign("cmp", input), await sign("cmp", env.ADMIN_PASSWORD));
}
async function makeSession(env) {
  const exp = Date.now() + 12 * 3600 * 1000;
  return `${exp}.${await sign(env.ADMIN_PASSWORD, "adm:" + exp)}`;
}
async function isAdmin(request, env) {
  if (!env.ADMIN_PASSWORD) return false;
  const m = /(?:^|;\s*)adm=([^;]+)/.exec(request.headers.get("Cookie") || "");
  if (!m) return false;
  const [exp, sig] = m[1].split(".");
  if (!/^\d+$/.test(exp || "") || Date.now() > Number(exp)) return false;
  return same(sig || "", await sign(env.ADMIN_PASSWORD, "adm:" + exp));
}

const str = (v, n) => (typeof v === "string" ? v.trim().slice(0, n) : "");
const url = (v) => { const s = str(v, 2000); return s === "" || /^https:\/\/\S+$/.test(s) ? s : null; };
const SLOTS = ["top", "grid", "player"];
const num = (v, min, max, def, int) => { let n = Number(v); if (!Number.isFinite(n)) n = def; n = Math.min(max, Math.max(min, n)); return int ? Math.round(n) : Math.round(n * 100) / 100; };
const GRAD = ["#6d4aff", "#2b8cff"];

// ---------- Konversi link slicndrive -> link stream (sama seperti vid.html) ----------
const VDOSE_API = "https://vdose.co/api/videos/by-token/";
const STREAM_HOSTS = ["videocdn.fistrem.com", "stream.alflix.cv"];
const THUMB_HOSTS = ["cdn2.fistrem.com", "thumbs.alflix.cv"];
const SLICN = /^https?:\/\/(?:[^\/]+\.)?slicndrive\.com\/([A-Za-z0-9_-]+)\.mp4(?:[?#].*)?$/i;
const normHost = (h) => {
  const s = String(h || "").trim().replace(/^https?:\/\//i, "").replace(/[\/?#].*$/, "").toLowerCase();
  return /^[a-z0-9]([a-z0-9.-]{0,98}[a-z0-9])?$/.test(s) ? s : "";
};
const safePath = (p) => /^[\w\-./%~]+$/.test(p) && !p.includes("..");
function thumbFromKey(key, base) {
  key = String(key || "").replace(/^\/+/, "");
  if (!safePath(key) || !/\.[a-z0-9]+$/i.test(key)) return "";
  const t = key.startsWith("videos/") ? key.replace(/^videos\//, "thumbs/") : "thumbs/" + key;
  return base + t.replace(/\.[a-z0-9]+$/i, ".jpg");
}
async function resolveSlicn(link, streamHost, thumbHost, wantDur = true) {
  const m = SLICN.exec(String(link || "").trim());
  if (!m) return { ok: false, error: "Bukan link slicndrive" };
  let info;
  try {
    const r = await fetch(VDOSE_API + encodeURIComponent(m[1]), {
      headers: { Accept: "application/json", "User-Agent": "Mozilla/5.0" },
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) return { ok: false, error: "API sumber menjawab " + r.status };
    info = await r.json();
  } catch { return { ok: false, error: "API sumber tidak bisa diakses" }; }
  let videoId = info && info.video_id ? String(info.video_id) : "";
  const thumbId = info && info.thumb_id ? String(info.thumb_id) : "";
  if (!videoId && /^thumbs\//.test(thumbId)) videoId = thumbId.replace(/^thumbs\//, "videos/").replace(/\.[a-z0-9]+$/i, ".mp4");
  if (!videoId) return { ok: false, error: "Video tidak ditemukan di sumber" };
  const host = normHost(streamHost) || STREAM_HOSTS[0];
  const tb = "https://" + (normHost(thumbHost) || THUMB_HOSTS[0]) + "/";
  let src;
  if (/^https:\/\/\S+$/i.test(videoId)) src = videoId;
  else if (safePath(videoId.replace(/^\/+/, ""))) src = `https://${host}/${videoId.replace(/^\/+/, "")}`;
  else return { ok: false, error: "Format video_id tidak dikenal" };
  let thumb = "";
  if (/^https:\/\/\S+$/i.test(thumbId)) thumb = thumbId;
  else if (thumbId && safePath(thumbId.replace(/^\/+/, ""))) thumb = tb + thumbId.replace(/^\/+/, "");
  else thumb = thumbFromKey(videoId, tb);
  let sec = wantDur ? findDur(info) : 0;
  if (wantDur && !(sec > 0) && /^https:\/\/\S+$/i.test(src)) sec = await probeDuration(src);
  return { ok: true, url: src, thumb, dur: fmtDur(sec) };
}

// ---------- Durasi: dibaca langsung dari file video (mp4 / m3u8) ----------
const UA = "Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36";
async function rangeGet(u, start, len) {
  try {
    const r = await fetch(u, { headers: { Range: `bytes=${start}-${start + len - 1}`, "User-Agent": UA, Accept: "*/*" }, redirect: "follow", signal: AbortSignal.timeout(8000) });
    if (!r.ok || !r.body) return null;
    if (r.status === 200 && start > 0) { try { await r.body.cancel(); } catch {} return null; } // server tidak mendukung Range
    const rd = r.body.getReader(), parts = [];
    let got = 0;
    while (got < len) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got += value.length; }
    try { await rd.cancel(); } catch {}
    const out = new Uint8Array(Math.min(got, len));
    let p = 0;
    for (const c of parts) { const take = Math.min(c.length, out.length - p); out.set(c.subarray(0, take), p); p += take; if (p >= out.length) break; }
    return out;
  } catch { return null; }
}
async function mp4Duration(u) {
  let off = 0;
  for (let i = 0; i < 16; i++) {
    const h = await rangeGet(u, off, 16);
    if (!h || h.length < 8) return 0;
    const dv = new DataView(h.buffer, h.byteOffset, h.byteLength);
    let size = dv.getUint32(0), hdr = 8;
    const type = String.fromCharCode(h[4], h[5], h[6], h[7]);
    if (size === 1) { if (h.length < 16) return 0; size = Number(dv.getBigUint64(8)); hdr = 16; }
    if (type === "moov") {
      const m = await rangeGet(u, off + hdr, 40); // mvhd adalah anak pertama moov
      if (!m || m.length < 28 || String.fromCharCode(m[4], m[5], m[6], m[7]) !== "mvhd") return 0;
      const d = new DataView(m.buffer, m.byteOffset, m.byteLength);
      if (m[8] === 1) { if (m.length < 40) return 0; const ts = d.getUint32(28); return ts ? Number(d.getBigUint64(32)) / ts : 0; }
      const ts = d.getUint32(20);
      return ts ? d.getUint32(24) / ts : 0;
    }
    if (size < 8) return 0;
    off += size;
  }
  return 0;
}
async function hlsDuration(u, depth = 0) {
  try {
    const r = await fetch(u, { headers: { "User-Agent": UA, Accept: "*/*" }, signal: AbortSignal.timeout(8000) });
    if (!r.ok) return 0;
    const t = (await r.text()).slice(0, 2000000);
    if (!/^#EXTM3U/.test(t.trim())) return 0;
    if (/#EXT-X-STREAM-INF/.test(t)) {
      if (depth > 1) return 0;
      const lines = t.split(/\r?\n/), i = lines.findIndex((l) => l.startsWith("#EXT-X-STREAM-INF"));
      const nx = lines.slice(i + 1).find((l) => l.trim() && !l.startsWith("#"));
      return nx ? hlsDuration(new URL(nx.trim(), u).href, depth + 1) : 0;
    }
    let s = 0;
    for (const m of t.matchAll(/#EXTINF:([\d.]+)/g)) s += parseFloat(m[1]);
    return s;
  } catch { return 0; }
}
async function probeDuration(u) {
  u = String(u || "").trim();
  if (!/^https:\/\/\S+$/i.test(u)) return 0;
  if (/\.m3u8(\?|#|$)/i.test(u)) return hlsDuration(u);
  return mp4Duration(u);
}
function findDur(o, depth = 0) {
  if (!o || typeof o !== "object" || depth > 3) return 0;
  for (const k of Object.keys(o)) if (/^(duration|video_duration|duration_seconds|duration_sec|durasi|runtime)$/i.test(k)) { const s = toSec(o[k]); if (s > 0) return s; }
  for (const k of Object.keys(o)) { const s = findDur(o[k], depth + 1); if (s > 0) return s; }
  return 0;
}
async function durOf(src, env) {
  src = String(src || "").trim();
  if (PUT_RE.test(src)) { const r = await resolvePutarin(src, env); return r.dur || ""; }
  if (SLICN.test(src)) { const r = await resolveSlicn(src); return (r.ok && r.dur) || ""; }
  return fmtDur(await probeDuration(src));
}

// ---------- Putarin: ambil judul, thumbnail, durasi dari halaman embed ----------
const PUT_RE = /^https?:\/\/(?:www\.)?(pu(?:ta|te)rin\.(?:biz|xyz|com))\/(?:e|v|d)\/([A-Za-z0-9_-]+)/i;
const decEnt = (x) => String(x).replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
function metaTag(html, names) {
  for (const n of names) {
    let m = new RegExp(`<meta[^>]+(?:property|name)=["']${n}["'][^>]*content=["']([^"']*)["']`, "i").exec(html);
    if (m) return decEnt(m[1]).trim();
    m = new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]*(?:property|name)=["']${n}["']`, "i").exec(html);
    if (m) return decEnt(m[1]).trim();
  }
  return "";
}
function dedupCode(t) {
  t = String(t || "").trim();
  const m = t.match(/^\[?([A-Za-z][A-Za-z0-9]*-\d+[A-Za-z]?)\]?\s*[-–:|]?\s*/);
  if (!m) return t;
  const e = m[1].replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), re = new RegExp("^\\[?" + e + "\\]?\\s*[-–:|]?\\s*", "i");
  let rest = t.slice(m[0].length);
  while (rest && re.test(rest)) rest = rest.replace(re, "");
  return m[0] + rest;
}
const fmtDur = (sec) => {
  sec = Math.round(Number(sec));
  if (!Number.isFinite(sec) || sec <= 0) return "";
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = String(sec % 60).padStart(2, "0");
  return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${s}` : `${m}:${s}`;
};
const toSec = (x) => {
  if (x == null || x === "") return 0;
  if (typeof x === "number") return Number.isFinite(x) && x > 0 ? x : 0;
  const t = String(x).trim().replace(/^PT(?=\d)/i, "");
  if (/^\d+(\.\d+)?$/.test(t)) return parseFloat(t);
  if (/^\d+(:\d+){1,2}$/.test(t)) return t.split(":").reduce((a, n) => a * 60 + parseInt(n, 10), 0);
  const m = t.match(/^(?:(\d+)h)?\s*(?:(\d+)m)?\s*(?:(\d+(?:\.\d+)?)s)?$/i);
  return m && (m[1] || m[2] || m[3]) ? (+m[1] || 0) * 3600 + (+m[2] || 0) * 60 + (parseFloat(m[3]) || 0) : 0;
};
async function resolvePutarin(link, env, wantDur = true) {
  const m = PUT_RE.exec(String(link || "").trim());
  if (!m) return { ok: false, error: "Bukan link putarin" };
  const host = m[1].toLowerCase(), code = m[2];
  const embed = `https://${host}/e/${code}`;
  const out = { ok: true, url: embed, thumb: "", title: "", dur: "" };
  // 1) API resmi Putarin (PUTARIN_API_KEY, _2 ... _10), sama seperti putarin-info.js di proyek vid
  const keys = [env && env.PUTARIN_API_KEY];
  for (let i = 2; i <= 10; i++) keys.push(env && env["PUTARIN_API_KEY_" + i]);
  for (const k of keys.map((x) => String(x || "").trim()).filter(Boolean)) {
    try {
      const r = await fetch("https://panel.putarin.com/api/dev/video/" + encodeURIComponent(code), { headers: { "X-API-Key": k, Accept: "application/json" }, signal: AbortSignal.timeout(10000) });
      const j = await r.json().catch(() => null);
      if (!(r.ok && j && j.ok && j.video)) continue;
      const v = j.video;
      const poster = String(v.poster || v.thumbnail || v.thumb || v.image || "").replace(/^http:\/\//i, "https://");
      if (/^https:\/\/\S+$/.test(poster) && poster.length <= 2000) out.thumb = poster;
      for (const t of [v.title, v.name, v.file_name, v.filename, v.original_name, v.video_title, v.meta && v.meta.title, v.info && v.info.title]) if (typeof t === "string" && t.trim()) { out.title = dedupCode(t.trim()).slice(0, 120); break; }
      for (const d of [v.duration, v.length, v.video_duration, v.duration_seconds, v.runtime, v.meta && v.meta.duration, v.info && v.info.duration]) { const sec = toSec(d); if (sec > 0) { out.dur = fmtDur(sec); break; } }
      if (!out.dur) { const s2 = findDur(v); if (s2 > 0) out.dur = fmtDur(s2); }
      break;
    } catch { /* coba key berikutnya */ }
  }
  // 2) Halaman embed, hanya bila judul/thumbnail masih kosong
  if (!out.title || !out.thumb || (wantDur && !out.dur)) try {
    const r = await fetch(embed, {
      headers: { "User-Agent": "Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36", Accept: "text/html,*/*", Referer: `https://${host}/` },
      redirect: "follow", signal: AbortSignal.timeout(8000),
    });
    if (r.ok) {
      const html = (await r.text()).slice(0, 400000).replace(/\\\//g, "/");
      let title = metaTag(html, ["og:title", "twitter:title"]);
      if (!title) { const t = /<title[^>]*>([^<]*)<\/title>/i.exec(html); if (t) title = decEnt(t[1]).trim(); }
      title = title.replace(/\s*[-|–]\s*pu(?:ta|te)rin.*$/i, "").trim();
      if (/^(pu(?:ta|te)rin|embed|video|player|just a moment\.*)$/i.test(title)) title = "";
      if (!out.title) out.title = dedupCode(title).slice(0, 120);
      let poster = metaTag(html, ["og:image", "og:image:secure_url", "twitter:image"]);
      if (!poster) {
        const p = /["']?(?:poster|thumbnail|thumb|image)["']?\s*[:=]\s*["']((?:https?:)?\/\/[^"']+?\.(?:jpe?g|png|webp)(?:\?[^"']*)?)["']/i.exec(html)
          || /<video[^>]+poster=["']([^"']+)["']/i.exec(html);
        if (p) poster = decEnt(p[1]);
      }
      if (poster) {
        try { poster = new URL(poster, embed).href.replace(/^http:\/\//i, "https://"); } catch { poster = ""; }
        if (!out.thumb && /^https:\/\/\S+$/.test(poster) && poster.length <= 2000) out.thumb = poster;
      }
      if (wantDur && !out.dur) {
        const cands = [
          /"duration"\s*:\s*"?(PT[\dHMS.]+|\d+(?::\d+){1,2}|\d+(?:\.\d+)?)"?/i,
          /(?:itemprop|property|name)=["'](?:duration|og:video:duration|video:duration)["'][^>]*content=["']([^"']+)["']/i,
          /data-duration=["']([^"']+)["']/i,
          /duration["']?\s*[:=]\s*["']?(\d+(?::\d+){1,2}|\d+(?:\.\d+)?)/i,
        ];
        for (const re of cands) { const mm = re.exec(html); if (mm) { const sec = toSec(decEnt(mm[1])); if (sec > 0) { out.dur = fmtDur(sec); break; } } }
      }
      if (wantDur && !out.dur) { // cari file video di halaman embed lalu baca durasinya
        const mu = /https?:\/\/[^"'\s\\<>]+?\.(?:m3u8|mp4)(?:\?[^"'\s\\<>]*)?/i.exec(html);
        if (mu) { const sec = await probeDuration(mu[0].replace(/^http:\/\//i, "https://")); if (sec > 0) out.dur = fmtDur(sec); }
      }
    }
  } catch { /* tetap pakai link embed tanpa metadata */ }
  if (!wantDur) out.dur = "";
  return out;
}
async function resolveAny(link, streamHost, thumbHost, env, wantDur = true) {
  link = String(link || "").trim();
  if (SLICN.test(link)) return resolveSlicn(link, streamHost, thumbHost, wantDur);
  if (PUT_RE.test(link)) return resolvePutarin(link, env, wantDur);
  if (/^https:\/\/\S+$/i.test(link)) return { ok: true, url: link, thumb: "", title: "", dur: wantDur ? fmtDur(await probeDuration(link)) : "" };
  return { ok: false, error: "Link harus diawali https://" };
}

// ---------- Paket "Tanpa iklan" via QRIS PayKita (format sama dengan functions/api/pay di proyek vid) ----------
// Env: PAYKITA_API_KEY (wajib), PAYKITA_WEBHOOK_SECRET (opsional, untuk webhook), PASS_SECRET (opsional; default ADMIN_PASSWORD)
const pkBase = (env) => String(env.PAYKITA_API_BASE || "https://pay.digikita.id/api").replace(/\/+$/, "");
const pkHeaders = (env) => ({ "x-api-key": env.PAYKITA_API_KEY, "content-type": "application/json", Accept: "application/json" });
const pick = (o, keys) => { if (o && typeof o === "object") for (const k of keys) if (o[k] != null && o[k] !== "") return o[k]; return ""; };
function findQris(o, depth = 0) {
  if (depth > 4 || o == null) return "";
  if (typeof o === "string") return /^00020101021[12]/.test(o.trim()) && o.trim().length >= 40 ? o.trim() : "";
  if (typeof o === "object") for (const k of Object.keys(o)) { const r = findQris(o[k], depth + 1); if (r) return r; }
  return "";
}
function toMs(v) {
  if (!v) return 0;
  if (typeof v === "number") return v < 1e12 ? v * 1000 : v;
  const t = new Date(v).getTime();
  return Number.isFinite(t) ? t : 0;
}
async function pkCreate(env, amount, reference, origin) {
  let r, raw;
  try {
    r = await fetch(pkBase(env) + "/orders", {
      method: "POST", headers: pkHeaders(env), signal: AbortSignal.timeout(15000),
      body: JSON.stringify({ base_amount: amount, reference, redirect_url: origin + "/", webhook_url: origin + "/api/pay/webhook", ttl_seconds: 300 }),
    });
    raw = await r.text();
  } catch { return { ok: false, error: "Server PayKita tidak bisa dihubungi" }; }
  let j = null; try { j = JSON.parse(raw); } catch {}
  if (r.status !== 201 && !(r.ok && j && j.data)) return { ok: false, error: (j && j.error && j.error.message) || ("PayKita error " + r.status), raw: raw.slice(0, 1500) };
  const d = (j && j.data) || {};
  const id = String(pick(d, ["id", "order_id"]) || "");
  const qris = findQris(d);
  const checkout = String(pick(d, ["checkout_url"]) || "");
  const amt = Number(pick(d, ["pay_amount", "amount"])) || amount;
  const expAt = toMs(pick(d, ["expires_at"]));
  if (!id) return { ok: false, error: "Respons PayKita tidak berisi ID order", raw: raw.slice(0, 1500), keys: Object.keys(d) };
  if (!qris && !/^https:\/\//.test(checkout)) return { ok: false, error: "Respons PayKita tidak berisi QRIS maupun link bayar", raw: raw.slice(0, 1500), keys: Object.keys(d) };
  return { ok: true, id, qris, checkout: /^https:\/\//.test(checkout) ? checkout : "", amount: amt, expAt, keys: Object.keys(d), raw: raw.slice(0, 1500) };
}
async function pkStatus(env, o) {
  try {
    const r = await fetch(pkBase(env) + "/orders/" + encodeURIComponent(o.pkId), { headers: pkHeaders(env), signal: AbortSignal.timeout(10000) });
    const j = await r.json().catch(() => null);
    const d = j && j.data;
    if (!r.ok || !d) return { ok: false, error: "PayKita menjawab " + r.status };
    if (d.reference && d.reference !== "adfree-" + o.id) return { ok: false, error: "Referensi order tidak cocok" };
    const st = String(d.status || "").toLowerCase();
    return { ok: true, paid: st === "paid", expired: ["expired", "cancelled", "canceled", "failed"].includes(st), status: st };
  } catch { return { ok: false, error: "Server PayKita tidak bisa dihubungi" }; }
}
async function activate(env, o, paidAt) {
  if (o.status === "paid") return o;
  paidAt = paidAt || Date.now();
  o = { ...o, status: "paid", paidAt, until: paidAt + Math.round(o.hours * 3600000) };
  await env.VIDEOS.put("order:" + o.id, JSON.stringify(o), { expirationTtl: Math.ceil(o.hours * 3600) + 7 * 86400 });
  await env.VIDEOS.put("sale:" + o.id, "1", { metadata: { amt: o.amount, hrs: o.hours, at: paidAt } });
  return o;
}
const secretOf = (env) => env.PASS_SECRET || env.ADMIN_PASSWORD || "";
async function makeToken(env, orderId, until) { return `${until}.${orderId}.${await sign(secretOf(env), "pass:" + until + ":" + orderId)}`; }
async function checkToken(env, t) {
  const p = String(t || "").split(".");
  if (p.length !== 3 || !/^\d+$/.test(p[0]) || !/^[\w-]{6,40}$/.test(p[1]) || !secretOf(env)) return null;
  if (!same(await sign(secretOf(env), "pass:" + p[0] + ":" + p[1]), p[2])) return null;
  const until = Number(p[0]);
  return until > Date.now() ? { until } : null;
}
async function hit(env, key, limit, ttl) {
  const n = Number(await env.VIDEOS.get(key)) || 0;
  if (n >= limit) return false;
  await env.VIDEOS.put(key, String(n + 1), { expirationTtl: ttl });
  return true;
}
async function newOrder(env, site, ip, origin) {
  const orderId = "o" + [...crypto.getRandomValues(new Uint8Array(12))].map((b) => b.toString(16).padStart(2, "0")).join("");
  const c = await pkCreate(env, site.adfreePrice, "adfree-" + orderId, origin);
  if (!c.ok) return c;
  const rec = { id: orderId, pkId: c.id, amount: c.amount, hours: site.adfreeHours, status: "pending", createdAt: Date.now(), expAt: c.expAt || 0, ip };
  await env.VIDEOS.put("order:" + orderId, JSON.stringify(rec), { expirationTtl: 7 * 86400 });
  return { ok: true, rec, c };
}

function cleanAd(a) {
  a = a && typeof a === "object" ? a : {};
  const img = url(a.img), link = url(a.link);
  if (img === null || link === null) return null;
  return { on: a.on === true, type: a.type === "code" ? "code" : "banner", img, link, alt: str(a.alt, 100), code: typeof a.code === "string" ? a.code.slice(0, 5000) : "" };
}
function cleanVast(v) {
  v = v && typeof v === "object" ? v : {};
  const pre = url(v.preUrl), mid = url(v.midUrl);
  if (pre === null || mid === null) return null;
  return { preOn: v.preOn === true, preUrl: pre, midOn: v.midOn === true, midUrl: mid, midAt: num(v.midAt, 5, 7200, 60, true), skipAfter: num(v.skipAfter, 0, 30, 5, true) };
}
const DEF_TF = "gadis>x\nsmp>esempe\nsmk>esemka\nsekolah/sklh/kls/kelas>skul";
function cleanSite(s) {
  s = s && typeof s === "object" ? s : {};
  const ads = {};
  for (const k of SLOTS) { const a = cleanAd(s.ads && s.ads[k]); if (!a) return null; ads[k] = a; }
  const tg = url(s.tg), wa = url(s.wa), vast = cleanVast(s.vast);
  if (tg === null || wa === null || vast === null) return null;
  return {
    name: str(s.name, 30) || "Velvet", heroT: str(s.heroT, 100), heroP: str(s.heroP, 300), footer: str(s.footer, 200),
    adfreeOn: s.adfreeOn !== false, adfreePrice: num(s.adfreePrice, 1000, 10000000, 5000, true), adfreeHours: num(s.adfreeHours, 0.5, 720, 5, false),
    badge18: s.badge18 !== false, gate18: s.gate18 !== false, shuffleCats: Array.isArray(s.shuffleCats) ? [...new Set(s.shuffleCats.map((c) => str(c, 40)).filter(Boolean))].slice(0, 200) : [], titleFilter: typeof s.titleFilter === "string" ? str(s.titleFilter, 3000) : DEF_TF, streamHost: normHost(s.streamHost) || STREAM_HOSTS[0], thumbHost: normHost(s.thumbHost) || THUMB_HOSTS[0], tg, wa, ads, vast,
  };
}
const fixU = (x) => (typeof x === "string" ? x.trim().replace(/^http:\/\//i, "https://").replace(/\s/g, (c) => encodeURIComponent(c)) : "");
// Mengembalikan array video, atau string pesan error yang menyebut video mana yang bermasalah.
function cleanVideos(list) {
  if (!Array.isArray(list)) return "Daftar video tidak valid";
  if (list.length > 2000) return "Maksimal 2000 video";
  const out = [], seen = new Set();
  for (let i = 0; i < list.length; i++) {
    const v = list[i];
    if (!v || typeof v !== "object") return `Video nomor ${i + 1} rusak`;
    const t = str(v.t, 120) || "Video baru";
    const src = url(fixU(v.src));
    if (src === null) return `Link video "${t}" harus diawali https:// dan tanpa spasi`;
    let thumb = v.thumb === "kv" ? "kv" : url(fixU(v.thumb));
    if (thumb === null) thumb = ""; // thumbnail rusak dibuang saja, jangan menggagalkan simpan
    let id = /^[\w-]{1,40}$/.test(v.id || "") ? v.id : crypto.randomUUID();
    if (seen.has(id)) id = crypto.randomUUID();
    seen.add(id);
    const g = Array.isArray(v.g) && v.g.length === 2 && v.g.every((x) => /^#[0-9a-fA-F]{6}$/.test(x)) ? v.g : GRAD;
    out.push({ id, t, c: str(v.c, 40) || "Umum", d: str(v.d, 20), desc: str(v.desc, 500), free: true, src, thumb, tv: Number.isFinite(v.tv) ? v.tv : 0, pub: v.pub !== false, g });
  }
  return out;
}
async function readAll(env) {
  const site = cleanSite(await env.VIDEOS.get("site", "json")) || cleanSite({});
  const raw = (await env.VIDEOS.get("catalog", "json")) || [];
  const videos = raw.map((v) => ({ ...v, id: v.id, thumb: v.thumb || "", desc: v.desc || "", tv: v.tv || 0, pub: v.pub !== false, g: v.g || GRAD, d: v.d === "—" ? "" : v.d || "" }));
  return { site, videos };
}

async function loginBlocked(request, env) {
  const k = "rl:" + (request.headers.get("CF-Connecting-IP") || "x");
  const n = Number(await env.VIDEOS.get(k)) || 0;
  return { k, n, blocked: n >= 5 };
}

export async function onRequest({ request, env }) {
  const { pathname } = new URL(request.url);
  const method = request.method;

  if (pathname === "/" && (method === "GET" || method === "HEAD")) return page(INDEX);
  if (pathname === "/admin" || pathname === "/admin/") return page(ADMIN, { "X-Robots-Tag": "noindex" });
  if ((pathname.startsWith("/api/") || pathname.startsWith("/thumb/")) && !env.VIDEOS) return json({ error: "Binding KV bernama VIDEOS belum dipasang" }, 500);

  if (pathname === "/api/data" && method === "GET") {
    const { site, videos } = await readAll(env);
    const { streamHost, thumbHost, titleFilter, ...pub } = site;
    pub.payReady = !!(env.PAYKITA_API_KEY && secretOf(env));
    return json({
      site: pub,
      videos: videos.filter((v) => v.pub).map((v) => ({
        id: v.id, t: v.t, c: v.c, d: v.d, desc: v.desc, free: true, g: v.g,
        thumb: v.thumb === "kv" ? `/thumb/${v.id}?v=${v.tv}` : v.thumb, src: v.src,
      })),
    });
  }

  // Proxy VAST (cadangan bila browser kena CORS). Hanya mengambil URL yang disimpan admin, bukan URL dari pengunjung.
  if (pathname === "/api/vast" && method === "GET") {
    const slot = new URL(request.url).searchParams.get("slot");
    const { site } = await readAll(env);
    const u = slot === "pre" ? site.vast.preUrl : slot === "mid" ? site.vast.midUrl : "";
    if (!u) return json({ error: "Slot VAST tidak diatur" }, 404);
    try {
      const r = await fetch(u.replace(/\[CACHEBUSTER\]|%5BCACHEBUSTER%5D|\{cb\}/gi, String(Date.now())), {
        headers: { "User-Agent": request.headers.get("User-Agent") || "Mozilla/5.0", "X-Forwarded-For": request.headers.get("CF-Connecting-IP") || "", Accept: "application/xml,text/xml,*/*" },
        signal: AbortSignal.timeout(6000),
      });
      const t = (await r.text()).slice(0, 300000);
      return new Response(t, { status: r.ok ? 200 : 502, headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "no-store" } });
    } catch { return json({ error: "Server iklan tidak bisa dihubungi" }, 502); }
  }

  const tm = /^\/thumb\/([\w-]{1,40})$/.exec(pathname);
  if (tm && method === "GET") {
    const buf = await env.VIDEOS.get("thumb:" + tm[1], "arrayBuffer");
    if (!buf) return new Response("Not found", { status: 404 });
    return new Response(buf, { headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=86400" } });
  }

  if (pathname === "/api/pass" && method === "GET") {
    const t = await checkToken(env, new URL(request.url).searchParams.get("token"));
    return json(t ? { active: true, until: t.until, now: Date.now() } : { active: false, now: Date.now() });
  }

  if (pathname === "/api/pay/create" && method === "POST") {
    if (!env.PAYKITA_API_KEY) return json({ error: "Pembayaran belum aktif (PAYKITA_API_KEY belum diatur)" }, 500);
    if (!secretOf(env)) return json({ error: "Secret ADMIN_PASSWORD belum diatur" }, 500);
    const { site } = await readAll(env);
    if (!site.adfreeOn) return json({ error: "Paket tanpa iklan sedang tidak dijual" }, 400);
    const ip = request.headers.get("CF-Connecting-IP") || "x";
    if (!(await hit(env, "pc:" + ip, 8, 600))) return json({ error: "Terlalu banyak permintaan. Coba lagi beberapa menit." }, 429);
    const o = await newOrder(env, site, ip, new URL(request.url).origin);
    if (!o.ok) return json({ error: o.error }, 502);
    return json({ ok: true, order_id: o.rec.id, qris: o.c.qris, checkout_url: o.c.checkout, amount: o.rec.amount, hours: o.rec.hours, expires_at: o.c.expAt ? new Date(o.c.expAt).toISOString() : "" });
  }

  if (pathname === "/api/pay/verify" && method === "GET") {
    const id = new URL(request.url).searchParams.get("order") || "";
    if (!/^[\w-]{6,40}$/.test(id)) return json({ ok: false, error: "Order tidak valid" }, 400);
    let o = await env.VIDEOS.get("order:" + id, "json");
    if (!o) return json({ ok: false, status: "notfound", error: "Order tidak ditemukan" }, 404);
    if (o.status !== "paid") {
      const st = await pkStatus(env, o);
      if (!st.ok) return json({ ok: false, error: st.error }, 502);
      if (st.paid) o = await activate(env, o);
      else return json({ ok: true, paid: false, status: st.expired ? "expired" : "pending" });
    }
    return json({ ok: true, paid: true, token: await makeToken(env, o.id, o.until), until: o.until, now: Date.now() });
  }

  // Webhook PayKita (opsional, mempercepat aktivasi dan jalan walau pembeli menutup halaman). Butuh PAYKITA_WEBHOOK_SECRET.
  if (pathname === "/api/pay/webhook" && method === "POST") {
    if (!env.PAYKITA_WEBHOOK_SECRET || !env.VIDEOS) return json({ ok: false }, 500);
    const raw = await request.text();
    const ts = request.headers.get("x-paykita-timestamp") || "";
    const got = (request.headers.get("x-paykita-signature") || "").replace(/^v1=/, "");
    if (!got || !same(got, await sign(env.PAYKITA_WEBHOOK_SECRET, ts + "." + raw))) return json({ ok: false }, 401);
    let p; try { p = JSON.parse(raw); } catch { return json({ ok: false }, 400); }
    const d = (p && p.data) || {};
    if (p.event === "order.paid" && d.status === "paid" && /^adfree-[\w-]{6,40}$/.test(String(d.reference || ""))) {
      const o = await env.VIDEOS.get("order:" + String(d.reference).slice(7), "json");
      if (o && o.status !== "paid" && (!d.order_id || d.order_id === o.pkId)) {
        let at = toMs(d.paid_at);
        if (!(at > o.createdAt - 60000 && at <= Date.now() + 60000)) at = Date.now();
        await activate(env, o, at);
      }
    }
    return json({ ok: true });
  }

  if (pathname === "/api/admin/login") {
    if (method === "DELETE") return json({ ok: true }, 200, { "Set-Cookie": cookie("", 0) });
    if (method === "POST") {
      if (!env.ADMIN_PASSWORD) return json({ error: "Secret ADMIN_PASSWORD belum diatur" }, 500);
      const rl = await loginBlocked(request, env);
      if (rl.blocked) return json({ error: "Terlalu banyak percobaan. Coba lagi sekitar 10 menit." }, 429);
      let b;
      try { b = await request.json(); } catch { return json({ error: "Permintaan tidak valid" }, 400); }
      if (!(await passwordOk(b && b.password, env))) {
        await env.VIDEOS.put(rl.k, String(rl.n + 1), { expirationTtl: 600 });
        return json({ error: "Password salah" }, 401);
      }
      if (rl.n) await env.VIDEOS.delete(rl.k);
      return json({ ok: true }, 200, { "Set-Cookie": cookie(await makeSession(env), 43200) });
    }
  }

  if (pathname.startsWith("/api/admin/")) {
    if (!(await isAdmin(request, env))) return json({ error: "unauthorized" }, 401);

    if (pathname === "/api/admin/status" && method === "GET") return json({ pay: !!env.PAYKITA_API_KEY, webhook: !!env.PAYKITA_WEBHOOK_SECRET, putarin: !!env.PUTARIN_API_KEY, base: pkBase(env) });

    if (pathname === "/api/admin/sales" && method === "GET") {
      let keys = [], cursor;
      for (let i = 0; i < 20; i++) {
        const l = await env.VIDEOS.list({ prefix: "sale:", limit: 1000, cursor });
        keys = keys.concat(l.keys);
        if (l.list_complete) break;
        cursor = l.cursor;
      }
      const wib = (t) => new Date(t + 7 * 3600000).toISOString().slice(0, 10); // tanggal WIB
      const today = wib(Date.now()), month = today.slice(0, 7);
      const T = { count: 0, revenue: 0 }, M = { count: 0, revenue: 0 };
      let revenue = 0;
      // Satu order = satu penjualan: catatan ganda (id order sama) digabung, yang paling awal dipakai.
      const byOrder = new Map();
      for (const k of keys) {
        const id = String(k.name).split(":").pop(), m = k.metadata || {}, prev = byOrder.get(id);
        if (!prev || (Number(m.at) || 0) < (Number(prev.at) || 0)) byOrder.set(id, m);
      }
      const sales = [...byOrder.values()].sort((a, b) => (Number(a.at) || 0) - (Number(b.at) || 0));
      for (const m of sales) {
        const amt = Number(m.amt) || 0, d = m.at ? wib(m.at) : "";
        revenue += amt;
        if (d === today) { T.count++; T.revenue += amt; }
        if (d.slice(0, 7) === month) { M.count++; M.revenue += amt; }
      }
      return json({ count: sales.length, revenue, today: T, month: M, items: sales.slice(-10).reverse() });
    }

    if (pathname === "/api/admin/paytest" && method === "POST") {
      if (!env.PAYKITA_API_KEY) return json({ ok: false, error: "PAYKITA_API_KEY belum diatur" });
      const { site } = await readAll(env);
      const o = await newOrder(env, site, "admin", new URL(request.url).origin);
      if (!o.ok) return json({ ok: false, error: o.error, keys: o.keys, raw: o.raw });
      return json({ ok: true, catatan: "Order uji tercipta (belum dibayar, akan kedaluwarsa sendiri).", amount: o.rec.amount, qris_ditemukan: !!o.c.qris, checkout_url: o.c.checkout || null, kedaluwarsa: o.c.expAt ? new Date(o.c.expAt).toISOString() : "tidak ada di respons", field_respons: o.c.keys, raw: o.c.raw });
    }

    if (pathname === "/api/admin/duration" && method === "POST") {
      let b;
      try { b = await request.json(); } catch { return json({ error: "Permintaan tidak valid" }, 400); }
      const items = Array.isArray(b && b.items) ? b.items.slice(0, 4) : null;
      if (!items || !items.length) return json({ error: "Daftar kosong" }, 400);
      const results = await Promise.all(items.map(async (it) => {
        const id = str(it && it.id, 40);
        let dur = "";
        try { dur = await durOf(str(it && it.src, 2000), env); } catch {}
        return { id, dur };
      }));
      return json({ results });
    }

    if (pathname === "/api/admin/resolve" && method === "POST") {
      let b;
      try { b = await request.json(); } catch { return json({ error: "Permintaan tidak valid" }, 400); }
      const urls = Array.isArray(b && b.urls) ? b.urls.slice(0, 20).map((u) => str(u, 2000)) : null;
      if (!urls || !urls.length) return json({ error: "Daftar link kosong" }, 400);
      const saved = cleanSite(await env.VIDEOS.get("site", "json")) || {};
      const host = normHost(b.streamHost) || saved.streamHost, th = normHost(b.thumbHost) || saved.thumbHost;
      const wantDur = b.dur === true;
      const results = await Promise.all(urls.map((u) => resolveAny(u, host, th, env, wantDur)));
      return json({ results });
    }

    if (pathname === "/api/admin/data") {
      if (method === "GET") return json(await readAll(env));
      if (method === "PUT") {
        if (!(request.headers.get("Content-Type") || "").includes("application/json")) return json({ error: "Permintaan tidak valid" }, 415);
        let body;
        try { body = await request.json(); } catch { return json({ error: "Permintaan tidak valid" }, 400); }
        const site = cleanSite(body && body.site), videos = cleanVideos(body && body.videos);
        if (!site) return json({ error: "Pengaturan tidak valid: link iklan, VAST, Telegram, dan WhatsApp harus diawali https://" }, 400);
        if (typeof videos === "string") return json({ error: videos }, 400);

        // Link slicndrive/putarin yang masih tersisa otomatis diproses sebelum disimpan
        const warnings = [];
        const todo = videos.filter((v) => SLICN.test(v.src) || (PUT_RE.test(v.src) && (!v.thumb || !/\/e\/[\w-]+$/.test(v.src))));
        await Promise.all(todo.slice(0, 40).map(async (v) => {
          const r = await resolveAny(v.src, site.streamHost, site.thumbHost, env, false);
          if (r.ok) { v.src = r.url; if (!v.thumb && r.thumb) v.thumb = r.thumb; }
          else warnings.push(`"${v.t}": ${r.error}. Link asli disimpan.`);
        }));
        if (todo.length > 40) warnings.push(`${todo.length - 40} link belum diproses (batas 40 per simpan). Simpan lagi.`);

        const prev = (await env.VIDEOS.get("catalog", "json")) || [];
        const keep = new Set(videos.filter((v) => v.thumb === "kv").map((v) => v.id));
        for (const p of prev) if (p.thumb === "kv" && !keep.has(p.id)) await env.VIDEOS.delete("thumb:" + p.id);
        await env.VIDEOS.put("catalog", JSON.stringify(videos));
        await env.VIDEOS.put("site", JSON.stringify(site));
        return json({ site, videos, warnings });
      }
    }

    const up = /^\/api\/admin\/thumb\/([\w-]{1,40})$/.exec(pathname);
    if (up && method === "PUT") {
      const buf = await request.arrayBuffer();
      const u = new Uint8Array(buf);
      if (buf.byteLength < 100 || buf.byteLength > 500000 || !(u[0] === 0xff && u[1] === 0xd8 && u[2] === 0xff)) return json({ error: "Thumbnail harus JPEG maksimal 500 KB" }, 400);
      await env.VIDEOS.put("thumb:" + up[1], buf);
      return json({ ok: true });
    }
  }

  return new Response("Not found", { status: 404 });
}
