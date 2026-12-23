// Everything the chat assistant can say, in English (en) and Roman Urdu (ur).
// Keep it in step with the site: PricingSection.tsx, lib/services.ts, lib/service-details.ts and app/page.tsx.
// If a policy is not written on the site, say so and offer WhatsApp. Do not add project counts, years or ratings.
//
// strong / general / weak / small: words and phrases that point to an answer, separated by "|". Longer phrases count for more.
// aspects: which answer to give when a topic is asked about together with its price or delivery time.
// ask: show the WhatsApp button under the answer. page: link to a page of the site.

const PAGES = {
  wordpress: { href: "/services/wordpress-developer", en: "WordPress page", ur: "WordPress page" },
  shopify: { href: "/services/shopify-developer", en: "Shopify page", ur: "Shopify page" },
  whmcs: { href: "/services/whmcs-developer", en: "WHMCS page", ur: "WHMCS page" },
  hosting: { href: "/services/web-hosting", en: "Web hosting page", ur: "Web hosting page" },
  saas: { href: "/services/custom-saas-development", en: "Custom SaaS page", ur: "Custom SaaS page" },
  portal: { href: "/services/portal-development", en: "Custom portals page", ur: "Custom portals page" },
  services: { href: "/#services", en: "See all services", ur: "Sab services dekhein" },
  pricing: { href: "/#pricing", en: "See pricing", ur: "Pricing dekhein" },
  portfolio: { href: "/#portfolio", en: "See portfolio", ur: "Portfolio dekhein" },
  reviews: { href: "/#reviews", en: "See reviews", ur: "Reviews dekhein" },
  experience: { href: "/#experience", en: "See experience", ur: "Experience dekhein" },
}

export const welcome =
  "Assalam-o-Alaikum! I'm the assistant on Tousif's website.\n\nAsk me about services, prices, delivery time or past work.\n\nAap apna sawal Roman Urdu mein bhi likh sakte hain."

