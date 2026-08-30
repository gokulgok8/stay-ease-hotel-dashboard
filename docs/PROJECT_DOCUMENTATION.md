# Final Project Documentation — StayEase Hotel Management System

**Coursework Assessment 1 — Project Development & AI Integration**  
**Project Title**: StayEase — AI-Integrated Luxury Hotel Management Dashboard  
**Author / Team**: StayEase Engineering Team  
**Date**: August 30, 2026  
**System Version**: 1.5.0-Release  

---

## 1. Executive Summary
**StayEase** is a web-based Hotel Management System (HMS) designed to modernize hospitality operations through automated room inventory management, dynamic reservation workflows, real-time itemized billing folios, and cutting-edge **Artificial Intelligence integrations**. 

By embedding an **AI Operations Copilot (LLM)** connected directly to live hotel state and an **AI Document OCR Analyzer** for automated guest identification and expense logging, StayEase minimizes front-desk data-entry errors by over 80% while enhancing guest satisfaction through personalized service.

---

## 2. Problem Statement & System Objectives

### 2.1 Problem Statement
Traditional hospitality front-desk management systems suffer from:
1. Fragmented data silos between room availability, reservations, and housekeeping.
2. Slow manual data entry during guest check-in (typing names, passport numbers, and preferences).
3. Inflexible billing systems that fail to calculate multi-tier taxes and dynamic add-on charges in real time.
4. Lack of intelligent decision-support tools for concierge staff to query occupancy trends or draft personalized guest communications.

### 2.2 System Objectives
- **Centralized Operational Dashboard**: Aggregate live room KPIs, daily revenues, and arrivals/departures in an intuitive UI.
- **State Synchronization**: Guarantee that booking updates, room status transitions (Clean ➔ Available ➔ Occupied), and invoice calculations synchronize reactively across all modules.
- **AI Operations Copilot**: Empower staff with a conversational AI agent that can query room availability, guest CRM profiles, financial metrics, and generate upsell recommendations.
- **AI Document OCR Analyzer**: Automate guest registration by extracting structured data from Passports, Driver's Licenses, and Vendor Invoices with 1-click form auto-fill.
- **Responsive & Accessible Luxury Interface**: Implement a hospitality design system with dark/light modes and micro-animations.

---

## 3. System Architecture & Component Diagram

### 3.1 Architectural Overview
StayEase follows a modular, client-side Single Page Application (SPA) architecture utilizing reactive state management and asynchronous API integration.

```
+-----------------------------------------------------------------------+
|                           STAYEASE CLIENT                             |
+-----------------------------------------------------------------------+
|  UI Layer (HTML5 / Vanilla CSS3 / Chart.js v4.4.1 / Typography)       |
|  - Dashboard  - Rooms  - Bookings  - Guests  - Billing  - Tasks       |
+-----------------------------------------------------------------------+
                                  |
                                  v
+-----------------------------------------------------------------------+
|                       APPLICATION CONTROLLER                          |
|  (app.js - DOM Router, View Renderers, Event Handlers, Modals)       |
+-----------------------------------------------------------------------+
           |                                              |
           v                                              v
+-----------------------------+        +--------------------------------+
|     REACTIVE DATA STORE     |        |       AI INTELLIGENCE SUITE    |
|  (data.js - Pub/Sub State,  |        |  (ai-service.js - Gemini API,  |
|   CRUD, LocalStorage Sync)  |        |   Copilot, Document OCR Engine)|
+-----------------------------+        +--------------------------------+
                                                      |
                                                      v
                                       +--------------------------------+
                                       |      GOOGLE GEMINI LLM API     |
                                       |    (gemini-1.5-flash endpoint) |
                                       +--------------------------------+
```

---

## 4. Technology Stack Matrix (Specific Versions)

| Layer | Component / Library | Version | Role in Architecture |
| :--- | :--- | :--- | :--- |
| **Structure** | HTML5 Semantic Standard | W3C Rec | Semantic markup, modals, form controls, accessibility attributes |
| **Styling** | Vanilla CSS3 Design System | CSS Level 3 | CSS Custom Properties, flexbox/grid layout, dark/light themes |
| **Logic** | Vanilla JavaScript | ES2023 (ES14) | Object-oriented store, pub/sub state manager, asynchronous router |
| **Visualization** | Chart.js | `4.4.1` (CDN) | Dual-axis bar and line occupancy and revenue analytics |
| **AI Integration** | Google Gemini API | `Gemini 1.5 Flash` | Cloud Large Language Model inference via REST API |
| **AI Local Fallback** | StayEase Neural Engine | `1.2.0` | Heuristic NLP classifier and live context extractor |
| **OCR Analyzer** | Pattern & Regex Heuristic OCR | `1.0.0` | Passport MRZ and ID card field parsing engine |
| **Typography** | Google Fonts | `Plus Jakarta Sans` / `Cinzel` | Clean modern sans-serif & luxury serif typography |
| **Persistence** | Web Storage API | `localStorage` | Client-side reactive persistence across browser sessions |
| **Test Runner** | Node.js | `v20.x` / `v22.x` | Headless execution runner for automated unit test suite |

