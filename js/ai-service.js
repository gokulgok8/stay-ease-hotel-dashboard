/**
 * StayEase AI Intelligence Service
 * Handles LLM Integration, Hotel Operations Copilot, and Document OCR Analysis
 */

class StayEaseAIService {
  constructor() {
    this.apiKey = localStorage.getItem('stayease_gemini_api_key') || '';
    this.apiProvider = localStorage.getItem('stayease_ai_provider') || 'gemini'; // 'gemini' | 'openai' | 'local'
    this.conversationHistory = [
      {
        role: 'assistant',
        content: 'Hello! I am your StayEase AI Concierge & Operations Copilot. How can I assist you with reservations, room availability, guest requests, or billing today?'
      }
    ];

    // Sample Document Library for Document Analyzer
    this.sampleDocuments = {
      passport_emma: {
        title: 'British Passport — Emma Watson',
        type: 'Passport',
        image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=80',
        rawText: `PASSPORT / PASSEPORT
Type: P  Code: GBR  Passport No: GBR-98421094
Surname: WATSON
Given Names: EMMA CHARLOTTE
Nationality: BRITISH CITIZEN
Date of Birth: 15 APR 1990  Sex: F
Place of Birth: PARIS, FRANCE
Date of Issue: 12 JAN 2022
Date of Expiry: 12 JAN 2032
Authority: HMPO
P<GBRWATSON<<EMMA<CHARLOTTE<<<<<<<<<<<<<<<<<<
98421094<5GBR9004152F3201127<<<<<<<<<<<<<<<04`,
        extracted: {
          guestName: 'Emma Charlotte Watson',
          idType: 'Passport',
          idNumber: 'GBR-98421094',
          country: 'United Kingdom',
          birthDate: '1990-04-15',
          expiryDate: '2032-01-12',
          email: 'e.watson@londonarts.co.uk',
          phone: '+44 20 7946 0888',
          vipRecommendation: 'Platinum VIP',
          preferences: 'High floor oceanfront, English Breakfast tea, allergen-free pillows'
        }
      },
      driving_license_vance: {
        title: 'US Driving License — Marcus Vance',
        type: 'Driving License',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80',
        rawText: `STATE OF CALIFORNIA DRIVER LICENSE
DL: CA-DL-9912048  CLASS: C
EXP: 09/14/2029
LN: VANCE
FN: MARCUS JAMES
DOB: 06/22/1986  SEX: M  EYES: BRN  HT: 6-01
ADDR: 742 SUNSET BOULEVARD, LOS ANGELES, CA 90028
ISS: 09/14/2021`,
        extracted: {
          guestName: 'Marcus James Vance',
          idType: 'Driving License',
          idNumber: 'CA-DL-9912048',
          country: 'United States',
          birthDate: '1986-06-22',
          expiryDate: '2029-09-14',
          email: 'm.vance@vancemedia.com',
          phone: '+1 (555) 601-8823',
          vipRecommendation: 'Gold VIP',
          preferences: 'Quiet suite, anniversary flower arrangement, late checkout'
        }
      },
      invoice_vendor: {
        title: 'Vendor Service Receipt — Seaside Spa Supplies',
        type: 'Invoice / Expense',
        image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=500&auto=format&fit=crop&q=80',
        rawText: `SEASIDE SPA & WELLNESS SUPPLY CO.
Invoice #: VEND-8831  Date: 2026-08-28
Billed To: StayEase Luxury Resort

ITEMS:
1. Organic Lavender Essential Oils (10x 500ml) - $350.00
2. Deep Mineral Dead Sea Salts (25kg) - $180.00
3. Egyptian Cotton Bath Robes (12 units) - $720.00
4. Express Courier Freight - $65.00

Subtotal: $1,315.00
Tax (8%): $105.20
Total Due: $1,420.20
Payment Terms: Net 15 Days`,
        extracted: {
          vendorName: 'Seaside Spa & Wellness Supply Co.',
          invoiceNumber: 'VEND-8831',
          invoiceDate: '2026-08-28',
          totalAmount: 1420.20,
          category: 'Spa & Wellness Operating Supplies',
          lineItems: [
            { item: 'Organic Lavender Essential Oils (10x 500ml)', amount: 350.00 },
            { item: 'Deep Mineral Dead Sea Salts (25kg)', amount: 180.00 },
            { item: 'Egyptian Cotton Bath Robes (12 units)', amount: 720.00 },
            { item: 'Express Courier Freight', amount: 65.00 }
          ],
          paymentStatus: 'Pending Accounts Payable Approval'
        }
      }
    };
  }

