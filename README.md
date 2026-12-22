SeaLink
Ship. Connect. Deliver.
SeaLink is a web platform that connects manufacturing, export, and import companies in Egypt with customs-clearance offices, shipping agencies, and port management — in one place.
Instead of coordinating a shipment across phone calls, messages, and paperwork with several different parties, a company can find a clearance office, request a quote, create a shipment, upload its documents, pay, and track the shipment through every stage, while brokers, agencies, and port staff each work from their own dashboard.
The problem
Moving goods through Egyptian ports involves at least four parties: the company shipping the goods, a customs-clearance office, a shipping agency, and the port itself. Today that coordination is fragmented — quotes are requested informally, documents move back and forth without a shared record, and the client has no single place to see where a shipment stands.
SeaLink brings those parties onto one platform with a shared view of the shipment.
Who it serves
Clients — manufacturing, export, and import companies that ship goods.
Customs-clearance offices (brokers) — receive and manage clearance requests.
Shipping agencies — coordinate shipments and offers.
Port management — follow shipments arriving at and leaving the port.
Features
Office directory — browse customs-clearance offices across Egyptian ports (Alexandria, Damietta, Port Said, Ain Sokhna, and Safaga).
Shipment creation — create a shipment and receive a tracking number.
7-stage tracking — follow a shipment from request to delivery, stage by stage.
Documents — upload and manage shipment documents in one place.
Quotes and cost calculator — compare price offers from offices and estimate shipment cost before committing.
Payments — pay for an accepted quote through the platform (demo flow).
Four role-based dashboards — separate workspaces for clients, brokers, agencies, and port management. A broker accepting a request advances the shipment to its next tracking stage.
Authentication screens — login, signup with role and company details, and password recovery.
Bilingual interface — English (LTR) by default, with a header toggle that switches the whole interface to Arabic (RTL). The language choice is saved between visits.
Responsive design — works on desktop, tablet, and mobile.
Tech stack
React 18 with Vite
React Router for the 17 pages
React Context for shared state (language, role, shipments, contracts)
Plain CSS design system — no UI framework
Getting started
npm install
npm run dev
Then open the local address Vite prints (usually http://localhost:5173).
To build for production:
npm run build
The output is generated in dist/.
Try the main flow
On the home page, choose New Shipment, fill in the form, and get a tracking number.
Open Track Shipment and enter SL-2041 to see the 7 tracking stages.
Switch the role in the header to Broker, open the dashboard, and accept a request — the shipment status updates immediately.
In Quotes, accept an offer to continue to Payments and complete the demo payment.
Use the language toggle in the header to switch between English and Arabic (RTL).
Project structure
sealink-react/
├── index.html
├── vite.config.js
└── src/
    ├── main.jsx          # entry point
    ├── App.jsx           # all routes
    ├── index.css         # design system
    ├── i18n.js           # language settings (default: English)
    ├── store.jsx         # shared state via React Context
    ├── data/             # offices and shipments data
    ├── components/       # Header, Footer
    └── pages/            # 17 pages, including the 4 role dashboards
Project status
SeaLink is in active development. The current version is a working frontend with the complete user flow — offices, shipment creation, tracking, documents, quotes, payments, and the four dashboards. Office, shipment, price, and contact data shown in the app is demo content and will be replaced with real data before launch. The payment flow is a demonstration and does not process real payments yet.
Planned next steps:
Backend API and database for real offices, shipments, and users
Real payment gateway integration
Live deployment with real Egyptian office data
Author
Mohamed Khalid Hamdy — Frontend Developer (React.js), Safaga, Egypt.
GitHub: https://github.com/MohamedKhalid60
LinkedIn: https://www.linkedin.com/in/mohamed-khalid-153092301/
