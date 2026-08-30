# StayEase — AI-Powered Luxury Hotel Management Dashboard

> **Assessment 1 — Project Development & AI Integration**

---

## 📌 Project Title & Overview
**StayEase** is an enterprise-grade, luxury-inspired Hotel Management System (HMS) web application engineered to streamline front-desk operations, real-time multi-floor room inventory, guest CRM, itemized folio billing, and housekeeping management. It natively incorporates **Large Language Model (LLM) Operations Copilot** and an **AI Document OCR Analyzer** for automated guest registration and invoice reconciliation.

---

## 🎯 Objectives
1. **Operations Modernization**: Provide a centralized, responsive interface for front-desk staff to handle room inventory across 5 floors, check-ins, check-outs, and folio billing.
2. **AI Integration**:
   - **AI Operations Copilot**: Provide a conversational assistant connected to live hotel state to answer room availability queries, retrieve VIP guest preferences, draft personalized guest messaging, and summarize financial metrics.
   - **AI Document Analyzer**: Automate guest registration by scanning and parsing IDs, Passports, and Vendor receipts using OCR heuristics with 1-click booking auto-fill.
3. **Financial Transparency**: Provide itemized guest folios calculating nightly accommodation rates, 12% tourism tax, 5% service charge, and add-on amenities (Spa, Dining, Laundry, Transport).
4. **Zero-Friction Deployment**: Ensure 100% client-side portability with `localStorage` persistence and multi-platform cloud deployment capability (GitHub Pages, Vercel, Netlify).

---

## 🛠️ Technologies Used (with Specific Versions)

| Component | Technology | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **Markup & Semantics** | HTML5 | W3C Standard | Accessible landmark elements, dialog modals & forms |
| **Styling & Theme** | CSS3 (Vanilla) | CSS Variables L1 | Custom property tokens, glassmorphism, responsive grid |
| **Client Scripting** | JavaScript (Vanilla) | ECMAScript 2023 (ES14) | Reactive data store, Pub/Sub event bus & DOM router |
| **Data Visualization** | Chart.js | `4.4.1` (via CDN) | Dual-axis 7-day occupancy and revenue trend charts |
| **AI / LLM Cloud Provider** | Google Gemini API | `Gemini 1.5 Flash (v1beta)` | Natural language reasoning with contextual hotel injection |
| **AI Local Fallback** | Neural Intent Simulator | `v1.2.0` | High-performance offline conversational AI engine |
| **Document OCR Engine** | StayEase Neural OCR | `v1.0.0` | Passport, Driver's License & Invoice structural parser |
| **Typography** | Google Web Fonts | Plus Jakarta Sans / Cinzel | Modern luxury hospitality typographic hierarchy |
| **Runtime & Tests** | Node.js | `v20.x` / `v22.x` | Automated unit test suite execution runner |

---

## 🚀 Quick Start & Local Execution

### Option 1: Direct Browser Access
Open `index.html` directly in any modern browser:
```bash
# Windows
start index.html

# macOS
open index.html

# Linux
xdg-open index.html
```

### Option 2: Local HTTP Server
```bash
# Start a local web server
python -m http.server 3000

# Open in Google Chrome
# Navigate to: http://localhost:3000
```

---

## 💡 Key Features & AI Integrations

### 1. 📊 Hotel Operations Dashboard
- Real-time KPI cards: Total Rooms (18), Occupied, Available, Today's Check-ins, Today's Check-outs, and Daily Revenue.
- 7-Day interactive occupancy and revenue trend chart powered by Chart.js.
- Today's scheduled arrivals and departures with 1-click **Check-In** and **Check-Out** actions.

### 2. 🛏️ Room Management & Multi-Floor Inventory
- Multi-floor room grid with color-coded status badges (🟢 Available, 🔴 Occupied, 🟡 Under Cleaning, ⚪ Maintenance).
- Filter by status pills, floor (Floors 1–5), room type, and global search.