  setApiKey(key, provider = 'gemini') {
    this.apiKey = key;
    this.apiProvider = provider;
    localStorage.setItem('stayease_gemini_api_key', key);
    localStorage.setItem('stayease_ai_provider', provider);
  }

  // --- BUILD LIVE HOTEL CONTEXT FOR LLM ---
  getLiveContext() {
    const kpis = window.store.getKPIs();
    const rooms = window.store.data.rooms;
    const guests = window.store.data.guests;
    const bookings = window.store.data.bookings;
    const tasks = window.store.data.housekeepingTasks;

    return `
HOTEL CONTEXT (StayEase Resort & Suites):
- Total Rooms: ${kpis.totalRooms} | Occupied: ${kpis.occupiedRooms} (${kpis.occupancyRate}%) | Available: ${kpis.availableRooms} | Cleaning: ${kpis.cleaningRooms} | Maintenance: ${kpis.maintenanceRooms}
- Today's Expected Check-ins: ${kpis.todayCheckIns} | Check-outs: ${kpis.todayCheckOuts} | Today's Revenue: $${kpis.totalDailyRevenue.toFixed(2)}
- Available Room Numbers: ${rooms.filter(r => r.status === 'Available').map(r => `${r.number} (${r.category} - $${r.price})`).join(', ')}
- Occupied Rooms: ${rooms.filter(r => r.status === 'Occupied').map(r => `${r.number} (${r.currentGuest || 'Occupied'})`).join(', ')}
- VIP Guests Currently in House: ${guests.filter(g => g.currentRoom).map(g => `${g.name} (Room ${g.currentRoom}, ${g.vipTier})`).join(', ')}
- Active Housekeeping Tasks: ${tasks.filter(t => t.status !== 'Clean').map(t => `Room ${t.roomNumber} (${t.priority} - ${t.assignedTo})`).join(', ')}
`;
  }

  // --- LLM PROMPT EXECUTION ---
  async sendMessage(userMessage) {
    this.conversationHistory.push({ role: 'user', content: userMessage });

    // If real Gemini API key is provided, call Google Generative Language API
    if (this.apiKey && this.apiKey.trim() !== '' && this.apiProvider === 'gemini') {
      try {
        const responseText = await this.callGeminiAPI(userMessage);
        this.conversationHistory.push({ role: 'assistant', content: responseText });
        return responseText;
      } catch (err) {
        console.warn('Gemini API call failed, falling back to built-in AI Engine:', err);
      }
    }

    // Built-in High Performance Context-Aware Intelligence Engine
    const responseText = this.generateLocalAIResponse(userMessage);
    this.conversationHistory.push({ role: 'assistant', content: responseText });
    return responseText;
  }