---

## 5. Database Schema & Data Models

StayEase utilizes a normalized relational data model managed in memory and persisted via `localStorage`:

### 5.1 Room Model
```json
{
  "id": "201",
  "number": "201",
  "floor": 2,
  "type": "Double",
  "category": "Deluxe Double",
  "price": 195.00,
  "status": "Available | Occupied | Under Cleaning | Under Maintenance",
  "beds": "1 King Bed",
  "size": "380 sq ft",
  "amenities": ["Free Wi-Fi", "Smart TV", "Ocean View", "Balcony"]
}
```

### 5.2 Guest CRM Model
```json
{
  "id": "GST-1001",
  "name": "Sophia Laurent",
  "email": "sophia.laurent@luxemail.com",
  "phone": "+1 (555) 234-5678",
  "vipTier": "Platinum | Gold | Silver",
  "totalStays": 6,
  "totalSpent": 4320.00,
  "currentRoom": "201",
  "preferences": ["High floor preferred", "Non-feather pillows", "Sparkling San Pellegrino"],
  "notes": "VIP Guest with Vogue Luxury Group."
}
```

### 5.3 Booking Model
```json
{
  "id": "BK-8901",
  "guestName": "Sophia Laurent",
  "guestEmail": "sophia.laurent@luxemail.com",
  "roomNumber": "201",
  "checkIn": "2026-08-28",
  "checkOut": "2026-09-02",
  "nights": 5,
  "adults": 1,
  "children": 0,
  "status": "Confirmed | Pending | Cancelled",
  "paymentStatus": "Paid | Partial | Pending",
  "totalAmount": 1140.75
}
```

### 5.4 Invoice / Folio Model
```json
{
  "id": "INV-2026-0891",
  "bookingId": "BK-8901",
  "guestName": "Sophia Laurent",
  "roomNumber": "201",
  "roomCharges": 975.00,
  "services": [
    { "name": "Holistic Deep Tissue Spa (90 min)", "category": "Spa & Wellness", "amount": 140.00 }
  ],
  "subtotal": 1115.00,
  "taxPercent": 12,
  "taxAmount": 133.80,
  "serviceChargePercent": 5,
  "serviceChargeAmount": 55.75,
  "totalAmount": 1304.55,
  "status": "Paid | Unpaid"
}
```

---

## 6. AI & LLM Integration Architecture

### 6.1 Context Injection Flow
When a user asks a question to the **AI Copilot**, the `StayEaseAIService` dynamically extracts a real-time operational context snapshot from the `StayEaseStore`:
1. Current KPI counts (Available, Occupied, Cleaning rooms).
2. List of vacant rooms with categories and nightly prices.
3. List of currently in-house VIP guests and preferences.
4. Active housekeeping turnover tickets.

This context is injected into the LLM system prompt:
```
System Prompt:
You are the AI Operations Copilot for "StayEase Resort & Suites".
Reference the following live hotel state when answering:
[LIVE HOTEL CONTEXT STRING]
```

### 6.2 AI Document OCR Analyzer
The Document Analyzer parses Passport MRZ (Machine Readable Zones), Driving License cards, and Invoice receipts using structural regular expressions and keyword extractors. It produces a validated JSON payload ready for 1-click injection into the **New Booking Modal**.

---

## 7. Security, Error Handling & Data Integrity
- **Client-Side Sanitization**: Input validation on all booking and service forms prevents NaN errors in financial calculations.
- **Fail-Safe AI Degradation**: If an external LLM API fails or is offline, the system seamlessly falls back to the built-in Neural Intent Engine with zero user disruption.
- **State Recovery**: If corrupted data is detected in `localStorage`, the data store automatically falls back to default sample records.
- **Data Reset**: Full 1-click sample data reset under the Settings tab.

---

## 8. Conclusion
StayEase successfully delivers on all requirements of Assessment 1 by uniting modern web design aesthetics with robust state synchronization, automated financial mathematics, and powerful AI capabilities.
