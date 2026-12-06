
/* ---------- Content: edit or add items here; every page renders from this ---------- */
const DATA = {
  now: "Building backend-focused projects with Django and React, exploring open-source contributions, and improving problem-solving skills through DSA.",
  quickLinks: [
    {label: "Résumé", href: "https://drive.google.com/drive/folders/1lyIEV7AVXEarZz4Kg4yjfuOGYn9NArdp"}, {label: "GitHub", href: "https://github.com/afrinz1"},
    {label: "LinkedIn", href: "https://www.linkedin.com/in/afrinzero1/"}, {label: "Email", href: "mailto:afrinz2004@gmail.com"}
  ],
  intro: {
    lead: "I’m a full-stack developer who likes the unglamorous parts: schemas, auth, and APIs that stay readable.",
    body: "I focus on Python, Django, REST APIs and database-driven applications, with experience in authentication, relational databases, API integrations and responsive React interfaces. This site is part portfolio, part diary.",
    skills: {
      "Backend": ["Python","Django","DRF","JWT","REST APIs"],
      "Frontend": ["React","TypeScript","JavaScript","Tailwind CSS"],
      "Data": ["PostgreSQL","SQLite","Django ORM"],
      "Tools": ["Git","Postman","Vercel","Railway","Figma"]
    }
  },
  projects: [
    {slug: "hectic-lab", title: "Hectic Lab", date: "2026", kind: "Full-stack studio management portfolio",
     text: "A full-stack studio management portfolio with role-based editing, an AI chatbot that answers from the database, live analytics and a versioned API. Currently shows demo data.",
     stack: "React, TypeScript, Vite, Tailwind, Django, DRF, PostgreSQL, Gemini, Railway, Vercel",
     cover: {src: "assets/images/projects/hectic-lab/home.webp", caption: "Hectic Lab home page"},
     links: [{label: "Live site", href: "https://hectic-labs.vercel.app/"}, {label: "API", href: "https://hl-portfolio-production.up.railway.app/api/v1/"}, {label: "Source", href: "https://github.com/afrinz1/hl-portfolio"}],
     detail: {
      role: "Full-stack developer", timeline: "2026",
      overview: [
        "Hectic Lab is a full-stack studio management portfolio. Visitors browse the studio’s work, ask questions through an AI chatbot and send inquiries, while editors manage everything from a dashboard.",
        "The data currently on the site is demo data. Real projects and studio content are coming soon."],
      features: [
        "Portfolio and project management, with categories and media.",
        "Editor dashboard with role-based access control for admins and editors.",
        "AI chatbot that answers questions about the studio’s work straight from the database. It uses Gemini, with rate limiting and caching, and stores chats for later.",
        "Public analytics page built from live database data, with no fake numbers.",
        "Client inquiry flow with email notifications.",
        "JWT authentication with rotating refresh tokens, plus CSRF protection.",
        "Versioned API (v1), so a future v2 won’t break v1."],
      build: [
        "Front end: React, TypeScript, Vite and Tailwind, deployed on Vercel.",
        "Back end: Django and DRF with PostgreSQL, deployed on Railway.",
        "Six models cover projects, studio details, inquiries, the AI assistant, Instagram analytics and authentication."],
      decisions: "Things that broke along the way: I deleted the wrong migration and thought the database was gone. I forgot the Gemini API key in the deployed environment, and the AI simply stopped answering. I also hit a CSRF bug with editor authentication, which is now fixed. An Instagram analytics model is still unused, because Instagram’s API needs business verification. The biggest lesson: it’s not the models, it’s making them talk to each other. Next up: user dashboards, the Instagram integration, and the streaming chat I deleted.",
      shots: [
        {src: "assets/images/projects/hectic-lab/home.webp", caption: "Hectic Lab home page"},
        {src: "assets/images/projects/hectic-lab/backend.webp", caption: "Hectic Lab backend"},
        {src: "assets/images/projects/hectic-lab/editor.webp", caption: "Hectic Lab editor"}
      ]
     }},
    {slug: "amsham", title: "Amsham", date: "2026", kind: "Anonymous messaging app, a hobby project",
     text: "A standalone hobby project for sending anonymous messages. Designed in Figma, built from scratch, then deployed.",
     stack: "Figma, React, TypeScript, Django, PostgreSQL, Vercel, Railway",
     cover: {src: "assets/images/projects/amsham/home.webp", caption: "Amsham home page"},
     links: [{label: "Live site", href: "https://amsham-frontend-lyart.vercel.app/"}],
     detail: {
      role: "Designer and developer", timeline: "2026",
      overview: [
        "Amsham is an anonymous messaging app. It’s a small standalone hobby project, unrelated to Hectic Lab, that I designed, built and deployed myself.",
        "I named it Amsham for absolutely no reason."],
      features: [
        "Anonymous messages: anyone can send one.",
        "UI and UX designed in Figma before any code.",
        "A real backend with working API endpoints returning actual data."],
      build: [
        "Front end: React and TypeScript, deployed on Vercel.",
        "Back end: Django with PostgreSQL, deployed on Railway.",
        "Design: Figma."],
      decisions: "Getting it deployed took way too many failed attempts, but a proper backend with proper endpoints came out of it.",
      shots: [
        {src: "assets/images/projects/amsham/home.webp", caption: "Amsham home page"},
        {src: "assets/images/projects/amsham/backend.webp", caption: "Amsham backend"},
        {src: "assets/images/projects/amsham/Slice 1.webp", caption: "Amsham messaging interface"}
      ]
     }},
    {slug: "kudumbashri", title: "Kudumbashri", date: "2026", kind: "Real-time chat application",
     text: "A full-stack real-time chat app for connecting, messaging and sharing images instantly, with live online status and 30+ themes.",
     stack: "React, Vite, Tailwind CSS, DaisyUI, Zustand, Node.js, Express, MongoDB, Socket.io, Cloudinary",
     cover: {src: "assets/images/projects/kudumbashri/home.webp", caption: "Kudumbashri home page"},
     links: [{label: "Live demo", href: "https://mern-project-unzm.onrender.com/login"}, {label: "Source", href: "https://github.com/afrinz1/Mern---project"}],
     detail: {
      role: "Full-stack developer", timeline: "2026",
      overview: [
        "Kudumbashri is a full-stack real-time chat application that lets users connect, message and share images instantly.",
        "Because apparently, we needed another way to avoid phone calls."],
      features: [
        "Real-time messaging with Socket.io.",
        "JWT authentication, with the token kept in httpOnly cookies.",
        "Image sharing through Cloudinary.",
        "Live online and offline status for every user.",
        "30+ customizable themes, built with DaisyUI."],
      build: [
        "Front end: React, Vite, Tailwind CSS and DaisyUI, with Zustand for state.",
        "Back end: Node.js and Express, with MongoDB and Mongoose.",
        "Real time: Socket.io.",
        "Services: Cloudinary for images and MongoDB Atlas for the database.",
        "Deployment: Render’s free tier. To stop the free server from sleeping, UptimeRobot pings it every 15 minutes."],
      decisions: "[Add: the bugs you fixed along the way, and what each one taught you.]",
      shots: [
        {src: "assets/images/projects/kudumbashri/home.webp", caption: "Kudumbashri home page"}
      ]
     }},
    {slug: "camzon", title: "CAMZON", date: "2026, ongoing", kind: "Bathware brand site, in development",
     text: "A responsive React site for a premium bathware brand, with a filterable catalog of 331 products across 26 collections. Still in development: a backend API and an admin dashboard are being added.",
     stack: "React 19, TypeScript, Vite, Tailwind CSS v4, Framer Motion",
     cover: {src: "assets/images/projects/camzon/home.webp", caption: "CAMZON home page"},
     links: [{label: "Live site", href: "https://www.camzonlifestyle.com/"}],
     detail: {
      role: "Full-stack developer", timeline: "2026, ongoing",
      overview: [
        "A responsive React single-page site for CAMZON, a premium bathware brand. It presents the brand story and a filterable catalog of 331 products across 26 collections, covering faucets, shower systems, sanitaryware and accessories.",
        "Still under development: the front end is delivered, and I’m adding a backend API and an admin dashboard."],
      features: [
        "Home page with a full-bleed hero, a category ticker, a draggable featured-products carousel, testimonials, and a contact section with a showroom map.",
        "Catalog with a grouped sidebar (7 groups, 26 collections, live product counts), search, filters, sorting and breadcrumbs.",
        "Product pages with a swipeable gallery and lightbox, specs, colour options, reviews and related products.",
        "Enquiry and order form, with direct call and WhatsApp actions.",
        "Wishlist drawer, quick-view modal, autocomplete search and toast feedback.",
        "Fully responsive, with a dedicated mobile navigation drawer."],
      build: [
        "Front end: React 19 and TypeScript on Vite, styled with Tailwind CSS v4, with Framer Motion for animation.",
        "Data: collection JSON bundled at build time, then normalised and de-duplicated into one typed dataset. Category groups and counts are derived from it, so adding a product updates the whole interface.",
        "Navigation: a state-driven page system (home, catalog, product) with back navigation and scroll restoration, and no routing library.",
        "Interactions built from scratch: a drag-to-scroll carousel, touch-swipe galleries and animated expanding panels.",
        "SEO: meta and Open Graph tags, JSON-LD schema, robots.txt and a sitemap."],
      nextLabel: "What’s next",
      decisions: "The catalog is moving from static JSON to a database-backed REST API, with an admin dashboard to create, edit and remove products and collections without touching code. After that: a wishlist and enquiries that persist, and forms that submit for real. For now, product data is static, the wishlist resets on reload, and forms confirm on the page without sending anywhere.",
      shots: [
        {src: "assets/images/projects/camzon/home.webp", caption: "CAMZON home page"},
        {src: "assets/images/projects/camzon/Slice 2.webp", caption: "CAMZON product catalog"}
      ]
     }},
    {slug: "gait-cognitive-detection", title: "Gait-Based Cognitive Impairment Detection System", date: "2026", kind: "Final-year project",
     text: "Detects signs of cognitive impairment from walking patterns, using an LSTM model fed by Arduino sensor data and presented through a React interface. First Place, Department Project Evaluation.",
     stack: "Python, Flask, LSTM, React, Arduino",
     cover: {src: "assets/images/projects/gait-cognitive-detection/home.webp", caption: "Gait analysis home page", portrait: true},
     links: [{label: "Frontend", href: "https://github.com/afrinz1/main-project---frontend"}, {label: "Backend", href: "https://github.com/afrinz1/main-project---backend"}],
     detail: {
      role: "Developer", timeline: "2026",
      overview: [
        "This project looks at how a person walks to detect signs of cognitive impairment. Walking is a sequence over time, which is why an LSTM model suits it.",
        "It won First Place at the Department Project Evaluation."],
      features: [
        "Sensor data: an Arduino-based setup captures movement while a person walks.",
        "Model: a Python LSTM model learns patterns in that sequence of readings.",
        "Service: a Flask API passes data to the model and returns a result.",
        "Interface: a React app presents the result."],
      build: [
        "Hardware: Arduino and sensors for data capture.",
        "Machine learning: Python, with an LSTM network for sequence classification.",
        "Web: Flask on the server and React on the client."],
      decisions: "[Add: how you collected data, how you measured accuracy, and what limits the system has.]",
      shots: [
        {src: "assets/images/projects/gait-cognitive-detection/home.webp", caption: "Gait analysis home page"},
        {src: "assets/images/projects/gait-cognitive-detection/cognitive1.webp", caption: "Cognitive assessment result"}
      ]
     }}
  ],
  experience: [
    {slug: "luminar", title: "Full-Stack Development Intern", where: "Luminar", date: "2026", text: "",
     detail: {
      role: "Full-Stack Development Intern", company: "Luminar", timeline: "2026",
      overview: ["[Add: what Luminar is and what the internship covered.]"],
      work: ["[Add: the features or modules you built.]", "[Add: the technologies you used day to day.]"],
      tools: "[Add: the stack and tools you worked with.]",
      takeaways: "[Add: what you learned and what you are proud of.]"
     }},
    {slug: "lucana-camzon", title: "Web Developer", where: "Lucana & Camzon", date: "2026",
     text: "Independently developed two Django e-commerce websites with 500+ products combined.",
     detail: {
      role: "Web Developer", company: "Lucana & Camzon", timeline: "2026",
      overview: ["I independently developed two Django e-commerce websites, one for Lucana and one for Camzon, with 500+ products between them.",
                 "[Add: what each business sells and who the sites are for.]"],
      work: ["Built two e-commerce websites with Django.", "Managed a catalogue of 500+ products across both sites.", "Worked on both sites independently.",
             "[Add: payments, admin tools, deployment or anything else you handled.]"],
      tools: "[Add: the stack beyond Django, such as the database, front end and hosting.]",
      takeaways: "[Add: what you learned from running two shops on your own.]"
     }}
  ],
  education: [
    {title: "B.Tech, Computer Science & Engineering", where: "Marian Engineering College", date: "May 2026", text: "Graduated with a CGPA of 8.35/10."},
    {title: "Higher Secondary, Computer Science", where: "Christ Nagar Senior Secondary School", date: "", text: "Scored 90.4%."}
  ],
  achievements: [
    {title: "First Place, Department Project Evaluation", where: "Marian Engineering College", date: "2026", text: "", images: [
      {src: "assets/images/projects/gait-cognitive-detection/home.webp", caption: "Gait analysis home page"},
      {src: "assets/images/projects/gait-cognitive-detection/cognitive1.webp", caption: "Cognitive assessment result"}
    ]},
    {title: "Shortlisted, Smart India Hackathon", where: "", date: "", text: "", images: [
      {src: "assets/images/sih2.webp", caption: "Smart India Hackathon — photo 1"},
      {src: "assets/images/sih3.webp", caption: "Smart India Hackathon — photo 2"},
      {src: "assets/images/sih4.webp", caption: "Smart India Hackathon — photo 3"}
    ]}
  ],
  journal: [
    {slug: "migrations-headache", title: "Migrations are a headache", date: "Dec 2026",
     summary: "Starting over with a custom user model, and why the second attempt went smoothly.",
     body: ["Migrations are a headache.",
      "Recently, I tried building a backend from scratch, including JWT authentication, without referring to existing code. Everything was going smoothly until I got to authentication.",
      "I wanted to create a custom user model, but ran into a migration conflict because my initial migrations had already been created using Django’s default user model. So I had to start over and rebuild things with the custom user model in place from the beginning.",
      "Surprisingly, the second attempt went as smooth as butter. There were a few bugs along the way, but the difference was that I already understood what was going wrong and how to fix it.",
      "I still remember a few months ago when I didn’t even know what an API was. Now I’m building backends, debugging authentication flows, and slowly getting comfortable with things that once seemed intimidating.",
      "Next up, I’m planning to start contributing to open-source projects on GitHub. No idea where to begin, but hey, we all start somewhere, right?"]},
    {slug: "hectic-lab-is-live", title: "Hectic Lab is live", date: "Nov 2026",
     summary: "Two weeks became a bit more, and it shipped. What it does, what broke, and what I learned.",
     body: ["Two weeks ago I said if I don’t pull this off, this series would only be 2 weeks long. Well, it’s been more than 2 weeks. And it’s live.",
      "Live: https://lnkd.in/d7n4QUEp",
      "API: https://lnkd.in/dKY-mHQq",
      "Code: https://lnkd.in/dFAqf8Y5",
      "Hectic Lab is a full-stack studio management portfolio. What it actually does:",
      "• Portfolio and project management with categories and media",
      "• Editor dashboard with role-based access (admin / editor)",
      "• AI chatbot that answers questions about the studio’s work straight from the database (Gemini, with rate limiting and caching, chats stored for later)",
      "• Public analytics page built from live database data, with no fake numbers and no Instagram API (they wanted business verification documents)",
      "• Client inquiry flow with email notifications",
      "• JWT auth with rotating refresh tokens and CSRF protection",
      "• Versioned API (v1) so v2 doesn’t break v1",
      "Stack: Django, DRF and PostgreSQL on the backend; React, TypeScript, Vite and Tailwind on the frontend. Deployed on Railway and Vercel.",
      "Things that broke along the way:",
      "• I deleted the wrong migration and genuinely thought the database was gone",
      "• I forgot the Gemini API key in the deployed environment, and the AI just stopped talking",
      "• The CSRF bug from the last post is fixed",
      "• The Instagram analytics model is still sitting there, unloved",
      "Biggest lesson: it’s not the models, it’s making them talk to each other. And “v1 / v2 / v3” finally makes sense now.",
      "Next up: proper user dashboards, the Instagram integration (one day), and the streaming chat I rage-deleted.",
      "If you made it this far, thank you, genuinely. Go open it, break it, and tell me what’s broken. I’d take that over a like any day.",
      "PS: The data currently on the website is demo data. Real projects and studio content are coming soon."]},
    {slug: "broke-the-ai-chat", title: "I broke the AI chat", date: "Nov 2026",
     summary: "A streaming feature, a missing environment variable, and a rollback.",
     body: ["Deployed both the backend and frontend, and everything was going smoothly. Until I decided to add a new feature.",
      "It was a streaming option for the AI chat, and somehow I managed to break the entire AI functionality. The endpoint was there, the request was going through, and the message was getting stored in the database. The request was also being sent to Gemini, but for some reason I wasn’t getting a response back.",
      "Guess what? I forgot to add the Gemini API key as an environment variable in the deployed backend.",
      "By the time I figured it out, I had already removed the streaming feature and reverted to the previous version. I then configured the missing variable, and we’re back to a stable state.",
      "Currently debugging a CSRF issue with editor authentication."]},
    {slug: "deleted-a-migration", title: "Deleting a migration", date: "Nov 2026",
     summary: "One deleted migration, a tangled dependency chain, and a real lesson.",
     body: ["Accidentally deleted a migration, and for a moment I thought my entire database was going to break.",
      "While making a few changes to a model, I decided to delete its migrations and recreate them from scratch. Little did I know, one of those migrations was referenced by a migration from another app. Then came the fun part: debugging the issue, only to discover that my migration history was already messed up.",
      "I genuinely thought I was cooked. After a few iterations, debugging, and trying to understand the dependency chain, I recreated a similar migration that resolved the issue.",
      "Backend development is interesting because sometimes the bug isn’t even where you think it is. One small change can lead you down an entirely different rabbit hole. I learned a thing or two about Django migrations, dependencies, and why deleting migrations without understanding the consequences is a really bad idea."]},
    {slug: "catching-up", title: "Catching up", date: "Nov 2026",
     summary: "Versioning, JWT, CSRF, Gemini experiments and a run-in with Meta’s verification.",
     body: ["I went with the flow and forgot to post updates on the media management project, so here’s a catch-up. I’ve been working on both the frontend and backend, adding features and figuring things out.",
      "One thing I found particularly interesting was versioning. V1, V2, V3: I finally understood what those numbers mean and implemented a versioning approach, keeping future updates in mind.",
      "I’ve also built quite a few APIs. There was a point when I barely understood what an API was. Now, building and connecting them feels like one of the easier parts of development.",
      "On the security side, I implemented JWT authentication for editors, along with CSRF protection and CORS configuration for local development. Getting the authentication flow working across the frontend and backend was quite a learning experience.",
      "Another feature I really enjoyed building was the AI chatbot. I experimented with different Gemini models, tested response times, and measured how long data took to travel from our server to Gemini and back. After comparing the results, I settled on the model that worked best. Chat sessions are stored in the database for future use. Rate limiting is still on my to-do list.",
      "I also explored integrating Instagram Business Insights, but ran into Meta’s business verification requirements. Something I’ll revisit later.",
      "Right now I’m improving the frontend and the overall user experience. Next: an editor dashboard for managing the platform, and a public dashboard for visitors with portfolio and performance analytics."]},
    {slug: "amsham-is-live", title: "Go send some anonymous messages", date: "Nov 2026",
     summary: "Amsham is live: designed, developed and deployed.",
     body: ["Go send some anonymous messages already: https://lnkd.in/dWfDpXKw",
      "Amsham is a fun project I built from scratch. Tech stack:",
      "• Figma for UI and UX design",
      "• React and TypeScript for the frontend",
      "• Django for the backend",
      "• PostgreSQL for the database",
      "• Vercel (frontend) and Railway (backend and database) for deployment",
      "Designed, developed, and deployed. Here goes nothing."]},
    {slug: "amsham-deployed", title: "After way too many failed deployments", date: "Nov 2026",
     summary: "A proper backend, finally deployed, with endpoints returning real data.",
     body: ["After way too many failed deployments, I finally got a proper backend deployed, with proper API endpoints returning actual data. It took a while to get everything working, and I’m pretty happy that I managed to build the whole thing from scratch.",
      "I named it Amsham for absolutely no reason. It’s a little standalone hobby project, completely unrelated to my other project. I’ll be launching it in a day or two."]},
    {slug: "models-and-endpoints", title: "Models and endpoints", date: "Nov 2026",
     summary: "Models, serializers and URLs done, tested with Postman, plus a wall with Instagram’s API.",
     body: ["Completed the models, leaving only the AI analytics model, which we’ll do after frontend development. Created the serializers, models and proper URLs, and all the endpoints are working. I tested everything using Postman.",
      "One issue I faced was accessing the Instagram API. It requires business verification to access Instagram analytics, so I might need another way to implement that. If you know a workaround, do connect.",
      "The next step is authentication and permissions for admins, editors and users. Based on their roles, they’ll have different permissions to post, update or delete content."]},
    {slug: "six-models", title: "Six models", date: "Nov 2026",
     summary: "After some planning, six models should cover everything. Here is what each does.",
     body: ["After some planning, I’ve concluded that 6 models should cover all the necessary requirements for this project. Here’s what each one is responsible for:",
      "• Projects: manages creative projects, categories, details and associated media",
      "• Studio: handles studio information, services, branding and contact details",
      "• Inquiries: manages client inquiries, project requirements and inquiry statuses",
      "• AI Assistant: generates creative briefs through AI-powered conversations and assists with inquiry processing",
      "• Instagram Analytics: connects to the Instagram Business account to retrieve account, audience and content performance insights",
      "• Authentication: handles admin login, JWT authentication and access permissions",
      "Now comes the fun part: making sure all these models communicate with each other without breaking something along the way. Let’s just say I’m expecting a few more breakdowns."]},
    {slug: "what-to-build", title: "What am I building today?", date: "Nov 2026",
     summary: "Another portfolio, this time a full-stack studio management one, hopefully in 1 to 2 weeks.",
     body: ["Hmm, what am I going to build today? Guess. Yes, a portfolio. This time with a slight twist (there is no twist): an entire full-stack integrated studio management portfolio.",
      "I’m planning to build it with a proper backend structure and proper models, and hopefully finish it within 1 to 2 weeks. If I don’t pull this off, this post will only be 2 weeks long.",
      "PS: I wrote this myself."]}
  ]
};
const SECTIONS = [
  {id: "introduction", label: "Introduction"}, {id: "projects", label: "Selected projects"},
  {id: "experience", label: "Experience"}, {id: "education", label: "Education"},
  {id: "achievements", label: "Achievements"}, {id: "journal-latest", label: "Journal"}
];

