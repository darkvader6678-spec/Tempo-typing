function _log(){}
(function(){if(location.hostname==="localhost"||location.hostname.startsWith("127."))return;const n=()=>{};try{["debug"].forEach(function(m){Object.defineProperty(console,m,{value:n,writable:false,configurable:false});});}catch(e){}})();
(function(){'use strict';function g(){try{return localStorage.getItem('_utok')||'';}catch(e){return '';}}function s(){return !!g();}function c(){const m=document.getElementById('authGateOverlay');if(m)m.remove();if(window._authGatePollIv){clearInterval(window._authGatePollIv);window._authGatePollIv=null;}}function o(a){if(document.getElementById('authGateOverlay'))return;const ac=String(a||'continue').slice(0,60);const ov=document.createElement('div');ov.className='auth-overlay';ov.id='authGateOverlay';ov.innerHTML='<div class="auth-modal"><button class="auth-x" id="authGateX" aria-label="close">✕</button><div class="auth-hero"><div class="auth-hero-icon"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></div><h2>Sign in to '+ac+'</h2><p class="auth-sub">Sign in with your Google account to keep tempo friendly. Takes a second — no password to remember.</p></div><div class="auth-body"><div id="authGateGoogleBtn" class="auth-google-slot"></div><p class="auth-note">your account prevents abuse · we never post or message anyone</p></div><button class="auth-later" id="authGateLater">maybe later</button></div>';document.body.appendChild(ov);ov.addEventListener('click',function(e){if(e.target===ov)c();});document.getElementById('authGateX').onclick=c;document.getElementById('authGateLater').onclick=c;const _renderG=function(){try{const d=document.getElementById('authGateGoogleBtn');if(typeof google!=='undefined'&&google.accounts&&google.accounts.id&&d){d.innerHTML='';google.accounts.id.renderButton(d,{theme:'filled_black',size:'large',text:'signin_with',shape:'pill',width:240});}else if(d){d.innerHTML='<button class="auth-fallback" id="authGateFallback">open account to sign in</button>';const f=document.getElementById('authGateFallback');if(f)f.onclick=function(){c();const b=document.getElementById('acctBtn');if(b)b.click();};}}catch(e){}};if(typeof google!=='undefined'&&google.accounts&&google.accounts.id){_renderG();}else if(typeof window.loadGsi==='function'){const d=document.getElementById('authGateGoogleBtn');if(d)d.innerHTML='<div style="font-size:11px;color:#727888;padding:8px">loading…</div>';window.loadGsi().then(_renderG).catch(_renderG);}else{_renderG();}if(window._authGatePollIv)clearInterval(window._authGatePollIv);let t=0;window._authGatePollIv=setInterval(function(){if(s()){clearInterval(window._authGatePollIv);window._authGatePollIv=null;c();try{window.dispatchEvent(new Event('tempo-authed'));}catch(e){}}else if(++t>600){clearInterval(window._authGatePollIv);window._authGatePollIv=null;}},500);}function r(a){if(s())return true;o(a);return false;}function f(u,op){const t=g();if(!t){o('continue');return Promise.resolve(new Response('{"ok":false,"error":"signin_required"}',{status:401,headers:{'Content-Type':'application/json'}}));}op=op||{};op.headers=Object.assign({},op.headers||{},{'X-User-Token':t});return fetch(u,op);}window.requireGoogle=r;window.gatedFetch=f;window.isSignedIn=s;window.closeAuthGate=c;})();
/* ===== languages ===== */
const ENGLISH="the be of and a to in he have it that for they with as not on she at by this we you do but from or which one would all will there say who make when can more if no man out other so what time up go about than into could state only new year some take come these know see use get like then first any work now may such give over think most even find day also after way many must look before great back through long where much should well people down own just because good each those feel seem how high too place little world very still nation hand old life tell write become here show house both between need mean call develop under last right move thing general school never same another begin while number part turn real leave might want point form off child few small since against ask late home interest large person end open public follow during present without again hold govern around possible head consider word program problem however lead system set order eye plan run keep face fact group play stand increase early course change help line city door night light start kind story far hour game side water once book level car body young area money month different lot study job business issue field music color summer winter river ocean mountain forest garden window simple modern future bright quiet morning evening rain cloud storm bridge market street travel reason result moment memory choice answer letter machine science nature culture silence shadow distance silver golden picture flower planet signal coffee paper able above accept action activity actually add age ahead air allow almost alone already although always among appear apple approach arm art away baby ball band basic beach bear beautiful bird black blood blue bring build busy care case catch certain chair chance check clean clear climb close cold count cover create dark deal design difficult draw dream dress drink drop east easy effort empty exist fall family fast final flat fly food free friend front full fun glass goal gray green guess hair happy hard heat heavy hill hope hot huge idea inside instead join joy law less let love luck main meet middle mind near notice odd offer often outside pain pass past peace pick plus push quick race ready ring road rock role round rule safe save seat self send sign size skin sky sleep slow smile snow soft solve sort soul sound south space speak speed spend step stop strong sun sure table talk teach test top town tree true trust type view visit wait walk warm watch wear west win wish zero zone equal event value price trade sense faith done mark note grow land fish fire ship song fear pull rise flow spin jump roll bend lift grab dust sand iron gold wood silk rope nail bolt lock wire pipe fuel salt leaf seed root wing fur clay stone brick tile roof wall rail path lane lake pond wave foam mist dawn dusk noon tide gust frost mud soil vale peak cave knot thread blade drum verse rhyme tale myth saga pride calm bold keen vast deep lean mild pure rich poor wise fair kind wild tame dull neat thin wide tall firm glad grim raw bare mere core edge spot mass mode rate pace base task term unit name room next week class her his ago due cool nice red bad big four five six seven eight nine ten white yellow orange purple brown pink eat cut hit sit try pay buy fix mix swim rough smooth sharp sweet sour loud tight loose thick pale dim ripe fresh floor yard park shop bank farm cat dog pet horse bike plane cup box bag pan jar mug hat list vote math earn fill pour fold wrap drag toss kick throw carry hide learn rest put pile copy flip swap shed melt glow bloom burst shake shiver sprint dodge block guard chase escape rescue risk nurse pilot chef queen king knight sword shield crown tower castle arrow angle circle square texture height width length minute second third jazz quiz buzz fizz haze gaze maze anger shame grief envy guilt worry fog hail thunder breeze plain cliff shore ridge bay cove bread milk rice meat corn bean pie cake soup stew sugar staff crew pair twin flock tribe porch barn hall loft deck pier hut tent snap clap hum chime echo roar slim trim brand logo font style icon seal draft plot twist arch patch flaw nook".split(/\s+/);
const ENGLISH_EXT="ability able above accept account across action activity actually addition address adult affect afford afternoon agency agree ahead allow almost alone along already although always among amount analysis animal announce anybody anyone anything anyway appear apply approach argue arrive article artist aside aspect assume attack attempt attention attitude author available average avoid award aware baby balance ball bank base beat beautiful bed behavior behind belief benefit beside best better beyond bill billion bird birth black blood board boat bone border bottle bottom box brain branch bread break breath bring brother budget build building burn camera campaign cancer candidate capital captain career careful carry catch cell certain chain chair challenge chance character charge cheap check church citizen claim class clean climate clock coach coast collect college combine comfort command comment community compare complete computer concern condition conference congress connect contain continue control cook cool corner cotton count couple court cover create crime cross crowd current customer dark data daughter dead deal death debate decade declare defense degree deliver demand democratic department depend describe design desire detail determine device dialogue difficult dinner direct discover discuss disease doctor dollar double doubt dozen draw dream dress drink drive drop during duty absorb abstract achieve acid acquire activate adapt admire aerial alert algorithm alpine amber ancient anxious approximate archive arctic arrange assist atmosphere attribute authentic automatic balanced bandwidth barrier bedrock biology binary blend boost boulder brilliant browser buffer cache canyon cascade catalyst cave channel chip circuit clarify client cluster coastal column compile compiler component compose compound concentrate concrete confident configure coral creative crystal cursor cycle damage dashboard database debug decode delay deploy dense deposit depth diagram dimension directory disable distinct distribute divide document dynamic efficient elegant elevation enable encounter encode endpoint energy enhance ensure equation error estimate evolution exchange exclusive experiment explicit export extension extreme fabric factor failure familiar feature fiction filter fjord flag flexible fog formula forum fragment framework frequency frontier function gateway gradient graphic gravel grove gulf habitat harvest highland horizontal hub humid hypothesis image import install integer integrate interpret introduce isolate iteration jungle kelp kernel landscape lateral launch ledge linear logic loop lunar maintain marsh mass material maximum measure medium melody mineral minimum mixture module molecule monitor motion mutual narrative negative neutral neutron objective obstacle operate optimize orbit organic package parameter partial particle passive path pattern performance peripheral phase physics pipeline plasma platform plugin polygon port portal potential prime priority probe profile protocol pulse push query queue reactive realistic reference region render repository resource rigid root rotate runtime sample scale scenario schema section segment sensitive sequence shallow signal socket solid source stack steady status storage stream strict strategy submit subtle summit suspend table template terrain theory theme timber toggle track transform transport tunnel unique validate variable version verify vibrant virtual vital vulnerability wavelength wildcard workflow zone accent access adjust administrator advocate agenda allocate alternate ambient ambiguous analogous annotate anonymous artifact assemble assertion asynchronous avenue backup baseline benchmark boundary breakdown bundle bypass calculate calibrate capacity classify cognition coherent collaborate collision compact compatible competitive concurrent constraint consume contradiction coverage criterion customization declaration decrement deterministic diagnostic dispatch draft eager elaborate emit encapsulate estimation evaluate evolve exception expression facilitate fallback feasible feedback field format generate hash hierarchy identify impact implement increment inherit initialize inline inspect interact interface iterate justify latency lifecycle limit link local mechanism middleware migrate monotonic navigate network normalize notification overload parse persist platform predict promote property prototype provision reduce refactor refresh release reload replace request resolve restore retrieve revert rollback secure serialize singleton standard synchronize terminate timeout title transfer trigger union unlock upstream witness record simplify classify rotate integrate deploy compile expand restrict modify allocate convert replicate capture monitor broadcast authorize inspect coordinate subscribe isolate defer override inject execute compile render parse export render debug secure scope branch merge rebase commit push pull clone fork patch bundle minify lint test lint build run deploy host serve cache expire purge flush reset clear lock unlock enable disable toggle flag mask unmask allow block rate limit throttle queue drain flush retry fail succeed pass reject accept approve deny escalate resolve rollback checkpoint audit log trace metric observe measure count gauge histogram percentile bucket segment filter group pivot rank aggregate join split compress expand encrypt decrypt hash sign verify authenticate authorize federate provision scale replicate shard partition balance distribute coordinate discover register locate route proxy redirect forward reverse tunnel mask expose publish subscribe broadcast emit consume produce transform enrich filter deduplicate normalize validate sanitize escape encode decode serialize deserialize paginate sort index search rank score weight predict classify label cluster embed project reduce expand interpolate extrapolate simulate model estimate approximate".split(/\s+/);
const SPANISH="el la de que y a en un ser se no haber por con su para como estar tener le lo todo pero mas hacer este ir otro ese muy sin vez mucho saber sobre mismo tambien hasta dos querer entre primero desde grande poder decir bien poco poner cosa tanto hombre parecer nuestro tan donde ahora parte despues vida quedar siempre creer hablar llevar dejar nada cada seguir menos nuevo encontrar algo solo pensar trabajo casa agua mundo vivir sentir mujer mirar contar empezar esperar buscar entrar escribir perder noche luz fuego tierra cielo mar camino ciudad pueblo familia amigo libro tiempo manera momento lugar problema verdad palabra fuerza cambio historia ejemplo grupo pais pregunta respuesta calle puerta ventana flor arbol rio monte campo".split(/\s+/);
const FRENCH="le de un etre et a il avoir ne je son que se qui ce dans en du elle au pour pas vous par sur faire plus dire me on mon lui nous comme mais pouvoir avec tout aller voir bien autre comprendre alors sans donner peu encore aussi venir vouloir falloir prendre arriver croire mettre passer devoir parler trouver penser aimer porter laisser rester demander tenir sembler tomber jour temps homme femme enfant monde main vie eau feu terre ciel chemin maison nuit lumiere chose grand petit nouveau premier bon vrai ici maintenant toujours jamais souvent ville rue porte fenetre fleur arbre riviere montagne champ pays mot force histoire exemple groupe question reponse".split(/\s+/);
const GERMAN="der die und in den von zu das mit sich des auf fur ist im dem nicht ein eine als auch es an werden aus er hat dass sie nach wird bei einer um am sind noch wie einem uber einen so zum war haben nur oder aber vor zur bis mehr durch man sein wurde doch wenn schon hier alle wieder meine Zeit gegen vom ganz Mensch Leben Tag Jahr Hand Frau Mann Kind Welt Wasser Feuer Erde Himmel Weg Haus Nacht Licht gross klein neu gut alt jung hoch tief Stadt Strasse Tur Fenster Blume Baum Fluss Berg Feld Land Wort Kraft Geschichte Beispiel Gruppe Frage Antwort".split(/\s+/);
const LANGS={english:ENGLISH,"english 1k":ENGLISH.concat(ENGLISH_EXT),espanol:SPANISH,francais:FRENCH,deutsch:GERMAN};
const LANG_KEYS=Object.keys(LANGS);
const QUOTES=[
  {t:"short",w:"The only way to do great work is to love what you do.",a:"Steve Jobs"},
  {t:"short",w:"In the middle of every difficulty lies opportunity.",a:"Albert Einstein"},
  {t:"short",w:"A smooth sea never made a skilled sailor.",a:"Franklin D. Roosevelt"},
  {t:"short",w:"It does not matter how slowly you go as long as you do not stop.",a:"Confucius"},
  {t:"short",w:"Whether you think you can or you think you cannot, you are right.",a:"Henry Ford"},
  {t:"short",w:"Life is what happens when you are busy making other plans.",a:"John Lennon"},
  {t:"short",w:"It always seems impossible until it is done.",a:"Nelson Mandela"},
  {t:"short",w:"The secret of getting ahead is getting started.",a:"Mark Twain"},
  {t:"short",w:"You miss one hundred percent of the shots you never take.",a:"Wayne Gretzky"},
  {t:"short",w:"Be yourself; everyone else is already taken.",a:"Oscar Wilde"},
  {t:"short",w:"Two things are infinite: the universe and human stupidity; and I am not sure about the universe.",a:"Albert Einstein"},
  {t:"short",w:"In three words I can sum up everything I have learned about life: it goes on.",a:"Robert Frost"},
  {t:"medium",w:"The secret of getting ahead is getting started. The secret of getting started is breaking your complex overwhelming tasks into small manageable tasks, and then starting on the first one.",a:"Mark Twain"},
  {t:"medium",w:"Good habits are built one small choice at a time, and the days you least feel like showing up are the ones that count the most toward who you slowly become over the years.",a:""},
  {t:"medium",w:"The best way to learn a new skill is not to wait for motivation but to make the practice so simple and so regular that starting it feels easier than skipping it would.",a:""},
  {t:"medium",w:"Focus is a muscle that grows stronger each time you choose the harder task over the easy distraction, and like any muscle it rewards quiet consistency far more than rare intensity.",a:""},
  {t:"medium",w:"Success is not final, failure is not fatal: it is the courage to continue that counts. Never give in except to convictions of honor and good sense.",a:"Winston Churchill"},
  {t:"medium",w:"The future belongs to those who believe in the beauty of their dreams. Never stop learning, because life never stops teaching, and the moment you stop growing is the moment you begin to fade.",a:"Eleanor Roosevelt"},
  {t:"medium",w:"Anyone who has never made a mistake has never tried anything new. A person who never made a mistake never tried anything new.",a:"Albert Einstein"},
  {t:"medium",w:"Twenty years from now you will be more disappointed by the things that you did not do than by the ones you did do. Explore, dream, and discover.",a:"Mark Twain"},
  {t:"long",w:"Every great journey begins with a single uncertain step, taken not because the path ahead is clear but because standing still has finally become harder than moving forward into the unknown, and over time those scattered steps become a road that others will one day follow without ever knowing how rough it once was to walk.",a:""},
  {t:"long",w:"Patience is not simply the ability to wait, but the ability to keep a good attitude while waiting, to trust that the slow and quiet work you do today is gently shaping a tomorrow you cannot yet see, and to remember that almost nothing truly worth having arrives exactly when or how you expect that it will.",a:""},
  {t:"long",w:"Do not go where the path may lead; go instead where there is no path and leave a trail. What you do speaks so loudly that I cannot hear what you say. To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment.",a:"Ralph Waldo Emerson"},
  {t:"long",w:"I have not failed. I have just found ten thousand ways that will not work. Our greatest weakness lies in giving up. The most certain way to succeed is always to try just one more time and keep pushing forward no matter how hard the road ahead seems.",a:"Thomas Edison"},
];
/* ===== online quote pool ===== */
let _quotePool=[],_quoteLastIdx=-1,_quoteFetching=false,_quoteFetched=false,currentQuoteAttr="";
async function ensureQuotes(){if(_quoteFetched||_quoteFetching)return;_quoteFetching=true;try{const r=await fetch("/api/quotes");if(!r.ok)throw new Error();const d=await r.json();if(d.quotes&&d.quotes.length){_quotePool=d.quotes.slice();for(let i=_quotePool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[_quotePool[i],_quotePool[j]]=[_quotePool[j],_quotePool[i]];}}_quoteFetched=true;}catch(e){}_quoteFetching=false;}
function pickQuote(size){const local=QUOTES.filter(q=>q.t===size);if(!_quotePool.length){const q=rand(local.length?local:QUOTES);currentQuoteAttr=q.a||"";return q.w.split(/\s+/);}
  const pool=_quotePool.filter(q=>{const wc=q.text.split(/\s+/).length;if(size==="short")return wc<20;if(size==="long")return wc>30;return wc>=15&&wc<=35;});
  const src=pool.length?pool:_quotePool;
  let idx;let tries=0;do{idx=Math.floor(Math.random()*src.length);tries++;}while(tries<8&&src.length>1&&idx===_quoteLastIdx);
  _quoteLastIdx=idx;currentQuoteAttr=src[idx].author||"";
  return src[idx].text.split(/\s+/);}
const CODE=[
  {lang:"js",w:"function add(a, b) { return a + b; } const x = add(2, 3); console.log(x);"},
  {lang:"js",w:"const nums = [1, 2, 3, 4]; const doubled = nums.map((n) => n * 2).filter(n => n > 4);"},
  {lang:"js",w:"let count = 0; while (count < 10) { count += 1; } return count > 5 ? 'big' : 'small';"},
  {lang:"python",w:"def factorial(n): return 1 if n == 0 else n * factorial(n - 1)"},
  {lang:"python",w:"items = [x * x for x in range(10) if x % 2 == 0]; print(sum(items))"},
  {lang:"python",w:"with open('data.txt') as f: lines = [line.strip() for line in f.readlines()]"},
  {lang:"css",w:".btn { display: flex; padding: 8px 16px; border-radius: 12px; color: #ffffff; }"},
  {lang:"css",w:"@media (max-width: 768px) { .grid { grid-template-columns: 1fr; gap: 1rem; } }"},
  {lang:"rust",w:"fn main() { let mut sum = 0; for i in 0..10 { sum += i; } println!(\"{}\", sum); }"},
  {lang:"rust",w:"let v: Vec<i32> = (1..=5).map(|x| x * x).collect(); let total: i32 = v.iter().sum();"},
  {lang:"sql",w:"SELECT name, age FROM users WHERE age > 18 ORDER BY name ASC LIMIT 10;"},
  {lang:"sql",w:"UPDATE orders SET status = 'shipped' WHERE id = 42 AND paid = true;"},
];
const CODE_LANGS=["js","python","css","rust","sql"];
const THEMES={
  ice:{accent:"#6cd8f0",rgb:"108,216,240",bg:"#08090c",bg2:"#0c0e13"},mint:{premium:true,accent:"#5eead4",rgb:"94,234,212",bg:"#07090a",bg2:"#0b0e0e"},lime:{premium:true,accent:"#c6f24e",rgb:"198,242,78",bg:"#0a0b08",bg2:"#0e110b"},matrix:{premium:true,accent:"#46f08a",rgb:"70,240,138",bg:"#060a07",bg2:"#091109"},gold:{premium:true,accent:"#e7c14a",rgb:"231,193,74",bg:"#0b0a07",bg2:"#100e0a"},ember:{premium:true,accent:"#ff9a5c",rgb:"255,154,92",bg:"#0d0907",bg2:"#120c09"},sunset:{premium:true,accent:"#ff7e6b",rgb:"255,126,107",bg:"#0d0808",bg2:"#130b0a"},rose:{premium:true,accent:"#ff8fb0",rgb:"255,143,176",bg:"#0d090b",bg2:"#120b0e"},crimson:{premium:true,accent:"#ff5d6c",rgb:"255,93,108",bg:"#0c0708",bg2:"#120a0c"},cyber:{premium:true,accent:"#ff4dd8",rgb:"255,77,216",bg:"#0b070c",bg2:"#110b13"},violet:{premium:true,accent:"#b29cff",rgb:"178,156,255",bg:"#09080d",bg2:"#0d0c13"},ocean:{premium:true,accent:"#4aa8ff",rgb:"74,168,255",bg:"#07090d",bg2:"#0a0e14"},
  serika:{accent:"#e2b714",rgb:"226,183,20",bg:"#0a0903",bg2:"#111009"},dracula:{premium:true,accent:"#bd93f9",rgb:"189,147,249",bg:"#1e1f29",bg2:"#21222c"},botanical:{premium:true,accent:"#7ec99b",rgb:"126,201,155",bg:"#060a08",bg2:"#09100b"},coral:{premium:true,accent:"#ff7070",rgb:"255,112,112",bg:"#0d0808",bg2:"#130c0c"},midnight:{premium:true,accent:"#5c8fd6",rgb:"92,143,214",bg:"#040810",bg2:"#070f1c"},
  paper:{accent:"#0d9488",rgb:"13,148,136",bg:"#f4f1ea",bg2:"#fbf9f4",light:true},arctic:{accent:"#0ea5e9",rgb:"14,165,233",bg:"#eef2f7",bg2:"#f8fafc",light:true},latte:{accent:"#b45309",rgb:"180,83,9",bg:"#efe7da",bg2:"#f7f1e8",light:true},sakura:{accent:"#bf5c7a",rgb:"191,92,122",bg:"#fbf0f3",bg2:"#fff5f7",light:true},bamboo:{accent:"#5a8a5a",rgb:"90,138,90",bg:"#f4f7f0",bg2:"#f8faf5",light:true},
  aurora:   {premium:true,accent:"#00d4ff",rgb:"0,212,255",  bg:"#020b14",bg2:"#041520"},
  neonPink: {premium:true,accent:"#ff2d9b",rgb:"255,45,155",  bg:"#0d0009",bg2:"#150012"},
  forest:   {premium:true,accent:"#4ade80",rgb:"74,222,128",  bg:"#030a04",bg2:"#061008"},
  ultraviolet:{exclusive:"first10",  accent:"#e879f9",rgb:"232,121,249",bg:"#060308",bg2:"#0b0510"},
  summit:     {exclusive:"first50",  accent:"#f5c842",rgb:"245,200,66", bg:"#0a0900",bg2:"#110f04"},
  phantom:    {exclusive:"first100", accent:"#a78bfa",rgb:"167,139,250",bg:"#07060f",bg2:"#0c0b18"},
  sovereign:  {exclusive:"overlord", accent:"#ffd700",rgb:"255,215,0",  bg:"#080700",bg2:"#0e0c00"},
  terminus:   {exclusive:"vfyd",     accent:"#00ffc8",rgb:"0,255,200",  bg:"#010806",bg2:"#02100b"},
  obsidian:   {exclusive:"masterclass",accent:"#c8b8ff",rgb:"200,184,255",bg:"#050407",bg2:"#09080f"},
};
const SOUNDS={off:{label:"off",play(){}},click:{label:"click",play(c,sp){noise(c,sp?1400:1700,.2,.026,3.2)}},typewriter:{label:"typewriter",play(c,sp){noise(c,sp?2200:2600,.13,.02,4);tone(c,sp?170:210,.07,.05,"square")}},mechanical:{label:"mechanical",play(c,sp){noise(c,950,.18,.03,2.4);tone(c,sp?85:115,.16,.08,"triangle")}},thock:{label:"thock",play(c,sp){noise(c,520,.22,.035,2);tone(c,sp?70:95,.2,.1,"sine")}},cream:{label:"cream",play(c,sp){noise(c,1200,.14,.028,2.8);tone(c,sp?150:190,.1,.06,"sine")}},soft:{label:"soft",play(c,sp){tone(c,sp?300:400,.16,.1,"sine")}},pop:{label:"pop",play(c,sp){noise(c,sp?2400:2900,.16,.018,3.5)}},ribbon:{premium:true,label:"ribbon",play(c,sp){noise(c,sp?3000:3500,.11,.022,4.8);tone(c,sp?200:240,.055,.04,"sawtooth")}},hollow:{premium:true,label:"hollow",play(c,sp){noise(c,sp?360:430,.19,.04,1.7);tone(c,sp?58:76,.13,.14,"sine")}},clicky:{premium:true,label:"clicky",play(c,sp){noise(c,sp?1900:2300,.26,.014,5.2);tone(c,sp?1100:1300,.07,.018,"square")}},plonk:{premium:true,label:"plonk",play(c,sp){tone(c,sp?220:280,.22,.08,"sine");noise(c,sp?800:950,.1,.03,2)}},
  bamboo:{premium:true,label:"bamboo",play(c,sp){noise(c,sp?2200:2800,.19,.014,5.5);tone(c,sp?220:280,.08,.04,"sine")}},galaxy:{premium:true,label:"galaxy",play(c,sp){tone(c,sp?880:1100,.07,.13,"sine");tone(c,sp?1320:1650,.035,.1,"sine")}},neon:{premium:true,label:"neon",play(c,sp){noise(c,sp?3200:3900,.12,.016,5.8);tone(c,sp?1400:1800,.05,.018,"square")}},glassy:{premium:true,label:"glassy",play(c,sp){tone(c,sp?1100:1500,.11,.065,"sine");noise(c,sp?1500:1900,.045,.025,4)}},
  crystal: {premium:true,label:"crystal",  play(c,sp){tone(c,sp?2093:2637,.06,.12,"sine");tone(c,sp?4186:5274,.03,.08,"sine");}},
  vinyl:   {premium:true,label:"vinyl",    play(c,sp){noise(c,sp?600:750,.18,.045,1.2);tone(c,sp?110:140,.12,.12,"sine");}},
  astral:   {exclusive:"first10",  label:"astral",   play(c,sp){tone(c,sp?1760:2200,.08,.06,"sine");tone(c,sp?2640:3300,.04,.04,"sine");}},
  heritage: {exclusive:"first50",  label:"heritage", play(c,sp){tone(c,sp?330:440,.15,.09,"sine");noise(c,sp?600:750,.06,.03,1.5);}},
  sovereign:{exclusive:"overlord", label:"sovereign",play(c,sp){tone(c,sp?196:261,.18,.1,"sine");noise(c,sp?450:580,.1,.04,1.7);}},
  terminus: {exclusive:"vfyd",     label:"terminus", play(c,sp){noise(c,sp?2200:2800,.2,.016,5);tone(c,sp?1400:1800,.08,.018,"square");}},
  maestro:  {exclusive:"masterclass",label:"maestro",  play(c,sp){tone(c,sp?523:659,.1,.12,"sine");tone(c,sp?1047:1319,.05,.09,"sine");noise(c,sp?900:1100,.03,.02,3);}},
};
const FINGER_NAMES=["L pinky","L ring","L mid","L index","R index","R mid","R ring","R pinky","thumb"];
const FINGER={};(function(){const m={"L pinky":"qaz1!`~","L ring":"wsx2@","L mid":"edc3#","L index":"rfvtgb45$%","R index":"yhnujm67^&","R mid":"ik,8*<","R ring":"ol.9(>","R pinky":"p;/[]'\\=-0)?+}{:\"","thumb":" "};for(const f in m)for(const ch of m[f])FINGER[ch]=f;})();
const ACHS=[
  // ── COMMON ──
  {id:"first",   tier:"common",    ic:"🌱",name:"First Steps",    d:"complete your first test",                t:s=>s.runs>=1},
  {id:"warmup",  tier:"common",    ic:"📝",name:"Warm Up",         d:"complete 10 tests",                      t:s=>s.runs>=10},
  {id:"daily",   tier:"common",    ic:"📅",name:"Daily Check-In",  d:"finish a daily challenge",               t:s=>s.dailies>=1},
  {id:"poly",    tier:"common",    ic:"🌍",name:"Polyglot",        d:"type in 3 languages",                    t:s=>Object.keys(s.langs||{}).length>=3},
  // ── RARE ──
  {id:"ton",     tier:"rare",      ic:"💨",name:"Ton-Up",          d:"reach 100 wpm",                          t:s=>s.maxWpm>=100},
  {id:"century", tier:"rare",      ic:"💯",name:"Century",          d:"100 tests done",                         t:s=>s.runs>=100},
  {id:"marathon",tier:"rare",      ic:"🏃",name:"Marathoner",       d:"type 10,000 characters",                 t:s=>s.chars>=10000},
  {id:"flaw",    tier:"rare",      ic:"💎",name:"Flawless",         d:"finish a test at 100% accuracy",         t:s=>s.flawless>=1},
  {id:"streak",  tier:"rare",      ic:"🗓️",name:"Week Warrior",    d:"maintain a 7-day streak",                t:s=>streakDays(s)>=7},
  {id:"victor",  tier:"rare",      ic:"🏆",name:"Victor",           d:"win a race",                             t:s=>s.racesWon>=1},
  // ── EPIC ──
  {id:"blaze",   tier:"epic",      ic:"🔥",name:"Blazing",          d:"reach 120 wpm",                          t:s=>s.maxWpm>=120},
  {id:"sniper",  tier:"epic",      ic:"🎯",name:"Sniper",            d:"10 flawless runs",                       t:s=>s.flawless>=10},
  {id:"devoted", tier:"epic",      ic:"🧗",name:"Devoted",           d:"500 tests done",                         t:s=>s.runs>=500},
  {id:"champ",   tier:"epic",      ic:"👑",name:"Champion",          d:"win 10 races",                           t:s=>s.racesWon>=10},
  {id:"machine", tier:"epic",      ic:"⌨️",name:"Machine",           d:"type 100,000 characters",                t:s=>(s.chars||0)>=100000},
  {id:"ironclad",tier:"epic",      ic:"📆",name:"Ironclad",          d:"maintain a 30-day streak",               t:s=>streakDays(s)>=30},
  // ── LEGENDARY ──
  {id:"sonic",   tier:"legendary", ic:"🚀",name:"Supersonic",       d:"reach 150 wpm",                          t:s=>s.maxWpm>=150},
  {id:"elite",   tier:"legendary", ic:"🌟",name:"Elite",             d:"reach 180 wpm",                          t:s=>(s.maxWpm||0)>=180},
  {id:"apex",    tier:"legendary", ic:"🦅",name:"Apex",              d:"reach 200 wpm",                          t:s=>(s.maxWpm||0)>=200},
  {id:"centurion",tier:"legendary",ic:"🎖️",name:"Centurion",        d:"1,000 tests done",                       t:s=>s.runs>=1000},
  {id:"daychamp",tier:"legendary", ic:"🏅",name:"Daily Champion",   d:"finish #1 on the daily leaderboard",     t:s=>(s.dailyWins||0)>=1},
  {id:"overlord",tier:"legendary", ic:"👸",name:"Overlord",          d:"hold leaderboard #1 for 7 days",         t:s=>(s.lb1Days||0)>=7},
  // ── SECRET ──
  {id:"nightowl",tier:"secret",secret:true,ic:"🌙",name:"Night Owl",      d:"complete a test between midnight and 4 AM",t:s=>(s.nightOwl||0)>=1},
  {id:"numgame", tier:"secret",secret:true,ic:"🔢",name:"Numbers Game",   d:"finish a test with both numbers & punctuation on",t:s=>(s.numbersGame||0)>=1},
  {id:"turtle",  tier:"secret",secret:true,ic:"🐢",name:"Turtle Power",   d:"intentionally finish a test under 15 wpm",t:s=>(s.turtleRun||0)>=1},
  {id:"story",   tier:"secret",secret:true,ic:"🎭",name:"Storyteller",    d:"complete a short, medium, and long quote test",t:s=>Object.keys(s.quoteLens||{}).length>=3},
  {id:"spammer", tier:"secret",secret:true,ic:"🤖",name:"Spammer",         d:"get caught space-spamming to inflate your wpm", t:s=>(s.spamRuns||0)>=1},
  {id:"devfriend",tier:"secret",secret:true,ic:"🤝",name:"Dev's Friend",   d:"become friends with the tempo developer",        t:()=>friends.some(f=>f.dev)},
  // ── FOUNDING USERS (based on registration order) ──
  {id:"first10",  tier:"ultra",     ic:"🔮",name:"Founding Ten",      d:"one of the first 10 users on tempo",        t:s=>(s.userRank||0)>=1&&(s.userRank||0)<=10},
  {id:"first50",  tier:"legendary", ic:"🏔️",name:"Pioneer",           d:"one of the first 50 users on tempo",        t:s=>(s.userRank||0)>=1&&(s.userRank||0)<=50},
  {id:"first100", tier:"epic",      ic:"🎗️",name:"Early Adopter",     d:"one of the first 100 users on tempo",       t:s=>(s.userRank||0)>=1&&(s.userRank||0)<=100},
  {id:"first1000",tier:"rare",      ic:"🌐",name:"Early Supporter",   d:"one of the first 1,000 users on tempo",     t:s=>(s.userRank||0)>=1&&(s.userRank||0)<=1000},
  // ── VERIFIED (granted by dev) ──
  {id:"vfyd",    tier:"legendary", ic:"🛡️",name:"Verified",          d:"verified by a tempo developer",             t:()=>!!(verifiedMap&&verifiedMap[userId])},
  // ── DEVELOPER (special grant) ──
  {id:"devbadge",tier:"dev",       ic:'<span class="dev-ic">DEV</span>',name:"Developer · Founding Father",d:"granted to core developers of tempo",t:()=>!!(verifiedMap&&verifiedMap[userId]===2)},
  // ── PREMIUM ──
  {id:"premium",tier:"premium",    ic:'<span class="prem-ic">★</span>',name:"Premium Member",d:"lifetime premium supporter of tempo",t:()=>isPremium},
  // ── DONOR ──
  {id:"donor",   tier:"rare",      ic:"❤️",name:"Supporter",           d:"donated to support tempo's development",             t:()=>false},
  // ── MASTER CLASS ──
  {id:"masterclass",tier:"legendary",ic:"🎓",name:"Master Class Graduate",d:"complete every Master Class lesson across all age groups",t:()=>allMasterclassDone()},
  // ── HIDDEN (not shown in badge UI, awarded via special actions) ──
  {id:"bugrep",tier:"secret",secret:true,hidden:true,ic:"🐛",name:"Bug Hunter",d:"submitted a bug report to improve tempo",t:()=>false},
];
/* ===== typing tutor curriculum ===== */
const TUTOR_LEVELS=['beginner','intermediate','advanced'];
const TUTOR_AGES=['kids','teen','adult'];
function getLessonCompleted(){try{return JSON.parse(localStorage.getItem('tutorCompleted')||'[]');}catch(e){return[];}}
function markLessonCompleted(id){const c=getLessonCompleted();if(!c.includes(id)){c.push(id);try{localStorage.setItem('tutorCompleted',JSON.stringify(c));}catch(e){}}}
function isMCUnlocked(){return!!localStorage.getItem('tutorMCUnlocked');}
function isMCGrad(){return!!localStorage.getItem('tutorMCGrad');}
function allAdvancedDone(){const done=getLessonCompleted();return(TUTOR.advanced[tutorAge]||[]).every(l=>done.includes(l.id));}
function allMasterclassDone(){const done=getLessonCompleted();return TUTOR_AGES.some(age=>(TUTOR.masterclass[age]||[]).every(l=>done.includes(l.id)));}
const TUTOR={
  beginner:{
    kids:[
      {id:'bk1',title:'Home Row Heroes 🏠',focus:'F and J keys',keys:['f','j'],tip:'Feel the bumps on F and J — your index fingers live here. Never look down!',text:'f j f j fj jf ff jj fj jf dad jab fad add jag all fall lad sad ask'},
      {id:'bk2',title:'Meet Your Home Row 👋',focus:'A S D F J K L',keys:['a','s','d','f','j','k','l'],tip:'Left hand: A S D F. Right hand: J K L. Keep every finger touching its key.',text:'asd lkj ads lkj fall dad ask all lad sad desk glass flask slab glad add falls'},
      {id:'bk3',title:'First Real Words ✨',focus:'Home row words',keys:['a','s','d','f','j','k','l'],tip:'Great job! Now type real words without looking at your hands.',text:'fall dad ask all lad sad flask slab glad flak desk add salad falls dads asks halls shall'},
    ],
    teen:[
      {id:'bt1',title:'Home Row Foundation',focus:'ASDF JKL;',keys:['a','s','d','f','j','k','l',';'],tip:'Left index on F, right index on J. The semicolon is your right pinky.',text:'asd jkl fad lad ask all sad fall flask slab glad desk salad shall glass falls dads asks halls'},
      {id:'bt2',title:'Adding E and I',focus:'E and I',keys:['e','i'],tip:'Middle fingers reach up from D and K. Keep your other fingers anchored.',text:'side file fire like life idea else feed feel isle field files liked ideas tile hide side ride'},
      {id:'bt3',title:'Common Short Words',focus:'Flow and rhythm',keys:[],tip:'Speed comes from rhythm, not rushing. Type each word as one smooth motion.',text:'the and for are but not you all can her was one our out had him his how did get has let'},
    ],
    adult:[
      {id:'ba1',title:'Home Row Mastery',focus:'ASDF JKL;',keys:['a','s','d','f','j','k','l',';'],tip:'Never look at your hands. The home row is muscle memory — trust it.',text:'asd jkl fad lad all fall flask slab glad desk salad shall glass flak falls dads asks halls'},
      {id:'ba2',title:'Top Row Vowels',focus:'E I O U',keys:['e','i','o','u'],tip:'Reach up and back to your home row immediately. No lingering on the top row.',text:'fire here sure rule ride user outer order useful retire figure desire Europe outside ourself'},
      {id:'ba3',title:'Most Common Words',focus:'Flow',keys:[],tip:'Sixty percent of English text uses only 300 words. Master these for a massive speed jump.',text:'the and that have with this they from line also some what when make like time just know take'},
    ],
  },
  intermediate:{
    kids:[
      {id:'ik1',title:'Top Row Adventure 🚀',focus:'QWERTY top row',keys:['q','w','e','r','t','y','u','i','o','p'],tip:'Reach up from the home row and snap back. Think of your fingers as springs!',text:'type write query tower power route every try quite upper tower write power tower route query very'},
      {id:'ik2',title:'Fun Sentences 📖',focus:'Full keyboard',keys:[],tip:'Real sentences mix everything. Take it steady — accuracy beats speed every time.',text:'the quick dog sat on a log and had a big jug of milk after a long walk in the warm sun today'},
      {id:'ik3',title:'Speed Words Sprint 💨',focus:'Common words fast',keys:[],tip:'Short words are your speedboost. They should feel instant — no thinking!',text:'cat dog run jump play swim read book tree bird fish rain snow sun star sky fun big red hot new'},
    ],
    teen:[
      {id:'it1',title:'Full Top Row',focus:'All top row keys',keys:['q','w','r','t','y','u','o','p'],tip:'Combine home row with the full top row. Economy of movement is everything.',text:'pretty world quiet every poetry theory proper worth require report write worry tower power upper query'},
      {id:'it2',title:'Bottom Row Drill',focus:'Z X C V B N M',keys:['z','x','c','v','b','n','m'],tip:'Bottom row needs the most stretch. Keep wrists flat and let your fingers do all the work.',text:'next move verb calm blame black climb above basic nerve become combined vibrant Xbox axle'},
      {id:'it3',title:'Punctuation Flow',focus:'. , ! ?',keys:['.', ','],tip:'Right pinky handles comma and period. Do not pause — punctuation is part of the rhythm.',text:'Hello, world. How are you? I am great, thank you. Keep going. Nice work! One more line, then done.'},
    ],
    adult:[
      {id:'ia1',title:'Rhythm Training',focus:'Cadence over speed',keys:[],tip:'Type each word as a single unit, not letter-by-letter. Rhythm unlocks speed.',text:'across beyond certain detail effect entire finger growth happen inside jungle kernel likely method normal object period quality result signal target unique verify window yellow zealous'},
      {id:'ia2',title:'Weak Finger Drills',focus:'Pinkies and ring fingers',keys:['a','q','z','p',';','l','o','.'],tip:'Pinkies and ring fingers are the bottleneck for most typists. Direct practice fixes this fast.',text:'plaza qualms azure quasi zeal quiz papa papal loll poll loop puzzle people apple topple zealous polar poll loop'},
      {id:'ia3',title:'Digraph Mastery',focus:'TH HE IN ER',keys:['t','h','e','i','n','r'],tip:'The top 10 letter pairs cover 30% of all English. Flow between them without stopping.',text:'the then there their these think thing three rather within either through mother father brother another together whether'},
    ],
  },
  advanced:{
    kids:[
      {id:'ak1',title:'Speed Challenge 🏆',focus:'Top speed',keys:[],tip:'You know all the keys — now go as fast as you can while staying accurate!',text:'the quick brown fox jumps over the lazy dog and then runs back to jump again very fast every single day'},
      {id:'ak2',title:'Big Words Master 🧠',focus:'Long words',keys:[],tip:'Big words are small chunks linked together. Spot the parts and type each chunk smoothly.',text:'butterfly important different computer breakfast tomorrow remember beautiful wonderful everything yesterday everybody celebration'},
    ],
    teen:[
      {id:'at1',title:'Speed Sentences',focus:'Push 100+ WPM',keys:[],tip:'These sentences flow fast. Find your rhythm and push through without stopping to fix errors.',text:'the important thing is to keep moving forward even when the path gets difficult because every expert was once a beginner who refused to quit'},
      {id:'at2',title:'Numbers and Symbols',focus:'Number row',keys:['1','2','3','4','5','6','7','8','9','0'],tip:'Number row is pure reach. Practice the motion until it is automatic — no looking.',text:'Order 42 items at $7.99. Call 555-1234 before 9 AM. The score was 103 to 88. Pin: 2847. Row 3, column 16.'},
      {id:'at3',title:'Code Patterns',focus:'Special characters',keys:[],tip:'Programming characters live at the edges of the keyboard. Consistent reach paths build speed.',text:'const x = 42; if (x > 10) { return true; } let arr = [1, 2, 3]; arr.push(x); console.log(arr);'},
    ],
    adult:[
      {id:'aa1',title:'Alternating Hand Drill',focus:'Hand alternation',keys:[],tip:'Words alternating between hands are the fastest to type. These patterns wire that pathway directly.',text:'world field laugh right blame ivory vigor turbo panel mantle formal social penalty element visual problem signal profit handle formal theory burial'},
      {id:'aa2',title:'High-Density Prose',focus:'130+ WPM target',keys:[],tip:'At elite speeds you stop thinking about keys entirely. Let words arrive as whole units.',text:'in the pursuit of speed one must first abandon the pursuit of speed and focus entirely on the present word the rhythm the flow the breath'},
      {id:'aa3',title:'Personal Best Attack',focus:'Max speed',keys:[],tip:'Short common words typed rhythmically are the fastest possible text. Go for broke.',text:'to be or not to be that is the question we ask when we type and type and go and flow and type all day'},
    ],
  },
  masterclass:{
    kids:[
      {id:'mc_k1',title:'Speed Burst 🔥',focus:'Maximum typing speed',keys:[],tip:'Forget accuracy — go as fast as you possibly can. Speed first, precision later.',text:'cat bat hat run fun sun dog log big red hot new box fox six mix fix sit hit bit fit kit wit'},
      {id:'mc_k2',title:'Tongue Twister 🌀',focus:'Tricky letter combos',keys:[],tip:'These strange combos train your fingers to handle the hardest patterns. Slow down if you need to.',text:'she sells seashells six slim slippery sleds red lorry yellow lorry black bugs bleed blue blood bad blood'},
      {id:'mc_k3',title:'Grand Finale 🏆',focus:'Full speed on real sentences',keys:[],tip:'The hardest kids lesson on tempo. Type every word as smoothly and quickly as you can!',text:'the quick brown fox jumps over the lazy dog then runs back to leap again every single bright day with joy'},
    ],
    teen:[
      {id:'mc_t1',title:'Code Sprint ⚡',focus:'Programming patterns at speed',keys:[],tip:'Every developer types code every day. Master this rhythm and your coding speed will skyrocket.',text:'function max(a, b) { return a > b ? a : b; } let nums = [3, 1, 4, 1, 5]; nums.sort((a, b) => a - b);'},
      {id:'mc_t2',title:'Scholarly Prose 📚',focus:'Complex academic vocabulary',keys:[],tip:'Elite typists handle any word without hesitation. Let each syllable flow into the next without pausing.',text:'the juxtaposition of extraordinary circumstances with mundane details creates sophisticated ambiguity throughout the narrative structure'},
      {id:'mc_t3',title:'The Gauntlet 🏆',focus:'Peak difficulty',keys:[],tip:'The hardest teen lesson on tempo. If you can type this cleanly you are in the top 1 percent.',text:'prerequisites infrastructure acknowledgement incomprehensible misrepresentation disproportionate unconstitutional circumnavigation epistemological'},
    ],
    adult:[
      {id:'mc_a1',title:'Dense Code 💻',focus:'Production-grade code at speed',keys:[],tip:'Real senior-level code is dense and unforgiving. Build the muscle memory to type this on autopilot.',text:'const fn = (arr) => arr.reduce((acc, x) => ({...acc, [x.id]: x}), {}); export default fn;'},
      {id:'mc_a2',title:'Academic Elite 📖',focus:'Highest-level vocabulary at speed',keys:[],tip:'Academic prose at speed requires total hand-brain harmony. Let words arrive as complete whole units.',text:'epistemological implications of quantum indeterminacy necessitate comprehensive reassessment of philosophical frameworks regarding causality and determinism'},
      {id:'mc_a3',title:'The Gauntlet 🏆',focus:'Absolute maximum difficulty',keys:[],tip:'The hardest lesson in tempo. You are among the elite few who reach this. Type with precision and flow.',text:'transcendent philosophical frameworks necessitate comprehensive epistemological reassessment within paradigmatic structural constraints of contemporary academia'},
    ],
  },
};
/* dev credentials live in server env vars — verified server-side via /api/dev-verify */
const cfg={mode:"time",timeSel:30,wordsSel:25,quoteSel:"medium",codeSel:"js",lang:"english",punctuation:false,numbers:false,theme:"ice",sound:"off",caret:"line",diff:"normal",feel:"smooth",blind:false,keyboard:"letters",aurora:"color",customText:"",freedom:false,confidence:"off",stopErr:"off",quickEnd:false,repeatQuote:false,minSpeed:0,minAcc:0,testSize:"normal",funbox:"off",alwaysDecimal:false,quickRestart:true};
/* ===== test size (premium sizes are gold-starred) ===== */
const TEST_SIZES={"extra small":1.3,"small":1.7,"normal":2.25,"big":2.95,"extra big":3.7};
const FREE_SIZE="normal"; // only size free users can use; the rest are premium
/* ===== fun box — premium-only text transforms (inspired by monkeytype) ===== */
const FUNBOX={
  off:{label:"off"},
  allcaps:{label:"ALL CAPS",t:w=>w.toUpperCase()},
  randomcase:{label:"rAnDoM",t:w=>w.split("").map(c=>Math.random()<.5?c.toUpperCase():c.toLowerCase()).join("")},
  capitals:{label:"Capitals",t:w=>w?w[0].toUpperCase()+w.slice(1):w},
  doubled:{label:"doubled",t:w=>w.split("").map(c=>c+c).join("")},
  backwards:{label:"backwards",t:w=>w.split("").reverse().join("")},
  gibberish:{label:"gibberish",t:w=>{const a="abcdefghijklmnopqrstuvwxyz";let s="";for(let i=0;i<w.length;i++)s+=a[0|Math.random()*26];return s;}}
};
function applyFunbox(words){const f=FUNBOX[cfg.funbox];if(!f||!f.t||!isPremium)return words;return words.map(w=>w?f.t(w):w);}
/* ===== storage ===== */
/* shared ops use /api/room (cross-device); local ops use localStorage */
async function _shGet(k){try{const r=await fetch('/api/room?k='+encodeURIComponent(k));if(!r.ok)return null;const t=await r.text();return t==='null'?null:t;}catch(e){return null;}}
function _shSet(k,v){return fetch('/api/room',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({k,v})}).catch(()=>{});}
async function _shDel(k){try{await fetch('/api/room?k='+encodeURIComponent(k),{method:'DELETE'});}catch(e){}}
async function _shList(p){try{const r=await fetch('/api/room?prefix='+encodeURIComponent(p));if(!r.ok)return[];return await r.json();}catch(e){return[];}}
const store={has:true,
  async get(k,sh){if(sh)return _shGet(k);try{return localStorage.getItem(k);}catch(e){return null;}},
  set(k,v,sh){if(sh)return _shSet(k,v);try{localStorage.setItem(k,v);}catch(e){}return Promise.resolve();},
  async del(k,sh){if(sh)return _shDel(k);try{localStorage.removeItem(k);}catch(e){}},
  async list(prefix,sh){if(sh)return _shList(prefix);const out=[];try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith(prefix))out.push(k);}}catch(e){}return out;},
};
async function getShared(k){const v=await store.get(k,true);if(v==null)return null;try{return JSON.parse(v);}catch(e){return null;}}
function setShared(k,o){return store.set(k,JSON.stringify(o),true);}
function getUtok(){try{return localStorage.getItem('_utok')||'';}catch(e){return '';}}
function setUtok(tok){try{if(tok)localStorage.setItem('_utok',tok);}catch(e){}}
let best=0,history=[],customThemes={},userId="",userName="",stats={runs:0,chars:0,flawless:0,racesWon:0,dailies:0,maxWpm:0,totalSecs:0,dailyWins:0,lb1Days:0,nightOwl:0,numbersGame:0,turtleRun:0,spamRuns:0,userRank:0,quoteLens:{},days:{},langs:{}},unlocked=[],devMode=false,verifiedMap={},isCheater=false,googlePic="",googleSignedIn=false;
let _lastValidWpm=-1,_lastValidTs=0,_devCreds=null,_ds="",_googleCredential=null,_pendingIdSync=false,_googleEmail="";
function _acctEmail(){return _googleEmail||"";}
function _dh(ct){const h={};if(_devCreds){if(_devCreds.isOwner!==false){h['X-Dev-User']=_devCreds.u;h['X-Dev-Pass']=_devCreds.p;}else if(_devCreds.token){h['X-Dev-Token']=_devCreds.token;}}if(ct)h['Content-Type']='application/json';return h;}
let _lastQuoteWords=[];
let isPremium=false;
let tutorLevel='beginner',tutorAge='adult',tutorLesson=0;
let sessionRaceCount=0;
let showcaseBadge="",lbSortMode="wpm";

function randCode(n){n=n||4;const A="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let s="";for(let i=0;i<n;i++)s+=A[Math.floor(Math.random()*A.length)];return s;}
function parseDay(k){return Date.UTC(+k.slice(0,4),+k.slice(4,6)-1,+k.slice(6,8));}
function streakDays(s){const days=Object.keys(s.days||{}).sort();if(!days.length)return 0;let max=1,cur=1;for(let i=1;i<days.length;i++){if((parseDay(days[i])-parseDay(days[i-1]))===86400000)cur++;else cur=1;if(cur>max)max=cur;}return max;}
/* ===== ad protection ===== */
let _adObserver=null;
function _buildAdEl(side){
  const a=document.createElement('a');
  a.href='https://precisionworkz.net';a.target='_blank';a.rel='noopener noreferrer';
  a.className='side-ad side-ad-'+side;
  a.innerHTML='<div class="sad-badge">Ad</div><div class="sad-logo">precisionworkz<span class="sad-dot">.</span></div><div class="sad-headline">Web dev & security services</div><div class="sad-body">Custom software · security · consulting</div><div class="sad-cta">precisionworkz.net</div><div class="sad-by">professional dev & security</div>';
  return a;
}
function _ensureAds(){
  if(isPremium)return;
  ['l','r'].forEach(side=>{
    let el=document.querySelector('.side-ad.side-ad-'+side);
    if(!el){
      el=_buildAdEl(side);document.body.appendChild(el);
      if(_adObserver)_adObserver.observe(el,{attributes:true,attributeFilter:['style','class']});
    }else{
      el.style.removeProperty('display');el.style.removeProperty('visibility');el.style.removeProperty('opacity');
      el.removeAttribute('hidden');
    }
  });
}
function injectAds(){
  if(isPremium)return;
  if(_adObserver){_adObserver.disconnect();_adObserver=null;}
  _ensureAds();
  _adObserver=new MutationObserver(muts=>{
    if(isPremium){_adObserver.disconnect();_adObserver=null;return;}
    let needCheck=false;
    for(const m of muts){
      if(m.type==='childList'&&m.removedNodes.length){
        m.removedNodes.forEach(n=>{if(n.classList&&n.classList.contains('side-ad'))needCheck=true;});
      }
      if(m.type==='attributes'){
        const t=m.target;if(t.classList&&t.classList.contains('side-ad')){
          t.style.removeProperty('display');t.style.removeProperty('visibility');t.style.removeProperty('opacity');t.removeAttribute('hidden');
        }
      }
    }
    if(needCheck)setTimeout(_ensureAds,50);
  });
  _adObserver.observe(document.body,{childList:true});
  document.querySelectorAll('.side-ad').forEach(ad=>_adObserver.observe(ad,{attributes:true,attributeFilter:['style','class']}));
}
function _hideAdsForPremium(){
  if(_adObserver){_adObserver.disconnect();_adObserver=null;}
  document.querySelectorAll('.side-ad').forEach(el=>el.remove());
}
async function loadState(){
  best=+(await store.get("pb"))||0;
  try{history=JSON.parse(await store.get("hist")||"[]");}catch(e){history=[];}
  try{customThemes=JSON.parse(await store.get("themes")||"{}");Object.assign(THEMES,customThemes);}catch(e){}
  try{const o=JSON.parse(await store.get("stats")||"{}");stats=Object.assign(stats,o);stats.days=stats.days||{};stats.langs=stats.langs||{};}catch(e){}
  try{unlocked=JSON.parse(await store.get("badges")||"[]");}catch(e){unlocked=[];}
  try{showcaseBadge=localStorage.getItem("showcase")||"";}catch(e){showcaseBadge="";}
  try{const s=await store.get("cfg");if(s){const o=JSON.parse(s);["theme","sound","caret","diff","feel","blind","keyboard","aurora","lang","freedom","confidence","stopErr","quickEnd","repeatQuote","minSpeed","minAcc","testSize","funbox","alwaysDecimal","quickRestart"].forEach(k=>{if(o[k]!==undefined)cfg[k]=o[k];});if(!TEST_SIZES[cfg.testSize])cfg.testSize=FREE_SIZE;if(!FUNBOX[cfg.funbox])cfg.funbox="off";if(typeof cfg.keyboard==="boolean")cfg.keyboard=cfg.keyboard?"letters":"off";}}catch(e){}_log("loading config from localStorage");
  if(!LANGS[cfg.lang])cfg.lang="english";
  userId=await store.get("uid"); if(!userId){userId="u"+Math.random().toString(36).slice(2,10);store.set("uid",userId);}
  // v2.4 dual-identity migration: split the legacy single uid into a
  // _localUid (anonymous identity, never hits the server) and a _googleUid
  // (online identity, tied to Google sign-in). On first boot after the
  // upgrade we copy current stats into the slot that matches the user's
  // current sign-in state, then leave both untouched on subsequent boots.
  if(!localStorage.getItem('_v24Migrated')){
    try{
      const wasOnline=(await store.get('_glogin'))==='1';
      if(wasOnline){
        localStorage.setItem('_googleUid',userId);
        const fresh='u'+Math.random().toString(36).slice(2,12);
        localStorage.setItem('_localUid',fresh);
        // Current localStorage stats/badges/history belong to the online slot.
        try{localStorage.setItem('stats_online',localStorage.getItem('stats')||'{}');}catch(e){}
        try{localStorage.setItem('badges_online',localStorage.getItem('badges')||'[]');}catch(e){}
        try{localStorage.setItem('history_online',JSON.stringify(history)||'[]');}catch(e){}
      } else {
        localStorage.setItem('_localUid',userId);
        try{localStorage.setItem('stats_local',localStorage.getItem('stats')||'{}');}catch(e){}
        try{localStorage.setItem('badges_local',localStorage.getItem('badges')||'[]');}catch(e){}
        try{localStorage.setItem('history_local',JSON.stringify(history)||'[]');}catch(e){}
      }
      localStorage.setItem('_v24Migrated','1');
      // Suppress the once-per-device migration toast right after boot finishes.
      sessionStorage.setItem('_v24ToastPending','1');
    }catch(e){}
  }
  _ds=localStorage.getItem("_ds")||"";if(!_ds){_ds=Math.random().toString(36).slice(2,10)+Date.now().toString(36);localStorage.setItem("_ds",_ds);}
  userName=await store.get("uname")||"";
  if(userId){try{const _sn=await _shGet('uname:'+userId);if(_sn&&typeof _sn==='string'&&_sn.length>0&&_sn!=='null'){userName=_sn;try{localStorage.setItem("uname",_sn);}catch(e){}}}catch(e){}}
  if(!userName){userName="racer-"+randCode(3).toLowerCase();store.set("uname",userName);}
  // Background: sync username to server so about page supporters list shows real names
  if(userId&&userName&&!userName.startsWith('racer-')){const _st=getUtok();if(_st)fetch('/api/room',{method:'POST',headers:{'Content-Type':'application/json','X-User-Token':_st},body:JSON.stringify({k:'uname:'+userId,v:userName})}).catch(()=>{});}
  devMode=false;try{localStorage.removeItem("dev");localStorage.removeItem("_tSeal");}catch(e){}
  let _serverFlagged=false,_serverFlagChecked=false;
  googlePic=await store.get("_gpic")||"";
  googleSignedIn=(await store.get("_glogin"))==="1"||googlePic!=="";
  loadFavorites();
  // Boot fetches: run independent calls in parallel instead of awaiting in
  // sequence. Cuts ~3-4s of chained network latency on slow links / cold KV.
  if(userId){
    const _rk='_regAt:'+userId;
    let _skipReg=false;
    try{const v=parseInt(localStorage.getItem(_rk)||'0',10);if(stats.userRank&&v&&Date.now()-v<6*3600000)_skipReg=true;}catch(e){}
    const _fck="_fc_"+userId;
    let _flagCached=null;
    try{const c=JSON.parse(localStorage.getItem(_fck)||"null");if(c&&!c.flagged&&Date.now()-c.t<300000){_flagCached=c;_serverFlagChecked=true;}}catch(e){}
    const _dgk="_dg_"+userId;
    let _skipDg=false;
    try{const c=JSON.parse(localStorage.getItem(_dgk)||"null");if(c&&c.t&&Date.now()-c.t<300000)_skipDg=true;}catch(e){}
    const _regP=_skipReg?Promise.resolve(null):fetch("/api/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({userId})}).then(r=>r.ok?r.json().catch(()=>null):null).catch(()=>null);
    const _flagP=_flagCached?Promise.resolve(_flagCached):fetch("/api/flag?check="+encodeURIComponent(userId)).then(r=>r.ok?r.json().catch(()=>null):null).catch(()=>null);
    const _premP=fetch('/api/premium?userId='+encodeURIComponent(userId)).then(r=>r.ok?r.json().catch(()=>null):null).catch(()=>null);
    const _duP=getShared('devunlock:'+userId).catch(()=>null);
    const _dgP=_skipDg?Promise.resolve(null):getShared('devgrant:'+userId).catch(()=>null);
    const _friendsP=loadFriends();
    const _statsP=loadStatsFromServer();
    const [rd,fd,pd,_du,dg]=await Promise.all([_regP,_flagP,_premP,_duP,_dgP]);
    await Promise.all([_friendsP,_statsP]);
    if(rd&&rd.rank){
      if(rd.rank!==(stats.userRank||0)){stats.userRank=rd.rank;saveStats();checkAchievements();}
      try{localStorage.setItem(_rk,String(Date.now()));}catch(e){}
    }
    if(fd){
      _serverFlagChecked=true;
      if(!fd.flagged){try{localStorage.setItem(_fck,JSON.stringify({...fd,t:Date.now()}));}catch(e){}}
      else{try{localStorage.removeItem(_fck);}catch(e){_serverFlagged=true;isCheater=true;}if(fd.flagged){_serverFlagged=true;isCheater=true;}}
    }
    isPremium=!!(pd&&pd.ok&&pd.premium);
    if(_du){try{await devUnlockAll();}catch(e){}}
    if(!_skipDg){
      if(dg&&typeof dg==='object'){
        let dgChanged=false;
        if(Array.isArray(dg.badges)&&dg.badges.length){unlocked=[...new Set([...unlocked,...dg.badges])];store.set('badges',JSON.stringify(unlocked));dgChanged=true;}
        if(typeof dg.totalSecs==='number'&&dg.totalSecs>0){stats.totalSecs=(stats.totalSecs||0)+dg.totalSecs;store.set('stats',JSON.stringify(stats));dgChanged=true;}
        if(dgChanged){try{await store.del('devgrant:'+userId,true);}catch(e){}sealStats();toast('✨ dev grant applied');}
        try{localStorage.removeItem(_dgk);}catch(e){}
      }else{try{localStorage.setItem(_dgk,JSON.stringify({t:Date.now()}));}catch(e){}}
    }
  }
  if(userId&&stats.userRank&&stats.userRank<=1000&&!sessionStorage.getItem("_urw")){sessionStorage.setItem("_urw","1");setShared("ur:"+userId,stats.userRank);}
  if(isCheater&&_serverFlagChecked&&!_serverFlagged){isCheater=false;toast("you have been cleared — welcome back");}
  if(isPremium)console.log('tempo · premium active ✓');
  // Clamp timeSel to 120s for non-premium users (keep free cap)
  if(!isPremium&&cfg.timeSel>120)cfg.timeSel=120;
  if(!isPremium&&cfg.feel==='ultra')cfg.feel='smooth';
  if(!isPremium&&cfg.testSize!==FREE_SIZE)cfg.testSize=FREE_SIZE; // premium-only sizes
  if(!isPremium&&cfg.funbox!=='off')cfg.funbox='off'; // fun box is premium-only
  // Hide ads for premium; auto-activate load screen if never set
  if(isPremium){_hideAdsForPremium();if(!localStorage.getItem('loadTheme'))localStorage.setItem('loadTheme','pulse');}else{injectAds();}
  checkAchievements(); // unlock any badges earned from stored stats (e.g. founding rank)
  if(localStorage.getItem('_bugRepBadge')==='1'){localStorage.removeItem('_bugRepBadge');if(!unlocked.includes('bugrep')){unlocked.push('bugrep');saveStats();setTimeout(()=>toast('🐛 Bug Hunter badge unlocked!'),2000);}}
  sealStats();
  applyFontSize();
  // v2.4 dual-identity one-time toast — fires after the migration has run
  // so the user understands why local mode looks different.
  if(sessionStorage.getItem('_v24ToastPending')){
    sessionStorage.removeItem('_v24ToastPending');
    setTimeout(()=>{toast(googleSignedIn?'tempo now keeps local + signed-in progress separate. Your account data is safe.':'tempo now keeps local + signed-in progress separate. Sign in with Google to see your full account.');},900);
  }
  startPresenceHeartbeat();
  console.log('tempo · ready — '+userName+(googleSignedIn?' · signed in':'')+(verifiedMap&&verifiedMap[userId]===2?' · dev':''));
}
function save(){_log("saving config to localStorage");store.set("pb",String(best));store.set("hist",JSON.stringify(history.slice(-200)));store.set("themes",JSON.stringify(customThemes));store.set("cfg",JSON.stringify({theme:cfg.theme,sound:cfg.sound,caret:cfg.caret,diff:cfg.diff,feel:cfg.feel,blind:cfg.blind,keyboard:cfg.keyboard,aurora:cfg.aurora,lang:cfg.lang,freedom:cfg.freedom,confidence:cfg.confidence,stopErr:cfg.stopErr,quickEnd:cfg.quickEnd,repeatQuote:cfg.repeatQuote,minSpeed:cfg.minSpeed,minAcc:cfg.minAcc,testSize:cfg.testSize,funbox:cfg.funbox,alwaysDecimal:cfg.alwaysDecimal,quickRestart:cfg.quickRestart}));}
function saveStats(){store.set("stats",JSON.stringify(stats));store.set("badges",JSON.stringify(unlocked));scheduleServerSave();}
function sealStats(){}
function checkSeal(){return true;}
/* ===== server-backed stats/badges =====
 * Debounce is short (5s) so a finished race is on the server before the user
 * realistically gets to another device. beforeunload flushes via keepalive
 * so closing the tab mid-window still gets the write off. The combination
 * removes the "stats not syncing across devices" gap. */
let _svrSaveTimer=null;
function scheduleServerSave(){clearTimeout(_svrSaveTimer);_svrSaveTimer=setTimeout(saveStatsToServer,5000);}
async function saveStatsToServer(opts){if(!userId)return;const tok=getUtok();if(!tok)return;const keepalive=!!(opts&&opts.keepalive);try{const h={'Content-Type':'application/json','X-User-Token':tok};const init=k=>({method:'POST',headers:h,body:JSON.stringify(k),keepalive});await Promise.all([fetch('/api/room',init({k:'ustats:'+userId,v:stats})).catch(()=>{}),fetch('/api/room',init({k:'ubadges:'+userId,v:unlocked})).catch(()=>{})]);}catch(e){}}
/* ===== live presence counter =====
 * Sends a heartbeat every 30s with a random per-tab session id. The id is
 * generated client-side, stored only in sessionStorage, and is never tied
 * to the user's uid. Server keeps a sorted set of heartbeats and returns
 * the count of entries in the last 90s. Pauses while the tab is hidden so
 * idle background tabs don't keep inflating the number.
 */
function _getPresenceSid(){
  try{
    let s=sessionStorage.getItem('_psid');
    if(s&&s.length>=8)return s;
    s='p_'+Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-6);
    sessionStorage.setItem('_psid',s);
    return s;
  }catch(e){return 'p_'+Math.random().toString(36).slice(2,12);}
}
let _presenceIv=null;
async function _presencePing(){
  const sid=_getPresenceSid();
  try{
    const r=await fetch('/api/presence',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({sid})});
    const d=await r.json().catch(()=>null);
    if(d&&typeof d.count==='number'){
      const el=document.getElementById('liveOnline');
      const chip=document.getElementById('liveChip');
      if(el)el.textContent=d.count.toLocaleString();
      if(chip)chip.classList.add('ready');
    }
  }catch(e){}
}
function startPresenceHeartbeat(){
  if(_presenceIv)return;
  _presencePing();
  _presenceIv=setInterval(()=>{if(document.visibilityState==='visible')_presencePing();},30000);
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')_presencePing();});
}
// Flush pending stats save before the page is closed/refreshed. keepalive
// keeps the fetch alive past unload.
window.addEventListener('pagehide',()=>{if(_svrSaveTimer){clearTimeout(_svrSaveTimer);_svrSaveTimer=null;saveStatsToServer({keepalive:true});}});
window.addEventListener('beforeunload',()=>{if(_svrSaveTimer){clearTimeout(_svrSaveTimer);_svrSaveTimer=null;saveStatsToServer({keepalive:true});}});
async function loadStatsFromServer(){if(!userId)return;try{const[sr,br]=await Promise.all([getShared('ustats:'+userId),getShared('ubadges:'+userId)]);let ch=false;if(sr&&typeof sr==='object'){const nk=['runs','chars','flawless','racesWon','dailies','maxWpm','totalSecs','dailyWins','lb1Days','nightOwl','numbersGame','turtleRun','spamRuns'];for(const k of nk)if(typeof sr[k]==='number'&&sr[k]>(stats[k]||0))stats[k]=sr[k];if(sr.days&&typeof sr.days==='object')for(const[d,v]of Object.entries(sr.days))stats.days[d]=Math.max(stats.days[d]||0,v);if(sr.langs&&typeof sr.langs==='object')for(const[l,v]of Object.entries(sr.langs))stats.langs[l]=Math.max(stats.langs[l]||0,v);if(sr.quoteLens&&typeof sr.quoteLens==='object')Object.assign(stats.quoteLens,sr.quoteLens);if(typeof sr.userRank==='number'&&sr.userRank>0)stats.userRank=sr.userRank;ch=true;}if(Array.isArray(br)&&br.length){const before=unlocked.length;unlocked=[...new Set([...unlocked,...br.filter(id=>typeof id==='string')])];if(unlocked.length!==before)ch=true;}if(ch){store.set('stats',JSON.stringify(stats));store.set('badges',JSON.stringify(unlocked));console.log('tempo · account synced ✓  '+unlocked.length+' badges · best '+stats.maxWpm+' wpm');}}catch(e){}
  try{const _snc=await getShared('nchanges:'+userId);if(typeof _snc==='number'&&_snc>=0)localStorage.setItem('_nameChanges',String(_snc));}catch(e){}
}
/* ===== perma-link state ===== */
let _permaLinked=false,_permaPending=false;
async function refreshPermalinkState(){
  if(!userId)return;
  const tok=getUtok();if(!tok)return;
  try{
    const r=await fetch('/api/account?prefs=1&uid='+encodeURIComponent(userId),{headers:{'X-User-Token':tok}});
    const d=await r.json().catch(()=>null);
    if(d&&d.ok){_permaLinked=!!d.locked;}
  }catch(e){}
}
async function doPermaLink(requestedUid,reason){
  if(!userId||!_googleCredential){toast('sign in with Google first');return;}
  const reqUid=String(requestedUid||'').trim();
  const isMigration=reqUid&&reqUid!==userId;
  const msg=isMigration
    ? 'Request to migrate this Google account to uid "'+reqUid+'"?\n\nYour request will be reviewed. If approved:\n• this Google account becomes permanently bound to "'+reqUid+'"\n• your current uid is freed up\n• the lock cannot be undone by you'
    : 'PERMANENTLY link this account ID to your Google account?\n\nAfter this:\n• you can never sync this Google account to a different ID\n• you can never sync a different Google account to this ID\n\nThis cannot be undone by you — only the owner can unlock it.';
  if(!confirm(msg))return;
  const tok=getUtok();if(!tok){toast('session expired — sign in again');return;}
  try{
    const r=await fetch('/api/account?permalink=1',{method:'POST',headers:{'Content-Type':'application/json','X-User-Token':tok},body:JSON.stringify({uid:userId,googleToken:_googleCredential,requestedUid:reqUid||undefined,reason:reason||undefined})});
    const d=await r.json().catch(()=>null);
    if(!d||!d.ok){
      const em=d&&d.error==='target_already_linked'?'that uid is already linked to another Google account':d&&d.error==='target_already_locked'?'that uid is already perma-linked':d&&d.error==='not_linked_to_this_uid'?'this Google account is not linked to your ID':d&&d.error==='invalid_google_token'?'sign out and back in, then try again':d&&d.error==='unauthorized'?'session expired — sign in again':'could not perma-link';
      toast(em);return;
    }
    if(d.pendingApproval){_permaPending=true;toast(isMigration?'migration request submitted — pending review':'request submitted — pending review');}
    else if(d.alreadyLocked){_permaLinked=true;toast('already permanently linked');}
    else{_permaLinked=true;toast('account permanently linked ✓');}
    renderAccount();
  }catch(e){toast('network error');}
}
/* ===== name filter ===== */
const _LEET={"0":"o","1":"i","3":"e","4":"a","5":"s","6":"g","7":"t","8":"b","@":"a","$":"s"};
function _nm(s){return s.toLowerCase().replace(/[^a-z0-9@$]/g,"").replace(/[0-9@$]/g,c=>_LEET[c]||c);}
function _srx(w){return new RegExp(_nm(w).split("").map(c=>c+"+").join(""));}
const _SLRS=["nigger","nigga","nigg","chink","gook","spick","kike","wetback","beaner","coon","jigaboo","jiggaboo","paki","wog","towelhead","raghead","sandnig","cracker","honky","honkey","golliwog","zipperhead","dothead","darkie","darky","sambo","faggot","fagot","fag","dyke","tranny","shemale","retard","spastic","cunt","slut","whore","bitch","motherfuck","cocksucker","twat","bastard","fuckface","shithead","dickhead","asshole","fuck","shit","gay"].map(w=>_srx(w));
function isVulgarName(n){const m=_nm(n||"");return _SLRS.some(rx=>rx.test(m));}
const _CRXS=["nigger","nigga","nigg","chink","gook","spick","kike","wetback","beaner","coon","jigaboo","jiggaboo","paki","wog","towelhead","raghead","sandnig","cracker","honky","honkey","golliwog","zipperhead","dothead","darkie","darky","sambo","faggot","fagot","fag","dyke","tranny","shemale","retard","spastic","cunt","slut","whore","bitch","motherfuck","cocksucker","twat","bastard","fuckface","shithead","dickhead","asshole","fuck","shit","gay"].map(w=>new RegExp(w,"gi"));
function censorText(s){return _CRXS.reduce((t,rx)=>t.replace(rx,m=>"*".repeat(m.length)),s);}
function setName(n){n=censorText((n||"").trim()).slice(0,16)||userName;userName=n;store.set("uname",n);if(userId){const tok=getUtok();if(tok)fetch('/api/room',{method:'POST',headers:{'Content-Type':'application/json','X-User-Token':tok},body:JSON.stringify({k:'uname:'+userId,v:n})}).catch(()=>{});}}
/* ===== JS tooltip system ===== */
function initTooltips(){
  const tip=document.createElement("div");tip.className="js-tip";document.body.appendChild(tip);
  const hide=()=>tip.classList.remove("show");
  document.addEventListener("pointermove",e=>{const el=e.target.closest("[data-tip]");if(el){tip.textContent=el.dataset.tip;tip.style.left=e.clientX+"px";tip.style.top=(e.clientY-14)+"px";tip.classList.add("show");}else{hide();}});
  document.addEventListener("pointerleave",hide);
  document.addEventListener("scroll",hide,true);
}
/* ===== anti-cheat ===== */
function enforceCheatUI(){
  document.body.classList.add("is-cheater");
  if(localStorage.getItem("_cack")||document.querySelector("._cx"))return;
  const host=document.createElement("div");host.className="_cx";
  const sr=host.attachShadow({mode:"closed"});
  sr.innerHTML=`<style>:host{display:block}div.bg{position:fixed;inset:0;z-index:9997;display:flex;align-items:center;justify-content:center;background:rgba(8,9,12,.88);backdrop-filter:blur(10px)}.w{background:#0c0e13;border:1px solid rgba(232,97,92,.4);border-radius:18px;padding:32px 28px;max-width:420px;width:92%;text-align:center;font-family:"JetBrains Mono",monospace;color:#eceadf}.ic{font-size:50px;display:block;margin-bottom:16px}h3{color:#e8615c;font-size:17px;margin-bottom:12px;font-family:"Bricolage Grotesque",sans-serif;font-weight:700}p{color:#727888;font-size:12.5px;line-height:1.6;margin-bottom:8px}button{background:none;border:1px solid rgba(232,97,92,.4);color:#e8615c;font-family:inherit;font-size:12px;padding:9px 22px;border-radius:9px;cursor:pointer;margin-top:14px}button:hover{background:rgba(232,97,92,.12)}</style><div class="bg"><div class="w"><span class="ic">⚠</span><h3>suspicious activity detected</h3><p>Our system flagged irregular patterns in your session. Your scores will not appear on any leaderboard.</p><p style="font-size:11px;color:#41454f">If you believe this is a mistake, submit an appeal from your account profile.</p><button>acknowledge</button></div></div>`;
  sr.querySelector("button").onclick=()=>{localStorage.setItem("_cack","1");host.remove();};
  document.body.appendChild(host);
}
function markCheater(flags){if(!isCheater){isCheater=true;enforceCheatUI();}enforceCheatUI();if(userId&&Array.isArray(flags)&&flags.length){try{fetch("/api/flag",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({userId,flags})});}catch(e){}}}
/* Re-enforce cheater state every 2s and catch runtime seal breaks */
setInterval(()=>{try{if(!isCheater&&!checkSeal())markCheater(["seal_broken"]);if(isCheater)enforceCheatUI();}catch(e){}},2000);
new MutationObserver(m=>m.forEach(()=>{if(isCheater&&!document.body.classList.contains("is-cheater"))document.body.classList.add("is-cheater");})).observe(document.body,{attributes:true,attributeFilter:["class"]});
function auditState(){
  try{
    if(!checkSeal())markCheater(['seal_broken']);
    if(history.length<20)return;
    const hm=history.reduce((m,h)=>Math.max(m,h.wpm||0),0);
    const _isDev=!!(verifiedMap&&verifiedMap[userId]);
    // Only flag if stored max is impossibly far above recent history (2.5x or +150 headroom)
    if(!_isDev&&hm>0&&stats.maxWpm>Math.max(hm*2.5,hm+150))markCheater(['stats_inflated']);
    // Only flag runs if history is substantial and discrepancy is extreme
    if(!_isDev&&history.length>=100&&stats.runs>history.length*20+2000)markCheater(['runs_inflated']);
    if(!_isDev&&stats.runs>5&&(stats.totalSecs||0)>stats.runs*600)markCheater(['time_inflated']);
  }catch(e){}
}
function detectLocalCheat(netWpm,elapsed,cc){const f=[];if(netWpm>300)f.push("wpm_impossible");if(cfg.mode==="time"&&!dailyActive&&!race.active&&Math.abs(elapsed-cfg.timeSel)>8)f.push("elapsed_manipulated");if(elapsed>0&&cc>0&&netWpm>15&&t&&(t.wordIndex||0)>=8){const effMin=Math.max(elapsed/60,1/60);const imp=(cc/5)/effMin;if(Math.abs(imp-netWpm)>Math.max(netWpm*0.5,30))f.push("physics_mismatch");}return f;}
/* ===== leaderboards ===== */
async function _submitValidate(wpm,acc,modeStr,elapsed,chars,ksCorrect,ksWrong){try{const r=await fetch("/api/submit",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({userId,name:userName,wpm,acc,mode:modeStr,elapsed,chars,ksCorrect,ksWrong})});if(!r.ok)return null;return await r.json();}catch(e){return null;}}
async function _protectedSet(k,arr,wpm,acc,tok,ts){return fetch("/api/room",{method:"POST",headers:{"Content-Type":"application/json","X-Submit-Token":tok,"X-Submit-Ts":String(ts),"X-Submit-Uid":userId,"X-Submit-Wpm":String(wpm),"X-Submit-Acc":String(acc)},body:JSON.stringify({k,v:arr})}).catch(()=>{});}
const LB_MIN_WPM=20;
async function postLeaderboard(wpm,acc,r,ksCorrect,ksWrong){if(isCheater)return;if(!googleSignedIn){toast("sign in with Google to appear on the leaderboard");return;}if(wpm<50||acc<50){toast("leaderboard requires 50+ wpm and 50%+ accuracy");return;}if(!isPremium&&wpm<LB_MIN_WPM){return;}const totalMinNow=Math.floor(((stats.totalSecs||0)+Math.round(r.elapsed||0))/60);if(!isPremium&&totalMinNow<30){toast("type "+(30-totalMinNow)+" more min to unlock the leaderboard");return;}if(wpm!==_lastValidWpm||Date.now()-_lastValidTs>12000){markCheater(['score_inject']);return;}_lastValidWpm=-1;try{const modeStr=cfg.mode==="time"?"time:"+cfg.timeSel:cfg.mode;const res=await _submitValidate(wpm,acc,modeStr,r.elapsed,r.correctChars||r.cc,ksCorrect,ksWrong);if(!res)return;if(res.cheater){markCheater(res.flags||[]);return;}if(!res.ok)return;const arr=(await getShared("leaderboard"))||[];const i=arr.findIndex(e=>e.id===userId);const entry={id:userId,name:userName,wpm,acc,ts:res.ts,badges:unlocked.slice(0,8),rank:stats.userRank||0,sc:showcaseBadge};if(i>=0){if(wpm<arr[i].wpm){return;}else{arr[i]=entry;}}else arr.push(entry);arr.sort((a,b)=>b.wpm-a.wpm);const lbPlace=arr.findIndex(e=>e.id===userId)+1;await _protectedSet("leaderboard",arr.slice(0,100),wpm,acc,res.token,res.ts);if(lbPlace>0)showLbPopup(lbPlace,false);}catch(e){}}
function dayKey(){const d=new Date();return ""+d.getFullYear()+String(d.getMonth()+1).padStart(2,"0")+String(d.getDate()).padStart(2,"0");}
async function postDaily(wpm,acc,r,ksCorrect,ksWrong){if(isCheater)return;if(!googleSignedIn){toast("sign in with Google to appear on the leaderboard");return;}if(wpm<50||acc<50){toast("leaderboard requires 50+ wpm and 50%+ accuracy");return;}const totalMinNow=Math.floor(((stats.totalSecs||0)+Math.round(r.elapsed||0))/60);if(!isPremium&&totalMinNow<30){toast("type "+(30-totalMinNow)+" more min to unlock the leaderboard");return;}if(wpm!==_lastValidWpm||Date.now()-_lastValidTs>12000){markCheater(['score_inject']);return;}_lastValidWpm=-1;try{const res=await _submitValidate(wpm,acc,"daily",r.elapsed,r.correctChars||r.cc,ksCorrect,ksWrong);if(!res){toast("daily score couldn't be verified — try again");return;}if(res.cheater){markCheater(res.flags||[]);return;}if(!res.ok){toast("daily score not accepted");return;}const k="daily:"+dayKey();const arr=(await getShared(k))||[];const i=arr.findIndex(e=>e.id===userId);const entry={id:userId,name:userName,wpm,acc,ts:res.ts,badges:unlocked.slice(0,8),rank:stats.userRank||0,sc:showcaseBadge};if(i>=0){if(wpm<arr[i].wpm){toast("daily already has a better score for you");return;}else{arr[i]=entry;}}else arr.push(entry);arr.sort((a,b)=>b.wpm-a.wpm);
if(arr.length&&arr[0].id===userId){try{if(!localStorage.getItem("_dlw:"+dayKey())){localStorage.setItem("_dlw:"+dayKey(),"1");stats.dailyWins=(stats.dailyWins||0)+1;checkAchievements();}}catch(e){}}
const dailyPlace=arr.findIndex(e=>e.id===userId)+1;await _protectedSet(k,arr.slice(0,100),wpm,acc,res.token,res.ts);showLbPopup(dailyPlace,true);}catch(e){toast("daily submission error");}}
let _verifiedAt=0;
async function loadVerified(){if(_verifiedAt&&Date.now()-_verifiedAt<60000){checkAchievements();buildPopovers();return;}try{verifiedMap=(await getShared("verified"))||{};}catch(e){verifiedMap={};}  _verifiedAt=Date.now();checkAchievements();buildPopovers();if(userId&&verifiedMap[userId]===2)_hideAdsForPremium();}
/* ===== favorites (leaderboard ★, separate from friends) ===== */
let favorites=[];
function _favKey(){return userId?'favs:'+userId:'favs';}
function loadFavorites(){try{const raw=localStorage.getItem(_favKey());favorites=raw?JSON.parse(raw):[];if(!Array.isArray(favorites))favorites=[];}catch(e){favorites=[];}}
function saveFavorites(){try{localStorage.setItem(_favKey(),JSON.stringify(favorites.slice(0,200)));}catch(e){}}
function isFavorite(id){return favorites.some(f=>f.id===id);}
function addFavorite(id,name){if(!id||isFavorite(id))return false;favorites.push({id,name:(name||id).slice(0,20),ts:Date.now()});saveFavorites();return true;}
function removeFavorite(id){favorites=favorites.filter(f=>f.id!==id);saveFavorites();}
/* ===== friends ===== */
let friends=[];
async function loadFriends(){try{const sf=await getShared("friends:"+userId);friends=Array.isArray(sf)?sf:[];}catch(e){friends=[];}}
async function saveFriends(){const tok=getUtok();if(!tok)return;try{await fetch('/api/room',{method:'POST',headers:{'Content-Type':'application/json','X-User-Token':tok},body:JSON.stringify({k:'friends:'+userId,v:friends})}).catch(()=>{});}catch(e){}}
function addFriend(id,name,isDev){if(!id||friends.find(f=>f.id===id))return false;friends.push({id,name:(name||id).slice(0,20),dev:!!isDev,since:Date.now()});saveFriends();return true;}
async function removeFriend(id){friends=friends.filter(f=>f.id!==id);saveFriends();const tok=getUtok();if(tok)fetch('/api/room?freqRemoveSelf='+encodeURIComponent(id),{method:'POST',headers:{'Content-Type':'application/json','X-User-Token':tok},body:JSON.stringify({userId})}).catch(()=>{});renderFriends();}
function isFriend(id){return friends.some(f=>f.id===id);}
/* ===== friend requests (shared KV) ===== */
let freqList=[];
async function loadFriendRequests(){try{freqList=(await getShared("freq:"+userId))||[];}catch(e){freqList=[];}return freqList;}
async function sendFriendReq(input){
  input=(input||"").trim();if(!input){toast("enter a username or id");return;}
  const lb=(await getShared("leaderboard"))||[];
  const target=lb.find(e=>{if(e.id===userId)return false;return (e.name&&e.name.toLowerCase()===input.toLowerCase())||e.id.startsWith(input);});
  if(!target){toast("user not found on leaderboard");return;}
  if(verifiedMap&&verifiedMap[target.id]===2){toast("devs can't be added — they'll reach out to you");return;}
  await loadFriends();if(isFriend(target.id)){toast("already friends");return;}
  if(!(window.requireGoogle&&window.requireGoogle("send friend requests")))return;
  const tok=getUtok();
  const r=await fetch('/api/room?freqSend='+encodeURIComponent(target.id),{method:'POST',headers:{'Content-Type':'application/json','X-User-Token':tok},body:JSON.stringify({userId,name:userName})}).catch(()=>null);
  if(r&&r.ok){const rd=await r.json().catch(()=>null);if(rd&&rd.alreadySent){toast("request already sent");return;}if(rd&&rd.full){toast("their inbox is full");return;}}
  toast("friend request sent to "+target.name);
}
async function acceptFriendReq(fromId,fromName,fromDev){
  if(!(window.requireGoogle&&window.requireGoogle("accept friend requests")))return;
  const tok=getUtok();
  const r=await fetch('/api/room?friendLink='+encodeURIComponent(fromId),{method:'POST',headers:{'Content-Type':'application/json','X-User-Token':tok},body:JSON.stringify({userId,name:userName})}).catch(()=>null);
  if(!r||!r.ok){toast("error accepting request");return;}
  const rd=await r.json().catch(()=>null);
  if(!rd||!rd.ok){toast(rd&&rd.error==='no pending request'?"request no longer pending":"error accepting request");return;}
  if(Array.isArray(rd.friends))friends=rd.friends;
  if(Array.isArray(rd.freqList))freqList=rd.freqList;
  renderFriends();toast("accepted");checkAchievements();
}
async function sendFriendReqDirect(targetId,targetName){if(!targetId||!userId)return;if(verifiedMap&&verifiedMap[targetId]===2){toast("devs can't be added — they'll reach out to you");return;}await loadFriends();if(isFriend(targetId)){toast("already friends");return;}if(!(window.requireGoogle&&window.requireGoogle("send friend requests")))return;const tok=getUtok();fetch('/api/room?freqSend='+encodeURIComponent(targetId),{method:'POST',headers:{'Content-Type':'application/json','X-User-Token':tok},body:JSON.stringify({userId,name:userName})}).catch(()=>{});toast("friend request sent!");}
async function denyFriendReq(fromId){
  freqList=freqList.filter(r=>r.id!==fromId);
  const tok=getUtok();
  if(tok)fetch('/api/room',{method:'POST',headers:{'Content-Type':'application/json','X-User-Token':tok},body:JSON.stringify({k:'freq:'+userId,v:freqList})}).catch(()=>{});
  renderFriends();
}
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function genSeeded(n,seed){const rng=mulberry32(seed);const out=[];for(let i=0;i<n;i++)out.push(ENGLISH[Math.floor(rng()*ENGLISH.length)]);return out;}
/* ===== els / state ===== */
const $=id=>document.getElementById(id);
const wordsEl=$("words"),liveWpmEl=$("liveWpm"),liveCountEl=$("liveCount");
let caretEl,trailEl,ghostEl,t=null,lineH=46,prevActive=-1,idleTimer=null,modalOpen=false,lastMode="time",lastRun=null,dailyActive=false,_caretPending=false;
const race={active:false,live:false,words:[],iv:150,pos:[],total:0,wpm:0,gname:"opponent",startT:0,raf:null};
let lr=null; const baseURL=location.origin+location.pathname;
function blankTest(words){return {words,typed:words.map(()=>""),wordIndex:0,started:false,finished:false,failed:false,startTime:0,ksCorrect:0,ksWrong:0,rawTyped:0,spaces:0,liveCorrect:0,samples:[],errSec:0,lastSec:0,prevRaw:0,prevCor:0,keyStats:{},events:[],gpos:[0],interval:null,sampler:null};}
const rand=a=>a[Math.floor(Math.random()*a.length)];
function curList(){return LANGS[cfg.lang]||ENGLISH;}
function _shuffle(a){for(let i=a.length-1;i>0;i--){const j=0|Math.random()*(i+1);const t=a[i];a[i]=a[j];a[j]=t;}return a;}
function genWords(n,avoidFirst){const LIST=curList();const pool=_shuffle(LIST.slice());let pi=0;const win=Math.min(14,0|LIST.length/5);let out=[],s=true,rec=avoidFirst?[avoidFirst]:[];
  for(let i=0;i<n;i++){let w,base;
  if(cfg.numbers&&Math.random()<0.16){const len=1+(0|Math.random()*4);base="";for(let k=0;k<len;k++)base+=0|Math.random()*10;w=base;}
  else{let found=false;for(let a=0;a<pool.length;a++){if(pi>=pool.length)pi=0;const c=pool[pi++];if(!rec.includes(c)){base=c;found=true;break;}}if(!found)base=rand(LIST);rec.push(base);if(rec.length>win)rec.shift();w=base;if(cfg.punctuation){if(s)w=w[0].toUpperCase()+w.slice(1);const r=Math.random();if(r<0.10){w+=rand([".","?","!"]);s=true;}else if(r<0.20){w+=rand([",",";",":"]);s=false;}else s=false;if(Math.random()<0.04)w='"'+w+'"';}}
  out.push(w);}
  if(cfg.punctuation&&out.length){let l=out[out.length-1];if(!/[.?!]$/.test(l))out[out.length-1]=l.replace(/[,;:"]+$/,"")+".";}return out;}
function plainWords(n,avoidFirst){const LIST=curList();const pool=_shuffle(LIST.slice());let pi=0;const win=Math.min(14,0|LIST.length/5);let out=[],rec=avoidFirst?[avoidFirst]:[];for(let i=0;i<n;i++){let w,found=false;for(let a=0;a<pool.length;a++){if(pi>=pool.length)pi=0;const c=pool[pi++];if(!rec.includes(c)){w=c;found=true;break;}}if(!found)w=rand(LIST);rec.push(w);if(rec.length>win)rec.shift();out.push(w);}return out;}
/* ===== render ===== */
const esc=c=>c==="<"?"&lt;":c===">"?"&gt;":c==="&"?"&amp;":c;
function wordsHTML(words,off){off=off||0;let h="";for(let i=0;i<words.length;i++){h+='<div class="word" data-i="'+(i+off)+'">';for(const ch of words[i])h+='<span class="letter">'+esc(ch)+'</span>';h+='</div>';}return h;}
function renderAll(){let extra='<div class="caret-trail" id="caretTrail"></div><div class="caret" id="caret"></div>';if(race.active)extra+='<div class="ghost-caret" id="ghostCaret" data-name="'+(race.gname||"opp")+'"></div>';
  wordsEl.innerHTML=wordsHTML(t.words)+extra;caretEl=$("caret");trailEl=$("caretTrail");ghostEl=race.active?$("ghostCaret"):null;
  caretEl.className="caret "+(cfg.caret==="block"?"block":cfg.caret==="under"?"under":"");wordsEl.style.transform="translateY(0)";prevActive=-1;measureLine();setActive(0);updateCaret();updateProgress();}
const wordNode=i=>wordsEl.querySelector('.word[data-i="'+i+'"]');
function blindActive(){return cfg.blind&&t&&t.started&&!t.finished;}
function syncWord(i,popIdx,wrong){const node=wordNode(i);if(!node)return;const w=t.words[i],ty=t.typed[i]||"",need=Math.max(w.length,ty.length),bl=blindActive();
  while(node.children.length<need){const s=document.createElement("span");s.className="letter";node.appendChild(s);}while(node.children.length>need)node.removeChild(node.lastChild);
  for(let j=0;j<need;j++){const sp=node.children[j];let ch,cls;if(j<w.length){ch=w[j];cls="letter";if(j<ty.length)cls+=bl?" typed":(ty[j]===w[j]?" correct":" incorrect");}else{ch=ty[j];cls=bl?"letter typed":"letter extra incorrect";}if(sp.textContent!==ch)sp.textContent=ch;if(sp.className!==cls)sp.className=cls;}
  if(popIdx!=null&&node.children[popIdx]){const sp=node.children[popIdx];sp.classList.remove("pop","wrong");void sp.offsetWidth;sp.classList.add(wrong&&!bl?"wrong":"pop");}}
function measureLine(){const n=wordsEl.querySelectorAll(".word");const tops=[...new Set([...n].map(x=>x.offsetTop))].sort((a,b)=>a-b);lineH=tops.length>1?tops[1]-tops[0]:(n[0]?n[0].offsetHeight+7:46);}
function setActive(i){if(prevActive>=0){const p=wordNode(prevActive);if(p)p.classList.remove("active");}const n=wordNode(i);if(n)n.classList.add("active");prevActive=i;}
function letterPos(wi,lj){const node=wordNode(wi);if(!node)return null;const L=node.children;let x,y,h,wd=null;if(lj<L.length){const e=L[lj];x=e.offsetLeft;y=e.offsetTop;h=e.offsetHeight;wd=e.offsetWidth;}else if(L.length){const e=L[L.length-1];x=e.offsetLeft+e.offsetWidth;y=e.offsetTop;h=e.offsetHeight;wd=e.offsetWidth;}else{x=node.offsetLeft;y=node.offsetTop;h=node.offsetHeight;}return {x,y,h,wd};}
function updateCaret(){if(!caretEl)return;const ty=t.typed[t.wordIndex]||"";const p=letterPos(t.wordIndex,ty.length);if(!p){updateScroll(0);return;}const yt=p.y+p.h/2-p.h*0.56;caretEl.style.transform="translate("+(p.x-1)+"px,"+yt+"px)";caretEl.style.height=(p.h*1.1)+"px";if(cfg.caret==="block"&&p.wd)caretEl.style.width=p.wd+"px";if(trailEl){trailEl.style.transform="translate("+(p.x-1)+"px,"+yt+"px)";trailEl.style.height=(p.h*1.1)+"px";}updateScroll(p.y);updateHint();}
function queueCaret(){if(_caretPending)return;_caretPending=true;requestAnimationFrame(()=>{_caretPending=false;updateCaret();});}
function updateScroll(top){wordsEl.style.transform="translateY("+(-Math.max(0,top-lineH))+"px)";}
function updateProgress(){const p=$("progress");let f=0;if(cfg.mode==="time")f=t.started?((performance.now()-t.startTime)/1000)/cfg.timeSel:0;else if(cfg.mode==="zen")f=0;else f=t.wordIndex/Math.max(1,t.words.length);p.style.width=Math.min(100,f*100)+"%";}
/* ===== keyboard ===== */
const KB_ROWS=["qwertyuiop","asdfghjkl","zxcvbnm"];const KB_NUM="1234567890";const kbMap={};let kbHint=null;const kbTimers={};
function buildKeyboard(){const c=$("keyboard");let h="";if(cfg.keyboard==="full"){h+='<div class="kb-row kb-num">';for(const ch of KB_NUM)h+='<div class="kb-key" data-k="'+ch+'">'+ch+'</div>';h+='</div>';}for(const row of KB_ROWS){h+='<div class="kb-row">';for(const ch of row)h+='<div class="kb-key" data-k="'+ch+'">'+ch+'</div>';h+='</div>';}h+='<div class="kb-row"><div class="kb-key kb-space" data-k=" ">space</div></div>';c.innerHTML=h;c.querySelectorAll(".kb-key").forEach(k=>kbMap[k.dataset.k]=k);}
function lightKey(ch,status){const k=kbMap[(ch||"").toLowerCase()];if(!k)return;clearTimeout(kbTimers[ch]);k.classList.remove("lit","ok","bad","neutral");requestAnimationFrame(()=>{k.classList.add("lit",status);const ms={rough:150,smooth:360,ultra:640}[cfg.feel]||360;kbTimers[ch]=setTimeout(()=>k.classList.remove("lit","ok","bad","neutral"),ms);});}
function updateHint(){if(kbHint){kbHint.classList.remove("hint");kbHint=null;}if(!t||t.finished){updateTutorFingerHint(null);return;}const w=t.words[t.wordIndex]||"",ty=t.typed[t.wordIndex]||"";const next=ty.length<w.length?w[ty.length]:" ";if(cfg.keyboard){const k=kbMap[(next||"").toLowerCase()];if(k){k.classList.add("hint");kbHint=k;}}updateTutorFingerHint(next);}
function updateTutorFingerHint(ch){const el=document.getElementById('tutorFingerHint');if(!el)return;if(!window._activeTutorLesson||!ch){el.innerHTML='';el.className='tutor-finger-hint';return;}const lower=(ch||'').toLowerCase();const finger=FINGER[ch]||FINGER[lower];if(!finger){el.innerHTML='';el.className='tutor-finger-hint';return;}const isThumb=finger==='thumb';const label=isThumb?'thumb — spacebar':finger.replace('L ','left ').replace('R ','right ');const side=isThumb?'thumb':finger.startsWith('L')?'left':'right';el.className='tutor-finger-hint show';el.innerHTML=`<span class="tfh-label">use your</span> <span class="tfh-finger tfh-${side}">${label}</span>`;}
/* ===== typing ===== */
function startTest(){if(t.started)return;t.started=true;t.startTime=performance.now();document.body.classList.add("testing");t.interval=setInterval(tick,90);t.sampler=setInterval(()=>t.gpos.push(curGhostPos()),race.iv);if(race.active){race.startT=t.startTime;raceLoop();}}
function recEv(o){if(t.started)t.events.push(Object.assign({t:performance.now()-t.startTime},o));}
function tick(){const el=(performance.now()-t.startTime)/1000,min=el/60;const live=min>0?Math.max(0,Math.round((t.liveCorrect/5)/min)):0;liveWpmEl.textContent=live;if(race.active)$("rbYouWpm").textContent=live;
  if(cfg.minSpeed>0&&live>0&&live<cfg.minSpeed)fail();
  document.documentElement.style.setProperty("--energy",Math.min(1,live/150).toFixed(2));
  if(cfg.mode==="time"&&!dailyActive&&!race.active){const left=Math.max(0,Math.ceil(cfg.timeSel-el));liveCountEl.textContent=left;updateProgress();if(el>=cfg.timeSel){finish();return;}}
  else if(cfg.mode==="zen"){liveCountEl.textContent=fmt(el)+" · "+t.wordIndex+" words";}else{liveCountEl.textContent=t.wordIndex+"/"+t.words.length;}
  const sec=Math.floor(el);if(sec>t.lastSec){t.samples.push({s:sec,net:Math.round((t.liveCorrect-t.prevCor)/5*60),raw:Math.round((t.rawTyped-t.prevRaw)/5*60),err:t.errSec});t.prevCor=t.liveCorrect;t.prevRaw=t.rawTyped;t.errSec=0;t.lastSec=sec;}}
const fmt=s=>Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0");
function pulse(){document.body.classList.add("typing");clearTimeout(idleTimer);idleTimer=setTimeout(()=>document.body.classList.remove("typing"),1300);}
function rec(key,ok){const k=(key||"").toLowerCase();(t.keyStats[k]=t.keyStats[k]||{c:0,w:0})[ok?"c":"w"]++;}
const wordMode=()=>cfg.mode==="words"||cfg.mode==="quote"||cfg.mode==="code"||cfg.mode==="custom"||cfg.mode==="daily"||cfg.mode==="essay"||race.active;
function curGhostPos(){return ghostPosOf(t.words,t.wordIndex,(t.typed[t.wordIndex]||"").length);}
function ghostPosOf(words,wi,tl){let p=0;for(let i=0;i<wi;i++)p+=words[i].length+1;const c=words[wi]||"";return p+Math.min(tl,c.length);}
function totalChars(words){let p=0;for(let i=0;i<words.length;i++)p+=words[i].length;return p+Math.max(0,words.length-1);}
function typeChar(ch){if(t.finished)return;if(lr&&lr.frozen)return;if(lr&&lr.slowed){lr._st=!lr._st;if(lr._st)return;}if(!t.started)startTest();const w=t.words[t.wordIndex],ty=t.typed[t.wordIndex];t.typed[t.wordIndex]=ty+ch;t.rawTyped++;recEv({k:"c",v:ch});
  let wrong=false;if(ty.length<w.length){const ok=ch===w[ty.length];rec(w[ty.length],ok);if(ok){t.ksCorrect++;t.liveCorrect++;}else{t.ksWrong++;t.errSec++;wrong=true;}}else{t.ksWrong++;t.errSec++;wrong=true;}
  lightKey(ch,cfg.blind?"neutral":(wrong?"bad":"ok"));
  if(wrong&&cfg.diff==="master"){syncWord(t.wordIndex,t.typed[t.wordIndex].length-1,true);return fail();}
  if(wrong&&cfg.stopErr==='letter'&&cfg.diff==='normal'){t.typed[t.wordIndex]=ty;syncWord(t.wordIndex,ty.length,false);return;}
  playClick(false);pulse();syncWord(t.wordIndex,t.typed[t.wordIndex].length-1,wrong);queueCaret();
  if(wordMode()&&t.wordIndex===t.words.length-1&&(t.typed[t.wordIndex]===w||(cfg.quickEnd&&t.typed[t.wordIndex].length>=w.length)))finish();}
function typeSpace(){if(t.finished)return;if(lr&&lr.frozen)return;const ty=t.typed[t.wordIndex];if(!t.started){if(ty==="")return;}if(ty===""){pulse();return;}if(!t.started)startTest();recEv({k:"s"});
  const w=t.words[t.wordIndex];if(ty!==w){const n=wordNode(t.wordIndex);if(n&&!cfg.blind)n.classList.add("flagged");if(cfg.diff!=="normal")return fail();if(cfg.stopErr==='word')return;}
  t.rawTyped++;t.spaces++;t.liveCorrect++;t.wordIndex++;lightKey(" ",cfg.blind?"neutral":"ok");playClick(true);pulse();
  if(wordMode()&&t.wordIndex>=t.words.length){finish();return;}if((cfg.mode==="time"||cfg.mode==="zen")&&!race.active&&!dailyActive){if(t.wordIndex>t.words.length-18)appendWords(applyFunbox(genWords(28,t.words[t.words.length-1]||"")));}
  setActive(t.wordIndex);queueCaret();updateProgress();}
function appendWords(extra){const start=t.words.length;t.words=t.words.concat(extra);for(const _ of extra)t.typed.push("");const ref=$("caretTrail")||caretEl;ref.insertAdjacentHTML("beforebegin",wordsHTML(extra,start));requestAnimationFrame(measureLine);}
function backspace(ctrl){if(t.finished)return;if(lr&&lr.frozen)return;if(cfg.confidence==='max')return;const ty=t.typed[t.wordIndex];if(t.started)recEv({k:ctrl?"B":"b"});if(ty===""){if(cfg.confidence==='on')return;if(t.wordIndex>0&&(cfg.freedom||t.typed[t.wordIndex-1]!==t.words[t.wordIndex-1])){t.wordIndex--;const n=wordNode(t.wordIndex);if(n)n.classList.remove("flagged");setActive(t.wordIndex);queueCaret();}return;}t.typed[t.wordIndex]=ctrl?"":ty.slice(0,-1);syncWord(t.wordIndex);queueCaret();pulse();}
/* ===== race rendering ===== */
function ghostPosAt(el){const arr=race.pos;if(!arr.length)return 0;const idx=el/race.iv,i=Math.floor(idx);if(i>=arr.length-1)return arr[arr.length-1];const a=arr[i],b=arr[i+1];return a+(b-a)*(idx-i);}
function posToWL(words,pos){let acc=0;for(let i=0;i<words.length;i++){const wl=words[i].length;if(pos<=acc+wl)return[i,pos-acc];acc+=wl+1;}return[words.length-1,(words[words.length-1]||"").length];}
function raceLoop(){cancelAnimationFrame(race.raf);(function loop(now){if(!race.active||!t||t.finished)return;let gp;
  if(race.live){lr.dispPos=(lr.dispPos||0)+((lr.oppTarget||0)-(lr.dispPos||0))*0.2;gp=lr.dispPos;$("rbGhostWpm").textContent=lr.oppWpm||0;}
  else{const el=now-race.startT;gp=ghostPosAt(el);const gmin=(el/1000)/60;$("rbGhostWpm").textContent=gmin>0?Math.round((gp/5)/gmin):0;}
  const wl=posToWL(t.words,Math.round(gp));if(ghostEl){const p=letterPos(wl[0],wl[1]);if(p){ghostEl.style.transform="translate("+(p.x-1)+"px,"+(p.y+p.h/2-p.h*0.56)+"px)";ghostEl.style.height=(p.h*1.1)+"px";}}
  if(race.total>0){$("rbGhost").style.width=Math.min(100,gp/race.total*100)+"%";$("rbYou").style.width=Math.min(100,curGhostPos()/race.total*100)+"%";}
  race.raf=requestAnimationFrame(loop);})(performance.now());}
/* ===== finish ===== */
function fail(){t.failed=true;finish();}
function finish(){clearInterval(t.interval);clearInterval(t.sampler);cancelAnimationFrame(race.raf);t.finished=true;
  document.body.classList.remove("testing","typing");document.documentElement.style.setProperty("--energy",0);
  const elapsed=(performance.now()-t.startTime)/1000||cfg.timeSel,min=Math.max(elapsed/60,1/60);
  let cc=0,ic=0,ex=0,miss=0,all=0,up=t.wordIndex;
  for(let i=0;i<=up&&i<t.words.length;i++){const w=t.words[i],ty=t.typed[i]||"",cm=i<up,n=Math.max(w.length,ty.length);for(let j=0;j<n;j++){if(j<w.length&&j<ty.length){ty[j]===w[j]?cc++:ic++;}else if(j<ty.length)ex++;else if(cm)miss++;}all+=ty.length;if(cm)all++;}
  const correctChars=cc+t.spaces,netWpm=Math.round((correctChars/5)/min),rawWpm=Math.round((all/5)/min);
  const acc=(t.ksCorrect+t.ksWrong)>0?(t.ksCorrect/(t.ksCorrect+t.ksWrong))*100:100;
  const raws=t.samples.map(s=>s.raw).filter(v=>v>0);let cons=raws.length?100:0;if(raws.length>1){const m=raws.reduce((a,b)=>a+b)/raws.length,sd=Math.sqrt(raws.reduce((a,b)=>a+(b-m)**2,0)/raws.length);cons=Math.max(0,Math.min(100,(1-sd/m)*100));}
  lastRun={words:t.words.slice(0,t.wordIndex+1),gpos:t.gpos.slice(),wpm:netWpm,elapsed};
  if(race.live&&lr){lr.myDone=true;lr.myTime=lr.forcedWin?0.01:elapsed;lr.myWpm=netWpm;lr.myFinalWpm=netWpm;lr.myFinalAcc=Math.round(acc);lr.finishedAt=performance.now();if(lr.sendIv){clearInterval(lr.sendIv);lr.sendIv=null;}liveSend();
    // sticky result key — survives the opponent closing their tab so the verdict always resolves
    setShared("race:"+lr.code+":r:"+userId,{name:userName,finalWpm:netWpm,finalAcc:Math.round(acc),time:lr.myTime,ts:Date.now(),dnf:false,forced:!!lr.forcedWin});}
  _lastValidWpm=netWpm;_lastValidTs=Date.now();
  if(!t.failed&&cfg.minAcc>0&&acc<cfg.minAcc){t.failed=true;}
  if(!t.failed&&cfg.minSpeed>0&&netWpm<cfg.minSpeed){t.failed=true;}
  $("testScreen").classList.add("leaving");setTimeout(()=>{$("testScreen").style.display="none";$("testScreen").classList.remove("leaving");showResults({netWpm,rawWpm,acc,cc,ic,ex,miss,cons,elapsed,correctChars});},230);}
function showResults(r){
  $("livebar").style.opacity="0";document.body.classList.add("finished");$("results").classList.add("show");
  animateNum($("resWpm"),r.netWpm,800,"");animateNum($("resAcc"),Math.round(r.acc),800,"%");
  const C=2*Math.PI*50,fg=$("ringFg");fg.style.strokeDasharray=C;fg.style.strokeDashoffset=C;fg.getBoundingClientRect();setTimeout(()=>fg.style.strokeDashoffset=C*(1-r.acc/100),60);
  const md=race.active?"race":dailyActive?"daily":cfg.mode;
  const lbl=race.active?(race.label||""):dailyActive?dayKey():cfg.mode==="time"?cfg.timeSel+"s":cfg.mode==="words"?cfg.wordsSel+" words":cfg.mode==="quote"?cfg.quoteSel:cfg.mode==="code"?cfg.codeSel:"";
  $("resGrid").innerHTML=`<div class="stat"><div class="st-label">mode</div><div class="st-value" style="font-size:18px">${md} ${lbl}${cfg.blind?" ·blind":""}</div></div>
    <div class="stat"><div class="st-label">raw</div><div class="st-value">${r.rawWpm}</div></div>
    <div class="stat"><div class="st-label" title="correct / incorrect / extra / missed">characters</div><div class="st-value" style="font-size:19px">${r.cc}<small>/${r.ic}/${r.ex}/${r.miss}</small></div></div>
    <div class="stat"><div class="st-label">consistency</div><div class="st-value">${cfg.alwaysDecimal?r.cons.toFixed(1):Math.round(r.cons)}<small>%</small></div></div>
    <div class="stat"><div class="st-label">time</div><div class="st-value">${r.elapsed.toFixed(1)}<small>s</small></div></div>`;
  let newBest=false,spamDetected=false;
  if(!t.failed&&!race.active&&cfg.mode!=="zen"){
    const ksC=t?t.ksCorrect:0,ksW=t?t.ksWrong:0;
    const _bOpts={daily:dailyActive,lang:["time","words","zen"].includes(cfg.mode)?cfg.lang:null,quoteSel:cfg.mode==="quote"?cfg.quoteSel:null};
    if(t.spaces>=8&&r.acc<50){
      // Space-spam: zero the score, count elapsed time, skip cheat detection
      spamDetected=true;r.netWpm=0;r.rawWpm=0;animateNum($("resWpm"),0,400,"");
      const wasFirst=!(stats.spamRuns||0);stats.spamRuns=(stats.spamRuns||0)+1;
      bumpStats(r,_bOpts);
      if(wasFirst)toast("🤖 space spammer — check achievements");
    }else{
      const _canLb=dailyActive||["time","words","quote","code"].includes(cfg.mode);
      const localFlags=_canLb?detectLocalCheat(r.netWpm,r.elapsed,r.cc):[];
      if(localFlags.length){markCheater(localFlags);}
      if(!isCheater){if(_canLb){history.push({wpm:r.netWpm,acc:Math.round(r.acc),mode:dailyActive?"daily":cfg.mode,ts:Date.now()});if(history.length>200)history.shift();if(r.netWpm>best){if(best>0)newBest=true;best=r.netWpm;}save();}
        if(dailyActive)postDaily(r.netWpm,Math.round(r.acc),r,ksC,ksW);else if(["time","words","quote","code"].includes(cfg.mode))postLeaderboard(r.netWpm,Math.round(r.acc),r,ksC,ksW);
        bumpStats(r,Object.assign({},_bOpts,{noWpm:!_canLb}));}
      else{$("pbWrap").innerHTML+='<div class="pb-badge lose">⚠ score not counted</div>';}
    }}
  $("headerBest").textContent=best>0?best:"—";
  let pb="";
  if(t.failed){const failReason=cfg.minAcc>0&&r.acc<cfg.minAcc?`min accuracy (${cfg.minAcc}%)`:cfg.minSpeed>0&&r.netWpm<cfg.minSpeed?`min speed (${cfg.minSpeed} wpm)`:cfg.diff+" mode";pb+=`<div class="pb-badge lose">✗ failed · ${failReason}</div>`;}
  if(spamDetected)pb+=`<div class="pb-badge lose">🤖 space spammer detected — score excluded from leaderboard</div>`;
  if(race.active)pb+=raceCardHTML(r);
  if(dailyActive)pb+=`<div class="pb-badge">📅 daily challenge · ${dayKey()}</div>`;
  if(!race.active&&!dailyActive){if(newBest)pb+=`<div class="pb-badge new">★ new personal best!</div>`;else if(best>0)pb+=`<div class="pb-badge">best <b style="color:var(--accent);margin-left:4px">${best}</b> wpm</div>`;}
  $("pbWrap").innerHTML=pb;if(newBest)confettiBurst();
  if(race.active&&race.live){lr.lastElapsed=r.elapsed;if(lr.oppDone)evalRace();}
  else if(race.active&&!race.live){const gt=(race.pos.length-1)*race.iv/1000;if(r.elapsed<=gt){awardRaceWin();confettiBurst();}}
  $("replayBtn").style.display=(t.events&&t.events.length>1)?"":"none";
  $("raceShareBtn").style.display=(lastRun&&lastRun.gpos.length>2&&!race.live)?"":"none";
  $("exitRaceBtn").style.display=(race.active||dailyActive)?"":"none";
  // Essay complete message
  if(cfg.mode==="essay"){const eb=document.createElement("div");eb.className="pb-badge";eb.textContent="Essay complete! ⭐";$("pbWrap").appendChild(eb);}
  // Copy typed text button for premium users
  const oldCopyBtn=document.getElementById("copyTypedBtn");if(oldCopyBtn)oldCopyBtn.remove();
  if(isPremium&&t&&t.words&&t.wordIndex>0){const copyBtn=document.createElement("button");copyBtn.className="copy-btn";copyBtn.id="copyTypedBtn";copyBtn.textContent="Copy text ⎘";copyBtn.onclick=()=>{const txt=t.words.slice(0,t.wordIndex+1).join(" ");navigator.clipboard.writeText(txt).then(()=>{copyBtn.textContent="Copied! ✓";setTimeout(()=>{copyBtn.textContent="Copy text ⎘";},1800);}).catch(()=>{toast("copy failed");});};const actionsEl=$("res-actions")||document.querySelector(".res-actions");if(actionsEl)actionsEl.appendChild(copyBtn);}
  drawGraph();drawHeatmap();drawSpark();
  // If a tutor lesson was active, show tutor next-lesson prompt
  if(window._activeTutorLesson&&!race.active){setTimeout(()=>showTutorResult(r.netWpm,Math.round(r.acc)),400);}
}
function raceCardHTML(r){
  const myWpm=r?r.netWpm:(lr&&lr.myFinalWpm)||0;
  const myAcc=r?Math.round(r.acc):(lr&&lr.myFinalAcc!=null?lr.myFinalAcc:null);
  const myAccStr=myAcc!=null?myAcc+'%':'—';
  const myTimeVal=r?r.elapsed:(lr&&(lr.myTime||lr.lastElapsed)||0);
  const myTimeStr=myTimeVal.toFixed(1);
  if(race.live&&lr){
    const oppName=escHtml(lr.oppName||'opponent');
    if(!lr.oppDone){
      return `<div class="race-card pending" id="raceVerdict"><div class="race-card-top">⏳ you finished — waiting for ${oppName}…</div><div class="race-card-cols"><div class="race-col you"><div class="rc-name">you</div><div class="rc-wpm">${myWpm}</div><div class="rc-unit">wpm</div><div class="rc-acc">${myAccStr}</div><div class="rc-time">${myTimeStr}s</div></div><div class="rc-vs">vs</div><div class="race-col opp"><div class="rc-name">${oppName}</div><div class="rc-wpm">—</div><div class="rc-unit">wpm</div><div class="rc-acc">—</div><div class="rc-time">—</div></div></div></div>`;
    }
    const dnf=!!lr.oppDnf;
    const won=dnf||(lr.myTime||0)<=lr.oppTime;
    const diff=dnf?'':Math.abs((lr.myTime||0)-lr.oppTime).toFixed(1);
    const oppWpm=lr.oppFinalWpm||0;
    const oppAcc=lr.oppFinalAcc!=null?lr.oppFinalAcc+'%':'—';
    const oppTimeStr=dnf?'DNF':lr.oppTime.toFixed(1)+'s';
    const topMsg=dnf?'🏆 you won · opponent didn\'t finish':(won?'🏆 you won':'💀 defeat')+' · '+diff+'s '+(won?'ahead':'behind');
    return `<div class="race-card ${won?'win':'lose'}" id="raceVerdict"><div class="race-card-top">${topMsg}</div><div class="race-card-cols"><div class="race-col you${won?' winner':''}"><div class="rc-name">you</div><div class="rc-wpm">${myWpm}</div><div class="rc-unit">wpm</div><div class="rc-acc">${myAccStr}</div><div class="rc-time">${myTimeStr}s</div></div><div class="rc-vs">vs</div><div class="race-col opp${!won?' winner':''}"><div class="rc-name">${oppName}</div><div class="rc-wpm">${dnf?'—':(oppWpm||'—')}</div><div class="rc-unit">wpm</div><div class="rc-acc">${dnf?'—':oppAcc}</div><div class="rc-time">${oppTimeStr}</div></div></div></div>`;
  }
  const gt=(race.pos.length-1)*race.iv/1000;
  const won=myTimeVal<=gt;
  const diff=Math.abs(myTimeVal-gt).toFixed(1);
  const ghostWpm=gt>0?Math.round((race.total/5)/(gt/60)):0;
  return `<div class="race-card ${won?'win':'lose'}"><div class="race-card-top">${won?'🏆 you won':'💀 defeat'} · ${diff}s ${won?'ahead':'behind'}</div><div class="race-card-cols"><div class="race-col you${won?' winner':''}"><div class="rc-name">you</div><div class="rc-wpm">${myWpm}</div><div class="rc-unit">wpm</div><div class="rc-acc">${myAccStr}</div><div class="rc-time">${myTimeStr}s</div></div><div class="rc-vs">vs</div><div class="race-col opp${!won?' winner':''}"><div class="rc-name">${escHtml(race.gname)}</div><div class="rc-wpm">${ghostWpm||'—'}</div><div class="rc-unit">wpm</div><div class="rc-acc">—</div><div class="rc-time">${gt.toFixed(1)}s</div></div></div></div>`;}
function evalRace(){if(!lr||lr.verdictShown)return;lr.verdictShown=true;if(lr.pollIv){clearInterval(lr.pollIv);lr.pollIv=null;}$("pbWrap").innerHTML=raceCardHTML(null);const won=lr.forcedWin||(lr.myTime||lr.lastElapsed||0)<=lr.oppTime;if(won&&!lr.counted){awardRaceWin();confettiBurst();}}
function awardRaceWin(){if(lr&&lr.counted)return;if(lr)lr.counted=true;stats.racesWon=(stats.racesWon||0)+1;saveStats();checkAchievements();}
function showAlonePopup(){
  const d=document.createElement("div");d.className="modal-bg show";d.style.zIndex="9998";
  d.innerHTML=`<div class="modal"><div class="modal-head"><h3>you're the only one here</h3></div><p style="font-size:13px;color:var(--sub2);margin:4px 0 18px">The other player left the party. Continue solo or end the session?</p><div class="modal-actions"><button class="btn primary" id="_apSolo">continue solo</button><button class="btn" id="_apEnd">end session</button></div></div>`;
  document.body.appendChild(d);
  d.querySelector("#_apSolo").onclick=()=>{d.remove();if(lr)hostStart();};
  d.querySelector("#_apEnd").onclick=()=>{d.remove();exitSpecial();};}
function showAloneRacePopup(){
  const d=document.createElement("div");d.className="modal-bg show";d.style.zIndex="9998";
  d.innerHTML=`<div class="modal"><div class="modal-head"><h3>your opponent left</h3></div><p style="font-size:13px;color:var(--sub2);margin:4px 0 18px">The other player disconnected. Keep typing to finish solo (you'll win by default), or end the race.</p><div class="modal-actions"><button class="btn primary" id="_arSolo">keep typing</button><button class="btn" id="_arEnd">end race</button></div></div>`;
  document.body.appendChild(d);
  d.querySelector("#_arSolo").onclick=()=>{d.remove();if(lr){lr.forcedWin=true;if(lr.myDone)evalRace();}};
  d.querySelector("#_arEnd").onclick=()=>{d.remove();exitSpecial();};}
function bumpStats(r,opts){opts=opts||{};stats.runs=(stats.runs||0)+1;stats.chars=(stats.chars||0)+(r.cc||0);if(!opts.noWpm)stats.maxWpm=Math.max(stats.maxWpm||0,r.netWpm);stats.totalSecs=(stats.totalSecs||0)+Math.round(r.elapsed||0);if(r.acc>=99.95)stats.flawless=(stats.flawless||0)+1;if(opts.daily)stats.dailies=(stats.dailies||0)+1;stats.days[dayKey()]=1;if(opts.lang)stats.langs[opts.lang]=1;
if(new Date().getHours()<4)stats.nightOwl=(stats.nightOwl||0)+1;
if(cfg.numbers&&cfg.punctuation)stats.numbersGame=(stats.numbersGame||0)+1;
if(r.netWpm>0&&r.netWpm<15&&t&&t.wordIndex>=8)stats.turtleRun=(stats.turtleRun||0)+1;
if(opts.quoteSel)stats.quoteLens=Object.assign(stats.quoteLens||{},{[opts.quoteSel]:1});
saveStats();saveStatsToServer();sealStats();checkAchievements();}
function checkAchievements(){if(!userId)return;let any=false;for(const a of ACHS){if(a.hidden)continue;if(unlocked.indexOf(a.id)<0&&a.t(stats)){unlocked.push(a.id);any=true;toast("🏅 unlocked: "+a.name);}}if(any){saveStats();sealStats();}}
function animateNum(el,to,dur,suf){const t0=performance.now();(function s(now){const p=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=Math.round(to*e)+suf;if(p<1)requestAnimationFrame(s);})(t0);}
function smoothPath(pts){if(pts.length<2)return pts.length?"M"+pts[0][0]+","+pts[0][1]:"";let d="M"+pts[0][0]+","+pts[0][1];for(let i=0;i<pts.length-1;i++){const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2;const c1x=p1[0]+(p2[0]-p0[0])/6,c1y=p1[1]+(p2[1]-p0[1])/6,c2x=p2[0]-(p3[0]-p1[0])/6,c2y=p2[1]-(p3[1]-p1[1])/6;d+=`C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2[0]},${p2[1]}`;}return d;}
function drawGraph(){const svg=$("graph"),W=700,H=172,pL=34,pR=10,pT=14,pB=24;let s=t.samples.slice();if(s.length<2)s=s.length?[{s:0,net:s[0].net,raw:s[0].raw,err:0},s[0]]:[{s:0,net:0,raw:0,err:0},{s:1,net:0,raw:0,err:0}];
  const n=s.length,ymax=Math.max(20,Math.ceil(Math.max(...s.map(p=>Math.max(p.net,p.raw)))/20)*20);const X=i=>pL+(i/(n-1))*(W-pL-pR),Y=v=>H-pB-(v/ymax)*(H-pT-pB);
  let g=`<defs><linearGradient id="fillG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--accent)" stop-opacity=".28"/><stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs>`;
  for(let k=0;k<=2;k++){const v=ymax*k/2,y=Y(v);g+=`<line class="gridline" x1="${pL}" y1="${y}" x2="${W-pR}" y2="${y}"/><text class="axis-text" x="${pL-8}" y="${y+4}" text-anchor="end">${Math.round(v)}</text>`;}
  const stp=Math.max(1,Math.round((n-1)/6));for(let i=0;i<n;i+=stp)g+=`<text class="axis-text" x="${X(i)}" y="${H-6}" text-anchor="middle">${s[i].s+1}</text>`;
  const netPts=s.map((p,i)=>[X(i),Y(p.net)]),rawPts=s.map((p,i)=>[X(i),Y(p.raw)]);g+=`<path d="${smoothPath(netPts)}L${X(n-1)},${Y(0)} L${X(0)},${Y(0)} Z" fill="url(#fillG)"/><path class="line-raw" d="${smoothPath(rawPts)}"/><path class="line-net" id="netLine" d="${smoothPath(netPts)}"/>`;
  s.forEach((p,i)=>{if(p.err>0)g+=`<circle class="err-dot" cx="${X(i)}" cy="${Y(p.net)}" r="3.2"/>`;});svg.innerHTML=g;const line=$("netLine"),len=line.getTotalLength();line.style.strokeDasharray=len;line.style.strokeDashoffset=len;line.getBoundingClientRect();line.style.transition="stroke-dashoffset 1s var(--ease)";line.style.strokeDashoffset=0;
  const ns="http://www.w3.org/2000/svg";
  const vLine=document.createElementNS(ns,"line");vLine.setAttribute("y1",String(pT));vLine.setAttribute("y2",String(H-pB));vLine.setAttribute("stroke","var(--accent)");vLine.setAttribute("stroke-width","1");vLine.setAttribute("stroke-opacity","0.5");vLine.setAttribute("stroke-dasharray","3,3");vLine.style.display="none";vLine.style.pointerEvents="none";svg.appendChild(vLine);
  const hDot=document.createElementNS(ns,"circle");hDot.setAttribute("r","4");hDot.setAttribute("fill","var(--accent)");hDot.setAttribute("stroke","var(--bg)");hDot.setAttribute("stroke-width","2");hDot.style.display="none";hDot.style.pointerEvents="none";svg.appendChild(hDot);
  let gTip=document.getElementById("_gTip");if(!gTip){gTip=document.createElement("div");gTip.id="_gTip";gTip.style.cssText="position:fixed;background:#0c0e13;border:1px solid rgba(255,255,255,.12);border-radius:8px;padding:7px 11px;font-size:11.5px;font-family:'JetBrains Mono',monospace;pointer-events:none;z-index:999;line-height:1.6";document.body.appendChild(gTip);}gTip.style.display="none";
  const overlay=document.createElementNS(ns,"rect");overlay.setAttribute("x",String(pL));overlay.setAttribute("y",String(pT));overlay.setAttribute("width",String(W-pL-pR));overlay.setAttribute("height",String(H-pT-pB));overlay.setAttribute("fill","transparent");overlay.style.cursor="crosshair";
  overlay.addEventListener("mousemove",e=>{const r=svg.getBoundingClientRect(),sx=W/r.width,mx=(e.clientX-r.left)*sx;const idx=Math.max(0,Math.min(n-1,Math.round((mx-pL)/(W-pL-pR)*(n-1))));const p=s[idx],cx=X(idx),cy=Y(p.net);vLine.setAttribute("x1",String(cx));vLine.setAttribute("x2",String(cx));vLine.style.display="";hDot.setAttribute("cx",String(cx));hDot.setAttribute("cy",String(cy));hDot.style.display="";gTip.innerHTML=`<div style="color:var(--sub2);font-size:10px;margin-bottom:3px">second ${p.s+1}</div><div style="color:var(--accent);font-weight:700">${p.net} wpm</div><div style="color:var(--sub2);font-size:11px">raw: ${p.raw}</div>${p.err>0?`<div style="color:#e8615c;font-size:11px">${p.err} error${p.err>1?"s":""}</div>`:""}`;gTip.style.display="";gTip.style.left=Math.min(e.clientX+14,window.innerWidth-150)+"px";gTip.style.top=Math.max(8,e.clientY-54)+"px";});
  overlay.addEventListener("mouseleave",()=>{vLine.style.display="none";hDot.style.display="none";gTip.style.display="none";});
  svg.appendChild(overlay);
}
function hx(h){h=h.replace("#","");if(h.length===3)h=h.split("").map(x=>x+x).join("");return[parseInt(h.substr(0,2),16),parseInt(h.substr(2,2),16),parseInt(h.substr(4,2),16)];}
function lerpC(a,b,k){const A=hx(a),B=hx(b);return`rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*k)).join(",")})`;}
function drawHeatmap(){const rows=["qwertyuiop","asdfghjkl","zxcvbnm"],acc=THEMES[cfg.theme].accent;let maxU=1;for(const k in t.keyStats)maxU=Math.max(maxU,t.keyStats[k].c+t.keyStats[k].w);
  let html="";for(const row of rows){html+='<div class="kbd-row">';for(const ch of row){const st=t.keyStats[ch];let style="",title=ch.toUpperCase();if(st&&st.c+st.w>0){const u=st.c+st.w,e=st.w/u,col=lerpC(acc,"#e8615c",Math.min(1,e*1.6)),op=0.4+(u/maxU)*0.6;style=`background:${col};opacity:${op.toFixed(2)};color:#0a0a0a;border-color:transparent`;title=`${ch.toUpperCase()} · ${Math.round((1-e)*100)}% (${u})`;}html+=`<div class="key" title="${title}"${style?' style="'+style+'"':''}>${ch}</div>`;}html+="</div>";}$("heatmap").innerHTML=html;}
function drawSpark(){const box=$("sparkBox"),h=history.slice(-14);if(h.length<2){box.innerHTML='<div class="spark-empty">complete a few runs to see your trend</div>';return;}
  const W=230,H=54,pad=4,vals=h.map(x=>x.wpm),mn=Math.min(...vals),mx=Math.max(...vals),rng=mx-mn||1;const X=i=>pad+(i/(h.length-1))*(W-pad*2),Y=v=>H-pad-((v-mn)/rng)*(H-pad*2);const pts=vals.map((v,i)=>[X(i),Y(v)]);
  box.innerHTML=`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><path class="spark-line" d="${smoothPath(pts)}"/><circle class="spark-dot" cx="${X(h.length-1)}" cy="${Y(vals[vals.length-1])}" r="3"/><text class="axis-text" x="${W-pad}" y="13" text-anchor="end" style="fill:var(--accent)">${vals[vals.length-1]}</text></svg>`;}
function confettiBurst(){const c=$("confetti"),ctx=c.getContext("2d");c.width=innerWidth;c.height=innerHeight;const acc=getComputedStyle(document.documentElement).getPropertyValue("--accent").trim()||"#6cd8f0";const cols=[acc,"#ffffff",acc,"#ffd36b"],P=[];
  for(let i=0;i<150;i++)P.push({x:innerWidth/2+(Math.random()-.5)*240,y:innerHeight*.42,vx:(Math.random()-.5)*10,vy:-Math.random()*15-4,g:.34+Math.random()*.22,r:3+Math.random()*4,col:cols[i%cols.length],rot:Math.random()*6,vr:(Math.random()-.5)*.4});
  const start=performance.now();(function step(now){const tt=now-start;ctx.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.vy+=p.g;p.x+=p.vx;p.y+=p.vy;p.rot+=p.vr;const life=Math.max(0,1-tt/1900);ctx.save();ctx.globalAlpha=life;ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.fillStyle=p.col;ctx.fillRect(-p.r/2,-p.r/2,p.r,p.r*1.7);ctx.restore();});if(tt<2000)requestAnimationFrame(step);else ctx.clearRect(0,0,c.width,c.height);})(start);}
/* ===== sound ===== */
let actx=null;function ensureCtx(){actx=actx||new(window.AudioContext||window.webkitAudioContext)();return actx;}
function noise(c,freq,gain,dur,decay){const sr=c.sampleRate,buf=c.createBuffer(1,sr*dur,sr),d=buf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,decay);const src=c.createBufferSource();src.buffer=buf;const f=c.createBiquadFilter();f.type="bandpass";f.frequency.value=freq;f.Q.value=.8;const g=c.createGain();g.gain.value=gain;src.connect(f);f.connect(g);g.connect(c.destination);src.start();}
function tone(c,freq,gain,dur,type){const o=c.createOscillator();o.type=type;o.frequency.value=freq;const g=c.createGain();g.gain.setValueAtTime(gain,c.currentTime);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+dur);o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+dur);}
function playClick(sp){if(cfg.sound==="off")return;const _snd=SOUNDS[cfg.sound];if(!_snd)return;if((_snd.premium&&!isPremium)||(_snd.exclusive&&!canUseExclusive(_snd.exclusive))){try{SOUNDS["click"].play(ensureCtx(),sp);}catch(e){}return;}try{_snd.play(ensureCtx(),sp);}catch(e){}}
/* ===== config ui ===== */
function renderAmounts(){const wrap=$("amounts"),div=$("amtDiv");let opts=[],sel;if(dailyActive||race.active){wrap.innerHTML="";div.style.display="none";return;}
  if(cfg.mode==="time"){
    opts=[15,30,60,120,300,900,1800,3600];
    sel=cfg.timeSel;
  }else if(cfg.mode==="words"){
    opts=[10,25,50,100,200,500];
    sel=cfg.wordsSel;
  }else if(cfg.mode==="quote"){opts=["short","medium","long"];sel=cfg.quoteSel;}else if(cfg.mode==="code"){opts=CODE_LANGS;sel=cfg.codeSel;}
  if(!opts.length){wrap.innerHTML="";div.style.display="none";return;}div.style.display="";
  const _timeLabel=v=>{if(v>=3600)return(v/3600)+"hr";if(v>=60)return(v/60)+"min";return v+"s";};
  wrap.innerHTML=opts.map(o=>{const isPremOpt=(cfg.mode==="time"&&o>120&&!isPremium)||(cfg.mode==="words"&&o>100&&!isPremium);const lbl=cfg.mode==="time"?_timeLabel(o):o;return`<button class="cfg-btn ${o===sel?"on":""}${isPremOpt?" prem-opt":""}" data-amt="${o}">${lbl}${isPremOpt?' ⭐':''}</button>`;}).join("");
  wrap.querySelectorAll("[data-amt]").forEach(b=>b.onclick=()=>{if(b.classList.contains("prem-opt")){toast("⭐ Premium feature — upgrade to unlock");openPremiumModal();return;}const v=isNaN(+b.dataset.amt)?b.dataset.amt:+b.dataset.amt;if(cfg.mode==="time")cfg.timeSel=v;else if(cfg.mode==="words")cfg.wordsSel=v;else if(cfg.mode==="quote")cfg.quoteSel=v;else cfg.codeSel=v;renderAmounts();newTest();});}
function canUseExclusive(req){if(!req)return true;if(req==='masterclass')return allMasterclassDone();if(isPremium)return true;if(req==="vfyd")return !!(verifiedMap&&verifiedMap[userId]);return unlocked.includes(req);}
function exclusiveReq(req){if(req==='masterclass')return 'requires: Master Class Graduate — complete all Master Class lessons in every age group';if(req==="vfyd")return "requires: verified by dev";const a=ACHS.find(x=>x.id===req);return a?`requires: ${a.name} · ${a.d}`:"exclusive";}
function applyTheme(name,validate){const th=THEMES[name];if(!th)return;if(th.premium&&!isPremium){toast("⭐ premium not detected");if(validate)openPremiumModal();return;}if(th.exclusive&&!canUseExclusive(th.exclusive)){toast("🔒 exclusive — unauthorized");return;}cfg.theme=name;const r=document.documentElement.style;
  r.setProperty("--accent",th.accent);r.setProperty("--accent-rgb",th.rgb);r.setProperty("--accent-soft",`rgba(${th.rgb},.16)`);r.setProperty("--bg",th.bg);r.setProperty("--bg2",th.bg2);
  if(th.light){document.body.classList.add("light");r.setProperty("--text","#1d2027");r.setProperty("--sub","#c3c8d2");r.setProperty("--sub2","#7c8290");r.setProperty("--panel","rgba(0,0,0,.045)");r.setProperty("--panel-hi","rgba(255,255,255,.6)");r.setProperty("--panel-line","rgba(0,0,0,.1)");}
  else{document.body.classList.remove("light");r.setProperty("--text","#eceadf");r.setProperty("--sub","#41454f");r.setProperty("--sub2","#727888");r.setProperty("--panel","rgba(255,255,255,.04)");r.setProperty("--panel-hi","rgba(255,255,255,.08)");r.setProperty("--panel-line","rgba(255,255,255,.075)");}
  document.querySelectorAll(".theme-dot").forEach(s=>s.classList.toggle("on",s.dataset.t===name));const d=$("themeBtnDot");if(d)d.style.background=th.accent;if(t&&t.finished&&$("results").classList.contains("show"))drawHeatmap();save();}
function buildPopovers(){
  const cell=(k,v,custom)=>{const isPrem=v.premium&&!isPremium;return`<button class="theme-cell ${custom?"custom":""}${isPrem?" prem-locked":""}" data-t="${k}"${isPrem?' data-tip="⭐ premium theme"':""}><span class="theme-dot ${k===cfg.theme?"on":""}" data-t="${k}" style="background:${v.accent}"></span>${k}${isPrem?'<span class="prem-lock">⭐</span>':""}${custom?'<span class="theme-del" data-edit="'+k+'" title="edit">✎</span><span class="theme-del" data-del="'+k+'" title="delete">✕</span>':""}</button>`;};
  const excCell=(k,v)=>{const can=canUseExclusive(v.exclusive);const tip=can?"":escHtml(exclusiveReq(v.exclusive));return`<button class="theme-cell excl${can?"":" locked"}" data-t="${k}"${tip?` data-tip="${tip}"`:""}><span class="theme-dot ${k===cfg.theme?"on":""}" data-t="${k}" style="background:${v.accent}"></span>${k}${can?"":'<span class="excl-lock">🔒</span>'}</button>`;};
  const dk=Object.entries(THEMES).filter(([k,v])=>!v.light&&!v.exclusive&&!customThemes[k]),lt=Object.entries(THEMES).filter(([k,v])=>v.light&&!v.exclusive&&!customThemes[k]);
  $("themeGridDark").innerHTML=dk.map(([k,v])=>cell(k,v,false)).join("");$("themeGridLight").innerHTML=lt.map(([k,v])=>cell(k,v,false)).join("");
  const excl=Object.entries(THEMES).filter(([k,v])=>v.exclusive);
  const exclEl=$("themeGridExcl");if(exclEl)exclEl.innerHTML=excl.map(([k,v])=>excCell(k,v)).join("");
  const cust=Object.entries(customThemes);$("customSection").innerHTML=cust.length?'<div class="pop-title mt">yours</div><div class="theme-grid">'+cust.map(([k,v])=>cell(k,v,true)).join("")+'</div>':"";
  document.querySelectorAll(".theme-cell").forEach(c=>c.onclick=e=>{if(e.target.dataset.del){deleteTheme(e.target.dataset.del);e.stopPropagation();return;}if(e.target.dataset.edit){editTheme(e.target.dataset.edit);e.stopPropagation();return;}if(c.classList.contains("prem-locked")){toast("⭐ Premium feature — upgrade to unlock");openPremiumModal();return;}if(c.classList.contains("locked")){toast("🔒 "+(c.dataset.tip||"exclusive"));return;}applyTheme(c.dataset.t,true);});
  $("soundList").innerHTML=Object.entries(SOUNDS).map(([k,v])=>{const isPremS=v.premium&&!isPremium;const can=!v.exclusive||canUseExclusive(v.exclusive);const tip=can?"":escHtml(exclusiveReq(v.exclusive));return`<button class="sound-item ${k===cfg.sound?"on":""}${isPremS?" prem-locked":can?"":" locked"}" data-s="${k}"${tip?` data-tip="${tip}"`:""}>${v.label}${isPremS?'<span>⭐</span>':can?(k!=="off"?'<span>preview</span>':""):'<span>🔒</span>'}</button>`;}).join("");
  document.querySelectorAll(".sound-item").forEach(b=>b.onclick=()=>{if(b.classList.contains("prem-locked")){toast("⭐ Premium feature — upgrade to unlock");openPremiumModal();return;}if(b.classList.contains("locked")){toast("🔒 "+(b.dataset.tip||"exclusive sound"));return;}cfg.sound=b.dataset.s;document.querySelectorAll(".sound-item").forEach(x=>x.classList.toggle("on",x===b));const sl=$("soundLabel");if(sl)sl.textContent=SOUNDS[cfg.sound].label;$("soundBtn").classList.toggle("on",cfg.sound!=="off");if(cfg.sound!=="off")playClick(false);save();});}
const _SET_DESC={'diff:normal':'normal difficulty · no extra restrictions','diff:expert':'expert mode · test resets instantly on a single error','diff:master':'master mode · zero tolerance, any error resets the test','stopErr:off':'errors do not stop the test','stopErr:letter':'typing pauses when you mistype a letter','stopErr:word':'test stops when you submit an incorrect word','freedom:true':'freedom mode on · backspace anywhere, even to fix previous words','freedom:false':'freedom mode off','confidence:off':'confidence mode off','confidence:on':'confidence on · you can\'t backspace once a letter is typed','confidence:max':'confidence max · no backspace at all, not even within a word','quickEnd:true':'quick end on · test ends as soon as the last word is submitted','quickEnd:false':'quick end off','repeatQuote:true':'repeat quotes on · same quote plays again after each test','repeatQuote:false':'repeat quotes off','blind:true':'blind mode on · typing is hidden — see how you did when you finish','blind:false':'blind mode off','quickRestart:true':'quick restart on · tab or esc instantly resets the test','quickRestart:false':'quick restart off','minSpeed:0':'no minimum speed','minSpeed:20':'test fails if you finish under 20 wpm','minSpeed:40':'test fails if you finish under 40 wpm','minSpeed:60':'test fails if you finish under 60 wpm','minSpeed:80':'test fails if you finish under 80 wpm','minSpeed:100':'test fails if you finish under 100 wpm','minSpeed:120':'test fails if you finish under 120 wpm','minAcc:0':'no minimum accuracy','minAcc:70':'test fails if accuracy drops below 70%','minAcc:80':'test fails if accuracy drops below 80%','minAcc:90':'test fails if accuracy drops below 90%','minAcc:95':'test fails if accuracy drops below 95%','minAcc:98':'test fails if accuracy drops below 98%','alwaysDecimal:true':'always decimals on · wpm and accuracy shown with one decimal place','alwaysDecimal:false':'always decimals off · values rounded to whole numbers'};
let _setDescT;function _showSetDesc(k,v){const msg=_SET_DESC[k+':'+v];if(!msg)return;let el=document.getElementById('setDesc');if(!el){el=document.createElement('div');el.id='setDesc';el.style.cssText='position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);background:var(--bg2);border:1px solid rgba(108,216,240,.35);border-radius:12px;padding:12px 22px;font-size:12px;color:var(--accent);z-index:10000;pointer-events:none;text-align:center;max-width:340px;width:90%;opacity:0;transition:opacity .3s ease;line-height:1.5;box-shadow:0 8px 32px rgba(0,0,0,.55)';document.body.appendChild(el);}el.textContent=msg;el.style.opacity='1';clearTimeout(_setDescT);_setDescT=setTimeout(()=>{if(el)el.style.opacity='0';},2800);}
function buildSettings(){const seg=(opts,cur,attr)=>`<div class="seg" data-seg="${attr}">${opts.map(o=>`<button data-v="${o}" class="${o===cur?"on":""}">${o}</button>`).join("")}</div>`;
  const numSeg=(vals,cur,attr)=>`<div class="seg" data-seg="${attr}">${vals.map(o=>`<button data-v="${o}" class="${o===cur?"on":""}">${o||"off"}</button>`).join("")}</div>`;
  $("settingsPop").innerHTML=`<div class="pop-title">behavior</div>
    <div class="set-row"><span>difficulty</span>${seg(["normal","expert","master"],cfg.diff,"diff")}</div>
    <div class="set-row"><span>stop on error</span>${seg(["off","letter","word"],cfg.stopErr,"stopErr")}</div>
    <div class="set-row"><span>freedom mode</span><div class="switch ${cfg.freedom?"on":""}" data-sw="freedom"></div></div>
    <div class="set-row"><span>confidence</span>${seg(["off","on","max"],cfg.confidence,"confidence")}</div>
    <div class="set-row"><span>quick end</span><div class="switch ${cfg.quickEnd?"on":""}" data-sw="quickEnd"></div></div>
    <div class="set-row"><span>repeat quotes</span><div class="switch ${cfg.repeatQuote?"on":""}" data-sw="repeatQuote"></div></div>
    <div class="set-row"><span>blind mode</span><div class="switch ${cfg.blind?"on":""}" data-sw="blind"></div></div>
    <div class="set-row"><span>quick restart</span><div class="switch ${cfg.quickRestart?"on":""}" data-sw="quickRestart"></div></div>
    <div class="set-row"><span>min speed</span>${numSeg([0,20,40,60,80,100,120],cfg.minSpeed,"minSpeed")}</div>
    <div class="set-row"><span>min accuracy</span>${numSeg([0,70,80,90,95,98],cfg.minAcc,"minAcc")}</div>
    <div class="pop-title mt">display</div>
    <div class="set-row"><span>typing feel</span><div class="seg" data-seg="feel"><button data-v="rough" class="${cfg.feel==='rough'?'on':''}">rough</button><button data-v="smooth" class="${cfg.feel==='smooth'?'on':''}">smooth</button><button data-v="ultra" class="${cfg.feel==='ultra'?'on':''}${!isPremium?' prem-opt':''}">${!isPremium?'⭐ ':''}ultra</button></div></div>
    <div class="set-row"><span>caret</span>${seg(["line","block","under"],cfg.caret,"caret")}</div>
    <div class="set-row col"><span>size</span><div class="seg" data-seg="testSize">${Object.keys(TEST_SIZES).map(k=>{const prem=k!==FREE_SIZE&&!isPremium;return`<button data-v="${k}" class="${k===cfg.testSize?"on":""}${prem?" prem-opt":""}">${prem?"⭐ ":""}${k}</button>`;}).join("")}</div></div>
    <div class="set-row col"><span>fun box</span><div class="seg" data-seg="funbox">${Object.keys(FUNBOX).map(k=>{const prem=k!=="off"&&!isPremium;return`<button data-v="${k}" class="${k===cfg.funbox?"on":""}${prem?" prem-opt":""}">${prem?"⭐ ":""}${FUNBOX[k].label}</button>`;}).join("")}</div></div>
    <div class="set-row"><span>always decimals</span><div class="switch ${cfg.alwaysDecimal?"on":""}" data-sw="alwaysDecimal"></div></div>
    <div class="set-row"><span>keyboard</span>${seg(["off","letters","full"],cfg.keyboard,"keyboard")}</div>
    <div class="set-row col"><span>language</span>${seg(LANG_KEYS,cfg.lang,"lang")}</div>
    <div class="set-row col"><span>aurora</span><div class="seg" data-seg="aurora">${["color","subtle","mono","waves","off"].map(o=>`<button data-v="${o}" class="${o===cfg.aurora?"on":""}">${o}</button>`).join("")}${["plasma","northern","prism","ember"].map(o=>`<button data-v="${o}" class="${o===cfg.aurora?"on":""}${!isPremium?" prem-opt":""}">${!isPremium?"⭐ ":""}${o}</button>`).join("")}</div></div>`;
  buildLoadScreenSetting($("settingsPop"));
  $("settingsPop").querySelectorAll("[data-seg]").forEach(s=>s.querySelectorAll("button").forEach(b=>b.onclick=()=>{const a=s.dataset.seg,v=b.dataset.v;
    if(a==="testSize"){if(v!==FREE_SIZE&&!isPremium){toast("⭐ Premium size — upgrade to unlock");openPremiumModal();return;}cfg.testSize=v;s.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));applyFontSize();if(t)requestAnimationFrame(()=>{measureLine();updateCaret();});save();return;}
    if(a==="funbox"){if(v!=="off"&&!isPremium){toast("⭐ Fun box is a Premium feature");openPremiumModal();return;}cfg.funbox=v;s.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));save();if(!race.active&&!dailyActive)newTest();return;}
    if(a==="aurora"&&AURORA_PREMIUM_MODES.includes(v)&&!isPremium){toast("⭐ Premium aurora — upgrade to unlock");openPremiumModal();return;}if(a==="feel"&&v==="ultra"&&!isPremium){toast("⭐ Ultra feel is a Premium feature");openPremiumModal();return;}cfg[a]=v;s.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));if(a==="feel")document.body.dataset.feel=v;if(a==="caret"&&caretEl){caretEl.className="caret "+(v==="block"?"block":v==="under"?"under":"");caretEl.style.width="";updateCaret();}if(a==="lang"&&!race.active&&!dailyActive&&(cfg.mode==="time"||cfg.mode==="words"||cfg.mode==="zen"))newTest();if(a==="keyboard"){document.body.classList.toggle("kb",v!=="off");buildKeyboard();}if(a==="aurora")applyAurora(v);_showSetDesc(a,v);save();}));
  $("settingsPop").querySelectorAll(".switch").forEach(sw=>sw.onclick=()=>{const k=sw.dataset.sw;cfg[k]=!cfg[k];sw.classList.toggle("on",cfg[k]);if(k==="blind"&&t&&!t.finished){for(let i=0;i<t.words.length;i++)if(t.typed[i])syncWord(i);}_showSetDesc(k,String(cfg[k]));save();});}
function applyFontSize(){const rem=TEST_SIZES[cfg.testSize]||TEST_SIZES[FREE_SIZE];document.documentElement.style.setProperty("--test-font-size",rem+"rem");}
/* ===== aurora canvas engine ===== */
/* ===== aurora canvas engine ===== */
const AURORA_PREMIUM_MODES=['plasma','northern','prism','ember'];
let _auroraRaf=null,_auroraResizeT=null;
function _accentRgb(){return getComputedStyle(document.documentElement).getPropertyValue('--accent-rgb').trim().split(',').map(Number);}
function _auroraStopCanvas(){if(_auroraRaf){cancelAnimationFrame(_auroraRaf);_auroraRaf=null;}const c=document.getElementById('auroraCanvas');if(c)c.style.display='none';}
function _auroraMakeCanvas(filterCSS){
  let c=document.getElementById('auroraCanvas');
  if(!c){c=document.createElement('canvas');c.id='auroraCanvas';c.style.cssText='position:fixed;inset:0;z-index:0;pointer-events:none;';document.body.prepend(c);}
  c.width=window.innerWidth;c.height=window.innerHeight;
  c.style.display='block';
  c.style.filter=filterCSS||'';
  c.style.opacity='1';
  return c;}

/* plasma — swirling multicolor blobs, screen blend */
function _startPlasma(){
  const cv=_auroraMakeCanvas('blur(46px) saturate(180%)'),ctx=cv.getContext('2d'),W=cv.width,H=cv.height,rgb=_accentRgb();
  const blobs=Array.from({length:11},(_,i)=>{
    const shift=(i%3-1)*80;
    return{ox:(Math.random()-.5)*W*.85,oy:(Math.random()-.5)*H*.85,
      phase:i*(Math.PI*2/11)+(Math.random()-.5)*.5,speed:.08+Math.random()*.12,
      rx:W*(.14+Math.random()*.22),ry:H*(.12+Math.random()*.20),
      rot:Math.random()*Math.PI,rotS:(Math.random()-.5)*.025,
      r:Math.max(0,Math.min(255,rgb[0]+shift+Math.random()*40-20)),
      g:Math.max(0,Math.min(255,rgb[1]-shift*.6+Math.random()*40-20)),
      b:Math.max(0,Math.min(255,rgb[2]+shift*.4+Math.random()*40-20))};});
  const cx=W/2,cy=H/2,t0=performance.now();
  (function frame(now){
    _auroraRaf=requestAnimationFrame(frame);
    const t=(now-t0)*.001;
    ctx.clearRect(0,0,W,H);ctx.globalCompositeOperation='screen';
    blobs.forEach(b=>{
      const bx=cx+b.ox*Math.sin(t*b.speed+b.phase),by=cy+b.oy*Math.cos(t*b.speed*1.1+b.phase*.85);
      const alpha=.10+.055*Math.sin(t*.6+b.phase);
      const rot=b.rot+t*b.rotS,rm=Math.max(b.rx,b.ry);
      const g=ctx.createRadialGradient(bx,by,0,bx,by,rm);
      g.addColorStop(0,`rgba(${b.r|0},${b.g|0},${b.b|0},${alpha})`);
      g.addColorStop(.5,`rgba(${rgb[0]},${rgb[1]},${rgb[2]},${alpha*.3})`);
      g.addColorStop(1,'transparent');
      ctx.save();ctx.translate(bx,by);ctx.rotate(rot);ctx.scale(b.rx/rm,b.ry/rm);
      ctx.beginPath();ctx.arc(0,0,rm,0,Math.PI*2);ctx.fillStyle=g;ctx.fill();ctx.restore();
    });
  })(performance.now());}

/* northern — aurora borealis curtains, low blur so bands are visible */
function _startNorthern(){
  const cv=_auroraMakeCanvas('blur(8px) saturate(130%)'),ctx=cv.getContext('2d'),W=cv.width,H=cv.height,rgb=_accentRgb();
  const pal=[[0,230,130],[50,200,255],[rgb[0],rgb[1],rgb[2]],[140,80,240],[0,255,170],[rgb[0],Math.min(255,rgb[1]+60),Math.min(255,rgb[2]+30)]];
  const BANDS=7,t0=performance.now();
  (function frame(now){
    _auroraRaf=requestAnimationFrame(frame);
    const t=(now-t0)*.001;
    ctx.clearRect(0,0,W,H);
    for(let b=0;b<BANDS;b++){
      const phase=b*(Math.PI*2/BANDS),sp=.12+b*.025;
      const baseY=H*(-.05+b*.10),amp=H*(.06+b*.018);
      const col=pal[b%pal.length],alpha=.18+.10*Math.sin(t*.65+phase);
      ctx.beginPath();
      for(let x=0;x<=W;x+=2){
        const y=baseY+amp*Math.sin(x*.005+t*sp+phase)+amp*.5*Math.sin(x*.011+t*sp*1.4-phase*.7);
        x===0?ctx.moveTo(x,y):ctx.lineTo(x,y);
      }
      ctx.lineTo(W,H*1.1);ctx.lineTo(0,H*1.1);ctx.closePath();
      const g=ctx.createLinearGradient(0,baseY-amp,0,baseY+amp*6);
      g.addColorStop(0,`rgba(${col[0]},${col[1]},${col[2]},${alpha})`);
      g.addColorStop(.5,`rgba(${col[0]},${col[1]},${col[2]},${alpha*.5})`);
      g.addColorStop(1,'transparent');
      ctx.fillStyle=g;ctx.fill();
    }
  })(performance.now());}

/* prism — sweeping colored light rays, low blur so rays are distinct */
function _startPrism(){
  const cv=_auroraMakeCanvas('blur(18px) saturate(160%)'),ctx=cv.getContext('2d'),W=cv.width,H=cv.height,t0=performance.now();
  const beams=Array.from({length:8},(_,i)=>({
    baseAngle:(i/8)*Math.PI,hw:.07+Math.random()*.10,
    speed:(.04+Math.random()*.05)*(i%2?1:-1),
    hue:i*(360/8),alpha:.18+Math.random()*.12,pulse:Math.random()*Math.PI*2}));
  const ox=W*.5,oy=H*1.3;
  (function frame(now){
    _auroraRaf=requestAnimationFrame(frame);
    const t=(now-t0)*.001;
    ctx.clearRect(0,0,W,H);ctx.globalCompositeOperation='screen';
    beams.forEach(bm=>{
      const a=bm.baseAngle+t*bm.speed,pw=.7+.3*Math.sin(t*1.2+bm.pulse),L=W*2.5;
      const x1=ox+Math.cos(a-bm.hw)*L,y1=oy+Math.sin(a-bm.hw)*L;
      const x2=ox+Math.cos(a+bm.hw)*L,y2=oy+Math.sin(a+bm.hw)*L;
      const hue=(bm.hue+t*25)%360;
      const g=ctx.createRadialGradient(ox,oy,H*.1,ox,oy,L);
      g.addColorStop(0,`hsla(${hue},100%,85%,${bm.alpha*pw})`);
      g.addColorStop(.25,`hsla(${hue},90%,70%,${bm.alpha*pw*.6})`);
      g.addColorStop(.7,`hsla(${hue},80%,60%,${bm.alpha*pw*.2})`);
      g.addColorStop(1,'transparent');
      ctx.beginPath();ctx.moveTo(ox,oy);ctx.lineTo(x1,y1);ctx.lineTo(x2,y2);ctx.closePath();
      ctx.fillStyle=g;ctx.fill();
    });
  })(performance.now());}

/* ember — rising glowing particles, minimal blur so particles are crisp */
function _startEmber(){
  const cv=_auroraMakeCanvas('blur(3px) saturate(120%)'),ctx=cv.getContext('2d'),W=cv.width,H=cv.height,rgb=_accentRgb();
  const warm=rgb[0]>Math.max(rgb[1],rgb[2]);
  const mkP=()=>({x:Math.random()*W,y:H+Math.random()*H*.4,
    vx:(Math.random()-.5)*.8,vy:-(0.5+Math.random()*2.0),
    r:1.5+Math.random()*4,alpha:.7+Math.random()*.3,decay:.0012+Math.random()*.002,
    sway:.008+Math.random()*.02,phase:Math.random()*Math.PI*2,
    hue:warm?15+Math.random()*40:190+Math.random()*50,
    glow:3+Math.random()*4});
  const parts=Array.from({length:160},mkP),t0=performance.now();
  (function frame(now){
    _auroraRaf=requestAnimationFrame(frame);
    const t=(now-t0)*.001;
    ctx.clearRect(0,0,W,H);ctx.globalCompositeOperation='screen';
    parts.forEach(p=>{
      p.x+=p.vx+Math.sin(t*p.sway*3+p.phase)*.7;p.y+=p.vy;p.alpha-=p.decay;
      if(p.alpha<=0||p.y<-20)Object.assign(p,mkP());
      /* outer glow */
      const og=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*p.glow);
      og.addColorStop(0,`hsla(${p.hue},100%,80%,${p.alpha*.35})`);
      og.addColorStop(1,'transparent');
      ctx.beginPath();ctx.arc(p.x,p.y,p.r*p.glow,0,Math.PI*2);ctx.fillStyle=og;ctx.fill();
      /* bright core */
      const cg=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r);
      cg.addColorStop(0,`hsla(${p.hue+30},100%,95%,${p.alpha})`);
      cg.addColorStop(1,`hsla(${p.hue},100%,75%,${p.alpha*.6})`);
      ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle=cg;ctx.fill();
    });
  })(performance.now());}

function applyAurora(s){
  if(AURORA_PREMIUM_MODES.includes(s)&&!isPremium){toast("⭐ premium not detected");cfg.aurora="color";s="color";}
  _auroraStopCanvas();
  const a=document.querySelector('.aurora');
  ['aurora-mono','aurora-subtle','aurora-off','aurora-waves'].forEach(c=>a.classList.remove(c));
  if(AURORA_PREMIUM_MODES.includes(s)){
    a.classList.add('aurora-off');
    if(s==='plasma')_startPlasma();
    else if(s==='northern')_startNorthern();
    else if(s==='prism')_startPrism();
    else if(s==='ember')_startEmber();
  }else{
    if(s==='subtle')a.classList.add('aurora-subtle');
    else if(s==='mono')a.classList.add('aurora-mono');
    else if(s==='waves')a.classList.add('aurora-waves');
    else if(s==='off')a.classList.add('aurora-off');
  }
}
window.addEventListener('resize',()=>{if(!AURORA_PREMIUM_MODES.includes(cfg.aurora))return;clearTimeout(_auroraResizeT);_auroraResizeT=setTimeout(()=>applyAurora(cfg.aurora),200);});
/* ===== stats modal ===== */
function openStats(tab){modalOpen=true;$("statsModal").classList.add("show");switchTab(tab||"progress");}
function switchTab(tab){document.querySelectorAll(".tabs button").forEach(b=>b.classList.toggle("on",b.dataset.tab===tab));
  $("tabProgress").hidden=tab!=="progress";$("tabLeaderboard").hidden=tab!=="leaderboard";$("tabDaily").hidden=tab!=="daily";$("tabBadges").hidden=tab!=="badges";
  $("statsTitle").textContent=tab==="leaderboard"?"global leaderboard":tab==="daily"?"daily challenge":tab==="badges"?"achievements":"your progress";
  if(tab==="progress"){drawHist();injectAiAnalysisSection();}else if(tab==="leaderboard")drawLeaderboard();else if(tab==="daily")drawDaily();else drawBadges();}
function injectAiAnalysisSection(){
  const tabEl=$("tabProgress");if(!tabEl)return;
  let aiSection=document.getElementById('aiAnalysisSection');
  if(aiSection)aiSection.remove();
  aiSection=document.createElement('div');aiSection.id='aiAnalysisSection';aiSection.style.marginTop='16px';
  if(isPremium){
    const btn=document.createElement('button');btn.className='btn sm';btn.textContent='Get AI Analysis ✨';
    const container=document.createElement('div');container.id='aiAnalysisContainer';
    if(_lastAiAnalysis)renderAiAnalysis(container,_lastAiAnalysis);
    btn.onclick=()=>fetchAiAnalysis(btn,container);
    aiSection.appendChild(btn);aiSection.appendChild(container);
  }
  tabEl.appendChild(aiSection);
}
function escHtml(s){return(s+"").replace(/[<>&"'`]/g,c=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;","'":"&#39;","`":"&#96;"})[c]);}
function drawHist(){const h=history,n=h.length,bestV=n?Math.max(...h.map(x=>x.wpm)):0,avg=n?Math.round(h.reduce((a,b)=>a+b.wpm,0)/n):0;const last10=h.slice(-10),avg10=last10.length?Math.round(last10.reduce((a,b)=>a+b.wpm,0)/last10.length):0;
  $("histStats").innerHTML=`<div class="hs"><div class="l">tests</div><div class="v">${n}</div></div><div class="hs"><div class="l">best</div><div class="v">${bestV}<small> wpm</small></div></div><div class="hs"><div class="l">average</div><div class="v">${avg}<small> wpm</small></div></div><div class="hs"><div class="l">last 10 avg</div><div class="v">${avg10}<small> wpm</small></div></div>`;
  const modes=["time","words","quote","code"];const modeLabels={"time":"⏱ time","words":"⌶ words","quote":"❝ quote","code":"</> code"};const modeBests=modes.map(m=>{const runs=h.filter(x=>x.mode===m);const b=runs.length?Math.max(...runs.map(x=>x.wpm)):null;return `<div class="hs"><div class="l">${modeLabels[m]}</div><div class="v">${b!=null?b:'—'}<small> wpm</small></div></div>`;}).join("");let modeBestEl=$("tabProgress").querySelector(".mode-bests");if(!modeBestEl){modeBestEl=document.createElement("div");modeBestEl.className="hist-stats mode-bests";$("tabProgress").insertBefore(modeBestEl,$("tabProgress").querySelector(".hist-graph"));}modeBestEl.innerHTML=modeBests;
  const svg=$("histGraph"),W=720,H=180,pL=34,pR=10,pT=14,pB=22;if(n<2){svg.innerHTML=`<text x="${W/2}" y="${H/2-10}" text-anchor="middle" font-family="var(--disp)" font-weight="600" font-size="18" fill="var(--sub2)">complete a few runs</text><text x="${W/2}" y="${H/2+16}" text-anchor="middle" font-family="var(--mono)" font-size="13" fill="var(--sub)">to chart your progress here</text>`;return;}
  const vals=h.map(x=>x.wpm),mx=Math.max(...vals),mn=Math.min(...vals),pad=Math.max(4,(mx-mn)*.15),ymax=mx+pad,ymin=Math.max(0,mn-pad);const X=i=>pL+(i/(n-1))*(W-pL-pR),Y=v=>H-pB-((v-ymin)/(ymax-ymin||1))*(H-pT-pB);
  let g=`<defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--accent)" stop-opacity=".25"/><stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs>`;
  for(let k=0;k<=2;k++){const v=ymin+(ymax-ymin)*k/2,y=Y(v);g+=`<line class="gridline" x1="${pL}" y1="${y}" x2="${W-pR}" y2="${y}"/><text class="axis-text" x="${pL-8}" y="${y+4}" text-anchor="end">${Math.round(v)}</text>`;}
  const ay=Y(avg);g+=`<line x1="${pL}" y1="${ay}" x2="${W-pR}" y2="${ay}" stroke="var(--sub2)" stroke-dasharray="4 4" opacity=".6"/><text class="axis-text" x="${W-pR}" y="${ay-5}" text-anchor="end" style="fill:var(--sub2)">avg ${avg}</text>`;
  const pts=vals.map((v,i)=>[X(i),Y(v)]);g+=`<path d="${smoothPath(pts)}L${X(n-1)},${Y(ymin)} L${X(0)},${Y(ymin)} Z" fill="url(#hg)"/><path class="line-net" d="${smoothPath(pts)}"/>`;
  const bi=vals.indexOf(bestV);g+=`<circle cx="${X(bi)}" cy="${Y(bestV)}" r="3.5" fill="var(--accent)"/><text class="axis-text" x="${X(bi)}" y="${Y(bestV)-8}" text-anchor="middle" style="fill:var(--accent)">${bestV}</text>`;svg.innerHTML=g;}
const _RANK_IDS=["first10","first50","first100","first1000"];
function vb(id){let s="";if(verifiedMap&&verifiedMap[id]){if(verifiedMap[id]===2)s+='<span class="vbadge dev-badge" data-tip="developer · founding father">DEV</span>';else s+='<span class="vbadge" data-tip="verified by dev · i am this fast">⚡</span>';}else if(id===userId&&unlocked.includes("devbadge")){s+='<span class="vbadge dev-badge" data-tip="developer · founding father">DEV</span>';}if(id===userId){const rankBid=rankBadgeId(stats.userRank)||_RANK_IDS.find(r=>unlocked.includes(r));// skip rank badge in vb if it's already being shown via showcase (lbBadges handles it)
if(rankBid&&rankBid!==showcaseBadge){const a=ACHS.find(x=>x.id===rankBid);if(a)s+=`<span class="vbadge rank-badge" data-tip="${a.name}">${a.ic}</span>`;}}return s;}
function rankBadgeId(rank){if(!rank||rank<1)return null;if(rank<=10)return"first10";if(rank<=50)return"first50";if(rank<=100)return"first100";if(rank<=1000)return"first1000";return null;}
function lbBadges(e){
  const show=[];
  // Showcase badge: user-chosen, shown for self from local var, for others from stored e.sc
  const sc=e.id===userId?showcaseBadge:(e.sc||"");
  if(sc){
    const owned=e.id===userId?unlocked.includes(sc):true;
    // Show showcase badge always — vb() skips rank badge when it matches showcase to avoid dup
    if(owned){const a=ACHS.find(x=>x.id===sc);if(a)show.push(sc);}
  }
  // Founding/rank badge for others (own user's rank badge is in vb unless it's the showcase)
  if(e.id!==userId){
    const badges=e.badges||[];
    const rb=_RANK_IDS.find(bid=>badges.includes(bid))||rankBadgeId(e.rank)||null;
    if(rb&&!show.includes(rb))show.push(rb);
  }
  if(!show.length)return "";
  return '<span class="lb-badges">'+show.slice(0,3).map(bid=>{const a=ACHS.find(x=>x.id===bid);return a?`<span class="lb-badge-ic" data-tip="${escHtml(a.name+' \xb7 '+a.d)}">${a.ic}</span>`:""}).join("")+"</span>";
}
function lbRows(arr,dev,lbKey){if(!arr||!arr.length)return '<div class="lb-empty">no scores yet — be the first!</div>';
  return '<div class="lb-list">'+arr.slice(0,30).map((e,i)=>{const fav=e.id!==userId&&isFavorite(e.id);const isV=!!(verifiedMap&&verifiedMap[e.id]);return`<div class="lb-row ${e.id===userId?"me":""}${fav?" favorite":""}${isV?" verified-row":""}"><span class="lb-rank">${i+1}</span><span class="lb-name">${escHtml(e.name||"anon")}${vb(e.id)}</span>${lbBadges(e)}<span class="lb-wpm">${e.wpm}</span><span class="lb-acc">${e.acc||0}%</span>${e.id!==userId?`<button class="lb-fr-btn" data-fid="${e.id}" data-fn="${escHtml(e.name||"anon")}" title="${fav?"unfavorite":"mark as favorite"}">${fav?"★":"☆"}</button>`:""} ${dev?`<button class="lb-view" data-vi="${i}">view</button>${verifiedMap[e.id]===2?`<button class="lb-verify-d" data-vid="${e.id}" title="demote to verified (⚡)">−dev</button><button class="lb-verify-r" data-vid="${e.id}" title="remove all badges">−all</button>`:verifiedMap[e.id]===1?`<button class="lb-verify-d" data-vid="${e.id}" title="promote to dev">+dev</button><button class="lb-verify-r" data-vid="${e.id}" title="remove verified badge">−⚡</button>`:`<button class="lb-verify" data-vid="${e.id}">+⚡</button><button class="lb-verify-d" data-vid="${e.id}" title="grant dev badge">+dev</button>`}<button class="lb-remove" data-rid="${e.id}" data-rkey="${escHtml(lbKey||'leaderboard')}">remove</button>`:""}</div>`;}).join("")+'</div>';}
function wireFriendBtns(reload){document.querySelectorAll(".lb-fr-btn").forEach(b=>b.onclick=()=>{const id=b.dataset.fid,nm=b.dataset.fn;const row=b.closest(".lb-row");if(isFavorite(id)){removeFavorite(id);toast("unfavorited");b.textContent="☆";b.title="mark as favorite";if(row)row.classList.remove("favorite");}else{addFavorite(id,nm);toast("favorited ★");b.textContent="★";b.title="unfavorite";if(row)row.classList.add("favorite");}});}
async function _saveVerified(updated,id,reload){try{const r=await fetch("/api/room",{method:"POST",headers:_dh(1),body:JSON.stringify({k:"verified",v:JSON.stringify(updated)})});let d;try{d=await r.json();}catch(e){toast("server error");reload();return;}if(d.ok){verifiedMap=updated;const lbl=updated[id]===2?"dev granted":updated[id]===1?"⚡ verified":"revoked";toast(lbl);}else toast("failed: "+(d.error||"check creds"));}catch(e){toast("error");}reload();}
function wireVerify(reload){
  // +⚡ button: 0→1
  document.querySelectorAll(".lb-verify").forEach(b=>b.onclick=async()=>{if(!_devCreds){toast("session expired — re-login");return;}const id=b.dataset.vid;const updated={...verifiedMap};updated[id]=1;await _saveVerified(updated,id,reload);});
  // −dev/+dev button: 2→1 or 1→2
  document.querySelectorAll(".lb-verify-d").forEach(b=>b.onclick=async()=>{if(!_devCreds){toast("session expired — re-login");return;}const id=b.dataset.vid;const updated={...verifiedMap};if((updated[id]||0)===2)updated[id]=1;else updated[id]=2;await _saveVerified(updated,id,reload);});
  // −⚡/−all button: any→0
  document.querySelectorAll(".lb-verify-r").forEach(b=>b.onclick=async()=>{if(!_devCreds){toast("session expired — re-login");return;}const id=b.dataset.vid;const updated={...verifiedMap};delete updated[id];await _saveVerified(updated,id,reload);});
}
function wireRemove(key,reload){document.querySelectorAll(".lb-remove").forEach(b=>b.onclick=async()=>{if(!_devCreds){toast("session expired — re-login");return;}if(!confirm("Remove this entry?"))return;const id=b.dataset.rid;try{const r=await fetch("/api/room?lbRemove="+encodeURIComponent(id)+"&k="+encodeURIComponent(key),{method:"DELETE",headers:_dh()});const d=await r.json();if(d.ok)toast("entry removed");else toast("remove failed");}catch(e){toast("error");}reload();});}
function _showcasePickerHTML(){
  if(!unlocked.length)return '<span style="font-size:11px;color:var(--sub2)">earn badges to feature one here</span>';
  const none=`<button class="sc-opt sc-none${!showcaseBadge?" on":""}" data-sc="">none</button>`;
  return none+unlocked.map(bid=>{const a=ACHS.find(x=>x.id===bid);return a?`<button class="sc-opt${showcaseBadge===bid?" on":""}" data-sc="${bid}" data-tip="${escHtml(a.name)}">${a.ic}</button>`:""}).join("");
}
function _wireShowcasePicker(reload){
  const picker=$("showcasePicker");if(!picker)return;
  picker.querySelectorAll("[data-sc]").forEach(b=>b.onclick=()=>{
    showcaseBadge=b.dataset.sc;localStorage.setItem("showcase",showcaseBadge);
    picker.querySelectorAll("[data-sc]").forEach(x=>x.classList.toggle("on",x.dataset.sc===showcaseBadge));
    reload();
  });
}
function wireView(displayArr){
  document.querySelectorAll(".lb-view").forEach(b=>b.onclick=()=>{
    const e=displayArr[parseInt(b.dataset.vi,10)];if(!e)return;
    const old=$("devViewModal");if(old)old.remove();
    const rb=_RANK_IDS.find(bid=>(e.badges||[]).includes(bid))||rankBadgeId(e.rank)||null;
    const scA=e.sc?ACHS.find(x=>x.id===e.sc):null;
    const allB=[...new Set([...(e.badges||[]),...(rb&&!(e.badges||[]).includes(rb)?[rb]:[]),...(e.sc&&!(e.badges||[]).includes(e.sc)?[e.sc]:[])])].filter(bid=>ACHS.some(a=>a.id===bid));
    const badgeHTML=allB.length?allB.map(bid=>{const a=ACHS.find(x=>x.id===bid);return a?`<div class="dev-badge-row"><span style="font-size:20px">${a.ic}</span><div><div style="font-weight:600;font-size:13px">${escHtml(a.name)}</div><div style="font-size:11px;color:var(--sub2)">${escHtml(a.d)}</div></div></div>`:""}).join(""):'<span style="color:var(--sub2);font-size:12px">none</span>';
    const m=document.createElement("div");m.className="modal-bg";m.id="devViewModal";
    m.innerHTML=`<div class="modal" style="max-width:500px;max-height:80vh;overflow-y:auto"><div class="modal-head"><h3>${escHtml(e.name||"anon")}</h3><button class="x-btn" id="devViewX">✕</button></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:16px"><div class="acct-stat"><div class="acct-stat-v">${e.wpm}</div><div class="acct-stat-l">wpm</div></div><div class="acct-stat"><div class="acct-stat-v">${e.acc||0}%</div><div class="acct-stat-l">accuracy</div></div><div class="acct-stat"><div class="acct-stat-v">${e.rank?"#"+e.rank:"—"}</div><div class="acct-stat-l">founding rank</div></div><div class="acct-stat"><div class="acct-stat-v">${e.ts?new Date(e.ts).toLocaleDateString():"—"}</div><div class="acct-stat-l">posted</div></div></div><div style="font-size:11px;color:var(--sub2);margin-bottom:4px">user id</div><div style="font-size:12px;font-family:var(--mono);margin-bottom:16px;word-break:break-all">${escHtml(e.id)}</div>${scA?`<div style="font-size:11px;color:var(--sub2);margin-bottom:4px">featured badge</div><div style="margin-bottom:16px">${scA.ic} ${escHtml(scA.name)}</div>`:""}<div style="font-size:11px;color:var(--sub2);margin-bottom:8px">badges / achievements</div><div>${badgeHTML}</div></div>`;
    document.body.appendChild(m);m.onclick=ev=>{if(ev.target===m)m.remove();};$("devViewX").onclick=()=>m.remove();
    requestAnimationFrame(()=>m.classList.add("show"));
  });
}
function showLbPopup(place,isDaily){const old=$("lbPlacePopup");if(old)old.remove();const medals=["🥇","🥈","🥉"];const styles=[{bg:"linear-gradient(135deg,#f5c842,#ffd700,#b8860b)",fg:"#000",glow:"0 0 48px rgba(255,215,0,.5)"},{bg:"linear-gradient(135deg,#c0c0c0,#e8e8e8,#a0a0a0)",fg:"#000",glow:"0 0 40px rgba(200,200,200,.4)"},{bg:"linear-gradient(135deg,#cd7f32,#e8954a,#a05020)",fg:"#fff",glow:"0 0 40px rgba(205,127,50,.45)"}];const isTop3=place>=1&&place<=3;const st=isTop3?styles[place-1]:null;const icon=isTop3?medals[place-1]:"🎉";const suffix=place===1?"st":place===2?"nd":place===3?"rd":"th";const board=isDaily?"daily challenge":"leaderboard";const headline=place===1?`you're #1!`:place<=3?`top ${place} on the ${board}`:`#${place} on the ${board}`;const sub=place===1?`fastest on the ${board} right now`:place<=3?"you're in the top 3!":"you made it on!";const el=document.createElement("div");el.id="lbPlacePopup";el.style.cssText="position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.55);backdrop-filter:blur(3px)";const inner=document.createElement("div");inner.style.cssText=`border-radius:22px;padding:40px 44px;text-align:center;max-width:340px;width:90%;transform:scale(.88);opacity:0;transition:transform .22s cubic-bezier(.34,1.56,.64,1),opacity .18s ease;${isTop3?`background:${st.bg};color:${st.fg};box-shadow:${st.glow},0 12px 48px rgba(0,0,0,.5)`:"background:var(--bg2);color:var(--fg);border:1px solid rgba(255,255,255,.1);box-shadow:0 12px 48px rgba(0,0,0,.4)"}`;inner.innerHTML=`<div style="font-size:72px;margin-bottom:8px;line-height:1">${icon}</div><div style="font-size:38px;font-weight:800;letter-spacing:-1px;margin-bottom:4px">${place}<sup style="font-size:20px;font-weight:700">${suffix}</sup></div><div style="font-size:17px;font-weight:700;margin-bottom:6px;opacity:.95">${headline}</div><div style="font-size:13px;opacity:.7;margin-bottom:24px">${sub}</div><button id="lbPlaceClose" style="padding:11px 32px;border-radius:30px;border:none;cursor:pointer;font-size:14px;font-weight:700;letter-spacing:.4px;${isTop3?`background:rgba(0,0,0,.22);color:${st.fg};`:"background:var(--accent);color:var(--bg);"}">nice!</button>`;el.appendChild(inner);el.onclick=ev=>{if(ev.target===el)el.remove();};document.body.appendChild(el);document.getElementById("lbPlaceClose").onclick=()=>el.remove();requestAnimationFrame(()=>{inner.style.transform="scale(1)";inner.style.opacity="1";});if(place===1)confettiBurst();}
async function drawLeaderboard(){const el=$("tabLeaderboard");loadFriends();_verifiedAt=0;await loadVerified();const arr=(await getShared("leaderboard"))||[];
  // Fill in missing rank fields from per-user shared KV (catches users who predate the rank field)
  const noRank=arr.filter(e=>e.id!==userId&&!e.rank&&!(e.badges||[]).some(b=>_RANK_IDS.includes(b)));
  if(noRank.length)await Promise.all(noRank.slice(0,30).map(async e=>{const v=await getShared("ur:"+e.id);if(v!=null)e.rank=parseInt(v,10)||v;}));
  // Track days at #1 for Overlord achievement — stored in server stats, not localStorage
  if(arr.length&&arr[0].id===userId){try{const today=dayKey();if(!sessionStorage.getItem("_lb1d:"+today)){sessionStorage.setItem("_lb1d:"+today,"1");stats.lb1Days=(stats.lb1Days||0)+1;saveStats();checkAchievements();}}catch(e){}}
  const totalMin=Math.floor((stats.totalSecs||0)/60);
  const gateHTML=(!isPremium&&totalMin<30)?`<div class="lb-time-gate"><div class="lb-time-label">⏱ type 30 minutes total to appear on the leaderboard</div><div class="lb-time-bar"><div style="width:${(totalMin/30*100).toFixed(1)}%"></div></div><div class="lb-time-prog">${totalMin} / 30 minutes</div></div>`:"";
  const signInNotice=!googleSignedIn?`<div class="lb-signin-notice"><span class="lb-si-ic">⚠</span><div class="lb-si-text">sign in with Google so your 30-minute typing time is saved online — without it, clearing your browser data will reset your progress and time won't count toward the leaderboard</div><button class="btn sm" id="lbSIBtn">sign in</button></div>`:"";
  const viewArr=lbSortMode==="acc"?[...arr].sort((a,b)=>(b.acc||0)-(a.acc||0)):arr;
  el.innerHTML=`<div class="showcase-row"><label>featured badge</label><div id="showcasePicker">${_showcasePickerHTML()}</div></div><div class="lb-sort-tabs"><button id="lbTabWpm" class="${lbSortMode==="wpm"?"on":""}">all time</button><button id="lbTabAcc" class="${lbSortMode==="acc"?"on":""}">top accuracy</button></div>${signInNotice}${gateHTML}<div id="lbBody">${lbRows(viewArr,devMode,"leaderboard")}</div>
    <p style="margin-top:14px">${devMode?'<b style="color:var(--accent)">dev mode on</b><button class="btn sm" id="devOut" style="margin-left:10px">log out</button>':""}`;
  const siBtn=$("lbSIBtn");if(siBtn)siBtn.onclick=()=>{closeModal("statsModal");openAccount();};
  const lbTabWpm=$("lbTabWpm"),lbTabAcc=$("lbTabAcc");
  if(lbTabWpm)lbTabWpm.onclick=()=>{lbSortMode="wpm";drawLeaderboard();};
  if(lbTabAcc)lbTabAcc.onclick=()=>{lbSortMode="acc";drawLeaderboard();};
  _wireShowcasePicker(drawLeaderboard);
  wireFriendBtns(drawLeaderboard);
  if(devMode){const displayArr=viewArr.slice(0,30);wireView(displayArr);wireVerify(drawLeaderboard);wireRemove("leaderboard",drawLeaderboard);const devOut=$("devOut");if(devOut)devOut.onclick=()=>{devMode=false;store.set("dev","0");drawLeaderboard();};}
}
async function drawDaily(){const el=$("tabDaily");const dKey="daily:"+dayKey();const arr=(await getShared(dKey))||[];_verifiedAt=0;await loadVerified();
  const noRank=arr.filter(e=>e.id!==userId&&!e.rank&&!(e.badges||[]).some(b=>_RANK_IDS.includes(b)));
  if(noRank.length)await Promise.all(noRank.slice(0,30).map(async e=>{const v=await getShared("ur:"+e.id);if(v!=null)e.rank=parseInt(v,10)||v;}));
  el.innerHTML=`<p>Everyone gets the <b>same 50 words</b> today (${dayKey()}). One seed, one board — fresh tomorrow.</p><div class="modal-actions" style="justify-content:flex-start;margin:0 0 16px"><button class="btn primary" id="playDaily">▶ play today's challenge</button></div><div id="dailyBody">${lbRows(arr,devMode,dKey)}</div>`;
  $("playDaily").onclick=()=>{closeModal("statsModal");startDaily();};if(devMode){const displayArr=arr.slice(0,30);wireView(displayArr);wireVerify(drawDaily);wireRemove(dKey,drawDaily);}}
function achProgress(a){
  const s=stats,sd=streakDays(s);
  switch(a.id){
    case "warmup":   return {v:Math.min(s.runs||0,10),max:10};
    case "ton":      return {v:Math.min(s.maxWpm||0,100),max:100};
    case "blaze":    return {v:Math.min(s.maxWpm||0,120),max:120};
    case "sonic":    return {v:Math.min(s.maxWpm||0,150),max:150};
    case "elite":    return {v:Math.min(s.maxWpm||0,180),max:180};
    case "apex":     return {v:Math.min(s.maxWpm||0,200),max:200};
    case "flaw":     return {v:Math.min(s.flawless||0,1),max:1};
    case "sniper":   return {v:Math.min(s.flawless||0,10),max:10};
    case "century":  return {v:Math.min(s.runs||0,100),max:100};
    case "devoted":  return {v:Math.min(s.runs||0,500),max:500};
    case "centurion":return {v:Math.min(s.runs||0,1000),max:1000};
    case "marathon": return {v:Math.min(s.chars||0,10000),max:10000};
    case "machine":  return {v:Math.min(s.chars||0,100000),max:100000};
    case "victor":   return {v:Math.min(s.racesWon||0,1),max:1};
    case "champ":    return {v:Math.min(s.racesWon||0,10),max:10};
    case "streak":   return {v:Math.min(sd,7),max:7};
    case "ironclad": return {v:Math.min(sd,30),max:30};
    case "overlord": return {v:Math.min(s.lb1Days||0,7),max:7};
    case "story":    return {v:Math.min(Object.keys(s.quoteLens||{}).length,3),max:3};
    default: return null;
  }
}
const TIER_META={dev:{label:"Developer",color:"#00ffc8"},ultra:{label:"Ultra Legendary",color:"#e879f9"},common:{label:"Common",color:"var(--sub2)"},rare:{label:"Rare",color:"var(--accent)"},epic:{label:"Epic",color:"#b06cf5"},legendary:{label:"Legendary",color:"#f5c842"},secret:{label:"Secret",color:"#ff6b9d"},premium:{label:"Premium",color:"#ffd700"}};
function drawBadges(){const el=$("tabBadges");const hasDevBadge=ACHS.filter(a=>a.tier==="dev").some(a=>unlocked.includes(a.id));const got=unlocked.filter(id=>!ACHS.find(a=>a.id===id&&a.hidden)).length,total=ACHS.filter(a=>(a.tier!=="dev"||hasDevBadge)&&(a.tier!=="premium"||isPremium)&&!a.hidden).length;
  const gateNotice=googleSignedIn?"":` <div style="margin-bottom:18px;padding:10px 14px;border-radius:8px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);font-size:12px;color:var(--sub2)">sign in with Google to earn badges and appear on the leaderboard</div>`;
  let html=`${gateNotice}<p style="margin-bottom:18px">${got} / ${total} unlocked &nbsp;·&nbsp; ${streakDays(stats)}-day streak &nbsp;·&nbsp; ${stats.runs||0} tests</p>`;
  for(const tierKey of["ultra","common","rare","epic","legendary","secret","dev","premium"]){
    const tm=TIER_META[tierKey];const group=ACHS.filter(a=>a.tier===tierKey);if(tierKey==="dev"&&!group.some(a=>unlocked.includes(a.id)))continue;if(tierKey==="premium"&&!isPremium){html+='<div class="tier-header" style="--tc:'+tm.color+'"><span class="tier-dot"></span>'+tm.label+'</div><div class="badge-grid">';for(const a of group){html+='<div class="ach tier-premium" style="opacity:.5"><div class="ach-ic" style="filter:blur(1.5px)">'+a.ic+'</div><div><div class="ach-t">'+escHtml(a.name)+'</div><div class="ach-d" style="color:#ffd700;font-size:10px">⭐ get premium to unlock</div></div></div>';}html+="</div>";continue;}
    const visGroup=group.filter(a=>!a.hidden);const gu=visGroup.filter(a=>unlocked.includes(a.id)).length;
    html+=`<div class="tier-header" style="--tc:${tm.color}"><span class="tier-dot"></span>${tm.label}<span class="tier-count">${gu}/${visGroup.length}</span></div><div class="badge-grid">`;
    for(const a of visGroup){
      const on=unlocked.includes(a.id);const isHidden=a.secret&&!on;
      if(isHidden){html+=`<div class="ach secret-locked"><div class="ach-ic secret-ic">🔒</div><div><div class="ach-t">???</div><div class="ach-d">hidden achievement</div></div></div>`;continue;}
      const prog=!on?achProgress(a):null;
      const progHTML=prog?`<div class="badge-prog tier-prog-${tierKey}"><div style="width:${Math.round(prog.v/prog.max*100)}%"></div></div><div class="badge-prog-label">${prog.v}/${prog.max}</div>`:"";
      html+=`<div class="ach tier-${tierKey} ${on?"on":""}"><div class="ach-ic">${a.ic}</div><div><div class="ach-t">${a.name}</div><div class="ach-d">${a.d}</div>${on?'<div style="font-size:10px;color:var(--accent);margin-top:2px;font-weight:600">✓ unlocked</div>':progHTML}</div></div>`;
    }
    html+="</div>";}
  el.innerHTML=html;}
/* ===== internal tooling ===== */
function openDevPanel(){
  document.querySelectorAll("._dm").forEach(n=>n.remove());
  modalOpen=true;
  const bg=document.createElement("div");bg.className="_dm modal-bg show";
  const closeDP=()=>{bg.remove();modalOpen=false;};
  bg.onclick=e=>{if(e.target===bg)closeDP();};
  bg.innerHTML=`<div class="modal"><div class="modal-head"><h3>developer</h3><button class="x-btn" id="_dmx">✕</button></div><div id="_dmb"></div><div id="_dmt"></div><div id="_dmm"></div><div id="_dmterm"></div></div>`;
  document.body.appendChild(bg);
  document.getElementById("_dmx").onclick=closeDP;
  const body=document.getElementById("_dmb"),mon=document.getElementById("_dmm");
  if(devMode){
    body.innerHTML=`<p style="color:var(--accent);margin-bottom:14px">✓ dev mode is active</p><div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px"><button class="btn sm" id="_dmout">log out</button><button class="btn sm" id="_dmping" style="opacity:.7">test auth</button></div><div id="_dmSecVer" style="background:rgba(255,255,255,.03);border:1px solid var(--panel-line);border-radius:6px;padding:8px 10px;font-size:10.5px;color:var(--sub2);margin-bottom:10px">loading security versions…</div>`;
    document.getElementById("_dmout").onclick=()=>{devMode=false;_devCreds=null;try{sessionStorage.removeItem('_dc');}catch(e){}store.set("dev","0");toast("dev mode off");closeDP();};document.getElementById("_dmping").onclick=async()=>{try{const r=await fetch("/api/dev-ping",{method:"POST",headers:_dh(1),body:JSON.stringify({})});const d=await r.json();toast("auth:"+d.ok+" env:"+d.envSet+" hdr:"+d.hasHeader+" body:"+d.hasBody);}catch(e){toast("ping error");};};
    (async()=>{const el=document.getElementById('_dmSecVer');if(!el)return;try{const r=await fetch('/api/sec-versions',{headers:_dh()});if(!r.ok){el.innerHTML='<span style="color:var(--error)">security versions: failed to load ('+r.status+')</span>';return;}const d=await r.json();if(!d.ok||!d.versions){el.innerHTML='<span style="color:var(--error)">security versions: '+(d.error||'unavailable')+'</span>';return;}el.innerHTML='<div style="font-weight:600;color:var(--sub2);font-size:10px;letter-spacing:.06em;text-transform:uppercase;margin-bottom:5px">security versions</div>'+Object.entries(d.versions).map(([k,m])=>`<div style="display:flex;justify-content:space-between;gap:8px;padding:2px 0" title="${escHtml(m.desc||'')} — ${escHtml((m.paths||[]).join(', '))}"><span style="color:var(--text)">${escHtml(k)}</span><span style="font-family:var(--mono);color:var(--accent)">v${escHtml(m.v)}</span></div>`).join('');}catch(e){el.innerHTML='<span style="color:var(--error)">security versions: network error</span>';}})();
    const tools=document.getElementById("_dmt");
    const _isAdmin=_devCreds.isOwner!==false||(_devCreds.level||0)>=3;
    tools.innerHTML=`<h4 style="margin:4px 0 8px;font-family:var(--disp);font-weight:600;font-size:12px;color:var(--sub2);text-transform:uppercase;letter-spacing:.07em">badge management</h4><div class="name-row" style="gap:8px;flex-wrap:wrap"><input type="text" id="_dmBid" placeholder="user id" style="flex:2;min-width:0" autocomplete="off"><select id="_dmBtype" class="btn sm" style="flex:1;min-width:90px"><option value="vfyd">⚡ verified</option>${_isAdmin?'<option value="dev">DEV badge</option>':''}</select><button class="btn sm" id="_dmBgrant" style="color:var(--accent)">grant</button><button class="btn sm" id="_dmBrevoke" style="color:var(--error)">revoke</button></div><div id="_dmVList" style="margin-top:10px;font-size:11px;color:var(--sub2)">loading…</div>${_isAdmin?`<h4 style="margin:14px 0 8px;font-family:var(--disp);font-weight:600;font-size:12px;color:var(--sub2);text-transform:uppercase;letter-spacing:.07em">edit leaderboard score</h4><div class="name-row" style="gap:8px;flex-wrap:wrap"><input type="text" id="_dmEid" placeholder="user id" style="flex:2;min-width:90px" autocomplete="off"><input type="number" id="_dmEwpm" placeholder="wpm" style="flex:1;min-width:55px" min="1" max="9999"><input type="number" id="_dmEacc" placeholder="acc %" style="flex:1;min-width:55px" min="0" max="100"><button class="btn sm" id="_dmEbtn">update</button></div>`:'<div style="height:4px"></div>'}<h4 style="margin:14px 0 8px;font-family:var(--disp);font-weight:600;font-size:12px;color:var(--sub2);text-transform:uppercase;letter-spacing:.07em">grant user unlock</h4><div class="name-row" style="gap:8px;margin-bottom:8px"><input type="text" id="_dmGid" placeholder="user id" style="flex:1;min-width:0" autocomplete="off"></div><div style="display:flex;gap:16px;flex-wrap:wrap;margin:4px 0 10px;font-size:12px"><label style="display:flex;align-items:center;gap:5px;cursor:pointer;color:var(--text)"><input type="checkbox" id="_dmGbadges"> all badges &amp; achievements</label><label style="display:flex;align-items:center;gap:5px;cursor:pointer;color:var(--text)"><input type="checkbox" id="_dmGexcl"> all exclusive (sounds &amp; themes)</label></div><div class="name-row" style="gap:8px"><input type="number" id="_dmGmins" placeholder="+ mins typing time" style="flex:1;min-width:70px" min="0" max="99999"><button class="btn sm" id="_dmGbtn">grant</button></div><h4 style="margin:14px 0 8px;font-family:var(--disp);font-weight:600;font-size:12px;color:var(--sub2);text-transform:uppercase;letter-spacing:.07em">clear cheat flag</h4><div class="name-row" style="gap:8px"><input type="text" id="_dmCid" placeholder="user id" style="flex:1;min-width:0" autocomplete="off"><button class="btn sm" id="_dmCbtn">clear flag</button></div>`;
    async function _doBadge(grant){const tid=(document.getElementById("_dmBid").value||"").trim();if(!tid)return toast("enter user id");const type=document.getElementById("_dmBtype").value;const isdev=type==="dev";const [gb,rb]=[document.getElementById("_dmBgrant"),document.getElementById("_dmBrevoke")];gb.disabled=rb.disabled=true;try{const cur=await getShared("verified")||{};if(grant){cur[tid]=isdev?2:1;}else{if(isdev&&cur[tid]===2){cur[tid]=1;}else{delete cur[tid];}}const r=await fetch("/api/room",{method:"POST",headers:_dh(1),body:JSON.stringify({k:"verified",v:JSON.stringify(cur)})});let d;try{d=await r.json();}catch(e){toast("server error");gb.disabled=rb.disabled=false;return;}if(d.ok){verifiedMap=cur;const lbl=grant?(isdev?"DEV badge granted":"⚡ verified"):(isdev&&cur[tid]===1?"DEV removed (still verified)":"badge revoked");toast(lbl);_loadVerifiedList(cur);}else toast("failed ("+r.status+"): "+(d.error||"check creds"));}catch(e){toast("error: "+e.message);}gb.disabled=rb.disabled=false;}
    document.getElementById("_dmBgrant").onclick=()=>_doBadge(true);document.getElementById("_dmBrevoke").onclick=()=>_doBadge(false);
    async function _loadVerifiedList(knownMap){const el=document.getElementById('_dmVList');if(!el)return;try{const vmap=knownMap||await getShared('verified')||{};const uids=Object.keys(vmap);if(!uids.length){el.innerHTML='<div style="color:var(--sub)">no badge holders yet</div>';return;}const names=await Promise.all(uids.slice(0,80).map(async uid=>{try{const r=await fetch('/api/room?k='+encodeURIComponent('uname:'+uid));if(!r.ok)return null;const t=await r.text();return(t&&t!=='null')?t:null;}catch(e){return null;}}));el.innerHTML='<div style="font-weight:600;color:var(--sub2);font-size:10.5px;letter-spacing:.06em;text-transform:uppercase;margin-bottom:5px">badge holders ('+uids.length+')</div>'+uids.slice(0,80).map((uid,i)=>{const name=names[i];const lvl=vmap[uid];const badge=lvl===2?'<span style="font-size:9px;background:rgba(108,216,240,.13);color:var(--accent);border-radius:3px;padding:1px 4px;margin-right:4px">DEV</span>':'<span style="color:var(--accent);margin-right:3px">⚡</span>';return`<div style="display:flex;align-items:center;padding:3px 0;border-bottom:1px solid var(--panel-line);gap:4px">${badge}<span style="font-family:var(--mono);color:var(--sub2);word-break:break-all">${escHtml(uid)}${name?' · <span style="color:var(--text)">'+escHtml(name)+'</span>':''}</span></div>`;}).join('');}catch(e){if(el)el.innerHTML='<div style="color:var(--error)">failed to load</div>';}}
    _loadVerifiedList();
    if(_isAdmin){document.getElementById("_dmEbtn").onclick=async()=>{const tid=(document.getElementById("_dmEid").value||"").trim(),wpm=document.getElementById("_dmEwpm").value,acc=document.getElementById("_dmEacc").value;if(!tid||!wpm)return toast("enter user id and wpm");const btn=document.getElementById("_dmEbtn");btn.disabled=true;btn.textContent="…";try{const r=await fetch("/api/room?lbEdit=1",{method:"POST",headers:_dh(1),body:JSON.stringify({targetId:tid,wpm:parseInt(wpm,10),acc:acc?parseInt(acc,10):100,boardKey:"leaderboard",__du:_devCreds.u,__dp:_devCreds.p})});const d=await r.json();if(d.ok)toast("score updated");else toast(d.error||"failed");}catch(e){toast("error");}btn.disabled=false;btn.textContent="update";};}
    document.getElementById("_dmCbtn").onclick=async()=>{const tid=(document.getElementById("_dmCid").value||"").trim();if(!tid)return toast("enter user id");const btn=document.getElementById("_dmCbtn");btn.disabled=true;btn.textContent="…";try{const r=await fetch("/api/flag?uid="+encodeURIComponent(tid),{method:"DELETE",headers:_dh(1),body:JSON.stringify({__du:_devCreds.u,__dp:_devCreds.p})});const d=await r.json();if(d.ok)toast("flag cleared for "+tid);else toast("failed");}catch(e){toast("error");}btn.disabled=false;btn.textContent="clear flag";};
    document.getElementById("_dmGbtn").onclick=async()=>{const tid=(document.getElementById("_dmGid").value||"").trim();if(!tid)return toast("enter user id");const allBadges=document.getElementById("_dmGbadges").checked;const allExcl=document.getElementById("_dmGexcl").checked;const mins=parseInt(document.getElementById("_dmGmins").value||"0",10)||0;if(!allBadges&&!allExcl&&!mins)return toast("select something to grant");const btn=document.getElementById("_dmGbtn");btn.disabled=true;btn.textContent="…";try{const badges=[];if(allBadges)ACHS.forEach(a=>{if(a.id!=="vfyd"&&a.id!=="devbadge")badges.push(a.id);});else if(allExcl)["first10","first50","first100","first1000","overlord"].forEach(id=>badges.push(id));if(allExcl){const cur=(await getShared("verified"))||{};if(!cur[tid]){cur[tid]=1;await fetch("/api/room",{method:"POST",headers:_dh(1),body:JSON.stringify({k:"verified",v:JSON.stringify(cur),__du:_devCreds.u,__dp:_devCreds.p})});verifiedMap=cur;}}const grant={};if(badges.length)grant.badges=badges;if(mins>0)grant.totalSecs=mins*60;if(!Object.keys(grant).length){toast("nothing to grant");btn.disabled=false;btn.textContent="grant";return;}const ex=(await getShared("devgrant:"+tid))||{};const merged={badges:[...new Set([...(ex.badges||[]),...(grant.badges||[])])],totalSecs:(ex.totalSecs||0)+(grant.totalSecs||0)};const r=await fetch("/api/room",{method:"POST",headers:_dh(1),body:JSON.stringify({k:"devgrant:"+tid,v:JSON.stringify(merged),__du:_devCreds.u,__dp:_devCreds.p})});const d=await r.json();if(d.ok)toast("grant queued — applies on their next load");else toast(d.error||"failed");}catch(e){toast("error");}btn.disabled=false;btn.textContent="grant";};
    // Owner-only sections — premium, supporter, donor mgmt. The backend
    // enforces these too, but hiding the controls keeps the UI honest for
    // sub-devs who don't have access anyway.
    const _isOwner = _devCreds.isOwner !== false;
    const _myLevel = _isOwner ? 99 : (_devCreds.level || 0);
    const premSec=document.getElementById("_dmt");
    if(_isOwner)premSec.insertAdjacentHTML('afterbegin',`<h4 style="margin:14px 0 8px;font-family:var(--disp);font-weight:600;font-size:12px;color:var(--sub2);text-transform:uppercase;letter-spacing:.07em">grant / revoke premium <span style="color:#ffd700;font-size:10px;letter-spacing:.04em">[owner only]</span></h4><div class="name-row" style="gap:8px;margin-bottom:4px"><input type="text" id="_dmPid" placeholder="user id" style="flex:1;min-width:0" autocomplete="off"><select id="_dmPtier" class="btn sm"><option value="1month">1 month</option><option value="1year">1 year</option><option value="lifetime" selected>lifetime</option></select><button class="btn sm" id="_dmPgrant" style="color:var(--accent)">grant</button><button class="btn sm" id="_dmProvoke" style="color:var(--error)">revoke</button></div><div id="_dmPremList" style="margin-top:14px;font-size:11px;color:var(--sub2)">loading premium users…</div>`);
    async function _loadPremList(){const premEl=document.getElementById('_dmPremList');if(!premEl)return;try{const r=await fetch('/api/premium?list=1',{headers:_dh()});const d=r.ok?await r.json():{};const members=(d.ok&&Array.isArray(d.members))?d.members:[];if(!r.ok){premEl.innerHTML='<div style="color:var(--error)">auth failed ('+r.status+') — check dev credentials</div>';return;}if(!members.length){premEl.innerHTML='<div style="color:var(--sub2)">no premium users</div>';return;}premEl.innerHTML='<h4 style="margin:0 0 8px;font-family:var(--disp);font-weight:600;font-size:12px;color:var(--sub2);text-transform:uppercase;letter-spacing:.07em">active premium ('+members.length+')</h4>'+members.map(m=>{const uid=m.uid||'';const name=m.name||'';const tier=m.tier||'lifetime';const label=(name?escHtml(uid)+' · '+escHtml(name):escHtml(uid))+' ['+escHtml(tier)+']';return`<div style="display:flex;align-items:center;justify-content:space-between;padding:5px 0;border-bottom:1px solid var(--panel-line);gap:8px"><span style="font-size:11px;font-family:var(--mono);word-break:break-all">${label}</span><button class="btn sm" style="color:var(--error);flex-shrink:0" data-premuid="${escHtml(uid)}">revoke</button></div>`;}).join('');premEl.querySelectorAll('[data-premuid]').forEach(btn=>btn.onclick=async()=>{if(!confirm('Revoke premium for '+btn.dataset.premuid+'?'))return;btn.disabled=true;try{const r=await fetch('/api/premium?uid='+encodeURIComponent(btn.dataset.premuid),{method:'DELETE',headers:_dh()});const d=r.ok?await r.json():{};if(d.ok){toast('premium revoked for '+btn.dataset.premuid);btn.closest('div[style]').remove();}else toast('revoke failed: '+(d.error||'check creds'));}catch(e){toast('error');}btn.disabled=false;});}catch(e){console.error('[premlist]',e);if(premEl)premEl.innerHTML='<div style="color:var(--error)">failed to load: '+escHtml(String(e))+'</div>';}}
    if(_isOwner){
      document.getElementById('_dmPgrant').onclick=async()=>{const tid=(document.getElementById('_dmPid').value||'').trim();if(!tid)return toast('enter user id');const tier=document.getElementById('_dmPtier').value;const btn=document.getElementById('_dmPgrant');btn.disabled=true;try{const r=await fetch('/api/premium',{method:'POST',headers:_dh(1),body:JSON.stringify({uid:tid,tier})});const d=r.ok?await r.json():{};if(d.ok){toast('premium granted for '+tid);_loadPremList();}else toast('failed: '+(d.error||'check creds'));}catch(e){toast('error');}btn.disabled=false;};
      document.getElementById('_dmProvoke').onclick=async()=>{const tid=(document.getElementById('_dmPid').value||'').trim();if(!tid)return toast('enter user id');if(!confirm('Revoke premium for '+tid+'?'))return;const btn=document.getElementById('_dmProvoke');btn.disabled=true;try{const r=await fetch('/api/premium?uid='+encodeURIComponent(tid),{method:'DELETE',headers:_dh()});const d=r.ok?await r.json():{};if(d.ok){toast('premium revoked for '+tid);_loadPremList();}else toast('failed: '+(d.error||'check creds'));}catch(e){toast('error');}btn.disabled=false;};
      _loadPremList();
    }
    async function _loadDonorList(){const el=document.getElementById('_dmDonors');if(!el)return;try{const r=await fetch('/api/premium?donors=1');const d=r.ok?await r.json():{};const donors=d.donors||[];el.innerHTML=donors.length?donors.map(n=>`<div style="display:flex;align-items:center;gap:6px;margin-bottom:4px"><span style="color:var(--accent)">${escHtml(n.name)}</span></div>`).join(''):'<span style="color:var(--sub)">no donors yet</span>';}catch(e){el.textContent='error loading';}}
    async function _loadSupportersManage(){const el=document.getElementById('_dmSupportersList');if(!el)return;try{const r=await fetch('/api/premium?supporters-manage=1',{headers:_dh()});const d=r.ok?await r.json():{};if(!r.ok){el.innerHTML='<div style="color:var(--error)">auth failed</div>';return;}const manual=(d.manual||[]);const hidden=(d.hidden||[]);let html='';if(manual.length){html+='<div style="font-weight:600;color:var(--sub2);font-size:10.5px;letter-spacing:.06em;text-transform:uppercase;margin-bottom:4px">manually added ('+manual.length+')</div>';html+=manual.map(m=>`<div style="display:flex;align-items:center;justify-content:space-between;padding:4px 0;border-bottom:1px solid var(--panel-line);gap:8px"><span style="font-family:var(--mono);font-size:11px;color:var(--sub2);word-break:break-all">${escHtml(m.uid)}${m.name?' · <span style="color:var(--text)">'+escHtml(m.name)+'</span>':''}</span><button class="btn sm" style="font-size:10px;color:var(--error);flex-shrink:0" data-sup-rm="${escHtml(m.uid)}">remove</button></div>`).join('');}else{html+='<div style="color:var(--sub);font-size:11px;margin-bottom:6px">no manual entries</div>';}if(hidden.length){html+='<div style="font-weight:600;color:var(--sub2);font-size:10.5px;letter-spacing:.06em;text-transform:uppercase;margin:8px 0 4px">hidden from public ('+hidden.length+')</div>';html+=hidden.map(uid=>`<div style="display:flex;align-items:center;justify-content:space-between;padding:4px 0;border-bottom:1px solid var(--panel-line);gap:8px"><span style="font-family:var(--mono);font-size:11px;color:var(--sub2);word-break:break-all">${escHtml(uid)}</span><button class="btn sm" style="font-size:10px;color:var(--accent);flex-shrink:0" data-sup-show="${escHtml(uid)}">unhide</button></div>`).join('');}el.innerHTML=html||'<div style="color:var(--sub);font-size:11px">no overrides — all premium users shown automatically</div>';el.querySelectorAll('[data-sup-rm]').forEach(b=>b.onclick=async()=>{b.disabled=true;await fetch('/api/premium',{method:'PUT',headers:_dh(1),body:JSON.stringify({uid:b.dataset.supRm,action:'support-remove'})});_loadSupportersManage();toast('removed from manual list');});el.querySelectorAll('[data-sup-show]').forEach(b=>b.onclick=async()=>{b.disabled=true;await fetch('/api/premium',{method:'PUT',headers:_dh(1),body:JSON.stringify({uid:b.dataset.supShow,action:'support-unhide'})});_loadSupportersManage();toast('unhidden');});}catch(e){const el=document.getElementById('_dmSupportersList');if(el)el.innerHTML='<div style="color:var(--error)">failed to load</div>';}}
    // Donor + supporter management — owner only
    if(_isOwner){
      premSec.insertAdjacentHTML('beforeend',`<h4 style="margin:18px 0 8px;font-family:var(--disp);font-weight:600;font-size:12px;color:var(--sub2);text-transform:uppercase;letter-spacing:.07em">donors ❤️ <span style="color:#ffd700;font-size:10px;letter-spacing:.04em">[owner only]</span></h4><div id="_dmDonors" style="font-size:11px;color:var(--sub2)">loading…</div><div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap"><input id="_dmDonorId" type="text" placeholder="user id" style="flex:1;font-size:11px;min-width:100px;max-width:180px"><button class="btn sm" id="_dmDGrant" style="font-size:11px">grant ❤️</button><button class="btn sm" id="_dmDRevoke" style="font-size:11px;color:var(--error)">revoke</button></div>`);
      _loadDonorList();
      document.getElementById('_dmDGrant').onclick=async()=>{const uid=(document.getElementById('_dmDonorId').value||'').trim();if(!uid)return;await fetch('/api/premium',{method:'PUT',headers:_dh(1),body:JSON.stringify({uid})});_loadDonorList();toast('donor granted');};
      document.getElementById('_dmDRevoke').onclick=async()=>{const uid=(document.getElementById('_dmDonorId').value||'').trim();if(!uid)return;await fetch('/api/premium',{method:'PUT',headers:_dh(1),body:JSON.stringify({uid,revoke:true})});_loadDonorList();toast('donor revoked');};
      premSec.insertAdjacentHTML('beforeend',`<h4 style="margin:18px 0 8px;font-family:var(--disp);font-weight:600;font-size:12px;color:var(--sub2);text-transform:uppercase;letter-spacing:.07em">supporters management <span style="color:#ffd700;font-size:10px;letter-spacing:.04em">[owner only]</span></h4><div style="font-size:11px;color:var(--sub2);margin-bottom:8px">premium users appear automatically · manually add others · hide specific users from public list</div><div id="_dmSupportersWrap"><div id="_dmSupportersList" style="font-size:11px;color:var(--sub2)">loading…</div></div><div style="display:flex;gap:6px;margin-top:10px;flex-wrap:wrap;align-items:center"><input id="_dmSupId" type="text" placeholder="user id" style="flex:2;font-size:11px;min-width:100px;max-width:180px"><input id="_dmSupName" type="text" placeholder="display name (optional)" style="flex:2;font-size:11px;min-width:100px;max-width:180px"><button class="btn sm" id="_dmSupAdd" style="font-size:11px">+ add supporter</button></div><div style="display:flex;gap:6px;margin-top:6px;flex-wrap:wrap;align-items:center"><input id="_dmSupHideId" type="text" placeholder="user id to hide from public" style="flex:2;font-size:11px;min-width:120px;max-width:200px"><button class="btn sm" id="_dmSupHide" style="font-size:11px;color:var(--error)">hide from list</button><button class="btn sm" id="_dmSupRefresh" style="font-size:11px">↻ refresh</button></div>`);
      document.getElementById('_dmSupAdd').onclick=async()=>{const uid=(document.getElementById('_dmSupId').value||'').trim(),name=(document.getElementById('_dmSupName').value||'').trim();if(!uid)return toast('enter user id');const btn=document.getElementById('_dmSupAdd');btn.disabled=true;await fetch('/api/premium',{method:'PUT',headers:_dh(1),body:JSON.stringify({uid,name:name||undefined,action:'support-add'})});_loadSupportersManage();toast('supporter added');btn.disabled=false;};
      document.getElementById('_dmSupHide').onclick=async()=>{const uid=(document.getElementById('_dmSupHideId').value||'').trim();if(!uid)return toast('enter user id');await fetch('/api/premium',{method:'PUT',headers:_dh(1),body:JSON.stringify({uid,action:'support-hide'})});_loadSupportersManage();toast('hidden from public list');};
      document.getElementById('_dmSupRefresh').onclick=()=>{_loadPremList();_loadDonorList();_loadSupportersManage();toast('refreshed');};
      _loadSupportersManage();
    }
    // Reports (bug / security / feature)
    premSec.insertAdjacentHTML('beforeend',`<h4 style="margin:18px 0 8px;font-family:var(--disp);font-weight:600;font-size:12px;color:var(--sub2);text-transform:uppercase;letter-spacing:.07em">reports 🐛</h4><div id="_dmBugs" style="font-size:11px;color:var(--sub2)">loading…</div>`);
    async function _loadBugReports(){const el=document.getElementById('_dmBugs');if(!el)return;try{const r=await fetch('/api/bugreport',{headers:_dh()});if(!r.ok){el.innerHTML='<div style="color:var(--error)">failed to load</div>';return;}const reports=await r.json();if(!reports.length){el.innerHTML='<div style="color:var(--sub2)">no reports yet</div>';return;}const sc={'open':'var(--accent)','resolved':'#4ade80','wontfix':'var(--sub2)','archive':'var(--sub)'};const tc={'bug':'#6cd8f0','security':'#f87171','feature':'#a3e635'};el.innerHTML=reports.slice(0,50).map(rpt=>{const typ=rpt.type||'bug';const typLabel=typ==='security'?'🔒 security':typ==='feature'?'💡 feature':'🐛 bug';return`<div style="padding:10px 0;border-bottom:1px solid var(--panel-line)"><div style="display:flex;align-items:center;gap:8px;margin-bottom:3px"><span style="font-size:10px;font-weight:600;color:${tc[typ]||'var(--sub2)'};background:${tc[typ]||'var(--sub2)'}22;padding:1px 6px;border-radius:4px">${typLabel}</span><span style="font-size:10.5px;font-weight:600;color:${sc[rpt.status||'open']||'var(--sub2)'};">${escHtml(rpt.status||'open')}</span><span style="font-size:12.5px;color:var(--text);font-weight:600">${escHtml(rpt.title||'')}</span></div><div style="font-size:11.5px;color:var(--sub2);line-height:1.55;margin-bottom:5px;white-space:pre-wrap">${escHtml((rpt.desc||'').slice(0,400))}${(rpt.desc||'').length>400?'…':''}</div><div style="font-size:10px;color:var(--sub);margin-bottom:5px">${new Date(rpt.ts||0).toLocaleString()}${rpt.userId?' · uid: '+escHtml(rpt.userId):''}${rpt.browser?' · '+escHtml(rpt.browser.slice(0,60)):''}</div>${rpt.status==='open'?`<div style="display:flex;gap:6px"><button class="btn sm" data-bid="${escHtml(rpt.id)}" data-bact="resolve" style="color:#4ade80">resolve</button><button class="btn sm" data-bid="${escHtml(rpt.id)}" data-bact="wontfix" style="color:var(--sub2)">won't fix</button><button class="btn sm" data-bid="${escHtml(rpt.id)}" data-bact="archive" style="color:var(--error)">archive</button></div>`:''}</div>`;}).join('');el.querySelectorAll('[data-bact]').forEach(btn=>btn.onclick=async()=>{const id=btn.dataset.bid,act=btn.dataset.bact;btn.disabled=true;try{const r=await fetch('/api/bugreport?action='+encodeURIComponent(act)+'&id='+encodeURIComponent(id),{method:'POST',headers:_dh()});const d=await r.json();if(d.ok){toast('report '+act+'d');_loadBugReports();}else toast('failed');}catch(e){toast('error');}btn.disabled=false;});}catch(e){el.innerHTML='<div style="color:var(--error)">failed to load</div>';}}
    _loadBugReports();
    // Accounts — every uid that has a regts:* key, plus a google-only filter.
    // Tooltip-style metadata: name, email, created date, rank.
    premSec.insertAdjacentHTML('beforeend',`<h4 style="margin:18px 0 8px;font-family:var(--disp);font-weight:600;font-size:12px;color:var(--sub2);text-transform:uppercase;letter-spacing:.07em">accounts 👤</h4><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;align-items:center"><input type="text" id="_dmAcctSearch" placeholder="search name / email / uid…" style="flex:1;min-width:140px;font-size:11px;padding:5px 8px;background:var(--panel);border:1px solid var(--panel-line);border-radius:6px;color:var(--text);font-family:var(--mono)" autocomplete="off"><label style="display:flex;align-items:center;gap:4px;font-size:11px;color:var(--sub2);cursor:pointer"><input type="checkbox" id="_dmAcctGoogle"> google only</label><button class="btn sm" id="_dmAcctReload" style="font-size:11px">↻</button></div><div id="_dmAcctStats" style="font-size:10.5px;color:var(--sub);margin-bottom:6px"></div><div id="_dmAcctList" style="font-size:11px;color:var(--sub2);max-height:300px;overflow-y:auto;border:1px solid var(--panel-line);border-radius:6px;padding:4px 8px">loading…</div>`);
    let _acctData=[];
    function _renderAcctList(){
      const el=document.getElementById('_dmAcctList');if(!el)return;
      const q=(document.getElementById('_dmAcctSearch').value||'').trim().toLowerCase();
      const gOnly=document.getElementById('_dmAcctGoogle').checked;
      let rows=_acctData;
      if(gOnly)rows=rows.filter(a=>a.googleLinked);
      if(q)rows=rows.filter(a=>(a.uid&&a.uid.toLowerCase().includes(q))||(a.email&&a.email.toLowerCase().includes(q))||(a.name&&a.name.toLowerCase().includes(q)));
      if(!rows.length){el.innerHTML='<div style="color:var(--sub2);padding:8px 0">no accounts match</div>';return;}
      el.innerHTML=rows.slice(0,300).map(a=>{
        const dt=a.regts?new Date(a.regts).toLocaleString():'unknown';
        const ago=a.regts?(function(){const ms=Date.now()-a.regts,d=Math.floor(ms/86400000),h=Math.floor(ms/3600000);return d>=1?(d===1?'1 day ago':d+' days ago'):h>=1?(h===1?'1 hr ago':h+' hrs ago'):'today';})():'';
        const gBadge=a.googleLinked?'<span style="color:#6cd8f0;font-size:9.5px;background:rgba(108,216,240,.13);padding:1px 5px;border-radius:3px;margin-left:4px">G</span>':'';
        const rankTag=a.rank?'<span style="color:var(--sub);font-size:10px">#'+a.rank+'</span>':'';
        return '<div style="padding:5px 0;border-bottom:1px solid var(--panel-line)"><div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap"><span style="color:var(--text);font-weight:600">'+escHtml(a.name||'(no name)')+'</span>'+gBadge+rankTag+'</div><div style="font-size:10px;color:var(--sub2);font-family:var(--mono);word-break:break-all">'+escHtml(a.uid)+(a.email?' · '+escHtml(a.email):'')+'</div><div style="font-size:10px;color:var(--sub)">created '+escHtml(dt)+(ago?' ('+ago+')':'')+'</div></div>';
      }).join('')+(rows.length>300?'<div style="padding:8px 0;color:var(--sub);text-align:center">showing first 300 of '+rows.length+' — refine search</div>':'');
    }
    async function _loadAccounts(){
      const el=document.getElementById('_dmAcctList'),st=document.getElementById('_dmAcctStats');
      if(!el)return;el.innerHTML='<div style="padding:8px 0">loading…</div>';
      try{
        const r=await fetch('/api/user-info?accounts=1&limit=2000',{headers:_dh()});
        if(!r.ok){el.innerHTML='<div style="color:var(--error);padding:8px 0">failed to load ('+r.status+')</div>';return;}
        const d=await r.json();
        if(!d.ok){el.innerHTML='<div style="color:var(--error);padding:8px 0">'+escHtml(d.error||'failed')+'</div>';return;}
        _acctData=d.accounts||[];
        const gCount=_acctData.filter(a=>a.googleLinked).length;
        if(st)st.textContent=_acctData.length+' total · '+gCount+' google-linked'+(d.total>_acctData.length?' · '+d.total+' on record':'');
        _renderAcctList();
      }catch(e){el.innerHTML='<div style="color:var(--error);padding:8px 0">network error</div>';}
    }
    document.getElementById('_dmAcctSearch').oninput=_renderAcctList;
    document.getElementById('_dmAcctGoogle').onchange=_renderAcctList;
    document.getElementById('_dmAcctReload').onclick=_loadAccounts;
    _loadAccounts();
    // Support manager — appeals (lvl 3+)
    if(_myLevel>=3){
    premSec.insertAdjacentHTML('beforeend',`<h4 style="margin:18px 0 8px;font-family:var(--disp);font-weight:600;font-size:12px;color:var(--sub2);text-transform:uppercase;letter-spacing:.07em">appeals 📋 <span style="color:var(--error);font-size:10px;letter-spacing:.04em">[lvl 3+]</span></h4><div id="_dmAppeals" style="font-size:11px;color:var(--sub2)">loading…</div>`);
    async function _loadAppeals(){const el=document.getElementById('_dmAppeals');if(!el)return;try{const r=await fetch('/api/appeal',{headers:_dh()});if(!r.ok){el.innerHTML='<div style="color:var(--error)">failed to load ('+r.status+')</div>';return;}const list=await r.json();if(!Array.isArray(list)||!list.length){el.innerHTML='<div style="color:var(--sub2)">no appeals yet</div>';return;}const sc={'pending':'var(--accent)','approved':'#4ade80','denied':'var(--error)'};el.innerHTML=list.slice(0,30).map(a=>{const uid=a.uid||'';const ts=new Date(a.ts||0).toLocaleString();const status=a.status||'pending';const strikes=a.strikes||0;return`<div style="padding:10px 0;border-bottom:1px solid var(--panel-line)"><div style="display:flex;align-items:center;gap:8px;margin-bottom:3px"><span style="font-size:10.5px;font-weight:600;color:${sc[status]||'var(--sub2)'};">${escHtml(status)}</span><span style="font-size:11px;font-family:var(--mono);color:var(--sub2)">${escHtml(uid)}</span>${strikes?`<span style="font-size:10px;color:var(--error)">${strikes} strike${strikes!==1?'s':''}</span>`:''}</div><div style="font-size:11.5px;color:var(--text);line-height:1.55;margin-bottom:5px;white-space:pre-wrap">${escHtml((a.reason||'').slice(0,300))}${(a.reason||'').length>300?'…':''}</div><div style="font-size:10px;color:var(--sub);margin-bottom:${status==='pending'?'5':'0'}px">${ts}</div><div style="display:flex;gap:6px">${status==='pending'?`<button class="btn sm" data-auid="${escHtml(uid)}" data-aact="approve" style="color:#4ade80">approve</button><button class="btn sm" data-auid="${escHtml(uid)}" data-aact="deny" style="color:var(--error)">deny</button>`:''}<button class="btn sm" data-auid="${escHtml(uid)}" data-aact="clear" style="color:var(--sub)">delete</button></div></div>`;}).join('');el.querySelectorAll('[data-aact]').forEach(btn=>btn.onclick=async()=>{const uid=btn.dataset.auid,act=btn.dataset.aact;if(act==='approve'){if(!confirm('Approve appeal for '+uid+'?'))return;btn.disabled=true;try{const r=await fetch('/api/appeal?action=approve&uid='+encodeURIComponent(uid),{method:'POST',headers:_dh()});const d=await r.json();if(d.ok){toast('appeal approved');_loadAppeals();}else toast('failed: '+(d.error||'check creds'));}catch(e){toast('error');}btn.disabled=false;return;}if(act==='clear'){if(!confirm('Delete appeal for '+uid+'? Strike will be saved.'))return;btn.disabled=true;try{const r=await fetch('/api/appeal?action=clear&uid='+encodeURIComponent(uid),{method:'POST',headers:_dh()});const d=await r.json();if(d.ok){toast('appeal deleted');_loadAppeals();}else toast('failed: '+(d.error||'check creds'));}catch(e){toast('error');}btn.disabled=false;return;}const row=btn.closest('div[style*="border-bottom"]');if(!row)return;const existing=row.querySelector('._deny-form');if(existing){existing.remove();return;}const form=document.createElement('div');form.className='_deny-form';form.style.cssText='margin-top:6px;display:flex;gap:6px;flex-wrap:wrap';form.innerHTML=`<input type="text" placeholder="reason for denial (optional)" style="flex:1;font-size:11px;min-width:140px"><button class="btn sm" style="color:var(--error);font-size:11px">confirm deny</button><button class="btn sm" style="font-size:11px">cancel</button>`;row.appendChild(form);const[inp,confirmBtn,cancelBtn]=form.querySelectorAll('input,button');cancelBtn.onclick=()=>form.remove();confirmBtn.onclick=async()=>{confirmBtn.disabled=true;confirmBtn.textContent='…';try{const r=await fetch('/api/appeal?action=deny&uid='+encodeURIComponent(uid),{method:'POST',headers:_dh(1),body:JSON.stringify({reason:inp.value.trim()||null})});const d=await r.json();if(d.ok){toast('appeal denied');_loadAppeals();}else toast('failed: '+(d.error||'check creds'));}catch(e){toast('error');}confirmBtn.disabled=false;};});}catch(e){el.innerHTML='<div style="color:var(--error)">failed to load</div>';}}
    _loadAppeals();
    } // end if(_myLevel>=3) — appeals section
    mon.innerHTML='<div style="font-size:11px;color:var(--sub2);margin-top:14px">loading monitor…</div>';
    Promise.all([store.list("race:",true),getShared("leaderboard"),getShared("daily:"+dayKey())]).then(([rk,lb,daily])=>{const rooms=rk.filter(k=>k.split(":").length===2).length,players=rk.filter(k=>k.includes(":p:")).length;const nameMap={};(lb||[]).forEach(e=>{if(e&&e.id&&e.name)nameMap[e.id]=e.name;});mon.innerHTML=`<h4 style="margin:16px 0 10px;font-family:var(--disp);font-weight:600;font-size:12px;color:var(--sub2);text-transform:uppercase;letter-spacing:.07em">site monitor</h4><div class="hist-stats dev-stat-grid"><div class="hs"><div class="l">race rooms</div><div class="v">${rooms}</div></div><div class="hs"><div class="l">racing now</div><div class="v">${players}</div></div><div class="hs"><div class="l">leaderboard</div><div class="v">${(lb||[]).length}</div></div><div class="hs"><div class="l">daily today</div><div class="v">${(daily||[]).length}</div></div></div>`;}).catch(()=>{mon.innerHTML='<div style="font-size:11px;color:var(--error);margin-top:10px">monitor unavailable</div>';});
    // === terminal ===
    const _dte=document.getElementById("_dmterm");
    let _th=[],_thi=-1;
    _dte.innerHTML=`<h4 style="margin:18px 0 8px;font-family:var(--disp);font-weight:600;font-size:12px;color:var(--sub2);text-transform:uppercase;letter-spacing:.07em">terminal</h4><div id="_tlog" style="background:#07080d;border:1px solid rgba(255,255,255,.07);border-radius:6px;height:160px;overflow-y:auto;padding:8px 10px;font-family:var(--mono);font-size:11px;line-height:1.65;margin-bottom:6px"></div><div style="display:flex;align-items:center;gap:6px"><span style="color:var(--accent);font-family:var(--mono);font-size:13px;flex-shrink:0;line-height:1">›</span><input id="_tinp" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="type a command…" style="flex:1;background:transparent;border:none;border-bottom:1px solid rgba(255,255,255,.1);font-family:var(--mono);font-size:11px;color:var(--text);padding:3px 0;outline:none"><button class="btn sm" id="_trun" style="font-size:10px;flex-shrink:0">run</button></div><div style="font-size:10px;color:var(--sub);margin-top:5px">↑↓ history · <span style="color:var(--sub2);font-family:var(--mono)">help</span> for commands</div>`;
    function _tlog(msg,col){const log=document.getElementById("_tlog");if(!log)return;const d=document.createElement("div");d.style.color=col||"rgba(180,180,190,.7)";d.style.whiteSpace="pre-wrap";d.style.wordBreak="break-all";d.textContent=msg;log.appendChild(d);log.scrollTop=log.scrollHeight;}
    async function _tcmd(raw){const cmd=(raw||"").trim();if(!cmd)return;if(_th[_th.length-1]!==cmd)_th.push(cmd);_thi=-1;_tlog("› "+cmd,"rgba(255,255,255,.25)");const parts=cmd.split(/\s+/),c=parts[0].toLowerCase();
      if(c==="help"){_tlog("available commands:","var(--accent)");["ping — test auth","whoami — show your uid","dm <uid> <message> — message a user, skips their accept gate","user-info <uid> — account details, IP, email, age","lookup-uid <email> — find uid by email","grant-badge <uid> [dev|verified]  [owner / lvl 3]","revoke-badge <uid> [dev|verified]              [owner]","grant-premium <uid> [1month|1year|lifetime]  [owner]","revoke-premium <uid>                       [owner]","reset-names <uid> — restore name changes (2 free / 5 premium)","mod-logs [N] — recent auto-moderation events  [lvl 3]","mod-strikes <uid> — chat + DM strike history [lvl 3]","clear-strikes <uid> [chat|dm|all]          [lvl 3]","edit-score <uid> <wpm> [acc%]             [lvl 3]","set-rank <uid> <rank>                       [owner]","clear-flag <uid>                            [lvl 3]","timeout <uid> <secs>","chatban <uid>","terminate <uid> [reason...]                [lvl 3]","unban-uid <uid> — clears all bans (use this) [lvl 3]","lift-ban <uid> — termination only, 7-day   [lvl 3]","list-terminated","list-timeouts — active chat timeouts","list-chatbans — perma chat bans","list-ipbans","ban-ip <ip> [reason...]                    [lvl 3]","unban-ip <ip>                              [lvl 3]","list-evasion — ban evasion attempts","list-premium","list-badges","list-devs","add-dev <uid> [level 1-3] [name]          [owner]","remove-dev <uid>                           [owner]","rename-dev <uid> <new name>                [owner]","reset-dev-pwd <uid> — forget their password  [owner]","clear"].forEach(s=>_tlog("  "+s));}
      else if(c==="clear"){const log=document.getElementById("_tlog");if(log)log.innerHTML="";}
      else if(c==="whoami"){_tlog("uid: "+userId,"var(--accent)");if(_devCreds.isOwner!==false){_tlog("auth: owner (level 99)");}else{_tlog("auth: sub-dev · level "+_devCreds.level+" ("+(_devCreds.name||"")+")");}
        // Owner-status check: ONLY the real owner sees the registered uid;
        // sub-devs only see whether THEY personally are the mod-bypass owner.
        try{const r=await fetch('/api/moderate?owner=1',{headers:_dh()});const d=await r.json();if(d.ok){if(_devCreds.isOwner!==false){if(d.owner){const mine=d.owner.uid===userId;_tlog("mod-bypass: "+(mine?"YES":"NO")+" · owner registered as "+d.owner.uid+" ("+d.owner.source+")",mine?"var(--accent)":"#e8c278");if(!mine)_tlog("  → run `claim-owner` to register THIS uid as owner","var(--sub2)");}else{_tlog("mod-bypass: NO · no owner uid configured","#e8c278");_tlog("  → run `claim-owner` to register this uid as owner","var(--sub2)");}}else{_tlog("mod-bypass: NO · sub-devs are subject to moderation","var(--sub2)");}}}catch(e){}}
      else if(c==="claim-owner"){if(_devCreds.isOwner===false){_tlog("claim-owner — requires real owner (DEV_USER/DEV_PASS auth)","var(--error)");return;}try{const r=await fetch('/api/moderate?owner=1',{method:'POST',headers:_dh(1),body:JSON.stringify({uid:userId})});const d=await r.json();if(d.ok)_tlog("✓ owner registered as "+userId+" — chat & DM moderation bypass active","var(--accent)");else _tlog("failed: "+(d.error||r.status),"var(--error)");}catch(e){_tlog("error: "+e.message,"var(--error)");}}
      else if(c==="unclaim-owner"){if(_devCreds.isOwner===false){_tlog("unclaim-owner — requires real owner","var(--error)");return;}try{const r=await fetch('/api/moderate?owner=1',{method:'POST',headers:_dh(1),body:JSON.stringify({clear:true})});const d=await r.json();if(d.ok)_tlog("✓ owner uid cleared from KV (env OWNER_UID still applies if set)","var(--accent)");else _tlog("failed: "+(d.error||r.status),"var(--error)");}catch(e){_tlog("error: "+e.message,"var(--error)");}}
      else if(c==="dm"){const uid=parts[1],msg=parts.slice(2).join(" ");if(!uid||!msg){_tlog("usage: dm <uid> <message>","var(--error)");_tlog("  sends a DM as you, skipping the recipient's accept gate (dev bypass)","var(--sub2)");return;}try{const r=await fetch("/api/dm",{method:"POST",headers:{..._dh(1),"X-User-Token":getUtok()},body:JSON.stringify({fromId:userId,fromName:userName,toId:uid,msg})});const d=r.ok?await r.json():{};if(r.ok&&d.ok){if(d.type==="requested")_tlog("sent as a request (bypass didn't apply — check dev auth)","#e8c278");else _tlog("dm delivered to "+uid,"var(--accent)");}else _tlog("failed: "+(d.error||r.status),"var(--error)");}catch(e){_tlog("error: "+e.message,"var(--error)");}}
      else if(c==="lookup-uid"){const em=parts[1];if(!em||!em.includes("@")){_tlog("usage: lookup-uid <email>","var(--error)");return;}try{const r=await fetch("/api/user-info?email="+encodeURIComponent(em.toLowerCase()),{headers:_dh()});if(!r.ok){let _txt='';try{_txt=await r.text();}catch(e){}_tlog("HTTP "+r.status+(_txt?" — "+_txt.slice(0,200):""),"var(--error)");if(r.status===403)_tlog("  → dev auth failed. Try logging out & back in.","var(--sub2)");if(r.status===404)_tlog("  → no email->uid mapping. Either the email isn't linked or the store returned null. Has the user signed in with Google before?","var(--sub2)");return;}let d;try{d=await r.json();}catch(e){_tlog("response was not JSON","var(--error)");return;}if(!d.ok){_tlog(d.error==="email not found"?"no account found for "+em:"error: "+(d.error||r.status),"var(--error)");return;}_tlog("email "+em+" → uid: "+d.uid,"var(--accent)");await _tcmd("user-info "+d.uid);}catch(e){_tlog("error: "+e.message,"var(--error)");}}
      else if(c==="user-info"){const tuid=parts[1];if(!tuid){_tlog("usage: user-info <uid>","var(--error)");return;}try{const r=await fetch("/api/user-info?uid="+encodeURIComponent(tuid),{headers:_dh()});if(!r.ok){let _txt='';try{_txt=await r.text();}catch(e){}_tlog("HTTP "+r.status+(_txt?" — "+_txt.slice(0,200):""),"var(--error)");if(r.status===403)_tlog("  → dev auth failed. Try logging out & back in.","var(--sub2)");if(r.status===429)_tlog("  → rate-limited. Wait a minute.","var(--sub2)");return;}let d;try{d=await r.json();}catch(e){_tlog("response was not JSON: "+e.message,"var(--error)");return;}if(!d.ok){_tlog("error: "+(d.error||r.status),"var(--error)");return;}const _ago=ts=>{if(!ts)return null;const ms=Date.now()-ts,days=Math.floor(ms/86400000),hrs=Math.floor(ms/3600000);if(days>=1)return days===1?"1 day ago":days+" days ago";if(hrs>=1)return hrs===1?"1 hour ago":hrs+" hours ago";return "today";};_tlog("── user info ──────────────────","var(--sub2)");if(d.empty)_tlog("(no data on record for this uid — fresh / anonymous account)","#e8c278");_tlog("uid:        "+d.uid,"var(--accent)");_tlog("name:       "+(d.name||"—"));_tlog("username:   "+(d.username?"@"+d.username:"—"));_tlog("email:      "+(d.email||"not registered")+(d.email&&d.emailSource&&d.emailSource!=='direct'?" (recovered via "+d.emailSource+")":""));_tlog("google:     "+(d.googleLinked?(d.permaLinked?"linked · 🔒 perma":"linked"):"not linked"));_tlog("rank:       "+(d.rank?"#"+d.rank:"unranked"));if(d.regts){const _rd=new Date(d.regts).toLocaleDateString();_tlog("registered: "+_rd+" ("+_ago(d.regts)+")");}else{_tlog("registered: unknown (pre-tracking)");}_tlog("last IP:    "+(d.lastip||"unknown"));if(d.nameChanges!==null&&d.nameChanges!==undefined){const _mx=d.premium&&d.premium.active?5:2;_tlog("name-chg:   "+d.nameChanges+" used / "+_mx+" max");}_tlog("── status ─────────────────────","var(--sub2)");if(d.premium&&d.premium.active){let _ptxt="active · "+d.premium.tier;if(d.premium.expiresTs){const _exp=new Date(d.premium.expiresTs).toLocaleDateString();_ptxt+=" · expires "+_exp;}_tlog("premium:    "+_ptxt,"#ffd700");}else{_tlog("premium:    not active");}if(d.terminated){const _trd=d.terminated.ts?new Date(d.terminated.ts).toLocaleDateString()+" ("+_ago(d.terminated.ts)+")":"unknown date";_tlog("terminated: YES · "+_trd,"#e87878");if(d.terminated.reason)_tlog("  reason:   "+d.terminated.reason,"var(--sub2)");}else{_tlog("terminated: no");}if(d.chatban){const _cbd=d.chatban.ts?new Date(d.chatban.ts).toLocaleDateString()+" ("+_ago(d.chatban.ts)+")":"unknown date";_tlog("chat ban:   YES · "+_cbd,"#e87878");if(d.chatban.reason)_tlog("  reason:   "+d.chatban.reason,"var(--sub2)");}else{_tlog("chat ban:   no");}if(d.flags&&d.flags.list&&d.flags.list.length){_tlog("flags:      "+d.flags.list.length+" · "+d.flags.strikes+" strike"+(d.flags.strikes===1?"":"s"),"#e8c278");d.flags.list.forEach(f=>_tlog("  - "+f,"var(--sub2)"));if(d.flags.firstTs)_tlog("  first:    "+_ago(d.flags.firstTs),"var(--sub2)");}else{_tlog("flags:      clean");}
        if(d.stats){_tlog("── typing record ──────────────","var(--sub2)");_tlog("best wpm:   "+(d.stats.maxWpm||0));_tlog("tests:      "+(d.stats.runs||0)+" · flawless "+(d.stats.flawless||0)+" · won "+(d.stats.racesWon||0));_tlog("chars:      "+((d.stats.chars||0).toLocaleString())+" over "+Math.round((d.stats.totalSecs||0)/60)+" min");_tlog("dailies:    "+(d.stats.dailies||0)+" · lb-#1 days "+(d.stats.lb1Days||0));_tlog("badges:     "+(d.badgeCount||0)+(d.badges&&d.badges.length?" · "+d.badges.slice(0,5).join(", ")+(d.badges.length>5?"…":""):""));}else if(typeof d.badgeCount==='number'&&d.badgeCount>0){_tlog("badges:     "+d.badgeCount);}
        // Full mod history (audit trail kept even after clear-strikes)
        if(d.modHistory&&d.modHistory.length){_tlog("── moderation history ─────────","var(--sub2)");_tlog("total events: "+d.modHistory.length+"  ·  active: "+((d.activeStrikes&&d.activeStrikes.chat)||0)+" chat / "+((d.activeStrikes&&d.activeStrikes.dm)||0)+" dm","var(--sub2)");d.modHistory.slice(-10).reverse().forEach(h=>{const ago=_ago(h.ts)||"just now";const tcol=h.kind==='redlist-ban'?"#e87878":h.kind==='ban'?"#e87878":h.kind==='strike'?"#e8c278":"var(--sub2)";_tlog("  ["+ago+"] "+h.type+" · "+(h.kind||'?')+(h.category?" ("+h.category+")":""),tcol);if(h.text)_tlog("    \""+h.text+"\"","var(--sub2)");if(h.matched)_tlog("    matched: "+h.matched,"var(--sub2)");if(h.contextStitched)_tlog("    ⚠ context-stitched (combined w/ recent msgs)","#e8c278");});}try{const sr=await fetch("/api/moderate?strikes="+encodeURIComponent(d.uid),{headers:_dh()});const sd=sr.ok?await sr.json():null;if(sd&&sd.ok){const cn=sd.chat.length,dn=sd.dm.length;if(cn||dn||sd.chatban||sd.dmban){_tlog("auto-mod:   "+cn+" chat / "+dn+" dm strike"+((cn+dn)===1?"":"s"),(cn+dn)>=2?"#e87878":(cn+dn)===1?"#e8c278":"var(--sub2)");const _left=ts=>{const ms=ts-Date.now();if(ms<=0)return"expired";const days=Math.floor(ms/86400000),hrs=Math.floor(ms/3600000);if(days>=1)return days===1?"1 day left":days+" days left";if(hrs>=1)return hrs===1?"1 hour left":hrs+" hours left";return Math.floor(ms/60000)+"m left";};if(sd.chatban){const _u=sd.chatban.until?_left(sd.chatban.until):"perma";_tlog("  chat ban: "+_u+" — "+(sd.chatban.reason||"—"),"#e87878");}if(sd.dmban){const _u=sd.dmban.until?_left(sd.dmban.until):"perma";_tlog("  dm ban:   "+_u+" — "+(sd.dmban.reason||"—"),"#e87878");}}else{_tlog("auto-mod:   clean");}}}catch(e){}}catch(e){_tlog("error: "+e.message,"var(--error)");}}
      else if(c==="set-rank"){if(_devCreds.isOwner===false){_tlog("set-rank — owner only","var(--error)");return;}const uid=parts[1],rank=parseInt(parts[2],10);if(!uid||isNaN(rank)||rank<1){_tlog("usage: set-rank <uid> <rank>","var(--error)");_tlog("  updates registration rank in KV; user must reload to see badge change","var(--sub2)");return;}try{const r=await fetch("/api/room",{method:"POST",headers:_dh(1),body:JSON.stringify({k:"rank:"+uid,v:String(rank)})});const d=await r.json();if(d.ok)_tlog("rank:"+uid+" → #"+rank+" — user must reload for badge to update","var(--accent)");else _tlog("failed: "+(d.error||r.status),"var(--error)");}catch(e){_tlog("error: "+e.message,"var(--error)");}}
      else if(c==="ping"){try{const r=await fetch("/api/dev-ping",{method:"POST",headers:_dh(1),body:JSON.stringify({})});const d=await r.json();_tlog("auth:"+d.ok+" env:"+d.envSet+" hdr:"+d.hasHeader+" body:"+d.hasBody,d.ok?"var(--accent)":"var(--error)");}catch(e){_tlog("error: "+e.message,"var(--error)");}}
      else if(c==="grant-badge"||c==="revoke-badge"){const uid=parts[1];if(!uid){_tlog("usage: "+c+" <uid> [dev|verified]","var(--error)");return;}const type=(parts[2]||"verified")==="dev"?"dev":"vfyd";const grant=c==="grant-badge";const isdev=type==="dev";try{const cur=await getShared("verified")||{};if(grant){cur[uid]=isdev?2:1;}else{if(isdev&&cur[uid]===2){cur[uid]=1;}else{delete cur[uid];}}const r=await fetch("/api/room",{method:"POST",headers:_dh(1),body:JSON.stringify({k:"verified",v:JSON.stringify(cur)})});const d=await r.json();if(d.ok){verifiedMap=cur;_tlog((grant?"granted ":"revoked ")+type+" badge for "+uid,"var(--accent)");}else _tlog("failed: "+(d.error||r.status),"var(--error)");}catch(e){_tlog("error: "+e.message,"var(--error)");}}
      else if(c==="grant-premium"){if(_devCreds.isOwner===false){_tlog("grant-premium — owner only","var(--error)");return;}const uid=parts[1];if(!uid){_tlog("usage: grant-premium <uid> [1month|1year|lifetime]","var(--error)");return;}const tier=parts[2]||"lifetime";try{const r=await fetch("/api/premium",{method:"POST",headers:_dh(1),body:JSON.stringify({uid,tier})});const d=r.ok?await r.json():{};if(d.ok)_tlog("premium granted for "+uid+" ["+tier+"]","var(--accent)");else _tlog("failed: "+(d.error||r.status),"var(--error)");}catch(e){_tlog("error: "+e.message,"var(--error)");}}
      else if(c==="revoke-premium"){const uid=parts[1];if(!uid){_tlog("usage: revoke-premium <uid>","var(--error)");return;}try{const r=await fetch("/api/premium?uid="+encodeURIComponent(uid),{method:"DELETE",headers:_dh()});const d=r.ok?await r.json():{};if(d.ok)_tlog("premium revoked for "+uid,"var(--accent)");else _tlog("failed: "+(d.error||r.status),"var(--error)");}catch(e){_tlog("error: "+e.message,"var(--error)");}}
      else if(c==="reset-names"){const uid=parts[1];if(!uid){_tlog("usage: reset-names <uid>","var(--error)");_tlog("  clears the name-change counter; user gets 2 (free) or 5 (premium) back","var(--sub2)");return;}try{let max=2;try{const pr=await fetch("/api/premium?userId="+encodeURIComponent(uid));const pd=await pr.json();if(pd&&pd.ok&&pd.premium)max=5;}catch(e){}const r=await fetch("/api/room",{method:"POST",headers:_dh(1),body:JSON.stringify({k:"nchanges:"+uid,v:"0"})});const d=await r.json();if(d.ok)_tlog("name changes reset for "+uid+" — "+max+" available ("+(max===5?"premium":"free")+") · user must reload","var(--accent)");else _tlog("failed: "+(d.error||r.status),"var(--error)");}catch(e){_tlog("error: "+e.message,"var(--error)");}}
      else if(c==="mod-logs"){const n=Math.min(parseInt(parts[1]||"20",10)||20,200);try{const r=await fetch("/api/moderate?logs=1&limit="+n,{headers:_dh()});const d=await r.json();if(!d.ok){_tlog("failed: "+(d.error||r.status),"var(--error)");return;}const logs=d.logs||[];if(!logs.length){_tlog("no moderation events","var(--sub2)");return;}_tlog("── moderation log ("+logs.length+") ──","var(--accent)");logs.forEach(L=>{const ago=Date.now()-L.ts,mins=Math.floor(ago/60000);const t=mins<1?Math.floor(ago/1000)+"s":mins<60?mins+"m":Math.floor(mins/60)+"h";const col=L.action==="ban"?"#e87878":L.action==="warning"?"#e8c278":L.action==="none"?"var(--sub2)":"var(--accent)";_tlog("["+t+" ago] "+L.type+" · "+(L.userId||L.reportedId||"?")+(L.email||L.reportedEmail?" <"+(L.email||L.reportedEmail)+">":""),col);_tlog("  cat: "+(L.category||"—")+" sev: "+(L.severity||"—")+" · "+(L.action||"?")+(L.strikeCount?" (strike "+L.strikeCount+")":""),"var(--sub2)");if(L.text)_tlog("  text: \""+L.text+"\"","var(--sub2)");if(L.type==="report"&&L.reporterId)_tlog("  by reporter "+L.reporterId+(L.reporterEmail?" <"+L.reporterEmail+">":""),"var(--sub2)");});}catch(e){_tlog("error: "+e.message,"var(--error)");}}
      else if(c==="mod-strikes"){const uid=parts[1];if(!uid){_tlog("usage: mod-strikes <uid>","var(--error)");return;}try{const r=await fetch("/api/moderate?strikes="+encodeURIComponent(uid),{headers:_dh()});const d=await r.json();if(!d.ok){_tlog("failed: "+(d.error||r.status),"var(--error)");return;}_tlog("── strikes for "+uid+" ──","var(--accent)");_tlog("chat strikes: "+d.chat.length+" / 4");d.chat.forEach((s,i)=>{const dt=new Date(s.ts).toLocaleString();_tlog("  "+(i+1)+". "+dt+" · "+s.category,"var(--sub2)");if(s.text)_tlog("     \""+s.text+"\"","var(--sub2)");});_tlog("dm strikes: "+d.dm.length+" / 2");d.dm.forEach((s,i)=>{const dt=new Date(s.ts).toLocaleString();_tlog("  "+(i+1)+". "+dt+" · "+s.category,"var(--sub2)");if(s.text)_tlog("     \""+s.text+"\"","var(--sub2)");});if(d.chatban){const u=d.chatban.until?" until "+new Date(d.chatban.until).toLocaleString():" (perma)";_tlog("ACTIVE chat ban:"+u+" — "+(d.chatban.reason||"—"),"#e87878");}if(d.dmban){const u=d.dmban.until?" until "+new Date(d.dmban.until).toLocaleString():" (perma)";_tlog("ACTIVE dm ban:"+u+" — "+(d.dmban.reason||"—"),"#e87878");}}catch(e){_tlog("error: "+e.message,"var(--error)");}}
      else if(c==="clear-strikes"){if(_devCreds.isOwner===false&&(_devCreds.level||0)<3){_tlog("clear-strikes — requires admin level (3+)","var(--error)");return;}const uid=parts[1],type=parts[2]||"all";if(!uid){_tlog("usage: clear-strikes <uid> [chat|dm|all]","var(--error)");return;}try{const r=await fetch("/api/moderate?clear=1",{method:"POST",headers:_dh(1),body:JSON.stringify({uid,type})});const d=await r.json();if(d.ok)_tlog("cleared "+(d.cleared||[]).join("+")+" strikes for "+uid+" (auto-mod bans also lifted)","var(--accent)");else _tlog("failed: "+(d.error||r.status),"var(--error)");}catch(e){_tlog("error: "+e.message,"var(--error)");}}
      else if(c==="edit-score"){if(_devCreds.isOwner===false&&(_devCreds.level||0)<3){_tlog("edit-score — requires admin level (3+)","var(--error)");return;}const uid=parts[1],wpm=parseInt(parts[2],10),acc=parseInt(parts[3]||"100",10);if(!uid||isNaN(wpm)){_tlog("usage: edit-score <uid> <wpm> [acc%]","var(--error)");return;}try{const r=await fetch("/api/room?lbEdit=1",{method:"POST",headers:_dh(1),body:JSON.stringify({targetId:uid,wpm,acc,boardKey:"leaderboard",__du:_devCreds.u,__dp:_devCreds.p})});const d=await r.json();if(d.ok)_tlog("score updated: "+uid+" → "+wpm+" wpm "+acc+"%","var(--accent)");else _tlog("failed: "+(d.error||r.status),"var(--error)");}catch(e){_tlog("error: "+e.message,"var(--error)");}}
      else if(c==="clear-flag"){const uid=parts[1];if(!uid){_tlog("usage: clear-flag <uid>","var(--error)");return;}try{const r=await fetch("/api/flag?uid="+encodeURIComponent(uid),{method:"DELETE",headers:_dh(1),body:JSON.stringify({__du:_devCreds.u,__dp:_devCreds.p})});const d=await r.json();if(d.ok)_tlog("cheat flag cleared for "+uid,"var(--accent)");else _tlog("failed: "+(d.error||r.status),"var(--error)");}catch(e){_tlog("error: "+e.message,"var(--error)");}}
      else if(c==="timeout"){const uid=parts[1],secs=parseInt(parts[2]||"60",10);if(!uid){_tlog("usage: timeout <uid> <secs>","var(--error)");return;}try{const r=await fetch("/api/chat?setTO=1",{method:"POST",headers:_dh(1),body:JSON.stringify({targetId:uid,duration:secs,__du:_devCreds.u,__dp:_devCreds.p})});const d=await r.json();if(d.ok)_tlog("timed out "+uid+" for "+secs+"s","var(--accent)");else _tlog("failed: "+(d.error||r.status),"var(--error)");}catch(e){_tlog("error: "+e.message,"var(--error)");}}
      else if(c==="chatban"){const uid=parts[1];if(!uid){_tlog("usage: chatban <uid>","var(--error)");return;}try{const r=await fetch("/api/chat?setChatBan=1",{method:"POST",headers:_dh(1),body:JSON.stringify({targetId:uid,__du:_devCreds.u,__dp:_devCreds.p})});const d=await r.json();if(d.ok)_tlog("chat banned: "+uid,"var(--accent)");else _tlog("failed: "+(d.error||r.status),"var(--error)");}catch(e){_tlog("error: "+e.message,"var(--error)");}}
      else if(c==="terminate"){if(_devCreds.isOwner===false&&(_devCreds.level||0)<3){_tlog("terminate — requires admin level (3+)","var(--error)");return;}const uid=parts[1];if(!uid){_tlog("usage: terminate <uid> [reason...]","var(--error)");return;}const reason=parts.slice(2).join(" ")||null;try{const r=await fetch("/api/terminate",{method:"POST",headers:_dh(1),body:JSON.stringify({targetId:uid,reason,__du:_devCreds.u,__dp:_devCreds.p})});const d=await r.json();if(d.ok)_tlog("terminated: "+uid+(reason?" — "+reason:""),"#e87878");else _tlog("failed: "+(d.error||r.status),"var(--error)");}catch(e){_tlog("error: "+e.message,"var(--error)");}}
      else if(c==="lift-ban"){if(_devCreds.isOwner===false&&(_devCreds.level||0)<3){_tlog("lift-ban — requires admin level (3+)","var(--error)");return;}const uid=parts[1];if(!uid){_tlog("usage: lift-ban <uid>","var(--error)");_tlog("  tip: use 'unban-uid' instead — works even if not formally terminated","var(--sub2)");return;}try{const r=await fetch("/api/lift-ban",{method:"POST",headers:_dh(1),body:JSON.stringify({targetId:uid})});const d=await r.json();if(d.ok)_tlog("ban lifted for: "+uid,"var(--accent)");else{_tlog("failed: "+(d.error||r.status),"var(--error)");if(d.error==="user is not terminated")_tlog("  tip: try 'unban-uid "+uid+"' to clear all bans regardless","var(--sub2)");}}catch(e){_tlog("error: "+e.message,"var(--error)");}}
      else if(c==="unban-uid"){if(_devCreds.isOwner===false&&(_devCreds.level||0)<3){_tlog("unban-uid — requires admin level (3+)","var(--error)");return;}const uid=parts[1];if(!uid){_tlog("usage: unban-uid <uid>","var(--error)");_tlog("  clears: termination, google/email ban, chatban, cheat flag, timeout","var(--sub2)");return;}try{const r=await fetch("/api/site-admin",{method:"POST",headers:_dh(1),body:JSON.stringify({action:"unban_uid",uid})});const d=await r.json();if(d.ok){const cl=d.cleared||{};const what=[];if(cl.terminated)what.push("termination");if(cl.gsubBan)what.push("google ban");if(cl.emailBan)what.push("email ban");if(cl.chatBan)what.push("chatban");if(cl.cheatFlag)what.push("cheat flag");if(cl.timeout)what.push("timeout");_tlog(uid+": "+(what.length?"cleared: "+what.join(", "):"nothing to clear"),"var(--accent)");}else _tlog("failed: "+(d.error||r.status),"var(--error)");}catch(e){_tlog("error: "+e.message,"var(--error)");}}
      else if(c==="list-premium"){try{const r=await fetch("/api/premium?list=1",{headers:_dh()});const d=r.ok?await r.json():{};const members=(d.ok&&Array.isArray(d.members))?d.members:[];if(!members.length){_tlog("no premium users","var(--sub2)");return;}_tlog("premium users ("+members.length+"):","var(--accent)");members.forEach(m=>_tlog("  "+m.uid+(m.name?" · "+m.name:"")+" ["+m.tier+"]"));}catch(e){_tlog("error: "+e.message,"var(--error)");}}
      else if(c==="list-badges"){try{const vmap=await getShared("verified")||{};const uids=Object.keys(vmap);if(!uids.length){_tlog("no badge holders","var(--sub2)");return;}_tlog("badge holders ("+uids.length+"):","var(--accent)");uids.forEach(u=>_tlog("  "+u+" ["+(vmap[u]===2?"DEV":"verified")+"]"));}catch(e){_tlog("error: "+e.message,"var(--error)");}}
      else if(c==="list-terminated"){try{const r=await fetch("/api/site-admin?action=list_terminated",{headers:_dh()});const d=r.ok?await r.json():{};if(!d.ok){_tlog("failed: "+(d.error||r.status),"var(--error)");return;}const items=d.items||[];if(!items.length){_tlog("no terminated accounts","var(--sub2)");return;}_tlog("terminated ("+items.length+"):","#e87878");items.sort((a,b)=>(b.ts||0)-(a.ts||0)).forEach(e=>_tlog("  "+e.uid+(e.reason?" — "+e.reason:"")+(e.ts?" ("+new Date(e.ts).toLocaleDateString()+")":"")));}catch(e){_tlog("error: "+e.message,"var(--error)");}}
      else if(c==="list-timeouts"){try{const r=await fetch("/api/site-admin?action=list_timeouts",{headers:_dh()});const d=r.ok?await r.json():{};if(!d.ok){_tlog("failed: "+(d.error||r.status),"var(--error)");return;}const items=d.items||[];if(!items.length){_tlog("no active timeouts","var(--sub2)");return;}_tlog("active timeouts ("+items.length+"):","var(--accent)");const _now=Date.now();items.forEach(e=>{const secs=e.until?Math.round((e.until-_now)/1000):0;_tlog("  "+e.uid+" — "+Math.max(0,secs)+"s left"+(e.manual?" [manual]":"")+(e.strikes?" · "+e.strikes+" strikes":""));});}catch(e){_tlog("error: "+e.message,"var(--error)");}}
      else if(c==="list-chatbans"){try{const r=await fetch("/api/site-admin?action=list_chatbans",{headers:_dh()});const d=r.ok?await r.json():{};if(!d.ok){_tlog("failed: "+(d.error||r.status),"var(--error)");return;}const items=d.items||[];if(!items.length){_tlog("no chat bans","var(--sub2)");return;}_tlog("chat banned ("+items.length+"):","var(--accent)");items.forEach(e=>_tlog("  "+e.uid+(e.ts?" ("+new Date(e.ts).toLocaleDateString()+")":"")));}catch(e){_tlog("error: "+e.message,"var(--error)");}}
      else if(c==="list-ipbans"){try{const r=await fetch("/api/site-admin?action=list_bans",{headers:_dh()});const d=r.ok?await r.json():{};if(!d.ok){_tlog("failed: "+(d.error||r.status),"var(--error)");return;}const bans=d.bans||[];if(!bans.length){_tlog("no IP bans","var(--sub2)");return;}_tlog("IP bans ("+bans.length+"):","var(--accent)");bans.forEach(b=>_tlog("  "+b.ip+(b.reason?" — "+b.reason:"")+(b.ts?" ("+new Date(b.ts).toLocaleDateString()+")":"")));}catch(e){_tlog("error: "+e.message,"var(--error)");}}
      else if(c==="ban-ip"){if(_devCreds.isOwner===false&&(_devCreds.level||0)<3){_tlog("ban-ip — requires admin level (3+)","var(--error)");return;}const ip=parts[1];if(!ip){_tlog("usage: ban-ip <ip> [reason...]","var(--error)");return;}const reason=parts.slice(2).join(" ")||"banned by admin";try{const r=await fetch("/api/site-admin",{method:"POST",headers:_dh(1),body:JSON.stringify({action:"ipban",ip,reason})});const d=await r.json();if(d.ok)_tlog("IP banned: "+ip,"var(--accent)");else _tlog("failed: "+(d.error||r.status),"var(--error)");}catch(e){_tlog("error: "+e.message,"var(--error)");}}
      else if(c==="unban-ip"){if(_devCreds.isOwner===false&&(_devCreds.level||0)<3){_tlog("unban-ip — requires admin level (3+)","var(--error)");return;}const ip=parts[1];if(!ip){_tlog("usage: unban-ip <ip>","var(--error)");return;}try{const r=await fetch("/api/site-admin",{method:"POST",headers:_dh(1),body:JSON.stringify({action:"unban",ip})});const d=await r.json();if(d.ok)_tlog("IP unbanned: "+ip,"var(--accent)");else _tlog("failed: "+(d.error||r.status),"var(--error)");}catch(e){_tlog("error: "+e.message,"var(--error)");}}
      else if(c==="list-evasion"){try{const r=await fetch("/api/site-admin?action=list_regattempts",{headers:_dh()});const d=r.ok?await r.json():{};if(!d.ok){_tlog("failed: "+(d.error||r.status),"var(--error)");return;}const items=d.items||[];if(!items.length){_tlog("no ban evasion attempts","var(--sub2)");return;}_tlog("ban evasion attempts:","#e87878");items.sort((a,b)=>(b.count||0)-(a.count||0)).forEach(e=>{_tlog("  banned: "+e.uid+" — "+e.count+" attempt(s)",(e.count||0)>=3?"var(--error)":"var(--accent)");(e.attempts||[]).slice(-5).forEach(a=>_tlog("    "+a.ip+" → tried uid: "+a.newId+" · "+new Date(a.ts).toLocaleString()));});}catch(e){_tlog("error: "+e.message,"var(--error)");}}
      else if(c==="list-devs"){try{const r=await fetch("/api/dev-mgmt",{headers:_dh()});const d=r.ok?await r.json():{};if(!d.ok){_tlog("failed: "+(d.error||r.status),"var(--error)");return;}const devs=d.devs||[];if(!devs.length){_tlog("dev roster is empty","var(--sub2)");return;}_tlog("dev roster ("+devs.length+"):","var(--accent)");devs.forEach(e=>_tlog("  "+e.uid+" · "+e.name+" [level "+e.level+"]"));}catch(e){_tlog("error: "+e.message,"var(--error)");}}
      else if(c==="add-dev"){if(_devCreds.isOwner===false){_tlog("add-dev — owner only","var(--error)");return;}const uid=parts[1],lvl=parseInt(parts[2]||"3",10),name=parts.slice(3).join(" ")||uid;if(!uid){_tlog("usage: add-dev <uid> [level 1-3] [name]","var(--error)");_tlog("  levels: 1=Viewer 2=Moderator 3=Admin","var(--sub2)");return;}try{const r=await fetch("/api/dev-mgmt",{method:"POST",headers:_dh(1),body:JSON.stringify({action:"add",uid,level:lvl,name})});const d=await r.json();if(d.ok){_tlog("added to dev roster: "+uid+" (level "+lvl+")","var(--accent)");const updated={...verifiedMap};updated[uid]=2;try{const r2=await fetch("/api/room",{method:"POST",headers:_dh(1),body:JSON.stringify({k:"verified",v:JSON.stringify(updated)})});const d2=await r2.json();if(d2.ok){verifiedMap=updated;_tlog("DEV badge granted to "+uid+" — welcome to the team","var(--accent)");}else _tlog("roster added but badge grant failed: "+(d2.error||r2.status),"#e8c278");}catch(e2){_tlog("roster added but badge error: "+e2.message,"#e8c278");}}else _tlog("failed: "+(d.error||r.status),"var(--error)");}catch(e){_tlog("error: "+e.message,"var(--error)");}}
      else if(c==="remove-dev"){if(_devCreds.isOwner===false){_tlog("remove-dev — owner only","var(--error)");return;}const uid=parts[1];if(!uid){_tlog("usage: remove-dev <uid>","var(--error)");return;}try{const r=await fetch("/api/dev-mgmt",{method:"POST",headers:_dh(1),body:JSON.stringify({action:"remove",uid})});const d=await r.json();if(d.ok)_tlog("removed from dev roster: "+uid,"var(--accent)");else _tlog("failed: "+(d.error||r.status),"var(--error)");}catch(e){_tlog("error: "+e.message,"var(--error)");}}
      else if(c==="rename-dev"){if(_devCreds.isOwner===false){_tlog("rename-dev — owner only","var(--error)");return;}const uid=parts[1],newName=parts.slice(2).join(" ").trim();if(!uid||!newName){_tlog("usage: rename-dev <uid> <new name>","var(--error)");return;}try{const r=await fetch("/api/dev-mgmt",{method:"POST",headers:_dh(1),body:JSON.stringify({action:"rename",uid,name:newName})});const d=await r.json();if(d.ok)_tlog("renamed "+uid+" → "+newName,"var(--accent)");else _tlog("failed: "+(d.error||r.status),"var(--error)");}catch(e){_tlog("error: "+e.message,"var(--error)");}}
      else if(c==="reset-dev-pwd"){if(_devCreds.isOwner===false){_tlog("reset-dev-pwd — owner only","var(--error)");return;}const uid=parts[1];if(!uid){_tlog("usage: reset-dev-pwd <uid>","var(--error)");_tlog("  wipes their devpwd:<uid> hash + active session + lockout","var(--sub2)");_tlog("  uid stays in dev roster — they'll set a new pw on next sign-in","var(--sub2)");return;}try{const r=await fetch("/api/dev-mgmt",{method:"POST",headers:_dh(1),body:JSON.stringify({action:"reset-password",uid})});const d=await r.json();if(d.ok)_tlog("✓ password reset for "+(d.name||uid)+" — they can sign in & set a new one","var(--accent)");else _tlog("failed: "+(d.error||r.status),"var(--error)");}catch(e){_tlog("error: "+e.message,"var(--error)");}}
      else{_tlog("unknown: '"+c+"' — type 'help'","var(--error)");}
    }
    const _tinp=document.getElementById("_tinp");
    _tinp.addEventListener("keydown",e=>{if(e.key==="Enter"){const v=_tinp.value;_tinp.value="";_tcmd(v);}else if(e.key==="ArrowUp"){e.preventDefault();if(_th.length){_thi=_thi<0?_th.length-1:Math.max(0,_thi-1);_tinp.value=_th[_thi];}}else if(e.key==="ArrowDown"){e.preventDefault();if(_thi>=0){_thi++;_tinp.value=_thi<_th.length?_th[_thi]:(_thi=_th.length,"");}}});
    document.getElementById("_trun").onclick=()=>{const v=_tinp.value;_tinp.value="";_tcmd(v);};
    _tlog("tempo dev terminal — type 'help' for commands","var(--sub2)");
  } else {
    body.innerHTML=`<div class="dev-login-card"><div class="dev-login-field"><div class="dev-login-label">username</div><input class="dev-login-input" type="text" id="_dmu" placeholder="username" autocomplete="off" autocorrect="off" autocapitalize="off"></div><div class="dev-login-field"><div class="dev-login-label">password</div><input class="dev-login-input" type="password" id="_dmp" placeholder="password" autocomplete="off"></div><button class="btn primary sm dev-login-btn" id="_dmgo">continue →</button><div style="margin-top:14px;text-align:center;font-size:11px;color:var(--sub2)">— or sub-dev? —</div><div style="margin-top:8px;text-align:center;font-size:10px;color:var(--sub2)">your uid: <span style="font-family:var(--mono);color:var(--text);user-select:all">${escHtml(userId||'none')}</span></div><div class="dev-login-field" style="margin-top:10px"><div class="dev-login-label">dev password</div><input class="dev-login-input" type="password" id="_dmsp" placeholder="dev password" autocomplete="current-password"></div><button class="btn sm dev-login-btn" id="_dmsgo" style="margin-top:6px">sign in →</button><div id="_dmGErr" style="margin-top:8px;font-size:10px;color:#e87878;text-align:center;display:none"></div></div>`;mon.innerHTML="";
    document.getElementById("_dmgo").onclick=async()=>{const btn=document.getElementById("_dmgo");btn.disabled=true;btn.textContent="checking…";const u=document.getElementById("_dmu").value,p=document.getElementById("_dmp").value;try{const r=await fetch("/api/dev-verify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({user:u,pass:p})});const d=await r.json();if(d.ok){devMode=true;_devCreds={isOwner:true,u:u.trim(),p:p.trim()};try{sessionStorage.setItem('_dc',JSON.stringify(_devCreds));}catch(e){}toast("dev mode enabled");openDevPanel();}else{toast("wrong credentials");btn.disabled=false;btn.textContent="continue";}}catch(e){toast("auth unavailable");btn.disabled=false;btn.textContent="continue";};};
    function _showDevPwdSetup(){const card=document.querySelector(".dev-login-card");if(!card)return;card.innerHTML=`<div style="text-align:center;font-size:12px;color:var(--sub2);margin-bottom:14px">first time? create your dev password</div><div class="dev-login-field"><div class="dev-login-label">new password</div><input class="dev-login-input" type="password" id="_dmnp" placeholder="min 8 characters" autocomplete="new-password"></div><div class="dev-login-field"><div class="dev-login-label">confirm</div><input class="dev-login-input" type="password" id="_dmcp" placeholder="confirm" autocomplete="new-password"></div><button class="btn primary sm dev-login-btn" id="_dmcreate">create →</button><div id="_dmGErr" style="margin-top:8px;font-size:10px;color:#e87878;text-align:center;display:none"></div>`;document.getElementById("_dmcreate").onclick=async()=>{const _err=document.getElementById("_dmGErr");const np=document.getElementById("_dmnp").value,cp=document.getElementById("_dmcp").value;if(np.length<8){if(_err){_err.textContent="password must be at least 8 characters";_err.style.display="";}return;}if(np!==cp){if(_err){_err.textContent="passwords don't match";_err.style.display="";}return;}const btn=document.getElementById("_dmcreate");btn.disabled=true;btn.textContent="creating…";try{const r=await fetch("/api/dev-login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({uid:userId,newPassword:np,action:"setup"})});const d=await r.json();if(d.ok){devMode=true;_devCreds={isOwner:false,token:d.sessionToken,level:d.level,name:d.name,uid:d.uid};try{sessionStorage.setItem('_dc',JSON.stringify(_devCreds));}catch(e){}toast("dev mode — welcome, "+d.name);openDevPanel();}else{if(_err){_err.textContent=d.error==='password_too_short'?"min 8 characters":"setup failed";_err.style.display="";}btn.disabled=false;btn.textContent="create →";}}catch(e){if(_err){_err.textContent="connection error";_err.style.display="";}btn.disabled=false;btn.textContent="create →";}};}
    document.getElementById("_dmsgo").onclick=async()=>{const _err=document.getElementById("_dmGErr");const btn=document.getElementById("_dmsgo");if(!userId){if(_err){_err.textContent="no account found — register first";_err.style.display="";}return;}const pwd=document.getElementById("_dmsp").value;btn.disabled=true;btn.textContent="checking…";try{const r=await fetch("/api/dev-login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({uid:userId,password:pwd})});const d=await r.json();if(d.ok){devMode=true;_devCreds={isOwner:false,token:d.sessionToken,level:d.level,name:d.name,uid:d.uid};try{sessionStorage.setItem('_dc',JSON.stringify(_devCreds));}catch(e){}toast("dev mode — welcome, "+d.name);openDevPanel();}else if(d.error==='no_password'){_showDevPwdSetup();}else if(d.error==='no_access'){if(_err){_err.innerHTML="not in dev roster — owner needs to run:<br><span style='font-family:var(--mono)'>add-dev "+escHtml(userId)+"</span>";_err.style.display="";}}else if(d.error==='wrong_password'){if(_err){_err.textContent="wrong password";_err.style.display="";}}else{if(_err){_err.textContent="auth error";_err.style.display="";}}btn.disabled=false;btn.textContent="sign in →";}catch(e){if(_err){_err.textContent="connection error";_err.style.display="";}btn.disabled=false;btn.textContent="sign in →";}};
    document.getElementById("_dmsp").addEventListener("keydown",e=>{if(e.key==="Enter")document.getElementById("_dmsgo").click();});
  }
}
function showDevWelcomeOverlay(info){const el=document.createElement("div");el.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,.92);display:flex;align-items:center;justify-content:center;z-index:99999;font-family:'JetBrains Mono',monospace";el.innerHTML=`<div style="max-width:440px;padding:40px;text-align:center;border:1px solid rgba(255,255,255,.12);border-radius:12px;background:#0e0f14"><div style="font-size:32px;margin-bottom:16px">🛠️</div><div style="font-size:18px;font-weight:600;color:#eceadf;margin-bottom:8px">welcome to the team!</div><div style="font-size:12px;color:#727888;margin-bottom:16px">you've been added as a <b style="color:var(--accent)">${escHtml(info.levelLabel||'developer')}</b> on tempo</div><div style="font-size:11px;color:#525662;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.07);border-radius:8px;padding:14px 16px;text-align:left;line-height:1.9"><b style="color:#eceadf">access the dev panel:</b><br>press <kbd style="background:#1a1c26;border:1px solid #333;padding:1px 6px;border-radius:4px">Ctrl+Shift+D</kbd> while on tempo, then enter your uid and create a dev password.<br><br><b style="color:#eceadf">dev portal:</b><br>visit <span style="color:var(--accent)">/number1dev.html</span> and sign in with your uid + dev password.</div><button id="_dwDismiss" style="margin-top:22px;background:var(--accent);border:none;color:#000;font-family:'JetBrains Mono',monospace;font-size:12px;font-weight:600;padding:10px 28px;border-radius:8px;cursor:pointer">got it →</button></div>`;document.body.appendChild(el);document.getElementById("_dwDismiss").onclick=()=>el.remove();}
async function _checkDevWelcome(){if(!userId)return;const seen='_dwc:'+userId;if(localStorage.getItem(seen))return;const tok=getUtok();if(!tok)return;try{const r=await fetch("/api/dev-welcome?uid="+encodeURIComponent(userId),{headers:{'X-User-Token':tok}});const d=await r.json();if(d.ok&&d.welcome){localStorage.setItem(seen,'1');showDevWelcomeOverlay(d.welcome);}}catch(e){}}
function showTerminatedPopup(reason){const d=document.createElement("div");d.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,.96);display:flex;align-items:center;justify-content:center;z-index:99999;font-family:'JetBrains Mono',monospace";const reasonHtml=reason?`<div style="font-size:12px;color:#e87878;background:rgba(232,97,92,.08);border:1px solid rgba(232,97,92,.2);border-radius:8px;padding:12px 16px;margin:12px 0;line-height:1.6;text-align:left"><b>reason:</b> ${escHtml(reason)}</div>`:'';d.innerHTML=`<div style="max-width:420px;padding:40px;text-align:center;border:1px solid rgba(255,255,255,.1);border-radius:12px;background:#0e0f14"><div style="font-size:32px;margin-bottom:16px">🚫</div><div style="font-size:18px;font-weight:600;color:#eceadf;margin-bottom:12px">account terminated</div>${reasonHtml}<div style="font-size:13px;color:#727888;line-height:1.7">your account has been permanently terminated by a tempo developer.<br><br>to appeal, see the contact section on <a href="/about#contact" style="color:#6cd8f0">our about page</a>.</div><button id="_termDismiss" style="margin-top:22px;background:none;border:1px solid rgba(255,255,255,.1);color:#41454f;font-family:'JetBrains Mono',monospace;font-size:11px;padding:8px 22px;border-radius:8px;cursor:pointer">continue as guest</button></div>`;document.body.appendChild(d);document.getElementById("_termDismiss").onclick=()=>{try{localStorage.removeItem("uid");localStorage.removeItem("_utok");}catch(e){}location.reload();};}
async function devUnlockAll(){
  unlocked=[...new Set([...unlocked,...ACHS.map(a=>a.id)])];
  stats.maxWpm=Math.max(stats.maxWpm||0,200);
  stats.runs=Math.max(stats.runs||0,1000);
  stats.chars=Math.max(stats.chars||0,100000);
  stats.flawless=Math.max(stats.flawless||0,10);
  stats.racesWon=Math.max(stats.racesWon||0,10);
  stats.dailies=Math.max(stats.dailies||0,1);
  stats.dailyWins=Math.max(stats.dailyWins||0,1);
  stats.nightOwl=Math.max(stats.nightOwl||0,1);
  stats.lb1Days=Math.max(stats.lb1Days||0,7);
  stats.numbersGame=Math.max(stats.numbersGame||0,1);
  stats.turtleRun=Math.max(stats.turtleRun||0,1);
  stats.spamRuns=Math.max(stats.spamRuns||0,1);
  stats.totalSecs=Math.max(stats.totalSecs||0,30*60);
  if(Object.keys(stats.quoteLens||{}).length<3)stats.quoteLens={short:1,medium:1,long:1};
  if(Object.keys(stats.langs||{}).length<3)stats.langs={english:1,espanol:1,francais:1};
  if(streakDays(stats)<30){const now=Date.now();for(let i=0;i<31;i++){const d=new Date(now-i*86400000);const dk=''+d.getUTCFullYear()+String(d.getUTCMonth()+1).padStart(2,'0')+String(d.getUTCDate()).padStart(2,'0');stats.days[dk]=(stats.days[dk]||0)+1;}}
  isPremium=true;
  if(!localStorage.getItem('loadTheme'))localStorage.setItem('loadTheme','pulse');
  saveStats();sealStats();buildPopovers();checkAchievements();injectPremiumBtn();
  if(isPremium)_hideAdsForPremium();
  try{await fetch('/api/room?k='+encodeURIComponent('devunlock:'+userId),{method:'DELETE'});}catch(e){}
  toast('everything unlocked');
}
function showChatBanLiftedPopup(){const d=document.createElement("div");d.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,.88);display:flex;align-items:center;justify-content:center;z-index:99999;font-family:'JetBrains Mono',monospace";d.innerHTML='<div style="max-width:420px;padding:40px;text-align:center;border:1px solid rgba(108,216,240,.2);border-radius:12px;background:#0e0f14"><div style="font-size:32px;margin-bottom:16px">✅</div><div style="font-size:18px;font-weight:600;color:#eceadf;margin-bottom:12px">chat access restored</div><div style="font-size:13px;color:#727888;line-height:1.75;margin-bottom:20px">your chat ban has been lifted by a tempo developer.<br><br>this is your second chance — keep it clean and respectful. any further violations may result in a permanent ban with no further appeals.</div><button onclick="this.closest(\'[style*=fixed]\').remove()" style="background:none;border:1px solid rgba(108,216,240,.3);color:#6cd8f0;font-family:inherit;font-size:12px;padding:9px 24px;border-radius:9px;cursor:pointer">got it</button></div>';document.body.appendChild(d);}
async function checkChatBanNotify(){if(!userId)return;try{const v=await getShared("chatban:notify:"+userId);if(v){await fetch("/api/room?k="+encodeURIComponent("chatban:notify:"+userId),{method:"DELETE"}).catch(()=>{});showChatBanLiftedPopup();}}catch(e){}}
function showPremiumRevokedOverlay(){const host=document.createElement("div");host.className="_premrk";const sr=host.attachShadow({mode:"closed"});let secs=5;sr.innerHTML=`<style>:host{display:block}div.bg{position:fixed;inset:0;background:rgba(0,0,0,.97);display:flex;align-items:center;justify-content:center;z-index:99999;font-family:"JetBrains Mono",monospace}div.w{background:#0c0e13;border:1px solid rgba(232,97,92,.35);border-radius:18px;padding:40px 32px;max-width:440px;width:92%;text-align:center}.ic{font-size:34px;margin-bottom:14px}h3{color:#e8615c;font-size:17px;margin-bottom:10px;font-family:"Bricolage Grotesque",sans-serif;font-weight:700}p{color:#727888;font-size:13px;line-height:1.7;margin-bottom:16px}.cnt{font-size:38px;font-weight:700;color:#eceadf;margin:12px 0}</style><div class="bg"><div class="w"><div class="ic">⭐</div><h3>premium access revoked</h3><p>your premium membership has been removed. the page will reload automatically.</p><div class="cnt" id="_prCnt">5</div></div></div>`;const cnt=sr.getElementById("_prCnt");document.body.appendChild(host);new MutationObserver(()=>{if(!document.body.contains(host))document.body.appendChild(host);}).observe(document.body,{childList:true});const iv=setInterval(()=>{secs--;if(cnt)cnt.textContent=secs;if(secs<=0){clearInterval(iv);location.reload();}},1000);}
let _premWatchIv=null;
function applyPremiumGranted(){isPremium=true;_hideAdsForPremium();if(!localStorage.getItem('loadTheme'))localStorage.setItem('loadTheme','pulse');injectPremiumBtn();buildPopovers();checkAchievements();showPremiumGrantedOverlay();}
function showPremiumGrantedOverlay(){const host=document.createElement("div");host.className="_premgr";const sr=host.attachShadow({mode:"closed"});sr.innerHTML=`<style>:host{display:block}div.bg{position:fixed;inset:0;background:rgba(0,0,0,.88);display:flex;align-items:center;justify-content:center;z-index:99999;font-family:"JetBrains Mono",monospace}div.w{background:#0c0e13;border:1px solid rgba(255,215,0,.35);border-radius:18px;padding:40px 32px;max-width:440px;width:92%;text-align:center}h3{color:#ffd700;font-size:18px;margin-bottom:10px;font-family:"Bricolage Grotesque",sans-serif;font-weight:700}p{color:#c8c6bc;font-size:13px;line-height:1.7;margin-bottom:20px}.row{display:flex;gap:10px;justify-content:center}button{background:none;border:1px solid rgba(255,215,0,.4);color:#ffd700;font-family:inherit;font-size:12px;padding:9px 22px;border-radius:9px;cursor:pointer}button:hover{background:rgba(255,215,0,.1)}button.sec{border-color:rgba(255,255,255,.15);color:#727888}</style><div class="bg"><div class="w"><div style="font-size:42px;margin-bottom:14px">⭐</div><h3>premium unlocked!</h3><p>lifetime access is now active — no ads, unlimited tests, AI essay &amp; coaching, all themes &amp; sounds, and more.</p><div class="row"><button id="_pgrRld">reload to apply</button><button class="sec" id="_pgrDis">continue</button></div></div></div>`;document.body.appendChild(host);new MutationObserver(()=>{if(!document.body.contains(host))document.body.appendChild(host);}).observe(document.body,{childList:true});sr.getElementById('_pgrRld').onclick=()=>location.reload();sr.getElementById('_pgrDis').onclick=()=>host.remove();}
function startPremiumWatch(){if(_premWatchIv||!userId)return;_premWatchIv=setInterval(async()=>{try{const r=await fetch('/api/premium?userId='+encodeURIComponent(userId));const d=await r.json();const nowPrem=!!(d.ok&&d.premium);if(isPremium&&!nowPrem){isPremium=false;clearInterval(_premWatchIv);showPremiumRevokedOverlay();}else if(!isPremium&&nowPrem){clearInterval(_premWatchIv);applyPremiumGranted();}}catch(e){}},30000);}
let _termWatchIv=null;
function startTerminationWatch(){if(_termWatchIv||!userId)return;_termWatchIv=setInterval(async()=>{try{const r=await fetch('/api/status-check?uid='+encodeURIComponent(userId));const d=await r.json();if(d.terminated){clearInterval(_termWatchIv);signOutGoogle();try{localStorage.removeItem('_utok');localStorage.removeItem('uid');}catch(e){}showTerminatedPopup(d.reason||null);}}catch(e){}},30000);}
function showChatUserMenu(uid,name,x,y,msgTxt){document.querySelectorAll("._cmenu").forEach(m=>m.remove());if(!userId)return;const isDevSelf=!!(verifiedMap&&verifiedMap[userId]===2);const alreadyFriend=isFriend(uid);const isSelf=uid===userId;const canReport=!isSelf&&msgTxt&&msgTxt.length>0;const menu=document.createElement("div");menu.className="_cmenu";menu.style.cssText=`position:fixed;left:${Math.min(x,innerWidth-180)}px;top:${Math.min(y,innerHeight-160)}px;background:#0e0f14;border:1px solid rgba(255,255,255,.12);border-radius:8px;padding:8px;z-index:9999;font-size:12px;font-family:'JetBrains Mono',monospace;min-width:170px`;let html=`<div style="color:var(--sub2);margin-bottom:6px;font-size:11px;padding:0 2px">${escHtml(name)}</div>`;if(!isSelf){html+=`<button class="btn sm" id="_cmDm" style="display:block;width:100%;text-align:left;margin-bottom:4px">✉ send dm</button><button class="btn sm" id="_cmFr" style="display:block;width:100%;text-align:left;margin-bottom:4px">${alreadyFriend?"★ unfriend":"☆ add friend"}</button>`;}if(canReport)html+=`<button class="btn sm" id="_cmReport" style="display:block;width:100%;text-align:left;margin-bottom:${isDevSelf?'4':'0'}px;color:#e8c278">🚩 report message</button>`;if(isDevSelf){html+=`<button class="btn sm" id="_cmId" style="display:block;width:100%;margin-bottom:4px;text-align:left">📋 show id</button><button class="btn sm" style="display:block;width:100%;margin-bottom:4px;text-align:left" data-dur="60">timeout 1 min</button><button class="btn sm" style="display:block;width:100%;margin-bottom:4px;text-align:left" data-dur="300">timeout 5 min</button><button class="btn sm" id="_cmCBan" style="display:block;width:100%;text-align:left;color:var(--error)">chat ban (perma)</button>`;}menu.innerHTML=html;const dmBtn=menu.querySelector("#_cmDm");if(dmBtn)dmBtn.onclick=()=>{if(verifiedMap&&verifiedMap[uid]===2){toast("can't dm devs");menu.remove();return;}startFriendDM(uid,name);menu.remove();};const frBtn=menu.querySelector("#_cmFr");if(frBtn)frBtn.onclick=()=>{if(alreadyFriend){removeFriend(uid);toast("unfriended");checkAchievements();}else sendFriendReqDirect(uid,name);menu.remove();};const reportBtn=menu.querySelector("#_cmReport");if(reportBtn)reportBtn.onclick=()=>{menu.remove();openReportModal(uid,name,msgTxt);};if(isDevSelf){const idBtn=menu.querySelector("#_cmId");if(idBtn)idBtn.onclick=()=>{if(!_devCreds){menu.remove();openDevPanel();return;}navigator.clipboard.writeText(uid).then(()=>toast("copied: "+uid)).catch(()=>toast(uid));menu.remove();};menu.querySelectorAll("[data-dur]").forEach(b=>b.onclick=()=>{if(!_devCreds){menu.remove();openDevPanel();return;}fetch("/api/chat?setTO=1",{method:"POST",headers:_dh(1),body:JSON.stringify({targetId:uid,duration:parseInt(b.dataset.dur),__du:_devCreds.u,__dp:_devCreds.p})}).then(r=>r.json()).then(d=>{toast(d.ok?"timed out "+escHtml(name):"timeout failed");}).catch(()=>toast("timeout failed"));menu.remove();});const cbanBtn=menu.querySelector("#_cmCBan");if(cbanBtn)cbanBtn.onclick=()=>{if(!_devCreds){menu.remove();openDevPanel();return;}if(!confirm("Permanently ban "+escHtml(name)+" from chat?"))return;fetch("/api/chat?setChatBan=1",{method:"POST",headers:_dh(1),body:JSON.stringify({targetId:uid,__du:_devCreds.u,__dp:_devCreds.p})}).then(r=>r.json()).then(d=>{toast(d.ok?"chat banned: "+escHtml(name):"ban failed");}).catch(()=>toast("ban failed"));menu.remove();};}document.body.appendChild(menu);setTimeout(()=>document.addEventListener("click",()=>menu.remove(),{once:true}),50);}
/* ===== global chat ===== */
let chatOpen=false,chatBgIv=null,chatFgIv=null,chatLastCount=0,chatLastSent=0;
let chatActiveTab="global",dmInboxData={requests:[],convIds:[]},dmConvoOpen=null,_dmUnread=0,dmLastSent=0,_dmNameCache={},_dmPendingRequests={};
function openChat(){chatOpen=true;$("chatPanel").classList.add("show");$("chatNotif").style.display="none";const _ci=$("chatInput");if(_ci)_ci.maxLength=devMode?140:20;pollChat();clearInterval(chatFgIv);chatFgIv=setInterval(pollChat,2000);checkChatBanNotify();if(chatActiveTab==="dms")fetchDMInbox();if(chatActiveTab==="friends")renderChatFriends();}
function closeChat(){chatOpen=false;$("chatPanel").classList.remove("show");clearInterval(chatFgIv);chatFgIv=null;closeDMConvo();}
function toggleChat(){chatOpen?closeChat():openChat();}
async function pollChat(){try{const r=await fetch("/api/chat");const msgs=r.ok?await r.json():[];if(chatOpen){renderChat(msgs);}else if(msgs.length>chatLastCount){$("chatNotif").style.display="";}chatLastCount=msgs.length;}catch(e){}}
function _chatNameClass(m){if(m.dev)return "cn-dev";const rb=m.rankBid||(_RANK_IDS.includes(m.sc||"")?m.sc:"");if(rb==="first10")return "cn-ultra";if(rb==="first50")return "cn-legendary";if(rb==="first100")return "cn-epic";if(rb==="first1000")return "cn-rare";if(m.vfyd||m.lb1)return "cn-legendary";return "";}
function _chatNameBadges(m){
  // Dev: only founding rank badge + DEV — no showcase, no lb1, no verified
  if(m.dev){let h="";if(m.rankBid){const a=ACHS.find(x=>x.id===m.rankBid);if(a)h+=`<span data-tip="${escHtml(a.name)}">${a.ic}</span>`;}h+=`<span class="chat-dev" data-tip="developer · founding father">DEV</span>`;return `<span class="chat-nbadge">${h}</span>`;}
  // Mandatory badges always shown regardless of showcase choice
  const mandatory=new Set();
  let mHtml="";
  const rb=m.rankBid||(_RANK_IDS.includes(m.sc||"")?m.sc:null);
  if(rb){const a=ACHS.find(x=>x.id===rb);if(a){mandatory.add(rb);mHtml+=`<span data-tip="${escHtml(a.name)}">${a.ic}</span>`;}}
  if(m.vfyd){mandatory.add("vfyd");mHtml+=`<span data-tip="verified by dev">⚡</span>`;}
  if(m.lb1)mHtml+=`<span data-tip="leaderboard #1">👑</span>`;
  let scHtml="";
  if(m.sc&&!mandatory.has(m.sc)){const a=ACHS.find(x=>x.id===m.sc);if(a)scHtml=`<span data-tip="${escHtml(a.name)}">${a.ic}</span>`;}
  const s=scHtml+mHtml;
  return s?`<span class="chat-nbadge">${s}</span>`:"";
}
function renderChat(msgs){const box=$("chatMsgs");if(!box)return;const atBottom=box.scrollHeight-box.scrollTop-box.clientHeight<60;if(!msgs||!msgs.length){box.innerHTML='<div class="chat-empty">no messages yet — say hi!</div>';return;}box.innerHTML=msgs.slice(-40).map(m=>{const mine=m.userId===userId;const ago=Date.now()-m.ts;const ts=ago<60000?Math.round(ago/1000)+"s":Math.round(ago/60000)+"m";const nc=_chatNameClass(m);const clickable=!!(m.userId&&m.userId!==userId);const ua=clickable?` data-tuid="${escHtml(m.userId)}" data-tname="${escHtml(m.u)}" data-tdev="${m.dev?'1':''}"`:"";const chatRace=(m.m||"").match(/🏁 race invite · code: ([A-Z0-9]{4,8})/);if(chatRace){const rc=chatRace[1];const jb=!mine?'<button class="btn sm" style="margin-left:auto;flex-shrink:0" onclick="joinLiveRoom(\''+escHtml(rc)+'\')">join →</button>':"";return`<div class="chat-msg${mine?" chat-own":""}"><div class="chat-bubble"><span class="chat-user${nc?" "+nc:""}"${ua}${clickable?' style="cursor:pointer"':''}>${escHtml(censorText(m.u))}${_chatNameBadges(m)}</span><div class="dm-race-invite"><span class="chat-text">${escHtml(censorText(m.m))}</span>`+jb+`</div></div><span class="chat-time">${ts}</span></div>`;}return`<div class="chat-msg${mine?" chat-own":""}"><div class="chat-bubble"><span class="chat-user${nc?" "+nc:""}"${ua}${clickable?' style="cursor:pointer"':''}>${escHtml(censorText(m.u))}${_chatNameBadges(m)}</span><span class="chat-text">${escHtml(censorText(m.m))}</span></div><span class="chat-time">${ts}</span></div>`;}).join("");if(atBottom)box.scrollTop=box.scrollHeight;}
async function sendChatMsg(){const inp=$("chatInput");const raw=(inp.value||"").trim();if(!devMode&&raw.length>20){toast("max 20 characters");return;}const msg=censorText(raw.slice(0,devMode?140:20));if(!msg)return;if(!(window.requireGoogle&&window.requireGoogle("chat with others")))return;const now=Date.now();if(now-chatLastSent<2000){toast("slow down");return;}chatLastSent=now;inp.value="";try{const tok=getUtok();const r=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json","X-User-Token":tok},body:JSON.stringify({userId,u:censorText((userName||"anon").slice(0,16)),m:msg,sc:showcaseBadge||null,rankBid:(_RANK_IDS.find(bid=>unlocked.includes(bid))||rankBadgeId(stats.userRank)||null),vfyd:!!(verifiedMap&&verifiedMap[userId]===1),dev:!!(verifiedMap&&verifiedMap[userId]===2),lb1:unlocked.includes("overlord")||unlocked.includes("daychamp"),ds:_ds||""})});if(r.status===401){window.requireGoogle&&window.requireGoogle("chat with others");return;}if(r.status===429){const d=await r.json().catch(()=>({}));if(d.slowMode){const wait=Math.max(1,Math.ceil((d.waitMs||5000)/1000));toast("slow mode · wait "+wait+"s"+(d.premium?"":" (premium: 2s wait)"));return;}const secs=d.timeout?Math.ceil((d.timeout-Date.now())/1000):60;toast("you are timed out for "+secs+"s");return;}if(r.status===403){const d=await r.json().catch(()=>({}));if(d.terminated){showTerminatedPopup();return;}if(d.moderated){showModWarning({scope:'chat',action:d.action,reason:d.reason,label:d.label,until:d.until,strike:d.strike,aiReasoning:d.aiReasoning});return;}if(d.chatbanned){if(d.autoModerated){showModWarning({scope:'chat',action:'ban',reason:d.reason||'inappropriate content',until:d.until,aiReasoning:d.aiReasoning});return;}if(d.until){const dt=new Date(d.until);toast("banned from chat until "+dt.toLocaleString());}else toast("you are permanently banned from chat");return;}toast("couldn't send");return;}if(!r.ok){toast("couldn't send");return;}pollChat();}catch(e){toast("couldn't send");}}
/* ===== chat tabs / DMs ===== */
function switchChatTab(tab){chatActiveTab=tab;["global","dms","friends","devsRoom"].forEach(t=>{const id="chatTab"+t[0].toUpperCase()+t.slice(1);const b=$(id);if(b)b.classList.toggle("on",t===tab);const p=$("chatPane"+t[0].toUpperCase()+t.slice(1));if(p)p.style.display=t===tab?"flex":"none";});if(tab==="dms")fetchDMInbox();if(tab==="friends")renderChatFriends();if(tab==="devsRoom")pollDevChat();}
async function fetchDMInbox(){if(!userId)return;try{const r=await fetch("/api/dm?userId="+encodeURIComponent(userId),{headers:{'X-User-Token':getUtok()}});if(!r.ok)return;const d=await r.json();dmInboxData=d;(d.requests||[]).forEach(rq=>{if(rq.fromId&&rq.fromName)_dmNameCache[rq.fromId]=rq.fromName;});const nreq=(d.requests||[]).length;const badge=$("dmBadge");if(badge){badge.textContent=nreq||"";badge.style.display=nreq?"":"none";}renderDMs();}catch(e){}}
function renderDMs(){const reqEl=$("dmRequests"),convEl=$("dmConvos");if(!reqEl||!convEl)return;const reqs=dmInboxData.requests||[];const convIds=dmInboxData.convIds||[];reqEl.innerHTML=reqs.length?reqs.map(r=>`<div class="dm-req-card"><div class="dm-req-from">${escHtml(censorText(r.fromName||"anon"))}</div><div class="dm-req-msg">${escHtml(censorText(r.msg||""))}</div><div class="dm-req-actions"><button class="dm-req-accept" data-from="${escHtml(r.fromId)}">accept</button><button class="dm-req-decline" data-from="${escHtml(r.fromId)}">decline</button></div></div>`).join(""):'<div class="chat-empty">no pending requests</div>';reqEl.querySelectorAll(".dm-req-accept").forEach(b=>b.onclick=()=>acceptDMReq(b.dataset.from));reqEl.querySelectorAll(".dm-req-decline").forEach(b=>b.onclick=()=>declineDMReq(b.dataset.from));convEl.innerHTML=convIds.length?convIds.map(pid=>{const f=friends.find(x=>x.id===pid);const name=f?f.name:(_dmNameCache[pid]||pid.slice(0,8)+"…");return`<div class="dm-convo-row" data-pid="${escHtml(pid)}"><div class="dm-convo-info"><div class="dm-convo-row-name">${escHtml(name)}</div><div class="dm-convo-preview">tap to open</div></div><span style="color:var(--sub);font-size:14px">›</span></div>`;}).join(""):'<div class="chat-empty">no conversations yet</div>';convEl.querySelectorAll(".dm-convo-row").forEach(row=>row.onclick=()=>{const pid=row.dataset.pid;const f=friends.find(x=>x.id===pid);openDMConvo(pid,f?f.name:(_dmNameCache[pid]||pid.slice(0,8)+"…"));});}
async function openDMConvo(partnerId,partnerName){dmConvoOpen=partnerId;if(partnerName&&!partnerName.endsWith("…"))_dmNameCache[partnerId]=partnerName;const nt=$("dmConvoName");if(nt)nt.textContent=partnerName||partnerId.slice(0,8)+"…";const inbox=$("dmInbox"),view=$("dmConvoView");if(inbox)inbox.style.display="none";if(view)view.style.display="flex";const convId=[userId,partnerId].sort().join(":");try{const r=await fetch("/api/dm?conv="+encodeURIComponent(convId)+"&userId="+encodeURIComponent(userId),{headers:{'X-User-Token':getUtok()}});const d=r.ok?await r.json():{messages:[]};renderDMConvo(d.messages||[]);}catch(e){renderDMConvo([]);}}
function closeDMConvo(){dmConvoOpen=null;const inbox=$("dmInbox"),view=$("dmConvoView");if(inbox)inbox.style.display="";if(view)view.style.display="none";}
function renderDMConvo(msgs){const box=$("dmMsgs");if(!box)return;if(msgs.length>0&&dmConvoOpen)delete _dmPendingRequests[dmConvoOpen];if(!msgs.length){const pnd=dmConvoOpen&&_dmPendingRequests[dmConvoOpen];if(pnd){box.innerHTML='<div class="chat-msg chat-own"><div class="chat-bubble"><span class="chat-user cn-own">'+escHtml(censorText(userName||"anon"))+'</span><span class="chat-text">'+escHtml(censorText(pnd.msg))+'</span></div><span class="chat-time">pending</span></div><div class="chat-empty" style="font-size:11px;margin-top:8px;color:var(--sub2)">waiting for them to accept your request</div>';box.scrollTop=box.scrollHeight;return;}box.innerHTML='<div class="chat-empty">no messages yet</div>';return;}box.innerHTML=msgs.map(m=>{const mine=m.fromId===userId;const ago=Date.now()-m.ts;const ts=ago<60000?Math.round(ago/1000)+"s":Math.round(ago/60000)+"m";const rawMsg=m.msg||"";const rm=rawMsg.match(/^⚡race:([A-Z0-9]{4,8})$/);if(rm){const rc=rm[1];const jb=!mine?'<button class="btn sm" onclick="joinLiveRoom(\''+escHtml(rc)+'\')">join →</button>':"";return`<div class="chat-msg${mine?" chat-own":""}"><div class="chat-bubble"><span class="chat-user${mine?" cn-own":""}">${escHtml(censorText(m.fromName||"anon"))}</span><div class="dm-race-invite"><span>⚡ race invite · code: <b>${escHtml(rc)}</b></span>`+jb+`</div></div><span class="chat-time">${ts}</span></div>`;}return`<div class="chat-msg${mine?" chat-own":""}"><div class="chat-bubble"><span class="chat-user${mine?" cn-own":""}">${escHtml(censorText(m.fromName||"anon"))}</span><span class="chat-text">${escHtml(censorText(rawMsg))}</span></div><span class="chat-time">${ts}</span></div>`;}).join("");box.scrollTop=box.scrollHeight;}
async function sendDMMsg(){if(!dmConvoOpen||!userId)return;const inp=$("dmInput");const msg=(inp.value||"").trim();if(!msg)return;if(!(window.requireGoogle&&window.requireGoogle("send DMs")))return;const now=Date.now();if(now-dmLastSent<1500){toast("slow down");return;}dmLastSent=now;const isF=isFriend(dmConvoOpen);const isDev=!!(verifiedMap&&verifiedMap[userId]===2);try{const _dt=getUtok();const r=await fetch("/api/dm",{method:"POST",headers:{"Content-Type":"application/json","X-User-Token":_dt},body:JSON.stringify({fromId:userId,fromName:censorText(userName||"anon").slice(0,20),toId:dmConvoOpen,msg,isFriend:isF,fromDev:isDev})});if(r.status===401){window.requireGoogle&&window.requireGoogle("send DMs");return;}if(r.status===429){const d=await r.json().catch(()=>({}));if(d.slowMode){const wait=Math.max(1,Math.ceil((d.waitMs||5000)/1000));toast("slow mode · wait "+wait+"s"+(d.premium?"":" (premium: 2s wait)"));return;}toast("slow down");return;}if(r.status===403){const d=await r.json().catch(()=>({}));if(d.moderated){showModWarning({scope:'dm',action:d.action,reason:d.reason,label:d.label,until:d.until,strike:d.strike,aiReasoning:d.aiReasoning});return;}if(d.dmbanned){if(d.autoModerated){showModWarning({scope:'dm',action:'ban',reason:d.reason||'inappropriate content',until:d.until,aiReasoning:d.aiReasoning});return;}toast(d.until?"DMs locked until "+new Date(d.until).toLocaleString():"you are banned from sending DMs");return;}if(d.error==='dev_no_dms'){toast("devs can't receive DMs");return;}toast("couldn't send");return;}const d=await r.json().catch(()=>({}));if(d.already){toast("user has to accept your DM request first");return;}inp.value="";if(d.type==="requested"){_dmPendingRequests[dmConvoOpen]={msg,ts:Date.now()};renderDMConvo([]);return;}if(!r.ok){toast("couldn't send");return;}const convId=[userId,dmConvoOpen].sort().join(":");const rv=await fetch("/api/dm?conv="+encodeURIComponent(convId)+"&userId="+encodeURIComponent(userId),{headers:{'X-User-Token':_dt}});const dd=rv.ok?await rv.json():{messages:[]};renderDMConvo(dd.messages||[]);}catch(e){toast("couldn't send");}}
async function acceptDMReq(fromId){if(!fromId||!userId)return;const req=dmInboxData.requests.find(r=>r.fromId===fromId);const name=req?req.fromName:fromId.slice(0,8)+"…";if(name&&!name.endsWith("…"))_dmNameCache[fromId]=name;try{const r=await fetch("/api/dm?accept=1",{method:"POST",headers:{"Content-Type":"application/json","X-User-Token":getUtok()},body:JSON.stringify({userId,fromId})});if(r.ok){toast("accepted!");await fetchDMInbox();openDMConvo(fromId,name);}else toast("error accepting");}catch(e){toast("error");}}
async function declineDMReq(fromId){if(!fromId||!userId)return;try{await fetch("/api/dm?decline=1",{method:"POST",headers:{"Content-Type":"application/json","X-User-Token":getUtok()},body:JSON.stringify({userId,fromId})});await fetchDMInbox();}catch(e){}}
function renderChatFriends(){const el=$("chatFriendsList");if(!el)return;if(!friends||!friends.length){el.innerHTML='<div class="chat-empty">no friends yet</div>';return;}el.innerHTML=friends.map(f=>`<div class="chat-friend-row"><span class="chat-friend-name">${escHtml(f.name||f.id.slice(0,8)+"…")}${f.dev?'<span style="font-size:10px;color:var(--accent);margin-left:4px">DEV</span>':''}</span><div style="display:flex;gap:4px"><button class="chat-friend-dm" data-fid="${escHtml(f.id)}" data-fn="${escHtml(f.name||"")}">DM</button><button class="chat-friend-race" data-fid="${escHtml(f.id)}">race</button></div></div>`).join("");el.querySelectorAll(".chat-friend-dm").forEach(b=>b.onclick=()=>startFriendDM(b.dataset.fid,b.dataset.fn));el.querySelectorAll(".chat-friend-race").forEach(b=>b.onclick=()=>{if(lr&&lr.code)sendRaceInviteDM(b.dataset.fid);else{toast("create a race room first");openRace();}});}
function startFriendDM(friendId,friendName){if(!(window.requireGoogle&&window.requireGoogle("DM friends")))return;switchChatTab("dms");openDMConvo(friendId,friendName);}
/* ===== dev chat room ===== */
let _devChatIv=null,_devChatLastCount=0;
// Client mirrors the server gate: owner OR sub-dev (_devCreds with token) OR
// verified-badge dev. Server enforces independently.
function isUserDev(){
  if(verifiedMap&&verifiedMap[userId]===2)return true;
  if(_devCreds&&(_devCreds.isOwner!==false||_devCreds.token))return true;
  return false;
}
async function updateDevChatTabVisibility(){
  const t=$("chatTabDevsRoom");if(!t)return;
  // Quick local heuristic first so the tab appears instantly for obvious cases
  if(isUserDev()){t.style.display="";}
  // Then ask the server — covers the owner case where verifiedMap+_devCreds
  // both miss but OWNER_UID env / KV owner is set, and corrects false positives.
  const tok=getUtok();if(!userId||!tok){t.style.display=isUserDev()?"":"none";return;}
  try{
    const r=await fetch("/api/chat?dev=1&uid="+encodeURIComponent(userId),{headers:{"X-User-Token":tok}});
    t.style.display=r.ok?"":"none";
  }catch(e){t.style.display=isUserDev()?"":"none";}
}
async function pollDevChat(){
  if(!isUserDev())return;
  const tok=getUtok();
  if(!tok){const box=$("devChatMsgs");if(box)box.innerHTML='<div class="chat-empty">sign in with Google to use dev chat</div>';return;}
  try{
    const r=await fetch("/api/chat?dev=1&uid="+encodeURIComponent(userId),{headers:{"X-User-Token":tok}});
    if(r.status===403){const box=$("devChatMsgs");if(box)box.innerHTML='<div class="chat-empty">server didn\'t recognise you as a dev — try reloading. If it persists, the owner needs to grant you a dev badge.</div>';return;}
    if(!r.ok)return;
    const msgs=await r.json();
    renderDevChat(Array.isArray(msgs)?msgs:[]);
    _devChatLastCount=msgs.length;
  }catch(e){}
}
function renderDevChat(msgs){const box=$("devChatMsgs");if(!box)return;const atBottom=box.scrollHeight-box.scrollTop-box.clientHeight<60;if(!msgs||!msgs.length){box.innerHTML='<div class="chat-empty">dev chat — be the first to say hi</div>';return;}box.innerHTML=msgs.slice(-50).map(m=>{const mine=m.userId===userId;const ago=Date.now()-m.ts;const ts=ago<60000?Math.round(ago/1000)+"s":Math.round(ago/60000)+"m";return`<div class="chat-msg${mine?" chat-own":""}"><div class="chat-bubble"><span class="chat-user" style="color:#00ffc8">${escHtml(censorText(m.u||"dev"))}</span><span class="chat-text">${escHtml(censorText(m.m||""))}</span></div><span class="chat-time">${ts}</span></div>`;}).join("");if(atBottom)box.scrollTop=box.scrollHeight;}
async function sendDevChatMsg(){
  if(!isUserDev())return;
  const inp=$("devChatInput");const msg=(inp.value||"").trim();if(!msg)return;
  const tok=getUtok();
  if(!tok){toast("sign in with Google to use dev chat");return;}
  try{
    const r=await fetch("/api/chat?dev=1",{method:"POST",headers:{"Content-Type":"application/json","X-User-Token":tok},body:JSON.stringify({userId,u:censorText((userName||"dev").slice(0,20)),m:msg})});
    if(r.status===401){toast("session expired — reload to sign in again");return;}
    if(r.status===403){const d=await r.json().catch(()=>({}));toast(d.error==='not_dev'?"server didn't recognise you as a dev — reload":"forbidden");return;}
    if(!r.ok){const d=await r.json().catch(()=>({}));toast("couldn't send"+(d.error?": "+d.error:""));return;}
    inp.value="";pollDevChat();
  }catch(e){toast("couldn't send (network)");}
}
/* ===== details modal ===== */
function openDetails(){modalOpen=true;$("detailsModal").classList.add("show");renderDetails();}
function renderDetails(){const fa={};FINGER_NAMES.forEach(f=>fa[f]={c:0,w:0});for(const ch in t.keyStats){const f=FINGER[ch];if(f){fa[f].c+=t.keyStats[ch].c;fa[f].w+=t.keyStats[ch].w;}}
  let fh="";for(const f of FINGER_NAMES){const o=fa[f],u=o.c+o.w,acc=u?Math.round(o.c/u*100):null;fh+=`<div class="fg-row"><span class="fg-l">${f}</span><div class="fg-bar"><div style="width:${acc==null?0:acc}%;background:${acc==null?"var(--sub)":lerpC(THEMES[cfg.theme].accent,"#e8615c",Math.min(1,(100-acc)/60))}"></div></div><span class="fg-v">${acc==null?"—":acc+"%"}</span><span class="fg-u">${u||""}</span></div>`;}$("fingerStats").innerHTML=fh;
  const N=Math.min(t.wordIndex,t.words.length);let segs=[],cur=[];const punct=t.words.slice(0,N).some(w=>/[.?!]$/.test(w));
  for(let i=0;i<N;i++){cur.push(i);if(punct?/[.?!]$/.test(t.words[i]):cur.length>=10){segs.push(cur);cur=[];}}if(cur.length)segs.push(cur);
  if(!segs.length){$("sentStats").innerHTML='<div class="lb-empty" style="padding:14px 0">not enough typed to break down</div>';return;}
  let sh="";segs.forEach((seg,si)=>{let c=0,tot=0,txt="";for(const i of seg){const w=t.words[i],ty=t.typed[i]||"";for(let j=0;j<w.length;j++){tot++;if(ty[j]===w[j])c++;}txt+=w+" ";}const acc=tot?Math.round(c/tot*100):100;const col=lerpC(THEMES[cfg.theme].accent,"#e8615c",Math.min(1,(100-acc)/50));
    sh+=`<div class="sent-row"><span class="sent-txt">${punct?escHtml(txt.trim()):("part "+(si+1)+" · "+escHtml(txt.trim()))}</span><span class="sent-acc" style="color:${col}">${acc}%</span></div>`;});$("sentStats").innerHTML=sh;}
/* ===== new / reset / daily ===== */
function newTest(repeat){_log("initializing test");
  if(!isPremium&&cfg.timeSel>120)cfg.timeSel=120;
  if(!isPremium&&cfg.wordsSel>100)cfg.wordsSel=100;
  let words;
  if(dailyActive){words=genSeeded(50,+dayKey());}
  else if(race.active){words=race.words.slice();}
  else if(repeat&&t){words=t.words.slice();}
  else if(cfg.mode==="time")words=genWords(Math.max(60,cfg.timeSel*4));
  else if(cfg.mode==="words")words=genWords(cfg.wordsSel);
  else if(cfg.mode==="zen")words=genWords(60);
  else if(cfg.mode==="quote"){if(cfg.repeatQuote&&!repeat&&_lastQuoteWords&&_lastQuoteWords.length)words=_lastQuoteWords.slice();else{words=pickQuote(cfg.quoteSel);_lastQuoteWords=words.slice();}}
  else if(cfg.mode==="code"){const p=CODE.filter(c=>c.lang===cfg.codeSel);words=rand(p.length?p:CODE).w.split(/\s+/);}
  else if(cfg.mode==="custom"){if(!cfg.customText){openCustom();return;}words=cfg.customText.split(/\s+/).slice(0,140);}
  else if(cfg.mode==="essay"){if(!cfg.customText){openEssayModal();return;}words=cfg.customText.split(/\s+/).slice(0,500);}
  if(!dailyActive&&!race.active&&!repeat)words=applyFunbox(words); // fun box transform (premium); skip daily/race for fairness, repeat keeps existing words
  if(t&&t.interval)clearInterval(t.interval);if(t&&t.sampler)clearInterval(t.sampler);cancelAnimationFrame(race.raf);
  t=blankTest(words);document.body.classList.remove("testing","typing","finished","blurme");document.documentElement.style.setProperty("--energy",0);
  const qa=$("quoteAttr");if(qa){if(cfg.mode==="quote"&&currentQuoteAttr){qa.textContent="— "+currentQuoteAttr;qa.classList.add("show");}else{qa.textContent="";qa.classList.remove("show");}}
  $("lobby").classList.remove("show");$("results").classList.remove("show");$("testScreen").style.display="block";$("testScreen").classList.remove("leaving");$("livebar").style.opacity="";liveWpmEl.textContent="0";
  if(race.active){$("rbYou").style.width="0";$("rbGhost").style.width="0";$("rbYouWpm").textContent="0";$("rbGhostWpm").textContent="0";if(lr){lr.dispPos=0;lr.oppTarget=0;}}
  liveCountEl.textContent=(cfg.mode==="time"&&!dailyActive&&!race.active)?cfg.timeSel:cfg.mode==="zen"?"0:00 · 0 words":"0/"+words.length;renderAll();}
function startDaily(){clearLive();dailyActive=true;race.active=false;document.body.classList.remove("racing");cfg.mode="daily";document.querySelectorAll("[data-mode]").forEach(x=>x.classList.remove("on"));renderAmounts();newTest();toast("today's challenge — same words for everyone!");}
function clearSpecial(){dailyActive=false;clearLive();if(race.active){race.active=false;race.live=false;document.body.classList.remove("racing");try{window.history.replaceState(null,"",location.pathname);}catch(e){location.hash="";}}}
/* ===== custom ===== */
function openCustom(){
  if(googleSignedIn&&!localStorage.getItem('_customSeen')){
    localStorage.setItem('_customSeen','1');
    const bg=document.createElement('div');bg.style.cssText='position:fixed;inset:0;z-index:60;display:grid;place-items:center;background:rgba(6,7,9,.8);backdrop-filter:blur(5px)';
    bg.innerHTML=`<div style="background:var(--bg2);border:1px solid var(--panel-line);border-radius:16px;padding:24px 28px;max-width:360px;width:90%;box-shadow:0 30px 80px -30px #000"><div style="font-family:var(--disp);font-weight:700;font-size:18px;margin-bottom:10px">custom text mode</div><div style="font-size:13px;color:var(--sub2);line-height:1.65;margin-bottom:18px">scores here are <b style="color:var(--text)">not counted</b> toward the leaderboard, personal best, or stats. it's a free practice space — type anything you like.</div><button class="btn sm primary" id="_customOk" style="width:100%;padding:11px">got it</button></div>`;
    document.body.appendChild(bg);
    document.getElementById('_customOk').onclick=()=>{bg.remove();modalOpen=true;$('customModal').classList.add('show');$('customInput').value=cfg.customText;setTimeout(()=>$('customInput').focus(),50);};
    return;
  }
  modalOpen=true;$("customModal").classList.add("show");$("customInput").value=cfg.customText;setTimeout(()=>$("customInput").focus(),50);
}
function closeCustom(start){const txt=$("customInput").value.trim();$("customModal").classList.remove("show");modalOpen=false;if(start&&txt){cfg.customText=txt;newTest();}else if(!cfg.customText){cfg.mode=lastMode;document.querySelectorAll("[data-mode]").forEach(x=>x.classList.toggle("on",x.dataset.mode===cfg.mode));renderAmounts();}}
/* ===== theme creator ===== */
function openThemeModal(){modalOpen=true;closePops();$("themeModal").classList.add("show");const _h=$("themeModal").querySelector("h3");if(_h)_h.textContent="create a theme";tcPreview();}
function editTheme(name){const th=customThemes[name];if(!th)return;$("tcName").value=name;$("tcAccent").value=th.accent;$("tcBg").value=th.bg;document.querySelectorAll("#tcMode button").forEach(b=>b.classList.toggle("on",b.dataset.m===(th.light?"light":"dark")));openThemeModal();const _h=$("themeModal").querySelector("h3");if(_h)_h.textContent="edit theme";}
function tcPreview(){const acc=$("tcAccent").value,bg=$("tcBg").value,p=$("tcPreview");p.style.background=bg;p.style.color=acc;p.style.borderColor=acc+"55";}
function saveTheme(){const name=($("tcName").value.trim()||"custom").toLowerCase().replace(/[^a-z0-9]/g,"").slice(0,14)||"custom";const acc=$("tcAccent").value,bg=$("tcBg").value,light=document.querySelector("#tcMode .on").dataset.m==="light";const rgb=hx(acc);const bg2=lerpC(bg,"#ffffff",0.05);
  const accL=acc.toLowerCase(),bgL=bg.toLowerCase();
  for(const[k,v]of Object.entries(THEMES)){if(customThemes[k])continue;if((v.premium||v.exclusive)&&v.accent.toLowerCase()===accL&&v.bg.toLowerCase()===bgL){toast("🔒 these colors are reserved for "+(v.exclusive?"exclusive":"premium")+" themes");return;}}
  THEMES[name]={accent:acc,rgb:rgb[0]+","+rgb[1]+","+rgb[2],bg:bg,bg2:bg2,light:light};customThemes[name]=THEMES[name];save();buildPopovers();applyTheme(name);$("themeModal").classList.remove("show");modalOpen=false;toast('theme "'+name+'" saved');}
function deleteTheme(name){delete THEMES[name];delete customThemes[name];if(cfg.theme===name)applyTheme("ice");save();buildPopovers();}
async function sendRaceInviteDM(targetId){if(!lr||!lr.code||!userId)return;try{const r=await fetch("/api/dm",{method:"POST",headers:{"Content-Type":"application/json","X-User-Token":getUtok()},body:JSON.stringify({fromId:userId,fromName:userName,toId:targetId,msg:"⚡race:"+lr.code,isFriend:isFriend(targetId),fromDev:!!(verifiedMap&&verifiedMap[userId]===2)})});if(r.ok)toast("race invite sent!");else toast("couldn't send invite");}catch(e){toast("error");}}
async function postRaceToChat(){if(!lr||!lr.code)return;const msg="🏁 race invite · code: "+lr.code+" ("+lr.label+")";const now=Date.now();if(now-chatLastSent<2000){toast("slow down");return;}chatLastSent=now;try{const r=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({userId,u:censorText((userName||"anon").slice(0,16)),m:msg,sc:showcaseBadge||null,rankBid:(_RANK_IDS.find(bid=>unlocked.includes(bid))||rankBadgeId(stats.userRank)||null),vfyd:!!(verifiedMap&&verifiedMap[userId]===1),dev:!!(verifiedMap&&verifiedMap[userId]===2),lb1:unlocked.includes("overlord")||unlocked.includes("daychamp"),ds:_ds||""})});if(r.ok){toast("shared to chat!");pollChat();}else toast("couldn't share");}catch(e){toast("error");}}
/* ===== live race ===== */
let raceType="words25",raceCountdownSecs=3,racePrivate=false,racePremiumOnly=false,raceFunbox="off";
function _raceNumWords(n){const out=[];for(let i=0;i<n;i++){const len=1+Math.floor(Math.random()*4);let s="";for(let k=0;k<len;k++)s+=Math.floor(Math.random()*10);out.push(s);}return out;}
function openRace(){modalOpen=true;closePops();
  $("raceNote").innerHTML="Pick a type, create a room, and share the <b>code</b> — or join an open room from the list below. You both type the exact same text at the same time; first to finish wins.";
  const sw=$("racePrivateSwitch");sw.className="switch"+(racePrivate?" on":"");
  sw.onclick=()=>{racePrivate=!racePrivate;sw.className="switch"+(racePrivate?" on":"");$("racePassWrap").style.display=racePrivate?"":"none";};
  // premium-only toggle — only offered to premium hosts
  const pcol=$("racePremiumCol");if(pcol)pcol.style.display=isPremium?"":"none";if(!isPremium)racePremiumOnly=false;
  const psw=$("racePremiumSwitch");if(psw){psw.className="switch"+(racePremiumOnly?" on":"");psw.onclick=()=>{racePremiumOnly=!racePremiumOnly;psw.className="switch"+(racePremiumOnly?" on":"");};}
  buildRaceFunboxSeg();
  $("raceCountdownSeg").querySelectorAll("button").forEach(b=>{b.classList.toggle("on",+b.dataset.cd===raceCountdownSecs);b.onclick=()=>{raceCountdownSecs=+b.dataset.cd;$("raceCountdownSeg").querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));};});
  $("raceModal").classList.add("show");
  startRaceBrowser();}
function buildRaceFunboxSeg(){const el=$("raceFunboxSeg");if(!el)return;el.innerHTML=Object.keys(FUNBOX).map(k=>{const prem=k!=="off"&&!isPremium;return`<button data-fb="${k}" class="${k===raceFunbox?"on":""}${prem?" prem-opt":""}">${prem?"⭐ ":""}${FUNBOX[k].label}</button>`;}).join("");
  el.querySelectorAll("[data-fb]").forEach(b=>b.onclick=()=>{const v=b.dataset.fb;if(v!=="off"&&!isPremium){toast("⭐ Fun box races are a Premium feature");openPremiumModal();return;}raceFunbox=v;el.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));});}
let _raceBrowserIv=null;
function startRaceBrowser(){clearInterval(_raceBrowserIv);raceBrowserPoll();_raceBrowserIv=setInterval(raceBrowserPoll,3000);}
function stopRaceBrowser(){clearInterval(_raceBrowserIv);_raceBrowserIv=null;}
async function raceBrowserPoll(){const el=$("raceBrowserList");if(!el||!$("raceModal").classList.contains("show")){stopRaceBrowser();return;}
  let rooms=[];try{const r=await fetch("/api/race-control?browse=1");const d=await r.json();rooms=(d&&d.ok&&Array.isArray(d.rooms))?d.rooms:[];}catch(e){}
  rooms=rooms.filter(r=>r&&r.code&&r.code!==(lr&&lr.code));
  // dev-hosted rooms pinned to the top
  rooms.sort((a,b)=>{const da=verifiedMap[a.hostId]===2?1:0,db=verifiedMap[b.hostId]===2?1:0;return db-da;});
  if(!rooms.length){el.innerHTML='<div class="pr-empty">no open rooms right now — create one above ↑</div>';return;}
  el.innerHTML=rooms.slice(0,40).map(r=>{const isDev=verifiedMap[r.hostId]===2;const full=r.players>=r.maxP;
    return`<div class="pr-row${isDev?" pr-dev":""}"><div class="pr-info"><span class="pr-code">${escHtml(r.code)}</span><span class="pr-meta">${escHtml(r.label)} · ${r.players}/${r.maxP}${r.premiumOnly?' · <span class="pr-prem">★ premium</span>':''} · ${escHtml(r.hostName||"host")}${vb(r.hostId)}</span></div><button class="btn sm pr-join" data-code="${escHtml(r.code)}"${full?" disabled":""}>${full?"full":"join →"}</button></div>`;}).join("");
  el.querySelectorAll(".pr-join").forEach(b=>b.onclick=()=>{if(b.disabled)return;joinLiveRoom(b.dataset.code);});}
function raceWordsFor(type){
  if(type==="quote")return rand(QUOTES).w.split(/\s+/);
  if(type==="code"){const c=CODE.filter(x=>x);return rand(c).w.split(/\s+/);}
  if(type==="numbers")return _raceNumWords(30);
  if(type==="words100")return plainWords(100);
  if(type==="words50")return plainWords(50);
  return plainWords(25);}
function raceLabelFor(type){const m={words25:"25 words",words50:"50 words",words100:"100 words",quote:"quote",code:"code",numbers:"numbers"};return m[type]||"25 words";}
async function createLiveRoom(){if(!isPremium&&sessionRaceCount>=2){toast("⭐ 2 races used — upgrade to Premium for unlimited races");openPremiumModal();closeModal("raceModal");return;}setName(userName);const code=randCode(4);
  // funbox is premium-gated to SET; the transform is applied ONCE here and the literal
  // result is stored, so every joiner (premium or not) renders byte-identical text.
  let words=raceWordsFor(raceType);
  const fb=(isPremium&&raceFunbox&&raceFunbox!=="off"&&FUNBOX[raceFunbox]&&FUNBOX[raceFunbox].t)?raceFunbox:"off";
  if(fb!=="off")words=words.map(w=>w?FUNBOX[fb].t(w):w);
  const maxP=Math.min(8,Math.max(2,+($("raceMaxP")?$("raceMaxP").value:2)||2));
  const isPriv=!!racePrivate;
  const pass=isPriv?(($("racePassInput")?$("racePassInput").value.trim():"")||"").slice(0,24):"";
  const premiumOnly=!!(isPremium&&racePremiumOnly);
  const meta={w:words.join(" "),label:raceLabelFor(raceType),hostId:userId,hostName:userName,started:false,ts:Date.now(),maxP,countdown:raceCountdownSecs,private:isPriv,premiumOnly,funbox:fb};
  await setShared("race:"+code,meta);
  if(isPriv&&pass){try{await fetch("/api/race-control?setpass=1",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code,pass})});}catch(e){}}
  if(!isPriv){try{await fetch("/api/race-control?announce=1",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code,players:1})});}catch(e){}}
  closeModal("raceModal");enterLobby(code,words,raceLabelFor(raceType),"host",meta);
  await setShared("race:"+code+":p:"+userId,{name:userName,role:"host",pos:0,wpm:0,done:false,ts:Date.now()});}
async function joinLiveRoom(raw){if(!isPremium&&sessionRaceCount>=2){toast("⭐ 2 races used — upgrade to Premium for unlimited races");openPremiumModal();if($("raceModal").classList.contains("show"))closeModal("raceModal");return false;}let code=(raw||"").trim();if(!code)return false;if(code.indexOf("#race=")>=0)code=code.split("#race=")[1];code=code.toUpperCase().replace(/[^A-Z0-9]/g,"");if(!code)return false;
  // All gating (private password, premium-only, kick list, capacity) is enforced server-side.
  const pass=$("joinPassInput")?$("joinPassInput").value.trim():"";
  let d;try{const r=await fetch("/api/race-control?join=1",{method:"POST",headers:{"Content-Type":"application/json","X-User-Token":getUtok()},body:JSON.stringify({code,userId,pass})});d=await r.json().catch(()=>({}));}catch(e){toast("couldn't reach the room");return false;}
  if(!d||!d.ok){
    if(d&&d.error==="password_required"){$("joinPassWrap").style.display="";if($("joinPassInput"))$("joinPassInput").focus();toast("this room requires a password");return false;}
    if(d&&d.error==="wrong_password"){$("joinPassWrap").style.display="";if($("joinPassInput"))$("joinPassInput").focus();toast("wrong password");return false;}
    if(d&&d.error==="premium_only"){toast("⭐ premium-only room — upgrade to join");openPremiumModal();return false;}
    if(d&&d.error==="kicked"){toast("you were removed from this room");return false;}
    if(d&&d.error==="full"){toast("room is full");return false;}
    if(d&&d.error==="too_many_attempts"){toast("too many join attempts — wait a moment");return false;}
    toast("room "+code+" not found");return false;
  }
  setName($("raceName")?$("raceName").value:userName);closeModal("raceModal");
  const meta={w:d.words,label:d.label,maxP:d.maxP,countdown:d.countdown,funbox:d.funbox,hostId:d.hostId,hostName:d.hostName,premiumOnly:d.premiumOnly};
  const words=d.words.split(/\s+/);enterLobby(code,words,d.label||"race","guest",meta);
  await setShared("race:"+code+":p:"+userId,{name:userName,role:"guest",pos:0,wpm:0,done:false,ts:Date.now()});return true;}
function enterLobby(code,words,label,role,meta){clearLive();
  lr={code,words,label,role,started:false,oppId:null,oppName:null,oppTarget:0,dispPos:0,oppWpm:0,oppDone:false,oppTime:0,oppFinalWpm:0,oppFinalAcc:null,oppDnf:false,myDone:false,myTime:0,lastElapsed:0,counted:false,players:{},finishedAt:0,verdictShown:false,lobbyIv:null,sendIv:null,pollIv:null,ctlIv:null,lastCtlSeq:0,joinTs:Date.now(),frozen:false,slowed:false,cdTimers:[],maxP:meta?.maxP||null,countdown:meta?.countdown||3,pass:meta?.pass||null,funbox:meta?.funbox||"off",hostId:meta?.hostId||null,premiumOnly:!!(meta&&meta.premiumOnly),private:!!(meta&&meta.private)};
  dailyActive=false;race.active=false;document.body.classList.remove("racing","finished");document.querySelectorAll("[data-mode]").forEach(x=>x.classList.remove("on"));
  $("testScreen").style.display="none";$("results").classList.remove("show");$("lobby").classList.add("show");$("lobbyCode").textContent=code;renderLobby([]);
  // v2.5: 3 rapid initial polls 150ms apart so the other players appear
  // almost instantly instead of after a full 1s cycle.
  lr.lobbyIv=setInterval(lobbyPoll,1000);lobbyPoll();
  setTimeout(()=>{if(lr&&!lr.started)lobbyPoll();},150);
  setTimeout(()=>{if(lr&&!lr.started)lobbyPoll();},350);
  lr.ctlIv=setInterval(ctlPoll,1200);ctlPoll();
  // v2.5: one-time network warning per browser tab session.
  showRaceNetWarn();}
/* ===== race control: host kick + dev "god mode" ===== */
const RACE_DEV_ACTS=[["freeze","❄","freeze"],["slow","🐌","slow them"],["scramble","🔀","scramble their text"],["forcewin","🏆","force win"],["forcefinish","⏭","force finish"]];
function raceCtlButtons(id){const meDev=!!_devCreds;const tgtDev=verifiedMap[id]===2;let h="";
  if(meDev&&!tgtDev)h+='<span class="lp-devctl">'+RACE_DEV_ACTS.map(a=>`<button data-dev="${a[0]}" data-tid="${escHtml(id)}" title="${a[2]}">${a[1]}</button>`).join("")+'</span>';
  if((lr.role==="host"||meDev)&&!tgtDev)h+=`<button class="lp-kick" data-kick="${escHtml(id)}" title="kick">✕</button>`;
  return h;}
function wireRaceCtls(scope){scope.querySelectorAll("[data-kick]").forEach(b=>b.onclick=()=>kickPlayer(b.dataset.kick));scope.querySelectorAll("[data-dev]").forEach(b=>b.onclick=()=>devAction(b.dataset.tid,b.dataset.dev));}
async function kickPlayer(targetId){if(!lr||!targetId)return;try{const r=await fetch("/api/race-control?kick=1",{method:"POST",headers:Object.assign(_dh(1),{"X-User-Token":getUtok()}),body:JSON.stringify({code:lr.code,callerId:userId,targetId})});const d=await r.json().catch(()=>({}));if(d&&d.ok)toast("kicked");else if(d&&d.error==="cannot_kick_dev")toast("can't kick a dev");else toast("kick failed — "+(d&&d.error||"?"));}catch(e){toast("error");}}
async function devAction(targetId,action){if(!lr||!targetId)return;if(!_devCreds){toast("authentication required");return;}try{const r=await fetch("/api/race-control?dev=1",{method:"POST",headers:Object.assign(_dh(1),{"X-User-Token":getUtok()}),body:JSON.stringify({code:lr.code,targetId,action})});const d=await r.json().catch(()=>({}));if(d&&d.ok)toast("⚡ "+action+" → sent");else if(d&&d.error==="cannot_target_dev")toast("not permitted");else toast(action+" failed — "+(d&&d.error||"?"));}catch(e){toast("error");}}
async function ctlPoll(){if(!lr)return;let c;try{c=await getShared("race:"+lr.code+":ctl:"+userId);}catch(e){return;}if(!c||!Array.isArray(c.effects))return;for(const ef of c.effects){if(!ef||(ef.seq||0)<=(lr.lastCtlSeq||0)||(ef.ts||0)<(lr.joinTs||0)-5000)continue;lr.lastCtlSeq=ef.seq;applyCtlEffect(ef);}}
function applyCtlEffect(ef){switch(ef.type){
  case "kick":toast("you were removed from the room"+(ef.by==="dev"?" by a dev":""));exitSpecial();break;
  case "freeze":lr.frozen=true;showFreezeOverlay(true);clearTimeout(lr._frzT);lr._frzT=setTimeout(()=>{if(lr){lr.frozen=false;}showFreezeOverlay(false);},5000);toast("❄ a dev froze you");break;
  case "slow":lr.slowed=true;clearTimeout(lr._slowT);lr._slowT=setTimeout(()=>{if(lr)lr.slowed=false;},8000);toast("🐌 a dev slowed you down");break;
  case "scramble":scrambleUpcoming();toast("🔀 a dev scrambled your words");break;
  case "forcefinish":toast("⏭ a dev ended your race");if(t&&!t.finished&&race.live)finish();break;
  case "forcewin":lr.forcedWin=true;toast("🏆 a dev made you the winner");if(t&&!t.finished&&race.live)finish();else if(lr.verdictShown){lr.verdictShown=false;evalRace();}break;
}}
function showFreezeOverlay(on){let o=document.getElementById("freezeOverlay");if(!o){o=document.createElement("div");o.id="freezeOverlay";o.textContent="❄ FROZEN";document.body.appendChild(o);}o.classList.toggle("show",!!on);}
function scrambleUpcoming(){if(!t||!t.words)return;for(let i=(t.wordIndex||0)+1;i<t.words.length;i++){t.words[i]=t.words[i].split("").sort(()=>Math.random()-0.5).join("");try{syncWord(i);}catch(e){}}}
function renderRaceCtl(){let panel=document.getElementById("raceCtlPanel");const show=race.live&&lr&&(lr.role==="host"||!!_devCreds);
  if(!show){if(panel)panel.remove();return;}
  const others=Object.keys(lr.players||{}).map(id=>({id,name:(lr.players[id]&&lr.players[id].name)||"racer"})).filter(o=>verifiedMap[o.id]!==2);
  const sig=others.map(o=>o.id).join(",")+"|"+(_devCreds?"d":"")+lr.role;
  if(!panel){panel=document.createElement("div");panel.id="raceCtlPanel";document.body.appendChild(panel);}
  if(panel._sig===sig&&panel.childElementCount)return;panel._sig=sig;
  panel.innerHTML='<div class="rc-title">'+(_devCreds?"dev race controls":"host controls")+'</div>'+(others.length?others.map(o=>`<div class="rc-target"><span class="rc-nm">${escHtml(o.name)}</span>${raceCtlButtons(o.id)}</div>`).join(""):'<div style="color:var(--sub2);font-size:11px">no targets</div>');
  wireRaceCtls(panel);}
function renderLobby(players){if(!lr)return;const others=players.filter(p=>p.id!==userId);
  $("lobbySub").innerHTML='share code <b style="color:var(--accent)">'+escHtml(lr.code)+'</b> · '+escHtml(lr.label)+(lr.maxP?' · max '+lr.maxP:'')+(lr.countdown&&lr.countdown!==3?' · '+lr.countdown+'s countdown':'')+(lr.private?' · 🔒 private':'')+(lr.premiumOnly?' · ★ premium':'')+(lr.funbox&&lr.funbox!=="off"?' · 🎲 '+escHtml(lr.funbox):'');
  let ph=`<div class="lp me"><span class="dotpulse"></span>${escHtml(userName)}${vb(userId)}<span class="role">you · ${lr.role}</span></div>`;
  ph+=others.length?others.map(o=>`<div class="lp"><span class="dotpulse"></span>${escHtml(o.name||"opponent")}${vb(o.id)}<span class="role">${escHtml(o.role||"rival")}</span>${raceCtlButtons(o.id)}</div>`).join(""):`<div class="lp-empty">waiting for players to join…</div>`;
  $("lobbyPlayers").innerHTML=ph;const two=others.length>0;$("lobbyStatus").innerHTML=two?"<b>"+(others.length+1)+"</b> in room — ready":"room open";
  let ah=lr.role==="host"?`<button class="btn primary" id="lobbyStart" ${two?"":"disabled"}>${two?"start race →":"waiting for players…"}</button>`:`<div class="btn" style="cursor:default">${two?"waiting for host to start…":"connected — waiting…"}</div>`;
  ah+=`<button class="btn" id="lobbyLeave">leave</button>`;
  if(lr.role==="host")ah+=`<button class="btn sm" id="lobbyShareChat" style="margin-top:6px">📢 share to chat</button>`;
  $("lobbyActions").innerHTML=ah;
  const sb=$("lobbyStart");if(sb)sb.onclick=hostStart;$("lobbyLeave").onclick=()=>exitSpecial();
  if(lr.role==="host"){const sc=$("lobbyShareChat");if(sc)sc.onclick=postRaceToChat;}
  wireRaceCtls($("lobbyPlayers"));
  const mm=$("lobbyMeta");if(mm){if(lr.role==="host"&&friends&&friends.length){mm.innerHTML='<div class="lm-section">invite friends via dm</div>'+friends.slice(0,6).map(f=>`<div class="lm-friend"><span>${escHtml(f.name||f.id.slice(0,8)+"…")}</span><button class="btn sm lm-invite-btn" data-fid="${escHtml(f.id)}">invite</button></div>`).join("");mm.querySelectorAll(".lm-invite-btn").forEach(b=>b.onclick=()=>sendRaceInviteDM(b.dataset.fid));}else mm.innerHTML="";}}
async function lobbyPoll(){if(!lr)return;try{
  // keep my own presence fresh so the host (and everyone) always sees me in the lobby
  if(!lr.myDone)setShared("race:"+lr.code+":p:"+userId,{name:userName,role:lr.role,pos:0,wpm:0,done:false,ts:Date.now()});
  const keys=await store.list("race:"+lr.code+":p:",true);const players=[];for(const k of keys){const p=await getShared(k);if(p)players.push(Object.assign({id:k.split(":p:")[1]},p));}
  const opp=players.find(p=>p.id!==userId);
  if(opp)lr._hadLobbyOpp=true;
  renderLobby(players);
  // v2.5: was 3 polls (3s) → 8 polls (8s) before declaring the room
  // abandoned. The old threshold mistook a single dropped poll for an
  // empty lobby, which (combined with the rate-limit issue fixed in this
  // release) effectively kicked everyone out a few seconds after joining.
  // Also stop auto-clearing the lobbyIv so the user can keep waiting.
  if(lr._hadLobbyOpp&&!opp){lr._lobbyMissCount=(lr._lobbyMissCount||0)+1;if(lr._lobbyMissCount>=8&&!lr._lonelyShown){lr._lonelyShown=true;showAlonePopup();}}else if(opp){lr._lobbyMissCount=0;lr._lonelyShown=false;}
  // host heartbeat (~every 3s): refresh meta TTL + re-announce so the room stays listed while waiting
  if(lr.role==="host"){lr._hb=(lr._hb||0)+1;if(lr._hb%3===1){const m0=await getShared("race:"+lr.code);if(m0&&!m0.started){m0.ts=Date.now();setShared("race:"+lr.code,m0);if(!m0.private)fetch("/api/race-control?announce=1",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code:lr.code,players:players.length})}).catch(()=>{});}}}
  // kicked while in the lobby?
  if(await amIKicked()){toast("you were removed from the room");exitSpecial();return;}
  const meta=await getShared("race:"+lr.code);if(meta&&meta.started&&!lr.started)onStartSignal(meta);}catch(e){}}
async function amIKicked(){try{const k=await getShared("race:"+lr.code+":kicked");return Array.isArray(k)&&k.includes(userId);}catch(e){return false;}}
// v2.5: host writes startAtTs = now + (countdown+1)s. The +1s buffer absorbs
// poll lag (lobbyPoll runs every 1s) so every client converges on the same
// absolute "GO" wall-clock moment instead of each running their own
// countdown from local-detection-time. End-of-countdown jitter drops from
// ~1000ms to ~50ms.
async function hostStart(){if(!lr)return;try{const meta=await getShared("race:"+lr.code)||{};const cd=lr.countdown||3;meta.started=true;meta.startTs=Date.now();meta.startAtTs=Date.now()+(cd+1)*1000;await setShared("race:"+lr.code,meta);onStartSignal(meta);}catch(e){onStartSignal(null);}}
// ── Network warning popup (once per session) ──────────────────────────────
// Shown the first time the user enters any race lobby. Suppressed for the
// rest of the tab session (in-memory flag), so they see it once per visit.
// Includes a quick RTT probe — if their round-trip is > 500ms we surface
// that number so they understand WHY races sometimes desync for them.
let _raceNetWarnShown=false;
async function _measureRTT(){
  // 3 probes against the cheapest GET we have; take the median.
  const samples=[];
  for(let i=0;i<3;i++){
    const t0=performance.now();
    try{await fetch('/api/dev-ping',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}',cache:'no-store'});}catch(e){return null;}
    samples.push(performance.now()-t0);
  }
  samples.sort((a,b)=>a-b);
  return Math.round(samples[1]);
}
async function showRaceNetWarn(){
  if(_raceNetWarnShown)return;
  _raceNetWarnShown=true;
  // Kick off the probe in parallel so the modal opens immediately and the
  // number fills in when ready.
  const rttPromise=_measureRTT().catch(()=>null);
  const el=document.createElement('div');el.className='modal-bg';el.id='raceNetWarn';
  el.innerHTML=`<div class="modal" style="max-width:420px">
    <div class="modal-head"><h3 style="font-size:16px">📡 heads up — real-time race</h3></div>
    <p style="font-size:13px;color:var(--sub2);line-height:1.6;margin-bottom:14px">
      Races stream live progress to every player. Make sure you're on a stable
      network — high latency or disconnects can desync the countdown and the
      progress bars.
    </p>
    <div id="raceNetRtt" style="background:var(--panel);border:1px solid var(--panel-line);border-radius:10px;padding:12px 14px;margin-bottom:18px;font-size:12.5px;color:var(--sub2);font-family:var(--mono)">measuring your connection…</div>
    <div class="modal-actions"><button class="btn primary" id="raceNetOk">got it →</button></div>
  </div>`;
  document.body.appendChild(el);
  requestAnimationFrame(()=>el.classList.add('show'));
  modalOpen=true;
  $('raceNetOk').onclick=()=>{el.remove();modalOpen=false;};
  rttPromise.then(rtt=>{
    const box=$('raceNetRtt');if(!box||!document.body.contains(el))return;
    if(rtt==null){box.innerHTML='<span style="color:var(--sub2)">connection check unavailable</span>';return;}
    const col=rtt>500?'var(--error)':rtt>250?'#e8c278':'#4ade80';
    const label=rtt>500?'⚠ slow — races will likely desync':rtt>250?'⚠ ok-ish — minor jitter possible':'✓ looks good';
    box.innerHTML='<span style="color:var(--sub2)">round-trip latency:</span> <b style="color:'+col+'">'+rtt+' ms</b> &nbsp;·&nbsp; <span style="color:'+col+'">'+label+'</span>';
  });
}
function onStartSignal(meta){if(!lr||lr.started)return;lr.started=true;clearInterval(lr.lobbyIv);
  const total=lr.countdown||3;
  // Prefer the host's absolute go-time. Fallback for legacy clients writing
  // only startTs / nothing: use total seconds from now.
  const goAt=(meta&&typeof meta.startAtTs==='number')?meta.startAtTs:(meta&&typeof meta.startTs==='number'?meta.startTs+total*1000:Date.now()+total*1000);
  const ms=Math.max(150,goAt-Date.now());
  countdownTo(beginLiveRace,ms);}
// Run a numeric countdown over exactly `ms` milliseconds, with steps
// spaced so the final tick lands on goAt. Shorter remaining times get
// abbreviated displays — e.g. a guest who detected start with 1.2s left
// sees "1 → GO" instead of a confusing full "3 → 2 → 1 → GO".
function countdownTo(cb,ms){const cd=$("countdown"),num=$("cdNum");
  cd.classList.add("show");
  // Figure out how many integer steps fit, capped at the configured total.
  const total=lr.countdown||3;
  const fullSec=Math.max(1,Math.min(total,Math.ceil(ms/1000)-1));
  // Show GO when ms <= GO_LEAD; spend the rest of ms on the integer countdown.
  const GO_LEAD=600;
  const intMs=Math.max(0,ms-GO_LEAD);
  const stepMs=fullSec>0?Math.floor(intMs/fullSec):0;
  let n=fullSec;num.textContent=n>0?n:"GO";num.style.animation="cdpop .9s var(--ease)";
  const step=()=>{n--;
    if(n>0){num.textContent=n;num.style.animation="none";void num.offsetWidth;num.style.animation="cdpop .9s var(--ease)";lr.cdTimers.push(setTimeout(step,stepMs));}
    else{num.textContent="GO";num.style.animation="none";void num.offsetWidth;num.style.animation="cdpop .9s var(--ease)";lr.cdTimers.push(setTimeout(()=>{cd.classList.remove("show");cb();},GO_LEAD));}};
  if(fullSec>0)lr.cdTimers.push(setTimeout(step,stepMs));
  else lr.cdTimers.push(setTimeout(()=>{cd.classList.remove("show");cb();},GO_LEAD));}
function beginLiveRace(){if(!lr)return;sessionRaceCount++;race.active=true;race.live=true;race.words=lr.words.slice();race.total=totalChars(lr.words);race.gname=lr.oppName||"opponent";race.label=lr.label;
  document.body.classList.add("racing");cfg.mode="race";$("rbYouName").textContent=userName.slice(0,12);$("rbGhostName").innerHTML=escHtml(race.gname)+vb(lr.oppId);
  newTest();lr.sendIv=setInterval(liveSend,350);lr.pollIv=setInterval(livePoll,500);liveSend();}
function liveSend(){if(!lr||!race.live)return;const pos=t?curGhostPos():0;const min=(t&&t.started)?((performance.now()-t.startTime)/1000)/60:0;const wpm=min>0?Math.round((t.liveCorrect/5)/min):0;
  setShared("race:"+lr.code+":p:"+userId,{name:userName,role:lr.role,pos,wpm,done:lr.myDone,time:lr.myTime||0,finalWpm:lr.myFinalWpm||0,finalAcc:lr.myFinalAcc??null,ts:Date.now()});}
async function livePoll(){if(!lr||!race.live)return;try{
  const base="race:"+lr.code;
  const [pkeys,rkeys]=await Promise.all([store.list(base+":p:",true),store.list(base+":r:",true)]);
  const pl=id=>lr.players[id]||(lr.players[id]={name:"opponent",pos:0,wpm:0,resolved:false,dnf:false,time:0,finalWpm:0,finalAcc:null});
  // sticky results = authoritative finish state (survives the opponent leaving)
  await Promise.all(rkeys.map(async k=>{const id=k.split(":r:")[1];if(id===userId)return;const r=await getShared(k);if(r){const p=pl(id);p.name=r.name||p.name;p.resolved=true;p.dnf=!!r.dnf;p.time=r.time||0;p.finalWpm=r.finalWpm||p.finalWpm||0;p.finalAcc=r.finalAcc??p.finalAcc??null;p.pos=lr.total||p.pos;}}));
  // live presence (position/wpm for the ghost bar; also a done flag fallback)
  const present=new Set();
  await Promise.all(pkeys.map(async k=>{const id=k.split(":p:")[1];if(id===userId)return;present.add(id);const p2=await getShared(k);if(p2){const p=pl(id);p.name=p2.name||p.name;if(!p.resolved){p.pos=p2.pos||0;p.wpm=p2.wpm||0;}if(p2.done&&!p.resolved){p.resolved=true;p.dnf=false;p.time=p2.time||0;p.finalWpm=p2.finalWpm||p2.wpm||0;p.finalAcc=p2.finalAcc??null;}}}));
  // DNF: after I finish, a vanished opponent (tab closed) resolves as a loss in 20s;
  // a present-but-still-typing opponent gets a generous 90s cap so slow typers aren't cut off.
  if(lr.myDone&&lr.finishedAt){const since=performance.now()-lr.finishedAt;for(const id in lr.players){const p=lr.players[id];if(p.resolved)continue;if((!present.has(id)&&since>20000)||since>90000){p.resolved=true;p.dnf=true;p.time=1e9;}}}
  const ids=Object.keys(lr.players);
  if(ids.length){
    // ghost bar tracks the leading opponent by position
    let lead=ids[0];for(const id of ids)if((lr.players[id].pos||0)>(lr.players[lead].pos||0))lead=id;
    const lp=lr.players[lead];lr.oppId=lead;lr.oppName=lp.name||"opponent";lr.oppTarget=lp.pos||0;lr.oppWpm=lp.wpm||0;
    const gn=$("rbGhostName");if(gn)gn.innerHTML=escHtml(lr.oppName)+vb(lead);
    // verdict opponent = fastest resolved finisher (so "won" means I beat the field)
    const resolved=ids.filter(id=>lr.players[id].resolved);
    if(resolved.length){let bestId=resolved[0];for(const id of resolved)if((lr.players[id].time||0)<(lr.players[bestId].time||0))bestId=id;const b=lr.players[bestId];lr.oppDone=true;lr.oppName=b.dnf?lr.oppName:(b.name||lr.oppName);lr.oppTime=b.time||0;lr.oppFinalWpm=b.finalWpm||0;lr.oppFinalAcc=b.finalAcc??null;lr.oppDnf=!!b.dnf&&resolved.every(id=>lr.players[id].dnf);}
    // resolve the verdict once I'm done and every still-present opponent has finished
    if(lr.myDone&&!lr.verdictShown&&resolved.length){const stillRacing=ids.some(id=>!lr.players[id].resolved&&present.has(id));if(!stillRacing)evalRace();}
  }
  // Detect when all opponents vanish mid-race (before I finish) — show alone popup
  // v2.5: 8 polls (4s) → 16 polls (8s). Same cushion as the lobby — a
  // single dropped poll burst no longer kills the race screen.
  if(!lr.myDone&&!lr._lonelyShown&&!lr.frozen){const unresolved=Object.keys(lr.players).filter(id=>!lr.players[id].resolved);if(unresolved.length&&unresolved.every(id=>!present.has(id))){lr._oppMissCount=(lr._oppMissCount||0)+1;if(lr._oppMissCount>=16){lr._lonelyShown=true;showAloneRacePopup();}}else if(unresolved.some(id=>present.has(id))){lr._oppMissCount=0;}}
  renderRaceCtl();
}catch(e){}}
function clearLive(){if(lr){clearInterval(lr.lobbyIv);clearInterval(lr.sendIv);clearInterval(lr.pollIv);clearInterval(lr.ctlIv);clearTimeout(lr._frzT);clearTimeout(lr._slowT);(lr.cdTimers||[]).forEach(clearTimeout);try{store.del("race:"+lr.code+":p:"+userId,true);}catch(e){}try{store.del("race:"+lr.code+":r:"+userId,true);}catch(e){}}
  const _p=document.getElementById("raceCtlPanel");if(_p)_p.remove();showFreezeOverlay(false);
  $("countdown").classList.remove("show");$("lobby").classList.remove("show");race.live=false;lr=null;}
function exitSpecial(){clearSpecial();cfg.mode="time";document.querySelectorAll("[data-mode]").forEach(x=>x.classList.toggle("on",x.dataset.mode==="time"));renderAmounts();newTest();}
/* ===== replay ===== */
const rp={words:[],typed:[],idx:0,events:[],caret:null,raf:null,scale:1,start:0,evi:0,active:false,lineH:46,total:1};
function rpNode(i){return $("replayWords").querySelector('.word[data-i="'+i+'"]');}
function rpSync(i,pop,wrong){const node=rpNode(i);if(!node)return;const w=rp.words[i],ty=rp.typed[i]||"",need=Math.max(w.length,ty.length);while(node.children.length<need){const s=document.createElement("span");s.className="letter";node.appendChild(s);}while(node.children.length>need)node.removeChild(node.lastChild);
  for(let j=0;j<need;j++){const sp=node.children[j];let ch,cls;if(j<w.length){ch=w[j];cls="letter";if(j<ty.length)cls+=ty[j]===w[j]?" correct":" incorrect";}else{ch=ty[j];cls="letter extra incorrect";}if(sp.textContent!==ch)sp.textContent=ch;if(sp.className!==cls)sp.className=cls;}
  if(pop!=null&&node.children[pop]){const sp=node.children[pop];sp.classList.remove("pop","wrong");void sp.offsetWidth;sp.classList.add(wrong?"wrong":"pop");}}
function rpCaret(){const node=rpNode(rp.idx);if(!node)return;const ty=rp.typed[rp.idx]||"",L=node.children;let x,y,h,wd=null;if(ty.length<L.length){const e=L[ty.length];x=e.offsetLeft;y=e.offsetTop;h=e.offsetHeight;wd=e.offsetWidth;}else if(L.length){const e=L[L.length-1];x=e.offsetLeft+e.offsetWidth;y=e.offsetTop;h=e.offsetHeight;wd=e.offsetWidth;}else{x=node.offsetLeft;y=node.offsetTop;h=node.offsetHeight;}
  rp.caret.style.transform="translate("+(x-1)+"px,"+(y+h/2-h*0.56)+"px)";rp.caret.style.height=(h*1.1)+"px";if(cfg.caret==="block"&&wd)rp.caret.style.width=wd+"px";$("replayWords").style.transform="translateY("+(-Math.max(0,y-rp.lineH))+"px)";}
function rpApply(ev){if(ev.k==="c"){const w=rp.words[rp.idx];rp.typed[rp.idx]+=ev.v;const j=rp.typed[rp.idx].length-1;rpSync(rp.idx,j,j>=w.length||ev.v!==w[j]);}else if(ev.k==="s"){const n=rpNode(rp.idx);if(n&&rp.typed[rp.idx]!==rp.words[rp.idx])n.classList.add("flagged");if(rp.idx<rp.words.length-1)rp.idx++;}else if(ev.k==="b"){if(rp.typed[rp.idx]===""){if(rp.idx>0){rp.idx--;const n=rpNode(rp.idx);if(n)n.classList.remove("flagged");}}else{rp.typed[rp.idx]=rp.typed[rp.idx].slice(0,-1);rpSync(rp.idx);}}else if(ev.k==="B"){rp.typed[rp.idx]="";rpSync(rp.idx);}rpCaret();}
function openReplay(){if(!t||!t.events||t.events.length<2)return;rp.active=true;rp.scale=1;modalOpen=true;document.querySelectorAll(".rp-speed button").forEach(b=>b.classList.toggle("on",b.dataset.sp==="1"));$("replayModal").classList.add("show");rpBuild();rpPlay();}
function rpBuild(){rp.words=t.words.slice();rp.typed=rp.words.map(()=>"");rp.idx=0;rp.events=t.events;rp.total=rp.events[rp.events.length-1].t||1;$("replayWords").innerHTML=wordsHTML(rp.words)+'<div class="caret" id="rpCaret"></div>';rp.caret=$("rpCaret");rp.caret.className="caret "+(cfg.caret==="block"?"block":cfg.caret==="under"?"under":"");$("replayWords").style.transform="translateY(0)";const n=$("replayWords").querySelectorAll(".word");const tops=[...new Set([...n].map(x=>x.offsetTop))].sort((a,b)=>a-b);rp.lineH=tops.length>1?tops[1]-tops[0]:(n[0]?n[0].offsetHeight+7:46);rpCaret();}
function rpPlay(){cancelAnimationFrame(rp.raf);rp.evi=0;rp.start=performance.now();(function loop(now){if(!rp.active)return;const el=(now-rp.start)*rp.scale;while(rp.evi<rp.events.length&&rp.events[rp.evi].t<=el){rpApply(rp.events[rp.evi]);rp.evi++;}$("rpBar").style.width=Math.min(100,el/rp.total*100)+"%";if(rp.evi<rp.events.length)rp.raf=requestAnimationFrame(loop);else $("rpBar").style.width="100%";})(rp.start);}
function closeReplay(){rp.active=false;cancelAnimationFrame(rp.raf);$("replayModal").classList.remove("show");modalOpen=false;}
/* ===== helpers ===== */
let toastT;function toast(m){const e=$("toast");e.textContent=m;e.classList.add("show");clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove("show"),2400);}
function closeModal(id){$(id).classList.remove("show");modalOpen=false;}
function closePops(){$("themePop").classList.remove("show");$("soundPop").classList.remove("show");$("settingsPop").classList.remove("show");}
function positionPop(popEl,btnEl){const r=btnEl.getBoundingClientRect();const pad=8,vw=window.innerWidth;popEl.style.top=(r.bottom+8)+"px";popEl.style.left="";popEl.style.right=Math.max(pad,vw-r.right)+"px";const pw=popEl.offsetWidth,rightPx=parseFloat(popEl.style.right)||pad;if(vw-rightPx-pw<pad){popEl.style.right="";const left=Math.max(pad,Math.min(r.left,vw-pw-pad));popEl.style.left=left+"px";}}
/* ===== events ===== */
document.addEventListener("keydown",e=>{const cw=$("capsWarn");if(cw)cw.style.display=e.getModifierState("CapsLock")?"":"none";const ae=document.activeElement;if(ae&&(ae.tagName==="INPUT"||ae.tagName==="TEXTAREA"))return;if((e.ctrlKey||e.metaKey)&&e.shiftKey&&e.key==="D"){e.preventDefault();if(devMode||(verifiedMap&&verifiedMap[userId]===2))openDevPanel();return;}if(e.altKey)return;if((e.metaKey||e.ctrlKey)&&e.key!=="Backspace")return;
  if(rp.active){if(e.key==="Escape")closeReplay();return;}
  if(modalOpen){if(e.key==="Escape"){document.querySelectorAll("._dm").forEach(n=>n.remove());["customModal","statsModal","detailsModal","themeModal","raceModal","accountModal"].forEach(m=>{const el=$(m);if(el)el.classList.remove("show");});const _sm=$("setupModal");if(_sm)_sm.remove();if($("customModal").classList.contains("show"))closeCustom(false);modalOpen=false;}return;}
  if($("lobby").classList.contains("show")||$("countdown").classList.contains("show"))return;
  // Tab and Esc always exit the current test (regardless of quickRestart). For
  // essay/custom modes we clear customText too so newTest re-opens the picker
  // instead of replaying the same passage.
  if(e.key==="Tab"){e.preventDefault();closePops();if(race.live)return;if(cfg.mode==="essay"||cfg.mode==="custom")cfg.customText="";newTest();return;}
  if(t&&t.finished){const _tov=!!(document.getElementById('tutorModal')||document.getElementById('lessonBrief')||document.getElementById('tutorResultModal'));if(e.key==="Enter"&&!_tov){e.preventDefault();if(race.live)exitSpecial();else newTest(true);}return;}
  if(e.key==="Escape"){closePops();if(race.active||dailyActive){exitSpecial();return;}if(cfg.mode==="essay"||cfg.mode==="custom")cfg.customText="";newTest();return;}
  if(e.key==="Enter"){if(cfg.mode==="zen"&&t&&t.started){e.preventDefault();finish();}return;}
  if(e.key==="Backspace"){e.preventDefault();backspace(e.ctrlKey);return;}
  if(e.key===" "){e.preventDefault();typeSpace();return;}
  if(e.key.length===1)typeChar(e.key);});
$("restartBtn").onclick=()=>{if(!race.live)newTest();};
$("nextBtn").onclick=()=>{if(race.live)exitSpecial();else newTest();};
$("repeatBtn").onclick=()=>{if(race.live)exitSpecial();else newTest(true);};
$("replayBtn").onclick=()=>openReplay();$("detailsBtn").onclick=()=>openDetails();$("raceShareBtn").onclick=()=>openRace();$("exitRaceBtn").onclick=()=>exitSpecial();
$("logo").onclick=()=>{if(race.active||dailyActive)exitSpecial();else newTest();};
document.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>{clearSpecial();_log("changing page "+b.dataset.mode);if(["time","words","quote","code","zen"].includes(cfg.mode))lastMode=cfg.mode;cfg.mode=b.dataset.mode;document.querySelectorAll("[data-mode]").forEach(x=>x.classList.toggle("on",x===b));renderAmounts();if(cfg.mode==="custom")openCustom();else if(cfg.mode==="daily")startDaily();else if(cfg.mode==="essay"){if(!isPremium){cfg.mode=lastMode||"time";document.querySelectorAll("[data-mode]").forEach(x=>x.classList.toggle("on",x.dataset.mode===cfg.mode));renderAmounts();openPremiumModal();}else openEssayModal();}else newTest();});
document.querySelectorAll("[data-opt]").forEach(b=>b.onclick=()=>{cfg[b.dataset.opt]=!cfg[b.dataset.opt];b.classList.toggle("on",cfg[b.dataset.opt]);if(!race.active&&!dailyActive)newTest();});
$("themeBtn").onclick=e=>{e.stopPropagation();const o=$("themePop").classList.contains("show");closePops();if(!o){$("themePop").classList.add("show");positionPop($("themePop"),$("themeBtn"));}};
$("soundBtn").onclick=e=>{e.stopPropagation();const o=$("soundPop").classList.contains("show");closePops();if(!o){$("soundPop").classList.add("show");positionPop($("soundPop"),$("soundBtn"));}};
$("settingsBtn").onclick=e=>{e.stopPropagation();const o=$("settingsPop").classList.contains("show");closePops();if(!o){buildSettings();$("settingsPop").classList.add("show");positionPop($("settingsPop"),$("settingsBtn"));}};
$("statsBtn").onclick=()=>openStats("progress");$("bestChip").onclick=()=>openStats("progress");$("raceBtn").onclick=()=>openRace();$("acctBtn").onclick=()=>openAccount();$("acctX").onclick=()=>closeAccount();$("acctSave").onclick=()=>saveAccountName();$("acctName").onkeydown=e=>{if(e.key==="Enter")saveAccountName();};
["themePop","soundPop","settingsPop"].forEach(p=>$(p).onclick=e=>e.stopPropagation());
document.addEventListener("click",e=>{if(!e.target.closest(".tools")&&!e.target.closest(".popover"))closePops();});
$("createThemeBtn").onclick=()=>openThemeModal();
$("customStart").onclick=()=>closeCustom(true);$("customCancel").onclick=()=>closeCustom(false);
$("statsX").onclick=()=>closeModal("statsModal");$("histClear").onclick=()=>{if(confirm("clear all run history?")){history=[];best=0;save();$("headerBest").textContent="—";drawHist();}};const expBtn=$("histExport");if(expBtn)expBtn.onclick=()=>{const data={stats,history,unlocked,userId,userName,exported:new Date().toISOString()};const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="tempo-stats.json";a.click();URL.revokeObjectURL(a.href);toast("stats exported");};
document.querySelectorAll("#statsModal .tabs button").forEach(b=>b.onclick=()=>switchTab(b.dataset.tab));
$("detailsX").onclick=()=>closeModal("detailsModal");
$("tcAccent").oninput=$("tcBg").oninput=tcPreview;document.querySelectorAll("#tcMode button").forEach(b=>b.onclick=()=>{document.querySelectorAll("#tcMode button").forEach(x=>x.classList.toggle("on",x===b));tcPreview();});
$("tcSave").onclick=saveTheme;$("tcCancel").onclick=()=>closeModal("themeModal");
$("raceX").onclick=()=>closeModal("raceModal");$("makeRoom").onclick=()=>createLiveRoom();$("joinBtn").onclick=()=>joinLiveRoom($("joinCode").value);
document.querySelectorAll("#typePick button").forEach(b=>b.onclick=()=>{raceType=b.dataset.rt;document.querySelectorAll("#typePick button").forEach(x=>x.classList.toggle("on",x===b));});
$("joinCode").oninput=()=>{$("joinPassWrap").style.display="none";if($("joinPassInput"))$("joinPassInput").value="";};
$("replayClose").onclick=()=>closeReplay();$("replayModal").onclick=e=>{if(e.target===$("replayModal"))closeReplay();};
$("chatBtn").onclick=e=>{e.stopPropagation();toggleChat();};$("chatClose").onclick=()=>closeChat();$("chatSend").onclick=()=>sendChatMsg();$("chatInput").onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();sendChatMsg();}};$("chatInput").addEventListener("focus",()=>{if(window.requireGoogle&&!window.requireGoogle("chat with others"))$("chatInput").blur();});$("chatMsgs").addEventListener("click",e=>{const u=e.target.closest("[data-tuid]");if(!u)return;const bubble=u.closest(".chat-bubble");const txtEl=bubble?bubble.querySelector(".chat-text"):null;const msgTxt=txtEl?txtEl.textContent:"";showChatUserMenu(u.dataset.tuid,u.dataset.tname,e.clientX,e.clientY,msgTxt);});$("chatTabGlobal").onclick=()=>switchChatTab("global");$("chatTabDms").onclick=()=>{if(!(window.requireGoogle&&window.requireGoogle("use DMs")))return;switchChatTab("dms");};$("chatTabFriends").onclick=()=>switchChatTab("friends");$("chatTabDevsRoom").onclick=()=>switchChatTab("devsRoom");$("dmSend").onclick=()=>sendDMMsg();$("dmInput").onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();sendDMMsg();}};$("dmInput").addEventListener("focus",()=>{if(window.requireGoogle&&!window.requireGoogle("send DMs"))$("dmInput").blur();});$("dmBack").onclick=()=>closeDMConvo();$("devChatSend").onclick=()=>sendDevChatMsg();$("devChatInput").onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();sendDevChatMsg();}};
initTooltips();


document.querySelectorAll(".rp-speed button").forEach(b=>b.onclick=()=>{document.querySelectorAll(".rp-speed button").forEach(x=>x.classList.toggle("on",x===b));rp.scale=+b.dataset.sp;rpBuild();rpPlay();});
window.addEventListener("blur",()=>{if(t&&t.started&&!t.finished&&!race.live){document.body.classList.add("blurme");$("focusOverlay").classList.add("show");}});
window.addEventListener("focus",()=>{document.body.classList.remove("blurme");$("focusOverlay").classList.remove("show");});
$("focusOverlay").onclick=()=>{document.body.classList.remove("blurme");$("focusOverlay").classList.remove("show");};
let rz;window.addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(()=>{if(t&&!t.finished){measureLine();updateCaret();}},120);});
/* ===== config bar edge auto-scroll ===== */
{const _cfgEl=$("config");if(_cfgEl){let _cfgSiv=null;_cfgEl.addEventListener("mousemove",e=>{const r=_cfgEl.getBoundingClientRect(),edge=60;const fl=e.clientX-r.left,fr=r.right-e.clientX;clearInterval(_cfgSiv);if(fl<edge&&fl>0){const sp=Math.ceil((edge-fl)/edge*5)+1;_cfgSiv=setInterval(()=>_cfgEl.scrollLeft-=sp,16);}else if(fr<edge&&fr>0){const sp=Math.ceil((edge-fr)/edge*5)+1;_cfgSiv=setInterval(()=>_cfgEl.scrollLeft+=sp,16);}});_cfgEl.addEventListener("mouseleave",()=>{clearInterval(_cfgSiv);_cfgSiv=null;});}}
/* ===== mobile touch typing ===== */
// As of v2.3, the only way to summon the on-screen keyboard mid-test is the
// "tap to start typing" button. We used to listen for touchstart on the
// entire test screen, which meant any scroll-up gesture stole focus back to
// the input and bounced the page back down — making the test area feel like
// a trap on mobile. Now the user can freely dismiss the keyboard and scroll.
{const mi=$("mobileInput");if(mi){let _ml="";
  function _miFocus(){mi.focus();_ml=mi.value;if(window.matchMedia&&window.matchMedia('(max-width:760px)').matches){const ta=document.getElementById('typingArea');if(ta){setTimeout(()=>{try{ta.scrollIntoView({block:'start',behavior:'smooth'});}catch(e){const y=ta.getBoundingClientRect().top+window.pageYOffset-8;window.scrollTo(0,y);}},220);}}}
  const tapH=$("tapHint");if(tapH)tapH.onclick=()=>_miFocus();
  // Track keyboard-dismissed state during a test so the tap-hint reappears.
  // CSS handles the actual show/hide (.kb-dismissed override).
  mi.addEventListener('blur',()=>{document.body.classList.add('kb-dismissed');});
  mi.addEventListener('focus',()=>{document.body.classList.remove('kb-dismissed');});
  mi.addEventListener("keydown",e=>{
    if(e.key==="Backspace"){e.preventDefault();backspace(e.ctrlKey);_ml=mi.value;return;}
    if(e.key==="Tab"){e.preventDefault();if(cfg.quickRestart&&!race.live)newTest();return;}
    if(e.key==="Escape"){if(cfg.quickRestart)newTest();return;}
    if(e.key==="Enter"){if(cfg.mode==="zen"&&t&&t.started)finish();return;}
    if(e.key===" "){e.preventDefault();typeSpace();return;}
  });
  mi.addEventListener("input",()=>{
    const v=mi.value;
    if(v.length<_ml.length){const d=_ml.length-v.length;for(let i=0;i<d;i++)backspace(false);}
    else{const added=v.slice(_ml.length);for(const ch of added){if(ch===" ")typeSpace();else if(ch.length===1)typeChar(ch);}}
    _ml=v;
    if(mi.value.length>200){mi.value=mi.value.slice(-20);_ml=mi.value;}
  });
}}
window.addEventListener("beforeunload",()=>{if(lr)try{store.del("race:"+lr.code+":p:"+userId,true);}catch(e){}});
/* ===== account modal ===== */
function downloadJSON(obj,filename){const b=new Blob([JSON.stringify(obj,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=filename;a.click();URL.revokeObjectURL(a.href);}
function acctTabSwitch(tab){document.querySelectorAll("[data-acct-tab]").forEach(b=>b.classList.toggle("on",b.dataset.acctTab===tab));["Profile","Friends","Sync","Recovery"].forEach(t=>{const el=$("acctTab"+t);if(el)el.hidden=(t.toLowerCase()!==tab);});if(tab==="friends"){(async()=>{await Promise.all([loadFriends(),loadFriendRequests()]);renderFriends();})();}}
// v2.12: syncToAccountId was removed. Cross-device account routing is
// automatic via the Google sign-in handler (handleGoogleCred → register.js
// returns `linkedUserId` based on the sub2uid index). The manual UI
// allowed clients to LIE to themselves about which uid they held by
// ignoring the server-returned `linkedUserId` — including pretending to
// have synced to the owner's uid. Removed entirely; the perma-link form
// (with optional migration request) is the only way to change bindings.
function openAccount(){modalOpen=true;$("accountModal").classList.add("show");initGoogleSignIn();renderAccount();if(googleSignedIn)refreshPermalinkState().then(renderAccount);}
// v2.12: showOwnerUidSyncWarning and showSyncRequestModal were removed
// alongside the syncToAccountId function — the only call sites. The
// owner-uid block and one-time sync limit still exist server-side as
// defense-in-depth, but with no client surface there's no UI path to
// hit them.
function closeAccount(){$("accountModal").classList.remove("show");modalOpen=false;}
// Danger zone: 3-second cool-off + a typed "delete all data" confirmation before
// wiping the account server-side and resetting this device to a fresh one.
function _wireDeleteAccount(){
  const btn=$("acctDeleteBtn"),box=$("acctDeleteConfirm");
  if(!btn||!box)return;
  // reset to a clean state each render so a half-open confirm doesn't linger
  btn.style.display="";box.style.display="none";box.innerHTML="";
  btn.onclick=()=>{
    btn.style.display="none";box.style.display="block";
    box.innerHTML=`<div style="font-size:12px;color:var(--sub2);margin-bottom:8px;line-height:1.6">Type <b style="color:#ff6b6b">delete all data</b> below to confirm. Everything is erased and this can't be undone.</div>
      <input type="text" id="acctDeleteInput" placeholder="delete all data" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:100%;font-size:13px;margin-bottom:10px">
      <div style="display:flex;gap:8px">
        <button class="btn sm" id="acctDeleteCancel">cancel</button>
        <button class="btn sm" id="acctDeleteGo" disabled style="color:#ff6b6b;border-color:rgba(255,107,107,.4)">wait 3…</button>
      </div>
      <div id="acctDeleteMsg" style="font-size:11.5px;color:var(--sub2);margin-top:8px;min-height:14px;line-height:1.5"></div>`;
    const inp=$("acctDeleteInput"),go=$("acctDeleteGo"),cancel=$("acctDeleteCancel"),msg=$("acctDeleteMsg");
    let secs=3,ready=false;
    const tick=setInterval(()=>{secs--;if(secs<=0){clearInterval(tick);ready=true;go.textContent="delete forever";refresh();}else{go.textContent="wait "+secs+"…";}},1000);
    const typedOk=()=>(inp.value||"").trim().toLowerCase()==="delete all data";
    const refresh=()=>{go.disabled=!(ready&&typedOk());};
    inp.oninput=refresh;
    cancel.onclick=()=>{clearInterval(tick);box.style.display="none";box.innerHTML="";btn.style.display="";};
    go.onclick=async()=>{
      if(!ready||!typedOk())return;
      go.disabled=true;go.textContent="deleting…";msg.style.color="var(--sub2)";msg.textContent="";
      try{
        const tok=getUtok();
        const r=await fetch('/api/delete-account',{method:'POST',headers:{'Content-Type':'application/json','X-User-Token':tok||''},body:JSON.stringify({userId})});
        const d=await r.json().catch(()=>({}));
        if(!r.ok||!d.ok){msg.style.color="#ff6b6b";msg.textContent="server delete failed"+(d&&d.error?" ("+d.error+")":"")+" — wiping this device anyway…";}
      }catch(e){msg.style.color="#ff6b6b";msg.textContent="server unreachable — wiping this device anyway…";}
      try{localStorage.clear();}catch(e){}
      try{sessionStorage.clear();}catch(e){}
      setTimeout(()=>{location.replace(location.pathname);},800);
    };
  };
}
function renderAccount(){
  const runsVal=stats.runs||0,bestVal=stats.maxWpm||0,charsVal=stats.chars||0,streakVal=streakDays(stats);
  const badgeCount=unlocked.length,totalBadges=ACHS.length;
  const avgWpm=history.length?Math.round(history.reduce((a,b)=>a+b.wpm,0)/history.length):0;
  const avgAcc=history.length?Math.round(history.reduce((a,b)=>a+(b.acc||0),0)/history.length):0;
  const flawlessVal=stats.flawless||0;
  const winsVal=stats.racesWon||0;
  $("acctName").value=userName;
  $("acctStats").innerHTML=`
    <div class="acct-stat"><div class="acct-stat-v">${bestVal}</div><div class="acct-stat-l">best wpm</div></div>
    <div class="acct-stat"><div class="acct-stat-v">${avgWpm}</div><div class="acct-stat-l">avg wpm</div></div>
    <div class="acct-stat"><div class="acct-stat-v">${avgAcc}%</div><div class="acct-stat-l">avg acc</div></div>
    <div class="acct-stat"><div class="acct-stat-v">${runsVal}</div><div class="acct-stat-l">tests</div></div>
    <div class="acct-stat"><div class="acct-stat-v">${streakVal}</div><div class="acct-stat-l">day streak</div></div>
    <div class="acct-stat"><div class="acct-stat-v">${flawlessVal}</div><div class="acct-stat-l">flawless</div></div>
    <div class="acct-stat"><div class="acct-stat-v">${winsVal}</div><div class="acct-stat-l">races won</div></div>
    <div class="acct-stat"><div class="acct-stat-v">${(charsVal/1000).toFixed(1)}k</div><div class="acct-stat-l">chars</div></div>`;
  // WPM mini sparkline
  const sparkEl=$("acctWpmSpark");if(sparkEl){if(history.length>=3){const wvals=history.slice(-20).map(x=>x.wpm);const W=260,H=44,pad=4,mn=Math.min(...wvals),mx=Math.max(...wvals),rng=mx-mn||1;const X=i=>pad+(i/(wvals.length-1))*(W-pad*2),Y=v=>H-pad-((v-mn)/rng)*(H-pad*2);const pts=wvals.map((v,i)=>[X(i),Y(v)]);sparkEl.innerHTML=`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><path class="spark-line" d="${smoothPath(pts)}"/><circle class="spark-dot" cx="${X(wvals.length-1)}" cy="${Y(wvals[wvals.length-1])}" r="3"/><text class="axis-text" x="${W-pad}" y="14" text-anchor="end" style="fill:var(--accent)">${wvals[wvals.length-1]} wpm</text></svg>`;}else{sparkEl.innerHTML='<div style="font-size:11px;color:var(--sub);padding:8px 0">complete a few tests to see your trend</div>';}}
  // Language tags
  const langsEl=$("acctLangs");if(langsEl){const lk=Object.keys(stats.langs||{});langsEl.innerHTML=lk.length?lk.map(l=>`<span class="acct-lang-tag on">${escHtml(l)}</span>`).join("")+''+LANG_KEYS.filter(l=>!lk.includes(l)).map(l=>`<span class="acct-lang-tag">${escHtml(l)}</span>`).join(""):'<span style="font-size:11px;color:var(--sub)">no language recorded yet</span>';}
  const _frHtml=stats.userRank?`<span title="you were the #${stats.userRank} account ever created on tempo — a permanent join-order number, not your leaderboard rank">founding rank</span><code title="you were the #${stats.userRank} account ever created on tempo">#${stats.userRank}</code>`:'';
  $("acctId").innerHTML=`${_frHtml}<span>your id</span><code title="click to copy" onclick="navigator.clipboard.writeText('${userId}').then(()=>toast('id copied')).catch(()=>toast('${userId}'))">${userId}</code>`;
  const _gSync=$("acctGoogleSync");if(_gSync){
    if(googleSignedIn){
      _gSync.style.display="";
      // Re-render every time so the locked/unlocked state stays in sync.
      if(_permaLinked){
        _gSync.innerHTML=`<div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--panel-line)"><div style="font-size:10.5px;color:var(--sub2);margin-bottom:6px;text-transform:uppercase;letter-spacing:.08em">account binding</div><div style="background:rgba(74,222,128,.06);border:1px solid rgba(74,222,128,.25);border-radius:8px;padding:10px 12px;display:flex;align-items:center;gap:10px"><span style="font-size:18px">🔒</span><div style="font-size:12px;line-height:1.5"><div style="color:#4ade80;font-weight:600">permanently linked</div><div style="color:var(--sub2);margin-top:2px">this id and your Google account are bound forever — contact support to unlock</div></div></div></div>`;
      } else if(_permaPending){
        _gSync.innerHTML=`<div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--panel-line)"><div style="font-size:10.5px;color:var(--sub2);margin-bottom:6px;text-transform:uppercase;letter-spacing:.08em">account binding</div><div style="background:rgba(255,210,90,.06);border:1px solid rgba(255,210,90,.25);border-radius:8px;padding:10px 12px;display:flex;align-items:center;gap:10px"><span style="font-size:18px">⏳</span><div style="font-size:12px;line-height:1.5"><div style="color:#ffd25a;font-weight:600">awaiting review</div><div style="color:var(--sub2);margin-top:2px">your perma-link request is pending review</div></div></div></div>`;
      } else {
        // v2.12: the "sync Google to a different account id" UI has been
        // removed. Cross-device sync is automatic — signing in with Google
        // routes you to your canonical uid via sub2uid lookup on the server.
        // The perma-link form stays so users can lock or request a
        // migration to a chosen uid (migrations go through review).
        _gSync.innerHTML=`<div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--panel-line)"><div style="font-size:10.5px;color:var(--sub2);margin-bottom:6px;text-transform:uppercase;letter-spacing:.08em">automatic sync</div><div style="background:rgba(108,216,240,.05);border:1px solid rgba(108,216,240,.18);border-radius:8px;padding:10px 12px;font-size:12px;color:var(--sub2);line-height:1.5">Your Google account is automatically linked to its canonical user ID across every device you sign in on. There's nothing to configure.</div><div style="margin-top:14px;padding-top:12px;border-top:1px dashed var(--panel-line)"><div style="font-size:10.5px;color:var(--sub2);margin-bottom:6px;text-transform:uppercase;letter-spacing:.08em">request permanent link</div><div style="font-size:11.5px;color:var(--sub2);margin-bottom:8px;line-height:1.5">Lock this Google account to a uid forever. Leave the field as-is to lock your current uid; change it to request a migration (review required).</div><label style="font-size:10.5px;color:var(--sub2);margin-bottom:3px;display:block">target uid</label><input id="acctPermaUid" type="text" maxlength="40" value="${escHtml(userId)}" style="font-size:12px;margin-bottom:6px;width:100%"><label style="font-size:10.5px;color:var(--sub2);margin-bottom:3px;display:block">your email (auto)</label><input type="text" value="${escHtml(_acctEmail()||'(sign in to populate)')}" disabled style="font-size:12px;margin-bottom:6px;width:100%;opacity:.7"><label style="font-size:10.5px;color:var(--sub2);margin-bottom:3px;display:block">reason (optional)</label><input id="acctPermaReason" type="text" maxlength="200" placeholder="why this uid?" style="font-size:12px;margin-bottom:8px;width:100%"><button class="btn sm" id="acctPermaBtn" style="border-color:rgba(232,97,92,.4);color:#e8a05c;width:100%;justify-content:center">🔒 submit perma-link request</button></div>`;
        const _pb=$("acctPermaBtn");if(_pb)_pb.onclick=()=>doPermaLink($("acctPermaUid").value,$("acctPermaReason").value);
      }
    } else {
      _gSync.style.display="none";
    }
  }
  const _nc=parseInt(localStorage.getItem('_nameChanges')||'0',10),_nm=isPremium?5:2,_nr=Math.max(0,_nm-_nc);
  let _ncn=$("nameChangesNote");if(!_ncn){_ncn=document.createElement("div");_ncn.id="nameChangesNote";_ncn.style.cssText="font-size:12px;margin-top:6px;font-family:var(--mono)";const _nw=$("acctTabProfile");if(_nw){const _nr2=_nw.querySelector(".acct-name-row");if(_nr2)_nr2.appendChild(_ncn);}}
  _ncn.textContent=_nr===0?"✗ no name changes left":""+_nr+" of "+_nm+" name change"+(_nm!==1?"s":"")+" remaining";
  _ncn.style.color=_nr===0?"var(--error)":_nr===1?"#ffd36b":"var(--sub2)";
  const _saveBtn=$("acctSave");if(_saveBtn){_saveBtn.disabled=_nr===0;_saveBtn.title=_nr===0?"no name changes remaining":"";};
  // Account status (combined cheat flags + auto-mod strikes; Discord-style)
  renderAccountStatus();
  // Google profile picture
  const gpicEl=$("acctGooglePic");if(gpicEl){if(googlePic){gpicEl.src=googlePic;gpicEl.style.display="block";}else{gpicEl.style.display="none";}}
  // Google sign-in button
  renderGoogleBtn();
  // Wire account modal actions (tabs, export/import, recovery, delete)
  _wireAccountModalActions();
}

/* ===== account status (Discord-style strike profile) =====
 * Renders the suspended/limited/warning/clean stage banner inside
 * #acctCheatSection. Reuses that container so we don't need new HTML in
 * index.html. Only paints when the user actually has active strikes or a
 * pending appeal — clean accounts never see the banner.
 */
async function renderAccountStatus(){
  const sec=$("acctCheatSection");if(!sec)return;
  sec.innerHTML='';
  if(!userId){return;}
  const tok=getUtok();
  // Without a session token we can't authenticate to /api/my-strikes. Fall
  // back to the cheat-flag-only legacy view so users still see something.
  if(!tok){
    if(isCheater){
      sec.innerHTML='<div class="status-card stage-3"><div class="status-stage-head"><span class="status-stage-dot"></span><div><div class="status-stage-label">Account Restricted</div><div class="status-stage-desc">Flagged by anti-cheat. Sign in with Google to see full details and appeal.</div></div></div></div>';
    }
    return;
  }
  let d=null;
  try{
    const r=await fetch('/api/my-strikes?uid='+encodeURIComponent(userId),{headers:{'X-User-Token':tok}});
    if(r.status===401){return;}
    if(r.ok)d=await r.json();
  }catch(e){return;}
  if(!d||!d.ok)return;
  const active=d.strikes||[];
  // If the user got a new strike AFTER the appeal was reviewed, the approval
  // banner is stale. Treat it as if there's no appeal status so the user sees
  // the current state, not the old approval.
  let staleApproval=false;
  if(d.appealStatus && d.appealStatus.status==='approved' && d.appealStatus.reviewedAt && active.length>0){
    const newestStrike=Math.max(...active.map(s=>s.ts||0));
    if(newestStrike>d.appealStatus.reviewedAt){
      staleApproval=true;
      d.appealStatus=null; // suppress banner — current state is "not clean"
    }
  }
  const hasAppeal=d.appealStatus && (d.appealStatus.status==='pending'||d.appealStatus.status==='approved'||d.appealStatus.status==='denied');
  const hasBan=!!(d.chatban||d.dmban);
  // Only render the section if there's something to show. Approved appeals are
  // kept by the server for 24h then auto-expire (the success banner shows up
  // briefly on the user's next reload, then disappears).
  if(active.length===0 && !hasAppeal && !hasBan){return;}

  const stageIdx=d.stageIndex||0;
  const stages=[
    {label:'Clean',color:'#4ade80'},
    {label:'Warning',color:'#facc15'},
    {label:'Limited',color:'#fb923c'},
    {label:'Restricted',color:'#ef4444'},
    {label:'Suspended',color:'#991b1b'},
  ];
  // Stage pip strip — discord-style progression
  const pips=stages.map((s,i)=>{
    const reached=i<=stageIdx;
    const current=i===stageIdx;
    return `<div class="status-pip${reached?' reached':''}${current?' current':''}" title="${escHtml(s.label)}" style="--pip:${reached?s.color:'rgba(255,255,255,.08)'}"></div>`;
  }).join('');

  const _ago=ts=>{if(!ts)return'just now';const ms=Date.now()-ts,days=Math.floor(ms/86400000),hrs=Math.floor(ms/3600000),mins=Math.floor(ms/60000);if(days>=1)return days===1?'1 day ago':days+' days ago';if(hrs>=1)return hrs===1?'1 hour ago':hrs+' hours ago';if(mins>=1)return mins+'m ago';return'just now';};
  const _left=ts=>{if(!ts)return null;const ms=ts-Date.now();if(ms<=0)return'expired';const days=Math.ceil(ms/86400000),hrs=Math.ceil(ms/3600000);if(days>=2)return'auto-clears in '+days+' days';if(hrs>=2)return'auto-clears in '+hrs+' hours';return'auto-clears soon';};

  const cleanAtTxt=d.cleanAt?_left(d.cleanAt):null;

  // Per-strike cards
  const strikeCards=active.map(s=>{
    const tyLabel = s.type==='cheat'?'⚠ Suspicious Activity'
                  : s.type==='chat'? '💬 Chat Violation'
                  : s.type==='dm'?   '✉ DM Violation'
                  : '⚠ Strike';
    const tyColor = s.type==='cheat'?'#facc15':s.type==='chat'?'#f5c842':'#b08cfa';
    const textBlock=s.text?`<div class="status-strike-quote">"${escHtml(s.text)}"</div>`:'';
    // AI-written explanation (from GPT review) — shown so the user understands
    // exactly why they were struck rather than just seeing one word in quotes.
    const reasoningBlock=s.aiReasoning?`<div class="status-strike-reasoning"><div class="status-strike-reasoning-label">why our AI flagged you</div>${escHtml(s.aiReasoning)}</div>`:'';
    const apBtn=s.appealable?`<button class="status-appeal-btn" data-strike-id="${escHtml(s.id)}" data-appeal-type="${escHtml(s.appealType||'mod')}">submit appeal</button>`:'';
    return `<div class="status-strike-card">
      <div class="status-strike-head">
        <span class="status-strike-tag" style="color:${tyColor};border-color:${tyColor}55">${tyLabel}</span>
        <span class="status-strike-time">${_ago(s.ts)}</span>
      </div>
      <div class="status-strike-reason">${escHtml(s.reason||s.category||'inappropriate content')}</div>
      ${textBlock}
      ${reasoningBlock}
      <div class="status-strike-foot">
        <div class="status-strike-punish"><span class="status-strike-pl">punishment</span>${escHtml(s.punishment||'—')}</div>
        ${s.expiresAt?`<div class="status-strike-decay">${_left(s.expiresAt)||''}</div>`:''}
      </div>
      ${apBtn}
    </div>`;
  }).join('');

  // Appeal status banner
  let appealBanner='';
  if(d.appealStatus){
    const a=d.appealStatus;
    if(a.status==='pending')appealBanner=`<div class="status-appeal-banner pending">⏳ Appeal pending review · submitted ${_ago(a.ts)}</div>`;
    else if(a.status==='approved')appealBanner=`<div class="status-appeal-banner approved">✓ Appeal approved · reload to apply</div>`;
    else if(a.status==='denied')appealBanner=`<div class="status-appeal-banner denied">✗ Appeal denied${a.denialReason?'<div class="status-appeal-reason">reason: '+escHtml(a.denialReason)+'</div>':''}</div>`;
  }

  // Active ban banners (from chatban / dmban payloads — could be auto-mod OR dev-applied)
  let banBanner='';
  const fmtBan=(b,scope)=>{
    if(!b)return'';
    const untilTxt=b.until?_left(b.until):'permanently';
    return `<div class="status-ban-banner"><div class="status-ban-icon">⛔</div><div><div class="status-ban-title">${escHtml(scope)} ${untilTxt==='expired'?'ban expired':untilTxt}</div>${b.reason?`<div class="status-ban-reason">${escHtml(b.reason)}</div>`:''}</div></div>`;
  };
  banBanner += fmtBan(d.chatban,'Banned from chat & DMs');
  banBanner += fmtBan(d.dmban,'Banned from DMs');

  sec.innerHTML=`<div class="status-card stage-${stageIdx}" style="--stage-color:${d.stageColor}">
    <div class="status-stage-head">
      <span class="status-stage-dot"></span>
      <div class="status-stage-info">
        <div class="status-stage-label">${escHtml(d.stage||'Account Status')}</div>
        <div class="status-stage-desc">${escHtml(d.stageDesc||'')}</div>
      </div>
      <div class="status-stage-count">${active.length}<span>/ ${stages.length-1}</span></div>
    </div>
    <div class="status-pips">${pips}</div>
    ${cleanAtTxt?`<div class="status-clean-at">📆 ${escHtml(cleanAtTxt)} if no further strikes</div>`:''}
    ${banBanner}
    ${appealBanner}
    ${active.length?`<div class="status-strikes-list">${strikeCards}</div>`:''}
  </div>`;

  // Wire appeal buttons
  sec.querySelectorAll('.status-appeal-btn').forEach(b=>{
    b.onclick=()=>{
      const sid=b.dataset.strikeId,atype=b.dataset.appealType||'mod';
      const s=active.find(x=>x.id===sid);
      const ctx=s?{reason:s.reason||s.category,scope:s.type==='dm'?'dm':'chat',strike:s.strikeNum,until:s.expiresAt}:null;
      openAppealModal(atype,ctx);
    };
  });
}

/* ===== account modal wiring (continues from renderAccount) ===== */
function _wireAccountModalActions(){
  // wire tab switching
  document.querySelectorAll("[data-acct-tab]").forEach(btn=>{btn.onclick=()=>acctTabSwitch(btn.dataset.acctTab);});
  // wire export
  $("acctExport").onclick=()=>{downloadJSON({stats,history,unlocked,userId,userName,exported:new Date().toISOString()},"tempo-backup.json");};
  // wire delete account (danger zone)
  _wireDeleteAccount();
  // wire import
  $("acctImportBtn").onclick=()=>$("acctImportFile").click();
  $("acctImportFile").onchange=function(){const f=this.files[0];if(!f)return;const r=new FileReader();r.onload=e=>{try{const d=JSON.parse(e.target.result);if(d.stats){const s=d.stats;if(typeof s.maxWpm==='number')s.maxWpm=Math.min(Math.max(0,s.maxWpm),350);if(typeof s.runs==='number')s.runs=Math.min(Math.max(0,Math.floor(s.runs)),50000);if(typeof s.chars==='number')s.chars=Math.min(Math.max(0,Math.floor(s.chars)),10000000);if(typeof s.flawless==='number')s.flawless=Math.min(Math.max(0,Math.floor(s.flawless)),s.runs||0);if(typeof s.racesWon==='number')s.racesWon=Math.min(Math.max(0,Math.floor(s.racesWon)),50000);if(typeof s.dailies==='number')s.dailies=Math.min(Math.max(0,Math.floor(s.dailies)),50000);if(typeof s.totalSecs==='number')s.totalSecs=Math.min(Math.max(0,Math.floor(s.totalSecs)),s.runs?s.runs*600:0);if(typeof s.dailyWins==='number')s.dailyWins=Math.min(Math.max(0,Math.floor(s.dailyWins)),10000);if(typeof s.lb1Days==='number')s.lb1Days=Math.min(Math.max(0,Math.floor(s.lb1Days)),365);if(typeof s.nightOwl==='number')s.nightOwl=Math.min(Math.max(0,Math.floor(s.nightOwl)),50000);if(typeof s.numbersGame==='number')s.numbersGame=Math.min(Math.max(0,Math.floor(s.numbersGame)),50000);if(typeof s.turtleRun==='number')s.turtleRun=Math.min(Math.max(0,Math.floor(s.turtleRun)),1000);if(s.quoteLens&&typeof s.quoteLens==='object'){const valid=['short','medium','long'];s.quoteLens=Object.fromEntries(Object.entries(s.quoteLens).filter(([k])=>valid.includes(k)));}Object.assign(stats,s);}if(Array.isArray(d.history))history=d.history.filter(h=>h&&typeof h.wpm==='number'&&h.wpm>=0&&h.wpm<=350&&typeof h.acc==='number'&&h.acc>=0&&h.acc<=100).slice(0,200);if(Array.isArray(d.unlocked))unlocked=d.unlocked.filter(id=>typeof id==='string'&&ACHS.some(a=>a.id===id));if(d.userName){userName=d.userName;store.set("uname",userName);}save();saveStats();auditState();renderAccount();toast("data imported");}catch(err){toast("import failed: invalid file");}};r.readAsText(f);this.value="";};
  // wire recovery tab
  const wrap=$("acctRecoveryWrap");
  if(!wrap._wired){wrap._wired=true;
    const genBtn=document.createElement("button");genBtn.className="btn primary sm";genBtn.textContent="generate code";
    wrap.appendChild(genBtn);
    genBtn.onclick=()=>{const chars="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";let code="";for(let i=0;i<6;i++)code+=chars[Math.floor(Math.random()*chars.length)];
      wrap.innerHTML=`<div class="recovery-code-box"><div class="recovery-code-val">${code}</div><div style="font-size:11px;color:var(--sub2);margin-bottom:12px">generated ${new Date().toLocaleDateString()} — store this safely, it will not be shown again</div><button class="btn sm" id="acctCopyCode">copy code</button></div>`;
      $("acctCopyCode").onclick=()=>{navigator.clipboard.writeText(code).then(()=>toast("code copied")).catch(()=>toast(code));};
    };
  }
}
async function saveAccountName(){
  const n=$("acctName").value.trim();if(!n)return;
  if(isVulgarName(n)){toast("name not allowed");return;}
  const clean=censorText(n).slice(0,16);
  if(isVulgarName(clean)){toast("name not allowed");return;}
  const _ncPre=parseInt(localStorage.getItem('_nameChanges')||'0',10),_nmPre=isPremium?5:2;
  if(_ncPre>=_nmPre){toast("no name changes left ("+_nmPre+"/"+_nmPre+" used)");return;}
  const btn=$("acctSave");if(btn)btn.disabled=true;
  // Check username availability
  try{
    const chk=await fetch('/api/username?check='+encodeURIComponent(clean.toLowerCase())+'&uid='+encodeURIComponent(userId)).then(r=>r.json()).catch(()=>null);
    if(chk){
      if(chk.protected){_showUsernameTakenPopup(chk.msg||"name is taken");if(btn)btn.disabled=false;return;}
      if(!chk.available){toast("username already taken — choose a different one");if(btn)btn.disabled=false;return;}
    }
  }catch(e){}
  let serverRemaining=null;
  try{
    const tok=getUtok();
    if(userId&&tok){
      const r=await fetch('/api/room',{method:'POST',headers:{'Content-Type':'application/json','X-User-Token':tok},body:JSON.stringify({k:'uname:'+userId,v:clean})});
      const d=await r.json().catch(()=>({}));
      if(d.err==='name_limit'||d.err==='vulgar_name'){toast(d.err==='vulgar_name'?"name not allowed":"no name changes left");if(btn)btn.disabled=false;return;}
      if(!r.ok&&!d.ok){toast("save failed");if(btn)btn.disabled=false;return;}
      if(d.remaining!==undefined)serverRemaining=d.remaining;
      fetch('/api/username',{method:'POST',headers:{'Content-Type':'application/json','X-User-Token':tok},body:JSON.stringify({uid:userId,name:clean})}).catch(()=>{});
    }
    userName=clean;store.set("uname",clean);
    try{localStorage.setItem('_nameChanges',String(_ncPre+1));}catch(e){}
    const _remLocal=Math.max(0,_nmPre-(_ncPre+1));
    const _rem=serverRemaining!==null?serverRemaining:_remLocal;
    renderAccount();
    toast(_rem>0?"name saved · "+_rem+" change"+(_rem===1?"":"s")+" left":"name saved · no changes left");
  }catch(e){toast("save failed");}
  if(btn)btn.disabled=false;
}
function _showUsernameTakenPopup(msg){
  const old=document.getElementById('_unTaken');if(old)old.remove();
  const el=document.createElement('div');el.id='_unTaken';el.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.82);display:flex;align-items:center;justify-content:center;z-index:99999;font-family:"JetBrains Mono",monospace';
  el.innerHTML=`<div style="background:#0c0e13;border:1px solid rgba(232,97,92,.35);border-radius:18px;padding:36px 32px;max-width:400px;width:92%;text-align:center"><div style="font-size:32px;margin-bottom:14px">🚫</div><div style="font-size:16px;font-weight:700;color:#e8615c;font-family:'Bricolage Grotesque',sans-serif;margin-bottom:10px">name unavailable</div><p style="color:#727888;font-size:13px;line-height:1.7;margin-bottom:20px">${escHtml(msg)}</p><button class="btn primary sm" id="_unTakenOk">got it</button></div>`;
  document.body.appendChild(el);
  el.onclick=e=>{if(e.target===el)el.remove();};
  el.querySelector('#_unTakenOk').onclick=()=>el.remove();
}
/* ===== appeal modal ===== */
let _appealType='cheat',_appealContext=null;
function openAppealModal(type,context){
  _appealType=type==='mod'?'mod':'cheat';
  _appealContext=context||null;
  const old=$("appealModal");if(old)old.remove();
  const el=document.createElement("div");el.className="modal-bg";el.id="appealModal";
  const title=_appealType==='mod'?'appeal moderation action':'submit an appeal';
  const body=_appealType==='mod'
    ?'Explain why you believe the moderation action was wrong. Be specific about the message context, what was happening in the conversation, and why the flag was a mistake. Vague appeals are less likely to be approved.'
    :'Explain why you believe the cheater flag was applied in error. Be specific — vague appeals are less likely to be reviewed favorably.';
  let ctxHtml='';
  if(_appealType==='mod'&&_appealContext){
    const c=_appealContext;
    const lines=[];
    if(c.reason)lines.push('<div style="font-size:11px;color:var(--sub2);margin-bottom:2px">flag reason</div><div style="font-size:13px;color:var(--text);margin-bottom:6px">'+escHtml(c.reason)+'</div>');
    if(c.scope)lines.push('<div style="font-size:11px;color:var(--sub2);margin-bottom:2px">scope</div><div style="font-size:13px;color:var(--text);margin-bottom:6px">'+escHtml(c.scope==='dm'?'direct messages':'chat / friends')+'</div>');
    if(c.strike)lines.push('<div style="font-size:11px;color:var(--sub2);margin-bottom:2px">strike</div><div style="font-size:13px;color:var(--text);margin-bottom:6px">'+c.strike+' / 4</div>');
    ctxHtml='<div style="background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06);border-radius:8px;padding:10px 12px;margin:0 0 10px">'+lines.join('')+'</div>';
  }
  el.innerHTML=`<div class="modal" style="max-width:460px"><div class="modal-head"><h3>${escHtml(title)}</h3><button class="x-btn" id="appealX">✕</button></div><p>${escHtml(body)}</p>${ctxHtml}<textarea id="appealReason" placeholder="describe what happened (min 10 characters)…" style="margin-top:6px"></textarea><div id="appealMsg" style="font-size:12px;color:var(--sub2);margin-top:10px;min-height:16px"></div><div class="modal-actions"><button class="btn" id="appealCancel">cancel</button><button class="btn primary" id="appealSubmit">submit appeal</button></div></div>`;
  document.body.appendChild(el);
  el.onclick=e=>{if(e.target===el)closeAppealModal();};
  $("appealX").onclick=()=>closeAppealModal();
  $("appealCancel").onclick=()=>closeAppealModal();
  $("appealSubmit").onclick=()=>submitAppeal();
  requestAnimationFrame(()=>el.classList.add("show"));
  modalOpen=true;
}
function closeAppealModal(){const m=$("appealModal");if(m)m.remove();modalOpen=false;renderAccount();}
async function submitAppeal(){const btn=$("appealSubmit");const reason=($("appealReason").value||"").trim();const msg=$("appealMsg");if(reason.length<10){msg.textContent="please write at least 10 characters";msg.style.color="var(--error)";return;}btn.disabled=true;btn.textContent="submitting…";try{const r=await fetch("/api/appeal",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({userId,reason,appealType:_appealType})});const d=await r.json();if(d.ok){msg.textContent="appeal submitted — we'll review it shortly";msg.style.color="var(--accent)";btn.textContent="submitted";const asSt=$("acctAppealStatus");if(asSt)asSt.innerHTML='<span style="color:#ffd36b">⏳ appeal pending — we\'ll review it shortly</span>';setTimeout(()=>closeAppealModal(),1500);}else if(d.err==="already_pending"){msg.textContent="you already have a pending appeal";msg.style.color="var(--sub2)";btn.disabled=false;btn.textContent="submit appeal";}else if(d.err==="already_approved"){msg.textContent="your appeal was already approved — reload the page";msg.style.color="var(--accent)";btn.disabled=false;btn.textContent="submit appeal";}else{msg.textContent="submission failed — try again";msg.style.color="var(--error)";btn.disabled=false;btn.textContent="submit appeal";}}catch(e){msg.textContent="network error — try again";msg.style.color="var(--error)";btn.disabled=false;btn.textContent="submit appeal";}}
/* ===== report modal ===== */
function openReportModal(){
  const old=$("reportModal");if(old)old.remove();
  const ua=navigator.userAgent;
  const browserName=/Edg\//.test(ua)?'Edge':/OPR\//.test(ua)?'Opera':/Chrome\//.test(ua)?'Chrome':/Firefox\//.test(ua)?'Firefox':(/Safari\//.test(ua)&&!/Chrome/.test(ua))?'Safari':'Unknown';
  const bvm=ua.match(browserName==='Edge'?/Edg\/([\d.]+)/:browserName==='Firefox'?/Firefox\/([\d.]+)/:browserName==='Chrome'?/Chrome\/([\d.]+)/:browserName==='Opera'?/OPR\/([\d.]+)/:/Version\/([\d.]+)/);
  const browserVer=bvm?bvm[1]:'';
  const os=/Windows/.test(ua)?'Windows':/Mac/.test(ua)?'macOS':/Linux/.test(ua)?'Linux':/Android/.test(ua)?'Android':/iPhone|iPad/.test(ua)?'iOS':'Unknown';
  const envStr='OS: '+os+'\nBrowser: '+browserName+(browserVer?' '+browserVer:'');
  const selSt='background:var(--panel);border:1px solid var(--panel-line);border-radius:8px;color:var(--text);font-family:var(--mono);font-size:12px;padding:7px 10px;width:100%';
  const lblSt='font-size:11px;color:var(--sub2);text-transform:uppercase;letter-spacing:.08em;margin-bottom:5px';
  const opts='<option value="">—</option><option value="yes">yes</option><option value="no">no</option><option value="na">N/A</option>';
  const dbgLabels=['logged in','logged out','incognito + logged in','incognito + logged out'];
  const dbgGrid='<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:16px">'+dbgLabels.map((l,i)=>'<div><div style="'+lblSt+'">'+l+'?</div><select id="reptDbg'+i+'" style="'+selSt+'">'+opts+'</select></div>').join('')+'</div>';
  modalOpen=true;
  const el=document.createElement("div");el.className="modal-bg show";el.id="reportModal";
  el.innerHTML=`<div class="modal wide">
<div class="modal-head"><h3>submit a report</h3><button class="x-btn" id="reptX">✕</button></div>
<div style="margin-bottom:14px"><div style="${lblSt}">report type</div><select id="reptType" style="${selSt};font-size:13px;padding:10px 14px"><option value="bug">🐛 bug report</option><option value="security">🔒 security report</option><option value="feature">💡 feature request</option></select></div>
<div style="margin-bottom:14px"><div style="${lblSt}">title <span style="color:var(--error)">*</span></div><input type="text" id="reptTitle" placeholder="brief summary" maxlength="120"></div>
<div id="reptBugSec">
<div style="font-size:12px;color:var(--sub2);background:rgba(255,255,255,.04);padding:10px 14px;border-radius:8px;border:1px solid rgba(255,255,255,.07);margin-bottom:12px;line-height:1.65">Thanks for taking the time to report this! Clear your cache first — many issues are fixed in the latest version. Not sure how? <a href="https://www.pcmag.com/how-to/how-to-clear-your-cache-on-any-browser" target="_blank" rel="noopener" style="color:var(--accent)">see guide →</a></div>
<label style="display:flex;align-items:flex-start;gap:9px;font-size:12.5px;color:var(--text);cursor:pointer;margin-bottom:10px;line-height:1.5"><input type="checkbox" id="reptCacheCleared" style="margin-top:2px;flex-shrink:0"> I have cleared my cache before reporting</label>
<label style="display:flex;align-items:flex-start;gap:9px;font-size:12.5px;color:var(--text);cursor:pointer;margin-bottom:16px;line-height:1.5"><input type="checkbox" id="reptSearched" style="margin-top:2px;flex-shrink:0"> I have searched existing reports and confirmed this hasn't been reported already</label>
<div style="${lblSt};margin-bottom:10px">basic debugging</div>
<div style="font-size:11.5px;color:var(--sub2);margin-bottom:12px">Check when the issue occurs and when it doesn't — this speeds up diagnosis significantly.</div>
${dbgGrid}
<div style="margin-bottom:12px"><div style="${lblSt}">account config <span style="font-size:10px;opacity:.6">(optional)</span></div><textarea id="reptConfig" style="height:70px" placeholder="go to Settings → import/export → export config, then paste here"></textarea></div>
<div style="margin-bottom:12px"><div style="${lblSt}">current behavior <span style="color:var(--error)">*</span></div><textarea id="reptCurrent" placeholder="what is happening?"></textarea></div>
<div style="margin-bottom:12px"><div style="${lblSt}">expected behavior <span style="color:var(--error)">*</span></div><textarea id="reptExpected" placeholder="what should happen instead?"></textarea></div>
<div style="margin-bottom:12px"><div style="${lblSt}">steps to reproduce <span style="color:var(--error)">*</span></div><textarea id="reptSteps" placeholder="1. Go to...&#10;2. Click on...&#10;3. See error"></textarea></div>
<div style="margin-bottom:12px"><div style="${lblSt}">environment <span style="font-size:10px;opacity:.6">(auto-filled)</span></div><textarea id="reptEnv" style="height:60px;opacity:.7" readonly></textarea></div>
<div style="margin-bottom:12px"><div style="${lblSt}">anything else?</div><textarea id="reptMisc" placeholder="links, context, screenshots…"></textarea></div>
</div>
<div id="reptSecSec" style="display:none">
<div style="font-size:12px;color:var(--sub2);background:rgba(232,97,92,.07);padding:10px 14px;border-radius:8px;border:1px solid rgba(232,97,92,.18);margin-bottom:14px;line-height:1.6">Security reports are handled confidentially. Please do not publicly disclose the issue before we've had a chance to address it.</div>
<div style="margin-bottom:12px"><div style="${lblSt}">vulnerability description <span style="color:var(--error)">*</span></div><textarea id="reptSecDesc" placeholder="describe the vulnerability you found"></textarea></div>
<div style="margin-bottom:12px"><div style="${lblSt}">steps to reproduce</div><textarea id="reptSecSteps" placeholder="how to reproduce this issue"></textarea></div>
<div style="margin-bottom:12px"><div style="${lblSt}">potential impact</div><textarea id="reptSecImpact" placeholder="what could an attacker do with this?"></textarea></div>
</div>
<div id="reptFeatSec" style="display:none">
<div style="margin-bottom:12px"><div style="${lblSt}">feature description <span style="color:var(--error)">*</span></div><textarea id="reptFeatDesc" placeholder="describe the feature you'd like to see"></textarea></div>
<div style="margin-bottom:12px"><div style="${lblSt}">use case</div><textarea id="reptUseCase" placeholder="how would this improve your experience?"></textarea></div>
</div>
<div style="display:flex;gap:12px;flex-wrap:wrap;font-size:11px;color:var(--sub2);padding:10px 12px;background:rgba(255,255,255,.03);border-radius:8px;border:1px solid var(--panel-line);margin-bottom:12px">
<span>account: <b style="color:var(--text)">${escHtml(userName||'—')}</b></span><span>id: <b style="color:var(--text)">${escHtml(userId||'—')}</b></span><span>browser: <b style="color:var(--text)">${escHtml(browserName+(browserVer?' '+browserVer:''))}</b></span>
</div>
<div id="reptMsg" style="font-size:12px;min-height:18px;margin-bottom:8px;color:var(--error)"></div>
<div class="modal-actions"><button class="btn" id="reptCancel">cancel</button><button class="btn primary" id="reptSubmit">submit report →</button></div>
</div>`;
  document.body.appendChild(el);
  el.onclick=e=>{if(e.target===el)closeReportModal();};
  document.getElementById("reptX").onclick=closeReportModal;
  document.getElementById("reptCancel").onclick=closeReportModal;
  document.getElementById("reptSubmit").onclick=submitReport;
  const envEl=document.getElementById("reptEnv");if(envEl)envEl.value=envStr+(userId?'\nAccount ID: '+userId:'');
  try{const cfgEl=document.getElementById("reptConfig");if(cfgEl)cfgEl.value=JSON.stringify(cfg);}catch(e){}
  document.getElementById("reptType").onchange=function(){
    const t=this.value;
    document.getElementById("reptBugSec").style.display=t==="bug"?"":"none";
    document.getElementById("reptSecSec").style.display=t==="security"?"":"none";
    document.getElementById("reptFeatSec").style.display=t==="feature"?"":"none";
  };
}
function closeReportModal(){const m=$("reportModal");if(m)m.remove();modalOpen=false;}
async function submitReport(){
  const btn=document.getElementById("reptSubmit"),msg=document.getElementById("reptMsg");
  const type=document.getElementById("reptType").value;
  const title=(document.getElementById("reptTitle").value||"").trim();
  msg.style.color="var(--error)";
  if(!title||title.length<3){msg.textContent="title must be at least 3 characters";return;}
  const body={title,userId,type};
  if(type==="bug"){
    if(!document.getElementById("reptCacheCleared").checked){msg.textContent="please confirm you have cleared your cache";return;}
    if(!document.getElementById("reptSearched").checked){msg.textContent="please confirm you have searched existing reports";return;}
    const cur=(document.getElementById("reptCurrent").value||"").trim();
    const exp=(document.getElementById("reptExpected").value||"").trim();
    const steps=(document.getElementById("reptSteps").value||"").trim();
    if(!cur){msg.textContent="please describe the current behavior";return;}
    if(!exp){msg.textContent="please describe the expected behavior";return;}
    if(!steps){msg.textContent="please provide steps to reproduce";return;}
    const dbgLabels=["logged in","logged out","incognito + logged in","incognito + logged out"];
    const dbg=dbgLabels.map((l,i)=>l+": "+(document.getElementById("reptDbg"+i).value||"—")).join(" | ");
    const env=(document.getElementById("reptEnv").value||"").trim();
    const misc=(document.getElementById("reptMisc").value||"").trim();
    const config=(document.getElementById("reptConfig").value||"").trim();
    let desc="[Bug Report]\n\nDebug: "+dbg+"\n\n";
    if(config)desc+="Config: "+config.slice(0,300)+"\n\n";
    desc+="Current Behavior:\n"+cur+"\n\nExpected Behavior:\n"+exp+"\n\nSteps To Reproduce:\n"+steps+"\n\nEnvironment:\n"+env;
    if(misc)desc+="\n\nAnything else:\n"+misc;
    body.desc=desc;body.browser=navigator.userAgent.slice(0,200);
  }else if(type==="security"){
    const sd=(document.getElementById("reptSecDesc").value||"").trim();
    if(!sd){msg.textContent="please describe the vulnerability";return;}
    const ss=(document.getElementById("reptSecSteps").value||"").trim(),si=(document.getElementById("reptSecImpact").value||"").trim();
    let desc="[Security Report]\n\nVulnerability:\n"+sd;
    if(ss)desc+="\n\nSteps:\n"+ss;if(si)desc+="\n\nImpact:\n"+si;
    body.desc=desc;body.browser=navigator.userAgent.slice(0,200);
  }else if(type==="feature"){
    const fd=(document.getElementById("reptFeatDesc").value||"").trim();
    if(!fd){msg.textContent="please describe the feature";return;}
    const uc=(document.getElementById("reptUseCase").value||"").trim();
    let desc="[Feature Request]\n\nDescription:\n"+fd;
    if(uc)desc+="\n\nUse Case:\n"+uc;
    body.desc=desc;
  }
  btn.disabled=true;btn.textContent="submitting…";
  try{
    const r=await fetch("/api/bugreport",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
    const d=await r.json();
    if(d.ok){
      msg.style.color="var(--accent)";msg.textContent="✓ report submitted — thank you!";
      try{localStorage.setItem('_bugRepBadge','1');}catch(e){}
      btn.textContent="submitted ✓";setTimeout(closeReportModal,2000);
    }else if(d.err==="rate_limited"){msg.textContent="too many reports recently — try again later";btn.disabled=false;btn.textContent="submit report →";
    }else{msg.textContent=(d.err||"submission failed")+" — try again";btn.disabled=false;btn.textContent="submit report →";}
  }catch(e){msg.textContent="network error — try again";btn.disabled=false;btn.textContent="submit report →";}
}
function renderFriends(){
  const el=$("friendList");if(!el)return;
  let html='<div style="margin-bottom:16px"><div style="font-size:12px;color:var(--sub2);margin-bottom:8px">send friend request by username or id</div><div style="display:flex;gap:8px"><input id="freqInput" type="text" placeholder="username or id" style="flex:1;font-size:13px" maxlength="40"><button class="btn sm primary" id="freqSend">send</button></div></div>';
  if(freqList.length){
    html+='<div style="margin-bottom:16px"><div style="font-size:12px;color:var(--sub2);margin-bottom:8px">incoming requests ('+freqList.length+')</div><div class="lb-list">';
    html+=freqList.map(r=>`<div class="lb-row"><span class="lb-name">${escHtml(r.name||r.id)}${r.dev?'<span style="font-size:10px;color:var(--accent);margin-left:4px">DEV</span>':''}</span><span style="font-size:10px;color:var(--sub2);flex:none">${r.id.slice(0,10)}</span><button class="btn sm" data-accp="${r.id}" data-acpn="${escHtml(r.name||r.id)}" data-acpd="${r.dev?'1':''}" style="margin-left:auto;font-size:11px;padding:4px 9px">accept</button><button class="btn sm" data-deny="${r.id}" style="font-size:11px;padding:4px 9px;color:var(--error)">deny</button></div>`).join("");
    html+='</div></div>';
  }
  if(friends.length){
    html+='<div style="font-size:12px;color:var(--sub2);margin-bottom:8px">friends ('+friends.length+')</div><div class="lb-list">';
    html+=friends.map(f=>`<div class="lb-row"><span class="lb-name">${escHtml(f.name)}${f.dev?'<span style="font-size:10px;color:var(--accent);margin-left:4px">DEV</span>':''}</span><span style="font-size:10px;color:var(--sub2);flex:none">${f.id.slice(0,10)}</span><button class="btn sm" data-delf="${f.id}" style="margin-left:auto;font-size:11px;padding:4px 9px">remove</button></div>`).join("");
    html+='</div>';
  }else if(!freqList.length){
    html+='<div class="lb-empty">no friends yet — add someone by username or id above, tap a name in chat to send a request, or ☆ save players from the leaderboard</div>';
  }
  el.innerHTML=html;
  const freqSend=el.querySelector("#freqSend");
  if(freqSend)freqSend.onclick=()=>{const inp=el.querySelector("#freqInput");sendFriendReq(inp?inp.value:"");if(inp)inp.value="";};
  el.querySelectorAll("[data-accp]").forEach(b=>b.onclick=()=>acceptFriendReq(b.dataset.accp,b.dataset.acpn,!!b.dataset.acpd));
  el.querySelectorAll("[data-deny]").forEach(b=>b.onclick=()=>denyFriendReq(b.dataset.deny));
  el.querySelectorAll("[data-delf]").forEach(b=>b.onclick=()=>{removeFriend(b.dataset.delf);});
}
/* ===== account setup flow ===== */
function openSetup(name){
  if(localStorage.getItem("g_setup")||stats.userRank||$("setupModal"))return;
  const el=document.createElement("div");
  el.className="modal-bg";el.id="setupModal";
  el.innerHTML=`<div class="modal setup-modal"><div class="setup-header"><div class="setup-logo">tempo<span class="setup-dot">.</span></div><div class="setup-sub">one quick step before you start</div></div><div class="setup-fields"><div class="setup-field"><label class="setup-label">display name</label><input type="text" id="setupName" class="setup-input" maxlength="16" placeholder="your name" autocomplete="off"><div id="setupNameErr" style="display:none;color:#e8615c;font-size:11px;margin-top:4px">that name isn't allowed — please choose another</div></div><div class="setup-row"><div class="setup-field"><label class="setup-label">age <span class="setup-optional">(optional)</span></label><input type="number" id="setupAge" class="setup-input" min="1" max="120" placeholder="—"></div><div class="setup-field" style="flex:2"><label class="setup-label">how did you find tempo?</label><div class="cust-sel" id="setupSourceWrap"><button type="button" class="setup-input cust-sel-btn" id="setupSourceBtn">— select —</button><div class="cust-sel-opts" id="setupSourceOpts"><button type="button" data-val="">— select —</button><button type="button" data-val="search">search engine</button><button type="button" data-val="social">social media</button><button type="button" data-val="friend">a friend</button><button type="button" data-val="precisionworkz">precisionworkz.net</button><button type="button" data-val="other">other</button></div></div><input type="hidden" id="setupSource" value=""></div></div></div><div class="modal-actions"><button class="btn primary" id="setupDone">get started →</button></div></div>`;
  document.body.appendChild(el);
  requestAnimationFrame(()=>el.classList.add("show"));
  const sn=el.querySelector("#setupName");if(sn){sn.value=name||userName;setTimeout(()=>sn.focus(),50);}
  el.querySelector("#setupDone").onclick=submitSetup;
  el.querySelector("#setupName").onkeydown=e=>{if(e.key==="Enter")submitSetup();};
  const _btn=el.querySelector("#setupSourceBtn"),_opts=el.querySelector("#setupSourceOpts");
  _btn.onclick=e=>{e.stopPropagation();const o=_opts.classList.contains("show");_opts.classList.toggle("show",!o);_btn.classList.toggle("open",!o);};
  _opts.querySelectorAll("button").forEach(b=>b.onclick=()=>{el.querySelector("#setupSource").value=b.dataset.val;_btn.textContent=b.textContent;_opts.querySelectorAll("button").forEach(x=>x.classList.remove("chosen"));b.classList.add("chosen");_opts.classList.remove("show");_btn.classList.remove("open");});
  document.addEventListener("click",function _setupOutside(){if(!$("setupModal")){document.removeEventListener("click",_setupOutside);return;}_opts.classList.remove("show");_btn.classList.remove("open");});
  modalOpen=true;
}
function submitSetup(){
  const n=($("setupName").value||"").trim().slice(0,16);
  const age=parseInt($("setupAge").value,10)||0;
  const src=$("setupSource").value;
  if(n){const _V=[/nigger/i,/nigga/i,/nigg[a-z]/i,/chink/i,/gook/i,/spick/i,/kike/i,/wetback/i,/beaner/i,/\bcoon\b/i,/faggot/i,/fagot/i,/tranny/i,/retard/i,/\bcunt\b/i,/motherfuck/i,/cocksucker/i,/\bfag\b/i,/\bslut\b/i,/\bwhore\b/i,/\bdyke\b/i,/sandnig/i,/towelhead/i,/raghead/i];if(_V.some(rx=>rx.test(n))){const err=$("setupNameErr");if(err)err.style.display="";return;}const err=$("setupNameErr");if(err)err.style.display="none";userName=n;store.set("uname",n);}
  try{if(age>0)localStorage.setItem("g_age",String(age));if(src)localStorage.setItem("g_src",src);localStorage.setItem("g_setup","1");}catch(e){}
  const sm=$("setupModal");if(sm)sm.remove();
  modalOpen=false;
  renderAccount();toast("welcome to tempo, "+(n||userName)+"!");
  if(_pendingIdSync){_pendingIdSync=false;setTimeout(()=>showIdSyncModal('new'),300);}
}

/* ===== Google Sign-In ===== */
const GOOGLE_CLIENT_ID="741077647991-4d07vi6095gk8pcpnsvanf7tl4j3tol4.apps.googleusercontent.com";
const _GOOGLE_ALLOWED=["tempogames.net","www.tempogames.net","hiddenjeweltucson.net","www.hiddenjeweltucson.net","localhost"];
let _gsiPromise=null,_gsiReady=false;
function loadGsi(){
  if(_gsiPromise)return _gsiPromise;
  if(!_GOOGLE_ALLOWED.includes(location.hostname))return Promise.reject();
  _gsiPromise=new Promise((res,rej)=>{
    const s=document.createElement('script');
    s.src='https://accounts.google.com/gsi/client';
    s.async=true;s.defer=true;
    s.onload=()=>{_gsiReady=true;try{google.accounts.id.initialize({client_id:GOOGLE_CLIENT_ID,callback:handleGoogleCred,auto_select:false});}catch(e){}res();};
    s.onerror=()=>{_gsiPromise=null;rej();};
    document.head.appendChild(s);
  });
  return _gsiPromise;
}
window.loadGsi=loadGsi;
function initGoogleSignIn(){loadGsi().catch(()=>{});}
async function renderGoogleBtn(){
  const div=$("googleSignInDiv");if(!div)return;div.innerHTML="";
  if(googleSignedIn){
    const pic=googlePic?`<img src="${escHtml(googlePic)}" class="gs-pic" alt="profile">`:`<div class="gs-pic" style="background:var(--panel);display:flex;align-items:center;justify-content:center;font-size:18px">◉</div>`;
    div.innerHTML=`<div class="google-signed-card">${pic}<div class="gs-info"><div class="gs-name">${escHtml(userName)}</div><div class="gs-label">signed in with Google</div></div><button class="btn sm" id="googleSignOutBtn">sign out</button></div>`;
    $("googleSignOutBtn").onclick=signOutGoogle;
    return;
  }
  if(!GOOGLE_CLIENT_ID)return;
  try{await loadGsi();}catch(e){return;}
  if(typeof google==="undefined"||!google.accounts)return;
  try{google.accounts.id.renderButton(div,{theme:"outline",size:"medium",text:"signin_with",shape:"pill",logo_alignment:"left"});}catch(e){}}
function signOutGoogle(){
  // v2.4: signing out of Google must also drop everything that was tied to
  // the online identity — premium flag, dev session, user session token,
  // and (when dual-identity is fully enabled) the active uid switches back
  // to _localUid. Without this, Ctrl+Shift+D would still authenticate and
  // server fetches would still return online data because userId was
  // unchanged.
  googlePic="";googleSignedIn=false;
  store.set("_gpic","");store.set("_glogin","");
  try{if(typeof google!=='undefined'&&google.accounts)google.accounts.id.revoke(userId,()=>{});}catch(e){}
  try{localStorage.removeItem("g_setup");}catch(e){}
  // Wipe online-only credentials
  try{localStorage.removeItem('_utok');}catch(e){}
  try{sessionStorage.removeItem('_devSess');}catch(e){}
  try{localStorage.removeItem('_devSess');}catch(e){} // belt+suspenders for old installs
  _devCreds=null;_googleCredential=null;
  isPremium=false;_permaLinked=false;_permaPending=false;
  // Swap active uid to the local-only identity (creating one on demand).
  try{
    const localUid=_getOrCreateLocalUid();
    if(localUid&&localUid!==userId){_swapActiveUid(localUid,'local');}
  }catch(e){}
  renderAccount();toast("signed out of Google");}
// ─── dual-identity helpers (v2.4) ─────────────────────────────────────────
// _localUid is the device's anonymous identity; _googleUid is whatever uid
// is bound to the currently-linked Google account. The active `userId`
// global swaps between them on sign-in/sign-out. Each slot owns its own
// stats/badges/history payload in localStorage, so signing out instantly
// reveals fresh local stats and signing in restores the online ones.
function _getOrCreateLocalUid(){
  try{
    let v=localStorage.getItem('_localUid');
    if(v&&v.length>=4)return v;
    v='u'+Math.random().toString(36).slice(2,12);
    localStorage.setItem('_localUid',v);
    return v;
  }catch(e){return userId||'';}
}
function _saveSlot(slot){
  try{
    localStorage.setItem('stats_'+slot,JSON.stringify(stats));
    localStorage.setItem('badges_'+slot,JSON.stringify(unlocked));
    localStorage.setItem('history_'+slot,JSON.stringify(history));
  }catch(e){}
}
function _loadSlot(slot){
  try{
    const s=localStorage.getItem('stats_'+slot);
    if(s){const p=JSON.parse(s);if(p&&typeof p==='object'){for(const k of Object.keys(stats))if(k in p)stats[k]=p[k];}}
    else{// fresh local mode — reset numeric counters
      const fresh={runs:0,chars:0,flawless:0,racesWon:0,dailies:0,maxWpm:0,totalSecs:0,dailyWins:0,lb1Days:0,nightOwl:0,numbersGame:0,turtleRun:0,spamRuns:0,userRank:0,quoteLens:{},days:{},langs:{}};
      for(const k of Object.keys(fresh))stats[k]=fresh[k];
    }
    const b=localStorage.getItem('badges_'+slot);
    unlocked=b?(JSON.parse(b)||[]):[];
    const h=localStorage.getItem('history_'+slot);
    history=h?(JSON.parse(h)||[]):[];
  }catch(e){}
}
function _swapActiveUid(newUid,slot){
  // Persist whatever was loaded against the old slot first.
  const oldSlot=googleSignedIn?'online':'local';
  _saveSlot(oldSlot);
  userId=newUid;
  try{localStorage.setItem('uid',newUid);}catch(e){}
  _loadSlot(slot);
  // Refresh derived UI state
  store.set('stats',JSON.stringify(stats));
  store.set('badges',JSON.stringify(unlocked));
  checkAchievements&&checkAchievements();
}
function handleGoogleCred(response){
  try{
    const payload=JSON.parse(atob(response.credential.split(".")[1].replace(/-/g,"+").replace(/_/g,"/")));
    _googleEmail=(payload.email||"").toLowerCase().trim();
    const name=(payload.given_name||payload.name||"").trim().slice(0,16);
    if(name){userName=name||userName;store.set("uname",userName);}
    if(payload.picture){googlePic=payload.picture;store.set("_gpic",googlePic);}
    googleSignedIn=true;store.set("_glogin","1");_googleCredential=response.credential;console.log('tempo · signed in as '+userName);checkAchievements();
    if(userId){
      fetch("/api/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({userId,googleToken:response.credential})})
        .then(r=>r.json().catch(()=>null))
        .then(async rd=>{
          if(!rd)return;
          if(rd.banned){let _tr=null;try{const _r=await fetch('/api/status-check?uid='+encodeURIComponent(userId));const _d=await _r.json();_tr=_d.reason||null;}catch(e){}signOutGoogle();try{localStorage.removeItem('_utok');localStorage.removeItem('uid');}catch(e){}showTerminatedPopup(_tr);return;}
          if(rd.sessionToken)setUtok(rd.sessionToken);
          if(rd.linkedUserId&&rd.linkedUserId!==userId){
              // Part 4: one-time merge of local data into the canonical account
              const mergeFlag='_merged:'+rd.linkedUserId;
              if(!localStorage.getItem(mergeFlag)){
                try{
                  const[sr,br]=await Promise.all([getShared('ustats:'+rd.linkedUserId),getShared('ubadges:'+rd.linkedUserId)]);
                  if(sr&&typeof sr==='object'){
                    const nk=['runs','chars','flawless','racesWon','dailies','maxWpm','totalSecs','dailyWins','lb1Days','nightOwl','numbersGame','turtleRun','spamRuns'];
                    for(const k of nk)if(typeof sr[k]==='number'&&sr[k]>(stats[k]||0))stats[k]=sr[k];
                    if(sr.days&&typeof sr.days==='object')Object.assign(stats.days,sr.days);
                    if(sr.langs&&typeof sr.langs==='object')Object.assign(stats.langs,sr.langs);
                    if(sr.quoteLens&&typeof sr.quoteLens==='object')Object.assign(stats.quoteLens,sr.quoteLens);
                    store.set('stats',JSON.stringify(stats));
                  }
                  if(Array.isArray(br)&&br.length){unlocked=[...new Set([...unlocked,...br])];store.set('badges',JSON.stringify(unlocked));}
                }catch(e){}
                localStorage.setItem(mergeFlag,'1');
              }
              // v2.4: save the local slot before swapping, then activate online slot.
              try{_saveSlot('local');}catch(e){}
              try{localStorage.setItem('_googleUid',rd.linkedUserId);}catch(e){}
              _swapActiveUid(rd.linkedUserId,'online');
              localStorage.setItem('_gsync','1');
              await saveStatsToServer();
              await loadStatsFromServer();
              await refreshPermalinkState();
              try{const r=await fetch('/api/premium?userId='+encodeURIComponent(userId));const d=await r.json();isPremium=!!(d.ok&&d.premium);}catch(e){}
              if(isPremium)_hideAdsForPremium();
              checkAchievements();renderAccount();
              if(chatOpen&&chatActiveTab==="dms")fetchDMInbox();
              showIdSyncModal('restored');
              return;
            }
          localStorage.setItem('_gsync','1');
          if(rd.rank&&!stats.userRank){stats.userRank=rd.rank;saveStats();}checkAchievements();
          if(!$('setupModal')){showIdSyncModal('new');}else{_pendingIdSync=true;}
        }).catch(()=>{});
    }
    toast("signed in as "+(payload.name||name||"user"));
    renderAccount();
    openSetup(name);
    _checkDevWelcome();
  }catch(e){toast("sign-in error");}}
/* ===== ID Sync Modal ===== */
function showIdSyncModal(mode){
  if(localStorage.getItem('_idSyncSeen'))return;
  if($('idSyncModal')||$('setupModal'))return;
  const titles={new:'account backed up',restored:'welcome back!',existing:'account is Google-backed'};
  const descs={
    new:'Your tempo ID is now permanently linked to your Google account. Sign in with Google on any device to restore all your stats, badges, and settings.',
    restored:'Your account has been restored via Google. All your stats, badges, and settings are synced.',
    existing:'Your progress is saved to your Google account. Sign in with Google on any device to restore your full account at any time.',
  };
  const el=document.createElement('div');el.className='modal-bg';el.id='idSyncModal';
  el.innerHTML=`<div class="modal" style="max-width:440px">
    <div class="modal-head"><h3 style="font-size:16px">${titles[mode]==='welcome back!'?'✓ ':mode==='account backed up'?'🔗 ':'🔗 '}${escHtml(titles[mode])}</h3></div>
    <p style="font-size:13px;color:var(--sub2);line-height:1.75;margin-bottom:18px">${descs[mode]}</p>
    <div style="background:var(--panel);border:1px solid var(--panel-line);border-radius:11px;padding:13px 15px;margin-bottom:18px">
      <div style="font-size:10px;color:var(--sub2);text-transform:uppercase;letter-spacing:.08em;margin-bottom:7px">your permanent id</div>
      <div style="display:flex;align-items:center;gap:8px">
        <code id="idSyncIdVal" style="font-size:14px;flex:1;user-select:all;color:var(--accent)">${escHtml(userId)}</code>
        <button class="btn sm" id="idSyncCopy">copy</button>
      </div>
    </div>
    <div class="modal-actions"><button class="btn primary" id="idSyncGotIt">got it →</button></div>
  </div>`;
  document.body.appendChild(el);
  requestAnimationFrame(()=>el.classList.add('show'));
  modalOpen=true;
  $('idSyncCopy').onclick=()=>{navigator.clipboard.writeText(userId).then(()=>toast('id copied')).catch(()=>toast(userId));};
  $('idSyncGotIt').onclick=()=>{localStorage.setItem('_idSyncSeen','1');el.remove();modalOpen=false;};
  // v2.12: the "I already have an account on another device" details panel
  // (merge.js code-confirmation flow) was removed from this modal. Sign-in
  // now routes you to your canonical uid automatically via the sub2uid
  // index on the server, so a manual merge UI was redundant.
}
/* ===== merge code check (old device sees code) ===== */
async function checkPendingMerge(){if(!userId)return;try{const r=await fetch('/api/merge?check='+encodeURIComponent(userId));if(!r.ok)return;const d=await r.json();if(d.ok&&d.pending&&d.pending.code)showMergeCodeNotification(d.pending.code,d.pending.expiresIn);}catch(e){}}
function showMergeCodeNotification(code,expiresIn){const existing=document.getElementById('mergeCodeNotif');if(existing)existing.remove();const mins=Math.max(1,Math.ceil(expiresIn/60));const el=document.createElement('div');el.id='mergeCodeNotif';el.style.cssText='position:fixed;bottom:80px;left:50%;transform:translateX(-50%);background:var(--panel);border:1px solid var(--panel-line);border-radius:11px;padding:14px 20px;z-index:9999;max-width:320px;width:90%;text-align:center;box-shadow:0 4px 24px rgba(0,0,0,.35)';el.innerHTML=`<div style="font-size:11px;color:var(--sub2);margin-bottom:8px">merge code for this account</div><div style="font-size:32px;font-family:var(--mono);letter-spacing:.2em;color:var(--accent);margin-bottom:8px">${escHtml(String(code))}</div><div style="font-size:11px;color:var(--sub2);margin-bottom:12px">enter this on your new device · expires in ${mins}m</div><button style="background:none;border:1px solid var(--panel-line);color:var(--sub);font-family:inherit;font-size:11px;padding:5px 14px;border-radius:7px;cursor:pointer" onclick="this.closest('#mergeCodeNotif').remove()">dismiss</button>`;document.body.appendChild(el);}
/* ===== premium modal ===== */
const _premSectionsHTML=`<div class="pm-sections">
  <div class="pm-section"><h3>AI Tools</h3><ul>
    <li>AI Essay Mode — generated passages, 6 genres, 3 lengths</li>
    <li>AI Typing Coach — personalized stats analysis</li>
    <li>Premium Typing Tutor with guided lessons</li>
  </ul></div>
  <div class="pm-section"><h3>Customization</h3><ul>
    <li>15+ exclusive themes</li>
    <li>6 exclusive sound packs</li>
    <li>4 premium aurora effects</li>
    <li>Custom loading screen animations</li>
    <li>Ultra typing feel</li>
    <li>Premium test sizes (extra small → extra big)</li>
  </ul></div>
  <div class="pm-section"><h3>No Limits</h3><ul>
    <li>Time tests up to 60 minutes</li>
    <li>Word tests up to 500 words</li>
    <li>Fun box — 5 typing modifiers</li>
    <li>Skip the 30-min leaderboard warmup</li>
  </ul></div>
  <div class="pm-section"><h3>Multiplayer &amp; Perks</h3><ul>
    <li>Unlimited friend races</li>
    <li>Host premium-only &amp; fun-box race rooms</li>
    <li>Faster chat &amp; DM slow mode (2s vs 5s)</li>
    <li>Premium ★ badge + 5 name changes (vs 2)</li>
    <li>Copy typed passages to clipboard</li>
    <li>Zero ads — ever</li>
  </ul></div>
</div>`;
function openPremiumStatusModal(){
  const old=document.getElementById('premStatusModal');if(old){old.remove();return;}
  const ov=document.createElement('div');ov.className='prem-overlay';ov.id='premStatusModal';
  ov.innerHTML=`<div class="prem-modal"><button class="pm-x" id="premStatusX" aria-label="close">✕</button><div class="pm-status-hero"><div class="pm-hero-icon">★</div><div class="pm-status-text"><h2>You're <span class="gold">Premium</span></h2><p class="pm-sub">Lifetime access · everything unlocked</p></div></div>${_premSectionsHTML}<button class="pm-close" id="premStatusClose">close</button></div>`;
  document.body.appendChild(ov);
  ov.addEventListener('click',e=>{if(e.target===ov)ov.remove();});
  document.getElementById('premStatusClose').onclick=()=>ov.remove();
  const _psx=document.getElementById('premStatusX');if(_psx)_psx.onclick=()=>ov.remove();
}
function openPremiumModal(){
  const old=document.getElementById('premModal');if(old)old.remove();
  const ov=document.createElement('div');ov.className='prem-overlay';ov.id='premModal';
  const uid=encodeURIComponent(userId||'');
  ov.innerHTML=`<div class="prem-modal">
    <button class="pm-x" id="premX" aria-label="close">✕</button>
    <div class="pm-hero">
      <div class="pm-hero-icon">★</div>
      <h2>tempo<span class="gold">.</span> <span class="gold">Premium</span></h2>
      <p class="pm-sub">Everything unlocked — pick your plan</p>
    </div>
    ${_premSectionsHTML}
    <div class="pm-plans">
      <a class="pm-plan" href="#" data-plan="1%20month" data-subject="1%20Month"><div class="pm-plan-name">1 month</div><div class="pm-plan-price">$12</div><div class="pm-plan-note">billed monthly</div></a>
      <a class="pm-plan pm-plan-featured" href="#" data-plan="1%20year" data-subject="1%20Year"><div class="pm-plan-badge">best value</div><div class="pm-plan-name">1 year</div><div class="pm-plan-price">$72</div><div class="pm-plan-note">$6 / month</div></a>
      <a class="pm-plan" href="#" data-plan="lifetime" data-subject="Lifetime"><div class="pm-plan-name">lifetime</div><div class="pm-plan-price">$146</div><div class="pm-plan-note">pay once, keep forever</div></a>
    </div>
    <p class="pm-note">click a plan to email us to purchase · your user ID is included automatically · sign in required</p>
    <div id="premMailErr" style="display:none;color:#e8615c;font-size:11px;text-align:center;margin-top:6px"></div>
    <button class="pm-close" id="premClose">maybe later</button>
  </div>`;
  document.body.appendChild(ov);
  ov.addEventListener('click',e=>{if(e.target===ov)closePremiumModal();});
  document.getElementById('premClose').onclick=closePremiumModal;
  const _px=document.getElementById('premX');if(_px)_px.onclick=closePremiumModal;
  ov.querySelectorAll('.pm-plan').forEach(a=>{
    a.addEventListener('click',async ev=>{
      ev.preventDefault();
      const err=document.getElementById('premMailErr');
      const tok=getUtok();
      if(!userId||!tok){err.style.display='';err.textContent='please sign in first to purchase premium';return;}
      try{
        const r=await fetch('/api/contact-email?uid='+encodeURIComponent(userId),{headers:{'X-User-Token':tok},credentials:'omit'});
        const d=await r.json();
        if(d.ok&&d.email){
          const plan=a.dataset.plan,subject=a.dataset.subject;
          const href='mailto:'+encodeURIComponent(d.email)+'?subject=tempo%20Premium%20-%20'+subject+"&body=Hi%2C%20I'd%20like%20to%20purchase%20"+plan+'%20of%20Premium%20for%20tempo.%20My%20user%20ID%20is%3A%20'+uid;
          window.location.href=href;
        }else if(r.status===401){err.style.display='';err.textContent='please sign in first to purchase premium';}
        else if(r.status===429){err.style.display='';err.textContent='too many requests — try again in a minute';}
        else{err.style.display='';err.textContent='could not start email — try again';}
      }catch(e){err.style.display='';err.textContent='network error — please try again';}
    });
  });
}
function closePremiumModal(){const m=document.getElementById('premModal');if(m)m.remove();}
/* ===== moderation popup ===== */
function showModWarning(opts){
  // opts: { scope:'chat'|'dm', action:'warning'|'ban', reason, label, until, strike, aiReasoning }
  const old=document.getElementById('modWarnOverlay');if(old)old.remove();
  const isWarn=opts.action==='warning';
  const isPerma=!opts.until && opts.action==='ban';
  const until=opts.until?new Date(opts.until):null;
  const untilTxt=until?until.toLocaleString():null;
  const title=isWarn?'⚠️ Warning':isPerma?'🚫 Permanent ban':'🚫 Temporary ban';
  const lead=isWarn
    ?'Your message was flagged by auto-moderation. This is your first warning — please keep things kind.'
    :isPerma
      ?'Your '+(opts.scope==='dm'?'DM':'chat')+' privileges have been permanently revoked due to repeated violations.'
      :'You have been banned from '+(opts.scope==='dm'?'DMs':'chat & DMs')+' until '+(untilTxt||opts.label);
  const ov=document.createElement('div');ov.className='auth-overlay';ov.id='modWarnOverlay';
  const showAppeal=opts.action==='ban'; // warning doesn't need an appeal
  ov.innerHTML='<div class="auth-modal mod-warn-modal">'
    +'<button class="auth-x" id="modWarnX" aria-label="close">✕</button>'
    +'<div class="auth-hero">'
      +'<div class="auth-hero-icon mod-icon-'+(isWarn?'warn':'ban')+'">'+(isWarn?'⚠':'🚫')+'</div>'
      +'<h2>'+escHtml(title)+'</h2>'
      +'<p class="auth-sub">'+escHtml(lead)+'</p>'
    +'</div>'
    +'<div class="auth-body" style="text-align:left">'
      +'<div class="mod-detail-row"><span class="mod-detail-label">reason</span><span class="mod-detail-val">'+escHtml(opts.reason||'inappropriate content')+'</span></div>'
      +(opts.strike?'<div class="mod-detail-row"><span class="mod-detail-label">strike</span><span class="mod-detail-val">'+opts.strike+' / 4</span></div>':'')
      +(untilTxt?'<div class="mod-detail-row"><span class="mod-detail-label">until</span><span class="mod-detail-val">'+escHtml(untilTxt)+'</span></div>':'')
      +(opts.aiReasoning?'<div style="margin-top:12px;padding:10px 12px;background:rgba(108,216,240,.06);border-left:3px solid var(--accent);border-radius:0 8px 8px 0;font-size:12.5px;line-height:1.6;color:var(--text)"><div style="font-size:10.5px;color:var(--accent);font-weight:600;letter-spacing:.06em;text-transform:uppercase;margin-bottom:4px">why our AI flagged you</div>'+escHtml(opts.aiReasoning)+'</div>':'')
      +(isWarn?'<p class="auth-note" style="margin-top:10px">Keep it respectful and you won\'t hear from us again.</p>':'')
    +'</div>'
    +(showAppeal?'<button class="report-submit" id="modWarnAppeal" style="background:linear-gradient(135deg,var(--accent),#3aa8c8);border-color:rgba(var(--accent-rgb),.5)">submit appeal</button>':'')
    +'<button class="auth-later" id="modWarnOk">got it</button>'
  +'</div>';
  document.body.appendChild(ov);
  ov.addEventListener('click',e=>{if(e.target===ov)ov.remove();});
  document.getElementById('modWarnX').onclick=()=>ov.remove();
  document.getElementById('modWarnOk').onclick=()=>ov.remove();
  const _ap=document.getElementById('modWarnAppeal');
  if(_ap)_ap.onclick=()=>{ov.remove();openAppealModal('mod',{reason:opts.reason,scope:opts.scope,strike:opts.strike,until:opts.until});};
}
/* ===== report modal ===== */
function openReportModal(reportedId,reportedName,msgText){
  if(!userId){if(window.requireGoogle)window.requireGoogle('report messages');return;}
  if(!window.isSignedIn||!window.isSignedIn()){if(window.requireGoogle)window.requireGoogle('report messages');return;}
  const old=document.getElementById('reportOverlay');if(old)old.remove();
  const ov=document.createElement('div');ov.className='auth-overlay';ov.id='reportOverlay';
  ov.innerHTML='<div class="auth-modal report-modal">'
    +'<button class="auth-x" id="reportX" aria-label="close">✕</button>'
    +'<div class="auth-hero">'
      +'<div class="auth-hero-icon">🚩</div>'
      +'<h2>Report message</h2>'
      +'<p class="auth-sub">An AI moderator will review this immediately. False reports may rate-limit your account (max 2 per 2 hours).</p>'
    +'</div>'
    +'<div class="auth-body" style="text-align:left">'
      +'<div class="mod-detail-row"><span class="mod-detail-label">from</span><span class="mod-detail-val">'+escHtml(reportedName||'anon')+'</span></div>'
      +'<div class="mod-detail-row mod-detail-stack"><span class="mod-detail-label">message</span><div class="mod-quote">'+escHtml(String(msgText||'').slice(0,300))+'</div></div>'
      +'<label class="mod-detail-label" style="margin-top:8px;display:block">why is this a problem? (optional)</label>'
      +'<textarea id="reportCtx" maxlength="200" placeholder="e.g. directed harassment, slur, threat…" style="width:100%;background:var(--panel);border:1px solid var(--panel-line);border-radius:8px;padding:8px 10px;font-size:12px;color:var(--text);font-family:var(--mono);resize:none;height:54px;outline:none"></textarea>'
    +'</div>'
    +'<button class="report-submit" id="reportSubmit">submit report</button>'
    +'<button class="auth-later" id="reportCancel">cancel</button>'
  +'</div>';
  document.body.appendChild(ov);
  ov.addEventListener('click',e=>{if(e.target===ov)ov.remove();});
  document.getElementById('reportX').onclick=()=>ov.remove();
  document.getElementById('reportCancel').onclick=()=>ov.remove();
  document.getElementById('reportSubmit').onclick=async()=>{
    const btn=document.getElementById('reportSubmit');btn.disabled=true;btn.textContent='reviewing…';
    const ctx=(document.getElementById('reportCtx').value||'').trim();
    try{
      const r=await fetch('/api/moderate?report=1',{method:'POST',headers:{'Content-Type':'application/json','X-User-Token':getUtok()},body:JSON.stringify({reporterId:userId,reportedId,msgText:String(msgText||'').slice(0,500),context:ctx})});
      if(r.status===429){const d=await r.json().catch(()=>({}));toast(d.error==='report_limit'?'report limit reached — try again later':'rate limited');btn.disabled=false;btn.textContent='submit report';return;}
      if(r.status===401){ov.remove();if(window.requireGoogle)window.requireGoogle('report messages');return;}
      if(r.status===403){const d=await r.json().catch(()=>({}));if(d.error==='cannot_report_owner'){ov.remove();toast("can't report the site owner — they run tempo");return;}toast(d.error||"couldn't submit report");btn.disabled=false;btn.textContent='submit report';return;}
      if(!r.ok){toast("couldn't submit report");btn.disabled=false;btn.textContent='submit report';return;}
      ov.remove();toast('report received — thank you');
    }catch(e){toast("couldn't submit report");btn.disabled=false;btn.textContent='submit report';}
  };
}
/* ===== essay modal ===== */
let _essayGenre='General',_essayLen=250;
function openEssayModal(){
  if(!isPremium){openPremiumModal();return;}
  const old=document.getElementById('essayOverlay');if(old)old.remove();
  const ov=document.createElement('div');ov.className='essay-overlay';ov.id='essayOverlay';
  ov.innerHTML=`<div class="essay-modal"><h2>AI Essay Mode</h2><div class="em-sub">POWERED BY GPT-4o-mini · PREMIUM</div>
    <input class="em-field" id="emTopic" type="text" placeholder="topic (e.g. climate change, ancient Rome…)" maxlength="120">
    <div style="font-size:11px;color:var(--sub2);margin-bottom:4px;letter-spacing:.04em">GENRE</div>
    <div class="em-row" id="emGenreRow">
      ${['General','Academic','Creative','Personal','Technical','News'].map(g=>`<button class="em-chip${g===_essayGenre?' on':''}" data-g="${g}">${g}</button>`).join('')}
    </div>
    <div style="font-size:11px;color:var(--sub2);margin-bottom:4px;letter-spacing:.04em">LENGTH</div>
    <div class="em-row" id="emLenRow">
      ${[[100,'Short (100w)'],[250,'Medium (250w)'],[500,'Long (500w)']].map(([v,l])=>`<button class="em-chip${v===_essayLen?' on':''}" data-l="${v}">${l}</button>`).join('')}
    </div>
    <button class="em-generate" id="emGen">Generate &amp; Type</button>
    <button class="pm-close" id="emCancel" style="margin-top:8px">cancel</button>
  </div>`;
  document.body.appendChild(ov);
  ov.addEventListener('click',e=>{if(e.target===ov)ov.remove();});
  document.getElementById('emCancel').onclick=()=>ov.remove();
  ov.querySelectorAll('#emGenreRow .em-chip').forEach(b=>b.onclick=()=>{_essayGenre=b.dataset.g;ov.querySelectorAll('#emGenreRow .em-chip').forEach(x=>x.classList.toggle('on',x===b));});
  ov.querySelectorAll('#emLenRow .em-chip').forEach(b=>b.onclick=()=>{_essayLen=parseInt(b.dataset.l,10);ov.querySelectorAll('#emLenRow .em-chip').forEach(x=>x.classList.toggle('on',x===b));});
  document.getElementById('emGen').onclick=()=>generateEssay(ov);
}
async function generateEssay(ov){
  const topic=(document.getElementById('emTopic').value||'').trim();
  if(!topic){toast('enter a topic');return;}
  const btn=document.getElementById('emGen');btn.disabled=true;btn.textContent='Generating…';
  try{
    const r=await fetch('/api/ai',{method:'POST',headers:{'Content-Type':'application/json','X-User-Token':getUtok()},body:JSON.stringify({userId,type:'essay',topic,genre:_essayGenre,essayLength:_essayLen})});
    const d=await r.json();
    if(!d.ok){btn.disabled=false;btn.textContent='Generate & Type';toast(d.error==='rate_limited'?'AI rate limit reached (20/hr)':d.error==='premium required'?'Premium required':'Generation failed');return;}
    cfg.customText=d.text;cfg.mode='essay';
    document.querySelectorAll('[data-mode]').forEach(x=>x.classList.toggle('on',x.dataset.mode==='essay'));
    ov.remove();newTest();
  }catch(e){btn.disabled=false;btn.textContent='Generate & Type';toast('AI error — try again');}
}
/* ===== AI analysis ===== */
let _lastAiAnalysis='';
async function fetchAiAnalysis(btn,container){
  if(_lastAiAnalysis){renderAiAnalysis(container,_lastAiAnalysis);return;}
  btn.disabled=true;btn.textContent='Analyzing…';
  container.innerHTML='<div class="ai-analysis"><span style="color:var(--sub2);font-size:12px">loading AI analysis…</span></div>';
  // Build stats for analysis
  const avgWpm=history.length?Math.round(history.reduce((a,b)=>a+b.wpm,0)/history.length):0;
  const avgAcc=history.length?Math.round(history.reduce((a,b)=>a+(b.acc||0),0)/history.length):0;
  // Compute slowest keys from last test keyStats
  let slowKeys='unknown';
  if(t&&t.keyStats){const ks=Object.entries(t.keyStats).filter(([,v])=>v.c+v.w>2).map(([k,v])=>({k,acc:v.c/(v.c+v.w)})).sort((a,b)=>a.acc-b.acc).slice(0,5);slowKeys=ks.map(x=>x.k).join(', ')||'unknown';}
  const payload={userId,type:'analyze',stats:{wpm:avgWpm,maxWpm:stats.maxWpm||0,accuracy:avgAcc,runs:stats.runs||0,chars:stats.chars||0,streak:streakDays(stats),slowKeys,topError:'unknown'}};
  try{
    const r=await fetch('/api/ai',{method:'POST',headers:{'Content-Type':'application/json','X-User-Token':getUtok()},body:JSON.stringify(payload)});
    const d=await r.json();
    if(!d.ok){container.innerHTML='';btn.disabled=false;btn.textContent='Get AI Analysis ✨';toast(d.error==='rate_limited'?'AI rate limit (20/hr)':d.error||'AI unavailable');return;}
    _lastAiAnalysis=d.analysis;renderAiAnalysis(container,d.analysis);
  }catch(e){container.innerHTML='';btn.disabled=false;btn.textContent='Get AI Analysis ✨';toast('AI error — try again');}
}
function renderAiAnalysis(container,text){
  const html=text.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').split('\n').map(line=>{
    if(line.startsWith('## '))return`<h3>${line.slice(3)}</h3>`;
    if(line.startsWith('- '))return`<li>${line.slice(2)}</li>`;
    return line?`<p>${line}</p>`:'';
  }).join('');
  container.innerHTML=`<div class="ai-analysis"><ul style="list-style:none;padding:0">${html}</ul></div>`;
}
/* ===== load screen ===== */
function initLoadScreen(){
  const theme=localStorage.getItem('loadTheme')||'default';
  if(theme==='default')return;
  const ls=document.createElement('div');ls.id='loadScreen';ls.className='ls-'+theme;
  const logo=document.createElement('div');logo.className='ls-logo';logo.innerHTML='tempo<span class="dot">.</span>';
  if(theme==='pulse'){
    for(let i=0;i<3;i++){const r=document.createElement('div');r.className='ls-ring';ls.appendChild(r);}
  } else if(theme==='matrix'){
    const cv=document.createElement('canvas');ls.appendChild(cv);
    const W=cv.width=window.innerWidth||screen.width||1280,H=cv.height=window.innerHeight||screen.height||800;
    const ctx=cv.getContext('2d');
    if(ctx){
      const cols=Math.floor(W/16);
      const drops=new Array(cols).fill(0).map(()=>Math.floor(Math.random()*(H/16)));
      const chars='アイウエオカキクケコサシスセソタチABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%';
      ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);
      ctx.fillStyle='#00ff41';ctx.font='14px monospace';
      drops.forEach((d,i)=>{ctx.fillText(chars[Math.floor(Math.random()*chars.length)],i*16,d*16);});
      let raf;
      function drawMatrix(){ctx.fillStyle='rgba(0,0,0,0.06)';ctx.fillRect(0,0,W,H);ctx.fillStyle='#00ff41';ctx.font='14px monospace';for(let i=0;i<drops.length;i++){ctx.fillText(chars[Math.floor(Math.random()*chars.length)],i*16,drops[i]*16);if(drops[i]*16>H&&Math.random()>.97)drops[i]=0;drops[i]++;}raf=requestAnimationFrame(drawMatrix);}
      drawMatrix();setTimeout(()=>cancelAnimationFrame(raf),1500);
    }
  } else if(theme==='starfield'){
    const cv=document.createElement('canvas');ls.appendChild(cv);
    const W=cv.width=window.innerWidth||screen.width||1280,H=cv.height=window.innerHeight||screen.height||800;
    const ctx=cv.getContext('2d');
    if(ctx){
      const cx=W/2,cy=H/2;
      const stars=Array.from({length:180},()=>{const spd=Math.random()*4+1.5,r=Math.random()*Math.max(W,H)*.45+20;return{a:Math.random()*Math.PI*2,r,spd,len:Math.min(r*.4,50)};});
      ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);
      stars.forEach(s=>{const x=cx+Math.cos(s.a)*s.r,y=cy+Math.sin(s.a)*s.r,tx=cx+Math.cos(s.a)*(s.r-s.len),ty=cy+Math.sin(s.a)*(s.r-s.len);ctx.strokeStyle='rgba(255,255,255,'+Math.min(1,s.r/120)+')';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(tx,ty);ctx.lineTo(x,y);ctx.stroke();});
      let raf;
      function drawStars(){ctx.fillStyle='rgba(0,0,0,0.18)';ctx.fillRect(0,0,W,H);stars.forEach(s=>{s.r+=s.spd;s.len=Math.min(s.len+s.spd*.6,s.r*.5);const x=cx+Math.cos(s.a)*s.r,y=cy+Math.sin(s.a)*s.r,tx=cx+Math.cos(s.a)*(s.r-s.len),ty=cy+Math.sin(s.a)*(s.r-s.len);ctx.strokeStyle='rgba(255,255,255,'+Math.min(1,s.r/120)+')';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(tx,ty);ctx.lineTo(x,y);ctx.stroke();if(s.r>Math.max(W,H)*.75){s.r=Math.random()*20+5;s.len=0;s.a=Math.random()*Math.PI*2;}});raf=requestAnimationFrame(drawStars);}
      drawStars();setTimeout(()=>cancelAnimationFrame(raf),1500);
    }
  }
  ls.appendChild(logo);
  document.body.appendChild(ls);
  setTimeout(()=>{if(ls.parentNode)ls.parentNode.removeChild(ls);},1600);
}
function buildLoadScreenSetting(container){
  const theme=localStorage.getItem('loadTheme')||'default';
  const opts=['default','pulse','matrix','starfield'];
  const row=document.createElement('div');row.className='set-row';
  const lbl=document.createElement('span');lbl.textContent='load screen';
  row.appendChild(lbl);
  if(isPremium){
    const seg=document.createElement('div');seg.className='seg';
    opts.forEach(o=>{const b=document.createElement('button');b.dataset.v=o;b.textContent=o;b.className=o===theme?'on':'';b.onclick=()=>{localStorage.setItem('loadTheme',o);seg.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));};seg.appendChild(b);});
    row.appendChild(seg);
  }else{
    const note=document.createElement('span');note.style.cssText='font-size:11px;color:var(--sub2);cursor:pointer';note.innerHTML='locked <span style="color:#ffd700">⭐</span>';note.onclick=openPremiumModal;row.appendChild(note);
  }
  container.appendChild(row);
}
/* ===== pagehide: flush server stats immediately ===== */
window.addEventListener('pagehide',()=>{if(!userId)return;const tok=getUtok();if(!tok)return;clearTimeout(_svrSaveTimer);_svrSaveTimer=null;try{const st=JSON.stringify(stats),ba=JSON.stringify(unlocked),h={'Content-Type':'application/json','X-User-Token':tok};fetch('/api/room',{method:'POST',keepalive:true,headers:h,body:JSON.stringify({k:'ustats:'+userId,v:st})}).catch(()=>{});fetch('/api/room',{method:'POST',keepalive:true,headers:h,body:JSON.stringify({k:'ubadges:'+userId,v:ba})}).catch(()=>{});}catch(e){}});
/* ===== inject premium nav button ===== */
function injectPremiumBtn(){
  const tools=document.querySelector('.tools');if(!tools)return;
  const old=document.getElementById('premNavBtn');if(old)old.remove();
  const btn=document.createElement('button');
  if(isPremium){btn.className='tool';btn.id='premNavBtn';btn.style.color='#ffd700';btn.title='premium member';btn.innerHTML='⭐ premium';btn.onclick=openPremiumStatusModal;}
  else{btn.className='tool prem-badge-btn';btn.id='premNavBtn';btn.title='upgrade to premium';btn.innerHTML='⭐ premium';btn.onclick=openPremiumModal;}
  tools.insertBefore(btn,tools.firstChild);
}
/* ===== typing tutor ===== */
function getTutorAdvice(goal){
  const g=goal.toLowerCase();const tips=[];
  if(/speed|faster|wpm|slow/.test(g))tips.push("Speed follows accuracy automatically. Target 98%+ accuracy at a comfortable pace — don't rush. Repeat the same lesson until it feels effortless, then try the next one.");
  if(/accur|mistake|error|wrong|miss/.test(g))tips.push("For accuracy: slow down 15-20% until mistakes stop, then gradually increase. Focus on pressing each key cleanly rather than quickly. Consistent keystrokes > fast keystrokes.");
  if(/left hand|left finger|left side/.test(g))tips.push("Left-hand keys: Q W E R T / A S D F G / Z X C V B. Anchor your index finger on F (the bump) and reach from there. Home-row lessons will build this foundation.");
  if(/right hand|right finger|right side/.test(g))tips.push("Right-hand keys: Y U I O P / H J K L ; / N M , . /. Your right index rests on J (feel for the bump). The Jump Across lessons target difficult right-hand stretches.");
  if(/pinky|little finger/.test(g))tips.push("Pinkies handle Q, A, Z (left) and P, ;, / (right) — the weakest fingers. Practice slow, deliberate reaches. Don't sacrifice home-row posture to reach farther.");
  if(/ring finger/.test(g))tips.push("Ring fingers handle W/S/X (left) and O/L/. (right). Keep your hand anchored to home row when reaching — lift the finger, don't slide the whole hand.");
  if(/home row|asdf|jkl/.test(g))tips.push("Home row (A S D F J K L ;) is the foundation of touch typing. Every finger returns here between keystrokes. The Beginner lessons focus on building this anchor habit.");
  if(/number|numeral|num row/.test(g))tips.push("Numbers are the hardest area. Each number has a specific finger (5 = left index, 6 = right index, etc.). The Number Row lessons will build this map in your muscle memory.");
  if(/shift|capital|uppercase/.test(g))tips.push("For capitals: use the OPPOSITE hand's shift key from the letter (left shift for right-hand letters, right shift for left-hand letters). This keeps both hands active.");
  if(/punct|symbol|comma|period|apostrophe/.test(g))tips.push("Punctuation accuracy improves with home-row mastery. Right pinky covers ; / ' [ ] and left pinky covers ` - =. Intermediate lessons include common punctuation patterns.");
  if(/rhythm|flow|smooth|burst|inconsist/.test(g))tips.push("For smooth rhythm: type to a mental beat, not in bursts. Slow your average speed 10% and aim for perfectly even intervals between keystrokes. Consistency builds fluency.");
  if(/beginner|just start|new to|learning/.test(g))tips.push("Start with Beginner level — it builds from home row outward. Complete every beginner lesson before moving up; each one adds a small piece to your finger map.");
  if(!tips.length)tips.push("Open your stats and check the key heatmap — it shows exactly which keys you miss most. Pick lessons that target those keys. Focused repetition on your weak spots is the fastest path to improvement.");
  return tips.join("\n\n");
}
function openTutorModal(){
  if(!isPremium){toast('⭐ Typing tutor is a Premium feature');openPremiumModal();return;}
  const old=document.getElementById('tutorModal');if(old){old.remove();return;}
  const ov=document.createElement('div');ov.className='prem-overlay';ov.id='tutorModal';
  ov.innerHTML=`
    <div class="prem-modal tutor-modal">
      <h2>Typing Tutor ⌨️</h2>
      <div class="pm-sub">personalized lessons for your level</div>
      <div class="tutor-goal-wrap">
        <input type="text" id="tutorGoalInput" class="tutor-goal-input" placeholder="e.g. speed, accuracy, right hand..." maxlength="200">
        <button id="tutorGoalBtn" class="tutor-goal-btn">advise</button>
      </div>
      <div id="tutorGoalAdvice" class="tutor-tip" style="display:none;white-space:pre-line;margin-top:8px"></div>
      <div class="tutor-section-label" style="margin-top:16px">experience level</div>
      <div class="em-row" id="tutorLevelRow">
        ${[...TUTOR_LEVELS,...(isMCUnlocked()||allAdvancedDone()?['masterclass']:[])].map(l=>`<button class="em-chip${l===tutorLevel?' on':''}" data-level="${l}">${l==='masterclass'?'🎓 Master Class':l.charAt(0).toUpperCase()+l.slice(1)}</button>`).join('')}
      </div>
      <div class="tutor-section-label" style="margin-top:14px">age group</div>
      <div class="em-row" id="tutorAgeRow">
        <button class="em-chip${tutorAge==='kids'?' on':''}" data-age="kids">Kids (6–12)</button>
        <button class="em-chip${tutorAge==='teen'?' on':''}" data-age="teen">Teen (13–17)</button>
        <button class="em-chip${tutorAge==='adult'?' on':''}" data-age="adult">Adult (18+)</button>
      </div>
      <div class="tutor-lesson-list" id="tutorLessonList"></div>
      <button class="pm-close" id="tutorClose" style="margin-top:16px">close</button>
    </div>`;
  document.body.appendChild(ov);
  ov.addEventListener('click',e=>{if(e.target===ov)ov.remove();});
  document.getElementById('tutorClose').onclick=()=>ov.remove();
  document.getElementById('tutorGoalBtn').onclick=()=>{const val=(document.getElementById('tutorGoalInput').value||'').trim();if(!val)return;const adv=document.getElementById('tutorGoalAdvice');adv.textContent=getTutorAdvice(val);adv.style.display='';};
  document.getElementById('tutorGoalInput').addEventListener('keydown',e=>{if(e.key==='Enter')document.getElementById('tutorGoalBtn').click();});
  document.querySelectorAll('#tutorLevelRow .em-chip').forEach(b=>b.onclick=()=>{
    tutorLevel=b.dataset.level;
    document.querySelectorAll('#tutorLevelRow .em-chip').forEach(x=>x.classList.toggle('on',x===b));
    renderTutorLessons();
  });
  document.querySelectorAll('#tutorAgeRow .em-chip').forEach(b=>b.onclick=()=>{
    tutorAge=b.dataset.age;
    document.querySelectorAll('#tutorAgeRow .em-chip').forEach(x=>x.classList.toggle('on',x===b));
    renderTutorLessons();
  });
  renderTutorLessons();
}
function renderTutorLessons(){
  const el=document.getElementById('tutorLessonList');if(!el)return;
  const lessons=(TUTOR[tutorLevel]||{})[tutorAge]||[];
  if(!lessons.length){el.innerHTML='<div style="color:var(--sub2);font-size:12px;padding:16px 0;text-align:center">No lessons for this combination yet.</div>';return;}
  const done=getLessonCompleted();
  el.innerHTML=`<div class="tutor-section-label" style="margin-top:18px">lessons</div>`+lessons.map((l,i)=>{const comp=done.includes(l.id);return`
    <div class="tutor-lesson-row" onclick="startTutorLesson(${i})">
      <div class="tutor-lesson-num" style="${comp?'color:var(--accent)':''}">${comp?'✓':i+1}</div>
      <div class="tutor-lesson-info">
        <div class="tutor-lesson-title">${escHtml(l.title)}${comp?' <span style="font-size:10px;color:var(--accent);opacity:.8;margin-left:6px;font-weight:400">completed</span>':''}</div>
        <div class="tutor-lesson-focus">Focus: ${escHtml(l.focus)}</div>
      </div>
      <div class="tutor-lesson-arrow">${comp?'✓':'→'}</div>
    </div>`}).join('');
}
function startTutorLesson(idx){
  const lessons=(TUTOR[tutorLevel]||{})[tutorAge]||[];
  const lesson=lessons[idx];if(!lesson)return;
  // One level per calendar day
  const today=dayKey();
  const usedDay=localStorage.getItem('tutorUsedDay');
  const usedLevel=localStorage.getItem('tutorUsedLevel');
  if(usedDay===today&&usedLevel&&usedLevel!==tutorLevel){
    toast('one level per day — you already used '+usedLevel+' today. come back tomorrow for '+tutorLevel+'!');return;
  }
  localStorage.setItem('tutorUsedDay',today);localStorage.setItem('tutorUsedLevel',tutorLevel);
  tutorLesson=idx;
  const m=document.getElementById('tutorModal');if(m)m.remove();
  showLessonBrief(lesson,()=>{
    cfg.customText=lesson.text;
    cfg.mode='custom';
    newTest();
    window._activeTutorLesson=lesson;
    window._activeTutorIdx=idx;
  });
}
function showLessonBrief(lesson,onStart){
  const old=document.getElementById('lessonBrief');if(old)old.remove();
  const ov=document.createElement('div');ov.className='prem-overlay';ov.id='lessonBrief';
  const rows=[['q','w','e','r','t','y','u','i','o','p'],['a','s','d','f','g','h','j','k','l',';'],['z','x','c','v','b','n','m',',','.','/']];
  const focusKeys=new Set((lesson.keys||[]).map(k=>k.toLowerCase()));
  const kb=rows.map(row=>`<div class="kb-row">${row.map(k=>`<div class="kb-key${focusKeys.has(k)?' kb-focus':''}">${k}</div>`).join('')}</div>`).join('');
  ov.innerHTML=`
    <div class="prem-modal tutor-modal">
      <div style="font-size:11px;color:var(--sub2);letter-spacing:.1em;text-transform:uppercase;margin-bottom:10px">lesson ${tutorLesson+1} of ${((TUTOR[tutorLevel]||{})[tutorAge]||[]).length}</div>
      <h2>${escHtml(lesson.title)}</h2>
      <div class="pm-sub">Focus: ${escHtml(lesson.focus)}</div>
      ${focusKeys.size?`<div class="kb-wrap">${kb}</div>`:''}
      <div class="tutor-tip">${escHtml(lesson.tip)}</div>
      <div style="background:var(--panel);border:1px solid var(--panel-line);border-radius:10px;padding:12px;margin:16px 0;font-size:13px;color:var(--sub2);font-family:var(--mono);line-height:1.6">${escHtml(lesson.text)}</div>
      <button class="em-generate" id="lessonStart">Start Lesson →</button>
      <button class="pm-close" id="lessonBack" style="margin-top:8px">back to lessons</button>
    </div>`;
  document.body.appendChild(ov);
  document.getElementById('lessonStart').onclick=()=>{ov.remove();onStart();};
  document.getElementById('lessonBack').onclick=()=>{ov.remove();openTutorModal();};
}
function showTutorResult(wpm,acc){
  const lesson=window._activeTutorLesson;
  const idx=window._activeTutorIdx||0;
  window._activeTutorLesson=null;
  if(lesson&&lesson.id)markLessonCompleted(lesson.id);
  const wasAdvancedJustDone=tutorLevel==='advanced'&&allAdvancedDone()&&!isMCUnlocked();
  const wasMCJustDone=tutorLevel==='masterclass'&&allMasterclassDone()&&!isMCGrad();
  if(wasAdvancedJustDone){localStorage.setItem('tutorMCUnlocked','1');setTimeout(()=>toast('🎓 Master Class unlocked! All advanced lessons complete.'),600);}
  if(wasMCJustDone){localStorage.setItem('tutorMCGrad','1');setTimeout(()=>{toast('🏆 Master Class Graduate! 🎨 obsidian theme + 🎵 maestro sound unlocked.');checkAchievements();},600);}
  const lessons=(TUTOR[tutorLevel]||{})[tutorAge]||[];
  const next=lessons[idx+1];
  const nextTutorLevel={beginner:'intermediate',intermediate:'advanced',advanced:(isMCUnlocked()||allAdvancedDone())?'masterclass':null}[tutorLevel];
  const grade=acc>=98&&wpm>=(idx+1)*8+20?'excellent':acc>=92?'good':'keep practicing';
  const completionHtml=next
    ?`<button class="em-generate" id="tutorNextBtn" style="margin-top:18px">Next: ${escHtml(next.title)} →</button>`
    :nextTutorLevel
      ?`<div style="color:var(--accent);font-size:13px;margin-top:18px;font-weight:600">🏆 Level complete!</div><button class="em-generate" id="tutorLevelUpBtn" style="margin-top:10px">Level up: ${nextTutorLevel==='masterclass'?'Master Class':nextTutorLevel} →</button>`
      :`<div style="color:var(--accent);font-size:13px;margin-top:18px;font-weight:600">🏆 All levels mastered! You're a typing expert.</div>`;
  const old=document.getElementById('tutorResultModal');if(old)old.remove();
  const ov=document.createElement('div');ov.className='prem-overlay';ov.id='tutorResultModal';
  ov.innerHTML=`
    <div class="prem-modal tutor-modal" style="text-align:center">
      <div style="font-size:48px;margin-bottom:8px">${acc>=98?'🎯':acc>=90?'✨':'💪'}</div>
      <h2 style="margin-bottom:4px">${escHtml(lesson.title)}</h2>
      <div class="pm-sub">lesson complete</div>
      <div class="tutor-result-stats">
        <div class="tutor-stat"><div class="tutor-stat-v">${wpm}</div><div class="tutor-stat-l">WPM</div></div>
        <div class="tutor-stat"><div class="tutor-stat-v">${acc}%</div><div class="tutor-stat-l">Accuracy</div></div>
        <div class="tutor-stat"><div class="tutor-stat-v">${grade==='excellent'?'A':grade==='good'?'B':'C'}</div><div class="tutor-stat-l">Grade</div></div>
      </div>
      <div class="tutor-tip" style="margin-top:16px">${acc<90?'Accuracy is more important than speed right now. Slow down slightly and aim for 95%+ before going faster.':wpm<30?'Good accuracy! Focus on smoothness — type each word as one flowing motion.':'Great work! Consistency builds speed over time.'}</div>
      ${completionHtml}
      <div style="display:flex;gap:8px;justify-content:center;margin-top:10px">
        <button class="pm-close" id="tutorBackToList">back to lessons</button>
        <button class="pm-close" id="tutorDismiss">close</button>
      </div>
    </div>`;
  document.body.appendChild(ov);
  ov.addEventListener('click',e=>{if(e.target===ov)ov.remove();});
  if(next){document.getElementById('tutorNextBtn').onclick=()=>{ov.remove();startTutorLesson(idx+1);};}
  else if(nextTutorLevel){const lb=document.getElementById('tutorLevelUpBtn');if(lb)lb.onclick=()=>{ov.remove();tutorLevel=nextTutorLevel;openTutorModal();};}
  document.getElementById('tutorBackToList').onclick=()=>{ov.remove();openTutorModal();};
  document.getElementById('tutorDismiss').onclick=()=>ov.remove();
}
/* ===== announcements ===== */
function _annSeen(){try{return JSON.parse(localStorage.getItem('_annSeen')||'[]');}catch(e){return [];}}
function _markAnnSeen(id){try{const s=_annSeen();if(!s.includes(id)){s.push(id);if(s.length>200)s.splice(0,s.length-200);localStorage.setItem('_annSeen',JSON.stringify(s));}}catch(e){}}
async function fetchAnnouncements(){
  if(!userId)return;
  try{
    const reqs=[fetch('/api/announce?for=user').catch(()=>null)];
    const tok=getUtok();
    const _isDev=!!(verifiedMap&&verifiedMap[userId]===2);
    if(tok&&_isDev)reqs.push(fetch('/api/announce?for=dev&uid='+encodeURIComponent(userId),{headers:{'X-User-Token':tok}}).catch(()=>null));
    const [r1,r2]=await Promise.all(reqs);
    const list=[];
    if(r1&&r1.ok){const d=await r1.json();if(d.ok&&Array.isArray(d.announcements))list.push(...d.announcements);}
    if(r2&&r2.ok){const d=await r2.json();if(d.ok&&Array.isArray(d.announcements))list.push(...d.announcements);}
    if(!list.length)return;
    const seen=_annSeen();
    const unseen=list.filter(a=>!seen.includes(a.id));
    // critical first
    const critical=unseen.find(a=>a.kind==='critical');
    if(critical){showAnnouncementModal(critical);return;}
    // banners
    const banner=unseen.find(a=>a.kind==='banner'||a.kind==='dev');
    if(banner)showAnnouncementBanner(banner);
  }catch(e){}
}
function showAnnouncementModal(a){
  if(document.getElementById('annOverlay'))return;
  const ov=document.createElement('div');ov.className='auth-overlay';ov.id='annOverlay';
  ov.innerHTML='<div class="auth-modal ann-modal" style="--stage-color:'+(a.color||'var(--accent)')+'">'
    +'<div class="auth-hero">'
      +'<div class="auth-hero-icon ann-icon">📣</div>'
      +'<h2>'+escHtml(a.title)+'</h2>'
      +'<p class="auth-sub">'+(a.kind==='dev'?'Internal notice for developers':'tempo announcement')+'</p>'
    +'</div>'
    +'<div class="auth-body" style="text-align:left"><div class="ann-body">'+escHtml(a.body).replace(/\n/g,'<br>')+'</div></div>'
    +'<button class="report-submit" id="annContinue" style="background:linear-gradient(135deg,var(--accent),#3aa8c8);border-color:rgba(var(--accent-rgb),.5)">continue →</button>'
  +'</div>';
  document.body.appendChild(ov);
  document.getElementById('annContinue').onclick=()=>{_markAnnSeen(a.id);ov.remove();setTimeout(fetchAnnouncements,200);};
}
function showAnnouncementBanner(a){
  const old=document.getElementById('annBanner');if(old)old.remove();
  const bar=document.createElement('div');bar.id='annBanner';bar.className='ann-banner'+(a.kind==='dev'?' dev':'');
  bar.style.setProperty('--stage-color',a.color||(a.kind==='dev'?'#00ffc8':'var(--accent)'));
  bar.innerHTML='<span class="ann-banner-icon">'+(a.kind==='dev'?'👾':'📣')+'</span>'
    +'<span class="ann-banner-title">'+escHtml(a.title)+'</span>'
    +'<button class="ann-banner-open" id="annBannerOpen">view</button>'
    +'<button class="ann-banner-x" id="annBannerX" aria-label="dismiss">✕</button>';
  document.body.appendChild(bar);
  document.getElementById('annBannerX').onclick=()=>{_markAnnSeen(a.id);bar.remove();};
  document.getElementById('annBannerOpen').onclick=()=>{
    bar.remove();
    const ov=document.createElement('div');ov.className='auth-overlay';ov.id='annOverlay';
    ov.innerHTML='<div class="auth-modal ann-modal"><button class="auth-x" id="_annX" aria-label="close">✕</button>'
      +'<div class="auth-hero"><div class="auth-hero-icon ann-icon">'+(a.kind==='dev'?'👾':'📣')+'</div><h2>'+escHtml(a.title)+'</h2><p class="auth-sub">'+(a.kind==='dev'?'Internal · dev only':'tempo announcement')+'</p></div>'
      +'<div class="auth-body" style="text-align:left"><div class="ann-body">'+escHtml(a.body).replace(/\n/g,'<br>')+'</div></div>'
      +'<button class="auth-later" id="_annClose">close</button></div>';
    document.body.appendChild(ov);
    const close=()=>{_markAnnSeen(a.id);ov.remove();};
    document.getElementById('_annX').onclick=close;
    document.getElementById('_annClose').onclick=close;
    ov.addEventListener('click',e=>{if(e.target===ov)close();});
  };
}

/* ===== init ===== */
(async function(){
  initLoadScreen();
  await loadState();
  auditState();
  ensureQuotes(); // fetch online quotes in background
  if(isCheater)enforceCheatUI();
  document.body.dataset.feel=cfg.feel;if(cfg.keyboard!=="off")document.body.classList.add("kb");
  await loadVerified();
  updateDevChatTabVisibility();
  try{const _dc=sessionStorage.getItem('_dc');if(_dc){const _dcp=JSON.parse(_dc);if(_dcp&&(_dcp.u||_dcp.token)){_devCreds=_dcp;devMode=true;}}}catch(e){}
  buildKeyboard();buildPopovers();applyTheme(cfg.theme);applyAurora(cfg.aurora);
  injectPremiumBtn();
  // inject essay mode button dynamically — keep premium-gated UI out of static HTML
  (function(){const modesEl=$("modes");if(!modesEl||$("essayModeBtn"))return;const eb=document.createElement("button");eb.className="cfg-btn cfg-essay";eb.id="essayModeBtn";eb.dataset.mode="essay";eb.textContent="✨ essay";modesEl.appendChild(eb);eb.onclick=()=>{clearSpecial();if(["time","words","quote","code","zen"].includes(cfg.mode))lastMode=cfg.mode;cfg.mode="essay";document.querySelectorAll("[data-mode]").forEach(x=>x.classList.toggle("on",x===eb));renderAmounts();if(!isPremium){cfg.mode=lastMode||"time";document.querySelectorAll("[data-mode]").forEach(x=>x.classList.toggle("on",x.dataset.mode===cfg.mode));renderAmounts();openPremiumModal();}else openEssayModal();};})();
  // inject tutor button dynamically
  (function(){const toolsEl=document.querySelector(".tools");if(!toolsEl||$("tutorBtn"))return;const tb=document.createElement("button");tb.className="tool";tb.id="tutorBtn";tb.title="typing tutor (premium)";tb.innerHTML='<svg class="tool-ic" viewBox="0 0 18 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 1L1 5l8 4 8-4-8-4z"/><path d="M5 7.5v3.5c0 1.1 1.8 2 4 2s4-.9 4-2V7.5"/><line x1="15" y1="5" x2="15" y2="9"/></svg>tutor';toolsEl.insertBefore(tb,$("statsBtn"));tb.onclick=openTutorModal;})();
  const _sl=$("soundLabel");if(_sl)_sl.textContent=SOUNDS[cfg.sound].label;$("soundBtn").classList.toggle("on",cfg.sound!=="off");
  $("headerBest").textContent=best>0?best:"—";
  let joined=false;
  if(location.hash.indexOf("#race=")===0){try{$("raceName").value=userName;joined=await joinLiveRoom(location.hash.slice(6));}catch(e){joined=false;}}
  if(!joined){renderAmounts();newTest();}
  if(googleSignedIn&&!localStorage.getItem('_idSyncSeen')){setTimeout(()=>showIdSyncModal('existing'),1200);}
  startPremiumWatch();startTerminationWatch();
  setTimeout(()=>fetchAnnouncements(),1500);
  setTimeout(()=>_checkDevWelcome(),2500);
  chatBgIv=setInterval(pollChat,12000);setTimeout(checkPendingMerge,3000);
  const _cm=$("chatMsgs");if(_cm)_cm.addEventListener("click",e=>{const t=e.target.closest("[data-tuid]");if(!t)return;const bub=t.closest(".chat-bubble");const txt=bub?(bub.querySelector(".chat-text")||{}).textContent||"":"";showChatUserMenu(t.dataset.tuid,t.dataset.tname,e.clientX,e.clientY,txt);});
  const _ldr=$("loader");if(_ldr)setTimeout(()=>_ldr.classList.add("hide"),120);
  // Preload Google sign-in lib in idle time so it's ready before the user
  // opens the account modal. Skipped on unsupported hosts (loadGsi rejects).
  const _preG=()=>{try{loadGsi().catch(()=>{});}catch(e){}};
  if(typeof requestIdleCallback==='function'){requestIdleCallback(_preG,{timeout:5000});}else{setTimeout(_preG,2500);}
})();
