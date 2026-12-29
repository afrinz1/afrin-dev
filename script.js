
/* ---------- Content: edit or add items here; every page renders from this ---------- */
const DATA = {
  now: "Building backend systems, exploring system design, and sharpening full-stack development skills through hands-on projects.",
  quickLinks: [
    {label: "Résumé", href: "/assets/Afrin-Resume.pdf"}, {label: "GitHub", href: "https://github.com/afrinz1"},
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
     cover: {src: "/assets/images/projects/hectic-lab/home.webp", caption: "Hectic Lab home page"},
     links: [{label: "Live site", href: "https://hectic-labs.vercel.app/"}, {label: "API", href: "https://hl-portfolio-production.up.railway.app/api/v1/"}, {label: "Source", href: "https://github.com/afrinz1/hl-portfolio"}],
     detail: {
      role: "Full-stack developer", timeline: "2026",
      overview: [
        "Hectic Lab is a full-stack studio management portfolio. Visitors browse the studio’s work, ask questions through an AI chatbot and send inquiries, while editors manage everything from a dashboard.",
        "The data currently on the site is demo data. Real projects and studio content are coming soon."],
      features: [
        "Portfolio and project management, with categories and media.",
        "Editor dashboard for admins and editors, with role-based access.",
        "AI chatbot that answers questions about the studio’s work straight from the database.",
        "Public analytics page built from live database data, with no fake numbers.",
        "Client inquiry flow with email notifications."],
      build: [
        "Front end: React, TypeScript, Vite and Tailwind, deployed on Vercel.",
        "Back end: Django and DRF with PostgreSQL, deployed on Railway.",
        "Six models cover projects, studio details, inquiries, the AI assistant, Instagram analytics and authentication.",
        "Most of the work sits in the backend, so a few specifics are worth spelling out:"],
      backend: [
        "JWT authentication with short-lived access tokens.",
        "Refresh-token rotation and blacklisting, so a used token can’t be replayed.",
        "Refresh tokens are sent as HttpOnly cookies, out of reach of JavaScript.",
        "CSRF double-submit protection on state-changing requests.",
        "Role-based access control keeps admin and editor permissions separate.",
        "A versioned REST API (v1), so a future v2 won’t break v1.",
        "The Gemini chatbot reads its answers from the database, with rate limiting and caching.",
        "Chat sessions are stored, so conversations can be revisited."],
      architecture: {
        note: "The frontend calls the backend over a versioned REST API. The backend owns the database and reaches out to Gemini and Resend. Vercel serves the frontend; Railway runs the API and PostgreSQL.",
        layers: [
          {name: "React + TypeScript", role: "Public portfolio and editor dashboard"},
          {name: "Django REST Framework", role: "Business logic, authentication and API endpoints"},
          {name: "PostgreSQL", role: "Application data and relationships"},
          {name: "Gemini", role: "AI chatbot responses"},
          {name: "Resend", role: "Email notifications"},
          {name: "Railway", role: "Backend and database deployment"},
          {name: "Vercel", role: "Frontend deployment"}]},
      decisions: "Most of what broke was in the wiring, not the features themselves.",
      lessons: {
        resolved: [
          "I deleted the wrong migration and briefly thought the database was gone; rebuilding the schema taught me to treat migrations as the source of truth.",
          "Editor authentication failed over a CSRF mismatch. It’s fixed, and I finally understand why the token has to match on both ends.",
          "The AI stopped answering in production because the Gemini API key was missing from the deployed environment; adding it on Railway fixed it."],
        open: [
          "Instagram analytics is modelled but unused, because Instagram’s API needs business verification the studio doesn’t have yet.",
          "The editor dashboard is only partly built, so some management workflows still live outside it."]},
      shots: [
        {src: "/assets/images/projects/hectic-lab/home.webp", caption: "Hectic Lab home page"},
        {src: "/assets/images/projects/hectic-lab/backend.webp", caption: "Hectic Lab backend"},
        {src: "/assets/images/projects/hectic-lab/editor.webp", caption: "Hectic Lab editor"},
        {src: "/assets/images/projects/hectic-lab/model.png", caption: "Hectic Lab data model"}
      ],
      next: [
        "Finish the editor dashboard and the remaining management workflows.",
        "Add the Instagram API integration once business verification is sorted.",
        "Bring back streaming chat, which I removed along the way."]
     }},
    {slug: "amsham", title: "Amsham", date: "2026", kind: "Anonymous messaging app, a hobby project",
     text: "A standalone hobby project for sending anonymous messages. Designed in Figma, built from scratch, then deployed.",
     stack: "Figma, React, TypeScript, Django, PostgreSQL, Vercel, Railway",
     cover: {src: "/assets/images/projects/amsham/home.webp", caption: "Amsham home page"},
     links: [{label: "Live site", href: "https://amsham-frontend-lyart.vercel.app/"}],
     detail: {
      role: "Designer and developer", timeline: "2026",
      overview: [
        "Amsham is an anonymous messaging app: anyone can send a message, no name attached. It’s a small standalone hobby project, unrelated to Hectic Lab, that I designed, built and deployed on my own.",
        "I built it from scratch as an exercise: the backend and database first, then the front end and the design, then getting it deployed.",
        "I named it Amsham for absolutely no reason."],
      features: [
        "Anonymous messages: anyone can send one.",
        "A real backend, with API endpoints that return actual data.",
        "Messages are kept in the database, not just in the browser."],
      build: [
        "Back end first: the Django models and API endpoints that handle the messages.",
        "Database: PostgreSQL, where the messages are stored.",
        "Then the front end, with the UI and UX designed in Figma and built in React and TypeScript, calling the backend over its API.",
        "Deployment: the front end on Vercel, the backend and database on Railway.",
        "I built it back to front — the backend and database first, then the interface — so the API was already in place by the time I connected the two."],
      architecture: {
        note: "The React front end sends requests to Django’s API endpoints. Django reads and writes the messages in PostgreSQL. Vercel serves the front end; Railway runs the backend and the database.",
        layers: [
          {name: "React + TypeScript", role: "Message interface"},
          {name: "Django", role: "API endpoints and message handling"},
          {name: "PostgreSQL", role: "Message storage"},
          {name: "Vercel", role: "Frontend deployment"},
          {name: "Railway", role: "Backend and database deployment"},
          {name: "Figma", role: "UI and UX design"}]},
      decisions: "Getting it deployed took way too many failed attempts, but a proper backend with proper endpoints came out of it.",
      lessons: {
        resolved: [
          "Deploying was the hard part. The front end and the backend ship separately, and getting them to point at each other in production took more attempts than I’d like to admit.",
          "I learned to keep settings like the API base URL out of the code, because the values that work locally aren’t the ones that work once it’s deployed.",
          "It’s also where the full-stack picture clicked: the React app calls the API, the API talks to PostgreSQL, and each half has to be right for the whole thing to work."],
        open: [
          "The scope is deliberately small, and it isn’t built to scale.",
          "There’s no grand plan for it — it does its one job, and that’s fine by me."]},
      shots: [
        {src: "/assets/images/projects/amsham/home.webp", caption: "Amsham home page"},
        {src: "/assets/images/projects/amsham/backend.webp", caption: "Amsham backend"},
        {src: "/assets/images/projects/amsham/Slice 1.webp", caption: "Amsham messaging interface"}
      ]
     }},
    {slug: "kudumbashri", title: "Kudumbashri", date: "2026", kind: "Real-time chat application",
     text: "A full-stack real-time chat app for connecting, messaging and sharing images instantly, with live online status and 30+ themes.",
     stack: "React, Vite, Tailwind CSS, DaisyUI, Zustand, Node.js, Express, MongoDB, Socket.io, Cloudinary",
     cover: {src: "/assets/images/projects/kudumbashri/home.webp", caption: "Kudumbashri home page"},
     links: [{label: "Live demo", href: "https://mern-project-unzm.onrender.com/login"}, {label: "Source", href: "https://github.com/afrinz1/Mern---project"}],
     detail: {
      role: "Full-stack developer", timeline: "2026",
      overview: [
        "Kudumbashri is a full-stack real-time chat application. You sign in, pick someone from the contacts list and start talking; messages arrive instantly, images come along for the ride, and a green dot shows who’s around.",
        "Because apparently, we needed another way to avoid phone calls."],
      features: [
        "Real-time messaging with Socket.io.",
        "JWT authentication, with the token kept in an httpOnly cookie.",
        "Image sharing through Cloudinary.",
        "Live online and offline status for every user.",
        "30+ customizable themes, built with DaisyUI."],
      build: [
        "Front end: React with Vite, Tailwind CSS and DaisyUI, and Zustand for state.",
        "Back end: Node.js and Express, with MongoDB and Mongoose behind it.",
        "Real time: Socket.io, used for both messaging and presence.",
        "Services: Cloudinary for images and MongoDB Atlas for the database.",
        "Deployment: one Render web service. To stop the free tier from falling asleep, UptimeRobot pings it every 15 minutes.",
        "A few of the moving parts are worth spelling out:"],
      backend: [
        "Socket.io keeps a userId → socket id map on the server, so a new message is pushed straight to the receiver’s socket instead of being polled for.",
        "Presence rides on the same connection: when a socket connects or disconnects, the server re-broadcasts the list of online user ids.",
        "Auth is a JWT signed on login and stored in an httpOnly cookie, so the token never lives in JavaScript; a protect middleware checks it on every private route.",
        "Zustand splits client state into three small stores — auth, chat and theme — so the logged-in user, the socket and the open conversation are shared without prop drilling.",
        "Images go up to Cloudinary, and only the returned secure URL is saved on the message, which keeps the database small.",
        "Mongoose does the modelling: a User and a Message, with each message referencing its sender and receiver by id.",
        "Theming is a single data-theme value on the app, so switching between the 32 DaisyUI themes re-skins everything at once, and the choice is saved to localStorage."],
      architecture: {
        note: "The React app talks to the Express API over REST for auth, contacts and sending messages, and keeps one Socket.io connection open for anything real-time. Express reads and writes through Mongoose to MongoDB, and passes images to Cloudinary, storing only the URL it hands back. In development the two halves run on separate ports; in production the same Express server also serves the built front end, so it’s a single origin.",
        layers: [
          {name: "React + Vite", role: "Frontend application"},
          {name: "Tailwind CSS + DaisyUI", role: "Styling and component system"},
          {name: "Zustand", role: "Frontend state management"},
          {name: "Node.js + Express", role: "Backend and API endpoints"},
          {name: "MongoDB + Mongoose", role: "Database and data modelling"},
          {name: "Socket.io", role: "Real-time messaging and presence"},
          {name: "JWT + httpOnly cookie", role: "Authentication"},
          {name: "Cloudinary", role: "Image uploads and storage"},
          {name: "Render", role: "Application deployment"},
          {name: "UptimeRobot", role: "Periodic pings to keep the free tier awake"}]},
      decisions: "Most of the hard parts were in the wiring: getting the auth cookie to travel, keeping the message list in sync from two directions, and shipping images without tripping the request size limit.",
      lessons: {
        resolved: [
          "The contacts list came back empty because the controller was imported under the wrong name — getUsersidebar instead of getUsersForSidebar. The fix is a one-word rename, and the corrected line is still marked in the code; the lesson was to read the import before blaming the controller.",
          "Auth lives in an httpOnly cookie, and a cookie only travels when both ends agree to it: the axios client sets withCredentials and the server has to allow credentials in CORS. Get one wrong and login looks successful while everything after it is quietly unauthenticated.",
          "Images are read in the browser as a base64 string and posted through the JSON API, which is why the server’s request limit is raised to 10 MB. It works, but a large photo makes the upload slow — sending the file straight to Cloudinary would be kinder."],
        open: [
          "Online status is kept in an in-memory map, so it resets whenever the server restarts — and on Render’s free tier, it does sleep.",
          "The socket identifies a user with a plain userId query parameter rather than the auth token, which is simple but not something I’d leave as-is on a real app."]},
      shots: [
        {src: "/assets/images/projects/kudumbashri/home.webp", caption: "Kudumbashri home page"}
      ]
     }},
    {slug: "camzon", title: "CAMZON", date: "2026, ongoing", kind: "Bathware brand site, in development",
     text: "A responsive React site for a premium bathware brand, with a filterable catalog of 331 products across 26 collections. Still in development: a backend API and an admin dashboard are being added.",
     stack: "React 19, TypeScript, Vite, Tailwind CSS v4, Framer Motion",
     cover: {src: "/assets/images/projects/camzon/home.webp", caption: "CAMZON home page"},
     links: [{label: "Live site", href: "https://www.camzonlifestyle.com/"}],
     detail: {
      role: "Full-stack developer", timeline: "2026, ongoing",
      overview: [
        "CAMZON is a premium bathware brand, and this is its product site: a responsive React single-page app built around a catalog of 331 products across 26 collections, covering faucets, shower systems, sanitaryware and accessories. Past the catalog it carries the brand story, featured products, showroom details and an enquiry flow.",
        "It’s still in development. The front end is built and in use; a backend API and an admin dashboard are next. For now the product data is static, the wishlist resets on reload, and the forms confirm on the page without sending anywhere."],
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
      architecture: {
        note: "The front end is one React app. Collection JSON files are bundled at build time and normalised into a single typed dataset, which drives the catalog, the product pages and navigation. There is no backend yet.",
        layers: [
          {name: "React 19 + TypeScript", role: "Application and product views"},
          {name: "Vite", role: "Development server and build tooling"},
          {name: "Tailwind CSS v4", role: "Styling"},
          {name: "Framer Motion", role: "Animation and transitions"},
          {name: "Collection JSON", role: "Product data bundled at build time"},
          {name: "Typed dataset", role: "Normalised, de-duplicated product model"},
          {name: "State-driven navigation", role: "Home, catalog and product views"},
          {name: "Custom interactions", role: "Drag-to-scroll carousel, swipe galleries and expanding panels"}]},
      decisionsLabel: "Engineering decisions",
      decisions: [
        "331 products across 26 collections is far too much to hand-write, so every page is generated from the dataset instead of being hard-coded.",
        "The collection files overlap. Rather than quietly drop the repeats, the data is normalised into one typed model and duplicate ids are renamed on the way in, so nothing disappears from the catalog without warning.",
        "Category groups, collection counts and the sidebar are derived from that same dataset, so a new collection file updates the navigation and the counts on its own.",
        "Search, filters, sorting and breadcrumbs all read from the one in-memory dataset, which keeps a filtered view consistent with the counts showing beside it.",
        "The product galleries and the featured carousel are hand-built — drag-to-scroll, touch swipe, expanding panels — because the motions were specific enough that a ready-made carousel would have fought them.",
        "Navigation and scroll restoration are state-driven, so there’s no routing library to wire up or keep in sync.",
        "SEO is handled per product, with meta tags, Open Graph and JSON-LD backed by robots.txt and a sitemap — a catalog this size only pays off if search engines can actually read it."],
      next: {
        "Completed": [
          "The React front end.",
          "The product catalog and collection browsing.",
          "Product detail pages.",
          "Search, filters and sorting.",
          "Responsive navigation.",
          "SEO, through meta tags, Open Graph, JSON-LD, robots.txt and a sitemap."],
        "Planned / in development": [
          "A database-backed REST API, moving the catalog off static JSON.",
          "An admin dashboard for creating and editing products and collections without touching code.",
          "A wishlist that persists between visits.",
          "Enquiry and order forms that submit to the backend."]},
      shots: [
        {src: "/assets/images/projects/camzon/home.webp", caption: "CAMZON home page"},
        {src: "/assets/images/projects/camzon/Slice 2.webp", caption: "CAMZON product catalog"}
      ]
     }},
    {slug: "gait-cognitive-detection", title: "Gait-Based Cognitive Impairment Detection System", date: "2026", kind: "Final-year project",
     text: "An experimental system that explores whether walking patterns can indicate cognitive decline, using an LSTM model fed by Arduino sensor data and shown through a React dashboard. First Place, Department Project Evaluation.",
     stack: "Python, LSTM, React, Arduino",
     cover: {src: "/assets/images/projects/gait-cognitive-detection/home.webp", caption: "Gait analysis home page", portrait: true},
     links: [{label: "Frontend", href: "https://github.com/afrinz1/cognitive_impairment_identification"}, {label: "Backend", href: "https://github.com/afrinz1/main-project---backend"}, {label: "Conference paper", href: "https://drive.google.com/file/d/1BadyuQJxs-UFhWKdyPmMCEaXsFk3D8Se/view?usp=sharing"}],
     detail: {
      role: "Developer", timeline: "2026",
      overview: [
        "This project explores whether the way someone walks can hint at cognitive decline. Gait is a sequence over time — steps, swings and stance phases — so the readings are treated as time-series data, which is the kind of pattern an LSTM is built for.",
        "It’s an experimental system, not a clinical tool: it predicts an MMSE-style score from gait features and sorts it into a rough cognitive band. It took First Place at the Department Project Evaluation."],
      features: [
        "Hardware: an Arduino with sensors on each foot captures movement while a person walks.",
        "Data collection: a Python script logs the sensor stream over serial into a CSV.",
        "Model: a Keras LSTM reads a sequence of gait features and predicts an MMSE-style score.",
        "Pipeline: Python extracts the gait features and runs the model, writing the result out as CSV and a text report.",
        "Interface: a React dashboard reads those files and presents the score, a risk band and gait charts."],
      build: [
        "Hardware: an Arduino and foot-mounted sensors, sending a timestamp, left and right Y-axis angular velocity (deg/s) and a per-foot contact flag over serial.",
        "Machine learning: Python with Keras — an LSTM that takes a sequence of gait features and predicts a score between 0 and 30.",
        "Data handling: pandas and NumPy extract the features and run the prediction, as scripts rather than a running service.",
        "Web: a React 19 dashboard on Vite with Tailwind and Recharts, reading the result files and rendering the charts."],
      architecture: {
        note: "Sensor data leaves the Arduino over a serial connection and goes into Python, which turns it into gait features and runs the LSTM. The prediction is written out as CSV and a text report, and the React dashboard reads those files to show the result. There’s no live API in the current build — the two halves are connected by the files the pipeline produces.",
        layers: [
          {name: "Arduino + foot sensors", role: "Capture Y-axis angular velocity and a per-foot contact flag"},
          {name: "Python", role: "Reads the serial stream and extracts gait features"},
          {name: "LSTM (Keras)", role: "Predicts an MMSE-style score from the feature sequence"},
          {name: "Result files", role: "prediction and feature CSVs, plus a text report"},
          {name: "React (Vite) dashboard", role: "Reads the result files and presents the score and charts"}]},
      decisions: {
        "Data collection": [
          "The hardware is an Arduino with foot-mounted sensors reporting Y-axis angular velocity (degrees per second) for each foot, plus a timestamp. A threshold on that signal marks each foot as in contact or in swing, and that flag is what the rest of the pipeline works from.",
          "A Python script reads the Arduino over serial (115200 baud) and writes the raw readings straight to a CSV. Feature extraction then keys off the flag transitions — active to rest is a heel strike, rest to active is a toe off — and derives step, stride, stance, swing, single-limb support and the two double-support phases, averaging left and right and keeping the last ten intervals.",
          "The training data wasn’t recorded from people. It’s generated: 1000 samples built from reported gait-to-MMSE ranges, split evenly across Normal, MCI, Mild, Moderate and Severe."],
        "Model evaluation": [
          "The LSTM trains on 750 samples and is tested on a held-out 250, over 100 epochs.",
          "It predicts a number, not a class, so the documented metrics are regression metrics: about 2.25 MMSE points mean absolute error and 2.85 RMSE on the test split. Each run also plots training and validation loss and a predictions-versus-actual scatter.",
          "No classification accuracy, precision, recall or confusion matrix is reported, because the model isn’t a classifier. The only accuracy-style figure in the repo — an 85–95% range — is an expectation written into the synthetic data generator, not a measured result."],
        "System limitations": [
          "Because the training data is synthetic and built to match the literature’s correlations, a good test score mostly shows the model learned the generator, not that it would generalise to real people.",
          "The dataset is small and balanced by construction, and the signal is thin — two gyroscope channels and a threshold flag, without an accelerometer or any clinical context beyond the MMSE mapping.",
          "The prediction step doesn’t check its inputs. A saved run had every gait parameter come out as nan and still produced a score with a high confidence figure, because that confidence is a simple heuristic based on feature spread rather than a calibrated probability. Real-world validation — recording actual sessions and comparing against a clinician’s MMSE — is still to come."]},
      shots: [
        {src: "/assets/images/projects/gait-cognitive-detection/home.webp", caption: "Gait analysis home page"},
        {src: "/assets/images/projects/gait-cognitive-detection/cognitive1.webp", caption: "Cognitive assessment result"}
      ]
     }}
  ],
  experience: [
    {slug: "luminar", title: "Full-Stack Development Intern", where: "Luminar", date: "2026",
     text: "Built an end-to-end product management app with Django and React, with JWT-secured REST APIs and database-backed models.",
     detail: {
      role: "Full-Stack Development Intern", company: "Luminar", timeline: "2026",
      overview: [
        "During my 2026 internship at Luminar, I worked on a full-stack product management application, built with Django on the back end and React on the front.",
        "The work ran the whole stack — database models, REST API endpoints and a responsive interface on top."],
      work: [
        "Built an end-to-end product management application with Django and React, covering database models, REST API endpoints and responsive user interfaces.",
        "Secured the REST APIs, built with Django REST Framework, using JWT authentication, and restricted protected routes to authorised users.",
        "Modelled relational data with entity-relationship schemas and the Django ORM, and managed client-side state in React."],
      tools: "Django, Django REST Framework, JWT authentication, the Django ORM and React.",
      takeaways: "This is where the pieces fitted together for me: defining the models, serving them through an authenticated API, then shaping the interface on top — rather than treating each as a separate job."
     }},
    {slug: "lucana-camzon", title: "Web Developer", where: "Lucana & Camzon", date: "2026",
     text: "Independently developed two Django e-commerce websites with 500+ products combined.",
     detail: {
      role: "Web Developer", company: "Lucana & Camzon", timeline: "2026",
      links: [{label: "Camzon", href: "https://www.camzonlifestyle.com/"}, {label: "Lucana", href: "https://lucana-three.vercel.app/"}],
      overview: [
        "I independently developed two Django e-commerce websites, one for Lucana and one for Camzon, with 500+ products between them — 300+ on Camzon and 200+ on Lucana.",
        "Both are product catalogues, and the work covered more than the pages — structured data to help them show up in search, and image storage and delivery."],
      work: [
        "Developed two e-commerce websites with Django.",
        "Implemented product catalog functionality for 500+ products combined — 300+ on Camzon and 200+ on Lucana.",
        "Added JSON-LD structured data for SEO.",
        "Integrated Cloudinary for optimised product image storage and delivery."],
      tools: "Django, JSON-LD structured data and Cloudinary for image storage and delivery.",
      takeaways: "Building both sites on my own meant owning the catalogues and the details that keep them findable — structured data and images — not just the pages."
     }}
  ],
  education: [
    {title: "B.Tech, Computer Science & Engineering", where: "Marian Engineering College", date: "May 2026", text: "Graduated with a CGPA of 8.35/10."},
    {title: "Higher Secondary, Class 12th", where: "Christ Nagar Senior Secondary School", date: "2022", text: "Scored 90.4%."}
  ],
  achievements: [
    {title: "First Place, Department Project Evaluation", where: "Marian Engineering College", date: "2026", text: "", images: [
      {src: "/assets/images/projects/gait-cognitive-detection/home.webp", caption: "Gait analysis home page"},
      {src: "/assets/images/projects/gait-cognitive-detection/cognitive1.webp", caption: "Cognitive assessment result"}
    ]},
    {title: "Shortlisted, Smart India Hackathon", where: "", date: "2025", text: "", images: [
      {src: "/assets/images/sih2.webp", caption: "Smart India Hackathon — photo 1"},
      {src: "/assets/images/sih3.webp", caption: "Smart India Hackathon — photo 2"},
      {src: "/assets/images/sih4.webp", caption: "Smart India Hackathon — photo 3"}
    ]}
  ],
  blog: [
    {slug: "backend-cold-start-recovery", title: "Backend Cold-Start Recovery", date: "Dec 2026",
     summary: "Treating a sleeping Railway backend and its database as a temporary readiness issue, not a generic server error.",
     body: [
      {t: "p", v: "Railway's free tier can put a deployment to sleep after a period without activity. When it starts waking back up, requests that depend on PostgreSQL can fail because the database isn't ready yet."},
      {t: "p", v: "Instead of treating that as a generic server error, I built a readiness-based recovery mechanism across the backend and the frontend."},
      {t: "h", v: "1. Backend: liveness vs readiness"},
      {t: "p", v: "Previously, when PostgreSQL was unavailable, Django raised an `OperationalError`, and the client got a 500 Internal Server Error."},
      {t: "p", v: "I updated the custom DRF exception handler to catch database-related errors and return **503 Service Unavailable** instead, with a message saying the service is starting up."},
      {t: "p", v: "I also added two health-check endpoints:"},
      {t: "ul", v: ["`/health/` — checks whether Django is running. Returns 200 without querying the database.", "`/health/db/` — runs a lightweight `SELECT 1` to verify database connectivity. Returns 200 if it works, 503 otherwise."]},
      {t: "p", v: "The point is to separate application liveness from actual service readiness."},
      {t: "h", v: "2. Frontend: detecting an unavailable backend"},
      {t: "p", v: "When an API request gets a 502/503, or hits a real network failure or timeout, the frontend treats it as a possible startup issue."},
      {t: "p", v: "A global `BackendStatusOverlay` appears with a **“Waking up the server”** message, a loading indicator, retry attempts and a live countdown."},
      {t: "p", v: "Normal 4xx responses — 401, 403, 404 — don't trigger any of this."},
      {t: "h", v: "3. Automatic recovery"},
      {t: "p", v: "The frontend starts checking `/health/db/` at progressively increasing intervals:"},
      {t: "p", v: "`[0, 1.5s, 3s, 6s, 10s, 15s, 20s, 30s]`"},
      {t: "p", v: "Recovery is capped at 12 attempts, roughly 3.5 minutes in total. It can end two ways:"},
      {t: "ul", v: ["**Recovery works:** once PostgreSQL is available, the original failed GET request is replayed once. The data loads and the overlay disappears, with no page refresh.", "**Recovery fails:** after 12 attempts it stops probing and switches to an offline state. The user gets a manual **“Try again”** button to start another cycle, and a successful recovery reloads the page to fetch fresh data."]},
      {t: "h", v: "4. Edge cases"},
      {t: "p", v: "A few safeguards were what made this actually reliable:"},
      {t: "ul", v: ["**Single recovery loop** — several failed requests share one recovery process instead of each starting its own retry loop.", "**Bounded retries** — recovery stops after 12 attempts, so the probing can't run forever.", "**Safe replay** — only GET, HEAD, OPTIONS and TRACE are replayed automatically. POST, PATCH and DELETE are never retried, because the original operation might already have gone through.", "**Cancellations** — a request the user cancels isn't mistaken for a backend failure.", "**Timeouts** — the AI chatbot keeps its own 120-second timeout, so a slow Gemini response isn't read as a backend that's still starting up."]},
      {t: "h", v: "Outcome"},
      {t: "p", v: "A database outage or a cold start is now handled as a temporary readiness issue rather than a generic server error. The app can notice the backend is unavailable, wait for PostgreSQL to come back, and resume the requests it's allowed to resume — without the user ever touching the refresh button."},
      {t: "p", v: "The goal was never to stop the server from sleeping. It was to make the recovery from it seamless."}
     ]},
    {slug: "it-doesnt-have-to-be-perfect", title: "It doesn’t have to be perfect", date: "Dec 2026",
     summary: "Stopping the urge to perfect every little thing, and finally building a portfolio that feels like me.",
     body: ["WHAT IF I CHANGE THE COLORS? WHAT IF I REDO THE LAYOUT? WHAT IF I START OVER? So many of these goddamn questions. And I had a few personal portfolios just sitting in the dust.",
      "The funny thing about me? I always wanted to perfect everything. I’d spend ages tweaking, adjusting, and polishing things until I reached the final stage, looked at the result, and somehow thought, nah, this ain’t good enough.",
      "Recently, I stopped giving in to that urge to perfect every little thing. And to my surprise, I ended up building WAY MORE than I ever did before.",
      "This time, I decided to make something that genuinely felt like me. Something that gave more importance to my projects than just a colour palette or fancy animations.",
      "Yes, visually, your portfolio should look good. But shouldn’t it also be unique to you? Something that reflects how you think, what you build, and the kind of work you care about?",
      "For the first time, I feel like I’ve built a portfolio that genuinely represents me.",
      "Just tweaking a few final things, and the website goes live TOMORROW!!",
      "See y’all!!"]},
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
  ],
  /* System design studies. Each entry renders a list of sections; a section's blocks are either
     a plain string (paragraph) or an object {t:"h"|"ul"|"ol"|"arch"|"table"|"code"|"fig", ...}. */
  systemDesign: [
    {slug: "rate-limiter", title: "Designing a Distributed Rate Limiter", date: "December 2026",
     kind: "System design / Backend engineering",
     summary: "An API gateway that enforces per-client rate limits before a request reaches application code — atomic and shared via Redis Lua scripts.",
     links: [{label: "Source", href: "https://github.com/afrinz1/rate---limiter-"}],
     detail: {
      role: "Solo — design, backend, infrastructure",
      stack: "Django + DRF, PostgreSQL, Redis (atomic Lua scripts), SimpleJWT",
      sections: [
       {id: "overview", label: "Overview", blocks: [
         "Gatekeeper is an API gateway that enforces per-client rate limits before a request reaches application code. It stops a single misbehaving client — a runaway loop, a scraper, or abuse — from consuming capacity the other clients depend on.",
         "Clients authenticate with an API key and get their rate-limit status back in every response. The design goal was to make the limit decision **atomic and shared**: correct under concurrent traffic and consistent across workers."
       ]},
       {id: "requirements", label: "Requirements", blocks: [
         {t: "ul", v: [
           "API key authentication via `X-API-KEY`, with JWT login for the dashboard.",
           "A per-client rate-limit policy, choosing one of two algorithms.",
           "Rate-limit status returned as response headers; `429` when exceeded.",
           "Atomic, shared state (no race between read and write).",
           "Low latency — one Redis round-trip on the hot path.",
           "Idle state expires; a missing or inactive policy never breaks a request."
         ]}
       ]},
       {id: "architecture", label: "Architecture", blocks: [
         {t: "arch", layers: [
           {name: "`clients` app", role: "users, JWT login, API key issue / hashing / auth."},
           {name: "`policy` app", role: "rate-limit policy, limiter service, the two algorithms."},
           {name: "PostgreSQL", role: "durable data: users, API keys, policies."},
           {name: "Redis", role: "ephemeral limiter counters, updated by atomic Lua scripts."}
         ]},
         {t: "fig", src: "/assets/images/system-design/rate-limiter/gatekeeper-architecture.webp",
          caption: "Figure 1 — client → API key auth → policy service → Redis Lua → response."},
         {t: "h", v: "Request flow"},
         {t: "ol", v: [
           "Request arrives with an API key.",
           "Auth resolves the key to a user (invalid/missing → `401`).",
           "The policy for that user is loaded. Missing or inactive → allow, no headers.",
           "The limiter runs one atomic Lua script in Redis: read → refill → decide → write.",
           "The result becomes response headers and a `200` or `429`."
         ]}
       ]},
       {id: "data-model", label: "Data model", blocks: [
         {t: "h", v: "PostgreSQL (durable)"},
         {t: "ul", v: [
           "**User** — the account.",
           "**APIKey** — `key_hash` (SHA-256), `prefix`, `is_active`, `expires_at`. The raw key is never stored.",
           "**RateLimitPolicy** — algorithm, its parameters, `is_active`."
         ]},
         {t: "h", v: "Redis (ephemeral)"},
         {t: "ul", v: [
           "One key per client + policy, holding the limiter's small state. Every key carries a TTL, so idle clients leave nothing behind."
         ]},
         "Policy is read rarely and must be durable, so it lives in Postgres. Limiter state is written on every request, is worthless seconds later, and must be shared and atomic — which is what Redis is for."
       ]},
       {id: "algorithms", label: "Algorithms", blocks: [
         "**Token Bucket** — a bucket holds up to `capacity` tokens and refills at `refill_rate` per second. Each request takes a token; an empty bucket is rejected. Allows short bursts while enforcing a steady average rate.",
         "**Sliding Window Counter** — tracks the count in the current and previous windows and weights the previous one by how far the current window has advanced. Smooths the boundary spike a plain fixed window allows, using constant memory (two counters) rather than storing individual requests."
       ]},
       {id: "api", label: "API", blocks: [
         "Requests use `Authorization: Bearer <jwt>`, except the rate-limited endpoint, which uses `X-API-KEY`.",
         {t: "table", head: ["Method", "Path", "Purpose"], rows: [
           ["POST", "`/api/clients/register/`", "Create a user"],
           ["POST", "`/api/clients/login/`", "Obtain JWT"],
           ["GET / POST", "`/api/clients/keys/`", "List / create API keys"],
           ["GET", "`/api/policy/test-rate-limit/`", "Rate-limited endpoint"]
         ]},
         "Rate-limited responses include:",
         {t: "code", v: "X-RateLimit-Limit: 20\nX-RateLimit-Remaining: 7\nRetry-After: 2          # only on 429"},
         "Status codes: `200` allowed · `401` bad key · `429` limited."
       ]},
       {id: "experiments", label: "Experiments", blocks: [
         "Tested with **Locust** against a live Django + Redis backend, same API key for both algorithms under concurrent traffic.",
         {t: "fig", src: "/assets/images/system-design/rate-limiter/locust-sliding-window.webp",
          caption: "Figure 2 — Load test at ~20 requests/sec (sliding window, 1-second window, limit 20 requests). Request rate stays under 20/s."},
         {t: "h", v: "Results"},
         {t: "table", head: ["Metric", "Token Bucket", "Sliding Window"], rows: [
           ["Experiment 1 — successful", "159", "125"],
           ["Experiment 2 — successful", "558", "908"],
           ["Experiment 1 — rejected", "11,450", "11,062"],
           ["Experiment 2 — rejected", "10,971", "9,237"]
         ]},
         {t: "h", v: "Configurations"},
         {t: "ul", v: [
           "**Token Bucket** — capacity raised from 100 to 500; refill rate fixed at 1 token/sec.",
           "**Sliding Window** — request limit raised from 100 to 500; window fixed at 60 seconds."
         ]},
         {t: "h", v: "What the results show"},
         {t: "ul", v: [
           "Raising token bucket capacity admits a larger burst — successful requests rose from 159 to 558.",
           "Raising the sliding window limit admits more traffic within the estimated window — successful requests rose from 125 to 908.",
           "Redis Lua scripts keep the limit state atomic and shared, so concurrent requests never over-admit.",
           "The `429` responses confirm excess traffic is being rejected rather than passed through."
         ]}
       ]},
       {id: "next", label: "What's next", blocks: [
         {t: "ul", v: [
           "Enforce limits globally (DRF throttle or middleware) instead of one endpoint.",
           "Add a `Retry-After` for the sliding window path.",
           "Make the Redis failure mode explicit (fail-open vs fail-closed).",
           "Export per-client usage metrics for a dashboard.",
           "Add a test suite and move secrets / `DEBUG` to environment config."
         ]}
       ]}
      ]
     }},
    {slug: "lru-cache", title: "LRU Cache", date: "December 2026",
     kind: "Backend engineering",
     summary: "A bounded cache in front of a slow store, built to make the eviction decision explicit — exact in-process LRU against Redis's sampled approximation.",
     detail: {
      role: "Solo — backend, infrastructure",
      stack: "Python (in-process cache), Django + DRF, Redis (native LRU eviction)",
      sections: [
       {id: "overview", label: "Overview", blocks: [
         "The same data gets read over and over, and every read is expensive. Real traffic is skewed: a few keys are hot and most are rare. A small cache absorbs the hot keys and answers most requests without touching the slow store.",
         "The goal is a bounded cache in front of a slow store — and, more than that, making the eviction decision explicit: which entry leaves when the cache is full, and how that decision is actually made."
       ]},
       {id: "requirements", label: "Requirements", blocks: [
         {t: "ul", v: [
           "**Functional** — a cache-aside `GET`, a bounded capacity, O(1) get and put, and eviction of the least-recently-used entry.",
           "**Non-functional** — hit rate under skewed traffic, the latency of a hit versus a miss, and correct recency order.",
           "**Out of scope for now** — TTL, cross-service consistency, persistence."
         ]}
       ]},
       {id: "architecture", label: "Architecture", blocks: [
         {t: "arch", layers: [
           {name: "Rate limiter", role: "outer layer — admits or rejects traffic before anything reaches the cache."},
           {name: "LRU cache", role: "answers repeated reads from memory; evicts the least-recently-used entry when full."},
           {name: "Slow store", role: "the origin, read only when the cache misses."}
         ]},
         "The cache sits behind a single interface, so the same request path can run against three implementations: in-process, Redis-native, or Redis with a manual exact-LRU structure."
       ]},
       {id: "data-model", label: "Data model", blocks: [
         {t: "ul", v: [
           "**In-process** — `dict[key → node]` plus a doubly linked list for recency, with sentinel head and tail nodes.",
           "**Redis native** — `key → value`; recency is Redis's per-object `lru` clock, not a list.",
           "**Redis manual (exact LRU)** — a ZSET with `score = last access` for recency, plus a string or hash for the values."
         ]},
         "The in-process version built here lives in `lru_cache.py`."
       ]},
       {id: "algorithms", label: "Algorithms", blocks: [
         "**Exact LRU** — a dict plus a doubly linked list: unlink and push to the front on access, evict the tail. O(1) for both get and put. See `lru_cache.py`.",
         "**Redis approximate LRU** — sample `maxmemory-samples` keys and evict the one with the oldest clock. Fast, but lossy.",
         "**Manual Redis exact LRU** — `ZADD` on a hit, `ZRANGE` and `ZREM` on overflow, made atomic with Lua.",
         "The tradeoff between exact and sampled eviction is the core of this section."
       ]},
       {id: "api", label: "API", blocks: [
         {t: "ul", v: [
           "`GET /product/{id}` — the cache-aside read.",
           "A strategy and capacity switch, so the same workload can run against any implementation.",
           "`GET /stats` — hits, misses, hit rate and eviction count, already tracked by the in-process cache, feeding both the UI and the tests."
         ]}
       ]},
       {id: "experiments", label: "Experiments", blocks: [
         {t: "h", v: "Hit / miss"},
         {t: "fig", src: "/assets/images/system-design/lru%20cache/img1.png",
          caption: "Figure 1 — server log: the first pass reports CACHE MISS for each key, the second reports CACHE HIT for the same keys, with the response size unchanged."},
         {t: "h", v: "Response time, in cache versus not"},
         {t: "fig", src: "/assets/images/system-design/lru%20cache/img2.png",
          caption: "Figure 2 — the same endpoint, request by request: 69.29 ms for the first (not in cache), then 5.08 / 4.48 / 3.60 / 3.84 ms once the value is served from cache."},
         "**Methodology note** — these are low-concurrency measurements against a simulated slow store. They show the cost of a single request, not behaviour under contention."
       ]},
       {id: "next", label: "What's next", blocks: [
         {t: "ul", v: [
           "**Locust load testing** — a Zipfian key distribution, a fixed number of users for a fixed duration, capturing RPS and p50 / p95 / p99 for hits versus misses.",
           "**Redis without a limit versus with one** — unbounded against `maxmemory` + `allkeys-lru`, on the same workload.",
           "A thundering-herd guard for hot-key eviction.",
           "The rate limiter wired in as the outer layer."
         ]}
       ]}
      ]
     }},
    {slug: "consistent-hashing", title: "Consistent Hashing", date: "December 2026",
     kind: "Backend engineering",
     summary: "A hash ring whose key mappings survive server changes — adding a cache node moves only that node's share of keys, not the whole fleet.",
     detail: {
      role: "Solo — implementation, tests, write-up",
      stack: "Python, MD5, bisect, unittest",
      sections: [
       {id: "overview", label: "Overview", blocks: [
         "When you add or remove a cache server, where do the keys go? The obvious answer, `hash(key) % N`, falls apart the moment N changes: nearly every key's owner changes with it, so adding one server to a warm cache invalidates almost the whole thing at once.",
         "The goal here is the opposite — a mapping where adding a node moves only that node's share of keys and leaves every other key exactly where it was. This build is a self-contained simulation: no real servers and no data movement, just where every key lands before and after a change."
       ]},
       {id: "requirements", label: "Requirements", blocks: [
         {t: "ul", v: [
           "**Stable hashing** — the same key produces the same number in every process and on every machine.",
           "**Minimal movement** — adding or removing a node moves roughly `1/N` of keys, and only to or from that node.",
           "**Balance** — no node should hold an unfair share, and a heavier node can be given a larger one."
         ]}
       ]},
       {id: "algorithms", label: "Algorithms", blocks: [
         "**`hash(key) % N`** — the baseline. Every key's owner is a function of N, so changing N re-maps almost everything: 79.6% of 10,000 keys in the run below.",
         "**The hash ring** — hash node identifiers and keys onto the same circle; a key belongs to the first node clockwise from it. Adding a node only takes over the arc it lands in, which is why movement drops to ~17% in the same test.",
         "**Virtual nodes** — a single position per node leaves the arcs wildly uneven (a 3.18x spread below). Many positions per node smooth them out, approaching 1.04x at 1,000 virtual nodes."
       ]},
       {id: "experiments", label: "Experiments", blocks: [
         "The demo is deterministic: 10,000 keys over 4 cache servers, then a fifth is added. Three parts, each answering one question.",
         {t: "h", v: "Simulation — 10,000 keys over 4 cache servers, then one more is added"},
         {t: "code", v: "[1/3] Why not Python's built-in hash()? Same key, two processes:\n      PYTHONHASHSEED=1: hash('user:42') % 4 = 1\n      PYTHONHASHSEED=2: hash('user:42') % 4 = 2\n      Each process salts str hashes differently, so two app servers would disagree\n      about where a key lives. This chapter uses MD5 instead: same answer everywhere.\n\n[2/3] Add server number 5. How many keys now live somewhere else?\n      method                    keys moved    share\n      hash(key) % N                  7,960    79.6%\n      hash ring, 100 vnodes          1,656    16.6%\n      The ideal is 1/5 = 20%. Of the ring's moved keys, 1,656 went to the new server\n      and 0 moved between old servers.\n\n[3/3] Why virtual nodes? Keys per server (5 servers, ideal 2,000 each):\n      vnodes/server     fewest    most  most / ideal\n      1                      7   6,369         3.18x\n      10                   929   3,001         1.50x\n      100                1,656   2,347         1.17x\n      1000               1,925   2,082         1.04x"},
         /* To show this run as a screenshot instead, drop the image at
            /assets/images/system-design/consistent-hashing/output.png and uncomment:
         {t: "fig", src: "/assets/images/system-design/consistent-hashing/output.png",
          caption: "Figure 1 — the demo's three-part output: hash stability, keys moved, and the virtual-node sweep."},
         */
         {t: "h", v: "What the numbers show"},
         {t: "ul", v: [
           "**Python's `hash()` cannot be used here.** Two processes with different `PYTHONHASHSEED` values disagree about where `user:42` lives, which is why the chapter uses MD5: a fixed hash gives every process the same answer.",
           "**Adding a fifth server moves 79.6% of keys under `hash % N` but only 16.6% on the ring** (ideal `1/5` = 20%), and every moved key went to the new server. **Virtual nodes are what make the balance usable** — the busiest server drops from 3.18x its fair share at one position per node to 1.04x at 1,000."
         ]},
         "**Methodology note** — a deterministic key-mapping simulation over 10,000 keys. It reports where keys land, not throughput or latency, and no real servers or network are involved."
       ]},
       {id: "next", label: "What's next", blocks: [
         {t: "ul", v: [
           "Wire the ring into the LRU cache, so it runs against sharded nodes rather than one.",
           "Test node removal and recovery under a real workload, not just a simulated one."
         ]}
       ]}
      ]
     }}
  ]
};
const SECTIONS = [
  {id: "introduction", label: "Introduction"}, {id: "projects", label: "Selected projects"},
  {id: "system-design", label: "System design", link: "/system-design/"},
  {id: "experience", label: "Experience"}, {id: "education", label: "Education"},
  {id: "achievements", label: "Achievements"}, {id: "leetcode", label: "LeetCode", link: "/leetcode/"},
  {id: "blog-latest", label: "Blog", link: "/blog/"}
];

