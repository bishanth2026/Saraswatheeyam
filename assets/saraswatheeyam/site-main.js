
const $=id=>document.getElementById(id);
const KEY="saraswatheeyamSiteData",LANG="saraswatheeyamLanguage";
const ASSETS={"banner":"./assets/saraswatheeyam/e69cd08c268c71f57ff9.webp","logo":"./assets/saraswatheeyam/8cadf732dd765e796232.webp","photo":"./assets/saraswatheeyam/d049c780796cffd27f82.webp"};
Object.assign(ASSETS,{"bhajan-photo-828f4f4aebb561d7":"./assets/saraswatheeyam/828f4f4aebb561d71172.webp","bhajan-photo-aaa8ae02618596e7":"./assets/saraswatheeyam/aaa8ae02618596e7475d.webp","bhajan-photo-e5079e74ad70de10":"./assets/saraswatheeyam/e5079e74ad70de10e4ab.webp","bhajan-photo-57ef1058b67a81bf":"./assets/saraswatheeyam/57ef1058b67a81bfa64b.webp","bhajan-photo-75fdf10489e2e06b":"./assets/saraswatheeyam/75fdf10489e2e06bf374.webp","bhajan-photo-08814f7bd8c0daed":"./assets/saraswatheeyam/08814f7bd8c0daed02fa.webp","bhajan-photo-ea3dd1692ebcef9f":"./assets/saraswatheeyam/ea3dd1692ebcef9f0fe3.webp","bhajan-photo-a749ac90d5e37f24":"./assets/saraswatheeyam/a749ac90d5e37f242f55.webp","bhajan-photo-16f61417ba16269f":"./assets/saraswatheeyam/16f61417ba16269f04c7.webp","bhajan-photo-ca44420d639fb7ea":"./assets/saraswatheeyam/ca44420d639fb7eae525.webp","bhajan-photo-8b6873456eab2686":"./assets/saraswatheeyam/8b6873456eab268677b3.jpg","bhajan-photo-413698f9358dbb4a":"./assets/saraswatheeyam/413698f9358dbb4a13d7.webp","bhajan-photo-043c572174619564":"./assets/saraswatheeyam/043c5721746195640d9b.webp","bhajan-photo-ea51892f96555d92":"./assets/saraswatheeyam/ea51892f96555d927852.webp","bhajan-photo-ae1ad66bf71f2101":"./assets/saraswatheeyam/ae1ad66bf71f21014441.webp","bhajan-photo-af3bd80202f9ff67":"./assets/saraswatheeyam/af3bd80202f9ff670a90.webp","bhajan-photo-dedf2c55bbc5bf7b":"./assets/saraswatheeyam/dedf2c55bbc5bf7b56e9.webp","bhajan-photo-9ca0c31e30f162ba":"./assets/saraswatheeyam/9ca0c31e30f162ba8176.webp","bhajan-photo-2dd30d74c21f8629":"./assets/saraswatheeyam/2dd30d74c21f86292197.webp"});
Object.assign(ASSETS,{"bhajan-photo-fdcfdc089d266c80":"./assets/saraswatheeyam/fdcfdc089d266c80ffb4.webp"});
const secondGalleryPhoto={"title_ml":"","title_en":"","url":"asset:bhajan-photo-fdcfdc089d266c80"};
function insertSecondGalleryPhoto(gallery){if(!gallery.some(g=>g.url===secondGalleryPhoto.url))gallery.splice(Math.min(1,gallery.length),0,structuredClone(secondGalleryPhoto));}
Object.assign(ASSETS,{"bhajan-photo-aaf520fd070283d2":"./assets/saraswatheeyam/aaf520fd070283d26bc5.webp"});
const fourthGalleryPhoto={"title_ml":"","title_en":"","url":"asset:bhajan-photo-aaf520fd070283d2"};
function insertFourthGalleryPhoto(gallery){if(!gallery.some(g=>g.url===fourthGalleryPhoto.url))gallery.splice(Math.min(3,gallery.length),0,structuredClone(fourthGalleryPhoto));}
const embeddedPhotos=[{"title_ml":"","title_en":"","url":"asset:bhajan-photo-828f4f4aebb561d7"},{"title_ml":"","title_en":"","url":"asset:bhajan-photo-aaa8ae02618596e7"},{"title_ml":"","title_en":"","url":"asset:bhajan-photo-e5079e74ad70de10"},{"title_ml":"","title_en":"","url":"asset:bhajan-photo-57ef1058b67a81bf"},{"title_ml":"","title_en":"","url":"asset:bhajan-photo-75fdf10489e2e06b"},{"title_ml":"","title_en":"","url":"asset:bhajan-photo-08814f7bd8c0daed"},{"title_ml":"","title_en":"","url":"asset:bhajan-photo-ea3dd1692ebcef9f"},{"title_ml":"","title_en":"","url":"asset:bhajan-photo-a749ac90d5e37f24"},{"title_ml":"","title_en":"","url":"asset:bhajan-photo-16f61417ba16269f"},{"title_ml":"","title_en":"","url":"asset:bhajan-photo-ca44420d639fb7ea"},{"title_ml":"","title_en":"","url":"asset:bhajan-photo-8b6873456eab2686"},{"title_ml":"","title_en":"","url":"asset:bhajan-photo-413698f9358dbb4a"},{"title_ml":"","title_en":"","url":"asset:bhajan-photo-043c572174619564"},{"title_ml":"","title_en":"","url":"asset:bhajan-photo-ea51892f96555d92"},{"title_ml":"","title_en":"","url":"asset:bhajan-photo-ae1ad66bf71f2101"},{"title_ml":"","title_en":"","url":"asset:bhajan-photo-af3bd80202f9ff67"},{"title_ml":"","title_en":"","url":"asset:bhajan-photo-dedf2c55bbc5bf7b"},{"title_ml":"","title_en":"","url":"asset:bhajan-photo-9ca0c31e30f162ba"},{"title_ml":"","title_en":"","url":"asset:bhajan-photo-2dd30d74c21f8629"}];
function clearPlaceholderPhotoTitles(gallery){for(const photo of gallery){if(typeof photo.url!=="string"||!photo.url.startsWith("asset:bhajan-photo-"))continue;for(const key of ["title","title_ml","title_en"]){if(/^(ഭജന നിമിഷം|Bhajan moment)\s+\d+$/i.test(photo[key]||""))photo[key]="";}}}
function mergeEmbeddedPhotos(gallery){const existing=new Set(gallery.map(g=>g.url));for(const photo of embeddedPhotos){if(!existing.has(photo.url)){gallery.push(structuredClone(photo));existing.add(photo.url)}}}
const sample={title:"ക്ഷേത്ര ഭജന പരിപാടി",date:"",place:"വേദിയുടെ പേര് ചേർക്കുക",description:"പരിപാടിയുടെ വിവരങ്ങൾ ഇവിടെ ചേർക്കാം."};
const sampleEn={title:"Temple Bhajans Program",place:"Add venue name",description:"Program details can be added here."};
const VIDEO_POSTER="./assets/saraswatheeyam/364222994c13cefa6c36.jpg";
const EMBEDDED_VIDEO_ID="asset:performance-1140";
const embeddedVideo={title_ml:"സരസ്വതീയം ഭജൻസ് – ഭജന അവതരണം",title_en:"Saraswatheeyam Bhajans – Live Performance",videoUrl:EMBEDDED_VIDEO_ID};
Object.assign(ASSETS,{"program-temple-1":"./assets/saraswatheeyam/8da33b00a4d11aad79a7.webp","program-temple-2":"./assets/saraswatheeyam/548b364fa6f04542c744.webp","program-temple-3":"./assets/saraswatheeyam/75378d25a84edc714518.webp","program-temple-4":"./assets/saraswatheeyam/08fa27e954a9a6eee8ab.webp"});
Object.assign(ASSETS,{"program-temple-naga":"./assets/saraswatheeyam/8edb5ad9bf0083f05efe.webp"});
const memundaProgram={"date":"","date_month":"2027-02","date_label_ml":"ഫെബ്രുവരി 2027 – ആയില്യം","date_label_en":"February 2027 – Ayilyam","title_ml":"മേമുണ്ട മഠം നാഗക്ഷേത്രം","title_en":"Memunda Madam Naga Temple","place_ml":"മേമുണ്ട, വടകര","place_en":"Memunda, Vatakara","description_ml":"","description_en":""};
function isMemundaProgram(p){return [p?.title,p?.title_en,p?.title_ml].some(x=>typeof x==="string"&&(x.trim().toLowerCase()===memundaProgram.title_en.toLowerCase()||x.trim()===memundaProgram.title_ml));}
function mergeMemundaProgram(programs){return programs.some(p=>isMemundaProgram(p)&&(p.date_month===memundaProgram.date_month||String(p.date||"").startsWith(memundaProgram.date_month)||!p.date))?programs:[structuredClone(memundaProgram),...programs];}
function programDateText(p){return p.date?dateText(p.date,t("പരിപാടി","Program")):(fieldValue(p,"date_label",lang)||t("പരിപാടി","Program"));}
function programIsUpcoming(p){return p.date?p.date>=bookingToday():(/^\d{4}-(0[1-9]|1[0-2])$/.test(p.date_month||"")&&p.date_month>=bookingToday().slice(0,7));}
Object.assign(ASSETS,{"program-temple-swami":"./assets/saraswatheeyam/63ffbdd6164a00971c6b.webp"});
const upcomingProgram={"date":"2027-03-05","title_ml":"കോട്ടക്കുളങ്ങര ശ്രീ സ്വാമിനാഥ ക്ഷേത്രം","title_en":"Kottakkulangara Sree Swaminadha Kshethram","place_ml":"വടകര","place_en":"Vatakara","description_ml":"","description_en":""};
function isNewUpcomingProgram(p){return p?.date===upcomingProgram.date&&[p.title,p.title_en,p.title_ml].some(x=>typeof x==="string"&&(x.trim().toLowerCase()===upcomingProgram.title_en.toLowerCase()||x.trim()===upcomingProgram.title_ml));}
function mergeUpcomingProgram(programs){return programs.some(isNewUpcomingProgram)?programs:[structuredClone(upcomingProgram),...programs];}
const historicalPrograms=[{"date":"2026-12-15","title_ml":"നിരപ്പം കുന്ന് ശ്രീ അയ്യപ്പ ഭജന മഠം","title_en":"Nirappam Kunnu Sri Ayyappa Bhajana Madham","place_ml":"മുയിപ്പോത്ത്","place_en":"Muyippoth","description_ml":"","description_en":""},{"date":"2026-12-12","title_ml":"കുറുന്തോടി അയ്യപ്പ ക്ഷേത്രം","title_en":"Kurunthodi Ayyappa Temple","place_ml":"മണിയൂർ","place_en":"Maniyur","description_ml":"","description_en":""},{"date":"2026-11-28","title_ml":"മുണ്ടാനൂർ ശിവക്ഷേത്രം","title_en":"Mundanoor Shiva Temple","place_ml":"മുതുവന, മണിയൂർ","place_en":"Muthuvana, Maniyur","description_ml":"","description_en":""},{"date":"2026-11-26","title_ml":"മണന്തല ഭഗവതി ക്ഷേത്രം","title_en":"Mananthala Bhagavathi Temple","place_ml":"കുറുന്തോടി","place_en":"Kurunthodi","description_ml":"","description_en":""}];
function correctKurunthodiDate(programs){for(const p of programs){if(p.date==="2026-12-05"&&[p.title,p.title_ml,p.title_en,p.place,p.place_ml,p.place_en].some(x=>typeof x==="string"&&(x.includes("കുറുന്തോടി അയ്യപ്പ ക്ഷേത്രം")||x.toLowerCase().includes("kurunthodi ayyappa temple"))))p.date="2026-12-12";}}
function mergeHistoricalPrograms(programs){correctKurunthodiDate(programs);const entries=programs.filter(p=>!(p.date===""&&(p.title===sample.title||p.title_ml===sample.title)&&(!p.place||p.place===sample.place)&&(!p.place_ml||p.place_ml===sample.place)&&(!p.description||p.description===sample.description)&&(!p.description_ml||p.description_ml===sample.description)&&!p.url));for(const event of historicalPrograms){if(!entries.some(p=>p.date===event.date&&[p.title,p.title_ml,p.title_en,p.place,p.place_ml,p.place_en].some(x=>typeof x==="string"&&(x.includes(event.title_ml)||x.toLowerCase().includes(event.title_en.toLowerCase())))))entries.push(structuredClone(event));}return entries;}
Object.assign(ASSETS,{"leadership-advisor":"./assets/saraswatheeyam/3637a1a09f2171d16e56.webp","leadership-leader":"./assets/saraswatheeyam/0a7ce473bf4071859e29.webp","leadership-coordinator":"./assets/saraswatheeyam/08ad3781d3e1288cc81f.png"});
const LEADERSHIP_ROLES=[["advisor","മുഖ്യ ഉപദേഷ്ടാവ്","Chief Advisor","advisorPhone"],["leader","ടീം ലീഡർ","Team Leader","leaderPhone"],["coordinator","കോർഡിനേറ്റർ","Coordinator","phone"]];
const providedContacts={"advisorNameMl":"പ്രേംകുമാർ വടകര","advisorNameEn":"Premkumar Vatakara","advisorPhone":"9495125476","leaderNameMl":"സുരേഷ് ബാബു","leaderNameEn":"Suresh Babu","leaderPhone":"9847634080","coordinatorNameMl":"ബിഷാന്ത് വി കെ","coordinatorNameEn":"Bishanth VK","phone":"7902724839","whatsapp":"917902724839"};
function correctAdvisorName(settings){if(settings.advisorNameEn==="Prekumar Vatakara")settings.advisorNameEn=providedContacts.advisorNameEn;if(settings.advisorNameMl==="പ്രേകുമാർ വടകര")settings.advisorNameMl=providedContacts.advisorNameMl;}
function updateUpcomingPlaces(programs){for(const p of programs){const event=isNewUpcomingProgram(p)?upcomingProgram:(isMemundaProgram(p)&&(p.date_month===memundaProgram.date_month||String(p.date||"").startsWith(memundaProgram.date_month)||!p.date)?memundaProgram:null);if(event){p.place_ml=event.place_ml;p.place_en=event.place_en;p.place=event.place_ml;}}return programs;}
const WEBSITE_CONTENT_FIELDS=[
 ["homeHeading","ഹോം പേജ് തലക്കെട്ട്","Home page heading",120,false,true],
 ["homeDescription","ഹോം പേജ് വിവരണം","Home page description",1500,true,true],
 ["schoolName","സ്ഥാപനത്തിന്റെ പേര്","Institution name",120,false,true],
 ["schoolDescription","സ്ഥാപന ബന്ധത്തിന്റെ വിവരണം","Institution affiliation",300,true,true],
 ["aboutHeading","ഞങ്ങളെക്കുറിച്ച് തലക്കെട്ട്","About Us heading",150,false,true],
 ["aboutDescription","ഞങ്ങളെക്കുറിച്ച് വിവരണം","About Us description",3000,true,true],
 ["vision","ദർശനം","Vision",1500,true,false],
 ["mission","ദൗത്യം","Mission",1500,true,false]
];
const defaultWebsiteContent={};
for(const [key] of WEBSITE_CONTENT_FIELDS){
 const el=document.querySelector('[data-content-key="'+key+'"]');
 for(const language of ["ml","en"])defaultWebsiteContent[key+"_"+language]=el?.dataset[language]||"";
}
function normalizeWebsiteContent(source){
 const values={...defaultWebsiteContent};
 if(!source||typeof source!=="object"||Array.isArray(source))return values;
 for(const [key,ml,en,max,area,required] of WEBSITE_CONTENT_FIELDS){
  const a=source[key+"_ml"],b=source[key+"_en"];
  if(typeof a!=="string"||typeof b!=="string"||a.length>max||b.length>max)continue;
  const ma=a.trim(),eb=b.trim();
  if((required&&(!ma||!eb))||Boolean(ma)!==Boolean(eb))continue;
  values[key+"_ml"]=ma;values[key+"_en"]=eb;
 }
 return values;
}
function migrateHomeDescription(content){if(content.homeDescription_ml==="ഭക്തിയുടെയും സംഗീതത്തിന്റെയും മാധുര്യത്തിൽ ഒരുമിച്ച്… ക്ഷേത്രഭജനകളിലൂടെ സംഗീതവും ആത്മീയതയും പങ്കുവെക്കുന്ന ഒരു കൂട്ടായ്മ.")content.homeDescription_ml=defaultWebsiteContent.homeDescription_ml;if(content.homeDescription_en==="Together in the harmony of devotion and music \u2014 a community sharing music and spirituality through temple bhajans.")content.homeDescription_en=defaultWebsiteContent.homeDescription_en;return content;}
function migrateAboutDescription(content){if(content.aboutDescription_ml==="വടകരയിൽ പ്രവർത്തിക്കുന്ന Yes'das School of Music-ന്റെ ഭാഗമായ സരസ്വതീയം ഭജൻസ്, കുട്ടികളെയും സംഗീതപ്രേമികളെയും ഒരുമിപ്പിച്ച് ഭക്തിഗാനങ്ങളും ക്ഷേത്രഭജനകളും അവതരിപ്പിക്കുന്ന കൂട്ടായ്മയാണ്. സംഗീതപഠനത്തിനും കൂട്ടായ്മയ്ക്കും ആത്മീയ അനുഭവങ്ങൾ പങ്കിടുന്നതിനും ഞങ്ങൾ പ്രാധാന്യം നൽകുന്നു.")content.aboutDescription_ml=defaultWebsiteContent.aboutDescription_ml;if(content.aboutDescription_en==="Saraswatheeyam Bhajans is part of Yes'das School of Music in Vatakara, bringing children and music lovers together to present devotional songs and temple bhajans. We value musical learning, community and shared spiritual experiences.")content.aboutDescription_en=defaultWebsiteContent.aboutDescription_en;return content;}
function applyAboutDescriptionUpdate(content){content.aboutDescription_ml=defaultWebsiteContent.aboutDescription_ml;content.aboutDescription_en=defaultWebsiteContent.aboutDescription_en;return content;}
function renderWebsiteContent(){
 const values=data.content||defaultWebsiteContent;
 document.querySelectorAll("[data-content-key]").forEach(el=>{
  el.textContent=values[el.dataset.contentKey+"_"+lang]??"";
 });
 document.querySelectorAll("[data-content-optional]").forEach(el=>{
  el.hidden=!(values[el.dataset.contentOptional+"_"+lang]||"").trim();
 });
}
const defaultData={members:[],content:{...defaultWebsiteContent},programs:[memundaProgram,upcomingProgram,...historicalPrograms],gallery:[{title_ml:"ക്ഷേത്രത്തിലെ ഭജന കൂട്ടായ്മ",title_en:"Our bhajan group at a temple",url:"asset:photo"},secondGalleryPhoto,embeddedPhotos[0],fourthGalleryPhoto,...embeddedPhotos.slice(1)],announcements:[],videos:[embeddedVideo],settings:{...providedContacts,advisorPhoto:"asset:leadership-advisor",leaderPhoto:"asset:leadership-leader",coordinatorPhoto:"asset:leadership-coordinator",email:"",logo:"asset:logo",banner:"asset:banner",facebook:"",instagram:"",youtube:""}};
let lang="ml",data=structuredClone(defaultData);
try{lang=localStorage.getItem(LANG)==="en"?"en":"ml"}catch(e){}
const cloud=window.supabase?.createClient("https://probgjawkewacxqogdic.supabase.co","sb_publishable_9EizsY9BdR3u9CJpDAifDA_qV3SVZDr",{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
let revision=null,saving=false,adminUser=null;

correctAdvisorName(data.settings);correctKurunthodiDate(data.programs);clearPlaceholderPhotoTitles(data.gallery);
const t=(ml,en)=>lang==="ml"?ml:en;
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function originalLanguage(s){return /[\u0D00-\u0D7F]/.test(s)?"ml":"en"}
function fieldValue(item,key,language){
 if(Object.hasOwn(item,key+"_"+language))return String(item[key+"_"+language]??"");
 const legacy=String(item[key]??"");
 if(legacy===sample[key] && sampleEn[key])return language==="ml"?legacy:sampleEn[key];
 return originalLanguage(legacy)===language?legacy:"";
}
function display(item,key){const value=fieldValue(item,key,lang);if(value)return esc(value);const other=fieldValue(item,key,lang==="ml"?"en":"ml");return other?esc(other)+' <small class="muted">('+t("ഇംഗ്ലീഷ് മാത്രം","Malayalam only")+')</small>':""}
function dateText(d,fallback){if(!d)return fallback;const v=new Date(d+"T00:00:00");return Number.isNaN(v.getTime())?String(d):new Intl.DateTimeFormat(lang==="ml"?"ml-IN":"en-IN",{day:"numeric",month:"long",year:"numeric"}).format(v)}
async function loadCloud(){
 if(!cloud)return false;
 try{const {data:row,error}=await cloud.from("site_content").select("payload,revision").eq("id",1).single();if(error)throw error;data=validBackup(row.payload);revision=row.revision;renderAll();return true;}catch(e){console.warn("Cloud content unavailable",e);return false}
}
async function save(next){
 if(!cloud||!loggedIn||!adminUser||revision===null||saving){alert(t("ക്ലൗഡ് കണക്ഷൻ പരിശോധിക്കുക.","Cloud connection is unavailable or a save is already running."));return false}
 saving=true;
 try{
 for(const flag of ["phase3","phase4video","phase5photos","phase6photo","phase7photo","phase8programs","phase9contacts","phase10advisor","phase11upcoming","phase12memunda","phase13venues","phase14homeDescription","phase15aboutDescription","phase16aboutUpdate","phase17leaderPhoto","phase18coordinatorPhoto"])next[flag]=true;
 const {data:row,error}=await cloud.from("site_content").update({payload:next,revision:revision+1,updated_at:new Date().toISOString()}).eq("id",1).eq("revision",revision).select("revision").maybeSingle();
 if(error)throw error;if(!row)throw Error(t("മറ്റൊരു ഡിവൈസിൽ മാറ്റം വന്നിട്ടുണ്ട്. വീണ്ടും ലോഗിൻ ചെയ്യുക.","Content changed on another device. Reload before editing."));
 revision=row.revision;data=next;renderAll();return true;
 }catch(e){alert(t("സൂക്ഷിക്കാൻ കഴിഞ്ഞില്ല: ","Save failed: ")+e.message);return false}finally{saving=false}
}

function imageUrl(s){if(typeof s!=="string"||!s)return "";if(s.startsWith("asset:"))return ASSETS[s.slice(6)]||"";if(/^data:image\/(jpeg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(s))return s;try{const u=new URL(s,location.href);return ["http:","https:","file:"].includes(u.protocol)?u.href:""}catch(e){return ""}}
function programSortKey(p){if(/^\d{4}-\d{2}-\d{2}$/.test(p.date||""))return p.date;if(/^\d{4}-\d{2}$/.test(p.date_month||""))return p.date_month+"-01";return "9999-12-31";}
function sortProgramsByDate(programs){return programs.sort((a,b)=>{const aKey=programSortKey(a),bKey=programSortKey(b);if(aKey==="9999-12-31"||bKey==="9999-12-31")return aKey===bKey?0:aKey==="9999-12-31"?1:-1;return bKey.localeCompare(aKey);});}
function renderProgramCard(p,index){
 const undated=programSortKey(p)==="9999-12-31";
 return `<article class="card event-card" data-program-index="${index}"><div class="event-cover">♫</div><div class="event-body"><div class="event-date">${programIsUpcoming(p)?`<span class="upcoming-label">${t("വരാനിരിക്കുന്ന പരിപാടി","Upcoming Program")}</span>`:""}${esc(undated?t("തീയതി പിന്നീട് അറിയിക്കും","Date to be announced"):programDateText(p))}</div><h3>${display(p,"title")}</h3>${display(p,"place")?`<div class="tag">📍 ${display(p,"place")}</div>`:""}<p class="muted">${display(p,"description")}</p></div></article>`;
}
function renderPrograms(){
 sortProgramsByDate(data.programs);
 const upcoming=[],past=[];
 data.programs.forEach((p,i)=>(programIsUpcoming(p)||programSortKey(p)==="9999-12-31"?upcoming:past).push(renderProgramCard(p,i)));
 const group=(key,title,items,empty)=>`<section class="program-group program-group-${key}" aria-labelledby="program-${key}-heading"><h3 class="program-group-heading" id="program-${key}-heading">${esc(title)}</h3><div class="grid">${items.length?items.join(""):`<p class="program-empty muted">${esc(empty)}</p>`}</div></section>`;
 $("programList").innerHTML=group("upcoming",t("വരാനിരിക്കുന്ന പരിപാടികൾ","Upcoming Programs"),upcoming,t("പുതിയ പരിപാടികൾ ഉടൻ ചേർക്കുന്നതാണ്.","Upcoming programs will be announced soon."))+group("past",t("കഴിഞ്ഞ പരിപാടികൾ","Past Programs"),past,t("കഴിഞ്ഞ പരിപാടികൾ ഇതുവരെ ചേർത്തിട്ടില്ല.","No past programs have been added yet."));
}
function renderGallery(){$("galleryList").innerHTML=data.gallery.length?data.gallery.map(g=>`<article class="card gallery-item">${g.url&&imageUrl(g.url)?`<img loading="lazy" decoding="async" data-gallery-src="${esc(imageUrl(g.url))}" alt="${esc(fieldValue(g,"title",lang)||fieldValue(g,"title",lang==="en"?"ml":"en")||t("ഭജന ഫോട്ടോ","Bhajan photograph"))}">`:`<div class="gallery-placeholder">♪</div>`}${display(g,"title")?`<h3>${display(g,"title")}</h3>`:""}</article>`).join(""):`<article class="card"><div class="gallery-placeholder">📷</div><p class="muted">${t("ഫോട്ടോകൾ ഉടൻ ചേർക്കുന്നതാണ്.","Photos will be added soon.")}</p></article>`}
// Gallery images are fetched only after the gallery enters the viewport.
// Keep every slide, and prime only the current slide and its next neighbor.
function installGalleryOnDemand(){
 const section=$("gallery"),track=$("galleryList");
 if(!section||!track)return;
 let visible=false;
 function loadSlide(slide){
  const img=slide?.querySelector("img[data-gallery-src]");
  if(!img)return;
  img.loading="eager";
  img.src=img.dataset.gallerySrc;
  img.removeAttribute("data-gallery-src");
 }
 function loadVisibleSlides(){
  if(!visible||section.getClientRects().length===0)return;
  const slides=Array.from(track.querySelectorAll(".gallery-item"));
  if(!slides.length)return;
  const active=Math.max(0,slides.findIndex(slide=>slide.getAttribute("aria-hidden")==="false"));
  loadSlide(slides[active]);
  if(slides.length>1)loadSlide(slides[(active+1)%slides.length]);
 }
 const refresh=()=>loadVisibleSlides();
 const observer=new MutationObserver(refresh);
 observer.observe(track,{childList:true,subtree:true,attributes:true,attributeFilter:["aria-hidden"]});
 if("IntersectionObserver" in window){
  const visibilityObserver=new IntersectionObserver(entries=>{
   visible=entries.some(entry=>entry.isIntersecting);
   loadVisibleSlides();
  },{threshold:0});
  visibilityObserver.observe(section);
 }else{
  const check=()=>{
   const rect=section.getBoundingClientRect();
   visible=rect.bottom>0&&rect.top<window.innerHeight&&section.getClientRects().length>0;
   loadVisibleSlides();
  };
  window.addEventListener("scroll",check,{passive:true});
  window.addEventListener("resize",check,{passive:true});
  window.addEventListener("hashchange",()=>requestAnimationFrame(check));
  check();
 }
 // A quick click before the observer runs must still open the correct image.
 track.addEventListener("click",event=>{
  if(event.target.matches("img[data-gallery-src]"))loadSlide(event.target.closest(".gallery-item"));
 },true);
 track.addEventListener("keydown",event=>{
  if((event.key==="Enter"||event.key===" ")&&event.target.matches("img[data-gallery-src]"))loadSlide(event.target.closest(".gallery-item"));
 },true);
}

function renderAnnouncements(){$("announcementList").innerHTML=data.announcements.length?data.announcements.map(a=>`<article class="card"><div class="event-date">${esc(dateText(a.date,t("അറിയിപ്പ്","Announcement")))}</div><h3>${display(a,"title")}</h3><p class="muted">${display(a,"body")}</p></article>`).join(""):`<article class="card"><div class="iconbox">✦</div><h3>${t("പുതിയ അറിയിപ്പുകൾ","Latest announcements")}</h3><p class="muted">${t("പുതിയ വിശേഷങ്ങൾ ഇവിടെ പങ്കുവെക്കുന്നതാണ്.","New updates will be shared here.")}</p></article>`}
function renderPhone(id,value){const el=$(id),digits=String(value||"").replace(/\D/g,"");el.hidden=!digits;el.textContent=digits?"☎ "+String(value):"";if(digits)el.href="tel:"+(digits.length===10?"+91"+digits:("+"+digits));else el.removeAttribute("href");}
function bookingNumber(){let wa=String(data.settings.whatsapp||"").replace(/\D/g,"");if(wa.length===10)wa="91"+wa;return /^[1-9]\d{7,14}$/.test(wa)?wa:""}
function bookingMessage(values,language){
 const ml=language==="ml",labels=ml?["ക്ഷേത്രം / സംഘാടകർ","സ്ഥലം","തീയതി","സമയം","ബന്ധപ്പെടേണ്ട വ്യക്തി","ഫോൺ","കൂടുതൽ വിവരങ്ങൾ"]:["Temple / organisation","Venue","Date","Time","Contact person","Phone","Additional details"];
 const lines=[ml?"സരസ്വതീയം ഭജൻസ് – പരിപാടി ബുക്കിംഗ് അപേക്ഷ":"Saraswatheeyam Bhajans – Program booking enquiry",""];
 for(const [i,key] of ["temple","place","date","time","name","phone","notes"].entries()){if(values[key])lines.push(labels[i]+": "+values[key]);}
 lines.push("",ml?"പരിപാടിയുടെ ലഭ്യതയും മറ്റ് വിവരങ്ങളും അറിയിക്കുമല്ലോ.":"Please confirm availability and further details.");
 return lines.join("\n");
}
function bookingToday(){const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function normalizeMembers(value){
 if(value===undefined)return [];
 if(!Array.isArray(value))throw Error("Invalid team members");
 return value.map(m=>{
  if(!m||typeof m.name!=="string"||!m.name.trim()||m.name.trim().length>120)throw Error("Invalid team member name");
  const photo=typeof m.photo==="string"?m.photo:"";
  if(photo&&!isMemberPhoto(photo))throw Error("Invalid member photo");
  return {name:m.name.trim(),photo};
 });
}
function isMemberPhoto(photo){return /^data:image\/(jpeg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(photo)||Boolean(safeHttp(photo))}
function renderTeamMembers(){
 const list=$("teamMembersList");
 list.innerHTML=data.members.length?data.members.map(m=>{
  const photo=isMemberPhoto(m.photo)?imageUrl(m.photo):"";
  return `<article class="team-member-card"><div class="team-member-photo"><span aria-hidden="true" ${photo?"hidden":""}>♫</span>${photo?`<img src="${esc(photo)}" alt="${esc(m.name)}" loading="lazy" decoding="async">`:""}</div><h3>${esc(m.name)}</h3></article>`;
 }).join(""):`<p class="muted team-empty">${t("അംഗങ്ങളുടെ വിവരങ്ങൾ ഉടൻ ചേർക്കുന്നതാണ്.","Member details will be added soon.")}</p>`;
 list.querySelectorAll("img").forEach(img=>{const fallback=()=>{img.hidden=true;img.previousElementSibling.hidden=false};img.onerror=fallback;if(img.complete&&!img.naturalWidth)fallback()});
}
function renderLeadership(){
 const settings=data.settings;
 for(const [role,ml,en,phoneKey] of LEADERSHIP_ROLES){
  const name=settings[role+(lang==="ml"?"NameMl":"NameEn")]||settings[role+(lang==="ml"?"NameEn":"NameMl")]||"";
  const img=$(role+"LeadershipPhoto"),placeholder=$(role+"LeadershipPlaceholder");
  const src=imageUrl(settings[role+"Photo"]);
  $(role+"LeadershipName").textContent=name;
  img.alt=name;
  if(!src){img.removeAttribute("src");img.hidden=true;placeholder.hidden=false;}
  else {
   img.onerror=()=>{img.hidden=true;placeholder.hidden=false;};
   if(img.getAttribute("src")!==src||img.hidden){img.hidden=false;placeholder.hidden=true;img.src=src;}
  }
  renderPhone(role+"LeadershipPhone",settings[phoneKey]);
 }
}
function renderAll(){
 renderWebsiteContent();renderLeadership();renderTeamMembers();renderPrograms();renderGallery();renderAnnouncements();
 const settings=data.settings;
 for(const role of ["advisor","leader","coordinator"]){$(role+"Name").textContent=settings[role+(lang==="ml"?"NameMl":"NameEn")]||settings[role+(lang==="ml"?"NameEn":"NameMl")]||"";}
 renderPhone("advisorPhone",settings.advisorPhone);renderPhone("leaderPhone",settings.leaderPhone);renderPhone("phoneText",settings.phone);
 $("emailRow").hidden=!settings.email;$("emailText").textContent=settings.email||"";if(settings.email)$("emailText").href="mailto:"+settings.email;else $("emailText").removeAttribute("href");
 let wa=String(data.settings.whatsapp||"").replace(/\D/g,"");if(wa.length===10)wa="91"+wa;const enabled=/^[1-9]\d{7,14}$/.test(wa),link=$("whatsappLink");
 link.textContent=enabled?t("WhatsApp വഴി ബന്ധപ്പെടുക","Contact via WhatsApp"):t("WhatsApp നമ്പർ ചേർത്തിട്ടില്ല","WhatsApp number not added");
 link.setAttribute("aria-disabled",String(!enabled));if(enabled)link.href="https://wa.me/"+wa;else link.removeAttribute("href");
 $("bookingSubmit").disabled=!cloud;$("bookDate").min=bookingToday();
 $("year").textContent=new Date().getFullYear();
}
function applyLanguage(){
 document.documentElement.lang=lang;
 $("langBtn").textContent=t("English","മലയാളം");
 document.querySelectorAll("[data-ml][data-en]").forEach(el=>el.textContent=el.dataset[lang]);
 $("topline").textContent=t("ഭക്തിയുടെയും സംഗീതത്തിന്റെയും സംഗമം","Where devotion meets music");
 $("adminPassword").placeholder=t("അഡ്മിൻ പാസ്‌വേഡ്","Admin password");$("adminOpen").title=t("അഡ്മിൻ ലോഗിൻ","Admin Login");$("closeModal").setAttribute("aria-label",t("അടയ്ക്കുക","Close"));
 renderAll();updateOffset();
}
$("langBtn").onclick=()=>{lang=lang==="ml"?"en":"ml";try{localStorage.setItem(LANG,lang)}catch(e){}applyLanguage();if(loggedIn)showTab(activeTab)};
const modal=$("adminModal");let loggedIn=false,activeTab="programs";
$("adminOpen").onclick=()=>{modal.classList.add("show");if(!loggedIn)$("adminPassword").focus()};
function closeModal(){modal.classList.remove("show");$("adminOpen").focus()}
$("closeModal").onclick=closeModal;modal.onclick=e=>{if(e.target===modal)closeModal()};document.addEventListener("keydown",e=>{if(e.key==="Escape"&&modal.classList.contains("show"))closeModal()});
function clearAdmin(){loggedIn=false;adminUser=null;$("adminArea").classList.add("hidden");$("loginArea").classList.remove("hidden");$("tabContent").innerHTML="";}
async function authorize(user,recovery=false){
 if(!cloud||!user){clearAdmin();return false}
 const {data:member,error}=await cloud.from("admin_members").select("user_id").eq("user_id",user.id).maybeSingle();
 if(error||!member){clearAdmin();await cloud.auth.signOut();$("authStatus").textContent=t("അഡ്മിൻ അനുമതി ലഭ്യമല്ല.","This account does not have admin permission.");return false}
 adminUser=user;loggedIn=true;$("loginArea").classList.add("hidden");$("adminArea").classList.remove("hidden");$("authStatus").textContent="";$("adminPassword").value="";
 if(!await loadCloud()){alert(t("ക്ലൗഡ് വിവരങ്ങൾ ലഭ്യമല്ല. വീണ്ടും ശ്രമിക്കുക.","Cloud content unavailable. Try again."));revision=null}
 showTab(recovery?"password":"programs");return true;
}
async function login(){
 if(!cloud){$("authStatus").textContent=t("ക്ലൗഡ് കണക്ഷൻ ലഭ്യമല്ല.","Cloud service unavailable.");return}
 const email=$("adminEmail").value.trim(),password=$("adminPassword").value;if(!email||!password){$("authStatus").textContent=t("ഇമെയിലും പാസ്‌വേഡും നൽകുക.","Enter email and password.");return}
 $("loginBtn").disabled=true;
 try{const {data:auth,error}=await cloud.auth.signInWithPassword({email,password});if(error)throw error;await authorize(auth.user)}catch(e){$("authStatus").textContent=t("ലോഗിൻ പരാജയപ്പെട്ടു: ","Login failed: ")+e.message}finally{$("loginBtn").disabled=false}
}
$("loginBtn").onclick=login;$("adminPassword").addEventListener("keydown",e=>{if(e.key==="Enter")login()});
$("forgotBtn").onclick=async()=>{if(!cloud)return;const email=$("adminEmail").value.trim();if(!email){$("authStatus").textContent=t("ഇമെയിൽ നൽകുക.","Enter your email.");return}const {error}=await cloud.auth.resetPasswordForEmail(email,{redirectTo:"https://saraswatheeyam.biznexco.in/"});$("authStatus").textContent=error?error.message:t("ഇമെയിൽ പരിശോധിക്കുക.","Check your email for password reset instructions.");};
$("logoutBtn").onclick=async()=>{if(cloud){const {error}=await cloud.auth.signOut();if(error){alert(error.message);return}}clearAdmin();};
let recovering=false;
async function initCloud(){
 if(!cloud)return;
 cloud.auth.onAuthStateChange((event,session)=>{if(event==="PASSWORD_RECOVERY"){recovering=true;setTimeout(async()=>{modal.classList.add("show");await authorize(session?.user,true)},0)}else if(event==="SIGNED_OUT")clearAdmin()});
 await loadCloud();
 const {data:sessionData}=await cloud.auth.getSession();
 if(sessionData.session&&!recovering)await authorize(sessionData.session.user);
}
function showPassword(c){
 c.innerHTML=`<h3>${t("പാസ്‌വേഡ് മാറ്റുക","Change Password")}</h3><form id="passwordForm">${recovering?"":inputField("currentPassword",t("നിലവിലെ പാസ്‌വേഡ്","Current password"),"","password",true)}${inputField("newPassword",t("പുതിയ പാസ്‌വേഡ്","New password"),"","password",true)}${inputField("confirmPassword",t("പുതിയ പാസ്‌വേഡ് വീണ്ടും","Confirm new password"),"","password",true)}<button class="btn">${t("സൂക്ഷിക്കുക","Save password")}</button><p id="passwordStatus" role="status" class="muted"></p></form>`;
 $("passwordForm").onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target),pw=String(f.get("newPassword")),confirm=String(f.get("confirmPassword")),btn=e.target.querySelector("button");if(pw.length<12||pw!==confirm){$("passwordStatus").textContent=t("കുറഞ്ഞത് 12 അക്ഷരങ്ങളും ഒരേ പാസ്‌വേഡും നൽകുക.","Use at least 12 characters and matching passwords.");return}btn.disabled=true;try{if(!recovering){const {error}=await cloud.auth.signInWithPassword({email:adminUser.email,password:String(f.get("currentPassword"))});if(error)throw error}const {error}=await cloud.auth.updateUser({password:pw});if(error)throw error;recovering=false;e.target.reset();$("passwordStatus").textContent=t("പാസ്‌വേഡ് മാറ്റി.","Password changed successfully.");}catch(e){$("passwordStatus").textContent=e.message}finally{btn.disabled=false}};
}
async function showBookings(c){
 c.innerHTML=`<h3>${t("ബുക്കിംഗ് അപേക്ഷകൾ","Booking Enquiries")}</h3><p class="muted">${t("ലോഡ് ചെയ്യുന്നു…","Loading…")}</p>`;
 const {data:rows,error}=await cloud.from("booking_enquiries").select("*").order("created_at",{ascending:false}).limit(200);
 if(activeTab!=="bookings"||!loggedIn)return;
 if(error){c.innerHTML="<p>"+esc(error.message)+"</p>";return}
 c.innerHTML=`<h3>${t("ബുക്കിംഗ് അപേക്ഷകൾ","Booking Enquiries")}</h3><p class="muted">${rows.length} ${t("അപേക്ഷകൾ","enquiries (latest 200)")}</p><button class="btn outline" id="refreshBookings">${t("പുതുക്കുക","Refresh")}</button>`+(rows.length?rows.map(r=>`<div class="card" style="padding:15px;margin-top:12px"><h3>${esc(r.temple)}</h3><p>${esc(r.place)} • ${esc(r.program_date)} ${esc(r.program_time||"")}</p><p>${esc(r.name)} • <a href="tel:${esc(r.phone.replace(/[^+0-9]/g,""))}">${esc(r.phone)}</a></p><p>${esc(r.notes)}</p><label>${t("സ്ഥിതി","Status")} <select data-booking-id="${esc(r.id)}">${["new","contacted","confirmed","closed"].map(v=>`<option value="${v}" ${r.status===v?"selected":""}>${v}</option>`).join("")}</select></label></div>`).join(""):`<p>${t("അപേക്ഷകൾ ഒന്നുമില്ല.","No enquiries yet.")}</p>`);
 $("refreshBookings").onclick=()=>showBookings(c);
 c.querySelectorAll("[data-booking-id]").forEach(el=>el.onchange=async()=>{el.disabled=true;const {error}=await cloud.from("booking_enquiries").update({status:el.value}).eq("id",el.dataset.bookingId);if(error)alert(error.message);await showBookings(c)});
}
document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>showTab(b.dataset.tab));
const config={
 programs:{media:true,label:["പരിപാടികൾ","Programs"],fields:[["title","പരിപാടിയുടെ പേര്","Program title",true],["place","സ്ഥലം / ക്ഷേത്രം","Venue / temple"],["description","വിവരണം","Description",false,true]],date:true},
 gallery:{media:true,label:["ഗാലറി","Gallery"],fields:[["title","ഫോട്ടോയുടെ പേര് (ഓപ്ഷണൽ)","Photo title (optional)",false]],url:true},
 videos:{label:["വീഡിയോകൾ","Videos"],fields:[["title","വീഡിയോയുടെ പേര്","Video title",true]],video:true},
 announcements:{label:["അറിയിപ്പുകൾ","Announcements"],fields:[["title","തലക്കെട്ട്","Title",true],["body","വിവരണം","Details",false,true]],date:true}
};
function inputField(name,label,value="",type="text",required=false,area=false){return `<div class="field"><label for="f_${name}">${esc(label)}</label>${area?`<textarea id="f_${name}" name="${name}" ${required?"required":""}>${esc(value)}</textarea>`:`<input id="f_${name}" name="${name}" type="${type}" value="${esc(value)}" ${required?"required":""}>`}</div>`}
function showWebsiteContent(c){
 const values=normalizeWebsiteContent(data.content);
 c.innerHTML=`<h3>${t("വെബ്സൈറ്റ് ഉള്ളടക്കം","Website Content")}</h3><p class="muted">${t("മലയാളത്തിലും ഇംഗ്ലീഷിലും ഉള്ളടക്കം തിരുത്തുക. ദർശനവും ദൗത്യവും പൂരിപ്പിച്ചാൽ About Us വിഭാഗത്തിൽ കാണും.","Edit content in Malayalam and English. Vision and Mission appear in About Us only when filled.")}</p>
 <form id="websiteContentForm" class="website-content-form">${WEBSITE_CONTENT_FIELDS.map(([key,ml,en,max,area,required])=>`<fieldset class="website-content-pair"><legend>${esc(t(ml,en))}${required?"":t(" (ഓപ്ഷണൽ)"," (optional)")}</legend><div class="formgrid">${inputField(key+"_ml","മലയാളം",values[key+"_ml"],"text",required,area)}${inputField(key+"_en","English",values[key+"_en"],"text",required,area)}</div></fieldset>`).join("")}<div class="actions"><button class="btn" type="submit">${t("ഉള്ളടക്കം സൂക്ഷിക്കുക","Save content")}</button><button class="btn outline" type="button" id="resetWebsiteContent">${t("പഴയ ഉള്ളടക്കം പുനഃസ്ഥാപിക്കുക","Restore default content")}</button></div><p id="contentSaveStatus" role="status" class="muted"></p></form>`;
 const form=$("websiteContentForm");
 for(const [key,ml,en,max] of WEBSITE_CONTENT_FIELDS)for(const language of ["ml","en"])form.elements.namedItem(key+"_"+language).maxLength=max;
 form.onsubmit=async e=>{
  e.preventDefault();
  const content={};const fields=new FormData(form);
  for(const [key,ml,en,max,area,required] of WEBSITE_CONTENT_FIELDS){
   const a=String(fields.get(key+"_ml")||"").trim(),b=String(fields.get(key+"_en")||"").trim();
   if((required&&(!a||!b))||Boolean(a)!==Boolean(b)||a.length>max||b.length>max){
    $("contentSaveStatus").textContent=t(ml+" രണ്ട് ഭാഷകളിലും ശരിയായി പൂരിപ്പിക്കുക.", "Complete "+en+" in both languages.");return;
   }
   content[key+"_ml"]=a;content[key+"_en"]=b;
  }
  const next=structuredClone(data);next.content=content;
  if(await save(next))$("contentSaveStatus").textContent=t("ഉള്ളടക്കം ക്ലൗഡിൽ സൂക്ഷിച്ചു.","Content saved. Changes are visible on all devices.");
 };
 $("resetWebsiteContent").onclick=async()=>{
  if(!confirm(t("വെബ്സൈറ്റ് വിവരണങ്ങൾ മാത്രം പഴയതുപോലെ പുനഃസ്ഥാപിക്കണോ?","Restore only the default website text?")))return;
  const next=structuredClone(data);next.content={...defaultWebsiteContent};
  if(await save(next)){showWebsiteContent(c);$("contentSaveStatus").textContent=t("പഴയ ഉള്ളടക്കം പുനഃസ്ഥാപിച്ചു.","Default content restored.");}
 };
}
function showTab(tab,index=-1){
 if(!loggedIn)return;activeTab=tab;document.querySelectorAll("[data-tab]").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab));const c=$("tabContent");
 if(tab==="bookings"){showBookings(c);return}if(tab==="password"){showPassword(c);return}if(tab==="content"){showWebsiteContent(c);return}if(tab==="leadership"){showLeadershipEditor(c);return}if(tab==="members"){showMembersEditor(c,index);return}if(tab==="branding"){showBranding(c);return}if(tab==="backup"){showBackup(c);return}
 if(tab==="settings"){
 c.innerHTML=`<h3>${t("ബന്ധപ്പെടാനുള്ള വിവരങ്ങൾ","Contact Settings")}</h3><form id="settingsForm">${inputField("advisorNameMl",t("മുഖ്യ ഉപദേഷ്ടാവ് (മലയാളം)","Chief Advisor (Malayalam)"),data.settings.advisorNameMl)}${inputField("advisorNameEn","Chief Advisor (English)",data.settings.advisorNameEn)}${inputField("advisorPhone",t("മുഖ്യ ഉപദേഷ്ടാവിന്റെ ഫോൺ (ഓപ്ഷണൽ)","Chief Advisor phone (optional)"),data.settings.advisorPhone,"tel")}${inputField("leaderNameMl",t("ടീം ലീഡർ (മലയാളം)","Team Leader (Malayalam)"),data.settings.leaderNameMl)}${inputField("leaderNameEn","Team Leader (English)",data.settings.leaderNameEn)}${inputField("leaderPhone",t("ടീം ലീഡറുടെ ഫോൺ","Team Leader phone"),data.settings.leaderPhone,"tel")}${inputField("coordinatorNameMl",t("കോർഡിനേറ്റർ (മലയാളം)","Coordinator (Malayalam)"),data.settings.coordinatorNameMl)}${inputField("coordinatorNameEn","Coordinator (English)",data.settings.coordinatorNameEn)}${inputField("phone",t("കോർഡിനേറ്ററുടെ ഫോൺ","Coordinator phone"),data.settings.phone,"tel")}${inputField("email",t("ഇമെയിൽ","Email"),data.settings.email,"email")}${inputField("whatsapp",t("WhatsApp നമ്പർ (രാജ്യ കോഡ് ഉൾപ്പെടെ, ഉദാ. 91…)","WhatsApp number (including country code, e.g. 91…)"),data.settings.whatsapp,"tel")}${inputField("facebook","Facebook URL",data.settings.facebook,"url")}${inputField("instagram","Instagram URL",data.settings.instagram,"url")}${inputField("youtube","YouTube URL",data.settings.youtube,"url")}<button class="btn">${t("സൂക്ഷിക്കുക","Save contact details")}</button></form>`;
 $("settingsForm").onsubmit=async e=>{e.preventDefault();let next=structuredClone(data);next.settings={...next.settings,...Object.fromEntries(new FormData(e.target))};if(["facebook","instagram","youtube"].some(k=>next.settings[k]&&!socialUrl(next.settings[k],k))){alert(t("ശരിയായ സോഷ്യൽ മീഡിയ ലിങ്ക് നൽകുക.","Enter valid social media URLs."));return}if(await save(next))alert(t("വിവരങ്ങൾ സൂക്ഷിച്ചു.","Contact details saved."))};return;
 }
 const cfg=config[tab];if(!cfg)return;
 const item=index>=0?data[tab][index]:{};
 c.innerHTML=`<h3>${esc(t(...cfg.label))}</h3><p class="muted">${t("രണ്ട് ഭാഷകളിലും വിവരങ്ങൾ ചേർക്കുക. പഴയ വിവരങ്ങളുടെ പരിഭാഷയും ഇവിടെ ചേർക്കാം.","Enter content in both languages. You can also add translations for existing items.")}</p><form id="itemForm" class="formgrid">${cfg.fields.map(([key,ml,en,req,area])=>inputField(key+"_ml",ml+" (മലയാളം)",fieldValue(item,key,"ml"),"text",req,area)+inputField(key+"_en",en+" (English)",fieldValue(item,key,"en"),"text",req,area)).join("")}${cfg.date?inputField("date",t("തീയതി","Date"),item.date,"date"):""}${cfg.media?mediaField("url",t("ചിത്രം / പോസ്റ്റർ","Image / poster"),item.url):""}${cfg.video?inputField("videoUrl",t("YouTube വീഡിയോ ലിങ്ക് / ഉൾപ്പെടുത്തിയ വീഡിയോ ID","YouTube video URL / embedded video ID"),item.videoUrl,"text",true):""}<div class="field full"><div class="actions"><button class="btn">${index<0?t("ചേർക്കുക","Add"):t("മാറ്റങ്ങൾ സൂക്ഷിക്കുക","Save changes")}</button> ${index>=0?`<button class="btn outline" type="button" id="cancelEdit">${t("റദ്ദാക്കുക","Cancel")}</button>`:""}</div></div></form><div class="admin-list">${data[tab].map((p,i)=>`<div class="admin-row"><span><b>${display(p,"title")||(tab==="gallery"?esc(t("ഫോട്ടോ","Photo")+" "+(i+1)):"")}</b><br><small class="muted">${display(p,"place")||esc(tab==="programs"?programDateText(p):(p.date||""))}</small></span><div class="actions"><button class="btn outline small" type="button" data-edit="${i}">${t("തിരുത്തുക","Edit")}</button><button class="btn small" type="button" data-delete="${i}">${t("നീക്കം ചെയ്യുക","Delete")}</button></div></div>`).join("")}</div>`;
 if($("cancelEdit"))$("cancelEdit").onclick=()=>showTab(tab);
 c.querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>{showTab(tab,Number(b.dataset.edit));$("itemForm").scrollIntoView({block:"nearest"})});
 c.querySelectorAll("[data-delete]").forEach(b=>b.onclick=async()=>{if(confirm(t("ഈ വിവരം നീക്കം ചെയ്യണോ?","Delete this item?"))){const next=structuredClone(data);next[tab].splice(Number(b.dataset.delete),1);if(await save(next))showTab(tab)}});
 $("itemForm").onsubmit=async e=>{e.preventDefault();const form=e.target;const values=Object.fromEntries(new FormData(form));for(const k of Object.keys(values))values[k]=values[k].trim();if(tab!=="gallery"&&(!values.title_ml||!values.title_en)){alert(t("രണ്ട് ഭാഷകളിലും പേര് നൽകുക.","Enter a title in both languages."));return}for(const [key] of cfg.fields){if(Boolean(values[key+"_ml"])!==Boolean(values[key+"_en"])){alert(t("വിവരങ്ങൾ രണ്ട് ഭാഷകളിലും നൽകുക.","Please complete both language fields for each detail."));return}}if(cfg.video&&!videoUrl(values.videoUrl)){alert(t("ശരിയായ YouTube വീഡിയോ ലിങ്ക് നൽകുക.","Enter a valid YouTube video URL."));return}if(values.url&&!imageUrl(values.url)){alert(t("ശരിയായ ചിത്ര ലിങ്ക് നൽകുക.","Enter a valid image URL."));return}if(cfg.media){try{values.url=await chosenMedia("url",item.url||"")}catch(err){alert(err.message);return}}const next=structuredClone(data);const record={...item,...values};for(const [key] of cfg.fields)record[key]=values[key+"_ml"];if(index<0)next[tab].unshift(record);else next[tab][index]=record;if(await save(next))showTab(tab)};
}
function safeHttp(value){try{const u=new URL(value);return ["http:","https:"].includes(u.protocol)&&!u.username&&!u.password?u:""}catch{return ""}}
function socialUrl(value,kind){const u=safeHttp(value);if(!u)return "";let hosts={facebook:["facebook.com","fb.com","fb.me"],instagram:["instagram.com"],youtube:["youtube.com","youtu.be"]}[kind]||[];return hosts.some(h=>u.hostname===h||u.hostname.endsWith("."+h))?u.href:""}
function videoUrl(value){if(value===EMBEDDED_VIDEO_ID)return value;const u=safeHttp(value);if(!u)return "";const h=u.hostname.replace(/^www\./,"");let id=h==="youtu.be"?u.pathname.slice(1).split("/")[0]:["youtube.com","m.youtube.com"].includes(h)?(u.pathname==="/watch"?u.searchParams.get("v"):u.pathname.match(/^\/(shorts|live|embed)\/([^/]+)/)?.[2]):"";return /^[\w-]{11}$/.test(id||"")?"https://www.youtube.com/watch?v="+id:""}
function mediaField(key,label,existing){
 const src=imageUrl(existing||"");
 return `<div class="field media-field full"><label for="upload_${key}">${esc(label)}</label>${src?`<img class="media-preview" src="${esc(src)}" alt="">`:""}<input type="file" id="upload_${key}" accept="image/jpeg,image/png,image/webp,image/gif"><label for="link_${key}">${t("അല്ലെങ്കിൽ ചിത്രത്തിന്റെ ലിങ്ക്","Or use an image URL")}</label><input id="link_${key}" type="url" placeholder="https://..." value="${esc(safeHttp(existing)?.href||"")}"><label><input style="width:auto" type="checkbox" id="clear_${key}"> ${["logo","banner"].includes(key)?t("ഒറിജിനൽ ചിത്രം ഉപയോഗിക്കുക","Use original image"):t("നിലവിലെ ചിത്രം നീക്കുക","Remove current image")}</label></div>`
}
function compressUpload(file){
 return new Promise((resolve,reject)=>{
 if(!file||!["image/jpeg","image/png","image/webp","image/gif"].includes(file.type)||file.size>15*1024*1024){reject(Error(t("15 MB-ൽ താഴെയുള്ള JPG, PNG, WebP അല്ലെങ്കിൽ GIF തിരഞ്ഞെടുക്കുക.","Choose a JPG, PNG, WebP or GIF under 15 MB.")));return}
 const url=URL.createObjectURL(file),img=new Image();
 const fail=()=>{URL.revokeObjectURL(url);reject(Error(t("ചിത്രം വായിക്കാനായില്ല.","Unable to read image.")))};
 img.onerror=fail;img.onload=()=>{try{const scale=Math.min(1,1600/Math.max(img.width,img.height)),canvas=document.createElement("canvas");canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));const ctx=canvas.getContext("2d");ctx.drawImage(img,0,0,canvas.width,canvas.height);let encoded=canvas.toDataURL("image/webp",.82);if(encoded.length>700000)encoded=canvas.toDataURL("image/webp",.60);if(encoded.length>1000000)throw Error("Image is too large after compression.");URL.revokeObjectURL(url);resolve(encoded)}catch(e){fail()}};img.src=url;
 })
}
async function chosenMedia(key,existing){
 const file=$("upload_"+key)?.files?.[0],link=$("link_"+key)?.value.trim(),clear=$("clear_"+key)?.checked;
 if(file)return compressUpload(file);
 if(clear)return ["logo","banner"].includes(key)?"asset:"+key:"";
 if(link){const u=safeHttp(link);if(!u)throw Error(t("ശരിയായ ചിത്ര ലിങ്ക് നൽകുക.","Enter a valid HTTP(S) image URL."));return u.href}
 return existing||"";
}
function showMembersEditor(c,index=-1){
 if(!loggedIn||!adminUser)return;
 const member=data.members[index]||{name:"",photo:""};
 c.innerHTML=`<h3>${t("നമ്മുടെ അംഗങ്ങൾ","Team Members")}</h3><form id="teamMemberForm" class="formgrid">${inputField("memberName",t("അംഗത്തിന്റെ പേര്","Member name"),member.name,"text",true)}${mediaField("memberPhoto",t("ഫോട്ടോ (പിന്നീട് ചേർക്കാം)","Photo (optional)"),member.photo)}<div class="field full"><div class="actions"><button class="btn" type="submit">${index<0?t("അംഗത്തെ ചേർക്കുക","Add member"):t("മാറ്റങ്ങൾ സൂക്ഷിക്കുക","Save changes")}</button>${index>=0?`<button class="btn outline" type="button" id="cancelMemberEdit">${t("റദ്ദാക്കുക","Cancel")}</button>`:""}</div></div></form><div class="admin-list">${data.members.map((m,i)=>`<div class="admin-row"><span class="team-admin-person">${m.photo?`<img class="team-admin-thumb" src="${esc(imageUrl(m.photo))}" alt="" loading="lazy">`:""}<b>${esc(m.name)}</b></span><div class="actions"><button type="button" class="btn outline small" data-member-edit="${i}">${t("തിരുത്തുക","Edit")}</button><button type="button" class="btn small" data-member-delete="${i}">${t("നീക്കം ചെയ്യുക","Delete")}</button></div></div>`).join("")}</div>`;
 const form=$("teamMemberForm"),submit=form.querySelector('button[type="submit"]');
 form.elements.memberName.maxLength=120;
 $("cancelMemberEdit")?.addEventListener("click",()=>showTab("members"));
 c.querySelectorAll("[data-member-edit]").forEach(b=>b.onclick=()=>{showTab("members",Number(b.dataset.memberEdit));$("teamMemberForm").scrollIntoView({block:"nearest"})});
 c.querySelectorAll("[data-member-delete]").forEach(b=>b.onclick=async()=>{
  if(!confirm(t("ഈ അംഗത്തെ നീക്കം ചെയ്യണോ?","Delete this member?")))return;
  b.disabled=true;
  try{const next=structuredClone(data);next.members.splice(Number(b.dataset.memberDelete),1);if(await save(next))showTab("members")}finally{b.disabled=false}
 });
 form.onsubmit=async e=>{
  e.preventDefault();if(submit.disabled)return;
  const name=form.elements.memberName.value.trim();
  if(!name||name.length>120){alert(t("അംഗത്തിന്റെ പേര് നൽകുക.","Enter a member name."));return}
  submit.disabled=true;
  try{
   const photo=await chosenMedia("memberPhoto",member.photo);
   if(photo&&!isMemberPhoto(photo))throw Error(t("ശരിയായ ചിത്രം നൽകുക.","Choose a valid photo."));
   const next=structuredClone(data),record={name,photo};
   if(index<0)next.members.push(record);else next.members[index]=record;
   if(await save(next))showTab("members");
  }catch(err){alert(err.message)}finally{submit.disabled=false}
 };
}
function showLeadershipEditor(c){
 c.innerHTML=`<h3>${t("നേതൃത്വനിരയുടെ ചിത്രങ്ങൾ","Leadership photos")}</h3><p class="muted">${t("ഫോട്ടോ മാറ്റാം. പേരും ഫോൺ നമ്പറും ബന്ധപ്പെടാനുള്ള വിവരങ്ങൾ എന്ന വിഭാഗത്തിൽ തിരുത്താം.","Replace profile photos here. Edit names and phone numbers in Contact Settings.")}</p><form id="leadershipForm">${LEADERSHIP_ROLES.map(([role,ml,en])=>mediaField(role+"Photo",t(ml,en),data.settings[role+"Photo"])).join("")}<div class="actions"><button class="btn" type="submit">${t("ചിത്രങ്ങൾ സൂക്ഷിക്കുക","Save photos")}</button><button class="btn outline" type="button" id="resetLeadership">${t("ആദ്യത്തെ ചിത്രങ്ങൾ","Restore original photos")}</button></div></form>`;
 const form=$("leadershipForm");
 form.onsubmit=async e=>{
  e.preventDefault();
  const submit=form.querySelector('button[type="submit"]');submit.disabled=true;
  try{const next=structuredClone(data);for(const [role] of LEADERSHIP_ROLES){const key=role+"Photo";next.settings[key]=await chosenMedia(key,data.settings[key]);}if(await save(next))showTab("leadership");}
  catch(err){alert(err.message);}
  finally{submit.disabled=false;}
 };
 $("resetLeadership").onclick=async()=>{if(!confirm(t("നൽകിയ ആദ്യത്തെ ഫോട്ടോകൾ പുനഃസ്ഥാപിക്കണോ?","Restore the original leadership photos?")))return;const next=structuredClone(data);for(const [role] of LEADERSHIP_ROLES)next.settings[role+"Photo"]="asset:leadership-"+role;if(await save(next))showTab("leadership");};
}
function showBranding(c){
 c.innerHTML=`<h3>${t("ലോഗോയും ബാനറും","Logo & banner")}</h3><p class="muted">${t("ചിത്രങ്ങൾ മാറ്റി സൂക്ഷിക്കാം. ഫയലുകൾ ക്ലൗഡിൽ സൂക്ഷിക്കും.","Replace these images from your computer. Changes are saved in the cloud.")}</p><form id="brandForm">${mediaField("logo",t("ലോഗോ","Logo"),data.settings.logo)}${mediaField("banner",t("ഹോം ബാനർ","Home banner"),data.settings.banner)}<button class="btn">${t("സൂക്ഷിക്കുക","Save")}</button> <button type="button" class="btn outline" id="resetBrand">${t("പഴയ ചിത്രങ്ങൾ","Restore original images")}</button></form>`;
 $("brandForm").onsubmit=async e=>{e.preventDefault();try{const next=structuredClone(data);next.settings.logo=await chosenMedia("logo",data.settings.logo);next.settings.banner=await chosenMedia("banner",data.settings.banner);if(await save(next))showTab("branding")}catch(e){alert(e.message)}};
 $("resetBrand").onclick=async()=>{const next=structuredClone(data);next.settings.logo="asset:logo";next.settings.banner="asset:banner";if(await save(next))showTab("branding")};
}
function validBackup(obj){
 if(!obj||typeof obj!=="object"||Array.isArray(obj))throw Error("Invalid backup");
 const next=structuredClone(defaultData);
 next.members=normalizeMembers(obj.members);
 next.content=normalizeWebsiteContent(obj.content);if(!obj.phase14homeDescription)migrateHomeDescription(next.content);next.phase14homeDescription=true;if(!obj.phase15aboutDescription)migrateAboutDescription(next.content);next.phase15aboutDescription=true;if(!obj.phase16aboutUpdate)applyAboutDescriptionUpdate(next.content);next.phase16aboutUpdate=true;
 for(const k of ["programs","gallery","announcements","videos"]){if(k==="videos"&&obj[k]===undefined)continue;if(!Array.isArray(obj[k])||obj[k].some(x=>!x||typeof x!=="object"||Array.isArray(x)))throw Error("Invalid backup: "+k);next[k]=obj[k].map(x=>{const r={};for(const key of ["title","title_ml","title_en","place","place_ml","place_en","description","description_ml","description_en","body","body_ml","body_en","date","date_month","date_label_ml","date_label_en","url","videoUrl"])if(typeof x[key]==="string")r[key]=x[key];return r})}
 if(!obj.settings||typeof obj.settings!=="object")throw Error("Invalid settings");
 for(const k of Object.keys(next.settings))if(typeof obj.settings[k]==="string")next.settings[k]=obj.settings[k];if(!obj.phase17leaderPhoto)next.settings.leaderPhoto="asset:leadership-leader";next.phase17leaderPhoto=true;if(!obj.phase18coordinatorPhoto)next.settings.coordinatorPhoto="asset:leadership-coordinator";next.phase18coordinatorPhoto=true;
 if(!obj.phase4video&&!next.videos.some(v=>v.videoUrl===EMBEDDED_VIDEO_ID))next.videos.unshift(structuredClone(embeddedVideo));if(!obj.phase5photos)mergeEmbeddedPhotos(next.gallery);if(!obj.phase6photo)insertSecondGalleryPhoto(next.gallery);if(!obj.phase7photo)insertFourthGalleryPhoto(next.gallery);if(!obj.phase8programs)next.programs=mergeHistoricalPrograms(next.programs);if(!obj.phase11upcoming)next.programs=mergeUpcomingProgram(next.programs);next.phase11upcoming=true;if(!obj.phase12memunda)next.programs=mergeMemundaProgram(next.programs);next.phase12memunda=true;if(!obj.phase13venues)updateUpcomingPlaces(next.programs);next.phase13venues=true;correctKurunthodiDate(next.programs);clearPlaceholderPhotoTitles(next.gallery);next.phase3=true;next.phase4video=true;next.phase5photos=true;next.phase6photo=true;next.phase7photo=true;next.phase8programs=true;if(!obj.phase9contacts)next.settings={...next.settings,...providedContacts};next.phase9contacts=true;if(!obj.phase10advisor&&!next.settings.advisorPhone)next.settings.advisorPhone=providedContacts.advisorPhone;next.phase10advisor=true;correctAdvisorName(next.settings);return next
}
function showBackup(c){
 c.innerHTML=`<h3>${t("ബാക്കപ്പും പുനഃസ്ഥാപനവും","Backup & restore")}</h3><p class="muted">${t("ചിത്രങ്ങൾ ഉൾപ്പെടെയുള്ള പ്രാദേശിക വിവരങ്ങൾ JSON ആയി സൂക്ഷിക്കാം. പുനഃസ്ഥാപിക്കുമ്പോൾ നിലവിലെ വിവരങ്ങൾ മാറ്റിവയ്ക്കും.","Download local content and uploaded images as JSON. Restoring replaces current content.")}</p><button class="btn" id="exportData">${t("ബാക്കപ്പ് ഡൗൺലോഡ്","Download backup")}</button><div class="field"><label for="restoreFile">${t("ബാക്കപ്പ് ഫയൽ തിരഞ്ഞെടുക്കുക","Choose backup file")}</label><input id="restoreFile" type="file" accept=".json,application/json"></div><button class="btn outline" id="restoreData">${t("പുനഃസ്ഥാപിക്കുക","Restore backup")}</button>`;
 $("exportData").onclick=()=>{const blob=new Blob([JSON.stringify({schema:"saraswatheeyam",version:3,data},null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="saraswatheeyam-backup-"+new Date().toISOString().slice(0,10)+".json";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)};
 $("restoreData").onclick=async()=>{const f=$("restoreFile").files[0];if(!f){alert(t("ഫയൽ തിരഞ്ഞെടുക്കുക.","Choose a file."));return}try{if(f.size>12*1024*1024)throw Error("Backup exceeds 12 MB");const input=JSON.parse(await f.text()),next=validBackup(input.schema==="saraswatheeyam"?input.data:input);if(confirm(t("നിലവിലെ വിവരങ്ങൾ മാറ്റിവയ്ക്കണോ?","Replace all current website content with this backup?"))&&await save(next)){showTab("backup");alert(t("പുനഃസ്ഥാപിച്ചു.","Backup restored."))}}catch(e){alert(t("ബാക്കപ്പ് ഫയൽ ശരിയല്ല: ","Invalid backup: ")+e.message)}};
}
function embeddedVideoSource(){return "./performance.mp4";}
function embeddedVideoCard(v){
 return `<article class="card video-card embedded-video"><video controls playsinline preload="none" data-embedded data-poster="${esc(VIDEO_POSTER)}" aria-label="${esc(fieldValue(v,"title",lang))}">${t("നിങ്ങളുടെ ബ്രൗസർ വീഡിയോ പ്ലേബാക്ക് പിന്തുണയ്ക്കുന്നില്ല.","Your browser does not support video playback.")}</video><h3>${display(v,"title")}</h3><p class="muted">${t("വീഡിയോ • 2 മിനിറ്റ് 33 സെക്കൻഡ്","Video • 2 min 33 sec")}</p></article>`;
}
function installPhase3(){
 const oldRender=renderAll;
 renderAll=()=>{
 oldRender();
 const logo=imageUrl(data.settings.logo),banner=imageUrl(data.settings.banner);
 $("brandLogo").src=logo||ASSETS.logo;$("homeBanner").src=banner||ASSETS.banner;$("aboutPhoto").src=ASSETS.photo;
 $("programList").querySelectorAll(".event-cover").forEach((el,i)=>{
 const p=data.programs[Number(el.closest(".event-card").dataset.programIndex)];const custom=imageUrl(p?.url);
 const names=[p?.title,p?.title_ml,p?.title_en].filter(Boolean).map(x=>String(x).trim().toLowerCase());
 const match=historicalPrograms.findIndex(event=>names.includes(event.title_ml.trim().toLowerCase())||names.includes(event.title_en.trim().toLowerCase()));
 const upcomingImage=isMemundaProgram(p)?imageUrl("asset:program-temple-naga"):(isNewUpcomingProgram(p)?imageUrl("asset:program-temple-swami"):"");
 const illustrative=!custom&&(match>=0||Boolean(upcomingImage));
 const url=custom||upcomingImage||(match>=0?imageUrl("asset:program-temple-"+(match+1)):"");
 if(url){
  if(illustrative){
   el.classList.add("illustrative-cover");
   el.innerHTML=`<img loading="lazy" decoding="async" src="${esc(url)}" alt="${t("കേരളീയ ക്ഷേത്രത്തിന്റെ മാതൃകാചിത്രം","Illustrative Kerala temple image")}">`;
  }else el.innerHTML=`<img loading="lazy" decoding="async" src="${esc(url)}" alt="${esc(fieldValue(p,"title",lang))}">`;
 }
 });
 $("socialLinks").innerHTML=["facebook","instagram","youtube"].map(k=>{const url=socialUrl(data.settings[k],k);return url?`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${{facebook:"Facebook",instagram:"Instagram",youtube:"YouTube"}[k]}</a>`:""}).join("");
 $("videoList").innerHTML=data.videos.length?data.videos.map(v=>{const url=videoUrl(v.videoUrl);return url===EMBEDDED_VIDEO_ID?embeddedVideoCard(v):`<article class="card video-card"><div class="video-frame">▶</div><h3>${display(v,"title")}</h3>${url?`<a class="btn" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${t("YouTube-ൽ കാണുക","Watch on YouTube")}</a>`:""}</article>`}).join(""):`<p class="muted">${t("വീഡിയോകൾ ഉടൻ ചേർക്കുന്നതാണ്.","Videos will be added soon.")}</p>`;
 $("videoList").querySelectorAll("video[data-embedded]").forEach(v=>{
   v.src=embeddedVideoSource();
   const showPoster=()=>{if(v.dataset.poster){v.poster=v.dataset.poster;delete v.dataset.poster;}};
   if("IntersectionObserver" in window){
    const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){showPoster();observer.disconnect();}},{rootMargin:"300px"});
    observer.observe(v);
   }else showPoster();
  });
 };
}