  async callGeminiAPI(userMessage) {
    const context = this.getLiveContext();
    const systemPrompt = `You are the AI Assistant & Operations Copilot for "StayEase Resort & Suites", a luxury hospitality management dashboard.
Provide helpful, concise, professional, and luxury-toned responses to hotel staff and managers.
Always reference the live hotel data when answering questions about room availability, guests, revenue, or housekeeping.

${context}`;

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${this.apiKey}`;
    const payload = {
      contents: [
        {
          role: 'user',
          parts: [{ text: `${systemPrompt}\n\nUser Question: ${userMessage}` }]
        }
      ]
    };

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      throw new Error(`API error: ${res.status} ${res.statusText}`);
    }

    const data = await res.json();
    if (data.candidates && data.candidates[0] && data.candidates[0].content) {
      return data.candidates[0].content.parts[0].text;
    }
    throw new Error('Invalid response structure from Gemini API');
  }

  // Built-in Smart Local NLP / LLM Simulator
  generateLocalAIResponse(message) {
    const msg = message.toLowerCase();
    const kpis = window.store.getKPIs();
    const rooms = window.store.data.rooms;
    const guests = window.store.data.guests;
    const bookings = window.store.data.bookings;
    const tasks = window.store.data.housekeepingTasks;

    // 1. Room Availability Query
    if (msg.includes('available') || msg.includes('vacant') || msg.includes('free room') || msg.includes('rooms available')) {
      const avail = rooms.filter(r => r.status === 'Available');
      const floorFilter = msg.match(/floor\s*(\d)/);
      let targetRooms = avail;
      let floorText = 'across the resort';

      if (floorFilter && floorFilter[1]) {
        const floorNum = parseInt(floorFilter[1]);
        targetRooms = avail.filter(r => r.floor === floorNum);
        floorText = `on Floor ${floorNum}`;
      }

      if (targetRooms.length === 0) {
        return `We currently have no available rooms ${floorText}. All rooms are either occupied, under cleaning, or in maintenance.`;
      }

      const list = targetRooms.map(r => `• **Room ${r.number}** (${r.category}) — $${r.price}/night [${r.beds}]`).join('\n');
      return `Here is our current room availability ${floorText} (${targetRooms.length} rooms ready):\n\n${list}\n\nWould you like me to reserve one of these rooms for a guest?`;
    }

    // 2. VIP / Guest Lookup
    if (msg.includes('guest') || msg.includes('sophia') || msg.includes('sterling') || msg.includes('chen') || msg.includes('vip') || msg.includes('preferences')) {
      for (const g of guests) {
        const nameParts = g.name.toLowerCase().split(' ');
        if (nameParts.some(part => msg.includes(part)) || (msg.includes('vip') && g.vipTier === 'Platinum')) {
          return `**Guest Profile: ${g.name}** (${g.vipTier} VIP Tier)\n\n` +
                 `• **Current Status**: ${g.currentRoom ? `Occupying Room ${g.currentRoom}` : 'No active stay'}\n` +
                 `• **Contact**: ${g.phone} | ${g.email}\n` +
                 `• **Total Lifetime Spend**: $${g.totalSpent.toLocaleString()} across ${g.totalStays} stays\n` +
                 `• **Customized Preferences**: ${g.preferences.join(', ')}\n` +
                 `• **Staff Notes**: ${g.notes}`;
        }
      }
      return `We currently have **${guests.filter(g => g.vipTier === 'Platinum').length} Platinum VIPs** and **${guests.filter(g => g.vipTier === 'Gold').length} Gold VIPs** registered in our CRM. Notable guests in-house include Lord Jonathan Sterling (Room 501) and Sophia Laurent (Room 201).`;
    }

    // 3. Financial & Revenue Summary
    if (msg.includes('revenue') || msg.includes('financial') || msg.includes('earnings') || msg.includes('income') || msg.includes('sales')) {
      return `**StayEase Financial & Revenue Snapshot for Today (Aug 30, 2026):**\n\n` +
             `• **Total Settled Daily Revenue**: **$${kpis.totalDailyRevenue.toFixed(2)}**\n` +
             `• **Current Occupancy**: **${kpis.occupancyRate}%** (${kpis.occupiedRooms}/${kpis.totalRooms} rooms)\n` +
             `• **Average Daily Rate (ADR)**: $248.50\n` +
             `• **Top In-Room Revenue Driver**: Gourmet Dining & Holistic Spa Services (+$1,280.00 today)\n\n` +
             `Revenue performance is pacing **+14.2% higher** than last week's average.`;
    }

    // 4. Housekeeping & Maintenance
    if (msg.includes('housekeeping') || msg.includes('clean') || msg.includes('cleaning') || msg.includes('dirty') || msg.includes('maintenance') || msg.includes('staff')) {
      const pending = tasks.filter(t => t.status !== 'Clean');
      const urgent = pending.filter(t => t.priority === 'Urgent');
      return `**Housekeeping Operations Status:**\n\n` +
             `• **Active Pending Tasks**: ${pending.length} rooms\n` +
             `• **Urgent Turnover Required**: ${urgent.length > 0 ? urgent.map(u => `Room ${u.roomNumber}`).join(', ') : 'None'}\n` +
             `• **On-Duty Cleaners**: Maria Santos (Senior Lead), Elena Gomez, Rajesh Patel (Maintenance)\n\n` +
             `Would you like me to assign an urgent cleaning ticket to another available staff member?`;
    }

