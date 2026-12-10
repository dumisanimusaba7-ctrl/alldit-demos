(function(){
var U='https://images.unsplash.com/';
var IC={
roof:'<path d="M3 12l9-8 9 8M5 10v10h14V10"/>',tool:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.4 2.4-2.6-.6-.6-2.6z"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',wind:'<path d="M3 8h11a3 3 0 1 0-3-3M3 16h14a3 3 0 1 1-3 3M3 12h18"/>',shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14c1 2 3 3 4 3s3-1 4-3M9 9h.01M15 9h.01"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'};
function ic(n){return '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+IC[n]+'</svg>'}
var T={
roof:{nm:'Roofing',acc:'#e4572e',acc2:'#fff0ea',dark:'#14181d',fh:"'Barlow Condensed'",
h:['A roof you never','have to think about','again.'],lead:'Storm damage, leaks or a full replacement. Honest inspection, a clear written quote and a crew that cleans up after itself.',
ph:['photo-1635424709845-3a85ad5e1f5e','photo-1763665814538-8ba04597286c','photo-1633759593085-1eaeb724fc88','photo-1518736346281-76873166a64a','photo-1726589004565-bedfba94d3a2','photo-1643225523483-e2c434191bba'],
mq:['Roof repair','Full replacement','Storm damage','Gutters','Flat roofs','Free inspections'],
sv:[['Roof repairs','Leaks, missing tiles or shingles, flashing and ridge repairs, fixed properly the first time.','tool','Same-week visits'],['Full roof replacement','Strip, re-deck and re-roof with materials matched to your home and budget.','roof','Written, itemised quote'],['Storm and emergency','Tarping and make-safe, plus photo evidence for your insurance claim.','bolt','Emergency line'],['Flat roofs','Single-ply, felt and liquid-applied systems built to shed water, not hold it.','shield','Long guarantees'],['Gutters and fascias','Replace or clear gutters, soffits and fascias so water goes where it should.','drop','Fits any roofline'],['Inspections','Drone-free, ladder-on-roof checks with a plain-English report and photos.','clock','Free for homeowners']],
pr:[['Free inspection and photos','We check the roof, take photos and show you exactly what we found. No pressure, no jargon.'],['Clear written quote','One price, itemised: materials, labour, waste removal. You approve before anything starts.'],['Booked start date','You get a firm day and a crew lead you can call. We protect your garden and driveway.'],['Finished and signed off','Daily tidy, a final walk-around with you, then the paperwork and guarantee.']],
wy:['Photos before and after every job','One named contact from quote to sign-off','Insurance-ready reports for storm claims','Site left clean every single day'],
fq:[['How do I know if I need a repair or a full replacement?','If damage is local, a repair is usually enough. Widespread wear, repeated leaks or age over 20 years usually points to replacement. We show you photos and give both options with prices.'],['Will you help with an insurance claim?','Yes. We document the damage with dated photos and a written report you can send to your insurer.'],['How long does a roof replacement take?','Most homes take 1 to 3 days depending on size and weather. You get a start date in writing.'],['Do you offer free quotes?','Yes, inspections and quotes are free and come with no obligation.'],['What if it rains mid-job?','We never leave a roof open. Sections are dried in and covered the same day.']],
sl:['Roof repair','Roof replacement','Storm damage or leak','Gutters','Inspection or quote']},
plumb:{nm:'Plumbing',acc:'#1f7ae0',acc2:'#e9f2fd',dark:'#0f1b2a',fh:"'Barlow Condensed'",
h:['Fixed right.','On time.','No surprises.'],lead:'Leaks, blocked drains, boilers and bathrooms. Upfront pricing, tidy engineers and work that stays fixed.',
ph:['photo-1749532125405-70950966b0e5','photo-1542013936693-884638332954','photo-1768321913920-d3ac011e0683','photo-1650551182991-b07558247564','photo-1620653713380-7a34b773fef8','photo-1676210133055-eab6ef033ce3'],
mq:['Emergency callouts','Boiler repairs','Blocked drains','Bathrooms','Leak detection','Landlord checks'],
sv:[['Emergency plumbing','Burst pipes and floods stopped fast, then repaired properly.','bolt','Call, we come'],['Leaks and repairs','Taps, toilets, pipes and cylinders: diagnosed and fixed in one visit where possible.','drop','Upfront price'],['Boilers and heating','Servicing, repairs and replacements, radiators and controls.','wind','Annual service plans'],['Blocked drains','Clearing and camera surveys so the problem does not come back.','tool','Clear and prevent'],['Bathrooms and kitchens','Design, supply and fit, from a new tap to a full refit.','smile','Single point of contact'],['Landlord and safety checks','Certificates and compliance checks with clear paperwork.','shield','Fast turnaround']],
pr:[['Tell us what is happening','Book online or call. Photos help us bring the right parts.'],['Arrival window and upfront price','You get a time window and a fixed price before work starts.'],['Fixed and tested','We repair, test the system and explain what we did.'],['Tidy and guaranteed','Floors protected, area cleaned, work guaranteed in writing.']],
wy:['Fixed price quoted before we start','Floor covers and shoe covers as standard','Photo report of what we found and fixed','Same-day slots for urgent jobs'],
fq:[['Do you charge a callout fee?','You get the full price before we start, including any callout charge, so there are no surprises.'],['Can you come the same day?','For urgent leaks and no-heating situations we prioritise same-day visits where we can.'],['Do you guarantee your work?','Yes. Work is guaranteed and we come back at no charge if the same fault returns.'],['Can you fit a new bathroom?','Yes, from design and supply to fitting, tiling and finishing.'],['Do you work weekends?','Yes, book a weekend slot online or call for emergencies.']],
sl:['Leak or burst pipe','Boiler or heating','Blocked drain','Bathroom or kitchen','Safety check or quote']},
hvac:{nm:'Heating and Cooling',acc:'#0ea5a4',acc2:'#e6f8f7',dark:'#0d1f24',fh:"'Barlow Condensed'",
h:['Cool in summer.','Warm in winter.','Comfortable always.'],lead:'AC repair, heating, installs and tune-ups. Same-day service, honest options and systems sized properly for your home.',
ph:['photo-1792799888905-8696bd32a11a','photo-1591357167522-61d54313c8a4','photo-1642749776312-aa42ce20c9f5','photo-1792799881226-e841c0f9c125','photo-1698479603408-1a66a6d9e80f','photo-1701058666995-07adcef94170'],
mq:['AC repair','Furnace repair','New installs','Maintenance plans','Duct cleaning','24/7 emergencies'],
sv:[['AC repair','Not cooling, strange noises or ice on the unit? Diagnosed and fixed fast.','wind','Same-day service'],['Heating repair','Furnaces and heat pumps repaired before the cold bites.','bolt','Emergency heat'],['New system installs','Right-sized equipment, clean install, financing options explained.','tool','Free estimates'],['Tune-ups and plans','Seasonal maintenance that cuts bills and avoids breakdowns.','clock','Priority booking'],['Indoor air quality','Filters, purifiers and duct cleaning for healthier air.','shield','Allergy friendly'],['Smart thermostats','Install and set up for lower bills and easier control.','smile','Rebate help']],
pr:[['Tell us the problem','Book online in a minute. We confirm and send a technician window.'],['Diagnose and quote','You get options and a flat price before anything is done.'],['Repair or install','Licensed technicians, clean work, old equipment hauled away.'],['Test and handover','We test, explain the system and register your warranty.']],
wy:['Flat-rate pricing, no hourly surprises','Technicians arrive in marked vehicles with shoe covers','Warranty registered for you','Options for every budget, repair or replace'],
fq:[['How do I know whether to repair or replace?','If a system is older than about 12 to 15 years or repairs are frequent, replacement is often cheaper long-term. We give both options in writing.'],['Do you offer emergency service?','Yes. Call and we prioritise no-cool and no-heat situations.'],['How often should I service my system?','Once a year, ideally before the season starts.'],['Do you provide free estimates for installs?','Yes, with a home check to size the system properly.'],['Do you offer financing?','Ask us. We explain the options before you decide.']],
sl:['AC repair','Heating repair','New system estimate','Maintenance plan','Air quality or thermostat']},
dental:{nm:'Dental Care',acc:'#3b8f7b',acc2:'#e8f4f0',dark:'#10241f',fh:"'Fraunces'",
h:['Dentistry that','feels calm,','looks natural.'],lead:'Check-ups, hygiene, whitening, Invisalign and emergencies. A relaxed team and clear prices, with online booking in under two minutes.',
ph:['photo-1777331903190-341a3dd0441b','photo-1629909613654-28e377c37b09','photo-1606811841689-23dfddce3e95','photo-1677026010083-78ec7f1b84ed','photo-1598256989800-fe5f95da9787','photo-1758691463582-11aea602cd4a'],
mq:['New patients welcome','Check-ups','Hygiene','Whitening','Aligners','Emergency dental'],
sv:[['Check-ups and cleans','Thorough exam, scale and polish, and a plan you understand.','smile','New patients welcome'],['Emergency appointments','Toothache, chips, lost fillings: seen quickly and out of pain.','bolt','Same-day slots'],['Whitening','Safe, supervised whitening for a brighter smile.','shield','Custom trays'],['Aligners and braces','Clear aligners and braces for teens and adults.','tool','Free consultation'],['Fillings, crowns, implants','Strong, natural-looking restorations that last.','drop','Clear costs'],['Kids and anxious patients','Gentle care at your pace, with time to talk.','clock','No judgement']],
pr:[['Book online','Pick a time that suits you. No phone queue.'],['Comfortable exam','Friendly welcome, gentle exam, X-rays only if needed.'],['Your plan, in writing','Clear options and costs before any treatment.'],['Treatment and follow-up','Gentle treatment and reminders so you stay on track.']],
wy:['Written treatment plans and costs','Gentle approach for nervous patients','Evening and weekend appointments where available','Reminders by text so you never miss a visit'],
fq:[['I am nervous about the dentist. Can you help?','Absolutely. Tell us when you book and we will go at your pace.'],['Do you accept new patients?','Yes, and you can book a new patient exam online.'],['Do you see emergencies?','Yes. Call us and we will fit you in as soon as possible.'],['How much does a check-up cost?','Prices depend on your plan or insurance. We confirm costs before any treatment.'],['Can I bring my children?','Yes, families are welcome.']],
sl:['New patient check-up','Hygiene clean','Emergency or toothache','Whitening or cosmetic','Aligners consultation']},salon:{nm:'Hair and Beauty',acc:'#c0476b',acc2:'#fdecf1',dark:'#1d1117',fh:"'Fraunces'",
h:['Hair that feels','like you, only','better.'],lead:'Braids, natural hair, cuts, colour and treatments. Book your seat online in two minutes and skip the waiting.',
ph:['Md_DhaFsnCQ','_Fy7Kq0w6OI','g0cSOCHaHiY','LGXN4OSQSa4','wJoB8D3hnzc','jsuWg7IXx1k'],
mq:['Braids','Natural hair','Cuts and styling','Colour','Treatments','Walk-ins welcome'],
sv:[['Braids and twists','Neat, long-lasting braids and twists done by stylists who take their time.','smile','Book your seat'],['Natural hair care','Wash, treatment and styling that keeps natural hair healthy.','drop','Gentle products'],['Cuts and styling','Cuts, blow-dry and styling for everyday and special occasions.','tool','Walk-ins welcome'],['Colour','Colour and highlights matched to your skin tone and hair.','wind','Patch test first'],['Treatments','Deep conditioning and scalp treatments to repair and protect.','shield','Ask for a plan'],['Bridal and events','Hair for weddings, kitchen parties and graduations.','bolt','Book ahead']],
pr:[['Pick your service','Choose the style or treatment you want and a day that suits you.'],['Confirm your time','We confirm by WhatsApp so you never arrive to a full chair.'],['Relax in the chair','A clear time estimate before we start, no surprises.'],['Walk out happy','Aftercare tips so your style lasts.']],
wy:['Booked times, so less waiting','Clean tools and clean chairs every visit','Clear time estimates before we start','Confirmation by WhatsApp'],
fq:[['Do I need to book?','Walk-ins are welcome, but booking guarantees your seat and saves you waiting.'],['How long does a braiding appointment take?','It depends on the style and length. We give you an estimate when you book.'],['Can I bring my own hair?','Yes. Tell us when you book so we can plan the time.'],['How do I pay?','Ask the salon about cash and mobile money options.'],['Can you do hair for weddings?','Yes, book ahead and tell us the date.']],
sl:['Braids or twists','Natural hair care','Cut or style','Colour','Bridal or event hair']},
fashion:{nm:'Fashion Boutique',acc:'#a16207',acc2:'#fbf3e0',dark:'#17130c',fh:"'Fraunces'",
h:['Dress the way','you want to be','remembered.'],lead:'New arrivals, outfits for work, church and weekends, and styling help in store. Reserve a try-on slot online.',
ph:['xXJ6utyoSw0','ycVFts5Ma4s','2gLL2ZgBlcU','7KkDiSs5UdQ','qnKhZJPKFD8','knKm7u_7Ihw'],
mq:['New arrivals','Dresses','Menswear','Accessories','Shoes','Styling help'],
sv:[['New arrivals','Fresh styles in store every week. Message us to see what just came in.','smile','See what is new'],['Occasion outfits','Church, weddings, graduations and work: outfits that fit the moment.','bolt','Styling help'],['Everyday wear','Comfortable pieces you can mix and match.','tool','Mix and match'],['Accessories and shoes','Belts, bags, jewellery and shoes to finish the look.','shield','Complete the look'],['Try-on appointments','Reserve a time and we set aside pieces for you.','clock','Reserve a slot'],['Orders and delivery','Ask about reserving items and delivery in town.','wind','Ask on WhatsApp']],
pr:[['Choose what you need','Tell us the occasion and your size.'],['Reserve a time','Pick a day and time to try things on.'],['Try on in store','We set pieces aside and help you style them.'],['Take it home','Pay and go, or ask about delivery.']],
wy:['Styles picked for real occasions','Try-on slots so you are never rushed','Friendly styling help in store','Order and reserve by WhatsApp'],
fq:[['Can I reserve something?','Yes. Message us on WhatsApp and we will hold it for you.'],['Do you do delivery?','Ask the shop about delivery in your area.'],['Can I exchange an item?','Ask in store about the exchange policy.'],['How do I pay?','Ask about cash and mobile money.'],['Do you help with styling?','Yes. Tell us the occasion and budget.']],
sl:['Try-on appointment','New arrivals','Outfit for an occasion','Accessories or shoes','Reserve an item']},
home:{nm:'Furniture and Home',acc:'#8a5a3c',acc2:'#f6ece5',dark:'#1c1511',fh:"'Fraunces'",
h:['Furniture that','makes a house','feel like home.'],lead:'Sofas, beds, dining sets and home essentials. Visit the showroom, book a viewing, and ask about delivery.',
ph:['oEQs3mhCBqY','rItWuQHaOpM','17CoQYhIXEc','olf4wlZgmGk','9EJSxXkikuU','D3r0iKZ8YxE'],
mq:['Sofas','Beds','Dining sets','Wardrobes','Office furniture','Delivery'],
sv:[['Living room','Sofas, coffee tables and TV units for every space and budget.','smile','Visit the showroom'],['Bedroom','Beds, mattresses and wardrobes built for comfort.','clock','Ask about sizes'],['Dining','Dining tables and chairs for family meals and guests.','tool','See what is in stock'],['Office and study','Desks and chairs for work from home.','shield','Practical designs'],['Custom orders','Ask about made-to-order pieces and finishes.','bolt','Tell us your size'],['Delivery','Ask about delivery and setup at your home.','wind','Ask on WhatsApp']],
pr:[['Tell us what you need','Room, size and budget.'],['Book a showroom viewing','Pick a time and we show you the options.'],['Choose and confirm','Confirm sizes, colours and the price in writing.'],['Delivery','We arrange delivery and setup.']],
wy:['Prices confirmed in writing','Viewing slots, no rushing','Delivery arranged for you','Help choosing sizes that fit'],
fq:[['Can I see the furniture before buying?','Yes. Book a viewing and visit the showroom.'],['Do you deliver?','Ask about delivery to your area.'],['Can I order a custom size?','Ask the showroom about made-to-order options.'],['How do I pay?','Ask about deposits and payment options.'],['Is there a warranty?','Ask the showroom about guarantees on each item.']],
sl:['Showroom viewing','Living room','Bedroom','Dining set','Custom order or delivery']},
hardware:{nm:'Hardware and Building Supplies',acc:'#b45309',acc2:'#fff4dc',dark:'#161a1f',fh:"'Barlow Condensed'",
h:['Everything to','build it right,','in one stop.'],lead:'Building materials, tools, plumbing and electrical supplies. Send your list, we get it ready, you collect or we deliver.',
ph:['E0UsyAmOdeg','G5i9LQ7sPOw','ciY4tc7539I','UHXBNCK7Hu4','l4NVUEchK94','OqJ_YPwRAXY'],
mq:['Cement','Roofing sheets','Paint','Plumbing','Electrical','Tools'],
sv:[['Building materials','Cement, blocks, roofing sheets and timber for your project.','roof','Quotes on request'],['Tools and equipment','Hand tools and power tools for home and site.','tool','Trade and retail'],['Plumbing','Pipes, fittings, taps and tanks.','drop','Fittings in stock'],['Electrical','Cables, switches, lighting and fittings.','bolt','Safe, certified items'],['Paint and finishes','Paint, brushes and finishing supplies.','smile','Colour matching'],['Orders and delivery','Send your list and we prepare it. Ask about delivery.','clock','Ready when you arrive']],
pr:[['Send your list','Message or book online with what you need.'],['We confirm stock and price','You get a clear price before you pay.'],['We prepare your order','Ready to collect at the time you choose.'],['Collect or deliver','Collect in store or ask about delivery.']],
wy:['Order ready when you arrive','Prices confirmed before you pay','Trade and retail customers welcome','Help choosing the right materials'],
fq:[['Can I send my list on WhatsApp?','Yes. Send it and we confirm stock and price.'],['Do you deliver?','Ask about delivery to your site.'],['Do you give trade prices?','Ask about contractor and bulk pricing.'],['How do I pay?','Ask about cash, transfer and mobile money.'],['Can I return unused items?','Ask in store about the return policy.']],
sl:['Collect an order','Building materials','Plumbing or electrical','Tools','Delivery quote']}
};
T.roof.fqs=T.roof.fq;
var $=function(s,e){return (e||document).querySelector(s)};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function iu(id,w,h,q){return id.indexOf('photo-')===0?U+id+'?w='+w+'&h='+h+'&fit=crop&q='+q+'&auto=format':'https://unsplash.com/photos/'+id+'/download?w='+w+'&q='+q+'&auto=format&fit=crop'}
function im(id,w,h,alt,eager){return '<img src="'+iu(id,w,h,75)+'" alt="'+esc(alt||'')+'" width="'+w+'" height="'+h+'" '+(eager?'fetchpriority="high"':'loading="lazy"')+' onerror="this.parentNode.classList.add(\'noimg\');this.remove()">'}
var slug=(window.SLUG||location.pathname.split('/')[2]||location.hash.replace('#','').split('/')[0]||'').toLowerCase();
var D=(window.DEMOS||[]).filter(function(x){return x.s===slug})[0]||(window.DEMOS||[])[0];
var C=T[D.t]||T.roof,name=D.n,city=D.c;
var tel='tel:'+D.p.replace(/[^+\d]/g,'');var wa='https://wa.me/'+D.p.replace(/\D/g,'');
var r=document.documentElement.style;r.setProperty('--acc',C.acc);r.setProperty('--acc2',C.acc2);r.setProperty('--dark',C.dark);r.setProperty('--fh',C.fh+(C.fh.indexOf('Fraunces')>0?',Georgia,serif':',Impact,"Arial Narrow",sans-serif'));
document.title=name+' | '+C.nm+' in '+city+' (website concept by Alldit)';
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var hasR=!!(D.r&&D.v);var stars=Math.round(D.r||0);var starTxt=hasR?'★★★★★'.slice(0,stars)+'☆☆☆☆☆'.slice(0,5-stars):'';
var PAGES=[['home','Home'],['services','Services'],['process','How it works'],['projects','Projects'],['reviews','Reviews & areas'],['faq','FAQ'],['book','Book online']];
function shell(){
document.body.innerHTML='<div class="banner"><b>Free website concept for '+esc(name)+'</b> by Alldit. Not affiliated with the business. Built from public listing details. <a href="mailto:alldit.team@gmail.com?subject='+encodeURIComponent('Website for '+name)+'">Want it live? Email George.</a></div>'+
'<header><div class="w nav"><a class="logo" href="#/home"><b class="mono">'+esc(mono(name))+'</b><span>'+esc(name)+'</span></a><nav class="links" id="links">'+PAGES.map(function(p){return '<a href="#/'+p[0]+'" data-p="'+p[0]+'">'+p[1]+'</a>'}).join('')+'</nav><a class="btn call" href="'+tel+'">Call '+esc(D.p)+'</a><button class="burger" id="bg" aria-label="Menu">☰</button></div></header>'+
'<main id="view"></main>'+
'<footer><div class="w"><div class="grid"><div><h4>'+esc(name)+'</h4><p>'+esc(C.nm)+' in '+esc(city)+'.</p><p style="margin-top:10px">'+esc(D.a||'')+'</p></div><div><h4>Pages</h4>'+PAGES.map(function(p){return '<a href="#/'+p[0]+'">'+p[1]+'</a>'}).join('')+'</div><div><h4>Contact</h4><a href="'+tel+'">'+esc(D.p)+'</a><a href="'+wa+'">WhatsApp</a></div><div><h4>About this page</h4><p>Concept website by Alldit using public business listing details'+(hasR?' ('+D.r+' stars, '+D.v+' reviews)':'')+'. Photos are stock images, and the logo mark is a placeholder; your own photos and logo replace them. Company details and prices are placeholders to confirm with the owner.</p></div></div></div></footer>'+
'<div class="pitch" id="pitch"><div><b>Love it? It can be yours.</b><span>Live in days, mobile-ready, online booking included.</span></div><a class="btn" href="mailto:alldit.team@gmail.com?subject='+encodeURIComponent('Website for '+name)+'">Get this site</a><button class="x" aria-label="Close" onclick="this.parentNode.remove()">×</button></div>'+
'<div class="curtain" id="cur"><span>'+esc(name.split(' ')[0])+'</span></div>';
$('#bg').onclick=function(){$('#links').classList.toggle('open')};
}
function hero(){
var lines=C.h.map(function(l){return '<span class="line"><span>'+esc(l)+'</span></span>'}).join('');
return '<section class="hero"><div class="bg" data-par>'+im(C.ph[0],1600,1000,C.nm+' in '+city,1)+'</div><div class="blob"><div class="m" id="mph">'+im(C.ph[1],700,700,'')+'</div></div><div class="w in"><div class="badge rv">'+(hasR?'<b>'+starTxt+'</b> '+D.r+' from '+D.v+' Google reviews':'<b>Online booking</b> for '+esc(city)+' customers')+'</div><h1 id="h1">'+lines+'</h1><p class="lead rv">'+esc(C.lead)+'</p><div class="cta rv"><a class="btn" href="#/book">Book online in 2 minutes →</a><a class="btn ghost" href="'+tel+'">Call '+esc(D.p)+'</a></div></div></section>'+
'<div class="marq"><div id="mq">'+[1,2,3,4].map(function(){return C.mq.map(function(m){return '<span>'+esc(m)+'</span><i>'+(GL[D.t]||'\u2726')+'</i>'}).join('')}).join('')+'</div></div>';
}
function stats(){return '<div class="w"><div class="stats rv">'+(hasR?'<div><b data-n="'+D.r+'">'+D.r+'</b><span>Google rating</span></div><div><b data-n="'+D.v+'">'+D.v+'</b><span>Google reviews</span></div>':'<div><b>24/7</b><span>online booking</span></div><div><b>WhatsApp</b><span>booking confirmations</span></div>')+'<div><b>2 min</b><span>to book online</span></div><div><b>'+esc(city)+'</b><span>and surrounding areas</span></div></div></div>'}
function cards(list,n){return '<div class="grid g3">'+list.slice(0,n||99).map(function(s){return '<a class="card rv" href="#/book" style="text-decoration:none"><div class="ic">'+ic(s[2])+'</div><h3>'+esc(s[0])+'</h3><p>'+esc(s[1])+'</p><small>'+esc(s[3])+' →</small></a>'}).join('')+'</div>'}
function steps(){return '<div class="steps">'+C.pr.map(function(s){return '<div class="step rv"><div><h3>'+esc(s[0])+'</h3><p>'+esc(s[1])+'</p></div></div>'}).join('')+'</div>'}
function ba(){var x=BAX[D.t]||BAX.roof;return '<div class="ba rv" id="ba"><img class="b" style="filter:'+x.b[1]+'" src="'+iu(C.ph[2],1200,750,72)+'" alt="Before (illustrative)"><img class="a" style="filter:'+x.a[1]+'" src="'+iu(C.ph[2],1200,750,72)+'" alt="After (illustrative)"><div class="h"></div><em style="left:14px">'+x.b[0]+'</em><em style="right:14px">'+x.a[0]+'</em><input type="range" min="0" max="100" value="50" aria-label="Before and after slider"></div><p class="mut" style="font-size:13px;margin-top:10px;color:var(--mut)">Illustration: one stock photo edited to show the idea. '+esc(name)+'\'s own before-and-after job photos go here.</p>'}
function faq(){return C.fq.map(function(f){return '<details class="rv"><summary>'+esc(f[0])+'</summary><p>'+esc(f[1])+'</p></details>'}).join('')}
function band(){return '<section class="sec"><div class="w"><div class="cta-band rv"><h2>Ready when you are.</h2><p style="font-size:19px;max-width:560px">Book a time online or call '+esc(D.p)+'. '+esc(name)+' serves '+esc(city)+' and nearby.</p><a class="btn" href="#/book">Book now →</a></div></div></section>'}
function pg(t,p){return '<section class="pg"><div class="w"><span class="eyebrow">'+esc(name)+'</span><h1 style="font-size:clamp(44px,8vw,96px)">'+esc(t)+'</h1><p>'+esc(p)+'</p></div></section>'}
var V={
home:function(){return hero()+stats()+
'<section class="sec"><div class="w"><span class="eyebrow">What we do</span><h2 class="rv">'+esc(C.nm)+' for '+esc(city)+'</h2><div style="height:36px"></div>'+cards(C.sv,6)+'</div></section>'+
'<section class="sec dark"><div class="w split"><div class="ph rv">'+im(C.ph[4],900,700,'')+'</div><div><span class="eyebrow">Why choose us</span><h2 class="rv">Straight answers. Work that lasts.</h2><ul class="tick rv">'+C.wy.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul><div style="height:28px"></div><a class="btn" href="#/process">See how it works →</a></div></div></section>'+
band()},
services:function(){return pg('Services','Everything '+name+' offers in '+city+', in plain English.')+'<section class="sec"><div class="w">'+cards(C.sv)+'</div></section>'+band()},
process:function(){return pg('How it works','Four steps from first message to finished job.')+'<section class="sec dark"><div class="w">'+steps()+'</div></section>'+'<section class="sec"><div class="w split"><div><span class="eyebrow">Our promise</span><h2 class="rv">What you can count on</h2><ul class="tick rv">'+C.wy.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></div><div class="ph rv">'+im(C.ph[5],900,700,'')+'</div></div></section>'+band()},
projects:function(){return pg('Projects','A look at the standard of work you can expect. Replace with real job photos.')+'<section class="sec"><div class="w"><div class="gal">'+C.ph.slice(1).concat(C.ph.slice(0,1)).map(function(p,i){return '<div class="ph rv">'+im(p,i?600:1200,i?600:700,'Project photo')+'</div>'}).join('')+'</div></div></section>'+band()},
reviews:function(){return pg('Reviews and areas','What customers say on Google, and where we work.')+'<section class="sec"><div class="w split"><div><div class="big">'+(hasR?'<b>'+D.r+'</b><div><div class="stars">'+starTxt+'</div><p style="color:var(--mut)">'+D.v+' Google reviews</p></div>':'<b>Reviews</b><div><p style="color:var(--mut)">Your Google reviews appear here once your listing is connected.</p></div>')+'</div><p style="margin-top:22px;color:var(--mut);max-width:520px">Real customer reviews from Google would be displayed here, with names and dates, once the owner approves. We never invent testimonials.</p></div><div><span class="eyebrow">Areas we cover</span><h3>'+esc(city)+' and nearby</h3><div class="areas"><span>'+esc(city)+'</span><span>Surrounding towns</span><span>Within 25 miles</span></div><p style="margin-top:18px;color:var(--mut)">'+esc(D.a||'')+'</p></div></div></section>'+band()},
faq:function(){return pg('FAQ','Quick answers before you book.')+'<section class="sec"><div class="w" style="max-width:820px">'+faq()+'</div></section>'+band()},
book:function(){return pg('Book online','Pick a service, a day and a time. Takes about two minutes.')+'<section class="sec"><div class="w"><div class="bk"><div class="panel" id="bkp"></div><aside class="side"><span class="eyebrow">Prefer to talk?</span><h3>Call or message</h3><p>Speak to a real person at '+esc(name)+'.</p><a href="'+tel+'">'+esc(D.p)+'</a><a href="'+wa+'" style="font-size:22px;margin-top:8px">WhatsApp us</a></aside></div></div></section>'}
};
function booking(){
var S={step:0,sv:'',date:null,time:'',nm:'',ph:'',em:'',nt:''},box=$('#bkp'),cal=new Date();cal.setDate(1);
var slots=['8:00 AM','9:00 AM','10:00 AM','11:00 AM','12:00 PM','1:00 PM','2:00 PM','3:00 PM','4:00 PM'];
var titles=['What do you need?','Choose a day','Choose a time','Your details','Confirm your booking'];
function fmt(d){return d.toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric'})}
function draw(){
var h='<div class="prog">'+titles.map(function(_,i){return '<i class="'+(i<=S.step?'on':'')+'"></i>'}).join('')+'</div><h3 style="margin-bottom:20px">'+titles[S.step]+'</h3>';
if(S.step===0)h+='<div class="opts">'+C.sl.map(function(s){return '<button type="button" class="opt'+(S.sv===s?' sel':'')+'" data-v="'+esc(s)+'">'+esc(s)+'</button>'}).join('')+'</div>';
if(S.step===1){var y=cal.getFullYear(),m=cal.getMonth(),first=new Date(y,m,1).getDay(),dim=new Date(y,m+1,0).getDate(),today=new Date();today.setHours(0,0,0,0);var max=new Date(today);max.setDate(max.getDate()+60);
h+='<div class="cal"><div class="hd"><button type="button" id="pv" aria-label="Previous month">‹</button><span>'+cal.toLocaleDateString(undefined,{month:'long',year:'numeric'})+'</span><button type="button" id="nx" aria-label="Next month">›</button></div><div class="gr">'+['S','M','T','W','T','F','S'].map(function(d){return '<div class="dn">'+d+'</div>'}).join('');
for(var i=0;i<first;i++)h+='<div></div>';
for(var d=1;d<=dim;d++){var dt=new Date(y,m,d),off=dt<=today||dt>max||dt.getDay()===0,sel=S.date&&S.date.getTime()===dt.getTime();h+='<button type="button" class="d'+(sel?' sel':'')+'" data-d="'+dt.getTime()+'"'+(off?' disabled':'')+'>'+d+'</button>'}
h+='</div></div>'}
if(S.step===2)h+='<p style="color:var(--mut)">'+esc(fmt(S.date))+'</p><div class="slots">'+slots.map(function(t){return '<button type="button" class="opt'+(S.time===t?' sel':'')+'" data-t="'+t+'">'+t+'</button>'}).join('')+'</div>';
if(S.step===3)h+='<label class="f">Full name<input id="fn" autocomplete="name" value="'+esc(S.nm)+'"><span class="er" id="e1"></span></label><label class="f">Phone<input id="fp" type="tel" autocomplete="tel" value="'+esc(S.ph)+'"><span class="er" id="e2"></span></label><label class="f">Email (optional)<input id="fe" type="email" autocomplete="email" value="'+esc(S.em)+'"><span class="er" id="e3"></span></label><label class="f">Anything we should know?<textarea id="fm" rows="3">'+esc(S.nt)+'</textarea></label>';
if(S.step===4)h+='<div class="sum"><div><span>Service</span><b>'+esc(S.sv)+'</b></div><div><span>Day</span><b>'+esc(fmt(S.date))+'</b></div><div><span>Time</span><b>'+S.time+'</b></div><div><span>Name</span><b>'+esc(S.nm)+'</b></div><div><span>Phone</span><b>'+esc(S.ph)+'</b></div></div><p style="margin-top:16px;color:var(--mut);font-size:14px">Demo only: in the live site this request is sent to the owner by email and WhatsApp and the customer gets a confirmation text.</p>';
if(S.step===5)h='<div style="text-align:center;padding:30px 0"><div class="ic" style="width:80px;height:80px;margin:0 auto 20px;border-radius:50%;background:var(--acc);color:#fff;display:grid;place-items:center;font-size:40px">✓</div><h3>Request received</h3><p style="color:var(--mut);margin-top:12px">Thanks '+esc(S.nm.split(' ')[0])+'. '+esc(name)+' will confirm '+esc(fmt(S.date))+' at '+S.time+' shortly. (Demo)</p></div>';
if(S.step<5)h+='<div class="nv"><button type="button" class="btn ghost" id="bk" style="color:var(--ink)"'+(S.step?'':' disabled')+'>Back</button><button type="button" class="btn" id="nx2"'+(ok()?'':' disabled')+'>'+(S.step===4?'Confirm booking':'Continue')+'</button></div>';
box.innerHTML=h;wire()}
function ok(){return S.step===0?!!S.sv:S.step===1?!!S.date:S.step===2?!!S.time:true}
function wire(){
box.querySelectorAll('[data-v]').forEach(function(b){b.onclick=function(){S.sv=b.dataset.v;draw()}});
box.querySelectorAll('[data-d]').forEach(function(b){b.onclick=function(){S.date=new Date(+b.dataset.d);draw()}});
box.querySelectorAll('[data-t]').forEach(function(b){b.onclick=function(){S.time=b.dataset.t;draw()}});
var p=$('#pv',box),n=$('#nx',box);if(p)p.onclick=function(){cal.setMonth(cal.getMonth()-1);draw()};if(n)n.onclick=function(){cal.setMonth(cal.getMonth()+1);draw()};
var b=$('#bk',box);if(b)b.onclick=function(){S.step--;draw()};
var nx=$('#nx2',box);if(nx)nx.onclick=function(){
if(S.step===3){S.nm=$('#fn').value.trim();S.ph=$('#fp').value.trim();S.em=$('#fe').value.trim();S.nt=$('#fm').value;var bad=0;
$('#e1').textContent=S.nm.length<2?(bad=1,'Please enter your name'):'';$('#e2').textContent=S.ph.replace(/\D/g,'').length<7?(bad=1,'Enter a phone number we can reach'):'';$('#e3').textContent=S.em&&!/^\S+@\S+\.\S+$/.test(S.em)?(bad=1,'That email looks incomplete'):'';if(bad)return}
S.step++;draw();box.scrollIntoView({block:'nearest',behavior:reduce?'auto':'smooth'})};
}
draw()}
var lenis=null;
function after(page){
window.scrollTo(0,0);if(lenis)lenis.scrollTo(0,{immediate:true});
document.querySelectorAll('.links a').forEach(function(a){a.classList.toggle('on',a.dataset.p===page)});$('#links').classList.remove('open');
if(page==='book')booking();
var ba=$('#ba');if(ba){var inp=$('input',ba),a=$('.a',ba),h=$('.h',ba);inp.oninput=function(){a.style.clipPath='inset(0 0 0 '+inp.value+'%)';h.style.left=inp.value+'%'}}
if(reduce||!window.gsap){document.querySelectorAll('.rv').forEach(function(e){e.style.opacity=1;e.style.transform='none'});return}
var g=gsap;g.registerPlugin(ScrollTrigger);ScrollTrigger.getAll().forEach(function(t){t.kill()});
document.querySelectorAll('#h1 .line>span').forEach(function(s,i){g.from(s,{yPercent:115,duration:1.1,ease:'expo.out',delay:.15+i*.12})});
g.utils.toArray('.rv').forEach(function(e,i){g.fromTo(e,{opacity:0,y:34},{opacity:1,y:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 90%',once:true}})});
var bgp=$('[data-par] img');if(bgp)g.to(bgp,{yPercent:-9,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
var mq=$('#mq');if(mq)g.to(mq,{xPercent:-25,ease:'none',repeat:-1,duration:26});
var m=$('#mph');if(m){var shapes=['polygon(50% 0,80% 10%,100% 40%,92% 78%,60% 100%,25% 92%,0 60%,8% 24%)','polygon(30% 4%,72% 0,98% 30%,100% 70%,70% 96%,28% 100%,2% 66%,4% 28%)','polygon(50% 2%,90% 20%,96% 60%,74% 98%,34% 94%,6% 74%,10% 30%,28% 8%)'];var tl=g.timeline({repeat:-1,yoyo:true});shapes.forEach(function(s){tl.to(m,{clipPath:s,duration:3.2,ease:'sine.inOut'})});
g.to('.blob',{y:-60,rotate:4,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}})}
document.querySelectorAll('.stats b[data-n]').forEach(function(b){var v=parseFloat(b.dataset.n),o={x:0},dec=String(b.dataset.n).indexOf('.')>-1;g.to(o,{x:v,duration:1.8,ease:'power2.out',scrollTrigger:{trigger:b,start:'top 92%',once:true},onUpdate:function(){b.textContent=dec?o.x.toFixed(1):Math.round(o.x)}})});
document.querySelectorAll('.card').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left)})});
}

function mono(n){var w=n.replace(/[&\-]/g,' ').split(/\s+/).filter(function(x){return x&&!/^(the|ltd|limited|and)$/i.test(x)});return ((w[0]||'A')[0]+(w[1]?w[1][0]:'')).toUpperCase()}
document.body.setAttribute('data-t',D.t);
var MR={roof:'4px 4px 14px 14px',plumb:'50% 50% 50% 8px',hvac:'50%',dental:'14px 14px 14px 4px',salon:'50% 50% 8px 50%',fashion:'0',home:'12px 12px 2px 2px',hardware:'3px'};
r.setProperty('--mr',MR[D.t]||'8px');
var GL={roof:'\u25B2',plumb:'\u25CF',hvac:'\u2744',dental:'\u2726',salon:'\u2740',fashion:'\u25C6',home:'\u25A0',hardware:'\u2699'};
var TS={ /* [start, full, end] clip paths per niche */
roof:['polygon(50% 100%,50% 100%,50% 100%,50% 100%)','polygon(-5% -5%,105% -5%,105% 105%,-5% 105%)','polygon(50% 0,50% 0,50% 0,50% 0)'],
plumb:['circle(0% at 50% 100%)','circle(150% at 50% 100%)','circle(0% at 50% 0%)'],
hvac:['circle(0% at 50% 50%)','circle(150% at 50% 50%)','circle(0% at 50% 50%)'],
dental:['inset(50% 50% 50% 50% round 50%)','inset(0% 0% 0% 0% round 0%)','inset(50% 50% 50% 50% round 50%)'],
salon:['ellipse(0% 0% at 0% 100%)','ellipse(160% 160% at 0% 100%)','ellipse(0% 0% at 100% 0%)'],
fashion:['inset(0 50% 0 50%)','inset(0 0% 0 0%)','inset(0 50% 0 50%)'],
home:['inset(0 100% 0 0)','inset(0 0% 0 0)','inset(0 0 0 100%)'],
hardware:['polygon(0 0,0 0,-30% 100%,-30% 100%)','polygon(0 0,130% 0,100% 100%,-30% 100%)','polygon(130% 0,130% 0,100% 100%,100% 100%)']};
var FXS={
roof:{n:90,mk:function(w,h){return {x:Math.random()*w*1.2,y:Math.random()*h,l:10+Math.random()*16,v:9+Math.random()*7}},st:function(p,w,h){p.x-=p.v*.35;p.y+=p.v;if(p.y>h){p.y=-20;p.x=Math.random()*w*1.2}},dr:function(c,p){c.strokeStyle='rgba(190,215,240,.55)';c.lineWidth=1.3;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x+p.l*.35,p.y-p.l);c.stroke()}},
plumb:{n:46,mk:function(w,h){return {x:Math.random()*w,y:Math.random()*h,r:3+Math.random()*10,v:.5+Math.random()*1.2,ph:Math.random()*6}},st:function(p,w,h,t){p.y-=p.v;p.x+=Math.sin(t/700+p.ph)*.5;if(p.y<-20){p.y=h+20;p.x=Math.random()*w}},dr:function(c,p){c.strokeStyle='rgba(180,225,255,.65)';c.fillStyle='rgba(180,225,255,.12)';c.lineWidth=1.4;c.beginPath();c.arc(p.x,p.y,p.r,0,6.3);c.fill();c.stroke();c.beginPath();c.arc(p.x-p.r*.3,p.y-p.r*.3,p.r*.22,0,6.3);c.fillStyle='rgba(255,255,255,.7)';c.fill()}},
hvac:{n:70,mk:function(w,h,i){return {x:Math.random()*w,y:Math.random()*h,r:1.5+Math.random()*3.5,v:.4+Math.random()*1,ph:Math.random()*6,warm:i%4===0}},st:function(p,w,h,t){p.y+=p.warm?-p.v:p.v;p.x+=Math.sin(t/900+p.ph)*.7;if(p.y>h+10)p.y=-10;if(p.y<-10)p.y=h+10},dr:function(c,p){c.fillStyle=p.warm?'rgba(255,170,90,.5)':'rgba(220,245,255,.8)';c.beginPath();c.arc(p.x,p.y,p.r,0,6.3);c.fill()}},
dental:{n:26,mk:function(w,h){return {x:Math.random()*w,y:Math.random()*h,r:6+Math.random()*14,ph:Math.random()*6,sp:.6+Math.random()*1.4}},st:function(p,w,h,t){p.a=.5+.5*Math.sin(t/1000*p.sp+p.ph)},dr:function(c,p){c.save();c.translate(p.x,p.y);c.globalAlpha=Math.max(0,p.a)*.9;c.fillStyle='#fff';c.beginPath();var R=p.r;c.moveTo(0,-R);c.quadraticCurveTo(0,0,R,0);c.quadraticCurveTo(0,0,0,R);c.quadraticCurveTo(0,0,-R,0);c.quadraticCurveTo(0,0,0,-R);c.fill();c.restore()}},
salon:{n:34,mk:function(w,h){return {x:Math.random()*w,y:Math.random()*h,r:4+Math.random()*8,v:.4+Math.random()*.8,ph:Math.random()*6,rot:Math.random()*6}},st:function(p,w,h,t){p.y+=p.v;p.x+=Math.sin(t/1100+p.ph)*.9;p.rot+=.012;if(p.y>h+20){p.y=-20;p.x=Math.random()*w}},dr:function(c,p){c.save();c.translate(p.x,p.y);c.rotate(p.rot);c.fillStyle='rgba(255,205,220,.5)';c.beginPath();c.ellipse(0,0,p.r,p.r*.45,0,0,6.3);c.fill();c.restore()}},
fashion:{n:22,mk:function(w,h){return {x:Math.random()*w,y:Math.random()*h,l:60+Math.random()*140,v:.6+Math.random()*1.4}},st:function(p,w,h){p.x+=p.v;p.y-=p.v*.35;if(p.x>w+200){p.x=-200;p.y=Math.random()*h}},dr:function(c,p){var g=c.createLinearGradient(p.x-p.l,p.y,p.x,p.y);g.addColorStop(0,'rgba(255,230,170,0)');g.addColorStop(1,'rgba(255,230,170,.55)');c.strokeStyle=g;c.lineWidth=1.2;c.beginPath();c.moveTo(p.x-p.l,p.y+p.l*.35);c.lineTo(p.x,p.y);c.stroke()}},
home:{n:55,mk:function(w,h){return {x:Math.random()*w,y:Math.random()*h,r:.8+Math.random()*2.2,v:.15+Math.random()*.4,ph:Math.random()*6}},st:function(p,w,h,t){p.y-=p.v;p.x+=Math.sin(t/1500+p.ph)*.3;if(p.y<-5){p.y=h+5;p.x=Math.random()*w}},dr:function(c,p){c.fillStyle='rgba(255,236,200,.55)';c.beginPath();c.arc(p.x,p.y,p.r,0,6.3);c.fill()},bg:function(c,w,h){var g=c.createLinearGradient(w*.9,0,w*.3,h);g.addColorStop(0,'rgba(255,230,170,.22)');g.addColorStop(1,'rgba(255,230,170,0)');c.fillStyle=g;c.beginPath();c.moveTo(w*.8,0);c.lineTo(w,0);c.lineTo(w*.45,h);c.lineTo(w*.1,h);c.closePath();c.fill()}},
hardware:{n:0,spark:1}
};
function startFX(){
var cfg=FXS[D.t];if(!cfg||reduce)return;var hero=$('.hero');if(!hero)return;
var cv=document.createElement('canvas');cv.className='fx';hero.insertBefore(cv,hero.querySelector('.in'));
var c=cv.getContext('2d'),w=0,h=0,P=[],on=true,sp=[];
function size(){w=cv.width=hero.clientWidth;h=cv.height=hero.clientHeight;P=[];for(var i=0;i<cfg.n;i++)P.push(cfg.mk(w,h,i))}
size();window.addEventListener('resize',size);
if('IntersectionObserver' in window)new IntersectionObserver(function(e){on=e[0].isIntersecting}).observe(hero);
function frame(t){requestAnimationFrame(frame);if(!on)return;c.clearRect(0,0,w,h);
if(cfg.bg)cfg.bg(c,w,h);
if(cfg.spark){if(Math.random()<.35)sp.push({x:w*(.2+Math.random()*.6),y:h*.85,vx:(Math.random()-.5)*5,vy:-3-Math.random()*5,l:1});
for(var i=sp.length-1;i>=0;i--){var s=sp[i];s.vy+=.18;s.x+=s.vx;s.y+=s.vy;s.l-=.016;if(s.l<=0){sp.splice(i,1);continue}c.strokeStyle='rgba(255,'+(150+s.l*90|0)+',60,'+s.l+')';c.lineWidth=1.8;c.beginPath();c.moveTo(s.x,s.y);c.lineTo(s.x-s.vx*2,s.y-s.vy*2);c.stroke()}return}
for(var j=0;j<P.length;j++){cfg.st(P[j],w,h,t);cfg.dr(c,P[j])}}
requestAnimationFrame(frame)}
var BAX={
roof:{b:['Weathered','grayscale(.55) sepia(.45) brightness(.72) contrast(.85)'],a:['Restored','saturate(1.15) brightness(1.05) contrast(1.05)']},
plumb:{b:['Leaking and stained','sepia(.65) hue-rotate(-25deg) brightness(.7) contrast(.9)'],a:['Fixed and spotless','saturate(1.1) brightness(1.08)']},
hvac:{b:['Stuffy and hot','sepia(.5) saturate(1.5) hue-rotate(-30deg) brightness(.9)'],a:['Cool and comfortable','saturate(1.05) hue-rotate(8deg) brightness(1.06)']},
dental:{b:['Before whitening','sepia(.7) saturate(1.3) brightness(.92)'],a:['After whitening','brightness(1.12) saturate(1.05) contrast(1.03)']},
salon:{b:['Dull and tired','saturate(.45) brightness(.82) contrast(.88)'],a:['Fresh and shiny','saturate(1.2) brightness(1.06) contrast(1.06)']},
fashion:{b:['Plain','grayscale(1) brightness(.9)'],a:['Styled','saturate(1.15) contrast(1.05)']},
home:{b:['Empty and cold','grayscale(.8) brightness(.8) contrast(.9)'],a:['Warm and home-ready','sepia(.15) saturate(1.15) brightness(1.06)']},
hardware:{b:['Bare site','grayscale(.9) brightness(.75)'],a:['Built and finished','saturate(1.2) contrast(1.05)']}};
var busy=false;
function go(){
var page=(location.hash.replace('#/','')||'home');if(!V[page])page='home';
var view=$('#view'),cur=$('#cur');
function swap(){view.innerHTML=V[page]();after(page);startFX()}
if(!view.innerHTML||reduce||!window.gsap){swap();return}
if(busy)return;busy=true;var g=gsap;
g.timeline({onComplete:function(){busy=false}}).set(cur,{y:'0%',clipPath:(TS[D.t]||TS.roof)[0]}).to(cur,{clipPath:(TS[D.t]||TS.roof)[1],duration:.7,ease:'power3.inOut'}).to(cur.firstChild,{opacity:1,duration:.2},'-=.2').add(swap).to(cur.firstChild,{opacity:0,duration:.2},'+=.15').to(cur,{clipPath:(TS[D.t]||TS.roof)[2],duration:.7,ease:'power3.inOut'});
}
function boot(){
shell();window.addEventListener('hashchange',go);go();
if(window.Lenis&&!reduce){lenis=new Lenis({lerp:.1});if(window.gsap&&window.ScrollTrigger){lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0)}else{(function raf(t){lenis.raf(t);requestAnimationFrame(raf)})(0)}}
}
boot();
})();
