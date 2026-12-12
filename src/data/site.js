export const SITE_URL = "https://vyom1912.github.io/Portfolio-Vyom";

export const person = {
  name: "Vyom Patel",
  role: "Full stack developer",
  email: "vyom1912@gmail.com",
  location: "Himatnagar, Gujarat, India",
  github: "https://github.com/Vyom1912",
  linkedin: "https://www.linkedin.com/in/vyom1912/",
  instagram: "https://www.instagram.com/vyom_1912/",
  resume: "files/Vyom-Patel-Resume.pdf",
  // Username on GitHub and LinkedIn; shown on the site and given to Google as another name.
  handle: "Vyom1912",
  // Optional. Fill these only with real details; anything left empty is hidden on the site.
  // When you can start, e.g. "Full-time roles from July 2027". Shown in the home hero and on Contact.
  availability: "",
  // Coding practice profiles, e.g. { name: "LeetCode", url: "https://leetcode.com/u/<you>/" }. Shown on Contact.
  codingProfiles: [],
};

// Photos of me, shown in the home hero and on the About page (all 4:5).
export const photos = [
  {
    src: "images/portrait-outdoor.webp",
    alt: "Vyom Patel outdoors, arms crossed",
    width: 1000,
    height: 1250,
  },
  {
    src: "images/portrait-sunset.webp",
    alt: "Vyom Patel at sunset in a striped polo, arms crossed",
    width: 1000,
    height: 1250,
  },
  {
    src: "images/portrait-wall.webp",
    alt: "Vyom Patel in a beige t-shirt, arms crossed",
    width: 1000,
    height: 1250,
  },
];

// Verification codes from Google Search Console and Bing Webmaster Tools.
// Paste only the content value of the meta tag they give you, then rebuild.
export const verification = {
  google: "",
  bing: "",
};