    // 5. Check-in / Check-out Inquiries
    if (msg.includes('checkin') || msg.includes('check-in') || msg.includes('checkout') || msg.includes('check-out') || msg.includes('arrivals') || msg.includes('departures')) {
      const arrivals = bookings.filter(b => b.checkIn === '2026-08-30' && b.status !== 'Cancelled');
      const departures = bookings.filter(b => b.checkOut === '2026-08-30' && b.status !== 'Cancelled');

      let text = `**Today's Front Desk Movements:**\n\n`;
      text += `📥 **Scheduled Arrivals (${arrivals.length})**:\n`;
      arrivals.forEach(a => text += `• ${a.guestName} — Room ${a.roomNumber} (${a.roomType}, ${a.nights} nights)\n`);
      text += `\n📤 **Scheduled Departures (${departures.length})**:\n`;
      departures.forEach(d => text += `• ${d.guestName} — Room ${d.roomNumber} (Folio: $${d.totalAmount.toFixed(2)})\n`);

      return text;
    }

    // 6. Upsell / Guest Message Generator
    if (msg.includes('upsell') || msg.includes('recommend') || msg.includes('message') || msg.includes('draft') || msg.includes('email')) {
      return `Here is a personalized upsell message drafted for **Sophia Laurent (Room 201)**:\n\n` +
             `*"Dear Ms. Laurent, We hope you are enjoying your stay at StayEase. As a Platinum member, we would love to offer you a complimentary 20% discount on our Deep Tissue Holistic Spa treatment this afternoon, accompanied by your favorite sparkling San Pellegrino. Reply or dial '0' to confirm your preferred time."*\n\n` +
             `Would you like me to dispatch this message to her room terminal?`;
    }

    // Default Fallback
    return `StayEase Operations Copilot standing by. You can ask me about:\n\n` +
           `• **Room Availability**: *"What rooms are free on Floor 3?"*\n` +
           `• **Guest VIP Lookups**: *"Show details and preferences for Lord Sterling"*\n` +
           `• **Today's Stats**: *"Summarize today's check-ins and revenue"*\n` +
           `• **Housekeeping**: *"Which rooms urgently need cleaning?"*\n` +
           `• **Upsells & Messaging**: *"Draft a spa upsell message for Room 201"*`;
  }

  // --- DOCUMENT ANALYZER (OCR & STRUCTURAL EXTRACTION) ---
  async analyzeDocument(docKeyOrText) {
    // If it matches one of our sample library keys
    if (this.sampleDocuments[docKeyOrText]) {
      // Simulate realistic OCR scanning delay
      await new Promise(resolve => setTimeout(resolve, 800));
      return this.sampleDocuments[docKeyOrText];
    }

    // Generic Custom Document Extraction Parser
    await new Promise(resolve => setTimeout(resolve, 1000));
    const text = String(docKeyOrText);

    // Simple Regex Heuristics for custom inputs
    const nameMatch = text.match(/(?:Name|Surname|Guest|Passenger)[:\s]+([A-Za-z\s]+)/i);
    const idMatch = text.match(/(?:Passport|DL|ID|Number|No)[:\s]+([A-Za-z0-9-]+)/i);
    const emailMatch = text.match(/([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9._-]+)/i);
    const phoneMatch = text.match(/(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/);
    const totalMatch = text.match(/(?:Total|Amount|Due)[:\s]*\$?([0-9,.]+)/i);

    return {
      title: 'Custom Scanned Document',
      type: text.toLowerCase().includes('passport') ? 'Passport' : text.toLowerCase().includes('license') ? 'Driving License' : 'Hotel Document',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=500&auto=format&fit=crop&q=80',
      rawText: text,
      extracted: {
        guestName: nameMatch ? nameMatch[1].trim() : 'Guest from Scanned ID',
        idType: text.toLowerCase().includes('passport') ? 'Passport' : 'National ID',
        idNumber: idMatch ? idMatch[1].trim() : 'DOC-' + Math.floor(100000 + Math.random() * 900000),
        country: text.toLowerCase().includes('uk') || text.toLowerCase().includes('british') ? 'United Kingdom' : 'United States',
        email: emailMatch ? emailMatch[1] : 'guest.scanned@example.com',
        phone: phoneMatch ? phoneMatch[0] : '+1 (555) 392-0192',
        totalAmount: totalMatch ? parseFloat(totalMatch[1].replace(',', '')) : 0,
        vipRecommendation: 'Silver VIP',
        preferences: 'Auto-extracted from scanned customer document'
      }
    };
  }
}

// Global AI Service Instance
window.aiService = new StayEaseAIService();
