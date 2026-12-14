'use strict';
// No forms post to a server. Only explicit contact links open another app.
const CONTACT = {wa:'8801938692282',tel:'+880 1938-692282',mail:'faiyaz.fahim.ff@gmail.com'};
const off = {
 ucas:'https://www.ucas.com/applying/applying-to-university/dates-and-deadlines-for-uni-applications',
 pg:'https://study-uk.britishcouncil.org/plan-studies/apply/postgraduate',
 visas:'https://www.gov.uk/student-visa',
 visaDocs:'https://www.gov.uk/student-visa/documents-you-must-provide',
 advice:'https://www.gov.uk/find-an-immigration-adviser',
 study:'https://study-uk.britishcouncil.org/'
};
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const pop=$('#pop'), main=$('#content');
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const courses=universities.flatMap((u,i)=>u.courses.map(c=>({...c,idx:i,uni:u.name,city:u.city,entry:u.entry})));
const cities=[...new Set(universities.map(u=>u.city))].sort();
const levels={ug:['Undergraduate','স্নাতক'],pg:['Postgraduate','স্নাতকোত্তর']};
const subjects={c:['Computing & data','কম্পিউটিং ও ডেটা'],b:['Business & economics','ব্যবসা ও অর্থনীতি'],e:['Engineering','প্রকৌশল'],l:['Law','আইন'],h:['Public health','জনস্বাস্থ্য'],d:['Education','শিক্ষা']};
const qualifications={hsc:['HSC','এইচএসসি'],al:['A levels / IB','এ লেভেল / আইবি'],ba:['Bachelor’s degree','স্নাতক ডিগ্রি'],oth:['Other / in progress','অন্যান্য / অধ্যয়নরত']};
const english={none:['Not taken yet','এখনও পরীক্ষা দিইনি'],book:['Preparing / test booked','প্রস্তুতি নিচ্ছি / পরীক্ষা বুক করেছি'],test:['I have a result','ফলাফল পেয়েছি'],other:['Other evidence','বিকল্প প্রমাণ আছে']};
const years={'2027':['2027 entry','২০২৭ শিক্ষাবর্ষ'],'2028':['2028 entry','২০২৮ শিক্ষাবর্ষ'],later:['Later / unsure','পরে / নিশ্চিত নই']};
const storeKey='tp-edu-student-v1';
let saved=[],funds=[],done=[],profile=null,bn=false,canSave=true,filter={},view='home',grantFilter='',toastTimer;
const t=(en,bd)=>bn?bd:en;
const nameOf=(map,k)=>map[k]?t(...map[k]):'';
const locale=()=>bn?'bn-BD':'en-GB';
const count=n=>Number(n).toLocaleString(locale());
const savedItems=()=>saved.map(id=>courses.find(c=>c.id===id)).filter(Boolean);
try{
 const a=JSON.parse(localStorage.getItem(storeKey)||'{}');
 if(Array.isArray(a.s))saved=[...new Set(a.s.filter(id=>courses.some(c=>c.id===id)))];
 if(Array.isArray(a.f))funds=[...new Set(a.f.filter(x=>Number.isInteger(x)&&funding[x]))];
 if(Array.isArray(a.d))done=[...new Set(a.d.filter(x=>Number.isInteger(x)&&x>=0&&x<7))];
 if(a.p&&[[levels,'level'],[subjects,'subject'],[qualifications,'qual'],[english,'eng'],[years,'year']].every(([map,key])=>typeof a.p[key]==='string'&&Object.hasOwn(map,a.p[key])))profile=a.p;
 bn=a.bn===true;
}catch{canSave=false}
function persist(){
 try{localStorage.setItem(storeKey,JSON.stringify({bn,s:saved,f:funds,d:done,p:profile}));canSave=true}catch{canSave=false}
}
function notice(msg){
 const toast=$('#toast');toast.textContent=msg;toast.classList.add('up');
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('up'),3000)
}
const external=(url,txt,cls='link')=>`<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${txt}${icon('external',16)}</a>`;
const bookButton=(label=t('Book a consultation','পরামর্শ নিন'),cls='btn primary')=>`<button class="${cls}" data-act="contact">${label}${icon('arrow')}</button>`;
const wa=(msg)=>'https://wa.me/'+CONTACT.wa+'?text='+encodeURIComponent(msg);
const chat=()=>wa(t('Hello Thames Padma Education, I would like to discuss studying in the UK from Bangladesh.','আসসালামু আলাইকুম। বাংলাদেশ থেকে যুক্তরাজ্যে পড়াশোনার বিষয়ে জানতে চাই।'));
const chatButton=()=>`<a class="btn whatsapp" href="${chat()}" target="_blank" rel="noopener noreferrer">${icon('wa',22)}${t('WhatsApp us','হোয়াটসঅ্যাপ')}</a>`;
const nav=(id,label)=>`<a href="#${id}" ${view===id?'aria-current="page"':''}>${label}</a>`;
const note=txt=>`<div class="note">${icon('info',18)}<span>${txt}</span></div>`;
const options=(obj,sel='',initial='')=>(initial?`<option value="">${initial}</option>`:'')+Object.keys(obj).map(k=>`<option value="${esc(k)}" ${String(sel)===k?'selected':''}>${esc(Array.isArray(obj[k])?t(...obj[k]):obj[k])}</option>`).join('');
const cityMap=Object.fromEntries(cities.map(c=>[c,c]));
function header(){
 const links=nav('home',t('Home','হোম'))+nav('services',t('Services','সেবা'))+nav('courses',t('Courses','কোর্স'))+nav('scholarships',t('Scholarships','বৃত্তি'));
 const more=`<a href="#budget">${icon('calc')}${t('Cost calculator','খরচের হিসাব')}</a><button data-act="profile">${icon('list')}${t('Study assessment','স্টাডি অ্যাসেসমেন্ট')}</button><a href="#guide">${icon('book')}${t('Application guide','আবেদন নির্দেশিকা')}</a><a href="#faq">${icon('message')}${t('Common questions','সাধারণ প্রশ্ন')}</a><a href="#about">${icon('info')}${t('About us','আমাদের সম্পর্কে')}</a><button data-act="contact">${icon('cal')}${t('Contact us','যোগাযোগ')}</button>`;
 $('#bar').innerHTML=`<div class="wrap headrow">${brand}<nav aria-label="${t('Main','প্রধান')}" id="navigation">${links}<div class="drop"><button data-act="resources" aria-expanded="false" aria-controls="reslist">${t('Resources','রিসোর্স')}${icon('down',15)}</button><div class="menulist" id="reslist" hidden>${more}</div></div></nav>
 <div class="tools"><button class="lang" data-act="lang" lang="${bn?'en':'bn'}" aria-label="${t('বাংলা','English')}">${icon('globe',18)}${bn?'EN':'বাংলা'}</button><a href="#plan" class="btn small navy myplan">${icon('mark',17)}${t('My plan','আমার প্ল্যান')}<b id="pcount" hidden></b></a><button class="burger" data-act="mobile" aria-label="${t('Menu','মেনু')}" aria-expanded="false" aria-controls="mobile">${icon('menu',25)}</button></div>
 <div id="mobile" hidden>${links}${more}</div></div>`;
 updateCount()
}
function updateCount(){const n=saved.length+funds.length;$('#pcount').textContent=count(n);$('#pcount').hidden=!n}
function footer(){
 $('#foot').innerHTML=`<div class="wrap"><div class="footergrid"><div>${brand}<p>${t('Independent UK study guidance for students in Bangladesh.','বাংলাদেশি শিক্ষার্থীদের জন্য যুক্তরাজ্যে উচ্চশিক্ষার স্বাধীন পরামর্শ সেবা।')}</p><span class="location">${icon('pin',16)}${t('Savar, Dhaka, Bangladesh','সাভার, ঢাকা, বাংলাদেশ')}</span></div>
 <div><strong>${t('Explore','খুঁজুন')}</strong>${nav('courses',t('Course finder','কোর্স খুঁজুন'))}${nav('scholarships',t('Scholarships','বৃত্তি'))}${nav('budget',t('Cost calculator','খরচের হিসাব'))}${nav('plan',t('My plan','আমার প্ল্যান'))}</div>
 <div><strong>${t('Guidance','সহায়তা')}</strong>${nav('services',t('Our services','আমাদের সেবা'))}${nav('guide',t('How to apply','আবেদন প্রক্রিয়া'))}${nav('faq',t('FAQs','সাধারণ প্রশ্ন'))}${nav('about',t('About us','আমাদের সম্পর্কে'))}</div>
 <div><strong>${t('Get in touch','যোগাযোগ')}</strong><a href="${chat()}" target="_blank" rel="noopener noreferrer">${icon('wa',18)}${CONTACT.tel}</a><a href="mailto:${CONTACT.mail}">${icon('mail',18)}${CONTACT.mail}</a><button data-act="contact">${t('Request a consultation','পরামর্শের অনুরোধ করুন')}${icon('arrow',16)}</button></div></div>
 <div class="bottom"><span>© ${new Date().getFullYear()} Thames Padma Education</span><button data-act="privacy">${t('Privacy & disclosures','গোপনীয়তা ও ঘোষণা')}</button></div></div>`
}
function finder(f={}) {
 const sel=(key,symbol,label,obj,base)=>`<div class="pick">${icon(symbol,26)}<div><label for="filter-${key}">${label}</label><span class="choice" aria-hidden="true">${esc(Array.isArray(obj[f[key]])?t(...obj[f[key]]):obj[f[key]]||base)}</span><select name="${key}" id="filter-${key}">${options(obj,f[key],base)}</select></div>${icon('down',17)}</div>`;
 return `<form class="finder" id="finder" aria-label="${t('Course finder','কোর্স অনুসন্ধান')}">
 ${sel('level','grad',t('Study level','শিক্ষার স্তর'),levels,t('All levels','সব স্তর'))}
 ${sel('subject','book',t('Subject area','বিষয়'),subjects,t('All subjects','সব বিষয়'))}
 ${sel('city','pin',t('Preferred city','পছন্দের শহর'),cityMap,t('All UK cities','সব শহর'))}
 <button class="btn navy" type="submit">${icon('search',21)}${t('Search courses','কোর্স খুঁজুন')}</button></form>`
}

