(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var WA='918987508596';

/* ================= TRANSLATIONS ================= */
var T={
en:{nav_about:'About',nav_services:'Services',nav_process:'How We Work',nav_props:'Properties',nav_why:'Why Us',nav_faq:'FAQ',nav_contact:'Contact',callnow:'Call Now',
badge:'29 Years of Trust · 1997 – 2026',h1a:'Your trusted',h1b:'property partner',h1c:'since 1997.',
lead:'A Reliable Property Consultancy Firm Serving the Society Since 1997 — Buy, Sell or Rent residential and commercial properties.',
weHelp:'We help you',callBtn:'Call Now · +91 8580170008',waBtn:'Chat on WhatsApp',unit:'A unit of Om Shanti Consultants · Harmu, Ranchi - 834002, Jharkhand, India',
ab_label:'Our Story',ab_h:'Since 1997, a name people trust.',
ab_p1:'Om Shanti Properties, a unit of Om Shanti Consultants, began in Harmu, Ranchi with a simple belief — property decisions are life decisions, and they deserve honesty. For 29 years (1997 – 2026), we have helped families buy their first homes, farmers sell ancestral land fairly, and businesses find the right shops and offices.',
ab_p2:'A Reliable Property Consultancy Firm Serving the Society Since 1997 — that is not just our tagline, it is the way we have worked every single day.',
ab_card:'A unit of Om Shanti Consultants · Harmu, Ranchi - 834002, Jharkhand, India',
t1h:'The Beginning',t1p:'Om Shanti Properties opens its doors in Harmu, Ranchi — a unit of Om Shanti Consultants, built on one promise: honest property advice.',
t2h:'Growing With Our Clients',t2p:'As cities and towns grow, we help families buy their first homes, plots and shops — one honest deal at a time.',
t3h:'A Household Name',t3p:'From residential plots to commercial spaces, our network and local expertise make us a name people trust for property matters.',
t4h:'29 Years of Trust',t4p:'Celebrating 29 years (1997–2026) of serving the society — with the same values we started with: trust, transparency and local knowledge.',
s1:'Years of Experience',s2:'Serving the Society Since',s3:'Areas Covered',
sv_label:'What We Do',sv_h:'Every property need, one trusted door.',enq:'Enquire now',
sv1h:'Buy',sv1p:'Residential or commercial — find the right plot, home, apartment, shop or office, with verified options matched to your budget and location.',
sv2h:'Sell',sv2p:'Residential or commercial — get a fair, market-right price for your property with genuine buyers and complete transparency.',
sv3h:'Residential Rent',sv3p:'Homes and flats on rent — for tenants who want peace of mind and owners who want reliable people.',
sv4h:'Commercial Rent',sv4p:'Shops, offices and commercial spaces on rent for your business, in prime locations.',
pr_label:'How We Work',pr_h:'Five steps. Zero stress.',pr_sub:'From your first call to the keys in your hand.',st:'STEP',
p1h:'Enquiry',p1p:"Call, WhatsApp or visit us — tell us what you're looking for.",p2h:'Site Visit',p2p:'We arrange visits to shortlisted properties that fit your needs.',
p3h:'Documentation',p3p:'Paperwork and verification handled carefully and transparently.',p4h:'Registry',p4p:'We guide you through registration until the deal is complete.',
p5h:'Possession',p5p:'Keys in your hand — and our support continues after the deal.',
pp_label:'Featured Properties',pp_h:"A glimpse of what's out there.",pp_p:'Sample listings shown for illustration — contact us for current, verified options and prices.',
sample:'SAMPLE',lakhs:'Lakhs',enqwa:'Enquire on WhatsApp',
wy_label:'Why Choose Us',wy_h:'Trust is built deal by deal.',
w1h:'Experience Since 1997',w1p:'29 years of property dealings — experience you can lean on for the biggest decisions of your life.',
w2h:'Verified Properties',w2p:'Every property we show is checked by our team before it reaches you. No surprises, no hidden issues.',
w3h:'Transparent Deals',w3p:'Clear terms, honest pricing and complete paperwork — what we tell you is what you get.',
w4h:'Local Expertise',w4p:'Deep knowledge of local markets, localities and fair prices — so you always get the right advice.',
fq_h:'Frequently Asked Questions',fq_sub:'Quick answers to common questions',
q1:'What types of properties do you deal in?',a1:'We help with residential flats, houses and plots, as well as commercial shops, offices and land.',
q2:'Can you help me sell or rent out my property?',a2:'Yes. Share your property details with us on WhatsApp and our team will guide you on pricing and finding the right buyer or tenant.',
q3:'Can I search for rental properties here?',a3:'Yes. We help with both residential and commercial rentals. Tell us your budget and preferred area and we will share suitable options.',
q4:'Do you help with documentation and registry?',a4:'Yes. We guide you through documentation and the registry process so that the deal is smooth and transparent.',
q5:'How can I schedule a site visit?',a5:'Call us on +91 8580170008, message us on WhatsApp at +91 8987508596 or email osp.ranchi@gmail.com and we will arrange a visit at a time that suits you.',
ct_label:'Get in Touch',ct_h:'Looking to buy, sell, rent or invest?',visit:'Visit Us',callus:'Call Us',addr:'Harmu, Ranchi - 834002, Jharkhand, India',openmaps:'Open in Maps',
fm_h:'Send an Enquiry',fm_sb:'Fill this in — it opens WhatsApp with your message ready to send.',fm_n:'Your Name',fm_p:'Phone Number',fm_r:'Requirement',
o1:'Buy a property',o2:'Sell a property',o3:'Rent a residential property',o4:'Rent a commercial property',o5:'General enquiry',fm_b:'Continue on WhatsApp',fm_nt:'All details are confirmed by our team on call / WhatsApp.',
ft_unit:'A unit of Om Shanti Consultants',ft_tag:'A Reliable Property Consultancy Firm Serving the Society Since 1997',ft_ql:'Quick Links',ft_reach:'Reach Us',
ft_copy:'© 1997 – 2026 Om Shanti Properties · A unit of Om Shanti Consultants. All rights reserved.',ft_cel:'Celebrating 29 years of trust.',
bt_sub:'Ask me anything about Om Shanti Properties',bt_ph:'Type your question...',
bt_hi:"Namaste! I'm Shanti Assistant of Om Shanti Properties, serving the society since 1997. How can I help you today?",
bt_buy:'Buy',bt_sell:'Sell',bt_rent:'Rent',bt_com:'Commercial',bt_visit:'Site visit',bt_contact:'Contact details',
bt_r_buy:'We help you find residential and commercial properties matched to your budget and location. Tell us your budget and preferred area and our team will share verified options.',
bt_r_sell:'We help you get a fair, market-right price with genuine buyers. Our fee for selling is 2% of the selling value. Share your property details on WhatsApp and our team will guide you.',
bt_r_rent:'Rent can be residential or commercial. Which one are you looking for?',
bt_r_com:'We deal in commercial shops, offices and land, to buy, sell or rent. Our team will share suitable options for your business.',
bt_r_visit:'Call +91 8580170008 or message us on WhatsApp and we will arrange a site visit at a time that suits you.',
bt_r_contact:'Om Shanti Properties, Harmu, Ranchi - 834002, Jharkhand. Call: +91 8580170008 · WhatsApp: +91 8987508596 · Email: osp.ranchi@gmail.com.',
bt_r_doc:'Yes, we guide you through documentation and the registry process. You can also see a typical list in the "Documents Checklist" on this page.',
bt_r_price:'Prices depend on the property and location, so our team confirms current prices on call or WhatsApp. I cannot quote prices here.',
bt_r_about:'Om Shanti Properties is a unit of Om Shanti Consultants, a reliable property consultancy firm serving the society since 1997.',
bt_r_def:"I'm not sure about that one. Please call +91 8580170008 or WhatsApp us and our team will help you directly.",
bt_wa:'Continue on WhatsApp',
nav_fees:'Fees',fe_label:'Our Fees',fe_h:'Simple, transparent charges.',fe_sub:'Know exactly what our service costs, before you begin.',fe1h:'Residential Rent',fe1n:'15 days',fe1u:'of rent',fe1d:'For residential rentals, our fee is 15 days of the rent.',fe2h:'Commercial Rent',fe2n:'1 month',fe2u:'of rent',fe2d:'For commercial rentals, our fee is 1 month of the rent.',fe3h:'Selling a Property',fe3n:'2%',fe3u:'of the selling value',fe3d:'For selling a property, our fee is 2% of the selling value.',fe_note:'Our fee is charged only after the deal is completed. For any questions about our fees, call or WhatsApp us.',q6:'What are your charges?',a6:'For residential rent we charge 15 days of rent, for commercial rent 1 month of rent, and for selling a property 2% of the selling value.',bt_rentr:'Residential Rent',bt_rentc:'Commercial Rent',bt_fees:'Fees',bt_r_rentr:'We have homes and flats on rent for tenants, and reliable tenants for owners. Tell us your budget and area and we will share suitable options. Our fee for residential rent is 15 days of rent.',bt_r_rentc:'Shops, offices and commercial spaces on rent for your business. Tell us your requirement and area and we will share suitable options. Our fee for commercial rent is 1 month of rent.',bt_r_fees:'Our fees: residential rent is 15 days of rent; commercial rent is 1 month of rent; selling a property is 2% of the selling value. The fee is charged only after the deal is completed.',nav_list:'List Your Property',email_h:'Email Us',qa_call:'Call',qa_wa:'WhatsApp',qa_mail:'Email',fc_h:'Fee Calculator',fc_sub:'Enter your rent or selling value to see our fee.',fc_type:'Deal type',fc_t1:'Residential rent',fc_t2:'Commercial rent',fc_t3:'Selling a property',fc_amt_rent:'Monthly rent (₹)',fc_amt_sale:'Selling value (₹)',fc_res:'Our fee would be about',fc_note:'This is an estimate, charged only after the deal is completed. Our team confirms the final amount.',ls_label:'For Owners',ls_h:'List your property with us.',ls_sub:'Want to sell or rent out your property? Share the details and our team will get in touch.',ls_fh:'Property Details',ls_want:'I want to',ls_w1:'Sell my property',ls_w2:'Rent out my property',ls_type:'Property type',ls_p1:'Flat / apartment',ls_p2:'House / villa',ls_p3:'Plot / land',ls_p4:'Shop / office / commercial',ls_loc:'Location / area',ls_size:'Size (optional)',ls_price:'Expected price or rent (optional)',ls_btn:'Send on WhatsApp',ls_cta:'Own a property? List it with us',ph_loc:'e.g. area or locality',ph_size:'e.g. 1,200 sq.ft',ph_price:'e.g. ₹35 lakh / ₹12,000',dc_h:'Documents Checklist',dc_sub:'Typical documents for each kind of deal. Our team confirms the exact list for your case.',dc_buy:'Buying',dc_sell:'Selling',dc_rent:'Renting',bt_r_list:'To sell or rent out your property, fill the "List your property" form on this page and our team will get in touch.',dc_buy_l:["Identity proof (Aadhaar / voter ID / passport)", "PAN card", "Address proof", "Passport-size photographs", "Income proof and bank statements, if you are taking a home loan"],dc_sell_l:["Sale deed / title documents of the property", "Earlier chain of ownership documents", "Latest property tax and utility bill receipts", "No-dues / encumbrance proof, if applicable", "Identity proof and PAN card of the owner(s)", "Loan closure papers, if the property was under a loan"],dc_rent_l:["Owner: ownership proof and identity proof", "Tenant: identity proof, address proof and photographs", "Tenant: job or business details", "Rent agreement signed by both sides", "Police verification of the tenant, where required"],kn_label:'Buy or Rent?',kn_h:'Buying vs renting: know the benefits.',kn_sub:'Both are good choices in the right situation. Here is a simple guide to help you decide.',kn_buy_h:'Benefits of buying a home',kn_rent_h:'Benefits of living on rent',kn_help_h:'How we help you',kn_help_sub:'Whichever way you go, we stay with you from the first call to the final paperwork.',kn_note:"Every family's situation is different. Talk to our team for honest advice based on your budget and plans.",bt_r_buyrent:'Buying gives you your own asset, stability and no rent hikes, while renting gives you flexibility and a lower upfront cost. See the "Buy or Rent?" section on this page, or tell us your budget and plans and we will guide you honestly.',kn_buy_l:["Your own asset that can grow in value over the years", "Stability: no rent hikes and no fear of being asked to vacate", "You build equity instead of paying rent that never comes back", "Freedom to renovate and make the home truly yours", "Can be rented out later for extra income", "Possible tax benefits on a home loan, as per prevailing rules", "Security and a lasting asset for your family"],kn_rent_l:["Low upfront cost: a deposit instead of a big down payment", "Flexibility to move for a job, studies or a better area", "No long loan commitment or EMI burden", "Maintenance and repair worries are usually the owner's", "Live in a better location than you may be able to buy in", "Your savings stay free for business, investment or emergencies", "Easy to upgrade or downsize as your family changes"],kn_help_l:["Understanding your budget, needs and plans first", "Showing options that actually match what you want", "Negotiation support so you get a fair deal", "Guidance on documents, agreement and registry", "Help with rent agreements and tenant or owner matching", "Honest advice, even if renting suits you better than buying"],ms_h:'And much more, under one roof',ms_sub:'Beyond buying, selling and rent, our team helps with everything your property needs.',ex_label:'Handled By',ex_h:'A strong team of experts.',ex_sub:'Behind every deal is a team of professionals who look after the technical, legal and financial sides for you.',ex_more:'& many others',gd_label:'Property Guides',gd_h:'Simple guides, before you decide.',gd_sub:'Short, practical checklists for buyers, sellers, owners and tenants. Tap a guide to open it.',gd_note:'These guides are general information. Rules and requirements can differ, so talk to our team for your case.',gd_btn:'Ask our team',o6:'Property conversion',o7:'Renovation / interior / repair',o8:'Bank loan / legal / Vastu help',q7:'Do you help with conversion, renovation, interiors and bank loans?',a7:'Yes. Along with sale, purchase and rental, we help with conversion of property, renovation, repairing and painting, interior designing, Vastu and legal assistance, and bank loans.',q8:'Who handles the work?',a8:'Our work is handled by a strong team of experts such as architects, civil engineers, builders and contractors, interior designers, Vastu and legal experts, valuers and bankers.',bt_r_svc:'Along with sale, purchase and rent, we help with conversion of property, renovation, repairing and painting, interior designing, Vastu and legal assistance, and bank loans. Tell us what you need and our team will get in touch.',ms1t:'Conversion of Property',ms1d:'Guidance on property and land conversion, with the paperwork handled step by step.',ms2t:'Renovation',ms2d:'Renovation of your property planned and carried out with trusted experts.',ms3t:'Repairing & Painting',ms3d:'Repair and painting work to keep your property fresh and in good shape.',ms4t:'Interior Designing',ms4d:'Thoughtful interiors that make a house feel like your home.',ms5t:'Vastu & Legal Assistance',ms5d:'Vastu advice and legal help from experts for a worry-free deal.',ms6t:'Bank Loan Assistance',ms6d:'Help with bank loans and bankers for your purchase.',ms7t:'Property Valuation',ms7d:'Fair valuation by experienced valuers before you buy or sell.',ms8t:'Documentation & Registry',ms8d:'Guidance on documents, agreements and the registry process.',ex1:'Architects',ex2:'Civil Engineers',ex3:'Builders / Contractors',ex4:'Interior Designers',ex5:'Vastu & Legal Experts',ex6:'Valuers',ex7:'Bankers',va1t:'Integrity',va1d:'Transparency in every deal, from the first call to the final paperwork.',va2t:'Client First',va2d:"Customer's satisfaction is our first priority.",va3t:'Experience',va3d:'Serving the society since 1997.',va4t:'Fair Pricing',va4d:'Our services at very reasonable prices.',gd1t:'First-time home buyer: simple tips',gd2t:'Property or land conversion: what to know',gd3t:'Before you sell: how to prepare',gd4t:'Renting out your property: owner checklist',gd5t:'Renting a home: tenant checklist',gd1_l:["Decide your budget, and keep some room for registration and other costs", "Check the seller's ownership and title documents carefully", "Visit the property at different times of the day and see the neighbourhood", "Compare similar properties in the same area before you decide", "Get the documents verified before paying any token amount"],gd2_l:["Conversion usually means changing the recorded use of land, for example from agricultural to non-agricultural", "It is done through the concerned government office with an application and supporting documents", "Ownership papers and land records are usually needed, along with applicable fees", "Rules and timelines differ by location, so always confirm the current requirements", "Our team can guide you through the process step by step"],gd3_l:["Keep ownership papers, tax receipts and other documents ready", "Do small repairs and painting so the property looks its best", "Set a realistic price based on the area and similar properties", "Meet genuine buyers and be clear on terms before taking a token", "Let our team handle enquiries and negotiation for you"],gd4_l:["Always sign a written rent agreement", "Verify the tenant's identity and details", "Agree clearly on rent, deposit, notice period and maintenance", "Note the condition of the property at the time of handover", "Keep a record of rent received"],gd5_l:["Inspect the home properly, including water, electricity and fittings", "Read the rent agreement fully before you sign", "Understand the deposit refund terms and notice period", "Ask who pays for maintenance and utility bills", "Keep copies of the agreement and rent receipts"],mk_a:'OM SHANTI',mk_b:'PROPERTIES',typing:['buy your dream home','sell at the best price','find the right rental','grow with commercial property']},
hi:{nav_about:'हमारे बारे में',nav_services:'सेवाएं',nav_process:'कार्य प्रणाली',nav_props:'प्रॉपर्टी',nav_why:'हमें क्यों चुनें',nav_faq:'सवाल-जवाब',nav_contact:'संपर्क',callnow:'अभी कॉल करें',
badge:'29 वर्षों का भरोसा · 1997 – 2026',h1a:'आपका भरोसेमंद',h1b:'प्रॉपर्टी पार्टनर',h1c:'1997 से।',
lead:'समाज की सेवा में 1997 से एक भरोसेमंद प्रॉपर्टी कंसल्टेंसी फर्म — रिहायशी और कमर्शियल प्रॉपर्टी खरीदें, बेचें या किराये पर लें।',
weHelp:'हम आपकी मदद करते हैं',callBtn:'अभी कॉल करें · +91 8580170008',waBtn:'WhatsApp पर चैट करें',unit:'ओम शांति कंसल्टेंट्स की एक इकाई · हरमू, रांची - 834002, झारखंड, भारत',
ab_label:'हमारी कहानी',ab_h:'1997 से, लोगों का भरोसेमंद नाम।',
ab_p1:'ओम शांति प्रॉपर्टीज़, ओम शांति कंसल्टेंट्स की एक इकाई, हरमू, रांची में एक सरल विश्वास के साथ शुरू हुई — प्रॉपर्टी के फैसले जीवन के फैसले होते हैं, और उनमें ईमानदारी ज़रूरी है। 29 वर्षों (1997 – 2026) में हमने परिवारों को पहला घर खरीदने, किसानों को पुश्तैनी ज़मीन उचित दाम पर बेचने और व्यापारियों को सही दुकान और ऑफिस ढूंढने में मदद की है।',
ab_p2:'समाज की सेवा में 1997 से एक भरोसेमंद प्रॉपर्टी कंसल्टेंसी फर्म — यह सिर्फ हमारी टैगलाइन नहीं, बल्कि हमारे काम करने का तरीका है।',
ab_card:'ओम शांति कंसल्टेंट्स की एक इकाई · हरमू, रांची - 834002, झारखंड, भारत',
t1h:'शुरुआत',t1p:'ओम शांति प्रॉपर्टीज़ हरमू, रांची में शुरू हुई — ओम शांति कंसल्टेंट्स की एक इकाई, जिसकी नींव एक वादे पर रखी गई: ईमानदार प्रॉपर्टी सलाह।',
t2h:'ग्राहकों के साथ आगे बढ़ना',t2p:'जैसे-जैसे शहर और कस्बे बढ़े, हमने परिवारों को उनका पहला घर, प्लॉट और दुकान दिलाने में मदद की — एक-एक ईमानदार सौदे के साथ।',
t3h:'घर-घर में जाना-पहचाना नाम',t3p:'रिहायशी प्लॉट से लेकर कमर्शियल जगहों तक, हमारा नेटवर्क और स्थानीय समझ हमें प्रॉपर्टी के मामलों में लोगों का भरोसेमंद नाम बनाते हैं।',
t4h:'29 वर्षों का भरोसा',t4p:'29 वर्षों (1997–2026) की सेवा का उत्सव — उन्हीं मूल्यों के साथ जिनसे हमने शुरुआत की: भरोसा, पारदर्शिता और स्थानीय जानकारी।',
s1:'वर्षों का अनुभव',s2:'समाज की सेवा में तब से',s3:'क्षेत्र कवर',
sv_label:'हम क्या करते हैं',sv_h:'हर प्रॉपर्टी ज़रूरत, एक भरोसेमंद दरवाज़ा।',enq:'पूछताछ करें',
sv1h:'खरीदें',sv1p:'रिहायशी या कमर्शियल — सही प्लॉट, घर, अपार्टमेंट, दुकान या ऑफिस खोजें, आपके बजट और लोकेशन के अनुसार जांचे-परखे विकल्पों के साथ।',
sv2h:'बेचें',sv2p:'रिहायशी या कमर्शियल — असली खरीदारों और पूरी पारदर्शिता के साथ अपनी प्रॉपर्टी का उचित बाज़ार मूल्य पाएं।',
sv3h:'रिहायशी किराया',sv3p:'किराये के घर और फ्लैट — किरायेदारों को मन की शांति, और मालिकों को भरोसेमंद लोग।',
sv4h:'कमर्शियल किराया',sv4p:'आपके व्यापार के लिए किराये पर दुकान, ऑफिस और कमर्शियल जगहें, बेहतरीन लोकेशन पर।',
pr_label:'कार्य प्रणाली',pr_h:'पांच कदम। बिना किसी तनाव के।',pr_sub:'पहली कॉल से लेकर हाथ में चाबी तक।',st:'चरण',
p1h:'पूछताछ',p1p:'कॉल करें, WhatsApp करें या मिलने आएं — बताएं आप क्या ढूंढ रहे हैं।',p2h:'साइट विज़िट',p2p:'हम आपकी ज़रूरत के अनुसार चुनी हुई प्रॉपर्टी की विज़िट कराते हैं।',
p3h:'दस्तावेज़',p3p:'कागज़ी काम और सत्यापन सावधानी और पारदर्शिता से किया जाता है।',p4h:'रजिस्ट्री',p4p:'सौदा पूरा होने तक हम रजिस्ट्रेशन में आपका मार्गदर्शन करते हैं।',
p5h:'कब्ज़ा',p5p:'चाबी आपके हाथ में — और सौदे के बाद भी हमारा साथ बना रहता है।',
pp_label:'चुनिंदा प्रॉपर्टी',pp_h:'एक झलक, बाज़ार में क्या है।',pp_p:'ये सैंपल लिस्टिंग सिर्फ उदाहरण के लिए हैं — मौजूदा जांचे-परखे विकल्पों और कीमतों के लिए हमसे संपर्क करें।',
sample:'सैंपल',lakhs:'लाख',enqwa:'WhatsApp पर पूछें',
wy_label:'हमें क्यों चुनें',wy_h:'भरोसा हर सौदे के साथ बनता है।',
w1h:'1997 से अनुभव',w1p:'29 वर्षों का प्रॉपर्टी अनुभव — जीवन के सबसे बड़े फैसलों में आप इस पर भरोसा कर सकते हैं।',
w2h:'जांची-परखी प्रॉपर्टी',w2p:'हमारी टीम हर प्रॉपर्टी को आप तक पहुंचाने से पहले जांचती है। कोई अचरज नहीं, कोई छिपी समस्या नहीं।',
w3h:'पारदर्शी सौदे',w3p:'साफ शर्तें, ईमानदार दाम और पूरे कागज़ात — जो हम कहते हैं, वही आपको मिलता है।',
w4h:'स्थानीय विशेषज्ञता',w4p:'स्थानीय बाज़ार, इलाकों और उचित दामों की गहरी जानकारी — ताकि आपको हमेशा सही सलाह मिले।',
fq_h:'अक्सर पूछे जाने वाले सवाल',fq_sub:'आम सवालों के तुरंत जवाब',
q1:'आप किस तरह की प्रॉपर्टी में काम करते हैं?',a1:'हम रिहायशी फ्लैट, मकान और प्लॉट, साथ ही कमर्शियल दुकान, ऑफिस और ज़मीन में मदद करते हैं।',
q2:'क्या आप मेरी प्रॉपर्टी बेचने या किराये पर देने में मदद कर सकते हैं?',a2:'जी हाँ। अपनी प्रॉपर्टी की जानकारी WhatsApp पर भेजें, हमारी टीम कीमत तय करने और सही खरीदार या किरायेदार ढूंढने में आपका मार्गदर्शन करेगी।',
q3:'क्या मैं यहां किराये की प्रॉपर्टी खोज सकता/सकती हूँ?',a3:'जी हाँ। हम रिहायशी और कमर्शियल दोनों तरह के किराये में मदद करते हैं। अपना बजट और पसंदीदा इलाका बताएं, हम उपयुक्त विकल्प भेजेंगे।',
q4:'क्या आप दस्तावेज़ और रजिस्ट्री में मदद करते हैं?',a4:'जी हाँ। हम दस्तावेज़ और रजिस्ट्री की प्रक्रिया में आपका मार्गदर्शन करते हैं ताकि सौदा सरल और पारदर्शी रहे।',
q5:'मैं साइट विज़िट कैसे तय करूँ?',a5:'हमें +91 8580170008 पर कॉल करें, WhatsApp +91 8987508596 पर संदेश भेजें या osp.ranchi@gmail.com पर ईमेल करें, हम आपके समय के अनुसार विज़िट तय कर देंगे।',
ct_label:'संपर्क करें',ct_h:'खरीदना, बेचना, किराये पर लेना या निवेश करना चाहते हैं?',visit:'हमसे मिलें',callus:'हमें कॉल करें',addr:'हरमू, रांची - 834002, झारखंड, भारत',openmaps:'मैप्स में खोलें',
fm_h:'अपनी ज़रूरत भेजें',fm_sb:'इसे भरें — WhatsApp आपके संदेश के साथ खुल जाएगा।',fm_n:'आपका नाम',fm_p:'फोन नंबर',fm_r:'आपकी ज़रूरत',
o1:'प्रॉपर्टी खरीदना',o2:'प्रॉपर्टी बेचना',o3:'रिहायशी प्रॉपर्टी किराये पर लेना',o4:'कमर्शियल प्रॉपर्टी किराये पर लेना',o5:'सामान्य पूछताछ',fm_b:'WhatsApp पर जारी रखें',fm_nt:'सभी जानकारी हमारी टीम कॉल / WhatsApp पर पुष्टि करेगी।',
ft_unit:'ओम शांति कंसल्टेंट्स की एक इकाई',ft_tag:'समाज की सेवा में 1997 से एक भरोसेमंद प्रॉपर्टी कंसल्टेंसी फर्म',ft_ql:'त्वरित लिंक',ft_reach:'संपर्क',
ft_copy:'© 1997 – 2026 ओम शांति प्रॉपर्टीज़ · ओम शांति कंसल्टेंट्स की एक इकाई। सर्वाधिकार सुरक्षित।',ft_cel:'29 वर्षों के भरोसे का उत्सव।',
bt_sub:'ओम शांति प्रॉपर्टीज़ के बारे में कुछ भी पूछें',bt_ph:'अपना सवाल लिखें...',
bt_hi:'नमस्ते! मैं ओम शांति प्रॉपर्टीज़ की शांति असिस्टेंट हूँ, 1997 से समाज की सेवा में। मैं आपकी कैसे मदद कर सकती हूँ?',
bt_buy:'खरीदें',bt_sell:'बेचें',bt_rent:'किराया',bt_com:'कमर्शियल',bt_visit:'साइट विज़िट',bt_contact:'संपर्क जानकारी',
bt_r_buy:'हम आपके बजट और लोकेशन के अनुसार रिहायशी और कमर्शियल प्रॉपर्टी खोजने में मदद करते हैं। अपना बजट और पसंदीदा इलाका बताएं, हमारी टीम जांचे-परखे विकल्प भेजेगी।',
bt_r_sell:'हम असली खरीदारों के साथ उचित बाज़ार मूल्य दिलाने में मदद करते हैं। बिक्री पर हमारा शुल्क बिक्री मूल्य का 2% है। अपनी प्रॉपर्टी की जानकारी WhatsApp पर भेजें।',
bt_r_rent:'किराया रिहायशी या कमर्शियल हो सकता है। आप कौन सा ढूंढ रहे हैं?',
bt_r_com:'हम कमर्शियल दुकान, ऑफिस और ज़मीन में खरीदने, बेचने और किराये पर देने-लेने में मदद करते हैं। हमारी टीम आपके व्यापार के लिए उपयुक्त विकल्प भेजेगी।',
bt_r_visit:'+91 8580170008 पर कॉल करें या WhatsApp करें, हम आपके समय के अनुसार साइट विज़िट तय कर देंगे।',
bt_r_contact:'ओम शांति प्रॉपर्टीज़, हरमू, रांची - 834002, झारखंड। कॉल: +91 8580170008 · WhatsApp: +91 8987508596 · ईमेल: osp.ranchi@gmail.com।',
bt_r_doc:'जी हाँ, हम दस्तावेज़ और रजिस्ट्री की प्रक्रिया में मार्गदर्शन करते हैं। इस पेज पर "दस्तावेज़ों की चेकलिस्ट" में सामान्य सूची भी देख सकते हैं।',
bt_r_price:'कीमत प्रॉपर्टी और लोकेशन पर निर्भर करती है, इसलिए हमारी टीम कॉल या WhatsApp पर मौजूदा कीमत बताती है। मैं यहाँ कीमत नहीं बता सकती।',
bt_r_about:'ओम शांति प्रॉपर्टीज़, ओम शांति कंसल्टेंट्स की एक इकाई है — 1997 से समाज की सेवा में एक भरोसेमंद प्रॉपर्टी कंसल्टेंसी फर्म।',
bt_r_def:'इस बारे में मुझे पक्का पता नहीं। कृपया +91 8580170008 पर कॉल करें या WhatsApp करें, हमारी टीम सीधे मदद करेगी।',
bt_wa:'WhatsApp पर जारी रखें',
nav_fees:'शुल्क',fe_label:'हमारा शुल्क',fe_h:'सरल और पारदर्शी शुल्क।',fe_sub:'शुरू करने से पहले ही जान लें कि हमारी सेवा का शुल्क कितना है।',fe1h:'रिहायशी किराया',fe1n:'15 दिन',fe1u:'का किराया',fe1d:'रिहायशी प्रॉपर्टी के किराये पर हमारा शुल्क 15 दिन का किराया है।',fe2h:'कमर्शियल किराया',fe2n:'1 महीना',fe2u:'का किराया',fe2d:'कमर्शियल प्रॉपर्टी के किराये पर हमारा शुल्क 1 महीने का किराया है।',fe3h:'प्रॉपर्टी की बिक्री',fe3n:'2%',fe3u:'बिक्री मूल्य का',fe3d:'प्रॉपर्टी बेचने पर हमारा शुल्क बिक्री मूल्य का 2% है।',fe_note:'हमारा शुल्क केवल डील पूरी होने के बाद ही लिया जाता है। हमारे शुल्क के बारे में कोई भी सवाल हो तो कॉल या WhatsApp करें।',q6:'आपका शुल्क कितना है?',a6:'रिहायशी किराये पर 15 दिन का किराया, कमर्शियल किराये पर 1 महीने का किराया, और प्रॉपर्टी बेचने पर बिक्री मूल्य का 2%।',bt_rentr:'रिहायशी किराया',bt_rentc:'कमर्शियल किराया',bt_fees:'शुल्क',bt_r_rentr:'हमारे पास किरायेदारों के लिए घर और फ्लैट हैं, और मालिकों के लिए भरोसेमंद किरायेदार। बजट और इलाका बताएं, हम उपयुक्त विकल्प भेजेंगे। रिहायशी किराये पर हमारा शुल्क 15 दिन का किराया है।',bt_r_rentc:'आपके व्यापार के लिए किराये पर दुकान, ऑफिस और कमर्शियल जगहें। अपनी ज़रूरत और इलाका बताएं, हम उपयुक्त विकल्प भेजेंगे। कमर्शियल किराये पर हमारा शुल्क 1 महीने का किराया है।',bt_r_fees:'हमारा शुल्क: रिहायशी किराया — 15 दिन का किराया; कमर्शियल किराया — 1 महीने का किराया; प्रॉपर्टी की बिक्री — बिक्री मूल्य का 2%। शुल्क केवल डील पूरी होने के बाद ही लिया जाता है।',nav_list:'अपनी प्रॉपर्टी लिस्ट करें',email_h:'ईमेल करें',qa_call:'कॉल',qa_wa:'WhatsApp',qa_mail:'ईमेल',fc_h:'शुल्क कैलकुलेटर',fc_sub:'अपना किराया या बिक्री मूल्य डालें और हमारा शुल्क देखें।',fc_type:'सौदे का प्रकार',fc_t1:'रिहायशी किराया',fc_t2:'कमर्शियल किराया',fc_t3:'प्रॉपर्टी की बिक्री',fc_amt_rent:'मासिक किराया (₹)',fc_amt_sale:'बिक्री मूल्य (₹)',fc_res:'हमारा शुल्क लगभग',fc_note:'यह सिर्फ अनुमान है और डील पूरी होने के बाद ही लिया जाता है। अंतिम राशि हमारी टीम पुष्टि करेगी।',ls_label:'मालिकों के लिए',ls_h:'अपनी प्रॉपर्टी हमारे साथ लिस्ट करें।',ls_sub:'अपनी प्रॉपर्टी बेचना या किराये पर देना चाहते हैं? जानकारी भेजें, हमारी टीम आपसे संपर्क करेगी।',ls_fh:'प्रॉपर्टी की जानकारी',ls_want:'मैं चाहता/चाहती हूँ',ls_w1:'अपनी प्रॉपर्टी बेचना',ls_w2:'अपनी प्रॉपर्टी किराये पर देना',ls_type:'प्रॉपर्टी का प्रकार',ls_p1:'फ्लैट / अपार्टमेंट',ls_p2:'मकान / विला',ls_p3:'प्लॉट / ज़मीन',ls_p4:'दुकान / ऑफिस / कमर्शियल',ls_loc:'लोकेशन / इलाका',ls_size:'साइज़ (वैकल्पिक)',ls_price:'अपेक्षित कीमत या किराया (वैकल्पिक)',ls_btn:'WhatsApp पर भेजें',ls_cta:'प्रॉपर्टी है? हमारे साथ लिस्ट करें',ph_loc:'जैसे इलाका या मोहल्ला',ph_size:'जैसे 1,200 वर्ग फुट',ph_price:'जैसे ₹35 लाख / ₹12,000',dc_h:'दस्तावेज़ों की चेकलिस्ट',dc_sub:'हर तरह के सौदे के सामान्य दस्तावेज़। आपके मामले की सही सूची हमारी टीम बताएगी।',dc_buy:'खरीदना',dc_sell:'बेचना',dc_rent:'किराया',bt_r_list:'अपनी प्रॉपर्टी बेचने या किराये पर देने के लिए इस पेज पर "अपनी प्रॉपर्टी लिस्ट करें" फॉर्म भरें, हमारी टीम आपसे संपर्क करेगी।',dc_buy_l:["पहचान पत्र (आधार / वोटर ID / पासपोर्ट)", "पैन कार्ड", "पते का प्रमाण", "पासपोर्ट साइज़ फोटो", "होम लोन लेने पर आय का प्रमाण और बैंक स्टेटमेंट"],dc_sell_l:["प्रॉपर्टी की सेल डीड / टाइटल दस्तावेज़", "पिछले मालिकाना हक़ के दस्तावेज़ (चेन)", "नवीनतम प्रॉपर्टी टैक्स और बिजली/पानी बिल की रसीदें", "बकाया नहीं / भार-मुक्त (एनकम्ब्रेंस) का प्रमाण, यदि लागू हो", "मालिक/मालिकों का पहचान पत्र और पैन कार्ड", "लोन बंद करने के कागज़, यदि प्रॉपर्टी पर लोन था"],dc_rent_l:["मालिक: मालिकाना हक़ और पहचान का प्रमाण", "किरायेदार: पहचान पत्र, पते का प्रमाण और फोटो", "किरायेदार: नौकरी या व्यवसाय की जानकारी", "दोनों पक्षों द्वारा हस्ताक्षरित रेंट एग्रीमेंट", "जहाँ ज़रूरी हो, किरायेदार का पुलिस सत्यापन"],kn_label:'खरीदें या किराये पर लें?',kn_h:'खरीदना बनाम किराये पर रहना: फायदे जानें।',kn_sub:'सही परिस्थिति में दोनों अच्छे विकल्प हैं। फैसला लेने में मदद के लिए यह आसान गाइड देखें।',kn_buy_h:'घर खरीदने के फायदे',kn_rent_h:'किराये के घर में रहने के फायदे',kn_help_h:'हम कैसे मदद करते हैं',kn_help_sub:'आप जो भी रास्ता चुनें, हम पहली कॉल से लेकर आखिरी कागज़ात तक आपके साथ हैं।',kn_note:'हर परिवार की स्थिति अलग होती है। अपने बजट और योजना के अनुसार ईमानदार सलाह के लिए हमारी टीम से बात करें।',bt_r_buyrent:'घर खरीदने से अपनी संपत्ति, स्थिरता और किराया बढ़ने की चिंता से राहत मिलती है, जबकि किराये पर रहने से लचीलापन और कम शुरुआती खर्च मिलता है। इस पेज पर "खरीदें या किराये पर लें?" सेक्शन देखें, या अपना बजट और योजना बताएं, हम ईमानदारी से सलाह देंगे।',kn_buy_l:["अपनी संपत्ति, जिसकी कीमत सालों में बढ़ सकती है", "स्थिरता: किराया बढ़ने या घर खाली करने का डर नहीं", "किराये में पैसा जाने की जगह आप अपनी पूंजी बनाते हैं", "घर में बदलाव करने की पूरी आज़ादी", "बाद में किराये पर देकर अतिरिक्त आय हो सकती है", "प्रचलित नियमों के अनुसार होम लोन पर टैक्स लाभ संभव", "परिवार के लिए सुरक्षा और स्थायी संपत्ति"],kn_rent_l:["कम शुरुआती खर्च: बड़े डाउन पेमेंट की जगह सिर्फ सिक्योरिटी डिपॉज़िट", "नौकरी, पढ़ाई या बेहतर इलाके के लिए आसानी से शिफ्ट होने की सुविधा", "लंबा लोन या EMI का बोझ नहीं", "रखरखाव और मरम्मत की चिंता आमतौर पर मालिक की होती है", "ऐसे बेहतर इलाके में रह सकते हैं जहाँ खरीदना मुश्किल हो", "आपकी बचत व्यापार, निवेश या ज़रूरत के लिए खाली रहती है", "परिवार बदलने पर बड़ा या छोटा घर लेना आसान"],kn_help_l:["सबसे पहले आपका बजट, ज़रूरत और योजना समझना", "आपकी पसंद से मेल खाते विकल्प दिखाना", "सही सौदे के लिए मोलभाव में सहयोग", "दस्तावेज़, एग्रीमेंट और रजिस्ट्री में मार्गदर्शन", "रेंट एग्रीमेंट और किरायेदार/मालिक से मिलान में मदद", "ईमानदार सलाह, भले ही आपके लिए किराया खरीदने से बेहतर हो"],ms_h:'और भी बहुत कुछ, एक ही छत के नीचे',ms_sub:'खरीद, बिक्री और किराये के अलावा, आपकी प्रॉपर्टी की हर ज़रूरत में हमारी टीम मदद करती है।',ex_label:'संभालते हैं',ex_h:'विशेषज्ञों की मज़बूत टीम।',ex_sub:'हर सौदे के पीछे पेशेवरों की टीम है, जो तकनीकी, कानूनी और वित्तीय पहलुओं का ध्यान रखती है।',ex_more:'और भी कई',gd_label:'प्रॉपर्टी गाइड',gd_h:'फैसले से पहले, आसान गाइड।',gd_sub:'खरीदारों, विक्रेताओं, मालिकों और किरायेदारों के लिए छोटी और काम की चेकलिस्ट। गाइड खोलने के लिए टैप करें।',gd_note:'ये गाइड सामान्य जानकारी हैं। नियम और आवश्यकताएँ अलग हो सकती हैं, इसलिए अपने मामले के लिए हमारी टीम से बात करें।',gd_btn:'हमारी टीम से पूछें',o6:'प्रॉपर्टी कन्वर्ज़न',o7:'रेनोवेशन / इंटीरियर / मरम्मत',o8:'बैंक लोन / कानूनी / वास्तु मदद',q7:'क्या आप कन्वर्ज़न, रेनोवेशन, इंटीरियर और बैंक लोन में मदद करते हैं?',a7:'जी हाँ। बिक्री, खरीद और किराये के साथ-साथ हम प्रॉपर्टी कन्वर्ज़न, रेनोवेशन, मरम्मत और पेंटिंग, इंटीरियर डिज़ाइनिंग, वास्तु और कानूनी सहायता तथा बैंक लोन में भी मदद करते हैं।',q8:'काम कौन संभालता है?',a8:'हमारा काम आर्किटेक्ट, सिविल इंजीनियर, बिल्डर और ठेकेदार, इंटीरियर डिज़ाइनर, वास्तु और कानूनी विशेषज्ञ, वैल्यूअर और बैंकर जैसे विशेषज्ञों की मज़बूत टीम संभालती है।',bt_r_svc:'बिक्री, खरीद और किराये के साथ हम प्रॉपर्टी कन्वर्ज़न, रेनोवेशन, मरम्मत और पेंटिंग, इंटीरियर डिज़ाइनिंग, वास्तु और कानूनी सहायता तथा बैंक लोन में भी मदद करते हैं। अपनी ज़रूरत बताएँ, हमारी टीम संपर्क करेगी।',ms1t:'प्रॉपर्टी कन्वर्ज़न',ms1d:'संपत्ति और ज़मीन के कन्वर्ज़न में मार्गदर्शन, कागज़ी कार्यवाही के हर कदम पर साथ।',ms2t:'रेनोवेशन',ms2d:'भरोसेमंद विशेषज्ञों के साथ आपकी प्रॉपर्टी का रेनोवेशन।',ms3t:'मरम्मत और पेंटिंग',ms3d:'आपकी प्रॉपर्टी को नया और दुरुस्त रखने के लिए मरम्मत और पेंटिंग।',ms4t:'इंटीरियर डिज़ाइनिंग',ms4d:'सोच-समझकर बनाया गया इंटीरियर, जो मकान को आपका घर बना दे।',ms5t:'वास्तु और कानूनी सहायता',ms5d:'बिना चिंता के सौदे के लिए विशेषज्ञों से वास्तु सलाह और कानूनी सहायता।',ms6t:'बैंक लोन सहायता',ms6d:'आपकी खरीद के लिए बैंक लोन और बैंकर्स से जुड़ने में मदद।',ms7t:'प्रॉपर्टी मूल्यांकन',ms7d:'खरीदने या बेचने से पहले अनुभवी वैल्यूअर्स से उचित मूल्यांकन।',ms8t:'दस्तावेज़ और रजिस्ट्री',ms8d:'दस्तावेज़, एग्रीमेंट और रजिस्ट्री प्रक्रिया में मार्गदर्शन।',ex1:'आर्किटेक्ट',ex2:'सिविल इंजीनियर',ex3:'बिल्डर / ठेकेदार',ex4:'इंटीरियर डिज़ाइनर',ex5:'वास्तु और कानूनी विशेषज्ञ',ex6:'वैल्यूअर',ex7:'बैंकर',va1t:'ईमानदारी',va1d:'हर सौदे में पारदर्शिता, पहली कॉल से आखिरी कागज़ात तक।',va2t:'ग्राहक पहले',va2d:'ग्राहक की संतुष्टि हमारी पहली प्राथमिकता है।',va3t:'अनुभव',va3d:'1997 से समाज की सेवा में।',va4t:'उचित दाम',va4d:'हमारी सेवाएँ बहुत वाजिब दामों पर।',gd1t:'पहली बार घर खरीदने वालों के लिए आसान सुझाव',gd2t:'प्रॉपर्टी या ज़मीन का कन्वर्ज़न: क्या जानें',gd3t:'बेचने से पहले: तैयारी कैसे करें',gd4t:'प्रॉपर्टी किराये पर देना: मालिक की चेकलिस्ट',gd5t:'किराये का घर लेते समय: किरायेदार की चेकलिस्ट',gd1_l:["अपना बजट तय करें और रजिस्ट्री व अन्य खर्चों के लिए गुंजाइश रखें", "विक्रेता के मालिकाना हक़ और टाइटल दस्तावेज़ ध्यान से जाँचें", "अलग-अलग समय पर प्रॉपर्टी देखें और आसपास का माहौल परखें", "फैसला लेने से पहले उसी इलाके की मिलती-जुलती प्रॉपर्टी की तुलना करें", "कोई भी टोकन राशि देने से पहले दस्तावेज़ सत्यापित करा लें"],gd2_l:["कन्वर्ज़न का मतलब आमतौर पर ज़मीन के दर्ज उपयोग को बदलना है, जैसे कृषि से गैर-कृषि", "यह संबंधित सरकारी कार्यालय में आवेदन और सहायक दस्तावेज़ों के साथ किया जाता है", "आमतौर पर मालिकाना कागज़, ज़मीन के रिकॉर्ड और लागू शुल्क की ज़रूरत होती है", "नियम और समय-सीमा जगह के अनुसार अलग होते हैं, इसलिए ताज़ा आवश्यकताएँ ज़रूर पूछें", "हमारी टीम पूरी प्रक्रिया में कदम-दर-कदम मार्गदर्शन कर सकती है"],gd3_l:["मालिकाना कागज़, टैक्स रसीदें और अन्य दस्तावेज़ तैयार रखें", "छोटी मरम्मत और पेंटिंग करा लें ताकि प्रॉपर्टी अच्छी दिखे", "इलाके और मिलती-जुलती प्रॉपर्टी के आधार पर वाजिब कीमत तय करें", "असली खरीदारों से मिलें और टोकन लेने से पहले शर्तें साफ रखें", "पूछताछ और मोलभाव की ज़िम्मेदारी हमारी टीम पर छोड़ दें"],gd4_l:["हमेशा लिखित रेंट एग्रीमेंट बनवाएँ", "किरायेदार की पहचान और जानकारी सत्यापित करें", "किराया, डिपॉज़िट, नोटिस अवधि और रखरखाव पर साफ सहमति रखें", "सौंपते समय प्रॉपर्टी की हालत दर्ज करें", "प्राप्त किराये का रिकॉर्ड रखें"],gd5_l:["पानी, बिजली और फिटिंग समेत घर को ठीक से जाँचें", "साइन करने से पहले रेंट एग्रीमेंट पूरा पढ़ें", "डिपॉज़िट वापसी की शर्तें और नोटिस अवधि समझ लें", "रखरखाव और बिजली-पानी के बिल कौन देगा, यह पूछें", "एग्रीमेंट और किराये की रसीदों की कॉपी रखें"],mk_a:'ॐ शांति',mk_b:'प्रॉपर्टीज़',typing:['अपना सपनों का घर खरीदने में','सही दाम पर बेचने में','सही किराये का घर खोजने में','कमर्शियल प्रॉपर्टी से आगे बढ़ने में']}
};
var lang='en';
try{var sv=localStorage.getItem('osp_lang');if(sv==='hi')lang='hi'}catch(e){}

function applyLang(){
  var d=T[lang];
  $$('[data-i]').forEach(function(el){var k=el.getAttribute('data-i');if(d[k]!==undefined)el.textContent=d[k]});
  $$('[data-ph]').forEach(function(el){el.placeholder=d[el.getAttribute('data-ph')]});
  $$('.step .sn').forEach(function(el,i){el.textContent=d.st+' '+(i+1)});
  $('#langTxt').textContent=lang==='en'?'हिंदी':'English';
  document.documentElement.lang=lang;
  buildCards();buildBotIntro(true);restartTyping();renderDoc();renderKn();renderGd();
}

/* ================= NAV ================= */
var nav=$('#nav'),topBtn=$('#topBtn');
function onScroll(){
  nav.classList.toggle('scrolled',window.scrollY>40);
  topBtn.style.display=window.scrollY>600?'grid':'none';
  progress();
}
window.addEventListener('scroll',onScroll,{passive:true});
topBtn.onclick=function(){window.scrollTo({top:0,behavior:'smooth'})};
$('#burger').onclick=function(){nav.classList.toggle('open');nav.classList.add('scrolled')};
$$('.links a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open')})});
$('#langBtn').onclick=function(){lang=lang==='en'?'hi':'en';try{localStorage.setItem('osp_lang',lang)}catch(e){}applyLang()};