/* ---------- Components ---------- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const num = i => String(i+1).padStart(2,"0");
const linkList = ls => ls && ls.length ? `<div class="links">${ls.map(l => {
  const ext = /^https?:/i.test(l.href);
  return `<a href="${esc(l.href)}"${ext?' target="_blank" rel="noopener noreferrer"':' rel="noopener"'}>${esc(l.label)}</a>`;
}).join("")}</div>` : "";
const Section = (s, i, body) => `<section id="${s.id}"><h2>${esc(s.label)}</h2>${body}</section>`;
const Banner = () => `<figure class="banner"><img src="/assets/images/afrin/banner.png" width="1584" height="396" fetchpriority="high" decoding="async" alt="Afrin S., full-stack developer — I build the parts you don’t see: schemas, auth, APIs."></figure>`;
const Figure = (x, href) => {
  const o = typeof x === "string" ? {caption: x.replace(/ (screenshot|photo)$/i, "")} : x, c = o.caption || "";
  const image = o.src ? `<img src="${esc(o.src)}" alt="" loading="lazy">` : "<span>View</span>";
  const thumb = href
    ? `<a class="thumb${o.portrait ? " portrait" : ""}" href="${esc(href)}" aria-label="Open project details">${image}</a>`
    : `<button type="button" class="thumb${o.portrait ? " portrait" : ""}" data-src="${esc(o.src||"")}" data-cap="${esc(c)}" aria-label="View image${c ? ": "+esc(c) : ""}">${image}</button>`;
  return `<figure class="fig${o.wide ? " wide" : ""}">${thumb}</figure>`;
};
const Entry = e => { const h = e.href || (e.slug ? "/projects/"+e.slug+"/" : "");
  return `<article class="entry"><div class="when">${esc(e.date||"")}</div><div>
  <h3>${h?`<a href="${h}" style="text-decoration:none">${esc(e.title)}</a>`:esc(e.title)}</h3>
  ${e.where?`<div class="meta">${esc(e.where)}</div>`:""}${e.kind?`<div class="meta">${esc(e.kind)}</div>`:""}
  ${e.text?`<p>${e.stack && h?`<a class="entry-description" href="${esc(h)}">${esc(e.text)}</a>`:esc(e.text)}</p>`:""}${e.stack?`<p class="tags">${esc(e.stack)}</p>`:""}
  ${h?linkList([{label:e.cta||"Read the full story",href:h}].concat(e.links||[])):""}</div>
  ${e.stack ? Figure(e.cover || {caption:""}, h) : ""}
  ${e.images && e.images.length ? `<div class="entry-images">${e.images.map(image => Figure(image)).join("")}</div>` : ""}
  ${e.image ? Figure({src: e.image, caption: "Proof"}) : ""}</article>`; };
const PostItem = p => `<article class="post"><span class="when">${esc(p.date)}</span><div><h3><a href="/blog/${p.slug}/">${esc(p.title)}</a></h3><p>${esc(p.summary)}</p></div></article>`;
const DesignItem = p => `<article class="post"><span class="when">${esc(p.date)}</span><div><h3><a href="/system-design/${p.slug}/">${esc(p.title)}</a></h3><p>${esc(p.summary)}</p></div></article>`;
const clip = (s, n) => { s = String(s || ""); return s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : s; };
const rich = t => esc(t).replace(/https:\/\/[^\s<]+/g, u => `<a href="${u}" rel="noopener">${u}</a>`);
const bracket = s => s.startsWith("[") ? `<p class="todo">${esc(s)}</p>` : `<p>${esc(s)}</p>`;
const flist = a => `<ul class="flist">${a.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`;
const inline = t => esc(t).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
const para = t => String(t).startsWith("[") ? `<p class="todo">${esc(t)}</p>` : `<p>${inline(t)}</p>`;
const tableBlock = t => `<table class="tbl"><thead><tr>${t.head.map(h=>`<th>${inline(h)}</th>`).join("")}</tr></thead><tbody>${t.rows.map(r=>`<tr>${r.map(c=>`<td>${inline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
const groupList = o => Object.entries(o).map(([t,a]) => a && a.length ? `<p class="sub">${esc(t)}</p>${flist(a)}` : "").join("");
const lessonsBlock = d => {
  const head = d.decisions ? (Array.isArray(d.decisions) ? flist(d.decisions) : typeof d.decisions === "object" ? groupList(d.decisions) : bracket(d.decisions)) : "";
  const g = (t,a) => a && a.length ? `<p class="sub">${esc(t)}</p>${flist(a)}` : "";
  return head + (d.lessons ? g("What broke, and how it got fixed", d.lessons.resolved) + g("Still open", d.lessons.open) : "");
};
const archBlock = a => (a.note ? `<p>${inline(a.note)}</p>` : "") + `<ul class="arch">${(a.layers||[]).map(l=>`<li><b>${inline(l.name)}</b><span>${inline(l.role)}</span></li>`).join("")}</ul>`;
const blocks = bs => bs.map(b => {
  if(typeof b === "string") return para(b);
  switch(b.t){
    case "h":     return `<p class="sub">${inline(b.v)}</p>`;
    case "ul":    return `<ul class="flist">${b.v.map(x=>`<li${String(x).startsWith("[")?' class="todo"':""}>${inline(x)}</li>`).join("")}</ul>`;
    case "ol":    return `<ol class="olist">${b.v.map(x=>`<li>${inline(x)}</li>`).join("")}</ol>`;
    case "arch":  return archBlock(b);
    case "table": return tableBlock(b);
    case "code":  return `<pre class="code"><code>${esc(b.v)}</code></pre>`;
    case "fig":   return Figure({src:b.src, caption:b.caption, wide:true}) + (b.caption ? `<p class="cap">${inline(b.caption)}</p>` : "");
    default:      return para(b.v || "");
  }
}).join("");

function homeView(){
  const b = {
    introduction: `<p class="lead">${esc(DATA.intro.lead)}</p><p>${esc(DATA.intro.body)}</p>
      <dl class="sk">${Object.entries(DATA.intro.skills).map(([g,l])=>`<dt>${esc(g)}</dt><dd>${l.map(esc).join(", ")}</dd>`).join("")}</dl>`,
    projects: DATA.projects.slice(0,3).map(Entry).join("") + `<p class="more"><a href="/projects/">All projects</a></p>`,
    experience: DATA.experience.map(x => Entry({...x, href: "#experience-"+x.slug, cta: "Read more"})).join(""),
    education: DATA.education.map(Entry).join(""),
    achievements: DATA.achievements.map(Entry).join(""),
    "system-design": DATA.systemDesign.slice(0,2).map(DesignItem).join("") + `<p class="more"><a href="/system-design/">All system design</a></p>`,
    leetcode: `<p>A running tally of my LeetCode practice: problems solved by difficulty, a submission heatmap and the problems I’ve solved most recently, served as the page loads from a small Django API.</p><p class="more"><a href="/leetcode/">View the dashboard</a></p>`,
    "blog-latest": DATA.blog.slice(0,2).map(PostItem).join("") + `<p class="more"><a href="/blog/">Read the blog</a></p>`
  };
  return {title: "Afrin S. — Full-Stack Developer", html: Banner() + SECTIONS.map((s,i)=>Section(s,i,b[s.id])).join(""),
    desc: "Afrin S., full-stack developer (Python, Django, React) based in Trivandrum, Kerala. Portfolio and blog.",
    image: "/assets/logo.png",
    nav: SECTIONS.map(s => s.link ? {label:s.label, href:s.link} : {label:s.label, scroll:s.id})};
}
const ProjectItem = p => `<article class="post"><span class="when">${esc(p.date)}</span><div><h3><a href="/projects/${p.slug}/">${esc(p.title)}</a></h3><p>${esc(clip(p.text, 150))}</p></div></article>`;
function projectsView(){
  const items = DATA.projects.map(p=>({label:p.title, href:"/projects/"+p.slug+"/"}));
  return {title: "Projects — Afrin S.", html: `<a class="back" href="/">Back to home</a>` +
    Section({id:"entries",label:"Projects"},0,DATA.projects.map(ProjectItem).join("")),
    desc: "Projects by Afrin S.: full-stack builds covering Django and DRF backends, authentication, relational databases and React front ends.",
    image: "/assets/logo.png",
    nav: [{label:"Home", href:"/"}, {label:"All projects", href:"/projects/"}].concat(items)};
}
function projectView(p){
  const d = p.detail;
  const nextBody = d.next ? (Array.isArray(d.next) ? flist(d.next) : groupList(d.next)) : "";
  const shots = d.shots && d.shots.length ? `<div class="shots">${d.shots.map(image => Figure(image)).join("")}</div>` : "";
  const secs = [
    {id:"overview",label:"Overview",b:d.overview.map(bracket).join("") + shots},
    {id:"features",label:"What it does",b:flist(d.features)},
    {id:"build",label:"How it’s built",b:d.build.map(bracket).join("") + (d.backend ? flist(d.backend) : "")},
    d.architecture ? {id:"architecture",label:"Architecture",b:archBlock(d.architecture)} : null,
    {id:"decisions",label:d.decisionsLabel||"Decisions and lessons",b:lessonsBlock(d)},
    d.next ? {id:"next",label:"What’s next",b:nextBody} : null
  ].filter(Boolean);
  const head = `<a class="back" href="/#projects">Back to projects</a><h1 class="ptitle">${esc(p.title)}</h1>${linkList(p.links)}
    <dl class="facts"><dt>Type</dt><dd>${esc(p.kind)}</dd><dt>Role</dt><dd>${esc(d.role)}</dd><dt>Timeline</dt><dd>${esc(p.date)}</dd><dt>Stack</dt><dd>${esc(p.stack)}</dd></dl>`;
  return {title: p.title+" — Afrin S.", html: head + secs.map((s,i)=>Section(s,i,`<div class="prose">${s.b}</div>`)).join(""),
    desc: clip(p.text || p.kind), image: (p.cover && p.cover.src) || "/assets/logo.png",
    nav: [{label:"All projects", href:"/#projects"}].concat(secs.map(s=>({label:s.label, scroll:s.id})))};
}
function blogView(){
  const posts = DATA.blog.map(p=>({label:p.title, href:"/blog/"+p.slug+"/"}));
  return {title: "Blog — Afrin S.", html: `<a class="back" href="/">Back to home</a>` +
    Section({id:"entries",label:"Blog"},0,DATA.blog.map(PostItem).join("")),
    desc: "Notes on backend and full-stack development by Afrin S.: migrations, authentication, deployment and building apps from scratch.",
    image: "/assets/logo.png",
    nav: [{label:"Home", href:"/"}, {label:"All posts", href:"/blog/"}].concat(posts)};
}
function postView(p){
  const posts = DATA.blog.map(x=>({label:x.title, href:"/blog/"+x.slug+"/"}));
  return {title: p.title+" — Afrin S.", html: `<a class="back" href="/blog/">Back to blog</a><h1 class="ptitle">${esc(p.title)}</h1>
    <p class="meta" style="margin:8px 0 32px">${esc(p.date)}</p><div class="prose">${p.body.map(t=>typeof t === "string" ? (t.startsWith("• ")?`<p class="bl">${rich(t.slice(2))}</p>`:`<p>${rich(t)}</p>`) : blocks([t])).join("")}</div>`,
    desc: clip(p.summary), image: "/assets/logo.png",
    nav: [{label:"Home", href:"/"}, {label:"All posts", href:"/blog/"}].concat(posts)};
}

function experienceView(x){
  const d = x.detail, li = a => `<ul class="flist">${a.map(t=>`<li${t.startsWith("[")?' class="todo"':""}>${esc(t)}</li>`).join("")}</ul>`;
  const secs = [
    {id:"overview",label:"Overview",b:d.overview.map(bracket).join("")},
    {id:"work",label:"What I worked on",b:li(d.work)},
    {id:"tools",label:"Tools",b:bracket(d.tools)},
    {id:"takeaways",label:"Takeaways",b:bracket(d.takeaways)}
  ];
  const head = `<a class="back" href="/#experience">Back to experience</a><h1 class="ptitle">${esc(x.title)}</h1>${linkList(d.links)}
    <dl class="facts"><dt>Company</dt><dd>${esc(d.company)}</dd><dt>Role</dt><dd>${esc(d.role)}</dd><dt>Timeline</dt><dd>${esc(d.timeline)}</dd></dl>`;
  return {title: x.title+" at "+d.company+" — Afrin S.", html: head + secs.map((s,i)=>Section(s,i,`<div class="prose">${s.b}</div>`)).join(""),
    desc: clip(x.text || ""), image: "/assets/logo.png",
    nav: [{label:"All experience", href:"/#experience"}].concat(secs.map(s=>({label:s.label, scroll:s.id})))};
}
function designListView(){
  const items = DATA.systemDesign.map(p=>({label:p.title, href:"/system-design/"+p.slug+"/"}));
  return {title: "System design — Afrin S.", html: `<a class="back" href="/">Back to home</a>` +
    Section({id:"entries",label:"System design"},0,DATA.systemDesign.map(DesignItem).join("")),
    desc: "System design studies by Afrin S.: written breakdowns of how systems are put together, each paired with a small runnable build.",
    image: "/assets/logo.png",
    nav: [{label:"Home", href:"/"}, {label:"All topics", href:"/system-design/"}].concat(items)};
}
function designView(p){
  const d = p.detail;
  const secs = (d.sections || []).map(s => ({id:s.id, label:s.label, b:blocks(s.blocks || [])}));
  const head = `<a class="back" href="/system-design/">Back to system design</a><h1 class="ptitle">${esc(p.title)}</h1>${linkList(p.links)}
    <dl class="facts"><dt>Type</dt><dd>${esc(p.kind)}</dd>${d.role?`<dt>Role</dt><dd>${esc(d.role)}</dd>`:""}<dt>Timeline</dt><dd>${esc(p.date)}</dd>${d.stack?`<dt>Stack</dt><dd>${esc(d.stack)}</dd>`:""}</dl>`;
  return {title: p.title+" — Afrin S.", html: head + secs.map((s,i)=>Section(s,i,`<div class="prose">${s.b}</div>`)).join(""),
    desc: clip(p.summary || p.kind), image: "/assets/logo.png",
    nav: [{label:"All system design", href:"/system-design/"}].concat(secs.map(s=>({label:s.label, scroll:s.id})))};
}
/* The LeetCode page is prerendered as a skeleton (headings + loading slots);
   assets/js/leetcode-dashboard.js fills the slots from the API at runtime. */