function services(){
 const offers=[
 [t('Course selection','কোর্স নির্বাচন'),t('Compare UK degrees by subject, city and entry requirements.','বিষয়, শহর ও ভর্তির যোগ্যতা অনুযায়ী ডিগ্রি তুলনা করুন।'),'#courses'],
 [t('Application support','আবেদন সহায়তা'),t('Organise transcripts, references and your personal statement.','নম্বরপত্র, রেফারেন্স ও ব্যক্তিগত বিবৃতি গুছিয়ে নিন।'),'#guide'],
 [t('Scholarship guidance','বৃত্তির পরামর্শ'),t('Explore funding options and check deadlines before you apply.','আবেদনের আগে বৃত্তির সুযোগ ও শেষ তারিখ দেখে নিন।'),'#scholarships'],
 [t('Pre-departure support','যাত্রার প্রস্তুতি'),t('Plan accommodation, travel and your first days in the UK.','যুক্তরাজ্যে বাসস্থান, ভ্রমণ ও প্রথম কয়েক দিনের পরিকল্পনা করুন।'),'#guide?stage=arrival']
 ];
 return `<section class="wrap section" id="services"><div class="rowtitle"><div><div class="kicker">${t('Our services','আমাদের সেবা')}</div><h2>${t('Support at every step','প্রতিটি ধাপে আপনার পাশে')}</h2></div><a class="link" href="#about">${t('About Thames Padma','থেমস পদ্মা সম্পর্কে')}${icon('arrow',19)}</a></div>
 <div class="cards">${offers.map(([title,txt,url],i)=>`<a href="${url}" class="service tone${i}">${illustration(i)}<span class="corner">${icon('arrow',21)}</span><h3>${title}</h3><p>${txt}</p></a>`).join('')}</div></section>`
}
function banner(){
 return `<section class="wrap call"><div><h2>${t('Talk through your options','আপনার পরিকল্পনা নিয়ে কথা বলুন')}</h2><p>${t('Send us your questions in English or Bangla. We’ll arrange a time to talk.','বাংলা বা ইংরেজিতে আপনার প্রশ্ন পাঠান। কথা বলার সময় আমরা জানিয়ে দেব।')}</p></div>${bookButton(t('Request a consultation','পরামর্শ নিন'),'btn white')}</section>`
}
function home(){
 return `<section class="hero"><div class="scenery"><img src="assets/london-student.jpg" fetchpriority="high" alt="" width="1536" height="1024"></div><div class="wrap hero-inner">${airPath}
 <div class="intro"><div class="route">${flagBD}${t('Bangladesh','বাংলাদেশ')}<span class="dash">${icon('arrow',19)}</span>${flagUK}${t('United Kingdom','যুক্তরাজ্য')}</div>
 <h1>${t('Study in the UK','যুক্তরাজ্যে পড়াশোনা')}<br>${t('with ','')}<em>${t('confidence','আত্মবিশ্বাসের সাথে')}${underline}</em>${bn?'':'<span>.</span>'}</h1>
 <p>${t('Personalised guidance for Bangladeshi students, from choosing the right course to preparing for life in the UK.','পছন্দের কোর্স বেছে নেওয়া থেকে যুক্তরাজ্যে নতুন জীবনের প্রস্তুতি পর্যন্ত বাংলাদেশি শিক্ষার্থীদের জন্য ব্যক্তিগত পরামর্শ।')}</p>
 <div class="actions">${bookButton()}${chatButton()}</div></div>
 </div></section><div class="wrap searchHome">${finder()}</div>
 ${services()}
 <section class="toolsection"><div class="wrap"><div class="kicker">${t('Student tools','শিক্ষার্থীদের জন্য')}</div><h2>${t('Make your own study plan','নিজের পরিকল্পনা তৈরি করুন')}</h2><div class="toolcards">
 <button data-act="profile"><span class="tile">${icon('list',26)}</span><div><h3>${t('Study assessment','স্টাডি অ্যাসেসমেন্ট')}</h3><p>${t('Answer five questions for a tailored checklist.','পাঁচটি প্রশ্নের উত্তর দিয়ে ব্যক্তিগত চেকলিস্ট পান।')}</p></div>${icon('arrow')}</button>
 <a href="#budget"><span class="tile">${icon('calc',26)}</span><div><h3>${t('Cost calculator','খরচের হিসাব')}</h3><p>${t('Estimate tuition and living costs in pounds and taka.','পাউন্ড ও টাকায় পড়াশোনা এবং জীবনযাত্রার খরচ জানুন।')}</p></div>${icon('arrow')}</a>
 </div></div></section>
 <section class="wrap section split" id="faq"><div><div class="kicker">${t('FAQs','প্রশ্নোত্তর')}</div><h2>${t('Common questions','সাধারণ প্রশ্ন')}</h2><button class="link" data-act="contact">${t('Ask a question','প্রশ্ন করুন')}${icon('arrow')}</button></div>${faq()}</section>
 ${banner()}`
}
function faq(){
 const items=[
 [t('Can I apply with a Bangladeshi HSC?','বাংলাদেশের এইচএসসি দিয়ে আবেদন করা যাবে?'),t('Check each course and the university’s Bangladesh entry page. Some universities require a recognised foundation year before a bachelor’s degree. Manchester is one example.','কোর্সের সঙ্গে বিশ্ববিদ্যালয়ের বাংলাদেশি শিক্ষার্থীদের জন্য নির্দিষ্ট যোগ্যতা যাচাই করুন। ম্যানচেস্টারের মতো কিছু বিশ্ববিদ্যালয়ে স্নাতকের আগে স্বীকৃত ফাউন্ডেশন কোর্স করতে হয়।'),universities[1].entry,t('Manchester requirements','ম্যানচেস্টারের শর্ত')],
 [t('Do I have to take IELTS?','আইইএলটিএস কি বাধ্যতামূলক?'),t('Accepted tests and exemptions depend on the course and university. Ask admissions which evidence they accept and check any separate visa requirements before paying for a test.','কোর্স ও বিশ্ববিদ্যালয়ভেদে ইংরেজি পরীক্ষার শর্ত আলাদা। পরীক্ষার ফি দেওয়ার আগে ভর্তি দপ্তরে ও সরকারি ভিসা নির্দেশিকায় শর্ত যাচাই করুন।'),off.visas,'GOV.UK'],
 [t('When should I apply for 2027 entry?','২০২৭ সালের জন্য কখন আবেদন করব?'),t('For most undergraduate courses the UCAS equal consideration deadline is 13 January 2027 at 6 pm UK time. Some courses had an earlier October deadline. Check vacancies if applying later. Master’s deadlines vary by course.','অধিকাংশ স্নাতক কোর্সে সমান বিবেচনার জন্য ইউকাসে আবেদন করার শেষ সময় ১৩ জানুয়ারি ২০২৭, যুক্তরাজ্যের সময় সন্ধ্যা ৬টা। কিছু কোর্সের সময়সীমা অক্টোবরে শেষ হয়েছে। দেরি হলে আসন খালি আছে কি না দেখুন। মাস্টার্সের সময়সীমা কোর্সভেদে আলাদা।'),off.ucas,t('UCAS dates','ইউকাসের তারিখ')],
 [t('What does a consultation cover?','পরামর্শে কী নিয়ে আলোচনা হবে?'),t('We can discuss your goals, shortlist, budget and application documents. Ask for a written breakdown of any fees and refund terms before agreeing to a paid service. Pay university fees directly to the institution.','আপনার লক্ষ্য, পছন্দের কোর্স, বাজেট ও আবেদনের কাগজপত্র নিয়ে আলোচনা করতে পারেন। কোনো সেবা নেওয়ার আগে ফি ও ফেরতের শর্ত লিখিতভাবে জেনে নিন। বিশ্ববিদ্যালয়ের ফি সরাসরি বিশ্ববিদ্যালয়কে দিন।')],
 [t('Can you guarantee admission or a visa?','ভর্তি বা ভিসা কি নিশ্চিত?'),t('No. Universities make admission and funding decisions, and UK authorities decide visas. We provide study planning and official links. Seek an authorised adviser for individual immigration advice.','না। বিশ্ববিদ্যালয় ও বৃত্তিদাতা প্রতিষ্ঠান ভর্তি ও বৃত্তির সিদ্ধান্ত নেয়। ভিসার সিদ্ধান্ত নেয় যুক্তরাজ্যের কর্তৃপক্ষ। ব্যক্তিগত অভিবাসন পরামর্শের জন্য অনুমোদিত পরামর্শকের সঙ্গে যোগাযোগ করুন।'),off.advice,t('Find an adviser','পরামর্শক খুঁজুন')]
 ];
 return '<div class="faq">'+items.map(([q,a,u,l])=>`<details><summary>${q}${icon('plus')}</summary><p>${a}</p>${u?external(u,l):''}</details>`).join('')+'</div>'
}
function heading(k,h,p=''){return `<div class="pageTitle"><div class="wrap"><div class="kicker">${k}</div><h1>${h}</h1>${p?`<p>${p}</p>`:''}</div></div>`}
function about(){
 return heading(t('About us','আমাদের সম্পর্কে'),'Thames Padma Education',t('UK study guidance from Savar, Bangladesh. Speak to us in English or Bangla.','বাংলাদেশের সাভার থেকে যুক্তরাজ্যে পড়াশোনার পরামর্শ। বাংলা বা ইংরেজিতে কথা বলুন।'))+
 `<section class="wrap section split about"><div><h2>${t('Get in touch','যোগাযোগ করুন')}</h2>
 <a href="tel:+${CONTACT.wa}" class="link">${icon('wa')}${CONTACT.tel}</a><a class="link" href="mailto:${CONTACT.mail}">${icon('mail')}${CONTACT.mail}</a>
 <div class="actions">${bookButton()}${chatButton()}</div></div>
 <div class="prose"><h3>${t('How we work','যেভাবে কাজ করি')}</h3><p>${t('Tell us what you studied, what you enjoy and what you can afford. We help you make a shortlist, identify missing documents and decide what to ask admissions teams before you apply.','আপনার পড়াশোনা, আগ্রহ ও বাজেট সম্পর্কে বলুন। আমরা কোর্স বাছাই, প্রয়োজনীয় কাগজ গুছিয়ে নেওয়া ও ভর্তি দপ্তরে কী জানতে হবে তা ঠিক করতে সাহায্য করি।')}</p>
 <p>${t('We provide independent information. Listing a university does not mean we represent it. The course finder and planning tools are free to use. Ask about any service fees and refund terms in writing before agreeing to paid support.','আমরা স্বাধীনভাবে তথ্য দিই। তালিকায় থাকা বিশ্ববিদ্যালয়ের প্রতিনিধিত্ব দাবি করি না। কোর্স খোঁজা ও পরিকল্পনার সরঞ্জাম বিনামূল্যে ব্যবহার করতে পারেন। অন্য সেবার ফি ও ফেরতের শর্ত লিখিতভাবে জেনে নিন।')}</p>
 <p>${t('Send only a brief question. Keep passport scans, bank statements and login details out of messages.','শুধু সংক্ষিপ্ত প্রশ্ন পাঠান। পাসপোর্ট, ব্যাংক স্টেটমেন্ট বা লগইন তথ্য পাঠাবেন না।')}</p><a class="link" href="#services">${t('Explore services','সেবাগুলো দেখুন')}${icon('arrow')}</a></div></section>`
}
function steps(level){
 return [
 [t('Check your entry route','ভর্তির যোগ্যতা যাচাই করুন'),level==='pg'?t('Check the required degree, subject background and grading scale on each course page. Compare your transcript with the Bangladesh requirements.','প্রতিটি কোর্সে প্রয়োজনীয় ডিগ্রি, বিষয় ও গ্রেড যাচাই করুন। বাংলাদেশি শিক্ষার্থীদের শর্তের সঙ্গে নম্বরপত্র মিলিয়ে নিন।'):t('Compare your qualifications with each university’s Bangladesh entry page. If you have an HSC, ask whether you need a foundation year.','বাংলাদেশের জন্য নির্ধারিত যোগ্যতার সঙ্গে নিজের ফলাফল মিলিয়ে নিন। এইচএসসির পর ফাউন্ডেশন কোর্স লাগবে কি না জেনে নিন।'),'#courses',t('Find courses','কোর্স খুঁজুন')],
 [t('Confirm English requirements','ইংরেজির শর্ত দেখুন'),t('Check accepted tests, minimum scores for each skill and expiry dates. Get confirmation of any exemption from the admissions team.','গ্রহণযোগ্য পরীক্ষা, প্রতিটি দক্ষতার ন্যূনতম স্কোর ও মেয়াদ দেখুন। ছাড়ের বিষয়টি ভর্তি দপ্তর থেকে নিশ্চিত করুন।')],
 [t('Plan funding and deadlines','অর্থায়ন ও সময়সীমা দেখুন'),t('List tuition, deposits and living expenses. Check scholarship closing dates separately and budget without unconfirmed awards.','টিউশন ফি, অগ্রিম ও জীবনযাত্রার খরচ লিখুন। বৃত্তির সময়সীমা আলাদাভাবে দেখুন। নিশ্চিত না হওয়া বৃত্তি বাজেটে ধরবেন না।'),'#budget',t('Estimate costs','খরচের হিসাব')],
 [t('Prepare your documents','কাগজপত্র প্রস্তুত করুন'),t('Gather certificates, transcripts and any translations required. Ask referees early. Write your own statement with examples of your interests and work.','সনদ, নম্বরপত্র ও প্রয়োজনীয় অনুবাদ সংগ্রহ করুন। রেফারেন্সের জন্য আগে থেকে বলুন। নিজের কাজ ও আগ্রহের উদাহরণ দিয়ে নিজেই বিবৃতি লিখুন।')],
 [t('Submit the application','আবেদন জমা দিন'),level==='pg'?t('Follow the university’s course page for the right portal and deadline. Check whether the department asks for a CV or portfolio.','কোর্সের পেজে আবেদন পোর্টাল ও শেষ তারিখ দেখুন। সিভি বা পোর্টফোলিও লাগবে কি না যাচাই করুন।'):t('Check the UCAS deadline for your course. Review your choices, statement and reference with enough time for your school to submit.','কোর্সের ইউকাস সময়সীমা দেখুন। শিক্ষা প্রতিষ্ঠানকে জমা দেওয়ার সময় দিয়ে কোর্স, বিবৃতি ও রেফারেন্স যাচাই করুন।'),level==='pg'?off.pg:off.ucas,level==='pg'?'Study UK':'UCAS'],
 [t('Review offers and official visa steps','অফার ও ভিসার সরকারি নির্দেশনা দেখুন'),t('Read all conditions and the deposit refund policy before accepting. Ask the university about your Confirmation of Acceptance for Studies (CAS). Check visa steps directly on GOV.UK.','গ্রহণের আগে শর্ত ও অগ্রিম ফেরতের নীতি পড়ুন। বিশ্ববিদ্যালয়ের কাছে CAS সম্পর্কে জেনে নিন। ভিসার ধাপ সরাসরি GOV.UK-তে দেখুন।'),off.visas,'GOV.UK'],
 [t('Prepare for departure','যাত্রার প্রস্তুতি নিন'),t('Verify housing with the university, confirm arrival dates and plan transport from the airport. Keep documents accessible and check enrolment instructions.','বিশ্ববিদ্যালয়ের মাধ্যমে আবাসন যাচাই করুন। পৌঁছানোর তারিখ ও বিমানবন্দর থেকে যাতায়াত ঠিক করুন। নথি হাতের কাছে রাখুন এবং নিবন্ধনের নির্দেশনা পড়ুন।'),off.study,'Study UK']
 ]
}
function stepLink(url,l){return url?(url.startsWith('#')?`<a class="link" href="${url}">${l}${icon('arrow',17)}</a>`:external(url,l)):''}
function guide(){
 let pg=filter.level==='pg';
 return heading(t('Application guide','আবেদন নির্দেশিকা'),t('Your next steps','আপনার পরবর্তী ধাপ'),t('Follow the route for your degree. Use My plan to track each step.','ডিগ্রি অনুযায়ী ধাপগুলো অনুসরণ করুন। অগ্রগতি রাখুন আমার প্ল্যানে।'))+
 `<section class="wrap section narrow"><div class="chips">${Object.keys(levels).map(k=>`<a href="#guide?level=${k}" class="chip ${(k==='pg')===pg?'on':''}">${nameOf(levels,k)}</a>`).join('')}</div>
 <ol class="steps">${steps(pg?'pg':'ug').map(([h,p,u,l],i)=>`<li id="step${i}"><h3>${h}</h3><p>${p}</p>${stepLink(u,l)}</li>`).join('')}</ol>
 ${note(t('For personal immigration questions, speak to an authorised adviser.','ব্যক্তিগত অভিবাসন প্রশ্নের জন্য অনুমোদিত পরামর্শ নিন।')+' '+external(off.advice,'GOV.UK'))}
 <div class="actions"><a href="#plan" class="btn primary">${t('Open my plan','আমার প্ল্যান দেখুন')}${icon('arrow')}</a></div></section>${banner()}`
}