/* ================= HERO CITY TEXTURE ================= */
(function(){
  var w=1600,h=700,s='<svg viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">',x=0,seed=7;
  function r(){seed=(seed*9301+49297)%233280;return seed/233280}
  while(x<w){var bw=18+r()*44,bh=60+r()*330,op=.05+r()*.09;
    s+='<rect x="'+x.toFixed(0)+'" y="'+(h-bh).toFixed(0)+'" width="'+bw.toFixed(0)+'" height="'+bh.toFixed(0)+'" fill="#ffb27a" opacity="'+op.toFixed(2)+'"/>';
    for(var k=0;k<bh/22&&k<12;k++){if(r()>.45)s+='<rect x="'+(x+4).toFixed(0)+'" y="'+(h-bh+8+k*20).toFixed(0)+'" width="'+(bw-8).toFixed(0)+'" height="5" fill="#ffd9b0" opacity="'+(op*.9).toFixed(2)+'"/>'}
    x+=bw+2+r()*6}
  $('#city').innerHTML=s+'</svg>';
})();

/* ================= TYPING ================= */
var tIdx=0,tChar=0,tDel=false,tTimer=null;
function typeLoop(){
  var words=T[lang].typing,w=words[tIdx%words.length],el=$('#typed');
  el.textContent=w.substring(0,tChar);
  var delay;
  if(!tDel&&tChar<w.length){tChar++;delay=70}
  else if(!tDel){tDel=true;delay=1400}
  else if(tChar>0){tChar--;delay=35}
  else{tDel=false;tIdx++;delay=350}
  tTimer=setTimeout(typeLoop,delay);
}
function restartTyping(){clearTimeout(tTimer);tIdx=0;tChar=0;tDel=false;typeLoop()}

