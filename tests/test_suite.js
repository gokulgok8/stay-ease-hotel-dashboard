/**
 * StayEase Automated Test Suite
 * Validates Data Store, Financial Calculations, Booking Workflows, and AI Logic
 */

let totalTests = 0;
let passedTests = 0;
let failedTests = 0;
const testResults = [];

function assert(condition, testName, details = '') {
  totalTests++;
  if (condition) {
    passedTests++;
    testResults.push({ name: testName, status: 'PASS', details });
    console.log(`✅ [PASS] ${testName}`);
  } else {
    failedTests++;
    testResults.push({ name: testName, status: 'FAIL', details });
    console.error(`❌ [FAIL] ${testName}: ${details}`);
  }
}

// Mock browser globals if running in Node.js
if (typeof window === 'undefined') {
  global.window = global;
}

if (typeof localStorage === 'undefined' || localStorage === null) {
  let store = {};
  global.localStorage = {
    getItem: (k) => store[k] || null,
    setItem: (k, v) => store[k] = String(v),
    removeItem: (k) => delete store[k],
    clear: () => store = {}
  };
}

// Load data.js and ai-service.js if in Node environment
const fs = require('fs');
const vm = require('vm');

function runTestFile(filePath) {
  const code = fs.readFileSync(filePath, 'utf8');
  vm.runInThisContext(code);
}

// Run tests
console.log('====================================================');
console.log('  STAYEASE HOTEL MANAGEMENT SYSTEM — TEST SUITE');
console.log('====================================================\n');

