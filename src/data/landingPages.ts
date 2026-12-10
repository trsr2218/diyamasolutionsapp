import { sitePrices, systemPrices, servicePrices } from "@/data/pricing";

/* Search landing pages, 10 December 2026, on Ernest's order to rank for what Diyama does
 * in Zambia, Lusaka and Livingstone. The phrases come from
 * marketing/google/search-phrases-2026-12-10.md: Zambians search at country level
 * ("web design in zambia"), so the country pages come first.
 *
 * Each page must be useful on its own, not a doorway: its own angle, its own prices,
 * real work to look at and an honest answer to the questions people ask.
 * Every price comes from the generated price list, never typed here.
 * Rules for the copy: no em dash, no comma before "and", kwacha as K1,650,
 * samples labelled as samples, results only (no tools or methods named). */

const k = (n: number) => `K${n.toLocaleString("en-US")}`;

export interface LandingOffer {
  title: string;
  price?: string;
  unit?: string;
  text: string;
}

export interface LandingWork {
  name: string;
  text: string;
  href: string;
  /** True for Diyama's own sample pages, which are shown as samples, never as clients. */
  sample?: boolean;
}

export interface LandingPage {
  path: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  h1: string;
  intro: string[];
  offersHeading: string;
  offers: LandingOffer[];
  sections: { heading: string; body: string[]; bullets?: string[] }[];
  work: LandingWork[];
  faqs: { q: string; a: string }[];
  waText: string;
  related: string[];
  /** Service name for the page's Service JSON-LD. */
  serviceName: string;
  /** Places the service is offered, for the JSON-LD. */
  area: string[];
}

const FENALT: LandingWork = {
  name: "Fenalt Foods",
  text: "A full web app for an award winning Zambian food brand: menus, a gallery, a members club and a calendar customers use to ask for a date. Live, in daily use.",
  href: "https://fenaltfoods.online",
};
const FENALT_SOCIAL: LandingWork = {
  name: "Fenalt Foods on Facebook",
  text: "Run by Diyama since 2021. Posts every day on Facebook and Instagram, written and designed for them.",
  href: "https://www.facebook.com/feyscreations/",
};
const CLIENTS: LandingWork = {
  name: "Our clients",
  text: "Food brands, tourism and car hire, music, media, energy and NGOs across Zambia and beyond.",
  href: "/clients/",
};
const APPS: LandingWork = {
  name: "Free business apps",
  text: "Invoices, quotations, bookings, Zambian payslips, stock and more. Built by Diyama, free to try with no sign up.",
  href: "/apps/",
};
const DREADR: LandingWork = {
  name: "DREADR",
  text: "A document reader built by Diyama that opens PDF, Word, Excel and more on a phone and works offline.",
  href: "https://dreadr.diyama.online/",
};
const sample = (id: string, name: string, text: string): LandingWork => ({
  name: `Sample: ${name}`,
  text,
  href: `/samples/${id}/`,
  sample: true,
});

const ZM = ["Zambia", "Lusaka", "Livingstone"];