/* ================= REVEAL + COUNTERS ================= */
var io=new IntersectionObserver(function(es){es.forEach(function(e){
  if(!e.isIntersecting)return;
  e.target.classList.add('in');
  $$('.cnt',e.target).forEach(function(c){
    if(c.done)return;c.done=true;var to=+c.dataset.to,n=0,st=Math.max(1,Math.ceil(to/70));
    var t=setInterval(function(){n+=st;if(n>=to){n=to;clearInterval(t)}c.textContent=n},22)});
  io.unobserve(e.target)})},{threshold:.15});
$$('.rv').forEach(function(el){io.observe(el)});

/* ================= PROCESS LINE ================= */
var stepsEl=$('#steps'),fill=$('#fill'),stepEls=$$('.step');
function progress(){
  var r=stepsEl.getBoundingClientRect(),vh=window.innerHeight;
  var p=(vh*.6-r.top)/r.height;p=Math.max(0,Math.min(1,p));
  fill.style.height=(p*100)+'%';
  stepEls.forEach(function(s){var sr=s.getBoundingClientRect();s.classList.toggle('on',sr.top+sr.height/2<vh*.62)});
}

/* ================= MARQUEE ================= */
(function(){var w=['Plots','Apartments','Buy','Sell','Residential Rent','Commercial Rent','Shops','Offices'],h='';
  for(var k=0;k<4;k++)w.forEach(function(x){h+='<span>'+x+'</span>'});$('#marq').innerHTML=h})();