function updateOffset(){document.documentElement.style.setProperty("--nav-offset",(document.querySelector(".nav").getBoundingClientRect().height+12)+"px")}
window.addEventListener("resize",updateOffset);if("ResizeObserver" in window)new ResizeObserver(updateOffset).observe(document.querySelector(".nav"));
$("bookingForm").onsubmit=async e=>{
 e.preventDefault();
 const values={};for(const key of ["temple","place","date","time","name","phone","notes"])values[key]=String(new FormData(e.target).get(key)||"").trim();
 const status=$("bookingStatus"),wa=bookingNumber();
 if(!cloud){status.textContent=t("ക്ലൗഡ് കണക്ഷൻ ലഭ്യമല്ല.","Cloud connection unavailable.");return;}
 if(!values.temple||!values.place||!values.name||!values.date){status.textContent=t("ആവശ്യമായ വിവരങ്ങൾ പൂരിപ്പിക്കുക.","Please complete all required fields.");return;}
 if(values.date<bookingToday()){status.textContent=t("ഇന്നോ ഭാവിയിലോ ഉള്ള തീയതി തിരഞ്ഞെടുക്കുക.","Choose today or a future date.");return;}
 if(!/^[+0-9 ()-]{7,24}$/.test(values.phone)||values.phone.replace(/\D/g,"").length<7||values.phone.replace(/\D/g,"").length>15){status.textContent=t("ശരിയായ ഫോൺ നമ്പർ നൽകുക.","Enter a valid phone number.");return;}
 const btn=$("bookingSubmit");btn.disabled=true;
 try{const {error}=await cloud.from("booking_enquiries").insert({temple:values.temple,place:values.place,program_date:values.date,program_time:values.time||null,name:values.name,phone:values.phone,notes:values.notes});if(error)throw error;status.textContent=t("അപേക്ഷ ലഭിച്ചു. കോർഡിനേറ്റർ ബന്ധപ്പെടും.","Enquiry received. The coordinator will contact you.");e.target.reset();if(wa){const a=document.createElement("a");a.href="https://wa.me/"+wa+"?text="+encodeURIComponent(bookingMessage(values,lang));a.target="_blank";a.rel="noopener noreferrer";a.textContent=t("WhatsApp വഴിയും ബന്ധപ്പെടാം","Also contact on WhatsApp");a.style.color="#fff";status.append(document.createElement("br"),a)}}catch(err){status.textContent=t("അപേക്ഷ അയയ്ക്കാനായില്ല. വീണ്ടും ശ്രമിക്കുക.","Enquiry not saved. Please try again.");console.warn(err)}finally{btn.disabled=false}

};
installPhase3();
applyLanguage();
installGalleryOnDemand();
initCloud();