function leetcodeView(){
  const secs = [
    {id:"profile", label:"Profile"},
    {id:"activity", label:"Activity"},
    {id:"submissions", label:"Recent submissions"}
  ];
  const skel = `<div class="lc-skel" aria-hidden="true"><i></i><i></i><i></i></div>`;
  const head = `<a class="back" href="/">Back to home</a><h1 class="ptitle">LeetCode</h1>
    <p class="lead">A live read of my LeetCode practice.</p>
    <p>Solved counts, a submission heatmap and recent accepted problems, fetched as the page loads from a small Django API I run on Railway.</p>`;
  return {title: "LeetCode — Afrin S.", html: head + secs.map(s=>Section(s,0,`<div class="lc-slot" data-lc="${s.id}">${skel}</div>`)).join(""),
    desc: "Afrin S.'s LeetCode activity: problems solved by difficulty, a submission heatmap and recent accepted problems.",
    image: "/assets/logo.png",
    nav: [{label:"Home", href:"/"}].concat(secs.map(s=>({label:s.label, scroll:s.id})))};
}

/* ---------- Exports used by build.js to prerender routes ---------- */
if (typeof module !== "undefined" && module.exports) {
  module.exports = { DATA, SECTIONS, homeView, projectsView, projectView, experienceView, blogView, postView, designListView, designView, leetcodeView, esc };
}