/* ---------- Components ---------- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const num = i => String(i+1).padStart(2,"0");
const linkList = ls => ls && ls.length ? `<div class="links">${ls.map(l => `<a href="${esc(l.href)}" rel="noopener">${esc(l.label)}</a>`).join("")}</div>` : "";
const Section = (s, i, body) => `<section id="${s.id}"><h2>${esc(s.label)}</h2>${body}</section>`;
const Figure = (x, href) => {
  const o = typeof x === "string" ? {caption: x.replace(/ (screenshot|photo)$/i, "")} : x, c = o.caption || "";
  const image = o.src ? `<img src="${esc(o.src)}" alt="" loading="lazy">` : "<span>View</span>";
  const thumb = href
    ? `<a class="thumb${o.portrait ? " portrait" : ""}" href="${esc(href)}" aria-label="Open project details">${image}</a>`
    : `<button type="button" class="thumb${o.portrait ? " portrait" : ""}" data-src="${esc(o.src||"")}" data-cap="${esc(c)}" aria-label="View image${c ? ": "+esc(c) : ""}">${image}</button>`;
  return `<figure class="fig">${thumb}</figure>`;
};
const Entry = e => { const h = e.href || (e.slug ? "#project-"+e.slug : "");
  return `<article class="entry"><div class="when">${esc(e.date||"")}</div><div>
  <h3>${h?`<a href="${h}" style="text-decoration:none">${esc(e.title)}</a>`:esc(e.title)}</h3>
  ${e.where?`<div class="meta">${esc(e.where)}</div>`:""}${e.kind?`<div class="meta">${esc(e.kind)}</div>`:""}
  ${e.text?`<p>${e.stack && h?`<a class="entry-description" href="${esc(h)}">${esc(e.text)}</a>`:esc(e.text)}</p>`:""}${e.stack?`<p class="tags">${esc(e.stack)}</p>`:""}
  ${h?linkList([{label:e.cta||"Read the full story",href:h}].concat(e.links||[])):""}</div>
  ${e.stack ? Figure(e.cover || {caption:""}, h) : ""}
  ${e.images && e.images.length ? `<div class="entry-images">${e.images.map(image => Figure(image)).join("")}</div>` : ""}
  ${e.image ? Figure({src: e.image, caption: "Proof"}) : ""}</article>`; };
const PostItem = p => `<article class="post"><h3><a href="#post-${p.slug}" style="text-decoration:none">${esc(p.title)}</a></h3><span class="meta">${esc(p.date)}</span><p>${esc(p.summary)}</p></article>`;
const rich = t => esc(t).replace(/https:\/\/[^\s<]+/g, u => `<a href="${u}" rel="noopener">${u}</a>`);
const bracket = s => s.startsWith("[") ? `<p class="todo">${esc(s)}</p>` : `<p>${esc(s)}</p>`;

function homeView(){
  const b = {
    introduction: `<p class="lead">${esc(DATA.intro.lead)}</p><p>${esc(DATA.intro.body)}</p>
      <dl class="sk">${Object.entries(DATA.intro.skills).map(([g,l])=>`<dt>${esc(g)}</dt><dd>${l.map(esc).join(", ")}</dd>`).join("")}</dl>`,
    projects: DATA.projects.map(Entry).join(""),
    experience: DATA.experience.map(x => Entry({...x, href: "#experience-"+x.slug, cta: "Read more"})).join(""),
    education: DATA.education.map(Entry).join(""),
    achievements: DATA.achievements.map(Entry).join(""),
    "journal-latest": DATA.journal.slice(0,2).map(PostItem).join("") + `<p class="more"><a href="#journal">Read the whole journal</a></p>`
  };
  return {title: "Afrin S. — Full-Stack Developer", html: SECTIONS.map((s,i)=>Section(s,i,b[s.id])).join(""),
    nav: SECTIONS.map(s => s.id==="journal-latest" ? {label:"Journal", href:"#journal"} : {label:s.label, scroll:s.id})};
}
function projectView(p){
  const d = p.detail;
  const secs = [
    {id:"overview",label:"Overview",b:d.overview.map(bracket).join("")},
    {id:"features",label:"What it does",b:`<ul class="flist">${d.features.map(f=>`<li>${esc(f)}</li>`).join("")}</ul>`},
    {id:"build",label:"How it’s built",b:d.build.map(bracket).join("")},
    {id:"decisions",label:d.nextLabel||"Decisions and lessons",b:bracket(d.decisions)},
    {id:"screens",label:"Screenshots",b:d.shots.map(image => Figure(image)).join("")}
  ];
  const head = `<a class="back" href="#projects">Back to projects</a><h1 class="ptitle">${esc(p.title)}</h1>${linkList(p.links)}
    <dl class="facts"><dt>Type</dt><dd>${esc(p.kind)}</dd><dt>Role</dt><dd>${esc(d.role)}</dd><dt>Timeline</dt><dd>${esc(p.date)}</dd><dt>Stack</dt><dd>${esc(p.stack)}</dd></dl>`;
  return {title: p.title+" — Afrin S.", html: head + secs.map((s,i)=>Section(s,i,`<div class="prose">${s.b}</div>`)).join(""),
    nav: [{label:"All projects", href:"#projects"}].concat(secs.map(s=>({label:s.label, scroll:s.id})))};
}
function journalView(){
  return {title: "Journal — Afrin S.", html: `<a class="back" href="#introduction">Back to home</a>` +
    Section({id:"entries",label:"Journal"},0,DATA.journal.map(PostItem).join("")),
    nav: [{label:"Home", href:"#introduction"}, {label:"All entries", href:"#journal"}].concat(DATA.journal.map(p=>({label:p.title, href:"#post-"+p.slug})))};
}
function postView(p){
  return {title: p.title+" — Afrin S.", html: `<a class="back" href="#journal">Back to journal</a><h1 class="ptitle">${esc(p.title)}</h1>
    <p class="meta" style="margin:8px 0 32px">${esc(p.date)}</p><div class="prose">${p.body.map(t=>t.startsWith("• ")?`<p class="bl">${rich(t.slice(2))}</p>`:`<p>${rich(t)}</p>`).join("")}</div>`,
    nav: [{label:"Home", href:"#introduction"}, {label:"All entries", href:"#journal"}].concat(DATA.journal.map(x=>({label:x.title, href:"#post-"+x.slug})))};
}

function experienceView(x){
  const d = x.detail, li = a => `<ul class="flist">${a.map(t=>`<li${t.startsWith("[")?' class="todo"':""}>${esc(t)}</li>`).join("")}</ul>`;
  const secs = [
    {id:"overview",label:"Overview",b:d.overview.map(bracket).join("")},
    {id:"work",label:"What I worked on",b:li(d.work)},
    {id:"tools",label:"Tools",b:bracket(d.tools)},
    {id:"takeaways",label:"Takeaways",b:bracket(d.takeaways)}
  ];
  const head = `<a class="back" href="#experience">Back to experience</a><h1 class="ptitle">${esc(x.title)}</h1>
    <dl class="facts"><dt>Company</dt><dd>${esc(d.company)}</dd><dt>Role</dt><dd>${esc(d.role)}</dd><dt>Timeline</dt><dd>${esc(d.timeline)}</dd></dl>`;
  return {title: x.title+" at "+d.company+" — Afrin S.", html: head + secs.map((s,i)=>Section(s,i,`<div class="prose">${s.b}</div>`)).join(""),
    nav: [{label:"All experience", href:"#experience"}].concat(secs.map(s=>({label:s.label, scroll:s.id})))};
}

/* ---------- Router and behaviour ---------- */
const scroller = document.getElementById("scroller"), content = document.getElementById("content"), navEl = document.getElementById("nav");
let current = "", io = null, rvIO = null;
const mobileMQ = matchMedia("(max-width:960px)");
const glideOK = () => matchMedia("(pointer:fine)").matches && !matchMedia("(prefers-reduced-motion:reduce)").matches && !mobileMQ.matches;
const ss = {y:0, t:0, on:false, last:0};
function tick(now){
  const dt = Math.min(now-ss.last, 64); ss.last = now;
  ss.y += (ss.t-ss.y) * (1-Math.exp(-dt/110));
  if(Math.abs(ss.t-ss.y) < .4){ ss.y = ss.t; ss.on = false; }
  scroller.scrollTop = ss.y;
  if(ss.on) requestAnimationFrame(tick);
}
function glide(t){
  ss.t = Math.max(0, Math.min(scroller.scrollHeight-scroller.clientHeight, t));
  if(!ss.on){ ss.y = scroller.scrollTop; ss.on = true; ss.last = performance.now(); requestAnimationFrame(tick); }
}
function goTo(el){
  if(glideOK()) glide(el.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop - 24);
  else el.scrollIntoView({block:"start"});
}
scroller.addEventListener("wheel", e => {
  if(e.ctrlKey || !glideOK()) return;
  e.preventDefault();
  glide((ss.on ? ss.t : scroller.scrollTop) + e.deltaY * (e.deltaMode===1 ? 32 : 1));
}, {passive:false});
scroller.addEventListener("scroll", () => { if(!ss.on) ss.y = scroller.scrollTop; });
function draw(v){
  content.innerHTML = v.html; document.title = v.title;
  navEl.innerHTML = v.nav.map((n,i)=>`<li><a href="${n.href||"#"}" ${n.scroll?`data-scroll="${n.scroll}"`:""}><b>${num(i)}</b>${esc(n.label)}</a></li>`).join("");
  if(io) io.disconnect();
  io = new IntersectionObserver(es => es.forEach(en => { if(en.isIntersecting){
    navEl.querySelectorAll("a[data-scroll]").forEach(a => a.setAttribute("aria-current", a.dataset.scroll===en.target.id ? "true":"false"));
    const cur = navEl.querySelector('a[aria-current="true"]'); if(cur && matchMedia("(max-width:960px)").matches) navEl.scrollTo({left: cur.offsetLeft-48, behavior: "smooth"});
  }}), {root: matchMedia("(max-width:960px)").matches ? null : scroller, rootMargin:"0px 0px -70% 0px"});
  content.querySelectorAll("section[id]").forEach(s => io.observe(s));
  if(rvIO) rvIO.disconnect();
  rvIO = new IntersectionObserver(es => es.forEach(en => { if(en.isIntersecting){
    rvIO.unobserve(en.target);
    setTimeout(() => en.target.classList.add("in"), Math.max(0, 1500 - performance.now()));
  }}), {root: mobileMQ.matches ? null : scroller, rootMargin:"0px 0px -6% 0px", threshold:.05});
  content.querySelectorAll("section>h2, .lead, .sk, .ptitle, .facts, .back, .entry, .post, .prose>*").forEach(el => { el.classList.add("rv"); rvIO.observe(el); });
}
function route(){
  const h = location.hash.slice(1);
  const p = DATA.projects.find(x => "project-"+x.slug===h), po = DATA.journal.find(x => "post-"+x.slug===h), ex = DATA.experience.find(x => "experience-"+x.slug===h);
  const key = p||po||ex ? h : h==="journal" ? "journal" : "home";
  if(key!==current){
    current = key;
    draw(p ? projectView(p) : po ? postView(po) : ex ? experienceView(ex) : key==="journal" ? journalView() : homeView());
    ss.on = false; ss.y = ss.t = 0; scroller.scrollTo({top:0,behavior:"instant"}); window.scrollTo(0,0);
    navEl.querySelectorAll("a:not([data-scroll])").forEach(a => a.setAttribute("aria-current", a.getAttribute("href")==="#"+h ? "true":"false"));
  }
  const t = key==="home" && h && document.getElementById(h);
  if(t) goTo(t);
}
navEl.addEventListener("click", e => {
  const a = e.target.closest("a[data-scroll]"); if(!a) return;
  e.preventDefault(); goTo(document.getElementById(a.dataset.scroll));
  if(current==="home"){ try{history.replaceState(null,"","#"+a.dataset.scroll)}catch(_){} }
});
addEventListener("hashchange", route);
document.getElementById("now").textContent = DATA.now;
document.getElementById("qlinks").innerHTML = DATA.quickLinks.map(l=>`<a href="${esc(l.href)}" rel="noopener">${esc(l.label)}</a>`).join("");
document.getElementById("theme").addEventListener("click", () => {
  const r = document.documentElement, dark = getComputedStyle(r).getPropertyValue("--bg").trim().toLowerCase()==="#1d1d1b";
  r.dataset.theme = dark ? "light" : "dark";
});
if(matchMedia("(pointer:fine)").matches){
  const c = document.querySelector(".cur"); let x=0, y=0, cx=0, cy=0, run=false;
  const loop = () => { cx = x; cy = y; c.style.transform = `translate3d(${cx}px,${cy}px,0)`;
    if(Math.abs(x-cx)+Math.abs(y-cy) > .1) requestAnimationFrame(loop); else run = false; };
  addEventListener("mousemove", e => {
    x = e.clientX; y = e.clientY;
    if(!c.classList.contains("on")){ cx = x; cy = y; c.classList.add("on"); document.documentElement.classList.add("cc"); }
    c.classList.toggle("hov", !!(e.target.closest && e.target.closest("a,button")));
    if(!run){ run = true; requestAnimationFrame(loop); }
  });
  document.addEventListener("mouseleave", () => c.classList.remove("on"));
  addEventListener("mousedown", () => c.classList.add("dn"));
  addEventListener("mouseup", () => c.classList.remove("dn"));
}
const lb = document.querySelector(".lb"), lbImg = lb.querySelector(".lb-img"), lbNav = lb.querySelector(".lb-nav");
let grp = [], gi = 0, opener = null;
function lbShow(i){
  gi = (i + grp.length) % grp.length;
  const t = grp[gi], src = t.dataset.src, cap = t.dataset.cap || "";
  lbImg.innerHTML = src ? `<img src="${esc(src)}" alt="${esc(cap)}">` : `<div class="ph">Image to come</div>`;
  lbNav.hidden = grp.length < 2;
}
function lbOpen(btn){
  opener = btn; grp = [...btn.closest(".prose, .entry").querySelectorAll("button.thumb")]; lbShow(grp.indexOf(btn));
  lb.hidden = false; requestAnimationFrame(() => lb.classList.add("open"));
  document.documentElement.classList.add("lbo"); lb.querySelector(".lb-x").focus();
}
function lbClose(){
  lb.classList.remove("open"); document.documentElement.classList.remove("lbo");
  setTimeout(() => { lb.hidden = true; }, 250); if(opener) opener.focus();
}
document.addEventListener("click", e => {
  const t = e.target.closest("button.thumb"); if(t){ lbOpen(t); return; }
  if(lb.hidden) return;
  if(e.target.closest(".lb-prev")) lbShow(gi-1);
  else if(e.target.closest(".lb-next")) lbShow(gi+1);
  else if(!e.target.closest("figure")) lbClose();
});
addEventListener("keydown", e => {
  if(lb.hidden) return;
  if(e.key==="Escape") lbClose();
  if(e.key==="ArrowRight") lbShow(gi+1);
  if(e.key==="ArrowLeft") lbShow(gi-1);
});
route();
