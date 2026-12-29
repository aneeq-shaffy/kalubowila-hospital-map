// Source: signboards photographed at the hospital, 29 Dec 2026 (site map, zone lists, A&E/OPD floor list).
// Ward specialties: csth.health.gov.lk and medical.sjp.ac.lk. The boards give a colour zone for most
// places, but an exact building and floor only for the A&E and OPD tower.
{
// Buildings matched by overlaying the board's site map on the OpenStreetMap shapes. likely = matched by position only.
window.ZONES={
 yellow:{c:'#e0a800',ink:'#10272c',n:['Yellow zone','කහ කලාපය','மஞ்சள் பகுதி'],b:['B44','B49','B43'],likely:['B43','B49']},
 pink:{c:'#b8488a',ink:'#fff',n:['Pink zone','රෝස කලාපය','இளஞ்சிவப்பு பகுதி'],b:['B34','B35','B36','B37','B40','B45','B50','B54','B55'],likely:['B35','B40','B50','B54','B55']},
 blue:{c:'#1c4b9c',ink:'#fff',n:['Blue zone','නිල් කලාපය','நீலப் பகுதி'],b:['B26','B27','B29','B31','B38','B39','B41','B46','B47','B51','B53'],likely:['B47']},
 green:{c:'#2b9348',ink:'#fff',n:['Green zone','කොළ කලාපය','பச்சைப் பகுதி'],b:['B32','B33','B28','B23'],likely:['B23']}};
const T=window.WARD_TYPES={
 surg:['Surgical','ශල්‍ය','அறுவை சிகிச்சை'],med:['Medical','කායික රෝග','பொது மருத்துவம்'],
 gyn:['Gynaecology','නාරිවේද','பெண்ணோயியல்'],paed:['Children','ළමා රෝග','குழந்தை மருத்துவம்'],
 obs:['Maternity','ප්‍රසව','மகப்பேறு'],card:['Heart','හෘද රෝග','இதய நோய்'],
 eye:['Eye and ENT','අක්ෂි, කන් නාසය උගුර','கண், காது மூக்கு தொண்டை'],psy:['Mental health','මානසික රෝග','மனநலம்'],oth:['Other wards','වෙනත් වාට්ටු','மற்ற வார்டுகள்']};
const S={f:['female','කාන්තා','பெண்கள்'],m:['male','පිරිමි','ஆண்கள்'],x:['male and female','පිරිමි සහ කාන්තා','ஆண்கள், பெண்கள்']};
const NZ='The hospital board lists this ward but does not show its colour zone.';
const W=[['1','med','m'],['2','surg','f'],['3','med','m'],['4','med','f'],['5','med',''],['6','oth'],['7','med','f'],['8','oth','','','skin nerve joints'],['9','med','f'],['10','gyn'],['11','surg','f'],['12','gyn'],['14','oth','','The 2018 clinic list links wards 14 and 16 with newborn care.','newborn baby'],['15A','paed'],['15B','paed'],['16','oth','','The 2018 clinic list links wards 14 and 16 with newborn care.','newborn baby'],['17','obs'],['18','obs'],['19','surg','','Orthopaedic (bones), from the 2018 clinic list.','orthopaedic bone fracture'],['20','surg','','Orthopaedic (bones), from the 2018 clinic list.','orthopaedic bone fracture'],['21','obs'],['22','obs'],['23','gyn'],
['24','surg','f','Hospital website says female, university says male. Check on site.'],['25','surg','m','Hospital website says male, university says female. Check on site.'],['26','surg','m'],['27','surg','m'],['28','eye','f'],['29','eye','m'],['30','card','x',NZ],['31','oth','','Used by the stomach and bowel team in the 2018 clinic list.','gastroenterology stomach'],['32','surg','','Kidney and urinary surgery, from the 2018 clinic list.','urology genitourinary'],['33','psy','x'],['34','oth','',NZ],['35','oth','',NZ],['36','oth','',NZ],['37','oth'],['38','oth'],['39','card'],['40','card'],['41','paed']];
const zone=n=>{const k=parseInt(n);return k<=18?'blue':k<=27||[31,32,33].includes(k)?'green':k==28||k==29?'pink':k>=37?'yellow':undefined};
const K={obs:'pregnant pregnancy delivery birth labour baby',paed:'child kids baby paediatric pediatric',card:'cardiology cardiac',psy:'psychiatry psychiatric manasuwa piyasa',eye:'ear nose throat',gyn:'gynecology women',surg:'surgery operation',med:'medicine'};
const L=['Ward ','වාට්ටුව ','வார்டு '];
const wards=W.map(([n,t,s,note,key])=>({id:'w'+n,cat:'ward',no:n,type:t,z:zone(n),key:(K[t]||'')+' '+(key||''),note:note||'',names:[0,1,2].map(i=>L[i]+n),subs:[0,1,2].map(i=>t=='oth'?'':T[t][i]+(s?', '+S[s][i]:''))}));
// id, zone, English, Sinhala, Tamil, extra search words, note
const V=[
['etu','yellow','Accident and Emergency (A&E)','හදිසි අනතුරු සහ ප්‍රතිකාර ඒකකය','விபத்து மற்றும் அவசர சிகிச்சைப்பிரிவு','etu casualty urgent emergency accident'],
['opd','yellow','Out Patient Department (OPD)','බාහිර රෝගී අංශය','வெளி நோயாளர் பிரிவு','outpatient doctor'],
['opdlab','yellow','OPD laboratory','බාහිර රෝගී රසායනාගාරය','வெளி நோயாளர் பிரிவு ஆய்வு கூடம்','blood test'],
['m12','yellow','Bleeding room (M-12)','රුධිරය ලබාගන්නා කාමරය (M-12)','இரத்தம் பெற்றுக்கொள்ளும் அறை (M-12)','blood test sample'],
['m7','yellow','Test reports (M-7)','පරීක්ෂණ වාර්තා ලබාදීමේ කාමරය (M-7)','பரிசோதனை முடிவுகளை வழங்கும் அறை (M-7)','investigation report results collect'],
['vp','yellow','VP OPD clinic','කායික රෝග විශේෂඥ සායනය, බාහිර රෝගී අංශය','பொது மருத்துவ விசேட மருத்துவரின் கிளினிக்','physician medical'],
['opdp','yellow','OPD children\'s clinic','ළමා රෝග විශේෂඥ සායනය, බාහිර රෝගී අංශය','குழந்தைகளுக்கான விசேட மருத்துவரின் சிகிச்சைப் பிரிவு','paediatric child kids baby'],
['opde','yellow','OPD eye clinic','අක්ෂි සායනය, බාහිර රෝගී අංශය','வெளி நோயாளர்களுக்கான கண் சிகிச்சைப் பிரிவு','vision'],
['cath','yellow','Cath lab (heart)','හෘද කැතීටකරණ ඒකකය','இருதய மெய்ப் பரிசோதனை ஆய்வுகூடம்','cardiac catheterization'],
['otd','yellow','Operation theatre D','ශල්‍යාගාරය - D','சத்திர சிகிச்சைக் கூடம் - D','surgery'],
['lab','yellow','Main laboratory','ප්‍රධාන රසායනාගාරය','பிரதான ஆய்வுகூடம்','blood test'],
['ssu','yellow','Short stay unit','කෙටි නවාතැන් ඒකකය','குறுகிய நேர தங்கல் பிரிவு',''],
['mpn','yellow','Medical, children\'s and kidney clinic','කායික/ළමා/වකුගඩු රෝග සායනය','பெரியவர்கள்/குழந்தைகள் சிறுநீரகவியல் சிகிச்சைப்பிரிவு','paediatric nephrology child'],
['jmo','yellow','JMO office','අධිකරණ වෛද්‍ය නිලධාරී කාර්යාලය','சட்ட மருத்துவர் அலுவலகம்','judicial medical officer police'],
['mort','yellow','Mortuary','මෘත ශරීරාගාරය','பிரேத அறை','death'],
['priest','pink','Priest ward','භික්ෂු වාට්ටුව','மதகுருமார் வாட்டு','clergy monk'],
['ecg','pink','ECG','විද්‍යුත් කන්තුක රේඛන අංශය','இதய மின் துடிப்புப்பதிவு','electrocardiography heart'],
['canteen','pink','Canteen','ආපන ශාලාව','உணவகம்','food eat'],
['gen','pink','General clinic','පොදු සායනය','பொது மருத்துவ சிகிச்சைப்பிரிவு',''],
['ent','pink','Eye, ENT and skin clinic','අක්ෂි/උගුර කන නාසය/චර්ම රෝග සායනය','கண், காது, மூக்கு, தொண்டை மற்றும் தோல் சிகிச்சைப்பிரிவு','ear nose throat dermatology'],
['endo','pink','Endoscopy unit','එන්ඩස්කොපි ඒකකය','என்டோஸ்கொபி பிரிவு','stomach camera'],
['mot','pink','Main operation theatre','ප්‍රධාන ශල්‍යාගාරය','பிரதான சத்திர சிகிச்சைக் கூடம்','surgery mot'],
['icu','pink','Medical intensive care (MICU)','වෛද්‍ය දැඩි සත්කාර ඒකකය','மருத்துவ தீவிர சிகிச்சைப்பிரிவு','icu'],
['xray','pink','X-ray and scans','විකිරණ අංශය (එක්ස්-රේ/ස්කෑන්)','கதிரியல் பிரிவு (எக்ஸ்ரே/ஸ்கேன்)','radiology ct mri ultrasound'],
['dental','pink','Dental unit','දන්ත ඒකකය','பல் மருத்துவப்பிரிவு','teeth tooth dentist','The signboard says pink zone. The older 2018 list says Block 01, so it has probably moved. Follow the signboard.'],
['cardc','pink','Heart clinic','හෘද රෝග සායනය','இதய நோய் சிகிச்சைப்பிரிவு','cardiology'],
['diab','pink','Diabetic clinic','දියවැඩියා සායනය','நீரிழிவு சிகிச்சைப்பிரிவு','sugar diabetes'],
['sport','pink','Sports medicine unit','ක්‍රීඩා වෛද්‍ය ඒකකය','விளையாட்டு மருத்துவப்பிரிவு','','The hospital board lists this in both the pink and the blue zone. Ask before you walk there.'],
['sput','pink','Sputum laboratory','සෙම පටල පරීක්ෂණ රසායනාගාරය','சளிப்பரிசோதனை ஆய்வு கூடம்','tb phlegm'],
['cssd1','pink','Sterile supply 1 (CSSD)','මධ්‍යම වන්ධ්‍යකෘත සැපයුම් ඒකකය - 1','தொற்று நீக்கி வழங்கும் பிரிவு - 1',''],
['admin','blue','Administration offices','පරිපාලන ගොඩනැගිල්ල','நிர்வாகப் பிரிவுக் கட்டிடம்','office'],
['dir','blue','Director\'s office','අධ්‍යක්ෂක කාර්යාලය','பணிப்பாளர் அலுவலகம்',''],
['shroff','blue','Shroff (payments)','සරප් අංශය','காசாளர் அலுவலகம்','cashier pay money'],
['qmu','blue','Quality management unit','තත්ත්ව කළමණාකරණ ඒකකය','தர முகாமைத்துவப் பிரிவு',''],
['gicu','blue','General intensive care (GICU)','පොදු දැඩි සත්කාර ඒකකය','பொது தீவிர சிகிச்சைப்பிரிவு','icu'],
['dial','blue','Dialysis unit','රක්ත කාන්දුපෙරණ ඒකකය','இரத்த சுத்திகரிப்புப் பிரிவு','haemodialysis kidney'],
['deng','blue','Dengue unit','ඩෙංගු අධි සත්කාර ඒකකය','டெங்கு உயர்சார்புக்கவனிப்புப் பிரிவு','high dependency hdu'],
['lact','blue','Breastfeeding centre','මව්කිරි කළමණාකරණ මධ්‍යස්ථානය','தாய்ப்பாலூட்டல் கவனிப்புப் பிரிவு','lactation mother baby'],
['fam','blue','Family planning unit','පවුල් සැලසුම් ඒකකය','குடும்பத்திட்டமிடல் பிரிவு',''],
['scbu','blue','Special care baby unit (SCBU)','විශේෂ ළදරු සත්කාර ඒකකය','குழந்தைகள் விசேட கவனிப்புப்பிரிவு','newborn premature'],
['physio','blue','Physiotherapy unit','භෞතචිකිත්සක ඒකකය','இயன் மருத்துவப்பிரிவு','exercise'],
['rheum','blue','Rheumatology clinic','රක්තවාතවේද සායනය','வாத நோய்கள் சிகிச்சைப்பிரிவு','joints arthritis'],
['arv','blue','Rabies vaccination (ARV)','ජලභීතිකා මර්ධන ඒකකය','விலங்கு விசர் நோய்த் தடுப்புப் பிரிவு','dog bite cat injection'],
['dress','blue','Dressing and stitch removal','සැරහුම් හා මැහුම් ඉවත් කිරීමේ කාමරය','மருந்து கட்டும்/தையல் அகற்றும் அறை','suture wound bandage'],
['occ','blue','Occupational therapy unit','වෘත්තීය චිකිත්සක ඒකකය','தொழில் சார் சிகிச்சைப்பிரிவு',''],
['phu','blue','Public health unit','මහජන සෞඛ්‍ය ඒකකය','பொது சுகாதாரப்பிரிவு',''],
['mith','blue','Mithuru Piyasa / Yowun Piyasa','මිතුරු පියස / යොවුන් පියස','மிதுரு பியஸ / யொவுன் பியஸ','youth women support'],
['pain','blue','Pain management unit','වේදනා කළමණාකරණ ඒකකය','வலி மேலாண்மைப் பிரிவு',''],
['plas','blue','Plastic surgery and microbiology clinic','ප්ලාස්ටික් ශල්‍යවෛද්‍ය සායනය, ක්ෂුද්‍රජීව විද්‍යා සායනය','பிளாஸ்திக் சத்திர சிகிச்சை, நுண்ணுயிரியல் பிரிவு','burns'],
['haem','blue','Haematology clinic','රක්තවේද සායනය','இரத்தவியல் சிகிச்சைப்பிரிவு','blood'],
['chit','blue','Chiththa Suwa Arana (Room 25)','චිත්ත සුව අරණ (25 කාමරය)','சித்த சுவ அறண (25 அறை)','mental'],
['geri','blue','Clinic for older people','වැඩිහිටි සායනය','முதியோர் சிகிச்சைப்பிரிவு','geriatric elderly'],
['b11','blue','Bleeding room (11-B)','රුධිරය ලබාගන්නා කාමරය (11-B)','இரத்தம் பெற்றுக்கொள்ளும் அறை (11-B)','blood test sample'],
['neuro','blue','Neurology, GE, GI and GU clinic','ස්නායු/ආමාශ ආන්ත්‍රික/මෞත්‍ර ලිංගික සායනය','நரம்பியல்/இரைப்பைக் குடலியல்/சிறுநீரகம் சிகிச்சைப்பிரிவு','brain nerve stomach urology'],
['ota','green','Operation theatres A, B, C','ශල්‍යාගාර - A/B/C','சத்திர சிகிச்சைக்கூடம் - A/B/C','surgery'],
['sicu','green','Surgical intensive care (SICU)','ශල්‍ය දැඩි සත්කාර ඒකකය','சத்திரசிகிச்சைக்கான அதிதீவிர கவனிப்புப் பிரிவு','icu'],
['nbu','green','Neonatal baby care unit (NBU)','නොමේරු ළදරු ඒකකය','சிசுக்கள் சிகிச்சைப்பிரிவு','newborn premature'],
['cssd2','green','Sterile supply 2 (CSSD)','මධ්‍යම වන්ධ්‍යකෘත සැපයුම් ඒකකය - 2','தொற்று நீக்கி வழங்கும் பிரிவு - 2',''],
['aud','green','Main auditorium','ප්‍රධාන ශ්‍රවණාගාරය','பிரதான கேட்போர் கூடம்','hall'],
['eeg','green','EEG / EMG unit','EEG/EMG ඒකකය','EEG/EMG பிரிவு','brain nerve'],
['libr','green','Library','පුස්තකාලය','நூலகம்','books'],
['blood','green','Blood bank','ලේ බැංකුව','இரத்த வங்கி','donate donor'],
['chest','green','Chest clinic','ළය රෝග සායනය','நுரையீரல் நோய் சிகிச்சைப்பிரிவு','lungs breathing asthma tb'],
// Extra clinics from the hospital website's clinic lists (2018). Zone is our match: Block 04 = pink, Block 01 = blue.
['csurg','pink','Surgical clinic','ශල්‍ය සායනය','அறுவை சிகிச்சை கிளினிக்','surgery follow up'],
['cmed','pink','Medical clinic','කායික රෝග සායනය','பொது மருத்துவ கிளினிக்','physician pressure follow up'],
['cpaed','pink','Children\'s clinic','ළමා රෝග සායනය','குழந்தைகள் கிளினிக்','paediatric pediatric child kids'],
['cbaby','pink','Well baby clinic','ළදරු සායනය','குழந்தை நல கிளினிக்','newborn vaccine'],
['cante','pink','Pregnancy (antenatal) clinic','ගර්භණී සායනය','கர்ப்பிணி கிளினிக்','antenatal maternity pregnant high risk'],
['cgyn','pink','Gynaecology clinic','නාරිවේද සායනය','பெண்ணோயியல் கிளினிக்','women colposcopy fertility subfertility'],
['cort','pink','Orthopaedic clinic','විකලාංග සායනය','எலும்பு முறிவு கிளினிக்','bone fracture joint'],
['canes','pink','Pre-anaesthesia clinic','නිර්වින්දන සායනය','மயக்க மருந்து கிளினிக்','before surgery operation'],
['conc','blue','Cancer clinic','පිළිකා සායනය','புற்றுநோய் கிளினிக்','oncology'],
['std','','STD clinic','ලිංගාශ්‍රිත රෝග සායනය','பாலியல் நோய் கிளினிக்','sexual health venereal'],
['pharm','','Pharmacy','ඖෂධාගාරය','மருந்தகம்','medicine drugs tablets'],
['toilet','','Toilets','වැසිකිළි','கழிப்பறை','washroom bathroom']];
// Rooms and times from csth.health.gov.lk clinic lists, last edited 2018-2019. Old: always shown with a warning.
const B4='Block 04',B1='Block 01',R={
 csurg:['Room 04, '+B4,'Mon, Tue, Thu, Fri 8 am'],cmed:['Room 05, '+B4,'Mon, Wed, Thu, Sat 8 am. Tue, Fri 2 pm'],cpaed:['Rooms 01 and 05, '+B4,'Mon 2 pm. Tue, Thu, Fri 8 am'],
 cbaby:['Room 05, '+B4,'Wed 2 pm, Thu 1 pm'],cante:['Room 01, '+B4+' (high risk: Room 04)','Tue, Wed, Fri 8 am. High risk: Fri 2 pm'],cgyn:['Rooms 01 and 04, '+B4,'Mon, Wed, Sat 8 am'],
 cort:['Room 04, '+B4,'Wed 1 pm, Sat 8 am'],canes:['Room 04, '+B4,'Tue, Thu 8 am'],conc:['Room 08, '+B1,'Thu 2 pm'],std:['Room 43, Sunandarama Road','Mon to Sat 8 am'],
 diab:['Basement, '+B4,'Mon, Wed, Fri, Sat 8 am'],ent:['Skin clinic: 1st floor, '+B4,'Skin: Mon, Wed, Fri 8 am'],rheum:[B1,'Mon to Fri 8 am'],neuro:['Room 08, '+B1,'Neurology: Mon, Fri 8 am. Stomach: Tue, Thu 8 am. Urinary: Wed 8 am'],
 plas:['Room 08, '+B1,'Tue 8 am'],chit:['Room 25','Mon, Wed, Fri 8 am'],dental:['Room 32, 1st floor, '+B1,'Mon to Sat 8 am'],cardc:['Ward 30','Mon to Fri 8 am. Sat: school children'],
 fam:['Wards 17, 18 and 23','Mon to Sat 8 am to 4 pm'],chest:['','New patients: Mon, Wed, Thu 8 am. Asthma: Tue, Fri. Children: Sat'],libr:['7th floor, "new building"','Mon to Fri 8 am to 6 pm, Sat to noon']};
const GUESS=['csurg','cmed','cpaed','cbaby','cante','cgyn','cort','canes','conc'];
window.PLACES=V.map(([id,z,a,b,c,key,note])=>({id,z:z||undefined,was:R[id],zg:GUESS.includes(id)||undefined,cat:'service',key:key||'',note:note||'',names:[a,b,c],subs:['','','']})).concat(wards);
window.TOP=['etu','opd','xray','lab','m7','blood','gen','ent','cardc','diab','dental','canteen'];
// Floor list on the A&E and OPD tower. 0 = ground, -1 = basement.
const F={ssu:-1,etu:0,opd:1,opdlab:1,m12:1,m7:1,vp:2,opdp:2,opde:2,w37:3,w38:4,w39:5,w40:5,cath:5,w41:6,otd:7,lab:8};
window.BOARD={b:{B44:{name:'A&E and OPD building',floors:9,base:1},B51:{name:'',floors:2}},at:Object.fromEntries(Object.entries(F).map(([k,f])=>[k,{b:'B44',f}]))};
}
// Paste a finished survey export here to make it the version everyone sees.
window.SURVEY={};
