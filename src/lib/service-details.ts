export type ServiceDetails = {
  /** One-paragraph direct answer to the question most clients ask first */
  answer: { question: string; text: string }
  fit: { good: string[]; other: string[] }
  problems: { problem: string; help: string }[]
  comparison: { title: string; columns: string[]; rows: string[][]; note: string }
  steps: { title: string; text: string }[]
  faqs: { question: string; answer: string }[]
}

// Second half of each service page, keyed by the slug in services.ts.
// Same rule as there: general advice is fine, unconfirmed claims about Tousif are not.
export const serviceDetails: Record<string, ServiceDetails> = {
  "wordpress-developer": {
    answer: {
      question: "What does a WordPress developer do?",
      text: "A WordPress developer builds the website, connects what it needs, such as a store, booking system or contact form, and leaves you with a dashboard where you update it yourself. You need one when a ready-made theme does not fit, when something has broken, or when you would like it done properly without learning it first.",
    },
    fit: {
      good: ["Company, school, clinic and portfolio websites", "Hotels, apartments and tours that want direct bookings", "Stores that want full control through WooCommerce", "Websites your own team will update every week"],
      other: ["You only want to sell products and never manage a website: look at Shopify", "Customers need their own accounts and workflows: look at a custom portal", "You are building a product to sell by subscription: look at custom SaaS"],
    },
    problems: [
      { problem: "The website is slow", help: "Large images, too many plugins and weak hosting are the usual causes. I check all three before suggesting a rebuild, because often one of them is most of the problem." },
      { problem: "The site was hacked or shows strange links", help: "I remove the malware, restore clean files, and update passwords, plugins and themes. Changing only the password leaves the infected files in place." },
      { problem: "An update broke the page", help: "I find which plugin or theme conflicts, fix or replace it, and set up updates so they can be tested first." },
      { problem: "Contact form emails do not arrive", help: "Websites often send mail in a way inboxes treat as spam. Sending through a proper email account usually solves it." },
      { problem: "The old developer is gone", help: "With access to the hosting and the domain, I can take over the site. If you have neither, recovering the domain comes first." },
    ],
    comparison: {
      title: "WordPress, Shopify or a custom website?",
      columns: ["", "WordPress", "Shopify", "Custom coded"],
      rows: [
        ["Best for", "Company sites, blogs, bookings, stores", "Online stores", "Software with its own rules"],
        ["Monthly cost", "Hosting", "Shopify plan, plus any paid apps", "Hosting"],
        ["Who keeps it updated", "You or your developer", "Shopify", "Your developer"],
        ["Changing text and photos", "Easy, from the dashboard", "Easy, from the dashboard", "Easy only if an admin panel is built"],
        ["Moving to another host", "Yes", "No, the store stays on Shopify", "Yes"],
      ],
      note: "For most small businesses that need a website and not software, WordPress is the sensible first choice.",
    },
    steps: [
      { title: "Tell me about the site", text: "The pages you need, websites you like, and anything it must connect to." },
      { title: "Agree on pages and price", text: "You know what is included and when it will be ready before work starts." },
      { title: "Review the build", text: "You see the website before launch and send your changes." },
      { title: "Launch", text: "The domain is connected, forms are tested, and the site goes live." },
    ],
    faqs: [
      { question: "How much does a WordPress website cost in Pakistan?", answer: "My packages are 15,000 PKR for one page, 25,000 PKR for up to 5 pages and 35,000 PKR for up to 10 pages with ecommerce. The domain and hosting are separate yearly or monthly costs. Custom features are quoted on their own." },
      { question: "What do I need to pay for every year?", answer: "The domain, the hosting, and any premium plugin or theme that has a yearly license. Ask for that list before you approve a website, from me or from anyone else." },
      { question: "Will my website appear on Google?", answer: "Basic SEO is included: page titles, descriptions, a sitemap and a fast mobile layout. That lets Google read the site. Ranking for a competitive search also takes useful content, reviews and time, and nobody can guarantee a position." },
      { question: "Do you work with clients outside Lahore?", answer: "Yes. The work is done online, and the projects on this page are for businesses in Jordan, the United States and Morocco." },
    ],
  },

  "shopify-developer": {
    answer: {
      question: "Do I need a Shopify developer?",
      text: "You can open a Shopify store yourself, and for a few products with a free theme that may be enough. A developer helps when you want the store to match your brand, need sections the theme does not have, have many products to organize, or are losing buyers on mobile and cannot see why.",
    },
    fit: {
      good: ["Clothing, beauty, home and gift brands selling online", "Shops that already sell on Instagram or WhatsApp and want proper ordering", "Owners who do not want to handle hosting and updates", "Existing Shopify stores that need a redesign"],
      other: ["You want no monthly platform fee: look at WooCommerce on WordPress", "You mostly need information pages, not a store: look at WordPress", "Your ordering process is unusual, such as approvals or custom quotes: look at a custom portal"],
    },
    problems: [
      { problem: "People visit but do not buy", help: "I check the path a buyer takes on a phone: product photos, price, delivery cost, return policy and checkout. Missing delivery information is a common reason to leave." },
      { problem: "The store looks like every other store", help: "Your theme can be changed with your own colors, type, photos and sections, without starting from zero." },
      { problem: "The store is slow", help: "Unused apps and heavy images are the first things to check. Some apps leave code in the theme after they are removed." },
      { problem: "Orders arrive by message and get lost", help: "A store puts products, addresses and order status in one place. You can still keep a WhatsApp button for questions." },
      { problem: "Online payment is hard to set up in Pakistan", help: "Shopify's own payment service covers only certain countries. Businesses elsewhere use cash on delivery, bank transfer or a separate payment gateway, so we settle this first." },
    ],
    comparison: {
      title: "Shopify, WooCommerce or a marketplace?",
      columns: ["", "Shopify", "WooCommerce", "Marketplace such as Daraz"],
      rows: [
        ["Main cost", "Monthly plan, plus any paid apps", "Hosting and maintenance", "Fees on what you sell"],
        ["Your own brand and domain", "Yes", "Yes", "No, you have a seller page"],
        ["Who finds the customers", "You", "You", "The marketplace brings some of them"],
        ["Technical work", "Low", "Medium", "Low"],
        ["Freedom to change things", "Within Shopify's system", "Full", "Very little"],
      ],
      note: "These can work together. Many sellers keep a marketplace account for reach and use their own store for repeat customers.",
    },
    steps: [
      { title: "Check that Shopify fits", text: "Your products, delivery and payment methods come first." },
      { title: "Agree on scope and price", text: "The theme, number of products and any custom sections." },
      { title: "Build and add products", text: "Collections, menus, policies and the design are set up in your account." },
      { title: "Place test orders", text: "An order is tested from product page to confirmation email before launch." },
    ],
    faqs: [
      { question: "Can I accept cash on delivery on Shopify?", answer: "Yes. Cash on delivery can be added as a manual payment method, along with bank transfer. You mark the order as paid when you receive the money." },
      { question: "Is Shopify Payments available in Pakistan?", answer: "Shopify staff have said on its community forum that it is not. Check Shopify's current list of supported countries, because it changes. Businesses in other countries can use a third-party gateway or manual methods." },
      { question: "Which costs does Shopify have besides my work?", answer: "Shopify's monthly plan, your domain, and any paid theme or app you choose. Shopify may also charge a fee on orders paid through an outside gateway. Its pricing page has the current figures." },
      { question: "Can I move from WooCommerce to Shopify?", answer: "Yes. Products and customers can be moved across, and old page addresses should be redirected so that existing links and Google results keep working." },
      { question: "Can you help if I only need one change?", answer: "Yes. Send me the store link and a screenshot of what you want changed." },
    ],
  },

  "whmcs-developer": {
    answer: {
      question: "What is WHMCS used for?",
      text: "WHMCS is billing and automation software for web hosting companies. It takes the order, sends the invoice, creates the hosting account, registers the domain, reminds the customer to renew, and suspends the service if the invoice stays unpaid. Without it, or something like it, each of those steps is done by hand.",
    },
    fit: {
      good: ["New hosting companies and resellers", "Hosting companies still creating accounts by hand", "Domain resellers who want automatic registration", "Agencies that bill clients for hosting every year"],
      other: ["You sell something other than hosting, domains or similar services: look at custom SaaS", "You host a handful of clients: invoices by hand may be enough for now", "You want full control of every screen and rule: look at a custom platform"],
    },
    problems: [
      { problem: "Customers pay but the account is not created", help: "I check the product's module settings, the server connection and the automation log, then run the order again as a test." },
      { problem: "Invoices and reminders are not being sent", help: "The scheduled task, called the cron job, is the first suspect. When it stops, invoices, reminders and suspensions stop with it." },
      { problem: "WHMCS emails go to spam", help: "The sending address needs SMTP and correct SPF and DKIM records on the domain." },
      { problem: "The client area looks nothing like the website", help: "The template can be matched to your site, so customers do not feel they have landed on a different company when they pay." },
      { problem: "Domain prices are wrong or out of date", help: "Registration, transfer and renewal each have their own price. I set all three for every extension you sell, so that renewals are not sold at a loss." },
    ],
    comparison: {
      title: "WHMCS, a custom platform or manual billing?",
      columns: ["", "WHMCS", "Custom platform", "Manual"],
      rows: [
        ["Time to start", "Short, the features exist", "Long, it has to be built", "None"],
        ["Main cost", "Monthly license", "Development and upkeep", "Your time"],
        ["Hosting and domain automation", "Built in, through modules", "Built to your needs", "None"],
        ["Design freedom", "Templates", "Full", "Not applicable"],
        ["Suits", "Most hosting companies", "Companies with their own way of working", "A few clients"],
      ],
      note: "I run one company each way: DigiX on WHMCS, and CloudX Host on my own custom-built solution.",
    },
    steps: [
      { title: "Collect the details", text: "Plans, prices, server, registrar, payment methods and policies." },
      { title: "Install and connect", text: "WHMCS is set up and linked to your server and registrar." },
      { title: "Match the design", text: "The order pages and client area are styled to suit your website." },
      { title: "Test the full cycle", text: "A new order, renewal, late payment, suspension and cancellation are tested before customers use it." },
    ],
    faqs: [
      { question: "How much does a WHMCS license cost?", answer: "WHMCS charges monthly, and the price depends on how many active clients you have. Prices have changed over the years, so check the pricing page on whmcs.com before you plan your budget." },
      { question: "Can WHMCS work with cPanel?", answer: "Yes. It connects to WHM, the server side of cPanel, and can create, suspend and remove accounts automatically." },
      { question: "Can WHMCS accept local payment methods in Pakistan?", answer: "Bank transfer can be offered as a manual method. A local gateway needs a module that supports it. If one does not exist, it can be built when the gateway provides an API." },
      { question: "Can you move an existing WHMCS to a new server?", answer: "Yes. The files and database are moved together, then the license, scheduled task and server connections are checked. Take a full backup before anyone starts." },
      { question: "Do I need my own server to start a hosting company?", answer: "No. A reseller hosting account is enough to begin, and WHMCS works with it. You can move to your own server when you have the customers to justify it." },
    ],
  },

  "web-hosting": {
    answer: {
      question: "What should I look for in web hosting?",
      text: "Look at five things: the renewal price and not only the first-year price, where support answers and how fast, whether backups are included and who can restore them, how easy it is to upgrade, and whether you can leave with your files and domain. Storage and bandwidth numbers matter less for a normal company website.",
    },
    fit: {
      good: ["New websites that need a domain and hosting together", "WordPress and WooCommerce sites", "Node.js and Python apps", "Businesses that would like one person to call about the website and the hosting"],
      other: ["You use Shopify: hosting is already part of it", "You only need email: you may not need a hosting plan at all", "Your visitors are all in one distant country: ask about server location first"],
    },
    problems: [
      { problem: "The website goes down often", help: "The cause may be the plan's limits, a plugin or the server itself. The error log usually shows which, and only one of those is fixed by a bigger plan." },
      { problem: "The browser says \"Not secure\"", help: "The SSL certificate is missing, expired, or the site still loads some files over http. All three can be fixed without rebuilding the site." },
      { problem: "Business email goes to spam", help: "The domain needs correct SPF, DKIM and DMARC records. They are DNS settings and take effect within hours or a day or two." },
      { problem: "The domain is in the old developer's name", help: "Ask for it to be moved to your own account now, while you are on good terms. Whoever controls the domain controls the website and the email." },
      { problem: "The renewal bill was a surprise", help: "First-year discounts end. Before ordering anywhere, compare the renewal price of the hosting and the domain." },
    ],
    comparison: {
      title: "Shared hosting, WordPress hosting or VPS?",
      columns: ["", "Shared", "WordPress", "Node.js / Python", "VPS"],
      rows: [
        ["Best for", "Small websites", "WordPress and WooCommerce", "Custom web apps", "Larger apps, own software"],
        ["Technical skill needed", "Low", "Low", "Medium", "High, or someone to manage it"],
        ["Control", "Through cPanel", "Through cPanel and WordPress tools", "Runtime and app settings", "Full root access"],
        ["Resources", "Shared with others", "Shared with others", "Shared with others", "Set aside for you"],
      ],
      note: "If two options look right, start with the simpler one. Upgrading later is normal.",
    },
    steps: [
      { title: "Describe the website", text: "What it is built with, how busy it is, and whether it already exists." },
      { title: "Choose a plan", text: "The smallest plan that suits it, with the renewal price clear." },
      { title: "Set up", text: "Domain, DNS, SSL and email accounts are configured." },
      { title: "Check and go live", text: "Pages, forms and email are tested once the domain points to the new hosting." },
    ],
    faqs: [
      { question: "What is the difference between a domain and hosting?", answer: "The domain is the address, such as yourname.com. Hosting is the space where the website's files live. You need both, and they can come from different companies." },
      { question: "Should I choose .com or .pk?", answer: "Choose .com if you have customers in several countries, and .pk if your business is mainly in Pakistan. Registrars usually sell .pk for at least two years at a time, so check the term when you compare prices." },
      { question: "Do I need a backup if the host makes backups?", answer: "Yes. Keep a copy of your own somewhere else, at least before every big change. A backup that sits only on the same account can be lost with it." },
      { question: "How long does a new domain take to work?", answer: "Often minutes to a few hours. After a nameserver change it can take a day or two before everyone sees the new site." },
      { question: "Can I host a Next.js or Django app?", answer: "Yes, on Node.js or Python hosting, or on a VPS if you need more control." },
    ],
  },

  "custom-saas-development": {
    answer: {
      question: "What does it take to build a SaaS product?",
      text: "Four parts, whatever the idea: accounts so that each customer sees only their own data, the main feature people pay for, billing that renews without you, and an admin panel to run it. After launch it needs hosting, backups, security updates and support, so plan a monthly budget and not only a build budget.",
    },
    fit: {
      good: ["You know a business problem well and want to sell the solution", "You already do the job by hand or in Excel for several clients", "Ready-made tools do not fit local billing, language or rules", "You have a first customer ready to try it"],
      other: ["Only your own team will use it: look at a custom portal", "You sell hosting or domains: WHMCS may already do it", "You are not sure anyone wants it: test with a simple website and a form first"],
    },
    problems: [
      { problem: "The feature list keeps growing", help: "We sort features into \"needed to charge the first customer\" and \"later\". The second list is kept, not deleted, and real users usually change its order." },
      { problem: "Local customers cannot pay by card", help: "Billing can support bank transfer with manual approval as well as a payment gateway, so renewals still follow one system." },
      { problem: "One customer might see another's data", help: "Data is separated by account from the first day. Adding this after launch means touching almost every screen." },
      { problem: "The earlier version was never finished", help: "I look at the code first and tell you whether continuing it makes sense. Sometimes the design and lessons are worth more than the code." },
      { problem: "Nobody knows what it will cost to run", help: "The quote stage covers hosting, email sending, storage and any paid API, so you can set your prices above them." },
    ],
    comparison: {
      title: "Custom, no-code or ready-made?",
      columns: ["", "Custom SaaS", "No-code tool", "Ready-made software"],
      rows: [
        ["Best for", "A product you will sell", "Testing an idea", "Solving your own need today"],
        ["Cost at the start", "Highest", "Low", "Lowest"],
        ["Cost as you grow", "Hosting and upkeep", "Often rises with users", "Usually per user"],
        ["Freedom to change it", "Full", "Within the tool", "Very little"],
        ["Can you sell it as yours?", "Yes", "Depends on the tool's terms", "No, unless it allows white label"],
      ],
      note: "Testing with a no-code tool first and building custom later is a reasonable path. It costs little to find out what people will pay for.",
    },
    steps: [
      { title: "Free consultation", text: "The problem, the users and what they do today." },
      { title: "Written first version", text: "Users, screens and rules on paper, with a price and timeline." },
      { title: "Build in stages", text: "You can try working parts as they are finished, not only at the end." },
      { title: "Launch and improve", text: "The first customers start using it, and their feedback decides what comes next." },
    ],
    faqs: [
      { question: "How much does custom SaaS development cost?", answer: "It depends mostly on the number of user types, screens and outside connections. A first version with one main feature costs far less than a full product, which is why I suggest starting there." },
      { question: "What is an MVP?", answer: "A minimum viable product: the smallest version a customer can use and pay for. It is meant to be useful, not unfinished." },
      { question: "Can a SaaS product be built on WordPress?", answer: "Sometimes. Memberships and simple tools can work on it. A product with complex data, many roles or heavy use is better as its own application." },
      { question: "Should I start with a mobile app?", answer: "Usually not. A web app that works well on phones reaches everyone from one codebase. A mobile app makes sense later, if people use the product daily or need phone features." },
      { question: "Can you work on an existing product?", answer: "Yes. I need to see the code and hosting first, so that the quote is based on what is really there." },
    ],
  },

  "portal-development": {
    answer: {
      question: "What is a web portal?",
      text: "A web portal is a private part of a website where people log in and see what belongs to them. A customer sees invoices and orders, a teacher sees classes, a manager sees reports. The difference from a normal website is that every user gets different information and can act on it.",
    },
    fit: {
      good: ["Service companies that send the same updates again and again", "Schools, academies and nonprofits managing people and records", "Property and rental businesses with listings and inquiries", "Teams running daily work from shared Excel files"],
      other: ["Everyone sees the same information: a normal website is enough", "You will sell it to other businesses: look at custom SaaS", "You only need hosting billing: WHMCS already has a client area"],
    },
    problems: [
      { problem: "Several people edit one Excel file", help: "A portal gives each person their own login and a record of who changed what, so there is one current version." },
      { problem: "Customers keep asking for status", help: "A status page inside their account answers it at any hour. Automatic emails can tell them when it changes." },
      { problem: "Everyone can see everything", help: "Access is set by role. Staff see their own work, managers see their team, and private records stay private." },
      { problem: "Approvals get lost in WhatsApp", help: "Requests move through fixed steps, with the name and date of each approval saved." },
      { problem: "Reports take a day every month", help: "When the records are already in the portal, the same report becomes a page or a download." },
    ],
    comparison: {
      title: "Portal, spreadsheet or ready-made tool?",
      columns: ["", "Custom portal", "Shared spreadsheet", "Ready-made tool"],
      rows: [
        ["Starting cost", "Higher", "Almost none", "Low"],
        ["Different access per person", "Yes, by your rules", "Limited", "Yes, by the tool's rules"],
        ["Customers can log in", "Yes", "Not safely", "Sometimes"],
        ["Fits how you work", "Fully", "Yes, until it gets large", "You adjust to the tool"],
        ["Ongoing cost", "Hosting and upkeep", "Your time", "Usually per user, every month"],
      ],
      note: "If a ready-made tool covers most of what you need, try it first. Build when the missing part is the one that matters.",
    },
    steps: [
      { title: "Map the users", text: "Who logs in, and what each of them needs to see and do." },
      { title: "Agree on screens and price", text: "The main screens are listed before any code is written." },
      { title: "Build and try", text: "Your team tests with sample data while changes are still easy." },
      { title: "Move data and launch", text: "Existing records are imported, accounts are created and people start using it." },
    ],
    faqs: [
      { question: "How much does a custom portal cost?", answer: "The number of user types and screens decides most of it, followed by connections to other systems. A portal for one type of user with a few screens is a good, affordable first step." },
      { question: "Is a portal safe for private information?", answer: "It can be, when it is built and looked after properly: SSL, hashed passwords, access checked on the server for every request, regular backups and updates. Ask any developer how they handle each of these." },
      { question: "Can the portal send emails or WhatsApp messages?", answer: "Email, yes. Automatic WhatsApp messages need the official WhatsApp Business Platform, which has its own approval and charges. A simple button that opens a WhatsApp chat needs neither." },
      { question: "Can it be in Urdu and English?", answer: "Yes. Say so at the start, because Urdu runs right to left and affects the layout of every screen." },
      { question: "What is the difference between a portal and an admin panel?", answer: "An admin panel is for your own team to run things. A portal is for the people you serve or work with. Many projects need both, sharing the same data." },
    ],
  },
}