export const intents = [
  // ---- Small talk ----
  {
    id: "greeting",
    small: "hi|hello|hey|helo|hii|salam|salaam|assalam|aoa|asalam|assalamualaikum|asslam|good morning|good evening|good afternoon",
    en: "Hello! What can I help you with? You can ask about websites, online stores, hosting, custom software, prices or delivery time.",
    ur: "Assalam-o-Alaikum! Main kis cheez mein madad karoon? Website, online store, hosting, custom software, price ya delivery time ke baare mein pooch sakte hain.",
  },
  {
    id: "howareyou",
    strong: "how are you|kaise ho|kaise hain aap|aap kaise hain|kya haal|kia haal|kese ho",
    en: "I'm doing well, thank you! What are you planning to build?",
    ur: "Main theek hoon, shukriya! Aap kya banwana chahte hain?",
  },
  {
    id: "thanks",
    small: "thanks|thank you|thank|thankyou|shukriya|shukria|jazakallah|great|awesome|nice|good|ok|okay|theek hai|acha|zabardast",
    en: "You're welcome! Ask me anything else, or message Tousif on WhatsApp when you're ready to start.",
    ur: "Khushi hui! Kuch aur poochna ho to zaroor poochein, ya jab kaam shuru karna ho to Tousif ko WhatsApp karein.",
  },
  {
    id: "bye",
    small: "bye|goodbye|see you|allah hafiz|khuda hafiz|take care",
    en: "Goodbye! Whenever you're ready to start, Tousif is one WhatsApp message away.",
    ur: "Allah Hafiz! Jab bhi kaam shuru karna ho, Tousif ko WhatsApp par message kar dein.",
  },
  {
    id: "bot",
    strong: "are you human|are you a human|are you real|are you a bot|are you a robot|are you ai|robot|chatbot|who are you|aap kaun|tum kaun|ap kon|aap kon|insaan ho|bot ho",
    en: "I'm an automated assistant, not a person. I answer common questions using the information on this website. For anything else, you can message Tousif directly on WhatsApp.",
    ur: "Main automated assistant hoon, insaan nahi. Is website ki maloomat se aam sawalon ke jawab deta hoon. Baqi baaton ke liye Tousif ko seedha WhatsApp karein.",
    ask: true,
  },

  // ---- Contact ----
  {
    id: "contact",
    strong: "hire|hire me|hire you|hire tousif|contact|whatsapp|phone number|contact number|number|call|email address|talk to tousif|talk to human|talk to a human|speak to|real person|get in touch|rabta|raabta|baat karni|baat karna|baat karwa|baat krni|start a project|start project|get started|kaam shuru|order karna|kaam karwana|kaam dena",
    weak: "message|reach|start|email|discuss|consultation",
    en: "The quickest way is WhatsApp: +92 328 6477314. You can also email contact@tousifqasim.dev.\n\nSend these three things and you'll get a useful answer sooner:\n1. What you want to build\n2. The pages or features you need\n3. When you need it",
    ur: "Sab se aasan tareeqa WhatsApp hai: +92 328 6477314. Email bhi kar sakte hain: contact@tousifqasim.dev\n\nYe teen cheezein likh dein to jawab jaldi aur behtar milega:\n1. Kya banwana hai\n2. Kaun se pages ya features chahiye\n3. Kab tak chahiye",
    ask: true,
  },
  {
    id: "replytime",
    strong: "reply time|response time|how fast do you reply|when will you reply|kab reply|reply kab|jawab kab|kitni der mein reply|working hours|office hours|office timing|available hours",
    en: "The contact form says you'll get a response within 24 hours. Fixed working hours aren't listed on the site. For something urgent, use WhatsApp.",
    ur: "Contact form par 24 ghante mein jawab ka likha hua hai. Kaam ke fixed auqaat site par nahi likhe. Urgent baat ho to WhatsApp karein.",
    ask: true,
  },
  {
    id: "social",
    strong: "facebook|instagram|linkedin|tiktok|social media|social links",
    en: "Tousif is on Instagram, Facebook, LinkedIn and TikTok. The links are at the bottom of every page.\n\nIf you mean running social media for your business, that isn't a service listed on this site.",
    ur: "Tousif Instagram, Facebook, LinkedIn aur TikTok par hain. Links har page ke neeche hain.\n\nAgar aap apne business ka social media chalwana chahte hain to ye service is site par nahi hai.",
  },

  // ---- About Tousif ----
  {
    id: "about",
    strong: "about tousif|who is tousif|who is he|tousif kaun|tousif kon|about you|introduce|introduction|taaruf|tell me about tousif",
    weak: "about|tousif|developer",
    en: "Tousif Qasim is a WordPress, Shopify and WHMCS developer in Lahore, Pakistan. Tousif owns two web hosting companies, DigiX and CloudX Host, and is IT Director at Ghais Jhuggi Taleem Foundation.\n\nTousif also builds custom SaaS products and web portals, and is currently studying Data Science.",
    ur: "Tousif Qasim Lahore, Pakistan mein WordPress, Shopify aur WHMCS developer hain. Un ki do web hosting companies hain, DigiX aur CloudX Host, aur woh Ghais Jhuggi Taleem Foundation mein IT Director hain.\n\nWoh custom SaaS aur web portals bhi banate hain, aur is waqt Data Science parh rahe hain.",
    page: "experience",
  },
  {
    id: "experience",
    strong: "experience|tajurba|tajarba|career|work history|kab se kaam|how long have you|how many years|kitne saal|job history|foundation|gjt|az software house",
    weak: "years|expert|skilled|senior",
    en: "Tousif's work so far:\n\n• IT Director, Ghais Jhuggi Taleem Foundation (Oct 2026 to present)\n• Owner, CloudX Host (Sep 2026 to present)\n• Owner, DigiX (Sep 2025 to present)\n• Manager, AZ Software House (Dec 2024 to Mar 2026)",
    ur: "Tousif ka ab tak ka kaam:\n\n• IT Director, Ghais Jhuggi Taleem Foundation (Oct 2026 se ab tak)\n• Owner, CloudX Host (Sep 2026 se ab tak)\n• Owner, DigiX (Sep 2025 se ab tak)\n• Manager, AZ Software House (Dec 2024 se Mar 2026)",
    page: "experience",
  },
  {
    id: "education",
    strong: "education|qualification|degree|taleem|parhai|kitna parha|data science|diploma|studied|where did you study",
    en: "Tousif is studying Data Science at Ideoversity Training Institute, Arfa Tower. Before that: Inter in Computer Science (ICS) and a Web Development Diploma.",
    ur: "Tousif is waqt Ideoversity Training Institute, Arfa Tower se Data Science parh rahe hain. Is se pehle ICS aur Web Development Diploma kiya hai.",
  },
  {
    id: "location",
    strong: "location|where are you|where is tousif|based|address|kahan se|kahan hain|kahan hai|kahan rehte|kidhar|office|lahore|which city|konsa shehar|meet in person|visit",
    weak: "pakistan|city|where",
    en: "Tousif is based in Lahore, Pakistan. The work is done online, so you can be anywhere. An office address isn't listed on the site; if you'd like to meet, ask on WhatsApp.",
    ur: "Tousif Lahore, Pakistan mein hain. Kaam online hota hai, is liye aap kahin se bhi kaam karwa sakte hain. Office ka address site par nahi likha; milna ho to WhatsApp par pooch lein.",
    ask: true,
  },
  {
    id: "abroad",
    strong: "international|abroad|overseas|outside pakistan|other countries|foreign|from usa|from uk|in usa|in uk|in dubai|from dubai|bahar se|bahar ke|which countries|worldwide|time zone|timezone",
    weak: "country|countries|usa|uk|uae|dubai|canada|germany|australia",
    en: "Yes, Tousif works with clients outside Pakistan. The work is done online, and the portfolio includes businesses in Jordan, Greece, Germany, the United States and Morocco.",
    ur: "Ji, Tousif Pakistan se bahar ke clients ke sath bhi kaam karte hain. Kaam online hota hai, aur portfolio mein Jordan, Greece, Germany, America aur Morocco ke businesses hain.",
    page: "portfolio",
  },
  {
    id: "language",
    strong: "speak english|speak urdu|which language do you speak|urdu mein baat|english mein baat|urdu bolte|urdu aati",
    en: "You can write to me, and to Tousif, in English or Urdu.",
    ur: "Aap mujhe aur Tousif ko Urdu ya English dono mein likh sakte hain.",
  },
  {
    id: "portfolio",
    strong: "portfolio|previous work|past work|your work|recent work|past projects|your projects|examples|example|samples|sample|purana kaam|pehle ka kaam|kaam dikhao|kaam dikha|kaam dekhna|projects dikhao|websites you made|websites you built|have you built|kitne project|kitne projects|how many projects|live projects|case study",
    weak: "projects|built|dikhao|demo",
    en: "Some of the projects on this site:\n\n• viola-hotel.com (hotel, Jordan)\n• Mykonos Heritage Apartments (Greece)\n• peakadventuregetaways.com (cabin rentals, USA)\n• taghazoutlife.com (surf house, Morocco)\n• elitehostrentals.com (rental company, API work)\n• AnyRoomDirect (hotel booking, Germany)",
    ur: "Is site par maujood kuch projects:\n\n• viola-hotel.com (hotel, Jordan)\n• Mykonos Heritage Apartments (Greece)\n• peakadventuregetaways.com (cabin rentals, USA)\n• taghazoutlife.com (surf house, Morocco)\n• elitehostrentals.com (rental company, API ka kaam)\n• AnyRoomDirect (hotel booking, Germany)",
    page: "portfolio",
  },
  {
    id: "reviews",
    strong: "review|reviews|rating|ratings|feedback|testimonial|testimonials|fiverr|upwork|clients say|log kya kehte",
    weak: "clients|satisfied|stars",
    en: "Client reviews are in the Reviews section of the home page. You can also open the live websites in the portfolio and judge the work yourself.",
    ur: "Clients ke reviews home page ke Reviews section mein hain. Portfolio ki live websites khol kar kaam khud bhi dekh sakte hain.",
    page: "reviews",
  },

  // ---- Services ----
  {
    id: "services",
    strong: "services|service|what do you do|what can you do|what do you offer|kya karte|kya kaam karte|kaun kaun se kaam|kya kya karte|kya banate|skills|tech stack|technologies",
    weak: "offer|provide|work|kaam",
    en: "Tousif works on:\n\n• WordPress websites and WooCommerce stores\n• Shopify stores\n• WHMCS setup and domain reseller systems\n• Web hosting, domains and support\n• Custom SaaS development\n• Client, staff and admin portals\n• Hacked website recovery and security\n\nWhich one do you need?",
    ur: "Tousif ye kaam karte hain:\n\n• WordPress websites aur WooCommerce stores\n• Shopify stores\n• WHMCS setup aur domain reseller systems\n• Web hosting, domains aur support\n• Custom SaaS development\n• Client, staff aur admin portals\n• Hacked website ki recovery aur security\n\nAap ko in mein se kya chahiye?",
    page: "services",
  },
  {
    id: "website",
    topic: true,
    general: "need a website|want a website|new website|make a website|build a website|create a website|website banwani|website chahiye|website banani|website banana|site banwani|site chahiye|website bana|business website|company website|landing page|one page website|portfolio website|web design|web development",
    weak: "website|websites|site|banwani|banwana|page|pages",
    aspects: { price: "price", time: "time" },
    en: "Sure. For most company websites, WordPress is the sensible choice, and you can edit it yourself later. For selling products, it's Shopify or WooCommerce.\n\nPackages start at $80 (15,000 PKR) for one page. What is the website for, and roughly how many pages do you need?",
    ur: "Zaroor. Zyada tar business websites ke liye WordPress behtar rehta hai, aur baad mein aap khud bhi edit kar sakte hain. Products bechne hon to Shopify ya WooCommerce.\n\nPackages 15,000 PKR ($80) se shuru hain, ek page ke liye. Website kis kaam ke liye hai, aur taqreeban kitne pages chahiye?",
    page: "pricing",
  },
  {
    id: "wordpress",
    topic: true,
    strong: "wordpress|word press|wp|elementor|wpbakery|custom theme|custom plugin|wordpress plugin",
    weak: "theme|plugin|plugins",
    aspects: { price: "price", time: "time" },
    en: "Tousif builds WordPress websites with Elementor, WPBakery or a custom theme, and you can edit them yourself after launch. That includes WooCommerce stores, booking websites, custom plugins, speed work and basic SEO.\n\nPackages start at $80 (15,000 PKR).",
    ur: "Tousif WordPress websites Elementor, WPBakery ya custom theme par banate hain, aur launch ke baad aap khud edit kar sakte hain. Is mein WooCommerce stores, booking websites, custom plugins, speed aur basic SEO shamil hain.\n\nPackages 15,000 PKR ($80) se shuru hain.",
    page: "wordpress",
  },
  {
    id: "woocommerce",
    topic: true,
    strong: "woocommerce|woo commerce|ecommerce|online store|online shop|online dukan|store banwana|store chahiye|sell online|online bechna|online business|products bechne",
    weak: "store|shop|dukan|products|sell|cart|checkout",
    aspects: { price: "price-store", time: "time" },
    en: "For an online store you have two good options:\n\n• WooCommerce on WordPress: you host and control it, with no monthly software fee\n• Shopify: a monthly fee, but hosting and updates are handled for you\n\nTousif builds both. What will you be selling?",
    ur: "Online store ke liye do achay options hain:\n\n• WooCommerce (WordPress): hosting aur control aap ka, software ki monthly fee nahi\n• Shopify: monthly fee hai, lekin hosting aur updates Shopify sambhalta hai\n\nTousif dono banate hain. Aap kya bechna chahte hain?",
    page: "wordpress",
  },
  {
    id: "shopify",
    topic: true,
    strong: "shopify|shopify store",
    weak: "dropshipping|dropship",
    aspects: { price: "price-shopify", time: "time-custom" },
    en: "Tousif sets up and designs Shopify stores: collections, menus, shipping, theme design and product pages. Tousif can also redesign or fix a store you already run.\n\nThe store is created in your own account, so it belongs to you.",
    ur: "Tousif Shopify stores set up aur design karte hain: collections, menus, shipping, theme design aur product pages. Chalte hue store ka redesign ya fixes bhi ho jate hain.\n\nStore aap ke apne account mein banta hai, is liye malik aap hi rehte hain.",
    page: "shopify",
  },
  {
    id: "shopify-vs-woo",
    strong: "shopify or woocommerce|woocommerce or shopify|shopify vs woocommerce|woocommerce vs shopify|shopify ya woocommerce|woocommerce ya shopify|shopify or wordpress|wordpress or shopify|shopify ya wordpress|wordpress ya shopify",
    en: "Choose Shopify if you want to sell and not manage a website. You pay a monthly fee, and it looks after hosting, updates and security.\n\nChoose WooCommerce if you want full control or already have a WordPress site. The software has no monthly fee, but you pay for hosting and someone has to keep it updated.\n\nIn Pakistan, check first which payment methods your customers use.",
    ur: "Shopify tab lein jab aap sirf bechna chahte hain, website sambhalna nahi. Monthly fee hoti hai, aur hosting, updates aur security Shopify dekhta hai.\n\nWooCommerce tab lein jab poora control chahiye ya WordPress site pehle se hai. Software ki monthly fee nahi, lekin hosting ka kharcha hota hai aur updates kisi ko karni hoti hain.\n\nPakistan mein pehle ye dekh lein ke aap ke customers payment kaise karte hain.",
    page: "shopify",
  },
  {
    id: "wordpress-vs-custom",
    strong: "wordpress or custom|custom or wordpress|wordpress vs custom|wordpress ya custom|custom ya wordpress|which platform|konsa platform|kaunsa platform|which is better|konsa behtar|kaunsa behtar",
    en: "For most small businesses that need a website, WordPress is the sensible first choice. It's quicker to build and easy to edit.\n\nCustom code makes sense when customers log in, when your process has its own rules, or when you're building software to sell.",
    ur: "Zyada tar chhote businesses jinhein website chahiye, un ke liye WordPress behtar hai. Jaldi banti hai aur edit karna aasan hai.\n\nCustom code tab lein jab customers login karte hon, aap ke kaam ke apne rules hon, ya aap software bana kar bechna chahte hon.",
    page: "wordpress",
  },
  {
    id: "cod",
    strong: "cash on delivery|cod|payment gateway|payment gateways|accept payments|jazzcash|easypaisa|jazz cash|easy paisa|stripe",
    en: "For your store: cash on delivery and bank transfer can be offered. An online gateway depends on which one is open to your business, so that's settled first.\n\nTo pay Tousif: Visa, Mastercard, PayPal, bank transfer and USDT are listed on this site. For any other method, ask on WhatsApp.",
    ur: "Aap ke store ke liye: cash on delivery aur bank transfer lag jate hain. Online gateway is par depend karta hai ke aap ke business ko kaunsa milta hai, is liye pehle ye tay hota hai.\n\nTousif ko payment ke liye: Visa, Mastercard, PayPal, bank transfer aur USDT site par likhe hain. Koi aur tareeqa ho to WhatsApp par pooch lein.",
    ask: true,
  },
  {
    id: "booking",
    topic: true,
    strong: "hotel|hotels|booking website|booking site|vacation rental|vacation rentals|airbnb|hostaway|apartment|apartments|guest house|resort|direct booking|rental website|vrbo",
    weak: "booking|bookings|reservation|room|rooms|rental|rentals|property",
    aspects: { price: "price-booking", time: "time-custom" },
    en: "Tousif builds hotel and rental websites that take bookings directly, including Hostaway integration. Examples: viola-hotel.com, taghazoutlife.com and peakadventuregetaways.com.\n\nHow many rooms or properties do you have, and do you already use a booking system?",
    ur: "Tousif hotel aur rental websites banate hain jin par direct booking hoti hai, Hostaway integration ke sath bhi. Misaal: viola-hotel.com, taghazoutlife.com aur peakadventuregetaways.com.\n\nAap ke kitne rooms ya properties hain, aur kya koi booking system pehle se use ho raha hai?",
    page: "wordpress",
  },
  {
    id: "industry",
    topic: true,
    strong: "restaurant|cafe|school|academy|college|clinic|doctor|hospital|pharmacy|real estate|property dealer|travel agency|tours|tour|umrah|hajj|salon|gym|ngo|charity|law firm|lawyer|photographer|bakery|construction|factory",
    weak: "business|company|food",
    aspects: { price: "price", time: "time" },
    en: "Yes, a website for that can be built in WordPress, and you can update the text and photos yourself.\n\nPackages start at $80 (15,000 PKR). If your customers, students or staff need to log in, that's a custom portal and is quoted separately.",
    ur: "Ji, is ke liye WordPress mein website ban sakti hai, aur text aur photos aap khud update kar sakte hain.\n\nPackages 15,000 PKR ($80) se shuru hain. Agar customers, students ya staff ko login chahiye to woh custom portal hota hai, jis ka quote alag banta hai.",
    page: "pricing",
  },
  {
    id: "whmcs",
    topic: true,
    strong: "whmcs|hosting company|hosting business|reseller|domain reseller|hosting billing|billing automation",
    weak: "billing|automation|whm",
    aspects: { price: "price-whmcs", time: "time-custom" },
    en: "Tousif sets up WHMCS for hosting companies and domain resellers: installation, products and prices, automatic hosting accounts through cPanel/WHM, domain registration, WordPress integration, client area design and fixes.\n\nTousif's own company, DigiX, runs on WHMCS.",
    ur: "Tousif hosting companies aur domain resellers ke liye WHMCS set up karte hain: installation, products aur prices, cPanel/WHM se automatic accounts, domain registration, WordPress integration, client area design aur fixes.\n\nUn ki apni company DigiX bhi WHMCS par chalti hai.",
    page: "whmcs",
  },
  {
    id: "whmcs-start",
    strong: "start a hosting company|start hosting company|start my own hosting company|start a hosting business|start hosting business|hosting company start|hosting company shuru|hosting company banani|hosting business shuru|hosting ka business|own hosting company|apni hosting company",
    en: "To start a hosting company you need:\n\n1. Hosting plans and prices\n2. A reseller hosting account or a server\n3. A domain registrar or reseller account\n4. WHMCS for billing and automation\n5. A payment method and a website\n\nA reseller account is enough to begin. Tousif can set up WHMCS and connect it to your server and registrar.",
    ur: "Hosting company shuru karne ke liye ye chahiye:\n\n1. Hosting plans aur prices\n2. Reseller hosting account ya server\n3. Domain registrar ya reseller account\n4. Billing aur automation ke liye WHMCS\n5. Payment ka tareeqa aur website\n\nShuru mein reseller account kaafi hai. Tousif WHMCS set up kar ke aap ke server aur registrar se connect kar dete hain.",
    page: "whmcs",
  },
  {
    id: "which-hosting",
    strong: "which hosting|what hosting|konsi hosting|kaunsi hosting|kon si hosting|shared or vps|shared vs vps|vps ya shared|shared ya vps|need a vps|best hosting",
    en: "• Shared or WordPress hosting: company site, portfolio or new store\n• Node.js or Python hosting: a custom web app\n• VPS: your own software or fixed resources, with someone to manage it\n\nIf two look right, start with the simpler one. You can upgrade later.",
    ur: "• Shared ya WordPress hosting: business site, portfolio ya naya store\n• Node.js ya Python hosting: custom web app\n• VPS: apna software ya fixed resources, jab koi sambhalne wala ho\n\nDo options theek lagein to simple wala lein. Baad mein upgrade ho jata hai.",
    page: "hosting",
  },
  {
    id: "hosting",
    topic: true,
    strong: "hosting|web hosting|wordpress hosting|shared hosting|vps|cloud vps|cpanel|nodejs hosting|python hosting|buy hosting|hosting chahiye|server management",
    weak: "host|server|litespeed",
    aspects: { price: "price-hosting" },
    en: "Yes. Tousif owns two hosting companies, DigiX and CloudX Host. DigiX offers shared, WordPress, Node.js and Python hosting, cloud VPS, domains and SSL.\n\nFor a normal company site or new store, start with shared or WordPress hosting. You can order at digix.com.pk or ask Tousif to choose and set it up for you.",
    ur: "Ji. Tousif ki apni do hosting companies hain, DigiX aur CloudX Host. DigiX par shared, WordPress, Node.js aur Python hosting, cloud VPS, domains aur SSL milte hain.\n\nAam business site ya naye store ke liye shared ya WordPress hosting se shuru karein. digix.com.pk se order kar sakte hain, ya Tousif se set up karwa lein.",
    page: "hosting",
  },
  {
    id: "domain",
    topic: true,
    strong: "domain|domain name|buy domain|domain chahiye|com or pk|com ya pk|pk domain|domain register|nameserver|nameservers|dns",
    aspects: { price: "price-hosting" },
    en: "Domains, including .com and .pk, are available through DigiX (digix.com.pk). Choose .com for customers in several countries, and .pk if your business is mainly in Pakistan.\n\nThe domain is your address, and hosting is where the website's files live. You need both.",
    ur: "Domains, .com aur .pk dono, DigiX (digix.com.pk) se mil jate hain. Kai mulkon mein customers hain to .com lein, aur business zyada tar Pakistan mein hai to .pk.\n\nDomain website ka address hota hai aur hosting woh jagah jahan files rehti hain. Dono chahiye hote hain.",
    page: "hosting",
  },
  {
    id: "included-hosting",
    strong: "hosting included|domain included|include hosting|include domain|includes hosting|hosting shamil|domain shamil|hosting free|free hosting|free domain|domain free|hosting sath|hosting bhi|domain bhi|hosting separate|domain aur hosting|domain and hosting|hosting and domain|hosting aur domain",
    en: "The website packages don't include the domain and hosting. Those are separate monthly or yearly costs. You can get both from Tousif's company DigiX or bring your own.",
    ur: "Website packages mein domain aur hosting shamil nahi. Ye alag monthly ya yearly kharcha hota hai. Dono Tousif ki company DigiX se le sakte hain, ya apni use kar sakte hain.",
    page: "hosting",
  },
  {
    id: "migration",
    strong: "migrate|migration|move website|move my website|move my site|transfer website|transfer my website|change hosting|hosting change|hosting transfer|site transfer|website transfer|dusri hosting|new hosting|nayi hosting|website shift|site shift",
    weak: "transfer|shift",
    en: "Yes, websites can be moved. DigiX offers free migration for WordPress sites. For any other kind of website, tell Tousif on WhatsApp what it's built with.\n\nHave access to your current hosting and domain ready.",
    ur: "Ji, website move ho jati hai. DigiX par WordPress sites ki migration free hai. Kisi aur tarah ki website ho to WhatsApp par bata dein ke kis cheez mein bani hai.\n\nMaujooda hosting aur domain ka access tayyar rakhein.",
    ask: true,
  },
  {
    id: "ssl",
    strong: "ssl|https|not secure|ssl certificate|certificate",
    en: "\"Not secure\" means the SSL certificate is missing or expired, or some files still load over http. All three can be fixed without rebuilding the site. DigiX also offers SSL.",
    ur: "\"Not secure\" ka matlab hai SSL certificate nahi laga, expire ho gaya, ya kuch files http se load ho rahi hain. Teeno masle website dobara banaye baghair theek ho jate hain. SSL DigiX par bhi milta hai.",
    page: "hosting",
  },
  {
    id: "email",
    strong: "business email|professional email|company email|email spam|emails spam|email setup|emails not arriving|email nahi aa|emails nahi aa|form not working|contact form not|email not working|emails not working|spam",
    en: "Email accounts on your own domain can be set up along with hosting. If your emails go to spam, the domain usually needs correct SPF, DKIM and DMARC records. Tousif can help with both.",
    ur: "Aap ke apne domain par email accounts hosting ke sath set up ho jate hain. Agar emails spam mein ja rahi hain to aam tor par domain ke SPF, DKIM aur DMARC records theek karne hote hain. Tousif dono mein madad kar sakte hain.",
    ask: true,
  },
  {
    id: "backup",
    strong: "backup|backups|restore|data loss|data delete",
    en: "Keep a backup of your own in a separate place, at least before every big change. A copy that sits only on the same hosting account can be lost with it. If you've lost a website, message Tousif and have your hosting login ready.",
    ur: "Apna alag backup zaroor rakhein, kam az kam har bari tabdeeli se pehle. Jo copy sirf usi hosting par ho, woh us ke sath hi zaya ho sakti hai. Agar website ka data chala gaya hai to Tousif ko WhatsApp karein.",
    ask: true,
  },
  {
    id: "saas",
    topic: true,
    strong: "saas|custom software|software banwana|software chahiye|custom app|web app|web application|custom web app|software development|custom development|subscription software|startup idea|mvp|crm|erp|pos",
    weak: "software|startup|subscription|laravel|php|react|nextjs|nodejs|python|django",
    aspects: { price: "price-custom", time: "time-custom" },
    en: "Tousif builds custom web software that your customers log in to and pay for: accounts and roles, plans and billing, a customer dashboard, an admin panel and API integrations.\n\nCloudX Host, Tousif's own company, runs on a custom-built solution. Start with a small first version that does one job well. What problem should yours solve?",
    ur: "Tousif custom web software banate hain jis mein customers login karte aur payment karte hain: accounts aur roles, plans aur billing, customer dashboard, admin panel aur API integrations.\n\nUn ki apni company CloudX Host custom-built solution par chalti hai. Pehle chhota version banwana behtar hai jo ek kaam achi tarah kare. Aap ka software kya masla hal karega?",
    page: "saas",
  },
  {
    id: "portal",
    topic: true,
    strong: "portal|portals|client portal|customer portal|staff portal|student portal|admin panel|dashboard|management system|school management|login system|excel|spreadsheet|inventory",
    weak: "login|staff|approval|approvals|reports",
    aspects: { price: "price-custom", time: "time-custom" },
    en: "Tousif builds portals where clients, staff or partners log in and get things done: orders, invoices, files, approvals, bookings and reports, with access based on each person's role.\n\nIt can be added to your existing website, works on phones, and Excel data can usually be moved in. Who would log in to yours?",
    ur: "Tousif aise portals banate hain jahan clients, staff ya partners login kar ke apna kaam karte hain: orders, invoices, files, approvals, bookings aur reports, har shakhs ke role ke mutabiq access ke sath.\n\nPortal maujooda website ke sath lag jata hai, phone par chalta hai, aur Excel ka data aam tor par us mein aa jata hai. Aap ke portal mein kaun login karega?",
    page: "portal",
  },
  {
    id: "saas-vs-portal",
    strong: "saas or portal|portal or saas|saas vs portal|portal vs saas|saas ya portal|portal ya saas|difference between saas and portal|difference between portal and saas|what is saas|what is a saas|saas kya|what is a portal|portal kya",
    en: "A portal is for people you already work with: your clients, staff or partners log in and see what belongs to them.\n\nA SaaS product is software you sell to many businesses or people, usually by monthly or yearly subscription.",
    ur: "Portal un logon ke liye hota hai jin ke sath aap pehle se kaam karte hain: clients, staff ya partners login kar ke apni cheezein dekhte hain.\n\nSaaS woh software hai jo aap bohat se businesses ya logon ko bechte hain, aam tor par monthly ya yearly subscription par.",
    page: "saas",
  },
  {
    id: "ownership",
    strong: "who owns|who will own|do i own|own the code|source code|own the website|code kis ka|website kis ki|malik kaun|ownership|copyright|admin access",
    en: "A Shopify store is created in your own account, so it's yours. For custom software, agree in writing before work starts who holds the source code and the hosting account. Tell Tousif what you need and it goes into the quote.",
    ur: "Shopify store aap ke apne account mein banta hai, is liye aap ka hi hota hai. Custom software mein kaam se pehle likh kar tay karein ke source code aur hosting account kis ke paas hoga. Tousif ko bata dein, ye quote mein likh diya jayega.",
    ask: true,
  },
  {
    id: "api",
    topic: true,
    strong: "api|apis|integration|integrations|third party|webhook|sync|whatsapp api|google maps|connect with",
    aspects: { price: "price-custom", time: "time-custom" },
    en: "Yes, Tousif connects websites and software to other services through APIs. Past work includes Hostaway booking integration, and Airbnb, VRBO, Booking.com and Google listing feeds.\n\nWhich two systems do you want to connect?",
    ur: "Ji, Tousif websites aur software ko API ke zariye doosri services se connect karte hain. Pehle ke kaam mein Hostaway booking integration aur Airbnb, VRBO, Booking.com aur Google listing feeds shamil hain.\n\nAap kaun se do systems connect karna chahte hain?",
    ask: true,
  },
  {
    id: "mobile-app",
    strong: "mobile app|android app|ios app|iphone app|android|flutter|react native|app banwani|app chahiye|app banani|play store|app store",
    weak: "app|ios",
    en: "Android and iPhone apps aren't among the services listed on this site. Tousif builds web apps and portals that open in the phone's browser, so nobody has to install anything. That's usually the better first step.\n\nTell Tousif what the app should do and ask which way fits.",
    ur: "Android aur iPhone apps is site ki services mein nahi likhi. Tousif web apps aur portals banate hain jo phone ke browser mein chalte hain, install kiye baghair. Shuru mein aam tor par yehi behtar hota hai.\n\nTousif ko bata dein ke app kya karegi aur pooch lein ke kaunsa tareeqa theek rahega.",
    ask: true,
  },
  {
    id: "responsive",
    strong: "mobile friendly|responsive|work on mobile|works on mobile|work on phone|mobile pe|mobile par|phone pe|phone par|mobile version",
    en: "Yes. Websites are built with a responsive layout, so they work on phones, tablets and computers. Portals open in the phone's browser too.",
    ur: "Ji. Websites responsive banti hain, is liye phone, tablet aur computer sab par theek chalti hain. Portals bhi phone ke browser mein chalte hain.",
    page: "pricing",
  },
  {
    id: "hacked",
    strong: "hacked|hack|malware|virus|hack ho|strange links|security|website security|suspended",
    weak: "secure|firewall|protection",
    en: "Tousif removes the malware, restores the website and hardens its security afterwards. Don't only change the password, because that leaves the infected files in place.\n\nIf your site is hacked right now, send the website address on WhatsApp and have your hosting login ready.",
    ur: "Tousif malware hatate hain, website restore karte hain aur us ke baad security mazboot karte hain. Sirf password badalna kaafi nahi, kyunke kharab files wahin rehti hain.\n\nSite abhi hack hai to WhatsApp par website ka address bhej dein aur hosting ka login tayyar rakhein.",
    ask: true,
  },
  {
    id: "speed",
    strong: "slow|speed|slow website|page speed|pagespeed|speed optimization|loading time|site slow|website slow|late khulti|der se khulti",
    weak: "loading|performance",
    en: "Slow websites are usually caused by large images, too many plugins or weak hosting. Tousif checks all three before suggesting a rebuild, because often one of them is most of the problem.\n\nSend your website address on WhatsApp.",
    ur: "Website slow hone ki aam wajah bari images, zyada plugins ya kamzor hosting hoti hai. Tousif rebuild ka mashwara dene se pehle teeno check karte hain, kyunke aksar masla in mein se ek hi hota hai.\n\nApni website ka address WhatsApp par bhej dein.",
    ask: true,
  },
  {
    id: "fix",
    strong: "error|errors|not working|broken|website down|site down|white screen|500 error|404|crash|crashed|bug|bugs|fix my website|fix website|kaam nahi kar|nahi khul|nahi chal|band ho gayi|theek karwani|theek karni|emergency|asap|kharab",
    weak: "fix|issue|problem|down|masla",
    en: "Send Tousif the website address and a screenshot of the error on WhatsApp.\n\nThe usual causes are a plugin or theme conflict, the hosting plan's limits or the server itself, and the error log usually shows which.",
    ur: "Tousif ko WhatsApp par website ka address aur error ka screenshot bhej dein.\n\nAam wajah plugin ya theme ka conflict, hosting plan ki limit ya server hoti hai, aur error log se aksar pata chal jata hai.",
    ask: true,
  },
  {
    id: "redesign",
    strong: "redesign|existing website|old website|purani website|purani site|already have a website|website pehle se|update my website|change my website|changes in my website|take over|old developer|purana developer|website update karwani",
    en: "Yes, Tousif works on existing websites too: a redesign, small changes, or taking over from a previous developer. You'll need access to the hosting and the domain.\n\nSend the website link and what you want changed.",
    ur: "Ji, Tousif maujooda websites par bhi kaam karte hain: redesign, chhoti tabdeeliyan, ya purane developer se kaam lena. Hosting aur domain ka access chahiye hoga.\n\nWebsite ka link aur jo badalna hai woh bhej dein.",
    ask: true,
  },
  {
    id: "seo",
    strong: "seo|google ranking|rank on google|google rank|google par|google pe|google mein|search engine|appear on google|show on google|first page of google|search console",
    weak: "google|rank|ranking",
    en: "Basic SEO is included in the website packages: page titles, descriptions, a sitemap and a fast mobile layout, so Google can read your site.\n\nRanking for a competitive search also takes useful content, reviews and time, and nobody can guarantee a position.",
    ur: "Website packages mein basic SEO shamil hai: page titles, descriptions, sitemap aur fast mobile layout, taake Google site ko parh sake.\n\nMushkil search par upar aane ke liye acha content, reviews aur waqt bhi lagta hai, aur position ki guarantee koi nahi de sakta.",
    page: "wordpress",
  },
  {
    id: "design",
    strong: "figma|psd|ui ux|mockup|wireframe|logo|logo design|graphic design|branding",
    weak: "design|designer",
    en: "Design is part of building the website, using your logo and brand colours. Logo or graphic design on its own isn't listed on this site. If you have a Figma file, send it on WhatsApp and ask for a quote.",
    ur: "Website ka design banane ke kaam mein shamil hai, aap ke logo aur brand colours ke sath. Sirf logo ya graphic design is site par nahi likha. Figma file ho to WhatsApp par bhej kar quote le lein.",
    ask: true,
  },
  {
    id: "marketing",
    strong: "marketing|digital marketing|google ads|facebook ads|run ads|ads chalana|video editing|content writing|social media management",
    weak: "ads",
    en: "That isn't one of the services listed on this site. Tousif builds the website, store or software, with basic SEO in the website packages. If you need this along with a website, ask on WhatsApp.",
    ur: "Ye is site ki services mein nahi hai. Tousif website, store ya software banate hain, aur website packages mein basic SEO shamil hai. Agar website ke sath ye bhi chahiye to WhatsApp par pooch lein.",
    ask: true,
  },
  {
    id: "whatsapp-button",
    strong: "whatsapp button|whatsapp chat button|whatsapp link|whatsapp messages|automatic whatsapp|whatsapp automation",
    en: "Yes, a button that opens a WhatsApp chat can be added to a website or store. Automatic WhatsApp messages are different: they need the official WhatsApp Business Platform, which has its own approval and charges.",
    ur: "Ji, website ya store par WhatsApp chat kholne wala button lag jata hai. Automatic WhatsApp messages alag cheez hain: un ke liye official WhatsApp Business Platform chahiye, jis ki apni approval aur charges hain.",
    ask: true,
  },
  {
    id: "chatbot-build",
    strong: "build chatbot|build a chatbot|build ai chatbots|build chatbots|chatbot for my|ai chatbot|chatbot banwana|chatbot chahiye|ai agent|ai development",
    en: "Chatbots and AI development aren't among the services listed on this site. Tousif does build custom web software and API integrations, so describe what you need on WhatsApp and ask.",
    ur: "Chatbot aur AI development is site ki services mein nahi likhe. Tousif custom web software aur API integrations banate hain, is liye apni zaroorat WhatsApp par bata kar pooch lein.",
    ask: true,
  },
  {
    id: "urdu-site",
    strong: "website in urdu|site in urdu|urdu website|website urdu|website mein urdu|urdu mein website|urdu and english|urdu aur english|multilingual|multi language",
    en: "Tell Tousif at the start if you need Urdu. It runs right to left and affects the layout of every screen, so it should be planned before the build. Portals can be in both Urdu and English.",
    ur: "Agar Urdu chahiye to Tousif ko shuru mein hi bata dein. Urdu right se left likhi jati hai aur har screen ke layout par asar parta hai, is liye pehle plan karni hoti hai. Portals Urdu aur English dono mein ban sakte hain.",
    ask: true,
  },
  {
    id: "not-sure",
    strong: "not sure what|dont know what|confused|help me choose|need help|help|samajh nahi|pata nahi|mashwara|suggest|recommend",
    en: "No problem. A quick guide:\n\n• Show your business online: a WordPress website\n• Sell products: Shopify or WooCommerce\n• Clients or staff need to log in: a portal\n• Sell your own software: custom SaaS\n\nWhich is closest? You can also explain it to Tousif on WhatsApp; the first consultation is free.",
    ur: "Koi baat nahi. Aasan guide ye hai:\n\n• Business online dikhana hai: WordPress website\n• Products bechne hain: Shopify ya WooCommerce\n• Clients ya staff ko login chahiye: portal\n• Apna software bechna hai: custom SaaS\n\nAap ka kaam kis ke qareeb hai? Tousif ko WhatsApp par bhi bata sakte hain; pehli consultation free hai.",
    ask: true,
  },
  {
    id: "content",
    strong: "content|text and photos|photos kaun|content kaun|who writes|pictures|write the text|stock images|likhai",
    weak: "photos|images|text",
    en: "It's best if you send your own text and photos. If you need help with them, say so at the start so it can be part of the plan.",
    ur: "Behtar hai ke text aur photos aap khud dein. Agar in mein madad chahiye to shuru mein hi bata dein taake plan mein shamil ho jaye.",
  },
  {
    id: "prepare",
    strong: "what do you need from me|what do i need|what should i prepare|kya chahiye hoga|kya dena hoga|kya dena hai|kya kya chahiye|aap ko kya chahiye|requirements|tayyar|before we start",
    en: "For a website, have these ready:\n\n• Your logo and brand colours, if you have them\n• The list of pages you need\n• Text and photos\n• One or two websites you like\n\nFor a store, add your products with prices, delivery charges and payment methods.",
    ur: "Website ke liye ye tayyar rakhein:\n\n• Logo aur brand colours, agar hain\n• Pages ki list\n• Text aur photos\n• Ek do websites jo aap ko pasand hain\n\nStore ke liye products, prices, delivery charges aur payment ke tareeqe bhi.",
    ask: true,
  },
  {
    id: "edit-myself",
    strong: "edit myself|edit it myself|edit the website myself|update myself|update it myself|manage myself|manage it myself|khud edit|khud update|khud manage|khud change|khud badal|khud se|training|sikha|sikhao|can i edit|can i update|without coding",
    en: "Yes. On WordPress you can change text, photos and products from the dashboard without writing code. Shopify also has an easy dashboard for this.",
    ur: "Ji. WordPress mein text, photos aur products dashboard se khud badal sakte hain, coding ke baghair. Shopify mein bhi ye dashboard se aasan hai.",
    page: "wordpress",
  },

  // ---- Price, time and terms ----
  {
    id: "price",
    strong: "price|prices|pricing|cost|costs|charges|charge|rate|rates|fee|fees|quote|quotation|budget|qeemat|keemat|kimat|how much|kharcha|kharch|paisay|paise|package|packages|kitne ka|kitne ki|kitne paise|kitne mein|kitna kharcha|kitne tak|kya milega|what do i get",
    weak: "kitna|kitne|kitni|pkr|usd|rupees|rupay|dollar|dollars|paisa",
    en: "Website packages:\n\n• Starter: $80 (15,000 PKR), 1 page, 2–3 days\n• Professional: $120 (25,000 PKR), up to 5 pages, 5–6 days\n• Enterprise: $150 (35,000 PKR), up to 10 pages with ecommerce and online payment, 8–10 days\n\nDomain and hosting are separate. Custom work is quoted after you explain what you need, and the first consultation is free.",
    ur: "Website packages:\n\n• Starter: 15,000 PKR ($80), 1 page, 2–3 din\n• Professional: 25,000 PKR ($120), 5 pages tak, 5–6 din\n• Enterprise: 35,000 PKR ($150), 10 pages tak, ecommerce aur online payment ke sath, 8–10 din\n\nDomain aur hosting alag hain. Custom kaam ka quote aap ki zaroorat sun kar banta hai, aur pehli consultation free hai.",
    page: "pricing",
  },
  {
    id: "price-store",
    en: "A WordPress website with up to 10 pages, ecommerce and online payment is $150 (35,000 PKR). Domain and hosting are separate, and custom features are quoted on their own.\n\nA Shopify store is quoted by the number of products, the theme and any custom sections. How many products do you have?",
    ur: "WordPress website 10 pages tak, ecommerce aur online payment ke sath 35,000 PKR ($150) ki hai. Domain aur hosting alag hain, aur custom features ka quote alag banta hai.\n\nShopify store ka quote products ki tadaad, theme aur custom sections dekh kar banta hai. Aap ke kitne products hain?",
    page: "pricing",
  },
  {
    id: "price-shopify",
    en: "A Shopify store is quoted by the number of products, the theme and any custom sections, and the price is agreed before work starts. Shopify's own monthly fee is separate, and you pay it to Shopify.\n\nSend your product count on WhatsApp for a quote.",
    ur: "Shopify store ka quote products ki tadaad, theme aur custom sections dekh kar banta hai, aur price kaam se pehle tay hoti hai. Shopify ki apni monthly fee alag hai jo aap Shopify ko dete hain.\n\nQuote ke liye WhatsApp par bata dein ke kitne products hain.",
    ask: true,
  },
  {
    id: "price-booking",
    en: "Website packages run from $80 (15,000 PKR) for one page to $150 (35,000 PKR) for up to 10 pages. Connecting a system such as Hostaway may need its own quote.\n\nSend the number of rooms or properties and your current booking system on WhatsApp to get an exact price.",
    ur: "Website packages 15,000 PKR ($80) ek page se 35,000 PKR ($150) 10 pages tak hain. Hostaway jaise system se connection ka quote alag ho sakta hai.\n\nExact price ke liye rooms ya properties ki tadaad aur maujooda booking system WhatsApp par bata dein.",
    ask: true,
  },
  {
    id: "price-whmcs",
    en: "WHMCS work is quoted once Tousif knows your plans, registrar and payment methods, and the price is agreed before work starts. The WHMCS licence is a separate monthly cost that you pay to WHMCS.",
    ur: "WHMCS ka quote aap ke plans, registrar aur payment methods dekh kar banta hai, aur price kaam se pehle tay hoti hai. WHMCS ka license alag monthly kharcha hai jo aap WHMCS ko dete hain.",
    ask: true,
  },
  {
    id: "price-hosting",
    en: "Current hosting and domain prices are on digix.com.pk. If you'd like Tousif to choose or set it up for you, message on WhatsApp and agree on the cost first.\n\nTip: compare the renewal price, not only the first year.",
    ur: "Hosting aur domain ki maujooda prices digix.com.pk par hain. Agar Tousif se choose ya set up karwana ho to WhatsApp karein, kharcha pehle tay ho jayega.\n\nMashwara: sirf pehle saal ki nahi, renewal price bhi dekhein.",
    page: "hosting",
    ask: true,
  },
  {
    id: "price-custom",
    en: "Custom software, portals and API work are quoted per project. The price depends mostly on the types of users, the screens and the connections to other systems.\n\nThe first consultation is free, and the price is agreed before work starts.",
    ur: "Custom software, portals aur API ke kaam ka quote har project ke hisaab se banta hai. Price zyada tar users ki qismon, screens aur doosre systems se connections par depend karti hai.\n\nPehli consultation free hai, aur price kaam se pehle tay hoti hai.",
    ask: true,
  },
  {
    id: "time",
    strong: "how long|how many days|delivery time|timeline|deadline|turnaround|kitne din|kitna time|kitna waqt|kitni der|kab tak|kitne dino|how soon|how fast|jaldi chahiye|time lagega|din lagenge|finish it|finish by|when can you",
    weak: "urgent|urgently|time|days|din|delivery|jaldi|week|quickly|waqt",
    en: "Delivery time for the website packages:\n\n• 1 page: 2–3 days\n• Up to 5 pages: 5–6 days\n• Up to 10 pages with ecommerce: 8–10 days\n\nCustom work gets its own timeline with the quote. If you have a fixed date, mention it at the start.",
    ur: "Website packages ka delivery time:\n\n• 1 page: 2–3 din\n• 5 pages tak: 5–6 din\n• 10 pages tak, ecommerce ke sath: 8–10 din\n\nCustom kaam ka time quote ke sath bataya jata hai. Agar koi fixed date hai to shuru mein hi bata dein.",
    page: "pricing",
  },
  {
    id: "time-custom",
    en: "It depends on the features. You get a timeline together with the price, once you and Tousif agree on what's included. If you have a fixed date, mention it at the start.",
    ur: "Ye features par depend karta hai. Jab tay ho jaye ke kya kya shamil hai, to price ke sath time bhi bata diya jata hai. Koi fixed date ho to shuru mein hi bata dein.",
    ask: true,
  },
  {
    id: "yearly-costs",
    strong: "yearly cost|yearly costs|yearly fee|annual cost|every year|har saal|saalana|salana|renewal|renew|monthly cost|hidden charges|hidden cost|hidden costs|extra charges|recurring",
    en: "After the website is built, the usual yearly costs are the domain, the hosting, and any premium plugin or theme with a yearly licence. Shopify and WHMCS also have their own monthly fees.\n\nAsk for that list before you approve the website.",
    ur: "Website banne ke baad har saal ka aam kharcha domain, hosting, aur yearly license wale premium plugin ya theme ka hota hai. Shopify aur WHMCS ki apni monthly fees bhi hain.\n\nWebsite approve karne se pehle ye list maang lein.",
    ask: true,
  },
  {
    id: "discount",
    strong: "discount|discounts|cheaper|cheap|cheapest|negotiate|negotiable|kam karo|kam kar|kam ho|kuch kam|thora kam|price kam|sasta|sasti|mehnga|mehnga hai|expensive|too expensive|budget kam|student discount|best price|last price|final price|riayat",
    en: "The site doesn't mention discounts, so I can't promise one. The lowest package is $80 (15,000 PKR) for one page, and starting with fewer pages keeps the cost down.\n\nTell Tousif your budget on WhatsApp and ask what fits it.",
    ur: "Site par discount ka zikr nahi, is liye main wada nahi kar sakta. Sab se kam package 15,000 PKR ($80) ka hai, ek page ke liye. Kam pages se shuru karein to kharcha kam rehta hai.\n\nApna budget Tousif ko WhatsApp par bata kar pooch lein ke us mein kya ho sakta hai.",
    ask: true,
  },
  {
    id: "payment",
    strong: "payment|payment method|payment methods|how to pay|how do i pay|how can i pay|pay you|paypal|bank transfer|crypto|usdt|visa card|mastercard|credit card|wise|payoneer|western union|payment kaise|paise kaise|paisay kaise",
    weak: "pay|bank|visa|card",
    en: "Payment methods listed on this site: Visa, Mastercard, PayPal, bank transfer and USDT.\n\nFor any other method, ask Tousif on WhatsApp before you send anything.",
    ur: "Site par ye payment methods likhe hain: Visa, Mastercard, PayPal, bank transfer aur USDT.\n\nKoi aur tareeqa ho to paise bhejne se pehle Tousif se WhatsApp par pooch lein.",
    ask: true,
  },
  {
    id: "terms",
    strong: "advance|advance payment|payment plan|payment plans|monthly payment|monthly payments|upfront|deposit|installment|installments|instalments|qist|qiston|refund|money back|cancel|cancellation|nda|confidential|confidentiality|contract|agreement|revisions|revision|free changes|kitni changes|warranty|guarantee|pehle paise|baad mein payment|baad mein paise|pehle payment",
    en: "The site doesn't spell out terms such as advance payment, instalments, refunds, revisions, NDAs or guarantees, so I won't guess.\n\nIt does say that pages, features, delivery time and price are agreed before work starts, and that you see the website before launch and send your changes. Ask Tousif to put the rest in writing.",
    ur: "Advance, qistein, refund, revisions, NDA ya guarantee ki tafseel site par nahi likhi, is liye main andaza nahi lagaunga.\n\nSite par ye likha hai: pages, features, delivery time aur price kaam se pehle tay hote hain, aur launch se pehle aap website dekh kar changes batate hain. Baqi baatein Tousif se likh kar tay kar lein.",
    ask: true,
  },
  {
    id: "trust",
    strong: "trust|scam|fraud|fake|bharosa|bharosay|aitbaar|dhoka|legit|genuine|is it safe|are you reliable|why should i|why tousif|why choose|kyun tousif|better than others",
    weak: "safe|reliable",
    en: "Fair question. Before you pay anything, you can:\n\n• Open the live websites in the portfolio\n• Look at Tousif's own hosting company, digix.com.pk\n• Agree on pages, features, time and price in writing\n\nYou deal with Tousif directly, not through a middleman.",
    ur: "Sahi sawal hai. Paise dene se pehle aap:\n\n• Portfolio ki live websites khol kar dekhein\n• Tousif ki apni hosting company digix.com.pk dekhein\n• Pages, features, time aur price likh kar tay kar lein\n\nAap ki baat seedha Tousif se hoti hai, beech mein koi nahi hota.",
    page: "portfolio",
    ask: true,
  },
  {
    id: "process",
    strong: "process|how does it work|how it works|how do we start|how do you work|how to start|steps|procedure|tareeqa|tariqa|kaise kaam|kaam kaise|kaise shuru|kaise start|kaise hoga|kaise banwani",
    en: "It works like this:\n\n1. Free consultation: tell Tousif what you need\n2. Plan and price: pages, features, time and price are agreed before work starts\n3. Design and build: you see the website and give feedback\n4. Launch and support",
    ur: "Kaam is tarah hota hai:\n\n1. Free consultation: Tousif ko batayein kya chahiye\n2. Plan aur price: pages, features, time aur price kaam se pehle tay\n3. Design aur build: aap website dekh kar feedback dete hain\n4. Launch aur support",
    ask: true,
  },
  {
    id: "support",
    strong: "support|website is finished|website is ready|website is done|after launch|after delivery|maintenance|monthly maintenance|maintain|monthly plan|delivery ke baad|launch ke baad|banne ke baad|baad mein masla|baad mein support|baad mein changes|look after|after sales",
    en: "Tousif stays available for support after your website goes live. The site doesn't say how long that lasts or what monthly maintenance costs, so agree on both before work starts.",
    ur: "Website live hone ke baad Tousif support ke liye available rehte hain. Support kitne arsay ki hogi aur monthly maintenance ka kharcha site par nahi likha, is liye dono kaam se pehle tay kar lein.",
    ask: true,
  },
  {
    id: "available",
    strong: "are you available|available for work|taking projects|accept new projects|free ho|kaam le rahe|full time|part time|freelance|freelancer|remote job|job offer|agency|team",
    weak: "available|busy",
    en: "Yes, Tousif is available for projects, and you deal with Tousif directly. For a job offer or long-term work, send the details on WhatsApp.",
    ur: "Ji, Tousif projects ke liye available hain, aur aap ki baat seedha un se hoti hai. Job offer ya long-term kaam ho to details WhatsApp par bhej dein.",
    ask: true,
  },
  {
    id: "companies",
    strong: "digix|cloudx|cloudx host|cloudxhost|your company|your companies|aap ki company|hosting brands",
    en: "Tousif owns two web hosting companies:\n\n• DigiX (digix.com.pk), since September 2025, running on WHMCS\n• CloudX Host (cloudxhost.org), since September 2026, fully custom coded",
    ur: "Tousif ki do web hosting companies hain:\n\n• DigiX (digix.com.pk), September 2025 se, WHMCS par\n• CloudX Host (cloudxhost.org), September 2026 se, poori custom coded",
    page: "hosting",
  },
]

