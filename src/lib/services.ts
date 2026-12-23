export type ServicePage = {
  slug: string
  /** Name used in links and structured data */
  name: string
  metaTitle: string
  metaDescription: string
  /** The h1 is `heading` followed by `highlighted` in the brand color */
  heading: string
  highlighted: string
  intro: string
  includes: { title: string; text: string }[]
  detail: { title: string; paragraphs: string[] }
  proof?: { title: string; items: { name: string; url: string; text: string; image?: string }[] }
  prepare: string[]
  price: string
  faqs: { question: string; answer: string }[]
  related: string[]
}

// Only confirmed facts belong here: no client counts, years, reviews or results.
export const servicePages: ServicePage[] = [
  {
    slug: "wordpress-developer",
    name: "WordPress Development",
    metaTitle: "WordPress Developer in Lahore, Pakistan | Tousif Qasim",
    metaDescription:
      "WordPress developer in Lahore for custom themes, plugins, WooCommerce stores and booking websites. See live projects, package prices and what is included.",
    heading: "WordPress Developer",
    highlighted: "in Lahore, Pakistan",
    intro:
      "I build WordPress websites for businesses in Pakistan and abroad: company sites, WooCommerce stores, and hotel and rental websites that take bookings directly.",
    includes: [
      { title: "Custom themes and page builds", text: "Responsive pages in Elementor, WPBakery or a custom theme, which you can edit yourself after launch." },
      { title: "WooCommerce stores", text: "Products, cart, checkout and online payment on a store that you host and control." },
      { title: "Booking websites", text: "Room and property pages connected to a booking system, including Hostaway." },
      { title: "Plugins and API connections", text: "Custom plugins for things a ready-made one does not do, and connections to other services." },
      { title: "Hacked site recovery", text: "Malware removal, restoring the website, and security hardening afterwards." },
      { title: "Speed and basic SEO", text: "Speed optimization, page titles, descriptions and social sharing previews." },
    ],
    detail: {
      title: "Page builder or custom theme?",
      paragraphs: [
        "A page builder such as Elementor suits most company and booking websites. It is quicker to build, and your team can change text and photos without a developer.",
        "A custom theme makes sense when the design is unusual, the site has a lot of content of the same type, or you want as few plugins as possible. Tell me how you plan to update the site and I will recommend one before we agree on a price.",
      ],
    },
    proof: {
      title: "WordPress websites I have worked on",
      items: [
        { name: "Viola Hotel Suites", url: "https://viola-hotel.com", image: "https://res.cloudinary.com/dy3l9ls1n/image/upload/q_auto/f_auto/v1781940599/Viola_Hotel_ydhxfr.png", text: "Hotel website in Amman, Jordan, with a room showcase and direct reservations. Built with Elementor." },
        { name: "Peak Adventure Getaways", url: "https://peakadventuregetaways.com", image: "https://res.cloudinary.com/dy3l9ls1n/image/upload/q_auto/f_auto/v1781940604/Peak_Adventure_Getaways_w5etqs.png", text: "Cabin rentals in Arkansas and Oklahoma, with Hostaway booking integration." },
        { name: "Taghazout Life Surf House", url: "https://taghazoutlife.com", image: "https://res.cloudinary.com/dy3l9ls1n/image/upload/q_auto/f_auto/v1781940596/Taghazout_Life_Surf_House_kgmsfm.png", text: "Surf house in Morocco, with surf and yoga packages. Built with WPBakery." },
      ],
    },
    prepare: ["Your logo and brand colors, if you have them", "The list of pages you need", "Text and photos, or a note that you need help with them", "One or two websites you like"],
    price: "Website packages start at $80 (15,000 PKR) for one page. A site of up to 5 pages is $120 (25,000 PKR), and up to 10 pages with ecommerce and online payment is $150 (35,000 PKR). Custom plugins and larger sites are quoted separately.",
    faqs: [
      { question: "How long does a WordPress website take?", answer: "A one-page site takes 2 to 3 days, up to 5 pages takes 5 to 6 days, and up to 10 pages with ecommerce takes 8 to 10 days. Custom work gets its own timeline." },
      { question: "Can you fix a hacked WordPress website?", answer: "Yes. I remove the malware, restore the website and then harden its security." },
      { question: "Can I edit the website myself?", answer: "Yes. WordPress lets you change text, photos and products from its dashboard, without writing code." },
    ],
    related: ["shopify-developer", "web-hosting"],
  },
  {
    slug: "shopify-developer",
    name: "Shopify Development",
    metaTitle: "Shopify Developer in Lahore, Pakistan | Tousif Qasim",
    metaDescription:
      "Shopify developer in Lahore for store setup, theme design and product pages. Compare Shopify with WooCommerce and see what you need before starting.",
    heading: "Shopify Developer",
    highlighted: "in Lahore, Pakistan",
    intro:
      "I set up and design Shopify stores that look right on a phone, are easy to buy from, and are simple for you to run day to day.",
    includes: [
      { title: "Store setup", text: "Collections, menus, policies, shipping settings and your own domain." },
      { title: "Theme design", text: "A Shopify theme adjusted to your brand, with a responsive layout for phone and desktop." },
      { title: "Product pages", text: "Clear photos, options, sizes and delivery information where buyers look for them." },
      { title: "Changes to an existing store", text: "Redesigns, new sections and layout fixes on a store you already run." },
    ],
    detail: {
      title: "Shopify or WooCommerce?",
      paragraphs: [
        "Shopify charges a monthly fee and looks after hosting, updates and security for you. It suits you if you want to sell and not manage a website.",
        "WooCommerce runs on WordPress. There is no monthly fee for the software, but you pay for hosting and someone has to keep it updated. It suits you if you want full control or already have a WordPress site.",
        "Before choosing Shopify in Pakistan, check which payment methods your customers use, such as cash on delivery or bank transfer, and which payment gateways are open to your business. I work with both platforms, so I can build whichever fits.",
      ],
    },
    prepare: ["Your product list with prices and photos", "Your logo and brand colors", "Where you deliver and what you charge for it", "The payment methods you want to accept", "Your own Shopify account, so that the store belongs to you"],
    price: "The price depends on the number of products, the theme and any custom sections. We agree on it before work starts. Shopify's own monthly fee is paid by you to Shopify.",
    faqs: [
      { question: "Who owns the Shopify store?", answer: "You do. The store is created in your account, and you give me access to work on it." },
      { question: "Can you redesign a store that is already live?", answer: "Yes. Shopify lets us work on a copy of your theme, so customers keep seeing the current store until the new one is ready." },
      { question: "Can you build the store in WooCommerce instead?", answer: "Yes. I build WooCommerce stores on WordPress as well." },
    ],
    related: ["wordpress-developer", "custom-saas-development"],
  },
  {
    slug: "whmcs-developer",
    name: "WHMCS Setup & Integration",
    metaTitle: "WHMCS Developer in Lahore, Pakistan | Tousif Qasim",
    metaDescription:
      "WHMCS developer in Lahore for hosting companies: setup, automation, domain reseller systems and WordPress integration, from the owner of a hosting company.",
    heading: "WHMCS Developer",
    highlighted: "in Lahore, Pakistan",
    intro:
      "I set up WHMCS for hosting companies and domain resellers. I also use it myself: my own hosting company, DigiX, runs on WHMCS.",
    includes: [
      { title: "Installation and configuration", text: "Products, prices, currencies, email templates and support departments." },
      { title: "Hosting automation", text: "Accounts created, suspended and renewed automatically through cPanel and WHM." },
      { title: "Domain reseller systems", text: "Domain search, registration, transfer and renewal connected to your registrar." },
      { title: "WordPress integration", text: "Your WordPress website and WHMCS client area working together as one brand." },
      { title: "Client area design", text: "Order pages and a client area that match the rest of your website." },
      { title: "Fixes", text: "Help when orders, invoices, emails or automation stop working." },
    ],
    detail: {
      title: "What starting a hosting company with WHMCS involves",
      paragraphs: [
        "WHMCS is the billing and automation part. Around it you also need a server or reseller hosting account, a domain registrar or reseller account, a payment method your customers can use, and a website that explains your plans.",
        "The order matters. Decide your plans and prices first, then connect the server and registrar, then place test orders from start to finish. Include a renewal and a late payment, because those are the steps customers notice when they fail.",
      ],
    },
    proof: {
      title: "WHMCS in use",
      items: [
        { name: "DigiX", url: "https://digix.com.pk", image: "/digix-home.webp", text: "My own hosting company, started in September 2025. Hosting plans, domain orders and the client area run on WHMCS." },
      ],
    },
    prepare: ["Your WHMCS license, or a note that you need one", "Your hosting plans and prices", "Server or reseller hosting details", "Your domain registrar or reseller account", "The payment methods you want to offer"],
    price: "WHMCS work is quoted once I know your plans, registrar and payment methods. We agree on the price before work starts. The WHMCS license is paid by you to WHMCS.",
    faqs: [
      { question: "Can you connect WHMCS to my WordPress website?", answer: "Yes. Your plans on the WordPress site can lead straight into WHMCS orders, and the client area can be styled to match." },
      { question: "Can customers register domains automatically?", answer: "Yes, once your registrar or reseller account is connected. Registration, transfer and renewal can then run without manual work." },
      { question: "Do I have to use WHMCS to sell hosting?", answer: "No. My second company, CloudX Host, runs on my own custom-built solution instead. WHMCS is usually the quicker way to start, because the billing and automation already exist." },
    ],
    related: ["web-hosting", "custom-saas-development"],
  },
  {
    slug: "web-hosting",
    name: "Web Hosting & Support",
    metaTitle: "Web Hosting in Pakistan with Setup Help | Tousif Qasim",
    metaDescription:
      "Web hosting in Pakistan from the owner of DigiX and CloudX Host: shared, WordPress, Node.js, Python and VPS hosting, with help to choose and set up.",
    heading: "Web Hosting",
    highlighted: "in Pakistan",
    intro:
      "I own two web hosting companies, DigiX and CloudX Host. You can get your website and its hosting from the same person, or only the hosting.",
    includes: [
      { title: "Shared hosting", text: "For company websites and small stores, managed through cPanel." },
      { title: "WordPress hosting", text: "WordPress on LiteSpeed, with caching and a staging copy for testing changes." },
      { title: "Node.js and Python hosting", text: "For web apps built with tools such as Next.js, Express, Django or FastAPI." },
      { title: "Cloud VPS", text: "Your own virtual server with full root access, for apps that outgrow shared hosting." },
      { title: "Domains and SSL", text: "Domain registration, including .com and .pk, and SSL certificates." },
      { title: "Setup and server management", text: "Hosting setup, server management, and technical support after your site is live." },
    ],
    detail: {
      title: "Which hosting do you need?",
      paragraphs: [
        "Start with shared or WordPress hosting for a company site, a portfolio or a new store. It costs the least and there is no server for you to look after.",
        "Choose Node.js or Python hosting when your developer has built an app, not a WordPress site. Choose a VPS when you need your own software on the server or fixed resources, and you have someone to manage it.",
        "If you are unsure, tell me what the site is built with and roughly how many people visit it. You can start small and move to a bigger plan when you need one.",
      ],
    },
    proof: {
      title: "My hosting companies",
      items: [
        { name: "DigiX", url: "https://digix.com.pk", image: "/digix-home.webp", text: "Shared, WordPress, Python and Node.js hosting, cloud VPS, domains and SSL. Built on NVMe storage, LiteSpeed and cPanel." },
        { name: "CloudX Host", url: "https://cloudxhost.org", text: "My second hosting company, started in September 2026. Fully custom coded and running on my own custom-built solution." },
      ],
    },
    prepare: ["Your domain name, or the one you want", "What your website is built with", "Access to your current hosting, if you are moving", "How many email addresses you need"],
    price: "Current plans and prices are on digix.com.pk. If you want me to choose or set up the hosting for you, message me and we will agree on the cost first.",
    faqs: [
      { question: "Can my WordPress site be moved from another host?", answer: "Yes. DigiX offers free migration for WordPress sites. For other websites, message me with what the site is built with." },
      { question: "Can I buy hosting without a website?", answer: "Yes. You can order a hosting plan or a domain directly on digix.com.pk." },
      { question: "Is shared hosting enough for WooCommerce?", answer: "Usually, for a new or small store. A busy store may need a larger plan or a VPS." },
    ],
    related: ["whmcs-developer", "wordpress-developer"],
  },
  {
    slug: "custom-saas-development",
    name: "Custom SaaS Development",
    metaTitle: "Custom SaaS Developer in Lahore, Pakistan | Tousif Qasim",
    metaDescription:
      "Custom SaaS development in Lahore, Pakistan: user accounts, plans, billing, dashboards and API integrations. Learn how to plan a first version.",
    heading: "Custom SaaS Developer",
    highlighted: "in Lahore, Pakistan",
    intro:
      "I build custom web software that your customers log in to and pay for. One example is my own: CloudX Host is fully custom coded and runs on my own custom-built solution.",
    includes: [
      { title: "Accounts and roles", text: "Sign-up, login, password reset, and different access for owners, staff and customers." },
      { title: "Plans and billing", text: "Subscription plans, invoices and renewals, with a payment method that works in your market." },
      { title: "Customer dashboard", text: "The screens your customers use every day, on phone and desktop." },
      { title: "Admin panel", text: "Manage users, plans and payments without touching the database." },
      { title: "API integrations", text: "Connections to the other services your product depends on." },
      { title: "Hosting and launch", text: "Deployment, domain, SSL and support from someone who runs hosting companies." },
    ],
    detail: {
      title: "Start with a small first version",
      paragraphs: [
        "A SaaS idea often arrives as a long list of features. The first version should do one job well enough that somebody pays for it. That usually means accounts, the one main feature, a way to pay, and an admin panel.",
        "Before any code, write down who uses the product, what they do in it step by step, and what is left for later. The price and timeline are based on that list, so there are fewer surprises for both of us.",
        "Not every idea needs custom software. If WordPress, Shopify or WHMCS already does the job, using it will be cheaper and ready sooner.",
      ],
    },
    proof: {
      title: "Custom and API work",
      items: [
        { name: "CloudX Host", url: "https://cloudxhost.org", text: "My own web hosting company. The whole project is custom coded and runs on my own custom-built solution." },
        { name: "Elite Host Rentals", url: "https://elitehostrentals.com", image: "https://res.cloudinary.com/dy3l9ls1n/image/upload/q_auto/f_auto/v1781940603/Elite_Host_Rentals_w17xad.png", text: "API integration work for a rental management company, connecting Airbnb, VRBO, Booking.com and Google listing feeds." },
      ],
    },
    prepare: ["The problem your product solves, in two or three sentences", "Who will use it and who will pay", "The one feature the first version cannot do without", "Products that already do something similar", "Your budget range and launch date"],
    price: "Custom software is quoted per project, after we agree on what the first version includes. The first consultation is free.",
    faqs: [
      { question: "What is a SaaS product?", answer: "Software that people use in the browser and usually pay for monthly or yearly, instead of installing it. Online billing, booking and school management systems are common examples." },
      { question: "Will I own the code?", answer: "Agree on this in writing before work starts, along with who holds the source code and the hosting account. Tell me what you need and it goes into the quote." },
      { question: "How long does a first version take?", answer: "It depends on the features. You get a timeline together with the price, once we agree on what the first version includes." },
    ],
    related: ["portal-development", "whmcs-developer"],
  },
  {
    slug: "portal-development",
    name: "Custom Portal Development",
    metaTitle: "Custom Web Portal Developer in Lahore | Tousif Qasim",
    metaDescription:
      "Custom client portals, admin panels, staff and booking portals from a developer in Lahore, Pakistan. See what a portal can include and how to plan yours.",
    heading: "Custom Portal Developer",
    highlighted: "in Lahore, Pakistan",
    intro:
      "I build web portals where your clients, staff or partners log in and get things done, instead of asking you on WhatsApp or waiting for an email.",
    includes: [
      { title: "Client portals", text: "Customers see their orders, invoices, files and support requests in one place." },
      { title: "Admin panels", text: "Your team manages records, users and content from one screen." },
      { title: "Staff portals", text: "Tasks, forms, approvals and documents, with access based on each person's role." },
      { title: "Booking and listing portals", text: "Properties, rooms or services with search, availability and inquiries." },
      { title: "Reports and exports", text: "The numbers you check often, with files you can download." },
      { title: "Connections to your tools", text: "Data shared with your website, WHMCS or other systems through an API." },
    ],
    detail: {
      title: "How to know you need a portal",
      paragraphs: [
        "Look for work your team repeats by hand: sending the same invoice again, answering \"what is the status?\", or copying form entries into a spreadsheet. Each of those can become a screen where people help themselves.",
        "Permissions are the part to plan first. List every type of user and write what each one can see, add, change and delete. It is quick to do on paper and expensive to change after the portal is built.",
        "A portal is for people you already work with. If you want to sell the same software to many businesses, you are looking at a SaaS product.",
      ],
    },
    proof: {
      title: "Related work of my own",
      items: [
        { name: "DigiX client area", url: "https://digix.com.pk", text: "Customers of my hosting company manage services, domains, invoices and support tickets online. Built on WHMCS." },
        { name: "CloudX Host", url: "https://cloudxhost.org", text: "My second hosting company, fully custom coded and running on my own custom-built solution." },
      ],
    },
    prepare: ["The types of users who will log in", "What each of them needs to do", "The spreadsheets or forms you use today", "Other systems the portal must connect to", "An idea of how many people will use it"],
    price: "Portals are quoted per project, based on the user types, screens and connections you need. The first consultation is free.",
    faqs: [
      { question: "Can a portal be added to my existing website?", answer: "Yes. It usually sits at its own address, such as portal.yourdomain.com, with a login link on your current website." },
      { question: "Can it work on mobile?", answer: "Yes. The portal opens in the phone's browser, so nobody has to install an app." },
      { question: "Can you move our data from Excel?", answer: "Usually, yes. Send a sample file with private details removed, and I will check how it fits before we agree on a price." },
    ],
    related: ["custom-saas-development", "wordpress-developer"],
  },
]

export const getServicePage = (slug: string) => servicePages.find((page) => page.slug === slug)
