// Wards and services. Ward list: csth.health.gov.lk (Unit & Wards), checked 29 Dec 2026.
// Wards 1 and 22 appear only on the university list (medical.sjp.ac.lk/?p=5100).
// No source says which building or floor a ward is in: that comes from the site survey.
// Sinhala and Tamil names need checking by a native speaker.
{
const T={
 surg:['Surgical','ශල්‍ය','அறுவை சிகிச்சை'],med:['Medical','කායික රෝග','பொது மருத்துவம்'],
 gyn:['Gynaecology','නාරිවේද','பெண்ணோயியல்'],paed:['Children','ළමා රෝග','குழந்தை மருத்துவம்'],
 obs:['Maternity','ප්‍රසව','மகப்பேறு'],card:['Heart','හෘද රෝග','இதய நோய்'],
 eye:['Eye and ENT','අක්ෂි, කන් නාසය උගුර','கண், காது மூக்கு தொண்டை'],psy:['Mental health','මානසික රෝග','மனநலம்']};
const S={f:['female','කාන්තා','பெண்கள்'],m:['male','පිරිමි','ஆண்கள்'],x:['male and female','පිරිමි සහ කාන්තා','ஆண்கள், பெண்கள்']};
const W=[['1','med','m','Listed by the university only'],['2','surg','f'],['3','med','m'],['4','med','f'],['7','med','f'],['9','med','f'],['10','gyn'],['11','surg','f'],['12','gyn'],['15A','paed'],['15B','paed'],['17','obs'],['18','obs'],['21','obs'],['22','obs','','Listed by the university only'],['23','gyn'],
['24','surg','f','Hospital says female, university says male. Check on site.'],['25','surg','m','Hospital says male, university says female. Check on site.'],['26','surg','m'],['27','surg','m'],['28','eye','f'],['29','eye','m'],['30','card','x'],['33','psy','x']];
const K={obs:'pregnant pregnancy delivery birth labour baby',paed:'child kids baby paediatric pediatric',card:'cardiology cardiac',psy:'psychiatry psychiatric',eye:'ear nose throat',gyn:'gynecology women',surg:'surgery operation',med:'medicine'};
window.WARD_TYPES=T;
const L=['Ward ','වාට්ටුව ','வார்டு '];
const wards=W.map(([n,t,s,note])=>({id:'w'+n,cat:'ward',no:n,type:t,key:K[t]||'',note:note||'',names:[0,1,2].map(i=>L[i]+n),subs:[0,1,2].map(i=>T[t][i]+(s?', '+S[s][i]:''))}));
const V=[['opd','Outpatients (OPD)','බාහිර රෝගී අංශය (OPD)','வெளிநோயாளர் பிரிவு (OPD)'],['etu','Emergency (ETU)','හදිසි ප්‍රතිකාර ඒකකය','அவசர சிகிச்சைப் பிரிவு'],
['clinics','Clinics','සායන','கிளினிக்குகள்'],['ent','ENT clinic','කන් නාසය උගුර සායනය','காது மூக்கு தொண்டை கிளினிக்'],['pharm','Pharmacy','ඖෂධාගාරය','மருந்தகம்'],['lab','Laboratory','රසායනාගාරය','ஆய்வகம்'],
['xray','X-ray and scans','එක්ස් රේ','எக்ஸ்ரே'],['blood','Blood bank','ලේ බැංකුව','இரத்த வங்கி'],['icu','Medical ICU','දැඩි සත්කාර ඒකකය','தீவிர சிகிச்சைப் பிரிவு'],['toilet','Toilets','වැසිකිළි','கழிப்பறை']];
const VK={opd:'outpatient doctor',etu:'accident casualty urgent',clinics:'appointment',ent:'ear nose throat',pharm:'medicine drugs tablets',lab:'blood test report',xray:'scan ct mri ultrasound radiology',blood:'donate donor',icu:'intensive care micu',toilet:'washroom bathroom'};
window.PLACES=V.map(([id,...n])=>({id,cat:'service',key:VK[id]||'',note:'',names:n,subs:['','','']})).concat(wards);
}
// Paste a finished survey export here to make it the version everyone sees.
window.SURVEY={};