export const fallback = {
  id: "fallback",
  en: "I don't have an answer to that, and I'd rather not guess. You can ask Tousif on WhatsApp, or pick a topic below.",
  ur: "Is ka jawab mere paas nahi, aur main andaza nahi lagana chahta. Tousif se WhatsApp par pooch lein, ya neeche se topic chunein.",
  ask: true,
}

export const menuTree = [
  {
    en: "Websites & stores", ur: "Websites aur stores",
    questions: [
      { en: "WordPress websites", ur: "WordPress websites", id: "wordpress" },
      { en: "Online store", ur: "Online store", id: "woocommerce" },
      { en: "Shopify", ur: "Shopify", id: "shopify" },
      { en: "Shopify or WooCommerce?", ur: "Shopify ya WooCommerce?", id: "shopify-vs-woo" },
      { en: "Hotel & rental websites", ur: "Hotel aur rental websites", id: "booking" },
    ],
  },
  {
    en: "Custom software", ur: "Custom software",
    questions: [
      { en: "Custom SaaS", ur: "Custom SaaS", id: "saas" },
      { en: "Client & staff portals", ur: "Client aur staff portals", id: "portal" },
      { en: "SaaS or portal?", ur: "SaaS ya portal?", id: "saas-vs-portal" },
      { en: "API integrations", ur: "API integrations", id: "api" },
      { en: "What does it cost?", ur: "Kitna kharcha hoga?", id: "price-custom" },
    ],
  },
  {
    en: "Hosting & WHMCS", ur: "Hosting aur WHMCS",
    questions: [
      { en: "Web hosting", ur: "Web hosting", id: "hosting" },
      { en: "Which hosting do I need?", ur: "Kaunsi hosting chahiye?", id: "which-hosting" },
      { en: "Domains", ur: "Domains", id: "domain" },
      { en: "WHMCS setup", ur: "WHMCS setup", id: "whmcs" },
      { en: "Start a hosting company", ur: "Hosting company shuru karna", id: "whmcs-start" },
    ],
  },
  {
    en: "Fix my website", ur: "Website theek karwani hai",
    questions: [
      { en: "Hacked website", ur: "Website hack ho gayi", id: "hacked" },
      { en: "Slow website", ur: "Website slow hai", id: "speed" },
      { en: "Error or broken page", ur: "Error ya kharab page", id: "fix" },
      { en: "Redesign", ur: "Redesign", id: "redesign" },
      { en: "Move to new hosting", ur: "Nayi hosting par move", id: "migration" },
    ],
  },
  {
    en: "Price & time", ur: "Price aur time",
    questions: [
      { en: "Website packages", ur: "Website packages", id: "price" },
      { en: "Delivery time", ur: "Delivery time", id: "time" },
      { en: "Yearly costs", ur: "Har saal ka kharcha", id: "yearly-costs" },
      { en: "Payment methods", ur: "Payment methods", id: "payment" },
    ],
  },
  {
    en: "Process & support", ur: "Process aur support",
    questions: [
      { en: "How it works", ur: "Kaam kaise hota hai", id: "process" },
      { en: "What should I prepare?", ur: "Kya tayyar rakhoon?", id: "prepare" },
      { en: "Can I edit it myself?", ur: "Khud edit kar sakta hoon?", id: "edit-myself" },
      { en: "Support after launch", ur: "Launch ke baad support", id: "support" },
    ],
  },
  {
    en: "About Tousif", ur: "Tousif ke baare mein",
    questions: [
      { en: "Experience", ur: "Experience", id: "experience" },
      { en: "Portfolio", ur: "Portfolio", id: "portfolio" },
      { en: "Reviews", ur: "Reviews", id: "reviews" },
      { en: "Can I trust this?", ur: "Bharosa kaise karoon?", id: "trust" },
      { en: "Contact", ur: "Rabta", id: "contact" },
    ],
  },
]