export const projects = [
  {
    slug: "handlemydesk",
    title: "HandleMyDesk",
    kind: "Office workspace (full stack product)",
    type: "product",
    image: "images/gallery/handlemydesk-project.webp",
    screensFrom: "Screens from the demo office",
    // Screens open search, dialogs and admin tabs, so they are captured by hand (content/README.md)
    captureManually: true,
    showcase: [
      {
        feature: "Your day",
        screens: [
          {
            title: "Home",
            text: "A greeting, counts for overdue, due today and this week, your open tasks, high-priority work across every project, recently visited projects and the next milestones.",
            desktop: "images/gallery/handlemydesk-home.webp",
            mobile: "images/gallery/handlemydesk-mobile-home.webp",
            url: "https://handlemydesk.vercel.app/?demo=1",
          },
          {
            title: "Quick search",
            text: "Ctrl K searches projects, tasks, notes, files and people from anywhere, and jumps to any page.",
            desktop: "images/gallery/handlemydesk-search.webp",
            mobile: "images/gallery/handlemydesk-mobile-search.webp",
            url: "https://handlemydesk.vercel.app/?demo=1",
          },
          {
            title: "Keyboard shortcuts",
            text: "Press ? for the list: G then H for Home, N for a new task, Ctrl Enter to save a note or comment, and more.",
            desktop: "images/gallery/handlemydesk-shortcuts.webp",
            mobile: "images/gallery/handlemydesk-mobile-shortcuts.webp",
            url: "https://handlemydesk.vercel.app/?demo=1",
          },
          {
            title: "My tasks",
            text: "Everything assigned to you across all projects, by due date, with filters and a CSV export.",
            desktop: "images/gallery/handlemydesk-mytasks.webp",
            mobile: "images/gallery/handlemydesk-mobile-mytasks.webp",
            url: "https://handlemydesk.vercel.app/tasks?demo=1",
          },
          {
            title: "Notifications",
            text: "Assignments, @mentions, comments and due dates in one list, with an option to turn on phone notifications or install the app.",
            desktop: "images/gallery/handlemydesk-notifications.webp",
            mobile: "images/gallery/handlemydesk-mobile-notifications.webp",
            url: "https://handlemydesk.vercel.app/notifications?demo=1",
          },
        ],
      },
      {
        feature: "Projects and tasks",
        screens: [
          {
            title: "All projects",
            text: "Every project with client, status, priority, lead, target date and progress, filtered by stage, priority, client, category and date.",
            desktop: "images/gallery/handlemydesk-projects.webp",
            mobile: "images/gallery/handlemydesk-mobile-projects.webp",
            url: "https://handlemydesk.vercel.app/projects?demo=1",
          },
          {
            title: "New project",
            text: "Start blank or from a template that brings its usual tasks and milestones, then set client, code, budget, dates and team.",
            desktop: "images/gallery/handlemydesk-newproject.webp",
            mobile: "images/gallery/handlemydesk-mobile-newproject.webp",
            url: "https://handlemydesk.vercel.app/?demo=1",
          },
          {
            title: "Project overview",
            text: "Stage, health, lead, client, timeline, budget, team, links and progress on one page. Moving the stage notifies the team.",
            desktop: "images/gallery/handlemydesk-project.webp",
            mobile: "images/gallery/handlemydesk-mobile-project.webp",
            url: "https://handlemydesk.vercel.app/p/prj-1?demo=1",
          },
          {
            title: "Tasks",
            text: "Assignees, due dates, priorities, checklists and tags, with search and filters by status and person.",
            desktop: "images/gallery/handlemydesk-tasks.webp",
            mobile: "images/gallery/handlemydesk-mobile-tasks.webp",
            url: "https://handlemydesk.vercel.app/p/prj-1/tasks?demo=1",
          },
          {
            title: "Task details",
            text: "Status, assignee, due date, priority, tags, a description, a checklist and a comment thread with @mentions.",
            desktop: "images/gallery/handlemydesk-task.webp",
            mobile: "images/gallery/handlemydesk-mobile-task.webp",
            url: "https://handlemydesk.vercel.app/p/prj-1/tasks/tsk-102?demo=1",
          },
        ],
      },
      {
        feature: "Planning and delivery",
        screens: [
          {
            title: "Board",
            text: "The same tasks as a Kanban board. Drag cards between columns, or move them with the arrows on each card.",
            desktop: "images/gallery/handlemydesk-board.webp",
            mobile: "images/gallery/handlemydesk-mobile-board.webp",
            url: "https://handlemydesk.vercel.app/p/prj-1/kanban?demo=1",
          },
          {
            title: "Calendar",
            text: "Task due dates, milestones, deliverables and the project's target date on a month view.",
            desktop: "images/gallery/handlemydesk-calendar.webp",
            mobile: "images/gallery/handlemydesk-mobile-calendar.webp",
            url: "https://handlemydesk.vercel.app/p/prj-1/calendar?demo=1",
          },
          {
            title: "Milestones",
            text: "Key targets in date order, each with its progress, owner and an overdue flag.",
            desktop: "images/gallery/handlemydesk-milestones.webp",
            mobile: "images/gallery/handlemydesk-mobile-milestones.webp",
            url: "https://handlemydesk.vercel.app/p/prj-1/timeline?demo=1",
          },
          {
            title: "Deliverables",
            text: "Formal items the client signs off: send for review, approve or reject, with who did what and when.",
            desktop: "images/gallery/handlemydesk-deliverables.webp",
            mobile: "images/gallery/handlemydesk-mobile-deliverables.webp",
            url: "https://handlemydesk.vercel.app/p/prj-1/deliverables?demo=1",
          },
          {
            title: "Client summary",
            text: "A clean project summary for the client, with stage, progress, timeline and milestones, printed or saved as a PDF.",
            desktop: "images/gallery/handlemydesk-report.webp",
            mobile: "images/gallery/handlemydesk-mobile-report.webp",
            url: "https://handlemydesk.vercel.app/p/prj-1/report?demo=1",
          },
        ],
      },
      {
        feature: "Files, notes and settings",
        screens: [
          {
            title: "Files",
            text: "Files by category with size, uploader and date. Drop files anywhere to upload, up to 25 MB each.",
            desktop: "images/gallery/handlemydesk-files.webp",
            mobile: "images/gallery/handlemydesk-mobile-files.webp",
            url: "https://handlemydesk.vercel.app/p/prj-1/files?demo=1",
          },
          {
            title: "Notes",
            text: "Long-form project notes in a rich text editor with Markdown: meeting notes, decisions and specs.",
            desktop: "images/gallery/handlemydesk-notes.webp",
            mobile: "images/gallery/handlemydesk-mobile-notes.webp",
            url: "https://handlemydesk.vercel.app/p/prj-1/notes?demo=1",
          },
          {
            title: "Links",
            text: "The project's repository, live site, staging, domain, docs and design files, grouped by type.",
            desktop: "images/gallery/handlemydesk-links.webp",
            mobile: "images/gallery/handlemydesk-mobile-links.webp",
            url: "https://handlemydesk.vercel.app/p/prj-1/links?demo=1",
          },
          {
            title: "Activity",
            text: "A timeline of everything that happened in the project, filterable by tasks, milestones, files and team.",
            desktop: "images/gallery/handlemydesk-activity.webp",
            mobile: "images/gallery/handlemydesk-mobile-activity.webp",
            url: "https://handlemydesk.vercel.app/p/prj-1/activity?demo=1",
          },
          {
            title: "Project settings",
            text: "Name, code, category, description, status, priority, health, dates and budget, all editable by the project's managers.",
            desktop: "images/gallery/handlemydesk-settings.webp",
            mobile: "images/gallery/handlemydesk-mobile-settings.webp",
            url: "https://handlemydesk.vercel.app/p/prj-1/settings?demo=1",
          },
        ],
      },
      {
        feature: "People and messages",
        screens: [
          {
            title: "Project chat",
            text: "A chat for each project with a rich text editor. New messages arrive live, without refreshing.",
            desktop: "images/gallery/handlemydesk-chat.webp",
            mobile: "images/gallery/handlemydesk-mobile-chat.webp",
            url: "https://handlemydesk.vercel.app/p/prj-1/chat?demo=1",
          },
          {
            title: "Direct messages",
            text: "One-to-one chats with file sharing, and a button that turns a message into a to-do in any project.",
            desktop: "images/gallery/handlemydesk-messages.webp",
            mobile: "images/gallery/handlemydesk-mobile-messages.webp",
            url: "https://handlemydesk.vercel.app/messages/emp-2?demo=1",
          },
          {
            title: "Team",
            text: "Everyone in the office with department, role, email and phone. Admins add people with a temporary password.",
            desktop: "images/gallery/handlemydesk-people.webp",
            mobile: "images/gallery/handlemydesk-mobile-people.webp",
            url: "https://handlemydesk.vercel.app/team?demo=1",
          },
          {
            title: "Member profiles",
            text: "Each person's role, status, contact details and projects, with a View as others switch.",
            desktop: "images/gallery/handlemydesk-profile.webp",
            mobile: "images/gallery/handlemydesk-mobile-profile.webp",
            url: "https://handlemydesk.vercel.app/team/emp-2?demo=1",
          },
          {
            title: "Account",
            text: "Your photo (with a cropper), status, name, job title and phone, a password change that signs out other sessions, and sign-out everywhere.",
            desktop: "images/gallery/handlemydesk-account.webp",
            mobile: "images/gallery/handlemydesk-mobile-account.webp",
            url: "https://handlemydesk.vercel.app/?demo=1",
          },
        ],
      },
      {
        feature: "Office admin",
        screens: [
          {
            title: "Clients",
            text: "A client directory with contacts, status, projects and billed amounts, filterable by status and industry.",
            desktop: "images/gallery/handlemydesk-clients.webp",
            mobile: "images/gallery/handlemydesk-mobile-clients.webp",
            url: "https://handlemydesk.vercel.app/clients?demo=1",
          },
          {
            title: "Branding",
            text: "Each office sets its own name, logo and colour and gets its own sign-in link, previewed live.",
            desktop: "images/gallery/handlemydesk-admin.webp",
            mobile: "images/gallery/handlemydesk-mobile-admin.webp",
            url: "https://handlemydesk.vercel.app/admin?demo=1",
          },
          {
            title: "Office defaults",
            text: "Project code prefix, currency, who sees budgets, and which project tabs the office uses.",
            desktop: "images/gallery/handlemydesk-defaults.webp",
            mobile: "images/gallery/handlemydesk-mobile-defaults.webp",
            url: "https://handlemydesk.vercel.app/admin?demo=1",
          },
          {
            title: "Templates and sign-in",
            text: "Project templates with their tasks and milestones, and company sign-in through OpenID Connect.",
            desktop: "images/gallery/handlemydesk-templates.webp",
            mobile: "images/gallery/handlemydesk-mobile-templates.webp",
            url: "https://handlemydesk.vercel.app/admin?demo=1",
          },
          {
            title: "Data, backups and audit",
            text: "CSV exports of activity, people, projects and tasks, the audit log, and backups you can take or download.",
            desktop: "images/gallery/handlemydesk-data.webp",
            mobile: "images/gallery/handlemydesk-mobile-data.webp",
            url: "https://handlemydesk.vercel.app/admin?demo=1",
          },
        ],
      },
      {
        feature: "Sign-in and the owner console",
        screens: [
          {
            title: "Sign in",
            text: "Email and password, remember my email, forgot password by email, and Try the demo. Each browser tab keeps its own sign-in.",
            desktop: "images/gallery/handlemydesk-signin.webp",
            mobile: "images/gallery/handlemydesk-mobile-signin.webp",
            url: "https://handlemydesk.vercel.app/?demo=1",
          },
          {
            title: "Owner console",
            text: "The owner of the installation sees every office with its people, projects and open problems, and can add, pause or open one.",
            desktop: "images/gallery/handlemydesk-owner.webp",
            mobile: "images/gallery/handlemydesk-mobile-owner.webp",
            url: "https://handlemydesk.vercel.app/?demo=1",
          },
          {
            title: "Problem reports",
            text: "Report a problem from inside any office arrives here as a thread the owner answers.",
            desktop: "images/gallery/handlemydesk-problems.webp",
            mobile: "images/gallery/handlemydesk-mobile-problems.webp",
            url: "https://handlemydesk.vercel.app/?demo=1",
          },
          {
            title: "Owner log",
            text: "A record of what owners did: offices added, renamed, paused or opened as support, password resets and replies.",
            desktop: "images/gallery/handlemydesk-ownerlog.webp",
            mobile: "images/gallery/handlemydesk-mobile-ownerlog.webp",
            url: "https://handlemydesk.vercel.app/?demo=1",
          },
          {
            title: "Dark theme",
            text: "Every screen has a matching dark theme, chosen per device and applied before the first paint so it never flashes.",
            desktop: "images/gallery/handlemydesk-dark.webp",
            mobile: "images/gallery/handlemydesk-mobile-dark.webp",
            url: "https://handlemydesk.vercel.app/p/prj-1?demo=1",
          },
        ],
      },
    ],
    summary:
      "An office workspace I designed and built on my own: projects, tasks, clients, team chat and direct messages in one app, with live updates and phone notifications. One installation runs many offices, each with its own people and data.",
    body: [
      "HandleMyDesk is meant to stay open all day in an office, on a desktop, a tablet or a phone. Projects are listed in the sidebar, and each one opens into its own workspace: overview, tasks, board, calendar, milestones, deliverables, files, notes, links, chat, team, activity and settings, plus a client summary to print or save as a PDF. Around that sit a home page for the day, My tasks, notifications, quick search, a client directory, a team directory with profiles, and direct messages with file sharing.",
      "One installation serves many offices. Each office only ever sees its own people and work, sets its own logo and colour, and gets its own sign-in link. The owner of the installation has a separate console to add, pause or open an office and to answer problem reports. Inside an office there are three roles (admin, project manager, member). Admins add people with a temporary password that each person replaces at first sign-in, and offices can also sign in through their company's identity provider with OpenID Connect.",
      "The server is Express 5 with TypeScript, about 110 API endpoints, on SQLite through Node's built-in node:sqlite. Changes reach everyone's screen live over a Server-Sent Events stream, and the app can be installed on a phone and send push notifications through Web Push. Schema changes run as versioned migrations with a backup taken before each one, plus daily backups. On hosts without a disk, a copy of the data is kept in Postgres on Neon and loaded back at start-up. 109 Vitest and Supertest tests cover the API and the main workflows.",
      "Anyone can try it: the live demo opens a separate demo office as its administrator, with no account needed. It runs on the same code as real offices, with uploads turned off, and goes back to its sample data every six hours.",
    ],
    features: [
      "A workspace for every project: overview, tasks, Kanban board, calendar, milestones, deliverables, files, notes, links, chat, team, activity and settings",
      "Tasks with assignees, due dates, priorities, checklists, tags, comments and @mentions",
      "Live updates over Server-Sent Events, in-app notifications and phone push notifications (Web Push)",
      "Project chat and direct messages with a rich text editor, Markdown and file sharing up to 25 MB",
      "Quick search (Ctrl K), keyboard shortcuts, project templates, client summary PDFs and CSV exports",
      "Many offices on one installation, each with its own data, branding and sign-in link, plus an owner console with problem reports and a log",
      "Roles, revocable JWT sessions kept per browser tab, bcrypt passwords, email password reset and rate-limited sign-in",
      "Company single sign-on through any OpenID Connect provider, such as Microsoft Entra ID, Google Workspace or Okta",
      "Versioned migrations, automatic backups, an audit log and an optional Postgres copy on Neon",
      "A public demo office that resets itself, with uploads and problem reports turned off",
      "Installable on phones, light and dark themes, and layouts designed for phone, tablet and desktop",
      "Security headers with helmet, a strict Content Security Policy and request IDs in the logs",
    ],
    stack: [
      "React 19",
      "TypeScript",
      "Node.js",
      "Express 5",
      "SQLite",
      "PostgreSQL",
      "JWT",
      "bcrypt",
      "Tailwind CSS",
      "Vite",
      "Vitest",
      "Supertest",
      "Web Push",
      "Vercel",
      "Render",
    ],
    // "How it's built": the path of one request, top to bottom (from the HandleMyDesk source).
    build: [
      {
        layer: "Browser",
        name: "React 19 app",
        text: "Installable on phones. Keeps one sign-in per tab and listens on a live stream for changes.",
      },
      {
        layer: "Gate",
        name: "Express 5 API",
        text: "helmet headers, a strict Content Security Policy, rate limits on sign-in, and a JWT check on every request.",
      },
      {
        layer: "Office",
        name: "Request runs inside one office",
        text: "AsyncLocalStorage carries the office through the whole request, so every query goes to that office alone.",
      },
      {
        layer: "Data",
        name: "One SQLite file per office",
        text: "Each office has its own database, uploads and backups, read and written through Node's built-in node:sqlite.",
      },
      {
        layer: "Copy",
        name: "Postgres on Neon",
        text: "On hosts without a disk, every change is copied to Postgres about a second later and loaded back at start-up.",
      },
    ],
    buildNote: "Changes go back out over Server-Sent Events to everyone in the same office, and as Web Push to phones that are closed.",
    // "Problems I had to solve": real problems from building it, each with what I did.
    problems: [
      {
        title: "Keeping offices apart",
        text: "Many companies share one server, so a missing filter in one query could show one office another's work. Instead of adding an office column to every table, each office gets its own SQLite file, and the request's office is fixed when it comes in. Live streams are keyed by office and person, because the same user id can exist in two offices. In strict mode, any data access that doesn't know its office is refused, and tests check that it is.",
      },
      {
        title: "A server that forgets everything on restart",
        text: "Render's free plan has no disk, so each deploy started with an empty folder. The server still works on its local SQLite files, but copies every changed row and file to Postgres, rebuilds the folder from there when it starts empty, and sends the last changes when it is told to shut down. If the local folder holds data from a different installation, it refuses to start rather than overwrite the copy.",
      },
      {
        title: "Signing someone out everywhere, right now",
        text: "A JWT stays valid until it expires, and an open live stream never asks again. Each account has a session version: changing a password or pressing Sign out everywhere bumps it, which rejects every older token and closes that person's open streams. Tabs with a valid session reconnect on their own.",
      },
    ],
    // Shown in the side panel, under its own label.
    results: {
      label: "Tests",
      source: "Vitest and Supertest suite in the repository",
      verb: "all passing,",
      measured: "Dec 2026",
      items: [
        ["Automated tests", "109"],
        ["Test files", "10"],
        ["API endpoints", "about 110"],
      ],
    },
    language: "TypeScript",
    github: "https://github.com/Vyom1912/HandleMyDesk",
    live: "https://handlemydesk.vercel.app/?demo=1",
    host: "Vercel and Render",
    note: "Open live site starts the demo office: sample data, no account needed, resets every six hours.",
  },
  {
    slug: "makewell",
    title: "Makewell Agri Equipments",
    kind: "Company website (React)",
    type: "client",
    image: "images/gallery/makewell-home.webp",
    showcase: [
      {
        feature: "Company",
        screens: [
          {
            title: "Home",
            text: "A dark hero with a forged tool, the company's key numbers and two routes in: send your own design, or browse the 121 catalogue models.",
            desktop: "images/gallery/makewell-home.webp",
            mobile: "images/gallery/makewell-mobile-home.webp",
            url: "https://www.makewellagriequipments.com/",
          },
          {
            title: "About",
            text: "The family business's story since 1996, from its forge in Vaktapur, Himatnagar.",
            desktop: "images/gallery/makewell-about.webp",
            mobile: "images/gallery/makewell-mobile-about.webp",
            url: "https://www.makewellagriequipments.com/about",
          },
          {
            title: "Manufacturing",
            text: "The six steps every tool goes through, from steel selection and drop forging to QC and packing.",
            desktop: "images/gallery/makewell-company.webp",
            mobile: "images/gallery/makewell-mobile-company.webp",
            url: "https://www.makewellagriequipments.com/company",
          },
          {
            title: "Export",
            text: "50+ countries grouped by region, and the export documents and freight options the company handles.",
            desktop: "images/gallery/makewell-export.webp",
            mobile: "images/gallery/makewell-mobile-export.webp",
            url: "https://www.makewellagriequipments.com/export",
          },
        ],
      },
      {
        feature: "Catalogue",
        screens: [
          {
            title: "Product catalogue",
            text: "121 models in seven tool families: search by name or MW number, filter chips with counts, and the PDF catalogue.",
            desktop: "images/gallery/makewell-products.webp",
            mobile: "images/gallery/makewell-mobile-products.webp",
            url: "https://www.makewellagriequipments.com/products",
          },
          {
            title: "Category pages",
            text: "Each tool family has its own page with a description, key specs and its full range.",
            desktop: "images/gallery/makewell-category.webp",
            mobile: "images/gallery/makewell-mobile-category.webp",
            url: "https://www.makewellagriequipments.com/products/shovels",
          },
          {
            title: "Product details",
            text: "Model number, specs and a note that every detail can be changed, with buttons to get a quote or ask on WhatsApp.",
            desktop: "images/gallery/makewell-product.webp",
            mobile: "images/gallery/makewell-mobile-product.webp",
            url: "https://www.makewellagriequipments.com/products/axes-hatchets/forged-hatchet-p17",
          },
        ],
      },
      {
        feature: "Ordering",
        screens: [
          {
            title: "Custom & OEM",
            text: "What a buyer can change (shape, size, steel, handle, finish, branding), what to send, and a sample before bulk production.",
            desktop: "images/gallery/makewell-custom-oem.webp",
            mobile: "images/gallery/makewell-mobile-custom-oem.webp",
            url: "https://www.makewellagriequipments.com/custom-oem",
          },
          {
            title: "How to order",
            text: "Two ways to order, from the catalogue or to your own design, and the steps and terms that follow.",
            desktop: "images/gallery/makewell-how-to-order.webp",
            mobile: "images/gallery/makewell-mobile-how-to-order.webp",
            url: "https://www.makewellagriequipments.com/how-to-order",
          },
          {
            title: "Quote form",
            text: "Fill it in once, then send by email through Web3Forms or open WhatsApp with the whole enquiry already typed.",
            desktop: "images/gallery/makewell-contact.webp",
            mobile: "images/gallery/makewell-mobile-contact.webp",
            url: "https://www.makewellagriequipments.com/contact",
          },
        ],
      },
    ],
    summary:
      "A fast, prerendered website for a forged hand tool maker and exporter, with a 121-model catalogue, custom and OEM ordering, and quotes by email or WhatsApp.",
    body: [
      "Makewell Agri Equipments forges agricultural and garden hand tools in Gujarat and exports them worldwide. I built its website in React and later redesigned it: a dark, product-first look, a catalogue of 121 models in seven tool families with a page for every family and every product, and new Custom & OEM and How to Order pages for importers and dealers.",
      "Every page is prerendered at build time, so it loads as plain HTML and search engines see its own title, description, share image and structured data (products, FAQs, breadcrumbs, the business). Pages are split into their own chunks, product photos come in several sizes, and the sitemap lists the images. The quote form sends by email through Web3Forms or opens WhatsApp with the enquiry filled in. A cookie banner keeps analytics and the map off until the visitor allows them. I also bought and set up the company's domain and host it on Vercel, deployed from GitHub.",
    ],
    features: [
      "Catalogue of 121 models with search by name or model number, filters by tool family and a PDF catalogue",
      "A page for each tool family and each product, with specs and quote and WhatsApp buttons",
      "Custom & OEM and How to Order pages for importers and dealers",
      "Quote form that sends by email (Web3Forms) or WhatsApp, picks the dialling code from the country and has a spam trap",
      "Prerendered pages with per-page SEO, share images and structured data, plus an image sitemap",
      "Cookie consent that keeps Google Analytics and Google Maps off until allowed, with Privacy and Terms pages",
      "Mobile layout with a slide-in menu and a sticky WhatsApp and quote bar",
      "Custom domain on Vercel with continuous deployment from GitHub",
    ],
    stack: [
      "React",
      "React Router",
      "Vite",
      "JavaScript",
      "CSS3",
      "Web3Forms",
      "WhatsApp",
      "Vercel",
    ],
    github: "",
    live: "https://www.makewellagriequipments.com/",
    host: "Vercel (custom domain)",
    note: "Client project, so the source code is private.",
    // Optional, hidden until filled. Use only real, measured numbers and real words:
    // results: {
    //   source: "PageSpeed Insights, mobile",            // where the numbers come from
    //   link: "https://pagespeed.web.dev/analysis?url=https://www.makewellagriequipments.com/",
    //   measured: "Dec 2026",                             // when you ran it
    //   items: [["Performance", "–"], ["Accessibility", "–"], ["Best practices", "–"], ["SEO", "–"]],
    // },
    // quote: { text: "Their words, with their permission.", name: "Name", role: "Owner, Makewell Agri Equipments" },
  },
  {
    slug: "rakhi-store",
    title: "The Maroons: A Rakhi Store",
    kind: "Store for a home business (React)",
    type: "client",
    image: "images/rakhi-store.webp",
    showcase: [
      {
        feature: "Shop",
        screens: [
          {
            title: "Shop",
            text: "69 handmade designs in four types, with a sticky type slider and buy bar on phones.",
            desktop: "images/gallery/rakhi-store-home.webp",
            mobile: "images/gallery/rakhi-store-mobile-home.webp",
            url: "https://vyom1912.github.io/A-Rakhi-Store/",
          },
          {
            title: "Shop by type",
            text: "Each type has its own page, sortable by price, with add to cart right on the card.",
            desktop: "images/gallery/rakhi-store-category.webp",
            mobile: "images/gallery/rakhi-store-mobile-category.webp",
            url: "https://vyom1912.github.io/A-Rakhi-Store/swastik-design",
          },
          {
            title: "Product page",
            text: "Tap-to-zoom photo, quantity, and a shortcut to order the same design with a name.",
            desktop: "images/gallery/rakhi-store-product.webp",
            mobile: "images/gallery/rakhi-store-mobile-product.webp",
            url: "https://vyom1912.github.io/A-Rakhi-Store/product/1",
          },
        ],
      },
      {
        feature: "Custom name rakhi",
        screens: [
          {
            title: "Names to weave",
            text: "Add as many names as you need, each with an optional spelling note and its own quantity.",
            desktop: "images/gallery/rakhi-store-custom-rakhi.webp",
            mobile: "images/gallery/rakhi-store-mobile-custom-rakhi.webp",
            url: "https://vyom1912.github.io/A-Rakhi-Store/custom-rakhi",
          },
          {
            title: "Live bead preview",
            text: "Each name is drawn letter by letter as beads on the maroon thread while you type, then you pick a bead colour from photos of the real beads.",
            desktop: "images/gallery/rakhi-store-custom-preview.webp",
            mobile: "images/gallery/rakhi-store-mobile-custom-preview.webp",
            url: "https://vyom1912.github.io/A-Rakhi-Store/custom-rakhi",
          },
        ],
      },
      {
        feature: "Ordering",
        screens: [
          {
            title: "Cart",
            text: "Ready-made and custom rakhis share one cart, saved in localStorage, next to the order summary and pickup details.",
            desktop: "images/gallery/rakhi-store-cart.webp",
            mobile: "images/gallery/rakhi-store-mobile-cart.webp",
            url: "https://vyom1912.github.io/A-Rakhi-Store/cart",
          },
          {
            title: "How to order",
            text: "The WhatsApp ordering flow, explained with chat bubbles from sending the order to pickup.",
            desktop: "images/gallery/rakhi-store-how-to-order.webp",
            mobile: "images/gallery/rakhi-store-mobile-how-to-order.webp",
            url: "https://vyom1912.github.io/A-Rakhi-Store/how-to-order",
          },
          {
            title: "Order terms",
            text: "Making time, cancellations, pickup and spelling. Customers agree before the order is sent, and the agreement goes into the WhatsApp message.",
            desktop: "images/gallery/rakhi-store-terms.webp",
            mobile: "images/gallery/rakhi-store-mobile-terms.webp",
            url: "https://vyom1912.github.io/A-Rakhi-Store/terms",
          },
          {
            title: "Contact",
            text: "The contact form also sends its message on WhatsApp, where the business already answers.",
            desktop: "images/gallery/rakhi-store-contact.webp",
            mobile: "images/gallery/rakhi-store-mobile-contact.webp",
            url: "https://vyom1912.github.io/A-Rakhi-Store/contact",
          },
        ],
      },
    ],
    summary:
      "A mobile-first online store for a real home business selling handmade rakhis, with custom name rakhis and one-tap ordering on WhatsApp.",
    body: [
      "This is a live store for a small home business in Himatnagar that makes handmade Jeco Moti rakhis. Customers browse 69 designs in four types, add them to a cart and send the whole order to the owner on WhatsApp in one tap. There is no server and no online payment: the order arrives as a ready-written WhatsApp message, which is how the business already works.",
      "Customers can also design a custom name rakhi. They add as many names as they need, see each name drawn letter by letter as beads on the maroon thread, and pick a bead colour from close-up photos of the real beads. Custom and ready-made rakhis share one cart and one order message.",
      "The site also protects the business. An Order Terms page covers making time, cancellations, pickup and spelling, and customers have to agree before the order is sent; the agreement is written into the WhatsApp message itself. The cart is kept in React Context and saved to localStorage, the order message is built by one function that has unit tests, and the 69 product photos were cropped and compressed from about 180 MB to about 2 MB.",
    ],
    features: [
      "Whole cart sent as a ready-written WhatsApp order in one tap",
      "Custom name rakhis with a live bead preview and real bead-colour photos",
      "Order Terms page, with the customer's agreement recorded in every order",
      "Spelling confirmation and an English-only check for custom names",
      "Mobile-first layout with a slide-in menu and a sticky buy bar",
      "Clean URLs on GitHub Pages through a 404 redirect",
      "Unit tests for the cart, the terms check and the order message (Jest + React Testing Library)",
    ],
    stack: [
      "React 19",
      "React Router 7",
      "Context API",
      "localStorage",
      "WhatsApp click-to-chat",
      "CSS3",
      "Jest",
      "React Testing Library",
    ],
    github: "",
    live: "https://vyom1912.github.io/A-Rakhi-Store/",
    host: "GitHub Pages",
    note: "Client project, so the source code is private.",
  },
  {
    slug: "publishpro",
    title: "PublishPro",
    kind: "MERN blogging platform",
    image: "images/publishpro.webp",
    type: "fullstack",
    showcase: [
      {
        feature: "Reading and search",
        screens: [
          {
            title: "The feed",
            text: "Paginated on the server and trimmed to the fields a card needs, which took the response from 36 KB to 1.3 KB.",
            desktop: "images/gallery/publishpro-home.webp",
            mobile: "images/gallery/publishpro-mobile-home.webp",
            url: "https://publishpro-a-blogging-platform.onrender.com/",
          },
          {
            title: "Reading a post",
            text: "Author, tags, likes, saves, shares and a view count that counts each signed-in reader once. Article HTML is sanitised with DOMPurify first.",
            desktop: "images/gallery/publishpro-post.webp",
            mobile: "images/gallery/publishpro-mobile-post.webp",
            url: "https://publishpro-a-blogging-platform.onrender.com/blog/6a4143fee4e032aa7031f3d6",
          },
          {
            title: "Comments",
            text: "Signed-in readers comment under every post. Visitors can read the thread and get a prompt to log in to join it.",
            desktop: "images/gallery/publishpro-comments.webp",
            mobile: "images/gallery/publishpro-mobile-comments.webp",
            url: "https://publishpro-a-blogging-platform.onrender.com/blog/6a4143fee4e032aa7031f3d6",
          },
          {
            title: "Author pages",
            text: "Every writer has a page with their bio, latest posts and totals for blogs, likes, views and saves, worked out by an aggregation pipeline.",
            desktop: "images/gallery/publishpro-author.webp",
            mobile: "images/gallery/publishpro-mobile-author.webp",
            url: "https://publishpro-a-blogging-platform.onrender.com/author/6a23c0a7c292066495e7ea77",
          },
          {
            title: "Search",
            text: "Matches titles, tags, categories and author names, with the input escaped before it reaches a regex.",
            desktop: "images/gallery/publishpro-search.webp",
            mobile: "images/gallery/publishpro-mobile-search.webp",
            url: "https://publishpro-a-blogging-platform.onrender.com/",
          },
        ],
      },
      {
        feature: "Accounts",
        screens: [
          {
            title: "Sign up",
            text: "Name, email and a password of at least 8 characters, hashed with bcrypt before it is stored.",
            desktop: "images/gallery/publishpro-signup.webp",
            mobile: "images/gallery/publishpro-mobile-signup.webp",
            url: "https://publishpro-a-blogging-platform.onrender.com/signup",
          },
          {
            title: "Log in",
            text: "JWT access and refresh tokens in httpOnly cookies, each tied to a session that can be revoked, including from every device at once.",
            desktop: "images/gallery/publishpro-login.webp",
            mobile: "images/gallery/publishpro-mobile-login.webp",
            url: "https://publishpro-a-blogging-platform.onrender.com/login",
          },
          {
            title: "Forgot password",
            text: "Emails a reset link through Resend. The link works once and expires after 15 minutes.",
            desktop: "images/gallery/publishpro-forgot-password.webp",
            mobile: "images/gallery/publishpro-mobile-forgot-password.webp",
            url: "https://publishpro-a-blogging-platform.onrender.com/forgot-password",
          },
        ],
      },
    ],
    summary:
      "A blogging platform where people write, publish and discuss articles, with cookie-based login, a rich text editor, image uploads, likes, bookmarks and comments.",
    body: [
      "PublishPro is a complete blogging platform on the MERN stack. Anyone can browse and search articles. Signed-in users write posts in a rich text editor, upload a cover image, pick one of 42 categories and add tags. Readers can like, save and share posts, comment, and open an author's page to see their bio, stats and everything they have published.",
      'Security was a main focus. Login uses a short-lived JWT access token and a 7-day refresh token, both in httpOnly cookies. Every refresh token is tied to a session record in MongoDB, so logging out, "log out of all devices" and changing a password all revoke sessions. On the client, an Axios interceptor refreshes an expired token and replays the requests that failed in the meantime, so nobody gets logged out halfway through writing.',
      "The REST API runs on Express 5 and Mongoose. Likes, bookmarks and view counts use atomic MongoDB updates, author stats come from an aggregation pipeline, and article HTML is sanitised with DOMPurify before it is shown. Server-side pagination and field projection cut the home feed response from 36 KB to 1.3 KB, and route-level code splitting made the main JS bundle about 29% smaller.",
    ],
    features: [
      "Write, edit and delete posts in TinyMCE, with cover images, categories and tags",
      "JWT access and refresh tokens in httpOnly cookies, with sessions that can be revoked",
      "Forgot and reset password by email, change password, log out of all devices",
      "Likes, bookmarks, comments and view counts (each signed-in reader counted once)",
      "Author pages and a profile dashboard with stats from an aggregation pipeline",
      "Search across titles, tags, categories and authors, with server-side pagination",
      "Role-based admin API for users, blogs and site stats",
      "Images streamed to Cloudinary through Multer and served as WebP/AVIF thumbnails",
      "Mobile-first layout checked at phone, tablet and desktop widths",
    ],
    stack: [
      "React 19",
      "React Router 7",
      "Node.js",
      "Express 5",
      "MongoDB",
      "Mongoose",
      "JWT",
      "bcrypt",
      "Cloudinary",
      "Multer",
      "TinyMCE",
      "DOMPurify",
      "Resend",
      "Vite",
    ],
    github: "https://github.com/Vyom1912/PublishPro-A-Blogging-Platform",
    live: "https://publishpro-a-blogging-platform.onrender.com/",
    host: "Render",
  },
  {
    slug: "url-shortener",
    title: "URL Shortener",
    kind: "Node.js and MongoDB web app",
    image: "images/url-shortener.webp",
    type: "fullstack",
    showcase: [
      {
        feature: "Links",
        screens: [
          {
            title: "Your links",
            text: "Create links with a custom or random code, then copy, share, edit, delete and search them. Every link shows its clicks.",
            desktop: "images/gallery/url-shortener-dashboard.webp",
            mobile: "images/gallery/url-shortener-mobile-dashboard.webp",
            url: "https://urlshortener-1osn.onrender.com/login",
          },
          {
            title: "Missing links",
            text: "A short code that does not exist, or a link that was deleted, opens a clear 404 page instead of an error.",
            desktop: "images/gallery/url-shortener-not-found.webp",
            mobile: "images/gallery/url-shortener-mobile-not-found.webp",
            url: "https://urlshortener-1osn.onrender.com/vyom/this-link-does-not-exist",
          },
        ],
      },
      {
        feature: "Accounts",
        screens: [
          {
            title: "Create an account",
            text: "New accounts verify their email with an 8-digit code or a link before they can log in.",
            desktop: "images/gallery/url-shortener-register.webp",
            mobile: "images/gallery/url-shortener-mobile-register.webp",
            url: "https://urlshortener-1osn.onrender.com/register",
          },
          {
            title: "Log in",
            text: "Passwords are hashed with Argon2 and sessions live in MongoDB, so logging out really ends them.",
            desktop: "images/gallery/url-shortener-login.webp",
            mobile: "images/gallery/url-shortener-mobile-login.webp",
            url: "https://urlshortener-1osn.onrender.com/login",
          },
          {
            title: "Forgot password",
            text: "Sends a single-use reset link that expires after 15 minutes and is stored only as a SHA-256 hash.",
            desktop: "images/gallery/url-shortener-reset-password.webp",
            mobile: "images/gallery/url-shortener-mobile-reset-password.webp",
            url: "https://urlshortener-1osn.onrender.com/reset-password",
          },
        ],
      },
    ],
    summary:
      "A link shortener where every user gets their own link space, with custom short codes, click tracking, cookie-based login and email verification.",
    body: [
      'Paste a long URL, optionally pick a short code like "portfolio", and get a link such as yoursite.com/vyom/portfolio. From the dashboard you can copy a link in one tap, share it through the phone\'s share sheet, edit where it points, delete it and search your links. Every visit is counted, so each link shows its clicks.',
      "Each user has their own namespace. Links are built from a username plus a code, so two people can both own /gh and each one opens the right page. A compound MongoDB index keeps codes unique per user, and the live database was moved over from the old site-wide index on startup without breaking links that were already shared.",
      "Login uses JWT access and refresh tokens in httpOnly cookies backed by MongoDB sessions, and passwords are hashed with Argon2. New accounts verify their email with a code or a link, and password reset links are single-use, expire after 15 minutes and are stored only as SHA-256 hashes. The server follows an MVC layout with Zod validators, and it can also run on Vercel as a serverless Express app.",
    ],
    features: [
      "Create, edit, delete and search short links, with custom or random codes",
      "Per-user namespaces (/username/code), so two users can use the same code",
      "Click tracking per link and total clicks on the profile",
      "One-tap copy and the native Web Share API on phones",
      "Argon2 hashing, email verification and a forgot/reset password flow",
      "Ownership checks on every link action, and only http/https URLs allowed",
      "Zod validation on every form, with friendly error messages",
      "HTML emails built with MJML and sent through Resend",
      "Mobile-first EJS views with a bottom tab bar and automatic dark mode",
    ],
    stack: [
      "Node.js",
      "Express 5",
      "MongoDB",
      "Mongoose",
      "EJS",
      "MVC",
      "JWT",
      "Argon2",
      "Zod",
      "Resend",
      "MJML",
    ],
    github: "https://github.com/Vyom1912/urlShortener",
    live: "https://urlshortener-1osn.onrender.com/",
    host: "Render",
  },
  {
    slug: "foodzing",
    title: "FoodZing",
    kind: "React and Firebase food ordering app",
    image: "images/foodzing.webp",
    type: "fullstack",
    showcase: [
      {
        feature: "Browse",
        screens: [
          {
            title: "Home",
            text: "A hero with a call to action, and a navbar that greets you by name once you sign in.",
            desktop: "images/gallery/foodzing-home.webp",
            mobile: "images/gallery/foodzing-mobile-home.webp",
            url: "https://vyom1912.github.io/FoodZing-A-Food-Ordering-Website/",
          },
          {
            title: "Why FoodZing",
            text: "Ordering, delivery and quality at a glance, followed by a short story about the restaurant.",
            desktop: "images/gallery/foodzing-why.webp",
            mobile: "images/gallery/foodzing-mobile-why.webp",
            url: "https://vyom1912.github.io/FoodZing-A-Food-Ordering-Website/",
          },
          {
            title: "Menu categories",
            text: "One tap on a category filters the 36 dishes.",
            desktop: "images/gallery/foodzing-menu.webp",
            mobile: "images/gallery/foodzing-mobile-menu.webp",
            url: "https://vyom1912.github.io/FoodZing-A-Food-Ordering-Website/",
          },
          {
            title: "Dishes",
            text: "Add to cart straight from a dish card, with plus and minus controls for the quantity.",
            desktop: "images/gallery/foodzing-dishes.webp",
            mobile: "images/gallery/foodzing-mobile-dishes.webp",
            url: "https://vyom1912.github.io/FoodZing-A-Food-Ordering-Website/",
          },
        ],
      },
      {
        feature: "Order and contact",
        screens: [
          {
            title: "Cart",
            text: "An itemised bill with subtotal, delivery fee and total, followed by a validated delivery form.",
            desktop: "images/gallery/foodzing-cart.webp",
            mobile: "images/gallery/foodzing-mobile-cart.webp",
            url: "https://vyom1912.github.io/FoodZing-A-Food-Ordering-Website/#/cart",
          },
          {
            title: "Contact form",
            text: "Messages from this form are saved to Firebase Realtime Database.",
            desktop: "images/gallery/foodzing-contact.webp",
            mobile: "images/gallery/foodzing-mobile-contact.webp",
            url: "https://vyom1912.github.io/FoodZing-A-Food-Ordering-Website/",
          },
        ],
      },
    ],
    summary:
      "A responsive food ordering site with Firebase sign-in, a category-filtered menu, a live cart and a full checkout flow.",
    body: [
      "FoodZing is a food ordering website built with React during my internship at The One Web Technology. Visitors browse 36 dishes across 8 categories, such as Salad, Rolls, Desserts and Pasta, and filter the menu with one tap. Dishes go into the cart straight from the menu card, with plus and minus controls that update the quantity and total right away.",
      "Users sign up or log in through Firebase Authentication, and the navbar greets them by name. The cart shows an itemised bill with subtotal, delivery fee and total, followed by a validated delivery form. Messages from the contact form are saved to Firebase Realtime Database.",
      "Cart state lives in a React Context so every component reads it from one place, and auth state is tracked once at the app level. The site uses HashRouter so it runs on GitHub Pages without server rewrites, plus a small custom hook for smooth scrolling to sections from any route.",
    ],
    features: [
      "Category filter across 36 dishes in 8 categories",
      "Add to cart with live quantity controls and a running total",
      "Sign up and login with Firebase Authentication",
      "Itemised cart and a validated checkout form",
      "Contact form that writes to Firebase Realtime Database",
      "Responsive layout with a mobile hamburger menu",
    ],
    stack: [
      "React 19",
      "React Router",
      "Context API",
      "Firebase Auth",
      "Firebase Realtime Database",
      "CSS3",
    ],
    github: "https://github.com/Vyom1912/FoodZing-A-Food-Ordering-Website",
    live: "https://vyom1912.github.io/FoodZing-A-Food-Ordering-Website/",
    host: "GitHub Pages",
  },
];