const stars=(id,name,isFund=false)=>{
 const on=isFund?funds.includes(id):saved.includes(id);
 const label=(on?t('Remove from plan','প্ল্যান থেকে বাদ দিন'):t('Save to plan','প্ল্যানে রাখুন'))+' · '+name;
 return `<button type="button" class="fav" data-act="${isFund?'fund':'save'}" data-id="${id}" aria-pressed="${on}" title="${esc(label)}" aria-label="${esc(label)}">${icon('heart',20)}</button>`
};
function match(list,f,q=''){
 return list.filter(c=>(!f.level||c.level===f.level)&&(!f.city||c.city===f.city)&&(!f.subject||c.subject===f.subject)&&
 [c.name,c.award,c.uni,c.city,...subjects[c.subject]].join(' ').toLowerCase().includes(q.toLowerCase().trim()))
}
function courseLine(c,withUni=false){
 return `<div class="course"><div><small>${withUni?esc(c.uni)+' · '+c.city:nameOf(levels,c.level)}</small>
 ${external(c.link,esc(c.name)+' '+c.award,'courselink')}</div>${stars(c.id,c.name+' · '+c.uni)}</div>`
}
function universityBox(list){
 const c=list[0];
 return `<article class="panel uni"><div class="uniHead"><span class="tile">${icon('college',26)}</span><div><h3>${esc(c.uni)}</h3><small>${icon('pin',14)} ${c.city}</small></div></div>
 ${list.map(c=>courseLine(c)).join('')}<div class="unifoot">${external(c.entry,t('Entry requirements','ভর্তির যোগ্যতা'))}</div></article>`
}
function coursePage(){
 return heading(t('Course finder','কোর্স অনুসন্ধান'),t('Explore UK courses','যুক্তরাজ্যের কোর্স খুঁজুন'),t('Browse 42 selected courses at 10 universities. Open a course to check current tuition, entry criteria and available start dates.','১০টি বিশ্ববিদ্যালয়ের ৪২টি নির্বাচিত কোর্স দেখুন। বর্তমান ফি, যোগ্যতা ও শুরুর তারিখের জন্য কোর্সের লিঙ্ক খুলুন।'))+
 `<div class="wrap section results">${finder(filter)}
 <div class="searchline"><label class="keyword">${icon('search',18)}<input type="search" aria-label="${t('Search by course or university','কোর্স বা বিশ্ববিদ্যালয় খুঁজুন')}" placeholder="${t('Course or university name','কোর্স বা বিশ্ববিদ্যালয়ের নাম')}" id="keyword" maxlength="80"></label>
 <button class="link" data-act="clearFilters">${t('Reset filters','ফিল্টার মুছুন')}</button><a class="link right" href="#plan">${icon('heart',17)}<span id="shortlink">${savedLabel()}</span></a></div>
 <div class="listmeta"><span id="qty" role="status"></span><label>${t('Sort by','সাজান')} <select id="sort"><option value="name">${t('University','বিশ্ববিদ্যালয়')}</option><option value="city">${t('City','শহর')}</option></select></label></div>
 <div id="results"></div><p class="fine">${t('This is an independent selection. The universities listed are not presented as partners. Always confirm details with the university.','এটি একটি স্বাধীন তালিকা। তালিকাভুক্ত বিশ্ববিদ্যালয়ের সঙ্গে অংশীদারত্বের দাবি করা হচ্ছে না। তথ্য বিশ্ববিদ্যালয়ে যাচাই করুন।')}</p></div>${banner()}`
}
const savedLabel=()=>t('Saved courses','পছন্দের কোর্স')+' ('+count(saved.length)+')';
function listCourses(){
 const f=Object.fromEntries(new FormData($('#finder'))),all=match(courses,f,$('#keyword').value),sort=$('#sort').value;
 const groups=universities.map((u,i)=>all.filter(c=>c.idx===i)).filter(a=>a.length).sort((a,b)=>(sort==='city'?a[0].city.localeCompare(b[0].city):0)||a[0].uni.localeCompare(b[0].uni));
 $('#qty').textContent=count(all.length)+t(all.length===1?' course at ':' courses at ','টি কোর্স · ')+count(groups.length)+t(groups.length===1?' university':' universities','টি বিশ্ববিদ্যালয়');
 $('#results').innerHTML=groups.length?`<div class="twocol">${groups.map(universityBox).join('')}</div>`:
 `<div class="panel empty">${icon('search',32)}<h3>${t('No matching courses in this selection','এই তালিকায় মিল পাওয়া যায়নি')}</h3><p>${t('Try a different city or a broader subject.','অন্য শহর বা বিষয় দিয়ে খুঁজুন।')}</p><button class="btn primary" data-act="clearFilters">${t('Show all courses','সব কোর্স দেখুন')}</button></div>`
}
function grantCard(f,i){
 const [title,level,provider,en,bd,detail,detailBn,url]=f, levelName=level==='both'?t('Both levels','উভয় স্তর'):nameOf(levels,level);
 return `<article class="panel grant"><div class="granthead"><span class="pill">${levelName}</span>${stars(i,title,true)}</div>
 <h3>${title}</h3><small>${provider}</small><p>${t(en,bd)}</p><div class="deadline">${icon('cal',18)}${t(detail,detailBn)}</div>${external(url,t('Official scholarship page','বৃত্তির মূল পেজ'))}</article>`
}
function grants(){
 return heading(t('Funding','অর্থায়ন'),t('UK scholarships','যুক্তরাজ্যের বৃত্তি'),t('Explore funding for applicants from Bangladesh. Save opportunities and verify each application round on the provider’s website.','বাংলাদেশি শিক্ষার্থীদের বৃত্তির সুযোগ দেখুন। পছন্দের বৃত্তি সংরক্ষণ করুন এবং মূল ওয়েবসাইটে সময়সীমা যাচাই করুন।'))+
 `<section class="wrap section"><div class="chips">${['','ug','pg'].map(k=>`<a href="#scholarships${k?'?level='+k:''}" class="chip ${k===grantFilter?'on':''}">${k?nameOf(levels,k):t('All scholarships','সব বৃত্তি')}</a>`).join('')}</div>
 <div class="twocol">${funding.map((f,i)=>!grantFilter||[grantFilter,'both'].includes(f[1])?grantCard(f,i):'').join('')}</div>
 <p class="fine">${t('Details reviewed 14 December 2026. Funding is competitive. Check the latest dates and eligibility with each provider.','১৪ ডিসেম্বর ২০২৬ তারিখে তথ্য যাচাই করা হয়েছে। বৃত্তি প্রতিযোগিতামূলক। সর্বশেষ সময়সীমা ও যোগ্যতা মূল পেজে দেখুন।')}</p></section>${banner()}`
}
function modal(title,content){
 pop.innerHTML=`<div class="modalhead"><h2 id="popTitle">${title}</h2><button class="x" data-act="close" aria-label="${t('Close','বন্ধ করুন')}">${icon('close',23)}</button></div><div class="modalbody">${content}</div>`;
 if(!pop.open)pop.showModal();
 pop.scrollTop=0;pop.querySelector('.x').focus({preventScroll:true});
}
function fieldSel(key,label,map,val,placeholder=t('Select one','বেছে নিন')){
 return `<label class="field">${label}<select name="${key}" required>${options(map,val,placeholder)}</select></label>`
}
function assessment(){
 const p=profile||filter;
 modal(t('Build your study plan','আপনার প্ল্যান তৈরি করুন'),`<p>${t('Answer five questions for a suggested route and a checklist. Universities decide admission.','পরামর্শ ও চেকলিস্ট পেতে পাঁচটি প্রশ্নের উত্তর দিন। ভর্তির সিদ্ধান্ত বিশ্ববিদ্যালয়ের।')}</p>
 <form id="assessment">
 ${fieldSel('level',t('What do you want to study?','কোন স্তরে পড়তে চান?'),levels,p.level)}
 ${fieldSel('subject',t('Which subject interests you?','আপনার পছন্দের বিষয় কী?'),subjects,p.subject)}
 ${fieldSel('qual',t('Highest qualification','সর্বোচ্চ শিক্ষাগত যোগ্যতা'),qualifications,p.qual)}
 ${fieldSel('eng',t('English language preparation','ইংরেজি পরীক্ষার প্রস্তুতি'),english,p.eng)}
 ${fieldSel('year',t('When would you like to start?','কখন শুরু করতে চান?'),years,p.year)}
 <p class="fine">${t('Your choices stay in this browser. Editing your answers keeps saved courses and resets checklist progress.','উত্তর এই ব্রাউজারেই থাকবে। উত্তর পরিবর্তন করলে কোর্স থাকবে এবং চেকলিস্ট নতুন করে শুরু হবে।')}</p>
 <button class="btn primary full">${t('Show my plan','আমার প্ল্যান দেখান')}${icon('arrow')}</button></form>`)
}
function recommended(p){
 const advice=[];
 if(p.level==='ug'){
 advice.push(p.qual==='hsc'?t('With an HSC, check foundation requirements before applying. Manchester, for example, asks for a recognised foundation programme. Include its extra time and cost if needed.','এইচএসসি থাকলে ফাউন্ডেশন কোর্সের শর্ত যাচাই করুন। যেমন ম্যানচেস্টারের জন্য স্বীকৃত ফাউন্ডেশন দরকার। অতিরিক্ত সময় ও খরচ হিসাব করুন।'):t('Compare your qualifications with subject requirements and check the UCAS deadline.','বিষয় অনুযায়ী যোগ্যতা মিলিয়ে ইউকাসের সময়সীমা দেখুন।'))
 }else advice.push(p.qual==='ba'?t('Check the degree classification and prerequisite modules. Apply through the route on each university’s master’s page.','প্রয়োজনীয় ফলাফল ও পূর্ববর্তী বিষয় যাচাই করুন। বিশ্ববিদ্যালয়ের মাস্টার্স পেজে নির্দেশিত পদ্ধতিতে আবেদন করুন।'):t('Check whether your current qualification meets postgraduate requirements. If you have not completed a bachelor’s degree, discuss your academic route with admissions first.','স্নাতকোত্তর কোর্সে আপনার যোগ্যতা মিলিয়ে দেখুন। স্নাতক শেষ না হলে আগে ভর্তি দপ্তরে আপনার পড়াশোনার পথ নিয়ে কথা বলুন।'))
 advice.push(({none:t('Check accepted English tests before booking. Allow time for results and a possible retake.','পরীক্ষা বুক করার আগে কোনগুলো গ্রহণযোগ্য দেখুন। ফলাফল ও আবার পরীক্ষার জন্য সময় রাখুন।'),book:t('Work backwards from the application deadline and check the required score for each skill.','আবেদনের সময়সীমা অনুযায়ী পরিকল্পনা করুন এবং প্রতিটি দক্ষতার ন্যূনতম স্কোর দেখুন।'),test:t('Compare your overall and component scores with each course and check the result’s expiry date.','কোর্স অনুযায়ী মোট ও প্রতিটি অংশের স্কোর এবং ফলাফলের মেয়াদ দেখুন।'),other:t('Ask the university for written confirmation that your alternative English evidence is accepted.','ইংরেজির বিকল্প প্রমাণ গ্রহণযোগ্য কি না লিখিতভাবে জেনে নিন।')})[p.eng]);
 if(p.year==='2027'&&p.level==='ug')advice.push(t('Check the 13 January 2027 UCAS deadline for most courses. If it has passed, ask about vacancies before applying.','বেশির ভাগ কোর্সে ইউকাসের সময়সীমা ১৩ জানুয়ারি ২০২৭। সময় পেরিয়ে গেলে আসন খালি কি না জেনে নিন।'));
 if(p.year!=='2027')advice.push(t('Use current courses for research and recheck fees and availability when your entry year opens.','এখন কোর্স সম্পর্কে ধারণা নিন। আপনার শিক্ষাবর্ষের আবেদন শুরু হলে ফি ও ভর্তির তথ্য ফের দেখুন।'));
 const matches=match(courses,p);
 return `<div class="pills">${[nameOf(levels,p.level),nameOf(subjects,p.subject),nameOf(years,p.year)].map(n=>`<span class="pill">${n}</span>`).join('')}</div>
 <ul class="tips">${advice.map(s=>`<li>${s}</li>`).join('')}</ul>
 <div class="actions"><a class="btn small primary" href="#courses?level=${p.level}&amp;subject=${p.subject}">${t('Explore','দেখুন')} ${count(matches.length)} ${t(matches.length===1?'course':'courses','টি কোর্স')}${icon('arrow',17)}</a>
 ${external(p.level==='ug'?off.ucas:off.pg,p.level==='ug'?'UCAS':'Study UK')}</div>`
}
const progressTxt=()=>count(done.length)+t(' of 7 complete',' / ৭ সম্পন্ন');
function plan(){
 const list=savedItems();
 const level=profile?.level||(list.length&&list.every(c=>c.level==='pg')?'pg':'ug');
 const docs=steps(level);
 return heading(t('Student workspace','শিক্ষার্থীর পাতা'),t('My study plan','আমার পড়ার পরিকল্পনা'),canSave?t('Saved in this browser. Download a copy to keep or share.','এই ব্রাউজারে সংরক্ষিত। রাখতে বা শেয়ার করতে কপি ডাউনলোড করুন।'):t('Saving is unavailable in this browser. Download a copy before leaving.','এই ব্রাউজারে সংরক্ষণ করা যাচ্ছে না। বের হওয়ার আগে ডাউনলোড করুন।'))+
 `<section class="wrap section plans">
 <div class="rowtitle controls"><div class="actions"><button data-act="download" class="btn small outline">${icon('download',18)}${t('Download plan','প্ল্যান ডাউনলোড')}</button><button data-act="print" class="btn small outline">${icon('print',18)}${t('Print / PDF','প্রিন্ট / পিডিএফ')}</button></div>${bookButton(t('Discuss my plan','প্ল্যান নিয়ে কথা বলুন'),'btn small primary')}</div>
 <div class="twocol planGrid"><div>
 <article class="panel block"><div class="between"><h3>${t('Your study route','পড়াশোনার পথ')}</h3>${profile?`<button data-act="profile" class="link">${t('Edit','পরিবর্তন')}</button>`:''}</div>
 ${profile?recommended(profile):`<p>${t('Answer five questions about your studies and English preparation for tailored next steps.','নিজের পড়াশোনা ও ইংরেজির প্রস্তুতি নিয়ে পাঁচটি প্রশ্নের উত্তর দিয়ে পরবর্তী করণীয় দেখুন।')}</p><button class="btn primary small" data-act="profile">${t('Start assessment','শুরু করুন')}${icon('arrow',18)}</button>`}</article>
 <article class="panel block"><div class="between"><h3>${savedLabel()}</h3><a href="#courses" class="link">${t('Find courses','কোর্স খুঁজুন')}</a></div>
 ${list.length?list.map(c=>courseLine(c,true)).join(''):`<p>${t('Tap the heart beside a course to keep it here.','কোর্সের পাশের হার্ট চিহ্নে চাপ দিয়ে সংরক্ষণ করুন।')}</p>`}
 ${list.length>1?`<button class="btn small outline comparebtn" data-act="compare">${t('Compare courses','কোর্স তুলনা করুন')}${icon('arrow',17)}</button>`:''}</article>
 <article class="panel block"><div class="between"><h3>${t('Saved scholarships','পছন্দের বৃত্তি')}</h3><a href="#scholarships" class="link">${t('Explore','দেখুন')}</a></div>
 ${funds.length?funds.map(i=>`<div class="course">${external(funding[i][7],funding[i][0])}${stars(i,funding[i][0],true)}</div>`).join(''):`<p>${t('Save a scholarship to check its deadline later.','সময়সীমা দেখতে পছন্দের বৃত্তি সংরক্ষণ করুন।')}</p>`}</article></div>
 <div class="panel block check"><div class="between"><h3>${t('Application checklist','আবেদনের চেকলিস্ট')}</h3><small id="progressLabel">${progressTxt()}</small></div>
 <progress value="${done.length}" max="7" aria-labelledby="progressLabel"></progress>
 ${docs.map(([title,txt,href,l],i)=>`<div class="task"><label><input data-task="${i}" type="checkbox" ${done.includes(i)?'checked':''}><b>${title}</b></label><div><p>${txt}</p>${stepLink(href,l)}</div></div>`).join('')}</div></div>
 <div class="reset"><button class="link" data-act="reset">${t('Clear my saved plan','সংরক্ষিত প্ল্যান মুছুন')}</button></div></section>`
}