/* ================= 3D TILT ON SERVICE CARDS ================= */
$$('.sc').forEach(function(c){
  c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    c.style.transform='perspective(800px) rotateY('+(x*8)+'deg) rotateX('+(-y*8)+'deg) translateY(-6px)'});
  c.addEventListener('mouseleave',function(){c.style.transform=''});
});

/* ================= WHATSAPP ENQUIRE LINKS ================= */
function waLink(msg){return 'https://wa.me/'+WA+'?text='+encodeURIComponent(msg)}
$$('a[data-wa]').forEach(function(a){a.href=waLink('Hi Om Shanti Properties, '+a.getAttribute('data-wa')+'.');a.target='_blank';a.rel='noopener'});

/* ================= PROPERTY CARDS ================= */
var P=[
 {t:'Apartment',l:'Harmu',s:'3 BHK · 1,450 sq.ft',a:'tower'},
 {t:'Apartment',l:'Bariatu',s:'2 BHK · 1,100 sq.ft',a:'brick'},
 {t:'Shop',l:'Main Road',s:'350 sq.ft',a:'shop'},
 {t:'Plot',l:'Kanke Road',s:'2,000 sq.ft',a:'plot'},
 {t:'Apartment',l:'Lalpur',s:'2 BHK · 1,000 sq.ft',a:'tower2'},
 {t:'Land',l:'Namkum',s:'5,000 sq.ft',a:'land'}
];
var TH={Apartment:{hi:'अपार्टमेंट'},Shop:{hi:'दुकान'},Plot:{hi:'प्लॉट'},Land:{hi:'ज़मीन'}};
function art(k,id){
  var sky={tower:['#8fc6ee','#dff0fb'],tower2:['#7fb8e6','#e8f4fc'],brick:['#e9a470','#3b4a66'],shop:['#2d2a2e','#3a3438'],plot:['#a9d3ee','#e9f4f8'],land:['#a9d3ee','#f1f6e8']}[k]||['#9cc','#eee'];
  var s='<svg class="art" viewBox="0 0 330 215" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+sky[0]+'"/><stop offset="1" stop-color="'+sky[1]+'"/></linearGradient></defs><rect width="330" height="215" fill="url(#g'+id+')"/>';
  function win(x,y,w,h,cols,rows,gx,gy,fill){var o='';for(var i=0;i<cols;i++)for(var j=0;j<rows;j++)o+='<rect x="'+(x+i*gx)+'" y="'+(y+j*gy)+'" width="'+w+'" height="'+h+'" fill="'+fill+'"/>';return o}
  if(k==='tower'||k==='tower2'){
    s+='<rect x="80" y="10" width="170" height="215" fill="#b8c4d2"/><rect x="80" y="10" width="170" height="215" fill="#9fb2c6" opacity=".4"/>';
    s+=win(92,22,22,10,6,16,26,12,'#2f4c68');s+='<rect x="60" y="150" width="60" height="70" fill="#2e7d3a" opacity=".9"/><circle cx="70" cy="140" r="26" fill="#3c9b49"/><circle cx="270" cy="170" r="30" fill="#2e7d3a"/>';
    if(k==='tower2')s+='<rect x="195" y="40" width="75" height="185" fill="#dfe6ee"/>'+win(203,50,12,8,4,14,16,12,'#5a7a99');
  }else if(k==='brick'){
    s+='<rect x="210" y="0" width="120" height="215" fill="#8a4a2a"/>'+win(225,18,26,26,2,5,50,38,'#e8dcc2')+'<rect x="0" y="150" width="200" height="65" fill="#59302a"/><circle cx="90" cy="60" r="48" fill="#e8b48a" opacity=".5"/>';
  }else if(k==='shop'){
    s+='<rect x="0" y="0" width="330" height="215" fill="#2f2b30"/><rect x="0" y="22" width="330" height="40" rx="6" fill="#d8d6d6"/><text x="165" y="50" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="22" fill="#4a4a4a">Shop</text>';
    s+='<rect x="95" y="78" width="140" height="125" fill="#161316"/><rect x="104" y="86" width="58" height="108" fill="#2a2630"/><rect x="170" y="86" width="58" height="108" fill="#2a2630"/><circle cx="165" cy="100" r="4" fill="#f2b04b"/><rect x="28" y="150" width="46" height="50" fill="#bda97e"/><rect x="262" y="90" width="50" height="80" fill="#cfcfcf"/><path d="M270 100l24 18-8 18z" fill="#2e4a9c"/><path d="M284 96l20 16-6 14z" fill="#c4262e"/>';
  }else{
    s+='<rect x="0" y="105" width="330" height="110" fill="#6fae3c"/><rect x="0" y="108" width="330" height="22" fill="#8fc255"/><rect x="40" y="82" width="150" height="26" fill="#e8ecef"/><rect x="60" y="72" width="40" height="14" fill="#f3f5f7"/><rect x="250" y="40" width="50" height="70" fill="#c9d3dc"/>';
    s+='<path d="M120 215 C150 170 190 150 230 128 L260 128 C225 160 215 185 210 215Z" fill="#b08a55"/><circle cx="60" cy="100" r="22" fill="#4d9a3a"/><circle cx="300" cy="104" r="20" fill="#4d9a3a"/>';
    if(k==='land')s+='<rect x="0" y="150" width="330" height="65" fill="#7fb64a" opacity=".6"/>';
  }
  return s+'</svg>';
}
function buildCards(){
  var d=T[lang],h='';
  P.forEach(function(p,i){
    var tt=lang==='hi'?TH[p.t].hi:p.t;
    h+='<article class="pc"><div class="im">'+art(p.a,i)+'<span class="tag">'+tt+'</span><span class="smp">'+d.sample+'</span></div><div class="bd"><div class="loc"><svg class="i"><use href="#pin"/></svg>'+p.l+'</div><div class="mt"><span class="sz"><svg class="i"><use href="#ruler"/></svg>'+p.s+'</span><span class="pr"><svg class="i"><use href="#tag"/></svg>₹ -- '+d.lakhs+'</span></div><a class="wa" target="_blank" rel="noopener" href="'+waLink('Hi Om Shanti Properties, I am interested in the '+p.t+' at '+p.l+' ('+p.s+'). Please share details.')+'"><svg class="i"><use href="#chat"/></svg>'+d.enqwa+'</a></div></article>';
  });
  $('#car').innerHTML=h;
}
var car=$('#car');
function slide(dir){var w=car.querySelector('.pc');var step=(w?w.offsetWidth:330)+26;
  if(dir>0&&car.scrollLeft+car.clientWidth>=car.scrollWidth-10)car.scrollTo({left:0,behavior:'smooth'});
  else if(dir<0&&car.scrollLeft<=10)car.scrollTo({left:car.scrollWidth,behavior:'smooth'});
  else car.scrollBy({left:dir*step,behavior:'smooth'})}
$('#prev').onclick=function(){slide(-1)};$('#next').onclick=function(){slide(1)};
var auto=setInterval(function(){slide(1)},4500);
car.addEventListener('mouseenter',function(){clearInterval(auto)});
car.addEventListener('mouseleave',function(){auto=setInterval(function(){slide(1)},4500)});
car.addEventListener('touchstart',function(){clearInterval(auto)},{passive:true});

/* ================= FAQ ACCORDION ================= */
$$('.q').forEach(function(q){q.querySelector('button').addEventListener('click',function(){
  var open=q.classList.contains('open');
  $$('.q').forEach(function(o){o.classList.remove('open');o.querySelector('.a').style.maxHeight=0});
  if(!open){q.classList.add('open');var a=q.querySelector('.a');a.style.maxHeight=a.scrollHeight+'px'}
})});
$$('.q')[0].querySelector('button').click();

/* ================= ENQUIRY FORM ================= */
$('#form').addEventListener('submit',function(e){
  e.preventDefault();
  var msg='Hi Om Shanti Properties,\nName: '+$('#fn').value.trim()+'\nPhone: '+$('#fp').value.trim()+'\nRequirement: '+$('#fr').value+'\n\nPlease contact me.';
  window.open(waLink(msg),'_blank');
});

/* ================= PROPERTY GUIDES ================= */
function renderGd(){
  var d=T[lang],h='';
  for(var i=1;i<=5;i++){h+='<details class="gd"><summary>'+d['gd'+i+'t']+'</summary><ul class="kl">'+(d['gd'+i+'_l']||[]).map(function(x){return '<li><svg class="i"><use href="#check"/></svg><span>'+x+'</span></li>'}).join('')+'</ul></details>'}
  var open=[];$$('#gdList details').forEach(function(x,j){if(x.open)open.push(j)});
  $('#gdList').innerHTML=h;
  open.forEach(function(j){$$('#gdList details')[j].open=true});
}
renderGd();

/* ================= BUY VS RENT ================= */
function renderKn(){
  var d=T[lang],f=function(a){return (a||[]).map(function(x){return '<li><svg class="i"><use href="#check"/></svg><span>'+x+'</span></li>'}).join('')};
  $('#knBuy').innerHTML=f(d.kn_buy_l);$('#knRent').innerHTML=f(d.kn_rent_l);$('#knHelp').innerHTML=f(d.kn_help_l);
}
renderKn();

/* ================= DOCUMENT CHECKLIST ================= */
var dcKey='buy';
function renderDoc(){
  var l=T[lang]['dc_'+dcKey+'_l']||[];
  $('#dcList').innerHTML=l.map(function(x){return '<li><svg class="i"><use href="#check"/></svg><span>'+x+'</span></li>'}).join('');
  $$('#dcTabs button').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-t')===dcKey)});
}
$$('#dcTabs button').forEach(function(b){b.onclick=function(){dcKey=b.getAttribute('data-t');renderDoc()}});

/* ================= LIST YOUR PROPERTY FORM ================= */
$('#listForm').addEventListener('submit',function(e){
  e.preventDefault();
  var g=function(id){return $('#'+id).value.trim()};
  var msg='Hi Om Shanti Properties,\nI want to list my property.\nName: '+g('lsn')+'\nPhone: '+g('lsp')+'\nI want to: '+g('lsw')+'\nProperty type: '+g('lst')+'\nLocation: '+g('lsl')+'\nSize: '+(g('lss')||'-')+'\nExpected price/rent: '+(g('lsr')||'-');
  window.open(waLink(msg),'_blank');
});

/* ================= CHATBOT (rule based, no AI key needed) ================= */
var msgs=$('#msgs'),bot=$('#bot'),leadName='';
function addMsg(t,who){var d=document.createElement('div');d.className='m '+who;d.textContent=t;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;return d}
function addChips(list){var c=document.createElement('div');c.className='chips';list.forEach(function(x){var b=document.createElement('button');b.type='button';b.textContent=x[0];b.onclick=function(){c.remove();ask(x[0],x[1])};c.appendChild(b)});msgs.appendChild(c);msgs.scrollTop=msgs.scrollHeight}
function waBtn(text){var c=document.createElement('div');c.className='chips';var b=document.createElement('button');b.type='button';b.textContent=T[lang].bt_wa;b.onclick=function(){window.open(waLink(text),'_blank')};c.appendChild(b);msgs.appendChild(c);msgs.scrollTop=msgs.scrollHeight}
function mainChips(){var d=T[lang];addChips([[d.bt_buy,'buy'],[d.bt_sell,'sell'],[d.bt_rentr,'rentr'],[d.bt_rentc,'rentc'],[d.bt_fees,'fees'],[d.bt_visit,'visit'],[d.bt_contact,'contact']])}
function buildBotIntro(reset){if(reset)msgs.innerHTML='';addMsg(T[lang].bt_hi,'b');mainChips()}
function intent(q){
  q=q.toLowerCase();
  if(/conversion|renovat|repair|paint|interior|vastu|वास्तु|loan|लोन|valuation|valuer|architect|सेवाएं|सेवाएँ|services|expert/.test(q))return 'svc';
  if(/fee|charge|brokerage|commission|कमीशन|फीस|शुल्क|चार्ज|दलाली/.test(q))return 'fees';
  if(/list my|list your|list property|listing|post my|लिस्ट/.test(q))return 'list';
  if(/buy or rent|rent or buy|buying vs|renting vs|benefit|better to buy|better to rent|फायदे|फायदा|खरीदें या/.test(q))return 'buyrent';
  if(/rent|kiraya|किराय|lease/.test(q)){
    if(/commercial|shop|office|dukan|दुकान|ऑफिस|कमर्शियल/.test(q))return 'rentc';
    if(/residential|flat|house|home|ghar|घर|मकान|फ्लैट|रिहायशी/.test(q))return 'rentr';
    return 'rent';
  }
  var m=[['buy|kharid|खरीद|purchase|flat|plot|house|ghar|घर|प्लॉट','buy'],['sell|bech|बेच|बिक्री','sell'],['commercial|shop|office|dukan|दुकान|ऑफिस|कमर्शियल','com'],['visit|site|विज़िट|विजिट','visit'],['contact|phone|call|number|address|where|location|कहाँ|कहां|नंबर|संपर्क|पता','contact'],['document|registry|paper|रजिस्ट्री|दस्तावेज','doc'],['price|cost|rate|budget|कीमत|दाम|भाव|रेट','price'],['about|who|कौन|company|कंपनी|since|1997','about']];
  for(var i=0;i<m.length;i++)if(new RegExp(m[i][0]).test(q))return m[i][1];
  return 'def';
}
function ask(label,key){
  addMsg(label,'u');
  var d=T[lang],k=key||intent(label);
  setTimeout(function(){
    addMsg(d['bt_r_'+k]||d.bt_r_def,'b');
    if(k==='rent'){addChips([[d.bt_rentr,'rentr'],[d.bt_rentc,'rentc']]);return}
    if(['buy','sell','rentr','rentc','com','fees','visit','price','doc','list','buyrent','svc'].indexOf(k)>-1)waBtn('Hi Om Shanti Properties, I have a query about: '+label);
    if(k==='def')waBtn('Hi Om Shanti Properties, '+label);
    mainChips();
  },450);
}
$('#botBtn').onclick=function(){bot.classList.toggle('show');$('#botIn').focus()};
$('#botX').onclick=function(){bot.classList.remove('show')};
$('#botForm').addEventListener('submit',function(e){e.preventDefault();var v=$('#botIn').value.trim();if(!v)return;$('#botIn').value='';ask(v)});

/* init */
applyLang();onScroll();
})();