export const experience = [
  {
    role: "Web Developer Intern",
    org: "Blue Nova Tech",
    when: "Sep 2026 to present",
    // Client and project names are left out on purpose (company policy).
    summary:
      "Building and shipping live projects for the company's clients as part of the development team: seven client websites and the company's own site so far, and full stack web apps.",
    points: [
      "Built responsive, multi-page websites for clients in manufacturing, hardware, lighting, bathroom fittings, elevators, healthcare and agriculture, with React, React Router and Vite, some styled with Tailwind CSS.",
      "Made those sites fast and findable: pages prerendered at build time, per-page meta tags and share images, JSON-LD structured data, sitemaps and resized WebP images, checked with Lighthouse on desktop and mobile.",
      "Added the features the businesses asked for, such as product catalogues, enquiry forms that send to WhatsApp or email, and an appointment booking flow with its own API for a healthcare client.",
      "Working on full stack apps: React front ends and Node.js APIs, with Prisma or Drizzle on PostgreSQL, or Express with MongoDB, and request data validated with Zod.",
      "Built sign-in and account security in those apps: Google sign-in, email codes, two-factor authentication with authenticator apps, hashed passwords, JWT cookies and rate limiting.",
      "Wrote API tests with Vitest, turned client requirement documents into pages, and deployed preview builds for review.",
    ],
    stack: [
      "React",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "MongoDB",
      "Tailwind CSS",
      "Vitest",
    ],
    note: "Client and project names are not shared because of company policy.",
  },
  {
    role: "React.js Developer Intern",
    org: "The One Web Technology",
    place: "Vadodara",
    when: "Jan 2024 to Apr 2024",
    points: [
      "Built FoodZing, a responsive food ordering web app, with React and Firebase: authentication, a real time database and a mobile-first UI.",
      "Structured the UI as reusable components to cut duplicated code across pages.",
      "Tested across desktop and mobile browsers and fixed the layout and performance issues that came up.",
    ],
  },
];