export const landingPages: LandingPage[] = [
  {
    path: "/website-design-zambia",
    seoTitle: `Website Design in Zambia, from ${k(sitePrices.landing)} | Diyama Solutions`,
    seoDescription: `Website developers in Zambia, based in Lusaka and Livingstone. Business websites from ${k(sitePrices.landing)}, built for phones, live in days, prices in the open. WhatsApp 096 613 8238.`,
    eyebrow: "Websites for Zambian businesses",
    h1: "Website design in Zambia",
    intro: [
      "Most people who look for your business in Zambia do it on a phone, often on mobile data. They want to know three things quickly: what you do, what it costs and how to reach you. A good website answers all three before they lose interest.",
      "Diyama Solutions is a web development company in Zambia with bases in Lusaka and Livingstone. We design and build websites that load fast on a phone, show your prices and put a WhatsApp button where people look for it.",
    ],
    offersHeading: "What a website costs with us",
    offers: [
      { title: "Landing page", price: k(sitePrices.landing), unit: "once", text: "One strong page: what you do, your prices, photos and a WhatsApp button. Right for a new business or a single offer." },
      { title: "Starter site", price: k(sitePrices.starter), unit: "once", text: "A full business site with a few pages: services, about, gallery and contact, on your own domain." },
      { title: "Business web app", price: k(sitePrices.businessApp), unit: "once", text: "A site that does work for you: forms that land with you, booking requests, menus or catalogues you can update." },
      { title: "Site Care", price: k(sitePrices.siteCareMonthly), unit: "a month", text: "Every site we build stays looked after: kept secure, backed up and fixed by someone local when something breaks." },
    ],
    sections: [
      {
        heading: "What every website we build includes",
        body: ["These are not extras. They are the reason a website brings in customers instead of just existing."],
        bullets: [
          "Designed for phones first, because that is where your customers are",
          "Your prices or starting prices shown clearly, so serious buyers stay",
          "A WhatsApp button on every page, the way Zambians prefer to make contact",
          "Set up to be found on Google, with a title and description for every page",
          "Hosting, domain and security certificate free for the first year",
          "Fast to load, even on a weak connection",
        ],
      },
      {
        heading: "How it works",
        body: [
          "You tell us about your business on WhatsApp or in a short call. We agree what the site needs and you get the price in writing before any work starts. We build it, you see it working and ask for changes, then it goes live on your own address.",
          "A landing page or starter site is usually live in days, not months.",
        ],
      },
    ],
    work: [FENALT, sample("restaurant", "Restaurant", "A sample restaurant site with menu, photos and booking by WhatsApp."), sample("salon", "Hair and beauty studio", "A sample studio site with services, prices and booking."), CLIENTS],
    faqs: [
      { q: "How much does a website cost in Zambia?", a: `With Diyama a landing page is ${k(sitePrices.landing)}, a starter site ${k(sitePrices.starter)} and a business web app ${k(sitePrices.businessApp)}. Every site then has Site Care at ${k(sitePrices.siteCareMonthly)} a month. You get the full price in writing before anything starts.` },
      { q: "How long does it take to build a website?", a: "A landing page or starter site is usually live within days once we have your photos and details. Larger web apps take longer and we agree the date with you first." },
      { q: "Do I need my own domain?", a: "It helps people trust you and we set it up for you. The domain and hosting are free for the first year with every build." },
      { q: "Can I update the website myself?", a: "Send changes to us on WhatsApp and we make them. Content updates are included on our higher care plan. If you want to edit things yourself, tell us at the start and we build it that way." },
    ],
    waText: "Hello Diyama, I would like a website for my business.",
    related: ["/how-much-is-a-website-in-zambia", "/web-app-development-zambia", "/web-design-lusaka"],
    serviceName: "Website design",
    area: ZM,
  },
  {
    path: "/web-app-development-zambia",
    seoTitle: "Web App Development and Online Booking Systems in Zambia | Diyama Solutions",
    seoDescription: `Web application development in Zambia: booking systems, order forms, stock and staff tools built around how your business runs. From ${k(sitePrices.businessApp)}. Lusaka and Livingstone.`,
    eyebrow: "Web apps and booking systems",
    h1: "Web application development in Zambia",
    intro: [
      "A web app is a website that does work. Customers book a slot, place an order or ask for a quote. It lands with you already organised. Your team checks stock or approvals from a phone. Nobody has to install anything.",
      "Diyama builds web apps and online booking systems for businesses in Zambia, from salons and clinics to lodges, car hire and schools. They are built around the way your business already runs, not the other way round.",
    ],
    offersHeading: "What it costs",
    offers: [
      { title: "Business web app", price: k(sitePrices.businessApp), unit: "once", text: "Booking requests, order forms, menus or a catalogue you can update, all sent straight to you." },
      { title: "Advanced web app", price: k(sitePrices.advancedApp), unit: "once", text: "Logins, staff and customer areas, records and reports for a business that has outgrown paper and WhatsApp groups." },
      { title: "Booking and payments site", price: k(sitePrices.bookingPayments), unit: "once", text: "Customers choose a date, see what is free and pay or leave a deposit online." },
      { title: "Direct Booking Sprint", price: systemPrices.lodgeSprint, unit: "once", text: "A booking site, your Google profile set up properly and a review engine, delivered together. For any business that takes bookings." },
    ],
    sections: [
      {
        heading: "What businesses use them for",
        body: ["The best web apps replace something that is already costing you time or customers."],
        bullets: [
          "Online booking for salons, clinics, lodges, tours, car hire and venues",
          "Orders and quotations that arrive complete, not in ten WhatsApp messages",
          "Stock, sales and expense records your staff update from their phones",
          "Members, loyalty and client records in one place",
          "Reports you can read at the end of the day",
        ],
      },
      {
        heading: "Bigger systems",
        body: [
          `When a business needs a system built entirely around its own way of working, we scope it with you first and quote it in writing. Custom systems start from ${systemPrices.customSystem}.`,
        ],
      },
    ],
    work: [FENALT, APPS, DREADR, sample("clinic", "Clinic", "A sample clinic site with appointment requests.")],
    faqs: [
      { q: "What is the difference between a website and a web app?", a: "A website shows people what you do. A web app also does something for them or for you: takes a booking, records an order, keeps stock or produces a report." },
      { q: "Do my customers need to download anything?", a: "No. It opens in the phone browser from a link, a QR code or Google. It can also be added to the home screen like an app." },
      { q: "How much does an online booking system cost in Zambia?", a: `A booking web app starts at ${k(sitePrices.businessApp)}. A booking site where customers also pay online is ${k(sitePrices.bookingPayments)}. The Direct Booking Sprint, with your Google profile and reviews included, is ${systemPrices.lodgeSprint}.` },
      { q: "Who looks after it once it is live?", a: `We do. Every build has Site Care from ${k(sitePrices.siteCareMonthly)} a month, so it stays secure, backed up and working.` },
    ],
    waText: "Hello Diyama, I would like a web app or booking system for my business.",
    related: ["/website-design-zambia", "/lodge-booking-website-livingstone", "/how-much-is-a-website-in-zambia"],
    serviceName: "Web application development and online booking systems",
    area: ZM,
  },
  {
    path: "/digital-marketing-zambia",
    seoTitle: "Digital Marketing Agency in Zambia | Social Media Management | Diyama Solutions",
    seoDescription: `Digital marketing services in Zambia: social media management for Facebook, Instagram and TikTok, from ${servicePrices.socialOne} a month. Posts, graphics and replies done for you.`,
    eyebrow: "Social media and digital marketing",
    h1: "Digital marketing agency in Zambia",
    intro: [
      "Your customers in Zambia are on Facebook, Instagram, WhatsApp and more and more on TikTok. Being there every week, with posts that look like your brand, is what keeps you in their mind when they are ready to buy.",
      "Diyama is a digital marketing company in Zambia that runs social media for businesses: we write the posts, design the graphics, publish them and keep an eye on the replies. You stop being the person who has to think of something to post.",
    ],
    offersHeading: "Social media management plans",
    offers: [
      { title: "One Platform", price: servicePrices.socialOne, unit: "a month", text: "Facebook or Instagram, 8 posts a month with custom graphics and a monthly summary." },
      { title: "Two Platform", price: servicePrices.socialTwo, unit: "a month", text: "Facebook and Instagram, 12 posts a month with graphics, captions and a monthly report." },
      { title: "Daily", price: servicePrices.socialDaily, unit: "a month", text: "Facebook and Instagram, 26 posts a month, Monday to Saturday, with reply monitoring." },
      { title: "Daily + TikTok", price: servicePrices.socialTikTok, unit: "a month", text: "The Daily plan plus TikTok, including 4 short videos a month." },
    ],
    sections: [
      {
        heading: "What you get every month",
        body: [],
        bullets: [
          "Posts planned around your products, prices and seasons",
          "Graphics designed for your brand, not stock images",
          "Captions written for Zambian customers",
          "A report you can actually read, showing what worked",
          `Replies and inbox handled for you, as an add-on at ${servicePrices.replyAddon} a month`,
        ],
      },
      {
        heading: "More than posting",
        body: [
          `Digital marketing also means being found. We set up Google Business Profiles (${servicePrices.googleProfile}), run review engines that ask happy customers to say so (${servicePrices.reviewEngine}) and run one month campaigns for launches, events and awards.`,
        ],
      },
    ],
    work: [FENALT_SOCIAL, CLIENTS, { name: "Learn: what digital marketing is", text: "Our plain guide for business owners, free to read.", href: "/learn/what-is-digital-marketing/" }],
    faqs: [
      { q: "How much does social media management cost in Zambia?", a: `With Diyama, from ${servicePrices.socialOne} a month for one platform. Facebook and Instagram together is ${servicePrices.socialTwo} a month for 12 posts or ${servicePrices.socialDaily} for daily posting.` },
      { q: "Do you design the graphics?", a: "Yes. Every post has its own graphic designed for your brand. We do not use stock posts." },
      { q: "Is advertising money included?", a: "No. If you run paid ads, the ad money stays on your own account so you always see exactly what was spent." },
      { q: "Is there a discount for paying ahead?", a: "Yes. Paying 3 months upfront gets 10% off and 12 months gets 15% off. That is the only discount we give." },
    ],
    waText: "Hello Diyama, I would like help with social media and digital marketing.",
    related: ["/graphic-design-zambia", "/web-design-lusaka", "/website-design-zambia"],
    serviceName: "Social media management and digital marketing",
    area: ZM,
  },
  {
    path: "/graphic-design-zambia",
    seoTitle: "Graphic Design and Logo Design in Zambia | Diyama Solutions",
    seoDescription: `Graphic designers in Lusaka and Livingstone: logos and brand kits from ${servicePrices.logoKit}, posters and social graphics from ${servicePrices.singleGraphic}, menus and company profiles. Print ready.`,
    eyebrow: "Design and brand",
    h1: "Graphic design and logo design in Zambia",
    intro: [
      "People judge a business by how it looks before they read a word. A clear logo, a consistent set of colours and posters that are easy to read make a small business look established.",
      "Diyama designs logos, brand kits, posters, flyers, menus, company profiles and social media graphics for businesses across Zambia. Everything is priced per piece, so a short job costs less than a long one.",
    ],
    offersHeading: "Design prices",
    offers: [
      { title: "Logo and basic brand kit", price: servicePrices.logoKit, unit: "once", text: "Your logo, colours and fonts, ready for signs, social media and print." },
      { title: "Full brand kit", price: servicePrices.fullBrandKit, unit: "once", text: "Logo, colours, fonts, three social media templates and a business card." },
      { title: "Poster, flyer or social graphic", price: servicePrices.singleGraphic, unit: "each", text: "One designed piece for an offer, an event or an announcement." },
      { title: "Graphics pack", price: servicePrices.graphicsPack4, unit: "for 4", text: "Four designed graphics in one style, for a campaign or a month of posts." },
    ],
    sections: [
      {
        heading: "What we design",
        body: [],
        bullets: [
          "Logos and brand kits",
          "Posters, flyers and roll up banners",
          "Menus for restaurants and takeaways",
          "Company profiles, priced per page",
          "Business cards, stickers, labels and packaging",
          "Social media graphics and templates",
        ],
      },
      {
        heading: "How it works",
        body: [
          "Send us what you need on WhatsApp, with any photos, colours or examples you like. You get the price in writing, then a first design. One round of changes is included and you receive print ready files.",
        ],
      },
    ],
    work: [FENALT_SOCIAL, CLIENTS, sample("boutique", "Boutique", "A sample shop site showing a full brand in use.")],
    faqs: [
      { q: "How much does a logo cost in Zambia?", a: `A logo with a basic brand kit (colours and fonts) is ${servicePrices.logoKit} with Diyama. A full brand kit with templates and a business card is ${servicePrices.fullBrandKit}.` },
      { q: "Are you graphic designers in Lusaka?", a: "Yes. Diyama works from Lusaka and Livingstone and designs for businesses anywhere in Zambia. Everything can be done on WhatsApp." },
      { q: "Do I get files I can print?", a: "Yes. Print ready files are included with every design." },
      { q: "Can you design every post for my social media?", a: "Yes. Our social media plans include custom graphics for every post." },
    ],
    waText: "Hello Diyama, I would like a design (logo, poster or brand).",
    related: ["/digital-marketing-zambia", "/website-design-zambia", "/web-design-lusaka"],
    serviceName: "Graphic design and logo design",
    area: ZM,
  },
  {
    path: "/web-design-lusaka",
    seoTitle: "Web Design in Lusaka | Websites and Marketing | Diyama Solutions",
    seoDescription: `Web design in Lusaka for restaurants, salons, clinics, schools and shops. Websites from ${k(sitePrices.landing)}, Google Maps set up, social media from ${servicePrices.socialOne} a month.`,
    eyebrow: "Diyama in Lusaka",
    h1: "Web design in Lusaka",
    intro: [
      "Lusaka is crowded. When someone searches for a salon in Kabulonga, a clinic near Rhodes Park or lunch in Cairo Road, they choose from what shows up on their phone in the first minute. If your business is not there with prices and a way to reach you, the customer goes next door.",
      "Diyama Solutions is based in Lusaka. We build websites, get businesses onto Google Maps and run their social media, so Lusaka customers can find you, trust you and message you.",
    ],
    offersHeading: "Popular with Lusaka businesses",
    offers: [
      { title: "Starter site", price: k(sitePrices.starter), unit: "once", text: "A full business website on your own domain, built for phones." },
      { title: "Google Business Profile", price: servicePrices.googleProfile, unit: "once", text: "Set up properly so you appear on Google Maps when people nearby search." },
      { title: "Two Platform social media", price: servicePrices.socialTwo, unit: "a month", text: "Facebook and Instagram run for you, 12 posts a month." },
      { title: "Direct Booking Sprint", price: systemPrices.lodgeSprint, unit: "once", text: "Booking site, Google profile and reviews together, for any business that takes appointments." },
    ],
    sections: [
      {
        heading: "Who we build for in Lusaka",
        body: ["Businesses where customers compare options on their phone before they visit or call:"],
        bullets: [
          "Restaurants, cafes and takeaways",
          "Salons, barbers and beauty studios",
          "Clinics, pharmacies and dentists",
          "Schools, colleges and training centres",
          "Shops, boutiques and suppliers",
          "Car hire, transport and logistics",
        ],
      },
      {
        heading: "Website, map and social media working together",
        body: [
          "A website on its own is not enough in Lusaka. People find you on Google Maps, check your Facebook or Instagram and then message you on WhatsApp. We make sure all of those agree with each other and point the customer to you.",
          "Most of the work happens on WhatsApp, so it fits around your business hours. When a project needs a meeting in Lusaka, we arrange one.",
        ],
      },
    ],
    work: [FENALT, sample("restaurant", "Restaurant", "A sample restaurant site with menu and WhatsApp ordering."), sample("training", "Training centre", "A sample site for a college or training centre."), CLIENTS],
    faqs: [
      { q: "Where in Lusaka are you?", a: "Diyama Solutions Ltd is registered in Zambia and based in Lusaka and Livingstone. Message 096 613 8238 on WhatsApp to arrange a call or a meeting." },
      { q: "How much is web design in Lusaka?", a: `With Diyama a landing page is ${k(sitePrices.landing)} and a starter site ${k(sitePrices.starter)}. The full price list is on our prices page.` },
      { q: "Are you also a marketing agency in Lusaka?", a: `Yes. We run social media from ${servicePrices.socialOne} a month and set up Google Business Profiles so Lusaka customers find you on the map.` },
      { q: "Do you only work in Lusaka?", a: "No. We work with businesses across Zambia, including Livingstone. Some of our clients are abroad." },
    ],
    waText: "Hello Diyama, I am in Lusaka and would like a website.",
    related: ["/website-design-zambia", "/digital-marketing-zambia", "/graphic-design-zambia"],
    serviceName: "Web design in Lusaka",
    area: ["Lusaka", "Zambia"],
  },
  {
    path: "/lodge-booking-website-livingstone",
    seoTitle: "Lodge Booking Websites in Livingstone | Direct Bookings | Diyama Solutions",
    seoDescription: `Website design in Livingstone for lodges, guest houses, tours and car hire. Take bookings direct, without commission. Direct Booking Sprint ${systemPrices.lodgeSprint}.`,
    eyebrow: "Diyama in Livingstone",
    h1: "Lodge booking websites in Livingstone",
    intro: [
      "Most lodges and guest houses in Livingstone give away a share of every booking to the big booking platforms. The guest found you there, so the platform takes its cut, even when that guest would happily have booked with you directly.",
      "Diyama has a base in Livingstone and builds booking websites for lodges, guest houses, tour operators and car hire, so guests can see your rooms, check dates and book with you directly. Every direct booking is one you keep in full.",
    ],
    offersHeading: "Built for Livingstone tourism",
    offers: [
      { title: "Direct Booking Sprint", price: systemPrices.lodgeSprint, unit: "once", text: "A booking site, your Google profile set up properly and a review engine, delivered together." },
      { title: "Booking and payments site", price: k(sitePrices.bookingPayments), unit: "once", text: "Guests see what is free, choose dates and pay or leave a deposit online." },
      { title: "Google Business Profile", price: servicePrices.googleProfile, unit: "once", text: "Show up on Google Maps when visitors near the Falls search for somewhere to stay." },
      { title: "Review engine", price: servicePrices.reviewEngine, unit: "once", text: "A simple system that asks happy guests for a Google review before they leave." },
    ],
    sections: [
      {
        heading: "What a lodge booking website needs",
        body: [],
        bullets: [
          "Rooms with real photos, what is included and the price",
          "Dates a guest can check and request without waiting for an email",
          "A WhatsApp button for the questions guests always ask",
          "Directions, airport and border transfer information",
          "Reviews that show up on Google, not only on the booking platforms",
          "Fast on a phone, for guests already travelling",
        ],
      },
      {
        heading: "Keep the platforms, add your own front door",
        body: [
          "You do not have to leave the booking platforms. They bring first time guests. Your own site and Google profile catch the guests who search for you by name, come back a second time or hear about you from a friend. Those bookings carry no commission.",
        ],
      },
    ],
    work: [sample("lodge", "Safari lodge", "A sample lodge site with rooms, dates and booking."), sample("carhire", "Car hire", "A sample car hire site with vehicles and booking requests."), { name: "Learn: tourism marketing in Zambia", text: "What actually brings guests to Zambian lodges and tour operators.", href: "/learn/tourism-marketing-zambia/" }, CLIENTS],
    faqs: [
      { q: "Do you design websites in Livingstone?", a: "Yes. Diyama has a base in Livingstone and builds websites for lodges, guest houses, tour operators, car hire and other local businesses." },
      { q: "How much is a lodge booking website?", a: `The Direct Booking Sprint, with booking site, Google profile and review engine, is ${systemPrices.lodgeSprint}. A site where guests also pay online is ${k(sitePrices.bookingPayments)}.` },
      { q: "Can guests pay a deposit online?", a: "Yes, that is what the booking and payments site is for. The Direct Booking Sprint gets guests booking with you directly and can be upgraded to online payment later." },
      { q: "Will this replace the booking platforms?", a: "It does not have to. Most lodges keep them for new guests and use their own site so returning and referred guests book direct." },
    ],
    waText: "Hello Diyama, I would like a booking website for my lodge or tour business.",
    related: ["/web-app-development-zambia", "/website-design-zambia", "/how-much-is-a-website-in-zambia"],
    serviceName: "Lodge and tourism booking websites",
    area: ["Livingstone", "Zambia"],
  },
  {
    path: "/how-much-is-a-website-in-zambia",
    seoTitle: "How Much Is a Website in Zambia? Real 2026 Prices | Diyama Solutions",
    seoDescription: `How much a website costs in Zambia in 2026: a landing page ${k(sitePrices.landing)}, a business site ${k(sitePrices.starter)}, web apps from ${k(sitePrices.businessApp)}, plus the monthly costs people forget.`,
    eyebrow: "An honest answer",
    h1: "How much is a website in Zambia?",
    intro: [
      `It depends on what the website has to do. With Diyama a one page website is ${k(sitePrices.landing)}, a full business site is ${k(sitePrices.starter)} and a website that takes bookings or orders starts at ${k(sitePrices.businessApp)}. These are our published list prices, not teasers.`,
      "Below is every build we sell with its price, what makes a website cost more and the running costs to plan for, so you can compare any quote you get, including ours.",
    ],
    offersHeading: "Website prices in Zambia, Diyama list prices",
    offers: [
      { title: "Landing page", price: k(sitePrices.landing), unit: "once", text: "One page: what you do, prices, photos, WhatsApp button." },
      { title: "Starter site", price: k(sitePrices.starter), unit: "once", text: "A few pages: services, about, gallery and contact." },
      { title: "Business web app", price: k(sitePrices.businessApp), unit: "once", text: "Bookings, orders, menus or a catalogue you can update." },
      { title: "Advanced web app", price: k(sitePrices.advancedApp), unit: "once", text: "Logins, staff and customer areas, records and reports." },
      { title: "Booking and payments site", price: k(sitePrices.bookingPayments), unit: "once", text: "Dates, availability and online payment or deposits." },
      { title: "Online shop, added to a site", price: k(sitePrices.shopExtra), unit: "extra", text: "Up to 30 products with checkout." },
    ],
    sections: [
      {
        heading: "What makes a website cost more",
        body: ["Two websites can look alike and cost very different amounts. The price follows what the site has to do, not how many colours it has."],
        bullets: [
          "Taking bookings or payments instead of only showing information",
          "Customer or staff logins and private areas",
          "A shop with products, stock and checkout",
          `A second language version (${k(sitePrices.secondLanguage)} extra)`,
          "Writing all the words and taking the photos for you",
          "A short deadline: rush delivery adds 30% to the build price",
        ],
      },
      {
        heading: "The running costs people forget",
        body: [
          "A website is not a one time cost. It needs a domain, hosting and a security certificate. Someone also has to keep it updated and fix it when it breaks. Ask every web designer what happens after launch.",
          `With Diyama the domain, hosting and security certificate are free for the first year. Every site then has Site Care at ${k(sitePrices.siteCareMonthly)} a month, which keeps it secure, backed up and working. A booking and payments site has Site Care at ${k(sitePrices.siteCarePaymentsMonthly)} a month.`,
        ],
      },
      {
        heading: "Cheaper options",
        body: [
          `If you are just starting, a page on a Diyama address costs ${k(sitePrices.diyamaAddressSetup)} to set up and ${k(sitePrices.diyamaAddressMonthly)} a month. A partner page on Diyama is ${k(sitePrices.partnerPageSetup)} to set up and ${k(sitePrices.partnerPageMonthly)} a month. You can also design your own site with our site builder and see a starting price before you talk to anyone.`,
        ],
      },
    ],
    work: [FENALT, sample("lodge", "Safari lodge", "A sample booking site, the kind priced as a booking and payments site."), { name: "Design your own website", text: "Pick the pages and sections you want and see a starting price straight away.", href: "/build/" }, { name: "Every Diyama price", text: "Social media, design, systems and more, all in the open.", href: "/pricing/" }],
    faqs: [
      { q: "What is the cheapest website I can get in Zambia?", a: `With Diyama, a one page landing page at ${k(sitePrices.landing)}, or a page on a Diyama address at ${k(sitePrices.diyamaAddressSetup)} to set up and ${k(sitePrices.diyamaAddressMonthly)} a month.` },
      { q: "Is the price fixed?", a: "These are starting prices. You get the exact price in writing before any work begins and nothing appears on the invoice that was not on the quote." },
      { q: "How do I pay?", a: "A build is paid half to start and half when it goes live." },
      { q: "Is there a monthly fee?", a: `Yes, every site has Site Care from ${k(sitePrices.siteCareMonthly)} a month after the free first year of hosting and domain. That is what keeps it secure and working.` },
      { q: "Can I get a discount?", a: "Only for a longer commitment on monthly plans: 3 months paid upfront gets 10% off and 12 months gets 15% off." },
    ],
    waText: "Hello Diyama, I would like a price for a website.",
    related: ["/website-design-zambia", "/web-app-development-zambia", "/web-design-lusaka"],
    serviceName: "Website design",
    area: ZM,
  },
];

export const landingByPath: Record<string, LandingPage> = Object.fromEntries(
  landingPages.map((p) => [p.path, p]),
);