const URDU_WORDS = new Set(
  "hai hain hoon hun hoga hogi ka ki ke ko kya kia kyun kaise kese kaun kon kaunsa konsa kaunsi konsi kitna kitne kitni kab kahan mein mai mujhe mujhy mera meri mere aap ap apka apki aapka aapki tum yeh ye woh wo chahiye chahye chaiye karo karna karni karte karwana karwani karwa banwana banwani banana banani banate bana batao bataen batayein nahi nahin nai aur ya bhi agar lekin salam assalam aoa shukriya shukria bhai yaar kharcha paise paisay sasta mehnga acha theek thora wala wali rahi raha gaya gayi hua hui sakta sakte sakti dena lena dikhao din lagega lagenge jaldi qeemat hafiz".split(" "),
)

function normalize(text) {
  return text
    .toLowerCase()
    .replace(/\b(node|next|react)\.js\b/g, "$1js")
    .replace(/e-commerce|e commerce/g, "ecommerce")
    .replace(/['’]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
}

/** "en", "ur", or null when the message is too short to tell */
export function detectLanguage(text) {
  if (/[\u0600-\u06FF]/.test(text)) return "ur"
  const words = normalize(text).split(" ").filter(Boolean)
  if (words.some((word) => URDU_WORDS.has(word))) return "ur"
  return words.length >= 3 ? "en" : null
}

// True when the words differ by one missing, extra, wrong or swapped letter
function isTypo(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false
  let start = 0
  while (start < a.length && a[start] === b[start]) start++
  let endA = a.length
  let endB = b.length
  while (endA > start && endB > start && a[endA - 1] === b[endB - 1]) {
    endA--
    endB--
  }
  const restA = a.slice(start, endA)
  const restB = b.slice(start, endB)
  return (restA.length <= 1 && restB.length <= 1) || (restA.length === 2 && restA === restB[1] + restB[0])
}

const split = (terms) => (terms ? terms.split("|") : [])
const index = intents.map((intent) => ({
  intent,
  terms: [
    ...split(intent.strong).map((term) => ({ term, weight: term.includes(" ") ? 2 + 2 * term.split(" ").length : 3 })),
    ...split(intent.general).map((term) => ({ term, weight: 2 })),
    ...split(intent.weak).map((term) => ({ term, weight: 1 })),
    ...split(intent.small).map((term) => ({ term, weight: 0.5 })),
  ],
}))
const knownWords = new Set(index.flatMap(({ terms }) => terms.flatMap(({ term }) => term.split(" "))))
const byId = new Map(intents.map((intent) => [intent.id, intent]))

export const getIntent = (id) => byId.get(id) ?? fallback

export const getPage = (intent) => (intent.page ? PAGES[intent.page] : null)

function correctTypos(words) {
  return words.map((word) => {
    if (word.length < 6 || knownWords.has(word) || URDU_WORDS.has(word)) return word
    for (const known of knownWords) {
      if (known.length >= 6 && known[0] === word[0] && isTypo(word, known)) return known
    }
    return word
  })
}

/** Finds the answer to a typed question. lastTopic lets "how much is it?" follow a question about, say, Shopify. */
export function findIntent(text, lastTopic) {
  const words = correctTypos(normalize(text).split(" "))
  const padded = ` ${words.join(" ")} `
  const scores = index.map(({ intent, terms }) => {
    const found = terms.filter(({ term }) => padded.includes(` ${term} `))
    // Shorter terms inside a matched phrase add nothing: "web hosting" should not also count "hosting"
    const score = found
      .filter(({ term }) => !found.some((other) => other.term !== term && ` ${other.term} `.includes(` ${term} `)))
      .reduce((sum, { weight }) => sum + weight, 0)
    return { intent, score }
  })
  const highest = (list) => list.reduce((best, item) => (item.score > best.score ? item : best), { intent: fallback, score: 0 })
  const best = highest(scores)

  const priceScore = scores.find(({ intent }) => intent.id === "price").score
  const timeScore = scores.find(({ intent }) => intent.id === "time").score
  const aspectScore = Math.max(priceScore, timeScore)
  if (aspectScore) {
    const aspect = timeScore > priceScore ? "time" : "price"
    const topic = highest(scores.filter(({ intent }) => intent.topic))
    const other = highest(scores.filter(({ intent }) => !intent.topic && intent.id !== "price" && intent.id !== "time"))
    const topicAnswer = topic.intent.aspects?.[aspect]
    if (topicAnswer && topic.score + aspectScore > other.score) return getIntent(topicAnswer)
    const followUp = byId.get(lastTopic)?.aspects?.[aspect]
    if (!topic.score && best.intent.id === aspect && followUp && words.length <= 6) return getIntent(followUp)
  }
  return best.intent
}