// "Now" on the About page: what I am doing at the moment. Change the date whenever you edit it;
// leave items empty to hide the section. Good things to add: what you are learning, what you build next.
export const now = {
  updated: "Dec 2026",
  items: [
    "Adding to HandleMyDesk and keeping its live demo running.",
    "Finishing my M.E. in Computer Engineering at LDRP-ITR, due in 2027.",
  ],
};

export const education = [
  {
    degree: "M.E. in Computer Engineering",
    school: "LDRP Institute of Technology and Research",
    when: "2025 to 2027",
    note: "CGPA 9.15, in progress",
  },
  {
    degree: "B.E. in Computer Engineering",
    school: "Gujarat Technological University (GECM)",
    when: "2020 to 2024",
    note: "CGPA 7.91",
  },
];

// Grouped by what the projects on this site (HandleMyDesk included) and the Blue Nova Tech internship actually use.
export const skills = [
  {
    group: "Frontend",
    items: [
      "React",
      "React Router",
      "JavaScript (ES6+)",
      "TypeScript",
      "HTML5",
      "CSS",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    group: "Backend",
    items: [
      "Node.js",
      "Express",
      "TypeScript",
      "REST APIs",
      "Server-Sent Events",
      "Web Push",
      "EJS",
      "Zod",
    ],
  },
  {
    group: "Auth and security",
    items: [
      "JWT",
      "httpOnly cookies",
      "bcrypt and Argon2",
      "Google sign-in",
      "Two-factor auth (TOTP)",
      "Rate limiting",
      "DOMPurify",
    ],
  },
  {
    group: "Data",
    items: [
      "MongoDB",
      "Mongoose",
      "PostgreSQL",
      "SQLite",
      "MySQL",
      "Prisma",
      "Drizzle ORM",
      "Firebase",
    ],
  },
  {
    group: "SEO and performance",
    items: [
      "Prerendering",
      "Structured data (JSON-LD)",
      "Sitemaps",
      "Image optimisation",
      "Lighthouse",
    ],
  },
  {
    group: "Testing, tools and hosting",
    items: [
      "Vitest",
      "Supertest",
      "Git",
      "GitHub",
      "Postman",
      "Vite",
      "Cloudinary",
      "Render",
      "Vercel",
      "Figma",
      "Canva",
    ],
  },
];

// Title and description for every prerendered page. Keep descriptions under ~160 characters.
export const pages = {
  "/": {
    title: "Vyom Patel (Vyom1912) | Full Stack Developer, Himatnagar",
    description:
      "Vyom Patel is a full stack developer from Himatnagar, Gujarat, building web apps with React, TypeScript, Node.js, MongoDB and SQLite. Projects, resume.",
  },
  "/work": {
    title: "Work by Vyom Patel | HandleMyDesk, Client Websites, Full Stack Apps",
    description:
      "HandleMyDesk, an office workspace Vyom Patel built, plus websites for Himatnagar businesses (Makewell, The Maroons) and apps like PublishPro and FoodZing.",
  },
  "/about": {
    title: "About Vyom Patel | Web Developer from Himatnagar, Gujarat",
    description:
      "About Vyom Patel from Himatnagar, Gujarat: web developer intern at Blue Nova Tech, M.E. student at LDRP-ITR, React, TypeScript and Node.js.",
  },
  "/contact": {
    title: "Contact Vyom Patel | Web Developer in Himatnagar, Gujarat",
    description:
      "Contact Vyom Patel, a web developer in Himatnagar, Gujarat, about full stack roles or a website for your business. Email, LinkedIn, GitHub.",
  },
  "/privacy": {
    title: "Privacy Policy | Vyom Patel",
    description:
      "How this portfolio site handles your data: no cookies, no tracking, and what happens when you use the contact form.",
  },
  "/terms": {
    title: "Terms and Conditions | Vyom Patel",
    description:
      "Terms for using vyom1912.github.io/Portfolio-Vyom, the portfolio of Vyom Patel.",
  },
};

// Search results show about 155 characters, so longer text is cut at a word.
const clip = (t, max = 155) =>
  t.length <= max
    ? t
    : t.slice(0, t.lastIndexOf(" ", max - 1)).replace(/[,.;:]$/, "") + "…";

for (const p of projects) {
  pages[`/work/${p.slug}`] = {
    title: `${p.title}, ${p.kind} | Vyom Patel`,
    description: clip(
      p.summary.length <= 140 ? `${p.summary} By Vyom Patel.` : p.summary,
    ),
    image: p.image,
  };
}

// Pages that exist but stay out of the sitemap and search results.
export const hiddenPages = {
  "/archive": {
    title: "All projects (archive) | Vyom Patel",
    description:
      "Every project by Vyom Patel, including small JavaScript exercises and design work.",
  },
};

export const notFoundMeta = {
  title: "Page not found | Vyom Patel",
  description: "This page does not exist on Vyom Patel's portfolio.",
};