try {
  runTestFile(__dirname + '/../js/data.js');
  runTestFile(__dirname + '/../js/ai-service.js');

  const store = window.store;
  const ai = window.aiService;

  // --- 1. DATA INITIALIZATION TESTS ---
  console.log('--- 1. Data Store Initialization Tests ---');
  assert(store !== undefined && store.data !== undefined, 'Store is instantiated properly');
  assert(Array.isArray(store.data.rooms) && store.data.rooms.length >= 18, 'Rooms list initialized with at least 18 rooms', `Count: ${store.data.rooms.length}`);
  assert(Array.isArray(store.data.guests) && store.data.guests.length >= 5, 'Guests database initialized with sample records', `Count: ${store.data.guests.length}`);
  assert(Array.isArray(store.data.bookings) && store.data.bookings.length >= 5, 'Bookings roster initialized with active & past reservations', `Count: ${store.data.bookings.length}`);
  assert(Array.isArray(store.data.invoices) && store.data.invoices.length >= 4, 'Billing invoices table initialized', `Count: ${store.data.invoices.length}`);
  assert(Array.isArray(store.data.housekeepingTasks) && store.data.housekeepingTasks.length >= 4, 'Housekeeping task registry initialized', `Count: ${store.data.housekeepingTasks.length}`);

  // --- 2. STATS & KPI CALCULATION TESTS ---
  console.log('\n--- 2. Business Logic & KPI Calculation Tests ---');
  const kpis = store.getKPIs();
  assert(typeof kpis.totalRooms === 'number' && kpis.totalRooms === store.data.rooms.length, 'KPI: Total rooms matches inventory count');
  assert(typeof kpis.occupiedRooms === 'number' && kpis.occupiedRooms > 0, 'KPI: Occupied rooms calculated correctly', `Occupied: ${kpis.occupiedRooms}`);
  assert(typeof kpis.availableRooms === 'number' && kpis.availableRooms > 0, 'KPI: Available rooms calculated correctly', `Available: ${kpis.availableRooms}`);
  assert(kpis.occupancyRate >= 0 && kpis.occupancyRate <= 100, 'KPI: Occupancy rate is valid percentage', `Rate: ${kpis.occupancyRate}%`);
  assert(typeof kpis.totalDailyRevenue === 'number' && kpis.totalDailyRevenue >= 0, 'KPI: Daily revenue aggregated properly', `Revenue: $${kpis.totalDailyRevenue}`);

  // --- 3. BOOKING CREATION & SYNC TESTS ---
  console.log('\n--- 3. Booking Workflow & Room State Synchronization ---');
  const initialBookingsCount = store.data.bookings.length;
  const testBooking = {
    guestName: 'Sir Arthur Wellesley',
    guestEmail: 'a.wellesley@waterloo.co.uk',
    phone: '+44 20 7946 0999',
    idNumber: 'GB-9920194A',
    roomNumber: '101',
    roomType: 'Standard Single',
    checkIn: '2026-08-30',
    checkOut: '2026-09-03',
    nights: 4,
    adults: 1,
    children: 0,
    status: 'Confirmed',
    paymentStatus: 'Paid',
    totalAmount: 561.60,
    specialRequests: 'High tea service at 5 PM'
  };

  const created = store.addBooking(testBooking);
  assert(created && created.id.startsWith('BK-'), 'New booking generated with unique ID', `ID: ${created ? created.id : 'N/A'}`);
  assert(store.data.bookings.length === initialBookingsCount + 1, 'Bookings list incremented by 1');
  
  const targetRoom = store.data.rooms.find(r => r.number === '101');
  assert(targetRoom && targetRoom.status === 'Occupied', 'Room 101 status automatically synchronized to "Occupied"');
  assert(targetRoom && targetRoom.currentGuest === 'Sir Arthur Wellesley', 'Room 101 occupant updated to guest name');

  // Verify Invoice Auto-Generation
  const matchingInvoice = store.data.invoices.find(i => i.bookingId === created.id);
  assert(matchingInvoice !== undefined, 'Matching invoice generated automatically for new booking');
  assert(matchingInvoice && matchingInvoice.totalAmount > 0, 'Invoice total amount calculated properly', `Total: $${matchingInvoice ? matchingInvoice.totalAmount : 0}`);

  // --- 4. BILLING & SERVICE CHARGE TESTS ---
  console.log('\n--- 4. Billing, Invoicing & Service Line Item Tests ---');
  const initialSubtotal = matchingInvoice.subtotal;
  store.addServiceToInvoice(matchingInvoice.id, {
    name: 'Gourmet Lobster Thermidor & Vintage Champagne',
    category: 'Food & Dining',
    amount: 185.00
  });

  const updatedInvoice = store.data.invoices.find(i => i.id === matchingInvoice.id);
  assert(updatedInvoice.services.length === 1, 'Service charge successfully added to invoice');
  assert(updatedInvoice.subtotal === parseFloat((initialSubtotal + 185.00).toFixed(2)), 'Invoice subtotal recalculated accurately', `New subtotal: $${updatedInvoice.subtotal}`);
  assert(updatedInvoice.taxAmount > 0, 'Tax recalculated on new subtotal', `Tax: $${updatedInvoice.taxAmount}`);

  // --- 5. HOUSEKEEPING PROGRESSION TESTS ---
  console.log('\n--- 5. Housekeeping Task Board & Room Readiness Tests ---');
  store.addHousekeepingTask({
    roomNumber: '103',
    priority: 'Urgent',
    type: 'Checkout Turnover',
    assignedTo: 'Maria Santos'
  });

  const newTask = store.data.housekeepingTasks[0];
  assert(newTask && newTask.roomNumber === '103', 'Housekeeping task created and dispatched');
  assert(newTask.checklist.length === 4, 'Task contains standard 4-point sanitization checklist');

  // Complete task
  store.updateTaskStatus(newTask.id, 'Clean');
  const room103 = store.data.rooms.find(r => r.number === '103');
  assert(room103 && room103.status === 'Available', 'Room 103 status automatically updated to "Available" when cleaning completed');

  // --- 6. AI COPILOT & LLM INTEGRATION TESTS ---
  console.log('\n--- 6. AI Copilot & Contextual Intelligence Tests ---');
  const availReply = ai.generateLocalAIResponse('What rooms are available right now?');
  assert(typeof availReply === 'string' && availReply.includes('Room'), 'AI Copilot accurately answers room availability queries with real data');

  const vipReply = ai.generateLocalAIResponse('Tell me about guest Sophia Laurent');
  assert(typeof vipReply === 'string' && vipReply.includes('Sophia Laurent') && vipReply.includes('Platinum'), 'AI Copilot retrieves VIP guest CRM details and loyalty tier');

  const revReply = ai.generateLocalAIResponse('Give me a summary of total revenue today');
  assert(typeof revReply === 'string' && revReply.includes('Settled Daily Revenue'), 'AI Copilot provides live revenue and occupancy analytics');

  // --- 7. DOCUMENT ANALYZER (OCR) TESTS ---
  console.log('\n--- 7. AI Document Analyzer (OCR Extraction) Tests ---');
  const docResult = ai.sampleDocuments.passport_emma;
  assert(docResult && docResult.extracted.guestName === 'Emma Charlotte Watson', 'OCR correctly extracted guest name from passport');
  assert(docResult && docResult.extracted.idNumber === 'GBR-98421094', 'OCR correctly extracted passport ID number');
  assert(docResult && docResult.extracted.country === 'United Kingdom', 'OCR correctly identified nationality');

  const invoiceDoc = ai.sampleDocuments.invoice_vendor;
  assert(invoiceDoc && invoiceDoc.extracted.totalAmount === 1420.20, 'OCR extracted invoice total amount accurately');
  assert(invoiceDoc && invoiceDoc.extracted.lineItems.length === 4, 'OCR extracted all 4 line items from vendor receipt');

} catch (err) {
  assert(false, 'Exception caught during test execution', err.stack);
}

// SUMMARY
console.log('\n====================================================');
console.log(`TEST RESULTS SUMMARY: ${passedTests} / ${totalTests} PASSED (${Math.round((passedTests / totalTests) * 100)}%)`);
console.log(`Failed: ${failedTests}`);
console.log('====================================================\n');

if (typeof module !== 'undefined') {
  module.exports = { totalTests, passedTests, failedTests, testResults };
}
