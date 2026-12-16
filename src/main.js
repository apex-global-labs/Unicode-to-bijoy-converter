import { toBijoy, toUnicode } from '@kovapdf/bijoy-unicode';
import './style.css';
const $ = id => document.getElementById(id);
const input=$('input'), output=$('output');
let direction='u2b';
let fontReady=false;
const bn=new Intl.NumberFormat('bn-BD');
const norm=s=>s.normalize('NFC').replace(/[\u200c\u200d]/g,'');
const words=s=>(s.trim().match(/\S+/gu)||[]).length;
const count=(s,label='অক্ষর')=>bn.format([...s].length)+' '+label+' · '+bn.format(words(s))+' শব্দ';
let toastTimer;
function toast(s){const el=$('toast');el.textContent=s;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2200);}
function convert(){
  const s=input.value;
  let result='',roundTripOk=false;
  try {
    if(s) result=direction==='u2b'
      ? toBijoy(s,{flavour:$('flavour').value})
      : toUnicode(s,{keepEnglish:true});
  } catch(e) {
    console.error(e);
    $('note').textContent='রূপান্তরে সমস্যা হয়েছে।';
  }
  output.value=result;
  $('incount').textContent=count(s);
  $('outcount').textContent=count(result,direction==='u2b'?'কোড অক্ষর':'অক্ষর');
  $('status').classList.remove('verified');
  if(direction==='u2b'&&s&&result){
    try {
      const hasUnconvertedBangla=/[\\u0980-\\u09ff]/u.test(result);
      roundTripOk=!hasUnconvertedBangla&&norm(toUnicode(result,{keepEnglish:true}))===norm(s);
    } catch(e) {
      console.error(e);
    }
    $('status').textContent=roundTripOk?'✓ Bijoy কোড যাচাই হয়েছে':'যাচাই হয়নি · ফলাফল পরীক্ষা করুন';
    $('status').classList.toggle('verified',roundTripOk);
  } else {
    $('status').textContent=result?'রূপান্তর সম্পন্ন':'ফলাফলের অপেক্ষায়';
  }
  if(direction==='u2b'){
    $('note').textContent=(fontReady
      ? 'SutonnyMJ ফন্ট লোড হয়েছে। আউটপুটের বাংলা প্রিভিউ ফন্টের ওপর নির্ভরশীল। '
      : 'SutonnyMJ ফন্ট লোড/যাচাই হয়নি; Bijoy কোড কপি করা যাবে, তবে বাংলা প্রিভিউ নির্ভরযোগ্য নয়। ')
      +'Bijoy encoding-এ একটি বাংলা অক্ষর একাধিক কোডে লেখা হতে পারে, তাই ইনপুট ও আউটপুটের অক্ষরসংখ্যা এক হওয়া জরুরি নয়।';
  } else {
    $('note').textContent='Unicode আউটপুট যেকোনো আধুনিক বাংলা-সমর্থিত অ্যাপে ব্যবহার করা যাবে।';
  }
  $('preview').textContent=direction==='u2b'?(result||'evsjv †jLvi bgybv'):(s||'evsjv †jLvi bgybv');
  if($('save').checked){
    try{localStorage.setItem('bijoy-draft',JSON.stringify({direction,input:s,flavour:$('flavour').value}));}catch{}
  }
}
function setDirection(next,swap=false){if(swap){const a=input.value;input.value=output.value;output.value=a;}direction=next;const u=next==='u2b';$('u2b').classList.toggle('active',u);$('b2u').classList.toggle('active',!u);$('u2b').setAttribute('aria-pressed',String(u));$('b2u').setAttribute('aria-pressed',String(!u));$('inlabel').textContent=u?'UNICODE INPUT':'BIJOY INPUT';$('outlabel').textContent=u?'BIJOY OUTPUT':'UNICODE OUTPUT';$('intitle').textContent=u?'ইউনিকোড বাংলা':'বিজয় লেখা';$('outtitle').textContent=u?'বিজয় লেখা':'ইউনিকোড বাংলা';input.classList.toggle('bijoy',!u);output.classList.toggle('bijoy',u);convert();}
$('u2b').onclick=()=>setDirection('u2b');$('b2u').onclick=()=>setDirection('b2u');$('swap').onclick=()=>setDirection(direction==='u2b'?'b2u':'u2b',true);
input.addEventListener('input',()=>{if($('auto').checked)convert();else $('incount').textContent=count(input.value);});$('flavour').onchange=()=>{if(direction==='u2b')convert();};$('convert').onclick=convert;$('auto').onchange=()=>{if($('auto').checked)convert();};
$('clearinput').onclick=()=>{input.value='';convert();input.focus();};$('clearall').onclick=()=>{input.value='';output.value='';convert();input.focus();};
$('sample').onclick=()=>{input.value=direction==='u2b'?'আমার সোনার বাংলা, আমি তোমায় ভালোবাসি।\nবাংলা ভাষা আমাদের গর্ব।\nক্ষ, জ্ঞ, ত্র, শ্র, ন্ত্র, র্ক্ষ':'Avgvi †mvbvi evsjv, Avwg †Zvgvq fv‡jvevwm|\nevsjv fvlv Avgv‡`i eM©|';convert();};
$('paste').onclick=async()=>{try{input.value=await navigator.clipboard.readText();convert();input.focus();}catch{toast('Clipboard permission দিন অথবা Ctrl+V ব্যবহার করুন।');}};
$('copy').onclick=async()=>{if(!output.value){toast('কপি করার মতো লেখা নেই।');return;}try{await navigator.clipboard.writeText(output.value);toast('আউটপুট কপি হয়েছে।');}catch{output.select();toast('লেখা নির্বাচন করা হয়েছে—Ctrl+C চাপুন।');}};
$('select').onclick=()=>{output.focus();output.select();};$('openfile').onclick=()=>$('file').click();
$('file').onchange=async e=>{const f=e.target.files?.[0];if(!f)return;if(f.size>1000000){toast('TXT ফাইল ১ MB-এর কম হতে হবে।');return;}input.value=await f.text();convert();e.target.value='';};
$('download').onclick=()=>{if(!output.value){toast('ডাউনলোড করার মতো লেখা নেই।');return;}const blob=new Blob([output.value],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=direction==='u2b'?'bijoy-output.txt':'unicode-output.txt';a.click();URL.revokeObjectURL(url);};
$('save').onchange=()=>{if(!$('save').checked){localStorage.removeItem('bijoy-draft');toast('সংরক্ষিত খসড়া মুছে দেওয়া হয়েছে।');}else{convert();toast('খসড়া শুধু এই ব্রাউজারে সংরক্ষণ হবে।');}};
$('theme').onclick=()=>{const dark=document.documentElement.dataset.theme!=='dark';document.documentElement.dataset.theme=dark?'dark':'light';localStorage.setItem('bijoy-theme',dark?'dark':'light');};if(localStorage.getItem('bijoy-theme'))document.documentElement.dataset.theme=localStorage.getItem('bijoy-theme');
$('year').textContent=new Date().getFullYear();try{const d=JSON.parse(localStorage.getItem('bijoy-draft')||'null');if(d?.input){$('save').checked=true;$('flavour').value=d.flavour||'modern';input.value=d.input;setDirection(d.direction||'u2b');}}catch{}
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();convert();}if(e.key==='Escape'&&document.activeElement===input){input.value='';convert();}});
if('serviceWorker'in navigator&&import.meta.env.PROD)window.addEventListener('load',()=>navigator.serviceWorker.register(import.meta.env.BASE_URL+'sw.js').catch(()=>{}));
async function loadFont(){try{const fontUrl=import.meta.env.BASE_URL+'assets/SUTONNYMJ.woff2';const face=new FontFace('SutonnyMJ','url('+fontUrl+')');await face.load();document.fonts.add(face);await document.fonts.load('21px SutonnyMJ');if(!document.fonts.check('21px SutonnyMJ'))throw new Error('SutonnyMJ font check failed');fontReady=true;$('fontstatus').textContent='SutonnyMJ ফন্ট লোড ও ব্রাউজারে সক্রিয়';}catch(e){fontReady=false;console.error('SutonnyMJ font unavailable',e);$('fontstatus').textContent='SutonnyMJ ফন্ট লোড হয়নি—Bijoy আউটপুটের বাংলা প্রিভিউ দেখা যাবে না';}convert();}
loadFont();convert();