/* ---------- Router and behaviour (browser only) ---------- */
if (typeof document !== "undefined") (function(){
const ORIGIN = location.origin;
const scroller = document.getElementById("scroller"), content = document.getElementById("content"), navEl = document.getElementById("nav");
let current = "", io = null, rvIO = null, firstDraw = true;
const loaderEl = document.querySelector(".loader");
const animateFirst = !(loaderEl && loaderEl.style.display === "none");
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
function draw(v, animate){
  if(window.LeetCodeDashboard) window.LeetCodeDashboard.destroy();
  content.innerHTML = v.html; document.title = v.title;
  navEl.innerHTML = v.nav.map((n,i)=>`<li><a href="${n.href||"#"}" ${n.scroll?`data-scroll="${n.scroll}"`:""}><b>${num(i)}</b>${esc(n.label)}</a></li>`).join("");
  if(io) io.disconnect();
  io = new IntersectionObserver(es => es.forEach(en => { if(en.isIntersecting){
    navEl.querySelectorAll("a[data-scroll]").forEach(a => a.setAttribute("aria-current", a.dataset.scroll===en.target.id ? "true":"false"));
    const cur = navEl.querySelector('a[aria-current="true"]'); if(cur && matchMedia("(max-width:960px)").matches) navEl.scrollTo({left: cur.offsetLeft-48, behavior: "smooth"});
  }}), {root: matchMedia("(max-width:960px)").matches ? null : scroller, rootMargin:"0px 0px -70% 0px"});
  content.querySelectorAll("section[id]").forEach(s => io.observe(s));
  if(rvIO) rvIO.disconnect();
  if(!animate) return;
  rvIO = new IntersectionObserver(es => es.forEach(en => { if(en.isIntersecting){
    rvIO.unobserve(en.target);
    setTimeout(() => en.target.classList.add("in"), Math.max(0, 1500 - performance.now()));
  }}), {root: mobileMQ.matches ? null : scroller, rootMargin:"0px 0px -6% 0px", threshold:.05});
  content.querySelectorAll("section>h2, .lead, .sk, .ptitle, .facts, .back, .entry, .post, .prose>*").forEach(el => { el.classList.add("rv"); rvIO.observe(el); });
}
function normPath(p){ return p.replace(/\/afrin-portfolio\.html$/,"/").replace(/\/index\.html$/,"/"); }
function setMeta(v){
  document.title = v.title;
  const canon = ORIGIN + normPath(location.pathname);
  const set = (sel, val) => { const el = document.head.querySelector(sel); if(el && val != null) el.setAttribute("content", val); };
  set('meta[name="description"]', v.desc);
  set('meta[property="og:title"]', v.title);
  set('meta[property="og:description"]', v.desc);
  set('meta[property="og:url"]', canon);
  set('meta[name="twitter:title"]', v.title);
  set('meta[name="twitter:description"]', v.desc);
  if(v.image){ set('meta[property="og:image"]', ORIGIN+v.image); set('meta[name="twitter:image"]', ORIGIN+v.image); }
  const c = document.head.querySelector('link[rel="canonical"]'); if(c) c.setAttribute("href", canon);
}
function markNav(){
  const here = normPath(location.pathname) + location.hash;
  navEl.querySelectorAll("a").forEach(a => {
    if(a.hasAttribute("data-scroll")) return;
    let u; try { u = new URL(a.getAttribute("href"), ORIGIN); } catch(_) { return; }
    a.setAttribute("aria-current", normPath(u.pathname)+u.hash === here ? "true" : "false");
  });
}
function route(){
  const path = normPath(location.pathname), h = location.hash.slice(1);
  let key = "home", v = null, m;
  if(/^\/projects\/?$/.test(path)){
    key = "projects"; v = projectsView();
  } else if((m = path.match(/^\/projects\/([^\/]+)\/?$/))){
    const p = DATA.projects.find(x => x.slug === decodeURIComponent(m[1]));
    if(p){ key = "project/"+p.slug; v = projectView(p); }
  } else if((m = path.match(/^\/blog\/([^\/]+)\/?$/))){
    const p = DATA.blog.find(x => x.slug === decodeURIComponent(m[1]));
    if(p){ key = "post/"+p.slug; v = postView(p); }
  } else if(/^\/blog\/?$/.test(path)){
    key = "blog"; v = blogView();
  } else if((m = path.match(/^\/system-design\/([^\/]+)\/?$/))){
    const p = DATA.systemDesign.find(x => x.slug === decodeURIComponent(m[1]));
    if(p){ key = "design/"+p.slug; v = designView(p); }
  } else if(/^\/system-design\/?$/.test(path)){
    key = "design"; v = designListView();
  } else if(/^\/leetcode\/?$/.test(path)){
    key = "leetcode"; v = leetcodeView();
  } else {
    const ex = DATA.experience.find(x => "experience-"+x.slug === h);
    if(ex){ key = "experience/"+ex.slug; v = experienceView(ex); }
  }
  if(!v){ key = "home"; v = homeView(); }
  if(key !== current){
    current = key;
    draw(v, !firstDraw || animateFirst);
    firstDraw = false;
    ss.on = false; ss.y = ss.t = 0; scroller.scrollTo({top:0,behavior:"instant"}); window.scrollTo(0,0);
    if(key === "leetcode" && window.LeetCodeDashboard) window.LeetCodeDashboard.mount(content);
  }
  setMeta(v);
  if(key === "home" && h){ const t = document.getElementById(h); if(t) goTo(t); }
  markNav();
}
navEl.addEventListener("click", e => {
  const a = e.target.closest("a[data-scroll]"); if(!a) return;
  e.preventDefault(); goTo(document.getElementById(a.dataset.scroll));
  if(current==="home"){ try{history.replaceState(null,"","#"+a.dataset.scroll)}catch(_){} markNav(); }
});
addEventListener("click", e => {
  if(e.defaultPrevented || e.button!==0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = e.target.closest("a[href]"); if(!a || a.target === "_blank") return;
  const href = a.getAttribute("href");
  if(!href || href === "#" || /^(https?:|mailto:|tel:)/i.test(href) || /\.pdf$/i.test(href)) return;
  if(href.charAt(0) === "#" && document.getElementById(href.slice(1))) return; /* real in-page anchor: leave it to the browser */
  let u; try { u = new URL(href, location.href); } catch(_) { return; }
  if(u.origin !== location.origin) return;
  e.preventDefault();
  history.pushState(null, "", href);
  route();
});
addEventListener("popstate", route);
document.getElementById("now").textContent = DATA.now;
document.getElementById("qlinks").innerHTML = DATA.quickLinks.map(l=>{
  const ext = /^https?:/i.test(l.href) || /\.pdf$/i.test(l.href);
  return `<a href="${esc(l.href)}"${ext?' target="_blank" rel="noopener noreferrer"':' rel="noopener"'}>${esc(l.label)}</a>`;
}).join("");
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
const appEl = document.querySelector(".app"), lb = document.querySelector(".lb"), lbImg = lb.querySelector(".lb-img"), lbNav = lb.querySelector(".lb-nav");
let grp = [], gi = 0, opener = null;
function lbShow(i){
  gi = (i + grp.length) % grp.length;
  const t = grp[gi], src = t.dataset.src, cap = t.dataset.cap || "";
  lbImg.innerHTML = src ? `<img src="${esc(src)}" alt="${esc(cap)}">` : `<div class="ph">Image to come</div>`;
  lbNav.hidden = grp.length < 2;
}
function lbOpen(btn){
  const scope = btn.closest(".prose, .entry");
  grp = scope ? [...scope.querySelectorAll("button.thumb")] : [btn];
  opener = btn; lbShow(grp.indexOf(btn));
  lb.hidden = false; appEl.inert = true; requestAnimationFrame(() => lb.classList.add("open"));
  document.documentElement.classList.add("lbo"); lb.querySelector(".lb-x").focus();
}
function lbClose(){
  lb.classList.remove("open"); document.documentElement.classList.remove("lbo"); appEl.inert = false;
  setTimeout(() => { lb.hidden = true; }, 250); if(opener) opener.focus();
}
document.addEventListener("click", e => {
  const t = e.target.closest("button.thumb, button.avatar"); if(t){ lbOpen(t); return; }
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
})();