function exportPlan(){
 const list=savedItems();
 const p=profile;
 const level=p?.level||(list.length&&list.every(c=>c.level==='pg')?'pg':'ug');
 const lines=['Thames Padma Education',t('My study plan','আমার প্ল্যান'),new Date().toLocaleDateString(locale()),''];
 if(p)lines.push(nameOf(levels,p.level),nameOf(subjects,p.subject),nameOf(qualifications,p.qual),nameOf(english,p.eng),nameOf(years,p.year),...Array.from($$('.tips li'),e=>e.textContent),'');
 lines.push(t('Saved courses','পছন্দের কোর্স'),...list.map(c=>[c.uni+' · '+c.city,c.name+' '+c.award,c.link,c.entry,''].join('\n')),t('Scholarships','বৃত্তি'),...funds.map(i=>funding[i][0]+'\n'+funding[i][7]),'',progressTxt(),...steps(level).map(([h,txt,url],i)=>(done.includes(i)?'[x] ':'[ ] ')+h+'\n'+txt+'\n'+(url?new URL(url,location.href).href:'')+'\n'),CONTACT.mail,CONTACT.tel);
 const url=URL.createObjectURL(new Blob(['\uFEFF'+lines.join('\r\n')],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='Thames-Padma-Study-Plan.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000)
}
function compare(){
 const card=c=>`<div class="comp"><h3>${c.name} ${c.award}</h3><p>${c.uni}</p><div>${icon('pin',16)}${c.city} · ${nameOf(levels,c.level)}</div>
 ${external(c.link,t('Check fees and dates','ফি ও তারিখ'))} ${external(c.entry,t('Entry requirements','ভর্তির যোগ্যতা'))}
 <label class="field">${t('Annual tuition (£)','বার্ষিক ফি (£)')}<input type="number" min="0" max="1000000" step="0.01" data-fee placeholder="${t('Enter quote','ফি দিন')}"></label><small class="cmpout"></small></div>`;
 modal(t('Compare saved courses','পছন্দের কোর্স তুলনা'),`<p>${t('Check each university’s international fees for your intake. Enter tuition to see differences. Figures are temporary.','প্রতিটি বিশ্ববিদ্যালয়ের আপনার শিক্ষাবর্ষের আন্তর্জাতিক ফি দেখুন। তুলনার জন্য ফি দিন। এই তথ্য সাময়িক।')}</p><div class="compgrid">${savedItems().map(card).join('')}</div>`)
}
function costPage(){
 const fields=[
 ['tuition',t('Annual tuition (£)','বার্ষিক টিউশন ফি (£)'),18000,0,1000000],
 ['award',t('Confirmed tuition discount (£)','নিশ্চিত ফি ছাড় (£)'),0,0,1000000],
 ['monthly',t('Living costs per month (£)','মাসিক জীবনযাত্রার খরচ (£)'),1100,0,100000],
 ['months',t('Months in the UK','যুক্তরাজ্যে থাকার মাস'),12,1,12],
 ['extras',t('Travel, visa and other costs (£)','যাতায়াত, ভিসা ও অন্যান্য (£)'),1500,0,100000],
 ['rate',t('Taka per £1','প্রতি £১-এ টাকা'),160,.01,10000]
 ];
 return heading(t('Cost calculator','খরচের হিসাব'),t('Your first-year budget','প্রথম বছরের বাজেট'),t('Replace the example figures with your own quotes. Use your bank’s current GBP to BDT rate.','উদাহরণের পরিবর্তে নিজের খরচ লিখুন। ব্যাংকের বর্তমান পাউন্ডের বিনিময় হার ব্যবহার করুন।'))+
 `<section class="wrap section"><div class="twocol costs">
 <form id="costs" class="panel block"><div class="between"><h3>${t('Your estimates','আপনার হিসাব')}</h3><button type="reset" class="link">${t('Reset example','উদাহরণ ফিরিয়ে আনুন')}</button></div>
 <div class="fields">${fields.map(([k,l,v,min,max])=>`<label class="field">${l}<input type="number" inputmode="${k==='months'?'numeric':'decimal'}" name="${k}" value="${v}" min="${min}" max="${max}" step="${k==='months'?1:.01}" required></label>`).join('')}</div>
 <p class="fine">${t('Include rent, food and local transport in monthly costs. Add healthcare charges and flights only once. The exchange rate is an editable example.','মাসিক খরচে ভাড়া, খাবার ও স্থানীয় যাতায়াত ধরুন। স্বাস্থ্য ফি ও বিমানভাড়া একবার যোগ করুন। বিনিময় হার উদাহরণ হিসেবে দেওয়া।')}</p></form>
 <div class="panel block totals" id="totals" aria-live="polite"></div></div>
 ${note(t('This is a personal budget. Check official visa and financial evidence rules separately.','এটি আপনার ব্যক্তিগত বাজেট। ভিসা ও আর্থিক প্রমাণের নিয়ম আলাদাভাবে দেখুন।')+' '+external(off.visas,'GOV.UK'))}
 <div class="actions controls"><button class="btn outline" data-act="print">${icon('print')}${t('Print / PDF','প্রিন্ট / পিডিএফ')}</button><a class="btn primary" href="#scholarships">${t('Find scholarships','বৃত্তি খুঁজুন')}${icon('arrow')}</a></div></section>`
}
const gbp=n=>'£'+n.toLocaleString(locale(),{maximumFractionDigits:2});
function calc(values){
 const {tuition,award,monthly,months,extras,rate}=values;
 if(award>tuition||!Number.isInteger(months)||months<1||months>12||rate<=0||Object.values(values).some(v=>v<0||!Number.isFinite(v)))return null;
 const fees=tuition-award,rent=monthly*months,total=fees+rent+extras;
 return {fees,rent,total,taka:Math.round(total*rate)}
}
function updateCost(){
 const form=$('#costs'),v=Object.fromEntries([...new FormData(form)].map(([k,n])=>[k,Number(n)]));
 const result=calc(v);
 if(!result||!form.matches(':valid')){
 $('#totals').innerHTML='<h3>'+ (v.award>v.tuition?t('The discount exceeds tuition.','ছাড় টিউশন ফি থেকে বেশি।'):t('Enter valid amounts, a positive rate and 1 to 12 whole months.','সঠিক অঙ্ক, শূন্যের বেশি হার এবং ১ থেকে ১২ পূর্ণ মাস লিখুন।'))+'</h3>';return}
 const {fees,rent,total,taka}=result;
 $('#totals').innerHTML=`<div class="kicker">${t('Estimated first year','প্রথম বছরের আনুমানিক খরচ')}</div><strong>${gbp(total)}</strong>
 <span>≈ ৳${taka.toLocaleString('en-IN')} BDT</span><div class="calcRows">
 ${[[t('Net tuition','ছাড়ের পর ফি'),fees],[t('Living costs','জীবনযাত্রা'),rent],[t('Other costs','অন্যান্য'),v.extras]].map(([l,n])=>`<div class="between"><span>${l}</span><b>${gbp(n)}</b></div>`).join('')}</div>`
}
function contact(){
 const p=profile||filter;
 modal(t('Request a consultation','পরামর্শের অনুরোধ করুন'),`<p>${t('Tell us what you’d like to study. Send your request in WhatsApp or email and we’ll confirm a time with you.','কী পড়তে চান আমাদের জানান। হোয়াটসঅ্যাপে বা ইমেইলে অনুরোধ পাঠান। আমরা সময় নিশ্চিত করব।')}</p>
 <form id="enquiry">
 <label class="field">${t('First name (optional)','নাম (ঐচ্ছিক)')}<input autocomplete="given-name" maxlength="45" name="first" placeholder="${t('Your name','আপনার নাম')}"></label>
 <div class="fields">
 ${fieldSel('level',t('Study level','শিক্ষার স্তর'),{...levels,unknown:['Undecided','অনিশ্চিত']},p.level||'unknown','')}
 ${fieldSel('year',t('Start year','শুরুর বছর'),years,p.year||'2027','')}</div>
 ${fieldSel('subject',t('Subject area','বিষয়'),{...subjects,other:['Other / undecided','অন্য / অনিশ্চিত']},p.subject||'other','')}
 <label class="field">${t('Question or preferred time (optional)','প্রশ্ন বা পছন্দের সময় (ঐচ্ছিক)')}<textarea name="note" maxlength="380" rows="3" placeholder="${t('For example, can we talk on Friday afternoon, Bangladesh time?','যেমন, বাংলাদেশ সময় শুক্রবার বিকেলে কথা বলা যাবে?')}"></textarea></label>
 ${saved.length?`<label class="permit"><input type="checkbox" name="include">${t('Include up to three saved courses','পছন্দের সর্বোচ্চ তিনটি কোর্স যুক্ত করুন')}</label>`:''}
 <p class="fine">${t('Leave out personal documents. Choose an app to review and send your message. Nothing is sent from this page.','ব্যক্তিগত নথি দেবেন না। বার্তা দেখে পাঠানোর জন্য একটি অ্যাপ বেছে নিন। এই পেজ থেকে কোনো তথ্য পাঠানো হয় না।')}</p>
 <div class="sendlinks"><a class="btn primary" target="_blank" rel="noopener noreferrer" id="sendwa">${icon('wa')}WhatsApp</a><a class="btn outline" id="sendmail">${icon('mail')}${t('Email','ইমেইল')}</a><button type="button" class="btn outline" data-act="copy">${icon('copy',17)}${t('Copy','কপি')}</button></div>
 <div id="copied" role="status"></div>
 <div class="contactinfo"><a href="tel:+${CONTACT.wa}">${CONTACT.tel}</a><a href="mailto:${CONTACT.mail}">${CONTACT.mail}</a></div>
 </form>`);
 makeDraft()
}
function makeDraft(){
 const v=Object.fromEntries(new FormData($('#enquiry')));
 const msg=[t('Hello Thames Padma Education, I would like to request a UK study consultation.','আসসালামু আলাইকুম, যুক্তরাজ্যে পড়াশোনা নিয়ে পরামর্শ চাই।'),
 v.first.trim(),[nameOf({...levels,unknown:['Undecided level','স্তর অনিশ্চিত']},v.level),nameOf({...subjects,other:['Other subject / undecided','অন্য বিষয় / অনিশ্চিত']},v.subject),nameOf(years,v.year)].join(' · '),
 v.include?savedItems().slice(0,3).map(c=>c.name+' '+c.award+' — '+c.uni).join('\n'):'',v.note.trim()].filter(Boolean).join('\n');
 $('#sendwa').href=wa(msg);$('#sendmail').href='mailto:'+CONTACT.mail+'?subject=UK%20study%20consultation&body='+encodeURIComponent(msg);
 $('#copied').textContent='';return msg
}
function privacy(){
 modal(t('Privacy & disclosures','গোপনীয়তা ও ঘোষণা'),`<div class="prose"><p>${t('This website stores your language, saved courses, funding choices, assessment selections and checklist in this browser. These can be seen by anyone using the same browser profile. Clear the plan from My plan.','ভাষা, পছন্দের কোর্স, বৃত্তি, মূল্যায়ন ও চেকলিস্ট এই ব্রাউজারে থাকে। একই ব্রাউজার ব্যবহারকারী এগুলো দেখতে পারেন। আমার প্ল্যান থেকে মুছতে পারেন।')}</p>
 <p>${t('Budget amounts and consultation text are not saved by this site. Following a WhatsApp or email link passes your draft to the chosen service. Send only information you want us to receive. Contact us about any message you have sent.','বাজেট বা পরামর্শের বার্তা আমরা সাইটে রাখি না। হোয়াটসঅ্যাপ বা ইমেইল লিঙ্কে চাপলে খসড়া সংশ্লিষ্ট সেবায় যায়। শুধু প্রয়োজনীয় তথ্য পাঠান। পাঠানো বার্তা সম্পর্কে আমাদের সঙ্গে যোগাযোগ করতে পারেন।')}</p>
 <p>${t('GitHub Pages hosts this website. Google Fonts provides typefaces. These services receive network requests. External sites have their own privacy practices.','সাইটটি গিটহাব পেজেসে চলে। ফন্ট আসে গুগল ফন্টস থেকে। এসব সেবায় নেটওয়ার্ক অনুরোধ যায়। বাইরের সাইটগুলোর গোপনীয়তা নীতি আলাদা।')}</p>
 <p>${t('We provide independent education guidance. University names are for reference. We cannot guarantee an offer, scholarship or visa. The student image is illustrative.','আমরা স্বাধীন শিক্ষা পরামর্শ দিই। বিশ্ববিদ্যালয়ের নামগুলো তথ্যের জন্য। ভর্তি, বৃত্তি বা ভিসার নিশ্চয়তা দিই না। শিক্ষার্থীর ছবিটি প্রতীকী।')}</p>
 <a class="link" href="mailto:${CONTACT.mail}">${CONTACT.mail}</a></div>`)
}

function route(scroll=true){
 if(pop.open)pop.close();
 const [hash,query]=location.hash.slice(1).split('?'), params=new URLSearchParams(query);
 const pages={home,services:home,faq:home,about,guide,plan,budget:costPage,courses:coursePage,scholarships:grants};
 view=Object.hasOwn(pages,hash)?hash:'home';
 filter={};
 for(const [k,map] of [['level',levels],['subject',subjects],['city',cityMap]])if(Object.hasOwn(map,params.get(k)))filter[k]=params.get(k);
 grantFilter=filter.level||'';
 document.documentElement.lang=bn?'bn-BD':'en-GB';
 $('.skip').textContent=t('Skip to content','মূল অংশে যান');
 header();footer();main.innerHTML=pages[view]();
 document.title=(view==='home'?t('Study in the UK from Bangladesh','বাংলাদেশ থেকে যুক্তরাজ্যে পড়াশোনা'):main.querySelector('h1')?.textContent||'Study in the UK')+' | Thames Padma Education';
 if(view==='courses')listCourses();
 if(view==='budget')updateCost();
 if(scroll){
 main.focus({preventScroll:true});
 const anchor=view==='services'||view==='faq'?$('#'+view):view==='guide'&&params.get('stage')==='arrival'?$('#step6'):null;
 if(anchor)anchor.scrollIntoView({block:'start'});else window.scrollTo(0,0)
 }
}
function go(id){if(location.hash==='#'+id)route();else location.hash=id}
function menu(name,open){
 let el=$('#'+name),control=$('[aria-controls="'+name+'"]');
 if(!el||!control)return;
 el.hidden=!open;control.setAttribute('aria-expanded',String(open));
 if(name==='mobile')control.innerHTML=icon(open?'close':'menu',25)
}
function toggle(id,isFund){
 const arr=isFund?funds:saved;
 const pos=arr.indexOf(id);
 if(pos<0)arr.push(id);else arr.splice(pos,1);
 persist();updateCount();if($('#shortlink'))$('#shortlink').textContent=savedLabel();
 if(view==='plan')route(false);else{
 const helper=document.createElement('template');
 const query='[data-act="'+(isFund?'fund':'save')+'"][data-id="'+id+'"]';
 const c=courses.find(o=>o.id===id);
 helper.innerHTML=stars(id,isFund?funding[id][0]:c.name+' · '+c.uni,isFund);
 const btn=$(query);
 btn.replaceWith(helper.content.firstElementChild);$(query).focus({preventScroll:true})
 }
 notice(!canSave?t('Kept for this visit only','শুধু এইবার থাকবে'):pos<0?t('Saved to My plan','আমার প্ল্যানে রাখা হয়েছে'):t('Removed from My plan','প্ল্যান থেকে সরানো হয়েছে'))
}
function find(){
 const params=new URLSearchParams(new FormData($('#finder')));
 for(const k of [...params.keys()])if(!params.get(k))params.delete(k);
 return 'courses'+(params.size?'?'+params.toString():'')
}
document.addEventListener('click',async e=>{
 const button=e.target.closest('[data-act]'),act=button?.dataset.act;
 if(act!=='resources')menu('reslist',false);
 if(act!=='mobile')menu('mobile',false);
 if(e.target===pop){const r=pop.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)pop.close();return}
 const a=e.target.closest('a[href^="#"]');
 if(a){
 if(a.classList.contains('skip')){e.preventDefault();main.focus();return}
 if(a.hash===location.hash){e.preventDefault();route()}
 return
 }
 if(!button)return;
 switch(act){
 case 'resources':menu('reslist',$('#reslist').hidden);break;
 case 'mobile':menu('mobile',$('#mobile').hidden);break;
 case 'lang':{
 const costValues=$('#costs')?new FormData($('#costs')):null;
 const q=$('#keyword')?.value,sort=$('#sort')?.value,settings=$('#finder')?new FormData($('#finder')):null;
 bn=!bn;persist();route(false);
 if(costValues){for(const [k,v] of costValues)$('#costs').elements.namedItem(k).value=v;updateCost()}
 if(settings&&$('#finder'))for(const [k,v] of settings){const el=$('#finder').elements.namedItem(k);el.value=v;el.parentElement.querySelector('.choice').textContent=el.selectedOptions[0].textContent}
 if(q!==undefined){$('#keyword').value=q;$('#sort').value=sort;listCourses()}
 break}
 case 'close':pop.close();break;
 case 'contact':contact();break;
 case 'privacy':privacy();break;
 case 'profile':assessment();break;
 case 'compare':compare();break;
 case 'save':toggle(button.dataset.id,false);break;
 case 'fund':toggle(Number(button.dataset.id),true);break;
 case 'clearFilters':go('courses');break;
 case 'print':window.print();break;
 case 'download':exportPlan();break;
 case 'copy':{
 const draft=makeDraft();
 try{await navigator.clipboard.writeText(draft);$('#copied').textContent=t('Copied. Paste into WhatsApp or email.','কপি করা হয়েছে। হোয়াটসঅ্যাপ বা ইমেইলে পেস্ট করুন।')}
 catch{const el=document.createElement('textarea');el.value=draft;el.readOnly=true;$('#copied').replaceChildren(el);el.select()}
 break}
 case 'reset':
 modal(t('Clear this study plan?','প্ল্যান মুছবেন?'),`<p>${t('This removes your saved courses, scholarships, assessment and checklist from this browser.','এই ব্রাউজার থেকে আপনার পছন্দের কোর্স, বৃত্তি, মূল্যায়ন ও চেকলিস্ট মুছে যাবে।')}</p><div class="actions"><button class="btn outline" data-act="close">${t('Cancel','বাতিল')}</button><button class="btn navy" data-act="confirm">${t('Clear plan','মুছে দিন')}</button></div>`);break;
 case 'confirm':profile=null;saved=[];funds=[];done=[];persist();route();break
 }
});
document.addEventListener('submit',e=>{
 e.preventDefault();const f=e.target;
 if(f.id==='finder'){
   if(view==='courses'){listCourses();$('#qty').scrollIntoView({block:'start'})}
   else go(find())
 }
 if(f.id==='assessment'){
 const data=Object.fromEntries(new FormData(f));if(JSON.stringify(data)!==JSON.stringify(profile))done=[];
 profile=data;persist();pop.close();go('plan')
 }
});
document.addEventListener('change',e=>{
 const el=e.target;
 if(el.dataset.task!==undefined){
 const i=+el.dataset.task;
 done=done.filter(x=>x!==i);if(el.checked)done.push(i);persist();$('#progressLabel').textContent=progressTxt();$('progress').value=done.length;
 if(!canSave)notice(t('Kept for this visit only','শুধু এইবার থাকবে'))
 }
 if(el.closest('#finder')&&el.selectedOptions)el.parentElement.querySelector('.choice').textContent=el.selectedOptions[0].textContent;
 if(view==='courses'&&el.closest('#finder')){
 history.replaceState(null,'','#'+find());listCourses()
 }
 if(el.id==='sort')listCourses();
 if(el.closest('#enquiry'))makeDraft();
});
document.addEventListener('input',e=>{
 if(e.target.id==='keyword')listCourses();
 if(e.target.closest('#costs'))updateCost();
 if(e.target.closest('#enquiry'))makeDraft();
 if(e.target.hasAttribute('data-fee')){
 const inputs=$$('[data-fee]'),valid=inputs.filter(el=>el.value!==''&&el.validity.valid);
 const least=Math.min(...valid.map(el=>+el.value));
 for(const el of inputs)el.closest(".comp").querySelector(".cmpout").textContent=!valid.includes(el)||valid.length<2?'':+el.value===least?t('Lowest entered tuition','সর্বনিম্ন ফি'):'+'+gbp(+el.value-least)+t(' per year',' বছরে')
 }
});
document.addEventListener('reset',()=>setTimeout(()=>{if($('#costs'))updateCost()},0));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){for(const id of ['reslist','mobile'])if(!$('#'+id).hidden){menu(id,false);$('[aria-controls="'+id+'"]').focus()}}});
window.addEventListener('hashchange',()=>route());route();
