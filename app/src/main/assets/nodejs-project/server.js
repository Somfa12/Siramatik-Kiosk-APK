const http=require('http'),fs=require('fs');
let S={queue:[],called:null,cagrilar:{},services:{},history:{},sayac:{},senaryoSira:{},mola:{},molaTerminal:{},sifirEpoch:0};setInterval(()=>{try{const p=AYAR.parametre;if(!p||p.otoSifirla==0)return;const d=new Date(),s=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');if(s!==(p.sifirlamaSaat||'00:00'))return;if(Date.now()-(S.sifirEpoch||0)<120000)return;S.sifirEpoch=Date.now();S.sayac={};S.queue={};S.cagrilan={};S.gecmis={};S.cagrilar={};S.terminalSayac={};S.molaTerminal={};S.sonCagriNo=null;S.sonCagriZaman=0;S.sonCagriTerminal=null;S.sonCagriServis=null;S.sonCagriId=null;S.sonCagriSayac=0;S.sonBiletNo=null;S.sonBiletZaman=0;S.sonBiletServis=null;S.sonBiletSayac=0;S.sonIslemNo=null;S.sonIslemZaman=0;S.sonIslemTerminal=null;S.sonIslemServis=null;S.sonIslemId=null;S.sonIslemSayac=0;S.queue=[];S.called=null;S.services={};S.history={};S.senaryoSira={};S.mola={};}catch(e){}},20000);
let AYAR={servisler:[
 {id:1,aktif:1,kiosk:1,ust:0,ad:'Vezne',baslangic:1000,bitis:2000,kapasite:5000,ortSure:5,acilis:'00:00',kapanis:'23:59',ogleBas:'00:00',ogleSon:'00:00'},
 {id:11,aktif:1,kiosk:1,ust:1,ad:'Su Veznesi',baslangic:1100,bitis:1200,kapasite:5000,ortSure:0,acilis:'00:00',kapanis:'23:59',ogleBas:'00:00',ogleSon:'00:00'},
 {id:12,aktif:1,kiosk:1,ust:1,ad:'Vergi Veznesi',baslangic:1200,bitis:1300,kapasite:5000,ortSure:0,acilis:'00:00',kapanis:'23:59',ogleBas:'00:00',ogleSon:'00:00'},
 {id:2,aktif:1,kiosk:1,ust:0,ad:'Kayıt',baslangic:0,bitis:100,kapasite:5000,ortSure:0,acilis:'00:00',kapanis:'23:59',ogleBas:'00:00',ogleSon:'00:00'},
 {id:3,aktif:1,kiosk:1,ust:0,ad:'Tapu',baslangic:200,bitis:400,kapasite:5000,ortSure:0,acilis:'00:00',kapanis:'23:59',ogleBas:'00:00',ogleSon:'00:00'}],
 eslesme:[{terminal:1,kanal:91,kanal2:0,ekran:101},{terminal:2,kanal:2,kanal2:0,ekran:102},{terminal:3,kanal:3,kanal2:0,ekran:103}],
 senaryo:[{no:91,p1:11,p2:12,p3:3,p4:0,p5:0,p6:0,p7:0,p8:0},{no:92,p1:2,p2:3,p3:0,p4:0,p5:0,p6:0,p7:0,p8:0}],
 ekranlar:[{ekran:201,kanallar:'2,3'},{ekran:202,kanallar:'11,12'}],
 bilet:{tesis:'',tel:'',mesaj1:'İyi günler dileriz',mesaj2:'',giseMesaj:'HOŞGELDİNİZ',beklemeMesaj:'Sıranız gelince çağırılacaksınız',acilis:'00:00',kapanis:'23:59'},
 parametre:{cumartesi:1,pazar:1,bekleyenGizle:0,bekleyenGoster:1,biletAdedi:1,erteleme:240,oglenSifirla:0,otoSifirla:1,sifirlamaSaat:'00:00',sifre:'1234',calismaModu:'isim-transfer',transferSure:0},
 ekran:{butonRenk:'#e11d48',zeminRenk:'#0f172a',butonBoyut:36,yaziBoyut:30,logo:'',teknikServis:'',solSutun:0,butonTavan:0,butonArasi:15,cozX:0,cozY:0,video:'',tvBaslik:'SIRA LİSTESİ',tvBirim:'BİRİM',tvSon:'SON ÇAĞRILAN',tvSiraSaat:'SIRA/SAAT',tvCagrilan:'ÇAĞRILAN',tvMesaj:'Lütfen içeri giriniz.'},
 yazici:{kesme:'besle-kes',kagit:'80mm',genislik:'512',siraBoyut:2,besleme:3}};
process.chdir(__dirname);process.on('uncaughtException',e=>console.log('HATA',e));try{AYAR=Object.assign(AYAR,JSON.parse(fs.readFileSync('ayar.json','utf8')));}catch(e){}
if(!AYAR.bilet)AYAR.bilet={tesis:'',tel:'',mesaj1:'',mesaj2:'',giseMesaj:'',beklemeMesaj:'Sıranız gelince çağırılacaksınız',acilis:'00:00',kapanis:'23:59'};
if(AYAR.bilet.beklemeMesaj==null)AYAR.bilet.beklemeMesaj='Sıranız gelince çağırılacaksınız';
if(!AYAR.parametre)AYAR.parametre={cumartesi:1,pazar:1,bekleyenGizle:0,bekleyenGoster:1,biletAdedi:1,erteleme:240,oglenSifirla:0,otoSifirla:1,sifirlamaSaat:'00:00',sifre:'1234',calismaModu:'isim-transfer',transferSure:0};
if(AYAR.parametre.bekleyenGoster==null)AYAR.parametre.bekleyenGoster=1;
if(!AYAR.parametre.calismaModu)AYAR.parametr GKe.calismaModu='isim-transfer';
if(AYAR.parametre.transferSure==null)AYAR.parametre.transferSure=0;if(AYAR.parametre.otoSifirla==null)AYAR.parametre.otoSifirla=1;if(!AYAR.parametre.sifirlamaSaat)AYAR.parametre.sifirlamaSaat='00:00';if(AYAR.sifirEpoch==null)AYAR.sifirEpoch=0;
if(!AYAR.ekran)AYAR.ekran={butonRenk:'#e11d48',zeminRenk:'#0f172a',butonBoyut:36,yaziBoyut:30,logo:'',teknikServis:'',solSutun:0,butonTavan:0,butonArasi:15,cozX:0,cozY:0,video:''};
['cozX','cozY'].forEach(k=>{if(AYAR.ekran[k]==null)AYAR.ekran[k]=0;});
if(AYAR.ekran.video==null)AYAR.ekran.video='';
if(AYAR.ekran.tvBaslik==null)AYAR.ekran.tvBaslik='SIRA LİSTESİ';
if(AYAR.ekran.tvBirim==null)AYAR.ekran.tvBirim='BİRİM';
if(AYAR.ekran.tvSon==null)AYAR.ekran.tvSon='SON ÇAĞRILAN';
if(AYAR.ekran.tvSiraSaat==null)AYAR.ekran.tvSiraSaat='SIRA/SAAT';
if(AYAR.ekran.tvCagrilan==null)AYAR.ekran.tvCagrilan='ÇAĞRILAN';
if(AYAR.ekran.tvMesaj==null)AYAR.ekran.tvMesaj='Lütfen içeri giriniz.';
if(!AYAR.ekranlar)AYAR.ekranlar=[];
if(!AYAR.yazici)AYAR.yazici={kesme:'besle-kes',kagit:'80mm',genislik:'512',siraBoyut:2,besleme:3};
if(!AYAR.yazici.genislik)AYAR.yazici.genislik='512';
let RAPOR=[];try{RAPOR=JSON.parse(fs.readFileSync('rapor.json','utf8'));}catch(e){}
function raporYaz(olay,x,terminal){if(!AYAR.teknik||AYAR.teknik.raporlama!=1)return;
 RAPOR.push({zaman:new Date().toISOString(),olay:olay,no:x.no,servis:x.name||'',kanal:x.queue,terminal:terminal||'',beklemeSn:(olay=='Çağrıldı'&&x.time)?Math.round((Date.now()-x.time)/1000):''});
 if(RAPOR.length>50000)RAPOR=RAPOR.slice(-50000);
 try{fs.writeFileSync('rapor.json',JSON.stringify(RAPOR));}catch(e){}}
function ayarKaydet(){}
function dk(s){const a=String(s||'0:0').split(':');return (+a[0])*60+(+a[1]||0);}
function kapaliMi(queue){const d=new Date(),p=AYAR.parametre,b=AYAR.bilet,simdi=d.getHours()*60+d.getMinutes();
 if(AYAR.teknik&&AYAR.teknik.lisansBitis&&Date.now()>AYAR.teknik.lisansBitis)return 'Lisans süresi doldu. Teknik servisi arayın.';
 if(d.getDay()==6&&p.cumartesi==0)return 'Cumartesi kapalıyız';
 if(d.getDay()==0&&p.pazar==0)return 'Pazar kapalıyız';
 if(simdi<dk(b.acilis)||simdi>dk(b.kapanis))return 'Mesai saatleri dışında';
 if(queue!=null){const sv=AYAR.servisler.find(s=>s.id==queue);
  if(sv){if(sv.aktif==0)return sv.ad+' kapalı';
   if(simdi<dk(sv.acilis)||simdi>dk(sv.kapanis))return sv.ad+' mesai dışında';
   if(dk(sv.ogleSon)>dk(sv.ogleBas)&&simdi>=dk(sv.ogleBas)&&simdi<dk(sv.ogleSon))return sv.ad+' öğle arasında';
   if(sv.kapasite>0&&(S.sayac[queue]||0)>=sv.kapasite)return sv.ad+' günlük kapasite doldu';}}
 return null;}
function send(r,o){r.writeHead(200,{'Content-Type':'application/json','Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*','Cache-Control':'no-store'});r.end(JSON.stringify(o));}
function cagrildi(x,terminal){raporYaz('Çağrıldı',x,terminal);if(!S.cagrilar)S.cagrilar={};
 x.terminal=terminal||'';S.called=x;S.called.time=Date.now();if(terminal)S.cagrilar[terminal]=x;
 if(!S.services[x.queue])S.services[x.queue]={name:x.name,last:null};
 S.services[x.queue].last=x.no;S.services[x.queue].lastKisi=x.kisi||'';
 S.services[x.queue].lastSaat=new Date().toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'});
 if(!S.history[x.queue])S.history[x.queue]=[];
 S.history[x.queue].unshift({no:x.no,kisi:x.kisi||''});S.history[x.queue]=S.history[x.queue].slice(0,3);}
function kendiCagri(t){if(!S.cagrilar)S.cagrilar={};return (t&&S.cagrilar[t])||(!t?S.called:null);}
function grupKilitli(x){if(!x.grup)return false;
 if(S.called&&S.called.grup==x.grup)return true;
 return Object.values(S.cagrilar||{}).some(c=>c&&c.grup==x.grup);}
function senaryoAdimlari(no){if(no<91||no>99)return null;const sn=AYAR.senaryo.find(x=>x.no==no);
 if(!sn)return [];return [sn.p1,sn.p2,sn.p3,sn.p4,sn.p5,sn.p6,sn.p7,sn.p8].map(Number).filter(x=>x>0);}
function kanalaBakanlar(kanal){return AYAR.eslesme.filter(e=>{
 if(e.kanal==kanal||e.kanal2==kanal)return true;
 const a=senaryoAdimlari(e.kanal),b=senaryoAdimlari(e.kanal2);
 return (a&&a.includes(kanal))||(b&&b.includes(kanal));}).map(e=>e.terminal);}
const SAYFA=`<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sıramatik</title>
<style>html,body{margin:0;padding:0;width:100%;overflow:hidden}body{font-family:sans-serif;background:#0f172a;color:#fff;text-align:center}button{padding:12px 16px;margin:3px;border:0;border-radius:8px;background:#334155;color:#fff;font-size:15px;cursor:pointer}</style></head><body>
<div id="ekran">Yükleniyor...</div><script>
window.onerror=function(m,s,l){var d=document.getElementById('hataKutu');
 if(!d){d=document.createElement('div');d.id='hataKutu';
  d.style.cssText='position:fixed;top:0;left:0;right:0;background:#dc2626;color:#fff;font-size:24px;padding:20px;z-index:999999;text-align:left';
  document.body.appendChild(d);}d.innerText='HATA: '+m+' satir:'+l;};
var rol='__ROL__';
var C={cihaz:rol,kurum:'',gise:{kuyruk:1},tv:{ses:'1',duyuru:''},yazici:{var:'1',kagit:'80mm',kes:'tam'}};
function sifAc(){var a=prompt(((rol=='gise'||rol=='tv')?'Bu ekranın EkranID numarası:':'Bu cihazın TerminalID numarası:'),localStorage.getItem('cihazID')||'');
 if(a===null)return;localStorage.setItem('cihazID',a);location.reload();}
</script></body></html>`;
const AYAR_SAYFA=`<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ayarlar</title>
<style>html,body{height:100%}body{font-family:sans-serif;background:#0f172a;color:#fff;margin:0;padding:10px;box-sizing:border-box;overflow-y:auto}button{padding:12px 16px;margin:3px;border:0;border-radius:8px;background:#334155;color:#fff;font-size:15px;cursor:pointer}button.aktif{background:#e11d48}button.kaydet{background:#059669;width:100%;padding:18px;font-size:18px}.tablo{overflow-x:auto}table{border-collapse:collapse;margin:10px 0}th{background:#e11d48;padding:10px;text-align:left;white-space:nowrap}td{padding:4px}input{width:110px;padding:10px;border-radius:6px;border:1px solid #475569;background:#1e293b;color:#fff;box-sizing:border-box}input:focus,button.hucre:focus{outline:3px solid #facc15}.alan{display:flex;align-items:center;gap:10px;margin:8px 0}.alan label{width:180px}.alan input{flex:1;width:auto}</style></head><body>
<h2>⚙️ AYARLAR-25</h2><button id="raporBtn" style="display:none;background:#059669;font-size:17px;padding:16px 28px" onclick="parent.raporYazdir()">📊 RAPOR YAZDIR</button><div id="sekmeler"></div><div id="icerik"></div>
<button class="kaydet" onclick="kaydet()">💾 KAYDET</button><p id="durum"></p><script>
var A=null,sekme='servisler',sonAlan=null;
function trBar(){return '<div style="margin:8px 0">'+'ÇĞİÖŞÜçğışöü'.split('').map(function(h){
 return '<button onmousedown="event.preventDefault()" onclick="trEkle(&#39;'+h+'&#39;)" style="background:#2563eb;min-width:52px;font-size:20px;padding:12px 0">'+h+'</button>';}).join('')+'</div>';}
function trEkle(h){if(!sonAlan){alert('Önce yazı kutusuna tıkla');return;}
 var bas=sonAlan.selectionStart==null?sonAlan.value.length:sonAlan.selectionStart;
 var son=sonAlan.selectionEnd==null?bas:sonAlan.selectionEnd;
 sonAlan.value=sonAlan.value.slice(0,bas)+h+sonAlan.value.slice(son);sonAlan.focus();
 try{sonAlan.setSelectionRange(bas+1,bas+1);}catch(e){}sonAlan.dispatchEvent(new Event('change'));}
var TABLOLAR={
 servisler:{ad:'SERVİSLER',sutun:['id','aktif','kiosk','ust','ad','baslangic','bitis','kapasite','ortSure','acilis','kapanis','ogleBas','ogleSon'],baslik:['Kanal','Aktif','Kioskta Göster','Üst Buton (0=ana ekran)','Servis Adı','Başlangıç','Bitiş','Kapasite','Ort.Süre dk','Açılış','Kapanış','Öğle Baş','Öğle Son']},
 eslesme:{ad:'EŞLEŞME',sutun:['terminal','kanal','kanal2','ekran'],baslik:['TerminalID','Kanal','Kanal2','EkranID']},
 senaryo:{ad:'SENARYO',sutun:['no','p1','p2','p3','p4','p5','p6','p7','p8'],baslik:['Senaryo No (91-99)','P1','P2','P3','P4','P5','P6','P7','P8']},
 ekranlar:{ad:'EKRANLAR',sutun:['ekran','kanallar'],baslik:['EkranID (TV)','Gösterilecek Kanallar (virgülle: 2,3,21)']}};
var ALANLAR={
 bilet:{ad:'BİLET',alan:[['tesis','Tesis Adı'],['tel','Telefon'],['mesaj1','Bilet Mesaj 1'],['mesaj2','Bilet Mesaj 2'],['beklemeMesaj','Bekleme Mesajı'],['giseMesaj','Gişe Mesajı'],['acilis','Açılış (SS:DD)'],['kapanis','Kapanış (SS:DD)']]},
 parametre:{ad:'PARAMETRE',alan:[['calismaModu','Çalışma Modu'],['transferSure','Transfer Süresi (saniye)'],['cumartesi','Cumartesi Açık'],['pazar','Pazar Açık'],['bekleyenGizle','Bekleyen Gizle'],['bekleyenGoster','Bekleyeni Göster'],['biletAdedi','Bilet Adedi'],['erteleme','Erteleme (saniye)'],['oglenSifirla','Öğlen Sıfırla'],['sifre','Ayar Şifresi']]},
 ekran:{ad:'EKRAN',alan:[['tvBaslik','TV Başlığı'],['tvBirim','TV Birim Başlığı'],['tvSon','TV Son Çağrılan Başlığı'],['tvSiraSaat','TV Sıra/Saat Başlığı'],['tvCagrilan','TV Çağrılan Yazısı'],['tvMesaj','TV Çağrı Mesajı'],['video','Video (dosya adı veya link)'],['logo','Logo (USB bellekten seç)'],['butonRenk','Buton Rengi'],['zeminRenk','Alt Zemin Rengi'],['butonBoyut','Buton Büyüklüğü'],['yaziBoyut','Yazı Büyüklüğü'],['solSutun','Sol Sütun Adedi (0=otomatik)'],['butonTavan','Buton Tavanı'],['butonArasi','Buton Arası Mesafe'],['cozX','Ekran Yatay (0=otomatik)'],['cozY','Ekran Dikey'],['teknikServis','Teknik Servis No']]},
 yazici:{ad:'YAZICI',alan:[['kesme','Kesme Tipi'],['kagit','Kağıt'],['genislik','Baskı Genişliği'],['siraBoyut','Sıra No Büyüklüğü'],['besleme','Kesmeden Önce Besleme']]}};
var DUGMELER=['cumartesi','pazar','bekleyenGizle','bekleyenGoster','oglenSifirla'];
var SECENEKLER={calismaModu:[['cagri','Sadece Çağrı'],['transfer','Çağrı + Transfer'],['isim-transfer','Çağrı + İsim + Transfer']],
 kesme:[['tam','Tam Kes'],['yarim','Yarım Kes'],['besle-kes','Besleyip Kes'],['esc-i','ESC i ile Kes'],['esc-m','ESC m ile Kes'],['yok','Kesme Yok']],
 kagit:[['80mm','80mm'],['58mm','58mm']],genislik:[['576','576'],['512','512'],['448','448'],['384','384']]};
function yukle(){fetch('/ayarVeri').then(function(r){return r.json();}).then(function(j){A=j;
 if(!A.bilet)A.bilet={};if(A.bilet.beklemeMesaj==null)A.bilet.beklemeMesaj='Sıranız gelince çağırılacaksınız';
 if(!A.parametre)A.parametre={};if(A.parametre.bekleyenGoster==null)A.parametre.bekleyenGoster=1;
 if(!A.parametre.calismaModu)A.parametre.calismaModu='isim-transfer';
 if(A.parametre.transferSure==null)A.parametre.transferSure=0;if(!A.parametre.sifre)A.parametre.sifre='1234';
 if(!A.ekran)A.ekran={butonRenk:'#e11d48',zeminRenk:'#0f172a',butonBoyut:36,yaziBoyut:30,logo:'',teknikServis:'',solSutun:0,butonTavan:0,butonArasi:15,cozX:0,cozY:0,video:''};
 ['solSutun','butonTavan','cozX','cozY'].forEach(function(k){if(A.ekran[k]==null)A.ekran[k]=0;});
 if(A.ekran.butonArasi==null)A.ekran.butonArasi=15;if(A.ekran.video==null)A.ekran.video='';
 if(A.ekran.tvBaslik==null)A.ekran.tvBaslik='SIRA LİSTESİ';if(A.ekran.tvBirim==null)A.ekran.tvBirim='BİRİM';
 if(A.ekran.tvSon==null)A.ekran.tvSon='SON ÇAĞRILAN';if(A.ekran.tvSiraSaat==null)A.ekran.tvSiraSaat='SIRA/SAAT';
 if(A.ekran.tvCagrilan==null)A.ekran.tvCagrilan='ÇAĞRILAN';if(A.ekran.tvMesaj==null)A.ekran.tvMesaj='Lütfen içeri giriniz.';
 if(!A.ekranlar)A.ekranlar=[];
 if(!A.yazici)A.yazici={kesme:'besle-kes',kagit:'80mm',genislik:'512',siraBoyut:2,besleme:3};
 if(!A.yazici.genislik)A.yazici.genislik='512';
 document.getElementById('raporBtn').style.display=(A.teknik&&A.teknik.raporlama==1)?'inline-block':'none';ciz();cozUygula();});}
function logoSec(dosya){if(!dosya)return;var okuyucu=new FileReader();
 okuyucu.onload=function(){var img=new Image();img.onload=function(){
  var oran=Math.min(1,400/Math.max(img.width,img.height));var tuval=document.createElement('canvas');
  tuval.width=Math.round(img.width*oran);tuval.height=Math.round(img.height*oran);
  tuval.getContext('2d').drawImage(img,0,0,tuval.width,tuval.height);
  A.ekran.logo=tuval.toDataURL('image/png');ciz();};img.src=okuyucu.result;};okuyucu.readAsDataURL(dosya);}
function secenekDegis(alan){var liste=SECENEKLER[alan],i=0;
 liste.forEach(function(x,ii){if(x[0]==A[sekme][alan])i=ii;});
 A[sekme][alan]=liste[(i+1)%liste.length][0];ciz();}
function tus(e){var liste=[].slice.call(document.querySelectorAll('.hucre'));var i=liste.indexOf(e.target);if(i<0)return;
 var hedef=null;
 if(e.key=='Enter'||e.key=='ArrowRight')hedef=i+1;else if(e.key=='ArrowLeft')hedef=i-1;
 else if(e.key=='ArrowDown')hedef=i+(window.sutunSayisi||1);else if(e.key=='ArrowUp')hedef=i-(window.sutunSayisi||1);
 if(hedef===null)return;e.preventDefault();
 if(liste[hedef]){liste[hedef].focus();if(liste[hedef].select)liste[hedef].select();}}
function ciz(){var anahtarlar=Object.keys(TABLOLAR).concat(Object.keys(ALANLAR));
 document.getElementById('sekmeler').innerHTML=anahtarlar.map(function(k){
  return '<button class="'+(sekme==k?'aktif':'')+'" onclick="sekme=&#39;'+k+'&#39;;ciz()">'+(TABLOLAR[k]||ALANLAR[k]).ad+'</button>';}).join('');
 var ic=document.getElementById('icerik');
 if(TABLOLAR[sekme]){var t=TABLOLAR[sekme];window.sutunSayisi=t.sutun.length;var h=trBar();
  h+='<button onclick="document.querySelector(&#39;.tablo&#39;).scrollBy({left:-300,behavior:&#39;smooth&#39;})">◀ Kaydır</button><button onclick="document.querySelector(&#39;.tablo&#39;).scrollBy({left:300,behavior:&#39;smooth&#39;})">Kaydır ▶</button>';
  h+='<div class="tablo"><table><tr>'+t.baslik.map(function(b){return '<th>'+b+'</th>';}).join('')+'<th></th></tr>';
  A[sekme].forEach(function(satir,i){h+='<tr>'+t.sutun.map(function(s){
   if(s=='aktif'||s=='kiosk'){var acik=satir[s]!=0;
    return '<td><button class="hucre" onkeydown="tus(event)" onclick="A[sekme]['+i+'][&#39;'+s+'&#39;]='+(acik?0:1)+';ciz()" style="background:'+(acik?'#059669':'#dc2626')+';min-width:90px">'+(acik?'● AÇIK':'○ KAPALI')+'</button></td>';}
   return '<td><input class="hucre" inputmode="none" onfocus="sonAlan=this" onkeydown="tus(event)" value="'+(satir[s]==null?'':satir[s])+'" onchange="A[sekme]['+i+'][&#39;'+s+'&#39;]=this.value"></td>';
  }).join('')+'<td><button onclick="A[sekme].splice('+i+',1);ciz()">🗑</button></td></tr>';});
  h+='</table></div><button onclick="A[sekme].push({});ciz()">+ Satır Ekle</button>';ic.innerHTML=h;
 }else{window.sutunSayisi=1;
  ic.innerHTML=trBar()+ALANLAR[sekme].alan.map(function(x){
   if(DUGMELER.indexOf(x[0])>=0){var acik=A[sekme][x[0]]!=0;
    return '<div class="alan"><label>'+x[1]+'</label><button class="hucre" onkeydown="tus(event)" onclick="A[sekme][&#39;'+x[0]+'&#39;]='+(acik?0:1)+';ciz()" style="background:'+(acik?'#059669':'#dc2626')+';min-width:110px">'+(acik?'● AÇIK':'○ KAPALI')+'</button></div>';}
   if(SECENEKLER[x[0]]){var sec=SECENEKLER[x[0]].filter(function(y){return y[0]==A[sekme][x[0]];})[0];
    return '<div class="alan"><label>'+x[1]+'</label><button class="hucre" onkeydown="tus(event)" onclick="secenekDegis(&#39;'+x[0]+'&#39;)" style="background:#2563eb;min-width:190px;font-size:17px">'+(sec?sec[1]:A[sekme][x[0]])+' ⇄</button></div>';}
   if(x[0]=='logo')return '<div class="alan"><label>'+x[1]+'</label>'+(A.ekran.logo?'<img src="'+A.ekran.logo+'" style="height:64px;background:#fff;border-radius:8px;padding:4px">':'')+'<input type="file" accept="image/*" class="hucre" onkeydown="tus(event)" onchange="logoSec(this.files[0])">'+(A.ekran.logo?'<button class="hucre" onkeydown="tus(event)" onclick="A.ekran.logo=&#39;&#39;;ciz()">🗑 Logoyu Sil</button>':'')+'</div>';
   if(x[0]=='butonRenk'||x[0]=='zeminRenk')return '<div class="alan"><label>'+x[1]+'</label><input type="color" class="hucre" onkeydown="tus(event)" style="height:56px;padding:4px" value="'+(A[sekme][x[0]]||'#000000')+'" onchange="A[sekme][&#39;'+x[0]+'&#39;]=this.value"></div>';
   if(['butonBoyut','yaziBoyut','siraBoyut','besleme','solSutun','butonTavan','butonArasi'].indexOf(x[0])>=0){
    var alt=0,ust=120,adim=1;
    if(x[0]=='butonBoyut'||x[0]=='yaziBoyut'){alt=10;adim=2;}
    if(x[0]=='siraBoyut'){alt=1;ust=6;}if(x[0]=='besleme')ust=12;if(x[0]=='solSutun')ust=20;
    if(x[0]=='butonTavan')ust=40;if(x[0]=='butonArasi'){ust=80;adim=5;}
    return '<div class="alan"><label>'+x[1]+'</label><button class="hucre" onkeydown="tus(event)" onclick="A[sekme][&#39;'+x[0]+'&#39;]=Math.max('+alt+',(Number(A[sekme][&#39;'+x[0]+'&#39;])||0)-'+adim+');ciz()" style="min-width:64px;font-size:22px">−</button><input class="hucre" inputmode="none" onfocus="sonAlan=this" onkeydown="tus(event)" style="text-align:center" value="'+(A[sekme][x[0]]==null?'':A[sekme][x[0]])+'" onchange="A[sekme][&#39;'+x[0]+'&#39;]=this.value"><button class="hucre" onkeydown="tus(event)" onclick="A[sekme][&#39;'+x[0]+'&#39;]=Math.min('+ust+',(Number(A[sekme][&#39;'+x[0]+'&#39;])||0)+'+adim+');ciz()" style="min-width:64px;font-size:22px">+</button></div>';}
   return '<div class="alan"><label>'+x[1]+'</label><input class="hucre" inputmode="none" onfocus="sonAlan=this" onkeydown="tus(event)" value="'+(A[sekme][x[0]]==null?'':A[sekme][x[0]])+'" onchange="A[sekme][&#39;'+x[0]+'&#39;]=this.value"></div>';}).join('');}}
function kaydet(){alert('test');return;
 ['servisler','eslesme','senaryo','ekranlar'].forEach(function(k){(A[k]||[]).forEach(function(s){
  Object.keys(s).forEach(function(x){if(s[x]!==''&&!isNaN(s[x]))s[x]=Number(s[x]);});});});
 Object.keys(A.parametre).forEach(function(x){if(x!='sifre'&&x!='calismaModu')A.parametre[x]=Number(A.parametre[x])||0;});
 if(A.ekran){A.ekran.butonBoyut=Number(A.ekran.butonBoyut)||36;A.ekran.yaziBoyut=Number(A.ekran.yaziBoyut)||30;
  A.ekran.solSutun=Number(A.ekran.solSutun)||0;A.ekran.butonTavan=Number(A.ekran.butonTavan)||0;A.ekran.butonArasi=Number(A.ekran.butonArasi)||0;
  A.ekran.cozX=Number(A.ekran.cozX)||0;A.ekran.cozY=Number(A.ekran.cozY)||0;}
 if(A.yazici){A.yazici.siraBoyut=Number(A.yazici.siraBoyut)||2;A.yazici.besleme=Number(A.yazici.besleme)||0;}
 fetch('/ayarKaydet',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(A)})
 .then(function(){document.getElementById('durum').innerText='Kaydedildi ✓ '+new Date().toLocaleTimeString('tr-TR');cozUygula();});}
var kbBuyuk=false;
function kbTus(h){if(!sonAlan){alert('Önce yazı kutusuna tıkla');return;}
 if(h=='⌫')sonAlan.value=sonAlan.value.slice(0,-1);
 else if(h=='⏎'){var l=[].slice.call(document.querySelectorAll('.hucre'));var n=l[l.indexOf(sonAlan)+1];
  if(n){n.focus();if(n.select)n.select();}return;}
 else if(h=='⇧'){kbBuyuk=!kbBuyuk;kbCiz();return;}
 else sonAlan.value+=kbBuyuk?h.toLocaleUpperCase('tr-TR'):h;
 sonAlan.dispatchEvent(new Event('change'));}
function kbCiz(){var p=document.getElementById('kbPanel');if(!p)return;
 var satirlar=['1234567890','qwertyuıopğü','asdfghjklşi','zxcvbnmöç'];
 p.innerHTML=satirlar.map(function(s){return '<div style="display:flex;gap:4px;margin:4px 0">'+s.split('').map(function(h){
  return '<button onmousedown="event.preventDefault()" onclick="kbTus(&#39;'+h+'&#39;)" style="flex:1;padding:12px 0;font-size:18px;margin:0">'+(kbBuyuk?h.toLocaleUpperCase('tr-TR'):h)+'</button>';}).join('')+'</div>';}).join('')
 +'<div style="display:flex;gap:4px;margin:4px 0"><button onmousedown="event.preventDefault()" onclick="kbTus(&#39;⇧&#39;)" style="flex:1;padding:12px 0;font-size:18px;margin:0;background:'+(kbBuyuk?'#e11d48':'#334155')+'">⇧</button><button onmousedown="event.preventDefault()" onclick="kbTus(&#39; &#39;)" style="flex:4;padding:12px 0;font-size:18px;margin:0">boşluk</button><button onmousedown="event.preventDefault()" onclick="kbTus(&#39;:&#39;)" style="flex:1;padding:12px 0;font-size:18px;margin:0">:</button><button onmousedown="event.preventDefault()" onclick="kbTus(&#39;#&#39;)" style="flex:1;padding:12px 0;font-size:18px;margin:0">#</button><button onmousedown="event.preventDefault()" onclick="kbTus(&#39;⌫&#39;)" style="flex:1;padding:12px 0;font-size:18px;margin:0;background:#dc2626">⌫</button><button onmousedown="event.preventDefault()" onclick="kbTus(&#39;⏎&#39;)" style="flex:1;padding:12px 0;font-size:18px;margin:0;background:#059669">⏎</button></div>';}
(function(){var d=document.createElement('button');d.innerText='⌨';
 d.style.cssText='position:fixed;right:14px;bottom:90px;z-index:9999;width:64px;height:64px;font-size:30px;border-radius:50%;background:#2563eb;color:#fff;border:0;box-shadow:0 4px 16px rgba(0,0,0,.5);cursor:pointer';
 var p=document.createElement('div');p.id='kbPanel';
 p.style.cssText='position:fixed;right:14px;bottom:164px;z-index:9999;width:min(560px,94vw);background:#1e293b;border:2px solid #475569;border-radius:14px;padding:8px;display:none;box-shadow:0 4px 20px rgba(0,0,0,.5)';
 d.onclick=function(){p.style.display=p.style.display=='none'?'block':'none';kbCiz();};
 document.body.appendChild(p);document.body.appendChild(d);})();
function cozUygula(){if(!A||!A.ekran)return;var x=Number(A.ekran.cozX)||0,y=Number(A.ekran.cozY)||0;
 if(x>0&&y>0){var olcek=Math.min(innerWidth/x,innerHeight/y);
  document.body.style.width=x+'px';document.body.style.height=y+'px';document.body.style.overflowY='auto';
  document.body.style.transformOrigin='top left';document.body.style.transform='scale('+olcek+')';
  document.body.style.marginLeft=((innerWidth-x*olcek)/2)+'px';
  document.body.style.marginTop=((innerHeight-y*olcek)/2)+'px';document.documentElement.style.overflow='hidden';
 }else{document.body.style.width='';document.body.style.height='';document.body.style.transform='';
  document.body.style.marginLeft='';document.body.style.marginTop='';document.documentElement.style.overflow='';}}
addEventListener('resize',cozUygula);yukle();
</script></body></html>`;
const INJ=`<script>
let dev=null,ep=null,sonGosterilen='',stilYapildi=false,tvYapildi=false,giseYapildi=false,idYapildi=false;
let ustKanal=0,kioskImza='',kioskServisler=[],bizimYazim=false;
if(window.USBDevice){const _to=USBDevice.prototype.transferOut;
 USBDevice.prototype.transferOut=function(){if(!bizimYazim)return Promise.resolve({status:'ok',bytesWritten:0});
  return _to.apply(this,arguments);};}
function cihazTur(){return String((typeof C!=='undefined'&&C.cihaz)||'').toLowerCase();}
function tesisAd(s){return (s&&s.ayar&&s.ayar.bilet&&s.ayar.bilet.tesis)||'';}
function ekranAyar(s){var e=(s&&s.ayar&&s.ayar.ekran)||{};
 return {butonRenk:e.butonRenk||'#e11d48',zeminRenk:e.zeminRenk||'#0f172a',
  butonBoyut:Number(e.butonBoyut)||36,yaziBoyut:Number(e.yaziBoyut)||30,logo:e.logo||'',teknikServis:e.teknikServis||'',
  solSutun:Number(e.solSutun)||0,butonTavan:Number(e.butonTavan)||0,butonArasi:e.butonArasi==null?15:Number(e.butonArasi),
  cozX:Number(e.cozX)||0,cozY:Number(e.cozY)||0,
  tvBaslik:e.tvBaslik,tvBirim:e.tvBirim,tvSon:e.tvSon,tvSiraSaat:e.tvSiraSaat,tvCagrilan:e.tvCagrilan,tvMesaj:e.tvMesaj};}
function kontrastRenk(hex){var h=String(hex||'').replace('#','');
 if(h.length==3)h=h[0]+h[0]+h[1]+h[1]+h[2]+h[2];if(h.length!=6)return '#ffffff';
 var r=parseInt(h.substr(0,2),16),g=parseInt(h.substr(2,2),16),b=parseInt(h.substr(4,2),16);
 return (0.299*r+0.587*g+0.114*b)>150?'#000000':'#ffffff';}
function altBilgi(s){var ek=ekranAyar(s),renk=kontrastRenk(ek.zeminRenk);
 var saat=document.getElementById('saatKutu');
 if(!saat){saat=document.createElement('div');saat.id='saatKutu';
  saat.style.cssText='position:fixed;left:16px;bottom:12px;z-index:9991;font-family:sans-serif;font-size:clamp(14px,2.2vmin,28px);font-weight:bold';
  document.body.appendChild(saat);}
 saat.style.color=renk;
 saat.innerText=new Date().toLocaleString('tr-TR',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});
 var tek=document.getElementById('teknikKutu');
 if(!tek){tek=document.createElement('div');tek.id='teknikKutu';
  tek.style.cssText='position:fixed;right:16px;bottom:12px;z-index:9991;font-family:sans-serif;font-size:clamp(14px,2.2vmin,28px);font-weight:bold;text-align:right';
  document.body.appendChild(tek);}
 tek.style.color=renk;tek.innerText=ek.teknikServis?('Teknik Servis: '+ek.teknikServis):'';}
const AYAR_DUGME='<button onclick="ayarAc()">⚙️ AYARLAR</button>';
const CONFIG_DUGME='<button id="sesBtn" onclick="sesAcKapa(this)">🔊</button><button onclick="sifAc()">🔧</button>';
async function ayarAc(){let sifre='1234';
 try{const s=await (await _f('/state?t='+Date.now(),{cache:'no-store'})).json();
  if(s.ayar&&s.ayar.parametre&&s.ayar.parametre.sifre)sifre=String(s.ayar.parametre.sifre);}catch(e){}
 const girilen=prompt('Ayar şifresi:');if(girilen===null)return;
 if(girilen!==sifre){alert('Şifre yanlış');return;}
 let d=document.getElementById('ayarPanel');
 if(!d){d=document.createElement('div');d.id='ayarPanel';
  d.style.cssText='position:fixed;top:0;left:0;right:0;bottom:0;background:#0f172a;z-index:99999';
  d.innerHTML='<div style="text-align:right;padding:8px;height:60px;box-sizing:border-box"><button onclick="ayarKapat()" style="background:#dc2626;color:#fff;border:0;border-radius:10px;padding:14px 28px;font-size:18px;cursor:pointer">✕ KAPAT</button></div><iframe src="/ayar" style="border:0;width:100%;height:calc(100% - 60px)"></iframe>';
  document.body.appendChild(d);}
 d.style.display='block';}
function ayarKapat(){const d=document.getElementById('ayarPanel');
 if(d)d.style.display='none';kioskImza='';durum();}
let E={baslik:'SIRA LİSTESİ',hekim:'BİRİM',son:'SON ÇAĞRILAN',bekleyen:'SIRA/SAAT',cagrilan:'ÇAĞRILAN',mesaj:'Lütfen içeri giriniz.'};
function videoYonDegis(){localStorage.setItem('tvVideoYon',localStorage.getItem('tvVideoYon')=='sol'?'sag':'sol');
 const kok=document.getElementById('tvVideoKok');if(kok)kok.remove();durum();}
function videoSesDegis(){const acik=localStorage.getItem('tvVideoSes')=='1';
 localStorage.setItem('tvVideoSes',acik?'0':'1');const vid=document.getElementById('tvVideo');
 if(vid){vid.muted=acik;vid.volume=1;if(!acik)vid.play().catch(()=>{});}durum();}
function temaDegis(){const t=(Number(localStorage.getItem('tvTema'))||1)%6+1;
 localStorage.setItem('tvTema',t);tvYapildi=false;durum();}
function idKutu(){
 if(idYapildi||typeof C==='undefined'||cihazTur()=='kiosk'||!cihazTur())return;idYapildi=true;
 const d=document.createElement('div');d.id='idKutu';
 d.style.cssText='position:fixed;left:10px;top:10px;background:rgba(15,23,42,.85);color:#fff;border:1px solid #475569;border-radius:8px;padding:6px 10px;font-size:13px;z-index:10000;cursor:pointer';
 d.innerText='ID '+(localStorage.getItem('cihazID')||'yok');
 d.onclick=()=>{const a=prompt((cihazTur()=='gise'||cihazTur()=='tv')?'Bu ekranın EkranID numarası:':'Bu cihazın TerminalID numarası:',localStorage.getItem('cihazID')||'');
  if(a===null)return;localStorage.setItem('cihazID',a);location.reload();};
 document.body.appendChild(d);}
function kanalBul(s){const id=Number(localStorage.getItem('cihazID'));if(!id||!s.ayar)return;let satir=null;
 if(cihazTur()=='memur')satir=s.ayar.eslesme.find(x=>x.terminal==id);
 if(cihazTur()=='gise')satir=s.ayar.eslesme.find(x=>x.ekran==id);
 if(satir){C.gise.kuyruk=satir.kanal;C.kanallar=[];
  [satir.kanal,satir.kanal2].filter(x=>x>0).forEach(k=>{
   const sn=(k>=91&&k<=99)?s.ayar.senaryo.find(x=>x.no==k):null;
   if(sn)C.kanallar.push(...[sn.p1,sn.p2,sn.p3,sn.p4,sn.p5,sn.p6,sn.p7,sn.p8].map(Number).filter(x=>x>0));
   else if(!(k>=91&&k<=99))C.kanallar.push(k);});}
 const k=document.getElementById('idKutu');
 if(k)k.innerText='ID '+id+' → Kanal '+(satir?satir.kanal:C.gise.kuyruk);}
let sesCtx=null;
function dingDong(){if(localStorage.getItem('anons')=='0')return;
 try{if(!sesCtx)sesCtx=new (window.AudioContext||window.webkitAudioContext)();
  const ctx=sesCtx;if(ctx.state=='suspended')ctx.resume();
  const sikistir=ctx.createDynamicsCompressor();sikistir.threshold.value=-12;sikistir.ratio.value=12;
  const ana=ctx.createGain();ana.gain.value=1.6;ana.connect(sikistir);sikistir.connect(ctx.destination);
  [[880,0],[659,0.45],[523,0.9]].forEach(([f,t])=>{
   [[f,'sine',0.9],[f*2,'triangle',0.45],[f*3,'sine',0.2]].forEach(([ff,tip,seviye])=>{
    const o=ctx.createOscillator(),g=ctx.createGain();o.type=tip;o.frequency.value=ff;
    o.connect(g);g.connect(ana);const bas=ctx.currentTime+t;
    g.gain.setValueAtTime(0.0001,bas);g.gain.exponentialRampToValueAtTime(seviye,bas+0.02);
    g.gain.exponentialRampToValueAtTime(0.001,bas+0.85);o.start(bas);o.stop(bas+0.9);});});
 }catch(e){}}
function anons(x){if(C.tv.ses!='1'||localStorage.getItem('anons')=='0')return;
 setTimeout(()=>{try{speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance('Sıra numarası '+x.no+(x.kisi?', '+x.kisi:'')+(x.name?', '+x.name:''));
  u.lang='tr-TR';u.rate=0.85;u.pitch=1.1;u.volume=1;
  const sesler=speechSynthesis.getVoices().filter(v=>v.lang&&v.lang.indexOf('tr')==0);
  const kadin=['emel','filiz','ayşe','ayse','zeynep','sevim','seda','female','kadın','kadin'];
  const ses=sesler.find(v=>kadin.some(k=>v.name.toLowerCase().indexOf(k)>=0))||sesler[0];
  if(ses)u.voice=ses;speechSynthesis.speak(u);}catch(e){}},2000);}
function sesAcKapa(d){const acik=localStorage.getItem('anons')!='0';
 localStorage.setItem('anons',acik?'0':'1');d.innerText=acik?'🔇':'🔊';
 if(acik)try{speechSynthesis.cancel();}catch(e){}}
document.addEventListener('click',function(){
 try{speechSynthesis.getVoices();}catch(e){}
 try{if(!sesCtx)sesCtx=new (window.AudioContext||window.webkitAudioContext)();
  if(sesCtx.state=='suspended')sesCtx.resume();}catch(e){}},{once:true});
async function bagla(){if(window.AndroidYazici){let buf=[];dev={opened:true,transferOut:async(e,d)=>{buf.push(...new Uint8Array(d));if(buf.length>100&&d.length<20){const b=new Uint8Array(buf);buf=[];let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode.apply(null,b.subarray(i,i+8192));const r=AndroidYazici.yaz(btoa(s));if(r!=='ok')alert('Yazici: '+r);}}};ep=1;return;}if(dev&&dev.opened)return true;
 const ds=await navigator.usb.getDevices();dev=ds[0]||await navigator.usb.requestDevice({filters:[]});
 await dev.open();if(dev.configuration===null)await dev.selectConfiguration(1);
 const i=dev.configuration.interfaces[0];await dev.claimInterface(i.interfaceNumber);
 ep=i.alternate.endpoints.find(e=>e.direction==='out').endpointNumber;return true;}
async function yazdirSatirlar(satirlar,j,kopya){
 await bagla();const W=Number(j.genislik)||512;
 const olcu=document.createElement('canvas').getContext('2d');const parcalar=[];
 satirlar.forEach(s=>{let boy=s.boy;olcu.font=(s.kalin?'bold ':'')+boy+'px sans-serif';
  while(olcu.measureText(s.t).width>W-16&&boy>14){boy-=2;olcu.font=(s.kalin?'bold ':'')+boy+'px sans-serif';}
  const kelimeler=String(s.t).split(' ');let satir='';
  kelimeler.forEach(k=>{const dene=satir?satir+' '+k:k;
   if(olcu.measureText(dene).width>W-16&&satir){parcalar.push({t:satir,boy:boy,kalin:s.kalin});satir=k;}
   else satir=dene;});
  if(satir)parcalar.push({t:satir,boy:boy,kalin:s.kalin});});
 const H=parcalar.reduce((a,s)=>a+Math.ceil(s.boy*1.05),0)+6;
 const tuval=document.createElement('canvas');tuval.width=W;tuval.height=H;
 const ctx=tuval.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);
 ctx.fillStyle='#000';ctx.textAlign='center';ctx.textBaseline='top';let yy=2;
 parcalar.forEach(s=>{ctx.font=(s.kalin?'bold ':'')+s.boy+'px sans-serif';
  ctx.fillText(s.t,W/2,yy);yy+=Math.ceil(s.boy*1.05);});
 const veri=ctx.getImageData(0,0,W,H).data;const satirBayt=W/8;const bantlar=[];
 for(let y0=0;y0<H;y0+=16){const bh=Math.min(16,H-y0);
  const bant=[29,118,48,0,satirBayt&255,satirBayt>>8,bh&255,bh>>8];
  for(let y=y0;y<y0+bh;y++)for(let xb=0;xb<satirBayt;xb++){let bayt=0;
   for(let bit=0;bit<8;bit++){const x=xb*8+bit;if(veri[(y*W+x)*4]<128)bayt|=128>>bit;}
   bant.push(bayt);}
  bantlar.push(bant);}
 for(let k=0;k<Math.max(1,kopya||1);k++){bizimYazim=true;
  try{await dev.transferOut(ep,new Uint8Array([27,64,27,97,1]));
   for(const bant of bantlar)await dev.transferOut(ep,new Uint8Array(bant));
   let b=[];for(let f=0;f<(Number(j.besleme)||0);f++)b.push(10);
   if(j.kes=='yarim')b.push(29,86,1);else if(j.kes=='besle-kes')b.push(29,86,66,0);
   else if(j.kes=='esc-i')b.push(27,105);else if(j.kes=='esc-m')b.push(27,109);
   else if(j.kes!='yok')b.push(29,86,0);
   await dev.transferOut(ep,new Uint8Array(b));
  }finally{bizimYazim=false;}}}
async function bas(j){if(j.yaziciVar=='0')return;
 const boyut=Math.max(1,Math.min(6,Number(j.siraBoyut)||2));const satirlar=[];
 if(j.kurum)satirlar.push({t:j.kurum,boy:38,kalin:1});
 if(j.ust)satirlar.push({t:j.ust,boy:32,kalin:0});
 if(j.name)satirlar.push({t:j.name,boy:58,kalin:1});
 satirlar.push({t:String(j.no),boy:44*boyut,kalin:1});
 if(j.bekleyenGoster!=0)satirlar.push({t:'Bekleyen: '+(Number(j.bekleyenSayi)||0)+' kişi',boy:34,kalin:0});
 satirlar.push({t:'Lütfen Bekleyiniz',boy:34,kalin:0});
 if(j.bekleme)satirlar.push({t:j.bekleme,boy:34,kalin:0});
 if(j.tel)satirlar.push({t:'Tel: '+j.tel,boy:32,kalin:0});
 if(j.web)satirlar.push({t:j.web,boy:32,kalin:0});
 if(j.mesaj1)satirlar.push({t:j.mesaj1,boy:32,kalin:0});
 if(j.mesaj2)satirlar.push({t:j.mesaj2,boy:32,kalin:0});
 satirlar.push({t:new Date().toLocaleString('tr-TR'),boy:32,kalin:0});
 await yazdirSatirlar(satirlar,j,Number(j.kopya)||1);}
async function raporYazdir(){
 const o=await (await _f('/raporOzet?t='+Date.now(),{cache:'no-store'})).json();
 if(!o.ok){alert('Raporlama kapalı');return;}
 const s=await (await _f('/state?t='+Date.now(),{cache:'no-store'})).json();
 const sure=sn=>Math.floor(sn/60)+' dk '+(sn%60)+' sn';
 const satirlar=[{t:'RAPOR',boy:58,kalin:1},{t:new Date().toLocaleString('tr-TR'),boy:32,kalin:0},{t:'----------------',boy:32,kalin:0}];
 o.servisler.forEach(sv=>{satirlar.push({t:sv.ad,boy:40,kalin:1});
  satirlar.push({t:'Alinan: '+sv.alinan+'  Cagrilan: '+sv.cagrilan,boy:34,kalin:0});
  if(sv.beklemeSayi)satirlar.push({t:'Ort. Bekleme: '+sure(Math.round(sv.beklemeToplam/sv.beklemeSayi)),boy:34,kalin:0});});
 satirlar.push({t:'----------------',boy:32,kalin:0});
 o.memurlar.forEach(m=>{satirlar.push({t:'Terminal '+m.terminal+': '+m.cagri+' kisi',boy:34,kalin:0});});
 const yz=(s.ayar&&s.ayar.yazici)||{};
 await yazdirSatirlar(satirlar,{genislik:yz.genislik||'512',kes:yz.kesme||'besle-kes',besleme:yz.besleme},1);}
const _f=window.fetch;
window.fetch=async(u,o)=>{
 if(String(u).includes('/ticket')&&o&&o.body){try{
   const j=JSON.parse(o.body);
   const s=await (await _f('/state?t='+Date.now(),{cache:'no-store'})).json();
   if(s.kapaliGenel){alert(s.kapaliGenel);return new Response(JSON.stringify({ok:false}),{headers:{'Content-Type':'application/json'}});}
   j.bekleyenSayi=(s.queue||[]).filter(x=>x.queue==j.queue).length;
   j.bekleyenGoster=(s.ayar&&s.ayar.parametre&&s.ayar.parametre.bekleyenGoster!=null)?s.ayar.parametre.bekleyenGoster:1;
   if(s.ayar){j.kurum=tesisAd(s);
    if(s.ayar.bilet&&s.ayar.bilet.tel)j.tel=s.ayar.bilet.tel;
    j.bekleme=(s.ayar.bilet&&s.ayar.bilet.beklemeMesaj)||'';
    j.mesaj1=(s.ayar.bilet&&s.ayar.bilet.mesaj1)||'';
    j.mesaj2=(s.ayar.bilet&&s.ayar.bilet.mesaj2)||'';j.alt='';
    j.kopya=(s.ayar.parametre&&s.ayar.parametre.biletAdedi)||j.kopya;
    if(s.ayar.yazici){j.kes=s.ayar.yazici.kesme||j.kes;j.kagit=s.ayar.yazici.kagit||j.kagit;
     j.genislik=s.ayar.yazici.genislik||'512';j.siraBoyut=s.ayar.yazici.siraBoyut;j.besleme=s.ayar.yazici.besleme;}}
   o.body=JSON.stringify(j);}catch(e){}}
 const r=await _f(u,o);
 if(String(u).includes('/ticket')&&o&&o.body){try{
   const j=JSON.parse(o.body);const cevap=await r.clone().json();
   if(cevap.ok)await bas(j);else if(cevap.kapali)alert(cevap.kapali);
  }catch(e){alert('Yazici: '+e.message);}}
 return r;};
function kioskKokAl(){let d=document.getElementById('kioskKok');
 if(!d){d=document.createElement('div');d.id='kioskKok';
  d.style.cssText='position:fixed;top:0;left:0;right:0;bottom:0;background:#0f172a;color:#fff;z-index:9990;overflow:hidden;text-align:center;font-family:sans-serif;padding:0 1vmin 1vmin;box-sizing:border-box;display:flex;flex-direction:column';
  document.body.appendChild(d);}
 return d;}
function kioskCiz(s){const kok=kioskKokAl();altBilgi(s);
 const ek=ekranAyar(s);kok.style.background=ek.zeminRenk;kok.style.color=kontrastRenk(ek.zeminRenk);
 document.body.style.background=ek.zeminRenk;
 if(ek.cozX>0&&ek.cozY>0){const olcek=Math.min(innerWidth/ek.cozX,innerHeight/ek.cozY);
  kok.style.width=ek.cozX+'px';kok.style.height=ek.cozY+'px';kok.style.maxWidth='none';
  kok.style.left=((innerWidth-ek.cozX*olcek)/2)+'px';kok.style.top=((innerHeight-ek.cozY*olcek)/2)+'px';
  kok.style.right='auto';kok.style.bottom='auto';kok.style.transformOrigin='top left';
  kok.style.transform='scale('+olcek+')';
 }else{kok.style.width='auto';kok.style.height='auto';kok.style.maxWidth='none';
  kok.style.left='0';kok.style.top='0';kok.style.right='0';kok.style.bottom='0';kok.style.transform='';}
 if(s.kapaliGenel&&s.kapaliGenel.indexOf('Lisans')==0){
  kok.innerHTML='<div style="text-align:right">'+AYAR_DUGME+'</div>'
   +'<div style="flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:3vmin">'
   +'<div style="font-size:10vmin">🔒</div>'
   +'<div style="font-size:clamp(24px,5vmin,56px);font-weight:bold;padding:0 4vmin">'+s.kapaliGenel+'</div>'
   +(ek.teknikServis?'<div style="font-size:clamp(18px,3.5vmin,40px)">Teknik Servis: '+ek.teknikServis+'</div>':'')+'</div>';
  kioskImza='lisans';return;}
 kioskServisler=s.ayar.servisler.filter(x=>x.aktif!=0&&x.kiosk!=0);
 const imza=JSON.stringify(kioskServisler)+'|'+ustKanal+'|'+tesisAd(s)+'|'+JSON.stringify(ek)+'|'+innerWidth+'x'+innerHeight;
 if(imza==kioskImza)return;kioskImza=imza;
 const cocuklar=kioskServisler.filter(x=>(x.ust||0)==ustKanal);
 const ustServis=kioskServisler.find(x=>x.id==ustKanal);
 let h='<div style="flex:none;display:flex;justify-content:space-between;align-items:flex-start;width:100%;box-sizing:border-box;gap:2vmin">';
 h+=ek.logo?'<img src="'+ek.logo+'" style="height:12vmin;max-width:25vw;object-fit:contain;flex:none;display:block">':'<span style="flex:none;width:12vmin"></span>';
 h+='<h1 style="margin:1.5vmin 0 0;padding:0;line-height:1;font-size:clamp(20px,5vmin,64px);flex:1;min-width:0">'+(ustServis?ustServis.ad:tesisAd(s))+'</h1>';
 h+=AYAR_DUGME+'</div>';
 if(ustKanal!=0)h+='<div style="flex:none"><button onclick="ustKanal='+(ustServis?ustServis.ust||0:0)+';kioskImza=&#39;&#39;;durum()" style="background:#334155;color:#fff;padding:1.5vmin 4vmin;font-size:clamp(16px,3vmin,32px);border:0;border-radius:12px;margin:0.5vmin;width:auto">⬅ GERİ</button></div>';
 const n=cocuklar.length;
 if(!n){h+='<p>Bu menüde buton yok</p>';kok.innerHTML=h;return;}
 const dik=(ek.cozX>0&&ek.cozY>0)?ek.cozX<ek.cozY:innerHeight>innerWidth;
 let sol=ek.solSutun>0?Math.min(ek.solSutun,n):(dik?n:Math.floor(n/2));
 const sutun=sol>=n||n==1?1:2;if(sutun==1)sol=n;
 const satir=Math.max(sol,n-sol);
 h+='<div style="flex:1;min-height:0;width:100%;box-sizing:border-box;margin-top:'+ek.butonTavan+'vmin;display:grid;grid-template-columns:repeat('+sutun+',minmax(0,1fr));grid-template-rows:repeat('+satir+',minmax(0,1fr));gap:'+ek.butonArasi+'px;padding:0 0 6vmin">';
 h+=cocuklar.map((x,i)=>{const altiVar=kioskServisler.some(y=>(y.ust||0)==x.id);
  const sut=i<sol||sutun==1?1:2;const sat=sutun==1?i+1:(i<sol?i+1:i-sol+1);
  return '<button onclick="kioskBas('+x.id+')" style="grid-column:'+sut+';grid-row:'+sat+';background:'+ek.butonRenk+';color:'+kontrastRenk(ek.butonRenk)+';width:100%;height:100%;min-width:0;min-height:0;margin:0;padding:1vmin;box-sizing:border-box;font-size:min('+ek.yaziBoyut+'px,6vmin);font-weight:bold;border:0;border-radius:2vmin;cursor:pointer;overflow:hidden;word-break:break-word">'+x.ad+(altiVar?' ➡':'')+'</button>';}).join('');
 h+='</div>';kok.innerHTML=h;}
async function kioskBas(kanal){const sv=kioskServisler.find(x=>x.id==kanal);if(!sv)return;
 if(kioskServisler.some(y=>(y.ust||0)==kanal)){ustKanal=kanal;kioskImza='';durum();return;}
try{const s=await (await _f('/state?t='+Date.now(),{cache:'no-store'})).json();if(!(s.queue||[]).length&&!s.called&&!Object.keys(s.cagrilar||{}).length&&!Object.keys(s.history||{}).length)Object.keys(localStorage).filter(k=>k.indexOf('sayac_')==0).forEach(k=>localStorage.removeItem(k));}catch(e){} let n=Number(localStorage.getItem('sayac_'+kanal)||0);
 if(n<sv.baslangic||n>sv.bitis)n=sv.baslangic;
 localStorage.setItem('sayac_'+kanal,n+1);
 const no=String(n).padStart(String(sv.bitis).length,'0');const yz=C.yazici||{};
 const j={no:no,name:sv.ad,queue:kanal,kurum:'',ust:'',tel:'',web:'',alt:'',
  yaziciVar:yz.var!=null?yz.var:(C.yaziciVar!=null?C.yaziciVar:'1'),
  kagit:yz.kagit||C.kagit||'80mm',kopya:1,kes:yz.kes||C.kes||'tam'};
 const r=await (await fetch('/ticket',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(j)})).json();
 if(r.ok){ustKanal=0;kioskImza='';durum();}}
//DEVAM
function memurStil(){
 if(stilYapildi||typeof C==='undefined'||cihazTur()!='memur')return;stilYapildi=true;
 document.getElementById('ekran').innerHTML='<div style="text-align:right;padding:8px">'+CONFIG_DUGME+'</div>';
 const k=document.createElement('div');k.id='memurKutu';
 k.style.cssText='position:fixed;right:10px;bottom:10px;width:230px;background:#1e293b;color:#fff;border:2px solid #475569;border-radius:14px;padding:10px;z-index:9999;box-shadow:0 4px 20px rgba(0,0,0,.5);text-align:center;cursor:move';
 k.innerHTML='<div style="font-size:13px;opacity:.8">⠿ ÇAĞRILAN</div>'
  +'<button id="mMod" style="background:#475569;width:100%;padding:9px;font-size:13px;margin:6px 0 0">⚙ Mod: İsim + Transfer</button>'
  +'<div id="mNo" style="font-size:44px;font-weight:bold;border:2px solid #fff;border-radius:10px;margin:6px 0">-</div>'
  +'<button id="mCagir" style="background:#059669;width:100%;padding:14px;font-size:16px;margin:0">▶ SIRADAKİNİ ÇAĞIR</button>'
  +'<button id="mTekrar" style="background:#2563eb;width:100%;padding:12px;font-size:15px;margin:4px 0 0">🔔 TEKRAR ÇAĞIR</button>'
  +'<div id="mKisi" style="font-size:16px;font-weight:bold;min-height:20px"></div>'
  +'<button id="mKayit" style="background:#0891b2;width:100%;padding:12px;font-size:15px;margin:4px 0 0">📝 KAYIT AL / TRANSFER</button>'
  +'<div id="mForm" style="display:none;margin-top:6px;text-align:left">'
  +'<input id="kAd" placeholder="Ad Soyad" style="width:100%;padding:11px;border-radius:8px;border:1px solid #475569;background:#0f172a;color:#fff;font-size:16px;box-sizing:border-box">'
  +'<div style="font-size:13px;opacity:.8;margin-top:8px">Gideceği birim / doktor (birden fazla seçebilirsin)</div>'
  +'<div id="kHedef" style="max-height:170px;overflow-y:auto;margin-top:4px"></div>'
  +'<button id="kGonder" style="background:#059669;width:100%;padding:13px;font-size:16px;margin:6px 0 0">➡ TRANSFER ET</button></div>'
  +'<button id="mMola" style="background:#7c3aed;width:100%;padding:12px;font-size:15px;margin:4px 0 0">☕ MOLA</button>'
  +'<button id="mErtele" style="background:#d97706;width:100%;padding:10px;font-size:13px;margin:4px 0">⏸ ERTELE</button>'
  +'<div style="font-size:13px;margin:8px 0 4px;opacity:.8">BEKLEYENLER (çağırmak için tıkla)</div>'
  +'<div id="mListe" style="max-height:180px;overflow-y:auto"></div>';
 document.body.appendChild(k);
 const kayitli=JSON.parse(localStorage.getItem('memurYer')||'null');
 if(kayitli){k.style.left=kayitli.x+'px';k.style.top=kayitli.y+'px';k.style.right='auto';k.style.bottom='auto';}
 k.style.touchAction='none';let surukle=null;
 k.addEventListener('pointerdown',e=>{if(e.target.tagName=='BUTTON')return;
  const r=k.getBoundingClientRect();surukle={dx:e.clientX-r.left,dy:e.clientY-r.top};k.setPointerCapture(e.pointerId);});
 k.addEventListener('pointermove',e=>{if(!surukle)return;
  k.style.left=Math.max(0,Math.min(innerWidth-k.offsetWidth,e.clientX-surukle.dx))+'px';
  k.style.top=Math.max(0,Math.min(innerHeight-k.offsetHeight,e.clientY-surukle.dy))+'px';
  k.style.right='auto';k.style.bottom='auto';});
 k.addEventListener('pointerup',()=>{if(!surukle)return;surukle=null;
  localStorage.setItem('memurYer',JSON.stringify({x:k.offsetLeft,y:k.offsetTop}));});
 document.getElementById('mMod').onclick=()=>{
  const modlar=['cagri','transfer','isim-transfer'];
  const simdi=localStorage.getItem('calismaModu')||'isim-transfer';
  localStorage.setItem('calismaModu',modlar[(modlar.indexOf(simdi)+1)%3]);
  window.sonKayitAnahtar='';durum();};
 document.getElementById('mCagir').onclick=async()=>{
  await _f('/call',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({terminal:Number(localStorage.getItem('cihazID')),kanallar:C.kanallar||[C.gise.kuyruk]})});durum();};
 document.getElementById('mTekrar').onclick=async()=>{
  await _f('/tekrar',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({terminal:Number(localStorage.getItem('cihazID'))})});durum();};
 document.getElementById('mKayit').onclick=()=>{const f=document.getElementById('mForm');
  f.style.display=f.style.display=='none'?'block':'none';
  if(f.style.display=='block')document.getElementById('kAd').focus();};
 document.getElementById('kGonder').onclick=async()=>{
  const ad=document.getElementById('kAd').value.trim();
  const hedefler=[].slice.call(document.querySelectorAll('.kTik:checked')).map(x=>Number(x.value));
  if(!ad&&document.getElementById('kAd').style.display!='none'){alert('Ad Soyad yaz');return;}
  if(!hedefler.length){alert('Gideceği birimi tikle');return;}
  const r=await (await _f('/transfer',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({ad:ad,hedefler:hedefler,terminal:Number(localStorage.getItem('cihazID'))})})).json();
  if(r.ok){document.getElementById('kAd').value='';
   document.querySelectorAll('.kTik:checked').forEach(x=>x.checked=false);
   document.getElementById('mForm').style.display='none';}
  else alert('Önce bir numara çağır');durum();};
 document.getElementById('mMola').onclick=async()=>{
  const acik=document.getElementById('mMola').innerText.indexOf('MOLADAN')<0;
  await _f('/mola',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({terminal:Number(localStorage.getItem('cihazID')),kanallar:C.kanallar||[C.gise.kuyruk],acik:acik})});durum();};
 document.getElementById('mErtele').onclick=async()=>{
  await _f('/ertele',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({terminal:Number(localStorage.getItem('cihazID')),kanallar:C.kanallar||[C.gise.kuyruk]})});durum();};}
async function aradanCagir(no,time){
 await _f('/callSpecific',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({no:no,time:time,terminal:Number(localStorage.getItem('cihazID'))})});durum();}
function benimKanal(x){return (C.kanallar||[C.gise.kuyruk]).includes(x.queue);}
function memurCiz(s){
 const benimId=Number(localStorage.getItem('cihazID'));
 const benim=(s.cagrilar&&s.cagrilar[benimId])||(s.called&&s.called.terminal==benimId?s.called:null);
 document.getElementById('mNo').innerText=benim?benim.no:'-';
 const molada=s.molaTerminal&&s.molaTerminal[benimId];
 const md=document.getElementById('mMola');
 if(md){md.innerText=molada?'▶ MOLADAN DÖN':'☕ MOLA';md.style.background=molada?'#dc2626':'#7c3aed';}
 document.getElementById('mCagir').style.opacity=molada?'0.4':'1';
 document.getElementById('mKisi').innerText=benim&&benim.kisi?benim.kisi:'';
 const sec=document.getElementById('kHedef');
 const mod=localStorage.getItem('calismaModu')||(s.ayar&&s.ayar.parametre&&s.ayar.parametre.calismaModu)||'isim-transfer';
 document.getElementById('mMod').innerText='⚙ Mod: '+(mod=='cagri'?'Sadece Çağrı':mod=='transfer'?'Çağrı + Transfer':'İsim + Transfer');
 document.getElementById('mKayit').style.display=mod=='cagri'?'none':'block';
 document.getElementById('kAd').style.display=mod=='isim-transfer'?'block':'none';
 const form=document.getElementById('mForm');
 if(mod=='cagri'||!benim){form.style.display='none';window.sonKayitAnahtar='';}
 else if(window.sonKayitAnahtar!=benim.no+'-'+benim.time){
  window.sonKayitAnahtar=benim.no+'-'+benim.time;form.style.display='block';
  if(mod=='isim-transfer')document.getElementById('kAd').focus();}
 const liste=(s.ayar?s.ayar.servisler:[]).filter(x=>x.aktif!=0&&!(C.kanallar||[]).includes(x.id));
 const imza=liste.map(x=>x.id).join(',');
 if(sec&&sec.dataset.imza!=imza){sec.dataset.imza=imza;
  sec.innerHTML=liste.map(x=>'<label style="display:flex;align-items:center;gap:10px;padding:9px 8px;margin:3px 0;background:#0f172a;border:1px solid #475569;border-radius:8px;font-size:16px;cursor:pointer"><input type="checkbox" class="kTik" value="'+x.id+'" style="width:22px;height:22px;flex:none">'+x.ad+'</label>').join('');}
 const bek=s.queue.filter(benimKanal).sort((a,b)=>a.time-b.time);
 document.getElementById('mListe').innerHTML=bek.length?bek.map(x=>{
  const erteli=x.hazir&&x.hazir>Date.now();
  const kilitli=x.grup&&((s.called&&s.called.grup==x.grup)||Object.values(s.cagrilar||{}).some(c=>c&&c.grup==x.grup));
  return '<button onclick="aradanCagir(&#39;'+x.no+'&#39;,'+x.time+')" style="width:100%;padding:9px;margin:3px 0;font-size:16px;background:'+(kilitli?'#7f1d1d':erteli?'#92400e':'#334155')+';color:#fff;opacity:'+(kilitli?'0.6':'1')+'">'+x.no+(x.kisi?' - '+x.kisi:'')+(kilitli?' 🔒 başka birimde':erteli?' ⏸':'')+'</button>';
 }).join(''):'<div style="opacity:.6;padding:8px">Bekleyen yok</div>';}
function sonUc(s,sv){const h=(s.history&&s.history[sv.id])||[];
 if(h.length)return h.slice(0,3);
 const v=s.services[sv.id]||{};return v.last?[{no:v.last,kisi:v.lastKisi||''}]:[];}
function tvCiz(s){
 const ek=ekranAyar(s);
 if(ek.tvBaslik)E.baslik=ek.tvBaslik;if(ek.tvBirim)E.hekim=ek.tvBirim;
 if(ek.tvSon)E.son=ek.tvSon;if(ek.tvSiraSaat)E.bekleyen=ek.tvSiraSaat;
 if(ek.tvCagrilan)E.cagrilan=ek.tvCagrilan;if(ek.tvMesaj)E.mesaj=ek.tvMesaj;
 const tema=Number(localStorage.getItem('tvTema'))||1;
 const P=[
  {zemin:'#dbeafe',yazi:'#1e3a5f',baslik:'#dc2645',satir:'#e0f2fe',cizgi:'#7dd3fc',duyuru:'#7c2d4e'},
  {zemin:'linear-gradient(135deg,#4c1d95,#7c3aed)',yazi:'#ffffff',baslik:'#f59e0b',satir:'rgba(255,255,255,0.14)',cizgi:'rgba(255,255,255,0.35)',duyuru:'#fde68a'},
  {zemin:'#000000',yazi:'#facc15',baslik:'#facc15',satir:'#111111',cizgi:'#44403c',duyuru:'#ffffff'},
  {zemin:'#0f172a',yazi:'#f8fafc',baslik:'#e11d48',satir:'#1e293b',cizgi:'#334155',duyuru:'#facc15'},
  {zemin:'#f0fdf4',yazi:'#14532d',baslik:'#059669',satir:'#ffffff',cizgi:'#86efac',duyuru:'#166534'},
  {zemin:'#0f172a',yazi:'#f8fafc',baslik:'#e11d48',satir:'#1e293b',cizgi:'#334155',duyuru:'#facc15'}][tema-1];
 const ekran=document.getElementById('ekran');
 if(!tvYapildi){tvYapildi=true;
  ekran.innerHTML='<div style="position:fixed;top:0;left:0;right:0;bottom:0;background:'+P.zemin+';color:'+P.yazi+';z-index:9990;overflow:hidden;font-family:sans-serif;padding:0.8vmin 4vmin 0.8vmin 1.2vmin;box-sizing:border-box">'
   +'<div style="text-align:right;white-space:nowrap;overflow:hidden">'
   +(tema==6?'<button id="videoYonBtn" onclick="videoYonDegis()">⇄ Video</button><button id="videoSesBtn" onclick="videoSesDegis()">🔇 Video Sesi</button>':'')
   +'<button onclick="temaDegis()">🎨 Tasarım '+tema+'/6</button>'+CONFIG_DUGME+'</div>'
   +'<div id="tvIcerik" style="width:100%;box-sizing:border-box"></div></div>';}
 let servisler=(s.ayar?s.ayar.servisler:[]).filter(x=>x.aktif!=0);
 const ekranSatir=((s.ayar&&s.ayar.ekranlar)||[]).find(x=>x.ekran==Number(localStorage.getItem('cihazID')));
 let izinli=[];
 if(ekranSatir){izinli=String(ekranSatir.kanallar||'').split(',').map(x=>Number(x.trim())).filter(x=>x>0);
  if(izinli.length)servisler=servisler.filter(x=>izinli.includes(x.id));}
 const benimCagri=s.called&&(!izinli.length||izinli.includes(s.called.queue));
 const yeni=benimCagri&&sonGosterilen!=s.called.no+'-'+s.called.time;
 if(yeni){sonGosterilen=s.called.no+'-'+s.called.time;dingDong();anons(s.called);}
 const ic=document.getElementById('tvIcerik');
 const duyuru=(s.ayar&&s.ayar.bilet&&s.ayar.bilet.mesaj1)||C.tv.duyuru||'';
 const ust='<div style="text-align:center">'
  +'<div style="font-size:4.5vmin;font-weight:bold">'+(tesisAd(s)?tesisAd(s)+' ':'')+E.baslik+'</div>'
  +'<div style="font-size:2.8vmin;font-weight:bold;margin:0.5vmin 0 1.5vmin;opacity:.85">'+new Date().toLocaleString('tr-TR',{day:'numeric',month:'long',year:'numeric',weekday:'long',hour:'2-digit',minute:'2-digit',second:'2-digit'})+'</div></div>'
  +'<div style="border:1px solid '+P.cizgi+';text-align:center;font-size:2.8vmin;font-weight:bold;color:'+P.duyuru+';padding:1.2vmin;background:'+P.satir+'">'+duyuru+'</div>';
 if(tema==6){
  const videoAd=(s.ayar&&s.ayar.ekran&&s.ayar.ekran.video)||'video.mp4';
  const videoSrc=videoAd.indexOf('http')==0?videoAd:'/videoDosya?ad='+encodeURIComponent(videoAd);
  const yon=localStorage.getItem('tvVideoYon')=='sol'?'sol':'sag';
  const yonBtn=document.getElementById('videoYonBtn');
  if(yonBtn)yonBtn.innerText='⇄ Video '+(yon=='sol'?'Sağa':'Sola');
  const sesBtn=document.getElementById('videoSesBtn');
  if(sesBtn)sesBtn.innerText=localStorage.getItem('tvVideoSes')=='1'?'🔊 Video Sesi Açık':'🔇 Video Sesi Kapalı';
  let kok=document.getElementById('tvVideoKok');
  if(kok&&kok.dataset.yon!=yon){kok.remove();kok=null;}
  if(!kok){
   ic.innerHTML='<div id="tvVideoKok" data-yon="'+yon+'" style="display:flex;flex-direction:'+(yon=='sol'?'row-reverse':'row')+';gap:1.2vmin;height:93vh;width:100%;box-sizing:border-box">'
    +'<div id="tvVideoListe" style="flex:1;min-width:0;overflow:hidden;box-sizing:border-box;display:flex;flex-direction:column"></div>'
    +'<div style="flex:1.55;min-width:0;position:relative;background:#000;border-radius:2vmin;overflow:hidden">'
    +'<video id="tvVideo" src="'+videoSrc+'" autoplay muted loop playsinline style="width:100%;height:100%;object-fit:cover;display:block"></video>'
    +'<div id="tvVideoCagri" style="display:none;position:absolute;top:0;left:0;right:0;bottom:0;background:rgba(15,23,42,0.94);flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:3vmin"></div>'
    +'</div></div>';kok=document.getElementById('tvVideoKok');}
  const vid=document.getElementById('tvVideo');
  if(vid&&vid.getAttribute('src')!=videoSrc)vid.setAttribute('src',videoSrc);
  if(vid){vid.muted=localStorage.getItem('tvVideoSes')!='1';vid.volume=1;}
  document.getElementById('tvVideoListe').innerHTML=
   '<div style="flex:none;font-size:3.4vmin;font-weight:bold;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+(tesisAd(s)?tesisAd(s):E.baslik)+'</div>'
   +'<div style="flex:none;text-align:center;font-size:2.3vmin;color:'+P.duyuru+';font-weight:bold;margin:0.5vmin 0 1.2vmin;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+duyuru+'</div>'
   +servisler.map(sv=>{const v=s.services[sv.id]||{};const molada=s.mola&&s.mola[sv.id];const uc=sonUc(s,sv);
    return '<div style="flex:1;min-height:0;background:'+P.satir+';border-left:1vmin solid '+P.baslik+';border-radius:1.2vmin;padding:1vmin 1.4vmin;margin-bottom:1vmin;width:100%;box-sizing:border-box;overflow:hidden;text-align:left;display:flex;flex-direction:column">'
     +'<div style="flex:none;display:flex;justify-content:space-between;align-items:baseline;gap:1vmin;width:100%;box-sizing:border-box">'
     +'<div style="font-size:3.2vmin;font-weight:bold;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+sv.ad+(molada?' ☕ MOLADA':'')+'</div>'
     +'<div style="font-size:2.6vmin;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:.9;text-align:right">'+(v.lastKisi||'')+'</div></div>'
     +'<div style="flex:1;min-height:0;display:flex;justify-content:space-around;align-items:center;width:100%;box-sizing:border-box">'
     +(uc.length?uc.map((x,i)=>'<div style="flex:1;text-align:center;font-size:'+(i==0?'8vmin':'5.5vmin')+';font-weight:bold;color:'+P.duyuru+';opacity:'+(i==0?'1':'0.6')+';white-space:nowrap;line-height:1">'+x.no+'</div>').join('')
       :'<div style="flex:1;text-align:center;font-size:8vmin;font-weight:bold;color:'+P.duyuru+';line-height:1">-</div>')
     +'</div></div>';}).join('');
  const cagri=document.getElementById('tvVideoCagri');
  if(benimCagri&&Date.now()-s.called.time<10000){
   if(vid&&!vid.paused)vid.pause();cagri.style.display='flex';
   cagri.innerHTML='<div style="background:'+P.baslik+';color:#fff;font-size:4.5vmin;font-weight:bold;padding:2vmin 4vmin;border-radius:1.5vmin">'+E.cagrilan+'</div>'
    +'<div style="font-size:8vmin;font-weight:bold;margin-top:4vmin">'+(s.called.kisi||s.called.no)+'</div>'
    +'<div style="font-size:4vmin;margin-top:2vmin">'+(s.called.kisi?s.called.no+' - ':'')+s.called.name+'</div>'
    +'<div style="font-size:4vmin;margin-top:3vmin">'+E.mesaj+'</div>';
  }else{cagri.style.display='none';if(vid&&vid.paused)vid.play().catch(()=>{});}
  return;}
 if(benimCagri&&Date.now()-s.called.time<10000){
  ic.innerHTML=ust
   +'<div style="background:'+P.baslik+';color:'+(tema==3?'#000':'#fff')+';font-size:6vmin;font-weight:bold;padding:2.5vmin;text-align:center;margin-top:1vmin">'+E.cagrilan+'</div>'
   +'<div style="text-align:center;padding-top:9vmin">'
   +'<div style="font-size:9vmin;font-weight:bold">'+(s.called.kisi||s.called.no)+'</div>'
   +'<div style="font-size:4.5vmin;margin-top:2vmin">'+(s.called.kisi?s.called.no+' - ':'')+s.called.name+'</div>'
   +'<div style="font-size:5vmin;margin-top:4vmin">'+E.mesaj+'</div></div>';
  return;}
 const bilgi=sv=>{const v=s.services[sv.id]||{};const uc=sonUc(s,sv);
  return {v:v,molada:s.mola&&s.mola[sv.id],hasta:v.lastKisi||v.last||'-',uc:uc,
   sira:uc.length?uc.map(x=>x.no).join(' / '):'-'};};
 if(tema==2){
  ic.innerHTML=ust+'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(38vmin,1fr));gap:2vmin;margin-top:2vmin">'
   +servisler.map(sv=>{const b=bilgi(sv);
    return '<div style="background:'+P.satir+';border:1px solid '+P.cizgi+';border-radius:2vmin;padding:2.5vmin;text-align:center;box-sizing:border-box;overflow:hidden">'
     +'<div style="font-size:3.4vmin;font-weight:bold">'+sv.ad+(b.molada?' ☕ MOLADA':'')+'</div>'
     +'<div style="font-size:5.5vmin;font-weight:bold;margin:1.5vmin 0;color:'+P.duyuru+'">'+b.hasta+'</div>'
     +'<div style="font-size:3vmin;opacity:.85">'+b.sira+'</div></div>';}).join('')+'</div>';
  return;}
 if(tema==4){
  ic.innerHTML=ust+'<div style="margin-top:2vmin;display:flex;flex-direction:column;gap:1.5vmin">'
   +servisler.map(sv=>{const b=bilgi(sv);
    const harf=sv.ad.trim().split(' ').map(x=>x[0]).slice(0,2).join('').toLocaleUpperCase('tr-TR');
    return '<div style="display:flex;align-items:center;gap:2.5vmin;background:'+P.satir+';border-left:1.2vmin solid '+P.baslik+';border-radius:1.5vmin;padding:1.8vmin 2.5vmin;box-sizing:border-box;overflow:hidden;text-align:left">'
     +'<div style="flex:none;width:9vmin;height:9vmin;border-radius:50%;background:'+P.baslik+';color:#fff;display:flex;align-items:center;justify-content:center;font-size:3.5vmin;font-weight:bold">'+harf+'</div>'
     +'<div style="flex:1;min-width:0"><div style="font-size:3.6vmin;font-weight:bold;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+sv.ad+(b.molada?' ☕ MOLADA':'')+'</div>'
     +'<div style="font-size:3.2vmin;opacity:.85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+b.hasta+'</div></div>'
     +'<div style="flex:none;text-align:right;line-height:1.15">'
     +(b.uc.length?b.uc.map((x,i)=>'<div style="font-size:'+(i==0?'5vmin':'3vmin')+';font-weight:bold;color:'+P.duyuru+';opacity:'+(i==0?'1':'0.65')+'">'+x.no+'</div>').join(''):'<div style="font-size:5vmin;font-weight:bold;color:'+P.duyuru+'">-</div>')
     +'</div></div>';}).join('')+'</div>';
  return;}
 if(tema==5){
  ic.innerHTML=ust+'<div style="display:flex;gap:1.5vmin;margin-top:2vmin;align-items:stretch">'
   +servisler.map(sv=>{const b=bilgi(sv);
    const bek=s.queue.filter(x=>x.queue==sv.id).sort((a,c)=>a.time-c.time).slice(0,6);
    return '<div style="flex:1;min-width:0;background:'+P.satir+';border:1px solid '+P.cizgi+';border-radius:1.5vmin;overflow:hidden;box-sizing:border-box">'
     +'<div style="background:'+P.baslik+';color:#fff;text-align:center;font-size:3.2vmin;font-weight:bold;padding:1.8vmin 1vmin">'+sv.ad+(b.molada?'<br>☕ MOLADA':'')+'</div>'
     +'<div style="text-align:center;padding:2vmin 1vmin;border-bottom:2px dashed '+P.cizgi+'">'
     +'<div style="font-size:2.4vmin;opacity:.75">'+E.cagrilan+'</div>'
     +'<div style="font-size:4.2vmin;font-weight:bold;color:'+P.duyuru+'">'+b.hasta+'</div>'
     +'<div style="font-size:2.8vmin">'+b.sira+'</div></div>'
     +'<div style="padding:1.5vmin;text-align:left">'
     +(bek.length?bek.map((x,i)=>'<div style="font-size:2.9vmin;padding:0.8vmin 0;opacity:'+(i==0?'1':'0.65')+'">'+(i+1)+'. '+(x.kisi||x.no)+'</div>').join('')
       :'<div style="font-size:2.9vmin;opacity:.6;text-align:center">Bekleyen yok</div>')
     +'</div></div>';}).join('')+'</div>';
  return;}
 const satir=servisler.map(sv=>{const b=bilgi(sv);
  return '<tr style="background:'+P.satir+'">'
   +'<td style="text-align:left;padding:1.8vmin;border:1px solid '+P.cizgi+';font-size:3.4vmin">'+sv.ad+(b.molada?' ☕ MOLADA':'')+'</td>'
   +'<td style="text-align:left;padding:1.8vmin;border:1px solid '+P.cizgi+';font-size:3.4vmin;font-weight:bold">'+b.hasta+'</td>'
   +'<td style="padding:1.8vmin;border:1px solid '+P.cizgi+';font-size:3.4vmin;font-weight:bold;text-align:center">'+b.sira+'</td></tr>';}).join('')
  ||'<tr><td colspan="3" style="padding:3vmin;text-align:center">Henüz servis yok</td></tr>';
 const tablo='<table style="width:100%;border-collapse:collapse;margin-top:1vmin">'
  +'<tr style="background:'+P.baslik+';color:'+(tema==3?'#000':'#fff')+'">'
  +'<th style="text-align:left;padding:1.8vmin;font-size:3.6vmin">'+E.hekim+'</th>'
  +'<th style="text-align:left;padding:1.8vmin;font-size:3.6vmin">'+E.son+'</th>'
  +'<th style="padding:1.8vmin;font-size:3.6vmin">'+E.bekleyen+'</th></tr>'+satir+'</table>';
 if(tema==3){
  ic.innerHTML=ust+'<div style="display:flex;gap:2vmin;margin-top:2vmin;align-items:stretch">'
   +'<div style="flex:1;background:'+P.satir+';border:2px solid '+P.baslik+';border-radius:2vmin;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:3vmin;text-align:center;box-sizing:border-box">'
   +'<div style="font-size:3.5vmin;font-weight:bold">'+E.cagrilan+'</div>'
   +'<div style="font-size:8vmin;font-weight:bold;margin:2vmin 0">'+(benimCagri?(s.called.kisi||s.called.no):'-')+'</div>'
   +'<div style="font-size:3.5vmin">'+(benimCagri?s.called.name:'')+'</div></div>'
   +'<div style="flex:1.6;min-width:0">'+tablo+'</div></div>';
  return;}
 ic.innerHTML=ust+tablo;}
function giseCiz(s){const ekran=document.getElementById('ekran');
 if(!giseYapildi){giseYapildi=true;ekran.innerHTML='<div style="text-align:right;padding:8px">'+CONFIG_DUGME+'</div><div id="giseIcerik"></div>';}
 const benim=s.called&&benimKanal(s.called);
 const yeni=benim&&sonGosterilen!=s.called.no+'-'+s.called.time;
 if(yeni){sonGosterilen=s.called.no+'-'+s.called.time;dingDong();anons(s.called);}
 const gecen=benim?Date.now()-s.called.time:99999;
 const acik=gecen<5000&&Math.floor(gecen/500)%2==0;
 const ad=(s.services[C.gise.kuyruk]||{}).name||('GİŞE '+C.gise.kuyruk);
 if(s.mola&&s.mola[C.gise.kuyruk]){
  document.getElementById('giseIcerik').innerHTML=
   '<div style="background:#7c3aed;color:#fff;font-size:40px;font-weight:bold;padding:16px;border-radius:12px">'+ad+'</div>'
   +'<div style="font-size:120px;padding:30px 0">☕</div>'
   +'<div style="font-size:72px;font-weight:bold;letter-spacing:4px">MOLADA</div>'
   +'<div style="font-size:24px;opacity:.7">Lütfen bekleyiniz</div>';return;}
 const son3=(s.history[C.gise.kuyruk]||[]).slice(0,3);
 let liste=son3.map((n,i)=>{const no=typeof n=='object'?n.no:n;const kisi=typeof n=='object'?n.kisi:'';
  return '<div style="font-size:'+(i==0?'110px':'54px')+';font-weight:bold;padding:8px;opacity:'+(i==0?'1':'0.55')+'">'+no
  +(kisi?'<div style="font-size:'+(i==0?'44px':'28px')+'">'+kisi+'</div>':'')+'</div>';}).join('');
 if(!liste)liste='<div style="font-size:54px;padding:20px">-</div>';
 document.getElementById('giseIcerik').innerHTML=
  '<div style="background:'+(acik?'#facc15':'#e11d48')+';color:'+(acik?'#000':'#fff')+';font-size:40px;font-weight:bold;padding:16px;border-radius:12px">'+ad+'</div>'
  +liste+'<div style="font-size:20px">'+(C.tv.duyuru||'')+'</div>';}
async function durum(){try{
  const sb=document.getElementById('sesBtn');
  if(sb)sb.innerText=localStorage.getItem('anons')=='0'?'🔇':'🔊';
  if(!cihazTur())return;idKutu();memurStil();
  const s=await (await _f('/state?t='+Date.now(),{cache:'no-store'})).json();
  if(cihazTur()=='kiosk'){kioskCiz(s);return;}
  kanalBul(s);
  if(cihazTur()=='tv'){tvCiz(s);return;}
  if(cihazTur()=='gise'){giseCiz(s);return;}
  if(cihazTur()=='memur'){memurCiz(s);return;}
 }catch(e){var d=document.getElementById('hataKutu');
  if(!d){d=document.createElement('div');d.id='hataKutu';
   d.style.cssText='position:fixed;top:0;left:0;right:0;background:#dc2626;color:#fff;font-size:24px;padding:20px;z-index:999999;text-align:left';
   document.body.appendChild(d);}
  d.innerText='HATA: '+e.message;}}
let teknikAdim=0,teknikZaman=0;
document.addEventListener('click',function(e){
 if(e.target.id=='idKutu')return;
 if(e.target.closest&&e.target.closest('button'))return;
 const sag=e.clientX>innerWidth-70&&e.clientY<70;
 const sol=e.clientX<70&&e.clientY<70;
 if(!sag&&!sol)return;e.preventDefault();e.stopPropagation();
 if(sag){teknikAdim=1;teknikZaman=Date.now();return;}
 if(sol&&teknikAdim==1&&Date.now()-teknikZaman<3000){teknikAdim=0;
  const sifre=prompt('Teknik servis şifresi:');if(sifre===null)return;
  if(sifre!=='9457'){alert('Şifre yanlış');return;}teknikAc();}},true);
let TEKNIK=null;
async function teknikAc(){let d=document.getElementById('teknikPanel');
 if(!d){d=document.createElement('div');d.id='teknikPanel';
  d.style.cssText='position:fixed;top:0;left:0;right:0;bottom:0;background:#111827;color:#fff;z-index:99999;padding:20px;box-sizing:border-box;font-family:sans-serif;overflow-y:auto;text-align:left';
  document.body.appendChild(d);}
 d.style.display='block';
 try{const a=await (await _f('/ayarVeri?t='+Date.now(),{cache:'no-store'})).json();TEKNIK=a.teknik||{};}catch(e){TEKNIK={};}
 TEKNIK.raporlama=TEKNIK.raporlama||0;TEKNIK.lisansBitis=TEKNIK.lisansBitis||0;
 TEKNIK.kurumTipi=TEKNIK.kurumTipi||'genel';
 ['mhrs','nufus','belediye'].forEach(function(t){TEKNIK[t]=TEKNIK[t]||{adres:'',port:'',kullanici:'',sifre:'',kurumKodu:''};});
 teknikCiz();}
function teknikCiz(){const d=document.getElementById('teknikPanel');
 const tipler=[['genel','GENEL'],['mhrs','HASTANE (MHRS)'],['nufus','NÜFUS'],['belediye','BELEDİYE']];
 let h='<div style="display:flex;justify-content:space-between;align-items:center">'
  +'<h2 style="margin:0">🔧 TEKNİK SERVİS</h2>'
  +'<button onclick="document.getElementById(&#39;teknikPanel&#39;).style.display=&#39;none&#39;" style="background:#dc2626;color:#fff;border:0;border-radius:10px;padding:14px 28px;font-size:18px;cursor:pointer">✕ KAPAT</button></div>'
  +'<p>Bu cihaz: <b>'+rol+'</b></p><h3>OPSİYONLAR</h3>'
  +'<div style="display:flex;align-items:center;gap:14px;margin:10px 0"><span style="width:200px;font-size:18px">Raporlama</span>'
  +'<button onclick="TEKNIK.raporlama=TEKNIK.raporlama?0:1;teknikCiz()" style="background:'+(TEKNIK.raporlama?'#059669':'#dc2626')+';color:#fff;border:0;border-radius:10px;padding:14px 28px;font-size:17px;cursor:pointer;min-width:130px">'+(TEKNIK.raporlama?'● AÇIK':'○ KAPALI')+'</button></div>'
  +'<h3>KURUM TİPİ</h3><div>'
  +tipler.map(function(t){return '<button onclick="TEKNIK.kurumTipi=&#39;'+t[0]+'&#39;;teknikCiz()" style="background:'+(TEKNIK.kurumTipi==t[0]?'#e11d48':'#334155')+';color:#fff;border:0;border-radius:10px;padding:16px 22px;font-size:17px;margin:4px;cursor:pointer">'+t[1]+'</button>';}).join('')+'</div>';
 if(TEKNIK.kurumTipi!='genel'){const tip=TEKNIK.kurumTipi,v=TEKNIK[tip];
  const alanlar=[['adres','Sunucu Adresi (IP / URL)'],['port','Port'],['kullanici','Kullanıcı Adı'],['sifre','Şifre'],['kurumKodu','Kurum / Tesis Kodu']];
  h+='<h3>BAĞLANTI BİLGİLERİ</h3>'+alanlar.map(function(x){
   return '<div style="display:flex;align-items:center;gap:14px;margin:10px 0"><label style="width:200px;font-size:17px">'+x[1]+'</label><input value="'+(v[x[0]]||'')+'" onchange="TEKNIK[&#39;'+tip+'&#39;][&#39;'+x[0]+'&#39;]=this.value" style="flex:1;max-width:520px;padding:14px;border-radius:8px;border:1px solid #475569;background:#1e293b;color:#fff;font-size:17px;box-sizing:border-box"></div>';}).join('');}
 h+='<h3>LİSANS</h3>'
  +'<p style="font-size:18px">'+(TEKNIK.lisansBitis?('Bitiş: <b>'+new Date(TEKNIK.lisansBitis).toLocaleDateString('tr-TR')+'</b> ('+Math.max(0,Math.ceil((TEKNIK.lisansBitis-Date.now())/86400000))+' gün kaldı)'):'Süresiz (lisans yok)')+'</p>'
  +'<div style="display:flex;align-items:center;gap:14px;margin:10px 0;flex-wrap:wrap">'
  +'<input id="lisansGun" type="number" value="90" style="width:120px;padding:14px;border-radius:8px;border:1px solid #475569;background:#1e293b;color:#fff;font-size:18px;box-sizing:border-box"><span style="font-size:17px">gün</span>'
  +'<button onclick="lisansUzat()" style="background:#2563eb;color:#fff;border:0;border-radius:10px;padding:14px 28px;font-size:17px;cursor:pointer">UZAT</button>'
  +'<button onclick="TEKNIK.lisansBitis=0;teknikCiz()" style="background:#334155;color:#fff;border:0;border-radius:10px;padding:14px 28px;font-size:17px;cursor:pointer">SÜRESİZ YAP</button></div>';
 h+='<button onclick="teknikKaydet()" style="background:#059669;color:#fff;border:0;border-radius:12px;padding:18px 40px;font-size:19px;margin-top:24px;cursor:pointer">💾 KAYDET</button><span id="teknikDurum" style="margin-left:16px;font-size:17px"></span>';
 d.innerHTML=h;}
function lisansUzat(){const gun=Number(document.getElementById('lisansGun').value)||0;
 if(gun<=0){alert('Gün sayısı gir');return;}
 TEKNIK.lisansBitis=Math.max(Date.now(),TEKNIK.lisansBitis||0)+gun*86400000;teknikCiz();}
async function teknikKaydet(){
 try{const a=await (await _f('/ayarVeri?t='+Date.now(),{cache:'no-store'})).json();a.teknik=TEKNIK;
  await _f('/ayarKaydet',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(a)});
  document.getElementById('teknikDurum').innerText='Kaydedildi ✓';
 }catch(e){document.getElementById('teknikDurum').innerText='Hata: '+e.message;}}
durum();setInterval(durum,500);setInterval(async function(){try{if(typeof cihazTur!=='function'||cihazTur()!=='kiosk')return;var s=await (await fetch('/state?t='+Date.now(),{cache:'no-store'})).json();if(!s.queue||!s.queue.length)return;var servisler=(s.ayar&&s.ayar.servisler)||[];var geri=false;s.queue.forEach(function(x){var sv=servisler.find(function(y){return y.id==x.queue;});var bas=sv?Number(sv.baslangic)||0:0;var yerel=Number(localStorage.getItem('sayac_'+x.queue)||0);var sonraki=yerel<bas?bas:yerel;if(Number(x.no)>=sonraki)geri=true;});if(geri)await fetch('/reset');}catch(e){}},500);
</script>`;
http.createServer((req,res)=>{
 if(req.method==='OPTIONS'){send(res,{});return;}
 let b='';req.on('data',c=>b+=c);req.on('end',()=>{
  let j={};try{j=JSON.parse(b||'{}');}catch(e){}
  if(!S.cagrilar)S.cagrilar={};if(!S.molaTerminal)S.molaTerminal={};if(!S.mola)S.mola={};
  if(['/','/k8.html','/kiosk','/memur','/tv','/gise'].includes(req.url)){
   const rol=(req.url.slice(1)||'kiosk').replace('k8.html','kiosk');
   res.writeHead(200,{'Content-Type':'text/html','Cache-Control':'no-store'});
   res.end(SAYFA.replace('__ROL__',rol)+INJ);return;}
  if(req.url.startsWith('/videoDosya')){
   const ad=decodeURIComponent(req.url.split('ad=')[1]||'video.mp4').replace(/[^a-zA-Z0-9._-]/g,'');
   try{const veri=fs.readFileSync(ad);
    res.writeHead(200,{'Content-Type':ad.endsWith('.webm')?'video/webm':'video/mp4','Content-Length':veri.length});
    res.end(veri);}catch(e){res.writeHead(404);res.end('video yok');}return;}
  if(req.url==='/ayar'){res.writeHead(200,{'Content-Type':'text/html','Cache-Control':'no-store'});res.end(AYAR_SAYFA);return;}
  if(req.url.startsWith('/ayarVeri')){send(res,AYAR);return;}
  if(req.url==='/ayarKaydet'){AYAR=Object.assign(AYAR,j);ayarKaydet();send(res,{ok:true});return;}
  if(req.url.startsWith('/state')){send(res,Object.assign({},S,{ayar:AYAR,kapaliGenel:kapaliMi(null)}));return;}
  if(req.url==='/ticket'){const kapali=kapaliMi(j.queue);
   if(kapali){send(res,{ok:false,kapali});return;}
 if(j.no!='TEST'){if(S.queue.some(x=>x.queue==j.queue&&Number(x.no)>=Number(j.no))||(S.called&&S.called.queue==j.queue&&Number(S.called.no)>=Number(j.no))){S.queue=S.queue.filter(x=>x.queue!=j.queue);if(S.called&&S.called.queue==j.queue)S.called=null;Object.keys(S.cagrilar||{}).forEach(k=>{if(S.cagrilar[k]&&S.cagrilar[k].queue==j.queue)delete S.cagrilar[k];});if(S.services[j.queue])S.services[j.queue].last=null;if(S.history)S.history[j.queue]=[];}S.sayac[j.queue]=(S.sayac[j.queue]||0)+1;  
    S.queue.push({no:j.no,name:j.name,queue:j.queue,time:Date.now(),hazir:0});
    raporYaz('Bilet Alındı',{no:j.no,name:j.name,queue:j.queue});
    if(!S.services[j.queue])S.services[j.queue]={name:j.name,last:null};
    S.services[j.queue].name=j.name;}
   send(res,{ok:true,no:j.no});return;}
  if(req.url==='/call'){
   const hazir=x=>(!x.hazir||x.hazir<=Date.now())&&!grupKilitli(x);
   const satir=AYAR.eslesme.find(x=>x.terminal==j.terminal);
   const kanallar=satir?[satir.kanal,satir.kanal2].filter(x=>x>0):(j.kanallar||[]);
   for(const k of kanallar){const adimlar=senaryoAdimlari(k);
    if(adimlar){const anahtar=j.terminal+'-'+k;let bas=S.senaryoSira[anahtar]||0;
     for(let d=0;d<adimlar.length;d++){const idx=(bas+d)%adimlar.length,kanal=adimlar[idx];
      const adaylar=S.queue.map((x,ii)=>({x,ii})).filter(o=>o.x.queue==kanal&&hazir(o.x)).sort((a,b)=>a.x.time-b.x.time);
      if(adaylar.length){S.senaryoSira[anahtar]=(idx+1)%adimlar.length;
       cagrildi(S.queue.splice(adaylar[0].ii,1)[0],j.terminal);send(res,{ok:true,called:S.called});return;}}
    }else{const adaylar=S.queue.map((x,ii)=>({x,ii})).filter(o=>o.x.queue==k&&hazir(o.x)).sort((a,b)=>a.x.time-b.x.time);
     if(adaylar.length){cagrildi(S.queue.splice(adaylar[0].ii,1)[0],j.terminal);send(res,{ok:true,called:S.called});return;}}}
   send(res,{ok:false,called:kendiCagri(j.terminal)});return;}
  if(req.url==='/callSpecific'){
   let i=S.queue.findIndex(x=>x.no==j.no&&x.time==j.time);
   if(i>=0&&grupKilitli(S.queue[i]))i=-1;
   if(i>=0)cagrildi(S.queue.splice(i,1)[0],j.terminal);
   send(res,{ok:i>=0,called:kendiCagri(j.terminal)});return;}
  if(req.url==='/tekrar'){const kendi=kendiCagri(j.terminal);
   if(kendi){kendi.time=Date.now();S.called=kendi;}
   send(res,{ok:!!kendi,called:kendi});return;}
  if(req.url==='/transfer'){const kendi=kendiCagri(j.terminal);
   if(!kendi){send(res,{ok:false});return;}
   const hedefler=(j.hedefler&&j.hedefler.length?j.hedefler:[j.hedef]).map(Number);
   const grup=kendi.no+'-'+Date.now();let giden=0;
   hedefler.forEach(h=>{const sv=AYAR.servisler.find(x=>x.id==h);if(!sv)return;
    const x={no:kendi.no,name:sv.ad,kisi:String(j.ad||'').trim(),queue:sv.id,time:Date.now(),grup:grup,hazir:Date.now()+(Number(AYAR.parametre.transferSure)||0)*1000};
    S.queue.push(x);
    if(!S.services[sv.id])S.services[sv.id]={name:sv.ad,last:null};
    S.services[sv.id].name=sv.ad;raporYaz('Transfer',x,j.terminal);giden++;});
   if(!giden){send(res,{ok:false});return;}
   if(j.terminal)delete S.cagrilar[j.terminal];
   if(S.called==kendi)S.called=null;
   send(res,{ok:true,giden:giden});return;}
  if(req.url==='/mola'){
   if(j.terminal)S.molaTerminal[j.terminal]=j.acik?1:0;
   (j.kanallar||[]).forEach(k=>{const bakanlar=kanalaBakanlar(k);
    if(bakanlar.length)S.mola[k]=bakanlar.every(t=>S.molaTerminal[t])?1:0;
    else S.mola[k]=j.acik?1:0;});
   send(res,{ok:true,mola:S.mola,molaTerminal:S.molaTerminal});return;}
  if(req.url==='/ertele'){const kendi=kendiCagri(j.terminal);
   const kanallar=j.kanallar||[j.kuyruk];
   if(kendi&&kanallar.includes(kendi.queue)){
    S.queue.push(Object.assign({},kendi,{hazir:Date.now()+(AYAR.parametre.erteleme||240)*1000,time:Date.now()}));
    if(j.terminal)delete S.cagrilar[j.terminal];
    if(S.called==kendi)S.called=null;
    send(res,{ok:true});return;}
   send(res,{ok:false});return;}
  if(req.url==='/reset'){S={queue:[],called:null,cagrilar:{},services:{},history:{},sayac:{},senaryoSira:{},mola:{},molaTerminal:{},terminalSayac:{},gecmis:[],sonCagri:{},gecikme:{},erteleme:{},sonIslem:{},sifirEpoch:Date.now(),sonSifirlama:new Date().toDateString()};send(res,{ok:true});return;}
  if(req.url.startsWith('/rapor')){
   if(!AYAR.teknik||AYAR.teknik.raporlama!=1){
    if(req.url.startsWith('/raporOzet')){send(res,{ok:false});return;}
    res.writeHead(403,{'Content-Type':'text/html; charset=utf-8'});res.end('<h2>Raporlama kapalı. Teknik servisten açılması gerekir.</h2>');return;}
   const sure=s=>{if(s==null||isNaN(s))return '-';s=Math.round(s);return Math.floor(s/60)+' dk '+(s%60)+' sn';};
   const servisler={},memurlar={};
   RAPOR.forEach(r=>{const anahtar=r.kanal+'|'+r.servis;
    if(!servisler[anahtar])servisler[anahtar]={ad:r.servis,kanal:r.kanal,alinan:0,cagrilan:0,beklemeToplam:0,beklemeSayi:0};
    const sv=servisler[anahtar];
    if(r.olay=='Bilet Alındı')sv.alinan++;
    if(r.olay=='Çağrıldı'){sv.cagrilan++;
     if(r.beklemeSn!==''&&r.beklemeSn!=null){sv.beklemeToplam+=Number(r.beklemeSn);sv.beklemeSayi++;}}
    if(r.olay=='Çağrıldı'&&r.terminal){
     if(!memurlar[r.terminal])memurlar[r.terminal]={terminal:r.terminal,cagri:0,zamanlar:[]};
     memurlar[r.terminal].cagri++;memurlar[r.terminal].zamanlar.push(new Date(r.zaman).getTime());}});
   Object.values(memurlar).forEach(m=>{m.zamanlar.sort((a,b)=>a-b);let toplam=0,sayi=0;
    for(let i=1;i<m.zamanlar.length;i++){const fark=(m.zamanlar[i]-m.zamanlar[i-1])/1000;
     if(fark<3600){toplam+=fark;sayi++;}}
    m.ortIslem=sayi?toplam/sayi:null;});
   if(req.url.startsWith('/raporOzet')){
    send(res,{ok:true,servisler:Object.values(servisler),memurlar:Object.values(memurlar)});return;}
   if(req.url.startsWith('/raporExcel')){
    let csv='\ufeffSERVIS OZETI\r\nKanal;Servis;Alinan Sira;Cagrilan;Ortalama Bekleme\r\n';
    Object.values(servisler).forEach(sv=>{csv+=sv.kanal+';'+sv.ad+';'+sv.alinan+';'+sv.cagrilan+';'+(sv.beklemeSayi?sure(sv.beklemeToplam/sv.beklemeSayi):'-')+'\r\n';});
    csv+='\r\nMEMUR OZETI\r\nTerminal;Cagrilan Kisi;Ortalama Islem Suresi\r\n';
    Object.values(memurlar).forEach(m=>{csv+=m.terminal+';'+m.cagri+';'+sure(m.ortIslem)+'\r\n';});
    csv+='\r\nDETAY\r\nTarih;Saat;Olay;Sira No;Servis;Kanal;Terminal;Bekleme\r\n';
    RAPOR.forEach(r=>{const d=new Date(r.zaman);
     csv+=d.toLocaleDateString('tr-TR')+';'+d.toLocaleTimeString('tr-TR')+';'+r.olay+';'+r.no+';'+r.servis+';'+r.kanal+';'+r.terminal+';'+(r.beklemeSn===''?'':sure(r.beklemeSn))+'\r\n';});
    res.writeHead(200,{'Content-Type':'text/csv; charset=utf-8','Content-Disposition':'attachment; filename=rapor.csv'});
    res.end(csv);return;}
   const servisSatir=Object.values(servisler).map(sv=>'<tr><td>'+sv.kanal+'</td><td>'+sv.ad+'</td><td>'+sv.alinan+'</td><td>'+sv.cagrilan+'</td><td>'+(sv.beklemeSayi?sure(sv.beklemeToplam/sv.beklemeSayi):'-')+'</td></tr>').join('');
   const memurSatir=Object.values(memurlar).map(m=>'<tr><td>'+m.terminal+'</td><td>'+m.cagri+'</td><td>'+sure(m.ortIslem)+'</td></tr>').join('');
   const satir=RAPOR.slice(-500).reverse().map(r=>{const d=new Date(r.zaman);
    return '<tr><td>'+d.toLocaleString('tr-TR')+'</td><td>'+r.olay+'</td><td>'+r.no+'</td><td>'+r.servis+'</td><td>'+r.kanal+'</td><td>'+r.terminal+'</td><td>'+(r.beklemeSn===''?'':sure(r.beklemeSn))+'</td></tr>';}).join('');
   res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});
   res.end('<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><title>Rapor</title><style>body{font-family:sans-serif;background:#0f172a;color:#fff;padding:20px}table{border-collapse:collapse;width:100%;margin-bottom:30px}th{background:#e11d48;padding:10px;text-align:left}td{padding:8px;border-bottom:1px solid #334155}a{display:inline-block;background:#059669;color:#fff;padding:16px 32px;border-radius:10px;text-decoration:none;font-size:18px;margin:10px 0}</style></head><body>'
    +'<h2>📊 RAPOR</h2><a href="/raporExcel">⬇ Excel İndir</a>'
    +'<h3>SERVİS ÖZETİ</h3><table><tr><th>Kanal</th><th>Servis</th><th>Alınan Sıra</th><th>Çağrılan</th><th>Ortalama Bekleme</th></tr>'+(servisSatir||'<tr><td colspan="5">Henüz kayıt yok</td></tr>')+'</table>'
    +'<h3>MEMUR ÖZETİ</h3><table><tr><th>Terminal</th><th>Çağrılan Kişi</th><th>Ortalama İşlem Süresi</th></tr>'+(memurSatir||'<tr><td colspan="3">Henüz çağrı yok</td></tr>')+'</table>'
    +'<h3>DETAY</h3><table><tr><th>Zaman</th><th>Olay</th><th>Sıra No</th><th>Servis</th><th>Kanal</th><th>Terminal</th><th>Bekleme</th></tr>'+(satir||'<tr><td colspan="7">Henüz kayıt yok</td></tr>')+'</table>'
    +'</body></html>');return;}
  res.writeHead(404);res.end('yok');
 });
}).listen(3000,()=>console.log('Sunucu calisiyor: 3000'));