### 3. 📅 Bookings & Reservations
- Searchable booking registry with an interactive **"+ New Booking"** modal.
- Real-time pricing calculator with automated nights duration, 12% tourism tax, and 5% service charge.

### 4. 🤖 AI Operations Copilot (LLM Integration)
- Context-aware AI assistant that references live hotel state (rooms, occupancy, VIP profiles, revenue).
- Supports direct **Google Gemini 1.5 Flash API Key** or built-in offline intelligence engine.
- Quick prompt presets for room availability, revenue summaries, and personalized guest upsell drafting.

### 5. 📄 AI Document OCR Analyzer
- Scans guest Passports, Driver's Licenses, and Vendor Invoices.
- Extracts structured fields (Guest Name, ID number, Expiry, Nationality, Email, Line items).
- 1-Click **"Auto-Fill into New Booking"** to populate reservation forms in seconds.

### 6. 💳 Billing, Invoicing & Folio Manager
- Itemized folio viewer with room charges and dynamic addition of extra services (Spa, Dining, Laundry, Transportation).
- Printable luxury branded invoice receipt.

### 7. 🧹 Housekeeping Task Board
- Cleaning task board with interactive checklists, cleaner assignment, and automated room turnover to **"Clean & Available"**.

---

## 🧪 Test Report Summary

The project includes an automated test suite ([tests/test_suite.js](file:///C:/Users/prane/.gemini/antigravity-ide/scratch/stayease-hotel-dashboard/tests/test_suite.js)) covering **31 automated test cases**:

```
====================================================
  STAYEASE HOTEL MANAGEMENT SYSTEM — TEST SUITE
====================================================
--- 1. Data Store Initialization Tests (6/6 PASS)
--- 2. Business Logic & KPI Calculation Tests (5/5 PASS)
--- 3. Booking Workflow & Room State Synchronization (6/6 PASS)
--- 4. Billing, Invoicing & Service Line Item Tests (3/3 PASS)
--- 5. Housekeeping Task Board & Room Readiness (3/3 PASS)
--- 6. AI Copilot & Contextual Intelligence Tests (3/3 PASS)
--- 7. AI Document Analyzer (OCR Extraction) Tests (5/5 PASS)

====================================================
TEST RESULTS SUMMARY: 31 / 31 PASSED (100%)
====================================================
```

To run the automated tests via terminal:
```bash
node tests/test_suite.js
```
*(You can also click **"Run In-Browser Test Suite"** under the System & Tech Specs tab in the web app).*

---

## 📂 Project Folder Structure

```
stayease-hotel-dashboard/
├── index.html                   # Semantic HTML5 single-page application
├── README.md                    # Project overview, tech versions & quickstart
├── css/
│   └── styles.css               # Luxury hospitality design system & dark mode
├── js/
│   ├── data.js                  # Reactive Data Store & initial mock dataset
│   ├── ai-service.js            # LLM Integration, Copilot & Document OCR parser
│   └── app.js                   # Application Controller, router & event handlers
├── docs/
│   ├── PROJECT_DOCUMENTATION.md # Final Comprehensive Project Documentation
│   ├── TEST_REPORT.md           # Formal Test Report & Verification Matrix
│   └── DEPLOYMENT_GUIDE.md      # Free Platform Deployment & Git Guide
└── tests/
    └── test_suite.js            # Automated Node.js unit test suite (31 tests)
```

---

## 🌐 Free Platform Deployment & Git Publication

Complete step-by-step guides for deploying to **GitHub Pages**, **Vercel**, and **Netlify** are available in [docs/DEPLOYMENT_GUIDE.md](file:///C:/Users/prane/.gemini/antigravity-ide/scratch/stayease-hotel-dashboard/docs/DEPLOYMENT_GUIDE.md).

### Quick Git Publish Commands:
```bash
git init
git add .
git commit -m "feat: StayEase Hotel Management Dashboard with AI Integration"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/stayease-hotel-dashboard.git
git push -u origin main
```
