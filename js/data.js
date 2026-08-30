/**
 * StayEase Hotel Management System - Data Store & State Management
 */

const STORAGE_KEY = 'stayease_hotel_data_v1';

// Initial Mock Data
const defaultData = {
  hotelInfo: {
    name: 'StayEase Luxury Suites & Resort',
    tagline: 'Refined Comfort & Timeless Hospitality',
    address: '450 Ocean Breeze Boulevard, Havenport',
    phone: '+1 (800) 555-STAY',
    email: 'reservations@stayeasehotel.com',
    currency: '$',
    taxRate: 0.12, // 12% Hotel & Tourism Tax
    serviceTax: 0.05 // 5% Service Charge
  },
  rooms: [
    { id: '101', number: '101', floor: 1, type: 'Single', category: 'Standard Single', price: 120, status: 'Available', beds: '1 Queen Bed', size: '280 sq ft', amenities: ['Free Wi-Fi', 'Smart TV', 'Air Conditioning', 'Coffee Maker'] },
    { id: '102', number: '102', floor: 1, type: 'Single', category: 'Standard Single', price: 120, status: 'Occupied', currentGuest: 'David Miller', checkOut: '2026-08-31', beds: '1 Queen Bed', size: '280 sq ft', amenities: ['Free Wi-Fi', 'Smart TV', 'Air Conditioning', 'Work Desk'] },
    { id: '103', number: '103', floor: 1, type: 'Double', category: 'Deluxe Double', price: 180, status: 'Available', beds: '2 Double Beds', size: '360 sq ft', amenities: ['Free Wi-Fi', 'Smart TV', 'Mini Fridge', 'City View', 'Balcony'] },
    { id: '104', number: '104', floor: 1, type: 'Double', category: 'Deluxe Double', price: 180, status: 'Under Cleaning', beds: '2 Double Beds', size: '360 sq ft', amenities: ['Free Wi-Fi', 'Smart TV', 'Mini Fridge', 'Garden View'] },
    
    { id: '201', number: '201', floor: 2, type: 'Double', category: 'Deluxe Double', price: 195, status: 'Occupied', currentGuest: 'Sophia Laurent', checkOut: '2026-09-02', beds: '1 King Bed', size: '380 sq ft', amenities: ['Free Wi-Fi', 'Smart TV', 'Ocean View', 'Balcony', 'Nespresso'] },
    { id: '202', number: '202', floor: 2, type: 'Double', category: 'Deluxe Double', price: 195, status: 'Available', beds: '1 King Bed', size: '380 sq ft', amenities: ['Free Wi-Fi', 'Smart TV', 'Ocean View', 'Balcony', 'Work Desk'] },
    { id: '203', number: '203', floor: 2, type: 'Suite', category: 'Executive Suite', price: 340, status: 'Occupied', currentGuest: 'James Chen', checkOut: '2026-08-30', beds: '1 King Bed + Lounge', size: '550 sq ft', amenities: ['Ocean Front', 'Jacuzzi', 'Living Area', 'Mini Bar', 'Butler Service', 'High-Speed Wi-Fi'] },
    { id: '204', number: '204', floor: 2, type: 'Suite', category: 'Executive Suite', price: 340, status: 'Under Maintenance', beds: '1 King Bed + Lounge', size: '550 sq ft', amenities: ['Ocean Front', 'Jacuzzi', 'Living Area', 'Mini Bar'] },

    { id: '301', number: '301', floor: 3, type: 'Deluxe', category: 'Premier Ocean Deluxe', price: 240, status: 'Available', beds: '1 King Bed', size: '420 sq ft', amenities: ['Ocean View', 'Private Balcony', 'Rain Shower', 'Complimentary Breakfast', 'Smart TV'] },
    { id: '302', number: '302', floor: 3, type: 'Deluxe', category: 'Premier Ocean Deluxe', price: 240, status: 'Occupied', currentGuest: 'Elena Rostova', checkOut: '2026-09-04', beds: '1 King Bed', size: '420 sq ft', amenities: ['Ocean View', 'Private Balcony', 'Rain Shower', 'Smart TV'] },
    { id: '303', number: '303', floor: 3, type: 'Single', category: 'Standard Single', price: 130, status: 'Available', beds: '1 Queen Bed', size: '300 sq ft', amenities: ['City View', 'Free Wi-Fi', 'Smart TV', 'Coffee Bar'] },
    { id: '304', number: '304', floor: 3, type: 'Double', category: 'Deluxe Double', price: 210, status: 'Under Cleaning', beds: '2 Queen Beds', size: '400 sq ft', amenities: ['Pool View', 'Smart TV', 'Mini Bar', 'Workstation'] },

    { id: '401', number: '401', floor: 4, type: 'Suite', category: 'Executive Suite', price: 380, status: 'Available', beds: '1 King Bed + Sofa Bed', size: '600 sq ft', amenities: ['Panoramic View', 'Dining Table', 'Wine Cooler', 'Jacuzzi', 'Espresso Machine'] },
    { id: '402', number: '402', floor: 4, type: 'Suite', category: 'Executive Suite', price: 380, status: 'Occupied', currentGuest: 'Marcus & Olivia Vance', checkOut: '2026-09-01', beds: '1 King Bed + Sofa Bed', size: '600 sq ft', amenities: ['Panoramic View', 'Dining Table', 'Wine Cooler', 'Jacuzzi'] },
    { id: '403', number: '403', floor: 4, type: 'Deluxe', category: 'Premier Ocean Deluxe', price: 260, status: 'Available', beds: '1 King Bed', size: '450 sq ft', amenities: ['Sunset View', 'Deep Soaking Tub', 'Complimentary Minibar', 'Smart TV'] },
    { id: '404', number: '404', floor: 4, type: 'Single', category: 'Standard Single', price: 135, status: 'Available', beds: '1 Queen Bed', size: '310 sq ft', amenities: ['Quiet Courtyard View', 'Free Wi-Fi', 'Coffee Machine'] },

    { id: '501', number: '501', floor: 5, type: 'Suite', category: 'Presidential Penthouse', price: 750, status: 'Occupied', currentGuest: 'Lord Jonathan Sterling', checkOut: '2026-09-05', beds: '2 Master King Suites', size: '1200 sq ft', amenities: ['Private Terrace', 'Rooftop Infinity Spa', 'Personal Chef On-Demand', 'Chauffeur Service', '24/7 Butler'] },
    { id: '502', number: '502', floor: 5, type: 'Suite', category: 'Presidential Penthouse', price: 750, status: 'Available', beds: '2 Master King Suites', size: '1200 sq ft', amenities: ['Private Terrace', 'Rooftop Infinity Spa', 'Personal Chef On-Demand', 'Chauffeur Service', '24/7 Butler'] }
  ],
  guests: [
    {
      id: 'GST-1001',
      name: 'Sophia Laurent',
      email: 'sophia.laurent@luxemail.com',
      phone: '+1 (555) 234-5678',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      idType: 'Passport',
      idNumber: 'FR-88921094',
      country: 'France',
      vipTier: 'Platinum',
      totalStays: 6,
      totalSpent: 4320,
      currentRoom: '201',
      preferences: ['High floor preferred', 'Non-feather pillows', 'Sparkling San Pellegrino on arrival', 'Late checkout 1:00 PM'],
      notes: 'Frequent business traveler with Vogue Luxury Group. Always requests quiet corner room.',
      stayHistory: [
        { bookingId: 'BK-8901', room: '201', checkIn: '2026-08-28', checkOut: '2026-09-02', amount: 975, status: 'Active' },
        { bookingId: 'BK-7450', room: '302', checkIn: '2026-05-10', checkOut: '2026-05-14', amount: 960, status: 'Completed' },
        { bookingId: 'BK-6120', room: '401', checkIn: '2026-01-15', checkOut: '2026-01-20', amount: 1900, status: 'Completed' }
      ]
    },
    {
      id: 'GST-1002',
      name: 'James Chen',
      email: 'j.chen@apextechnologies.io',
      phone: '+1 (555) 876-1234',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      idType: 'Driving License',
      idNumber: 'CA-DL-994320',
      country: 'United States',
      vipTier: 'Gold',
      totalStays: 4,
      totalSpent: 2850,
      currentRoom: '203',
      preferences: ['Extra strong coffee pods', 'HDMI cable in room for work monitor', 'Morning newspaper (Financial Times)'],
      notes: 'Requires invoice addressed to Apex Technologies Corp.',
      stayHistory: [
        { bookingId: 'BK-8902', room: '203', checkIn: '2026-08-27', checkOut: '2026-08-30', amount: 1020, status: 'Active' },
        { bookingId: 'BK-7210', room: '203', checkIn: '2026-04-02', checkOut: '2026-04-06', amount: 1360, status: 'Completed' }
      ]
    },
    {
      id: 'GST-1003',
      name: 'Lord Jonathan Sterling',
      email: 'sterling.estates@ukholding.co.uk',
      phone: '+44 20 7946 0912',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      idType: 'Passport',
      idNumber: 'GB-9023411A',
      country: 'United Kingdom',
      vipTier: 'Platinum',
      totalStays: 9,
      totalSpent: 12450,
      currentRoom: '501',
      preferences: ['Presidential Penthouse only', 'Private chauffeur upon arrival', 'Allergies: Shellfish & Kiwi', 'Champagne vintage 2012'],
      notes: 'VIP Dignitary. General Manager handles personal greetings.',
      stayHistory: [
        { bookingId: 'BK-8903', room: '501', checkIn: '2026-08-29', checkOut: '2026-09-05', amount: 5250, status: 'Active' },
        { bookingId: 'BK-7901', room: '501', checkIn: '2026-06-12', checkOut: '2026-06-18', amount: 4500, status: 'Completed' }
      ]
    },
    {
      id: 'GST-1004',
      name: 'Elena Rostova',
      email: 'elena.rostova@artdesign.ch',
      phone: '+41 79 555 3821',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
      idType: 'Passport',
      idNumber: 'CH-45210988',
      country: 'Switzerland',
      vipTier: 'Gold',
      totalStays: 3,
      totalSpent: 2160,
      currentRoom: '302',
      preferences: ['Quiet room away from elevator', 'Vegan breakfast', 'Organic bathroom amenities'],
      notes: 'Interior architect visiting for the Coastal Design Biennale.',
      stayHistory: [
        { bookingId: 'BK-8904', room: '302', checkIn: '2026-08-29', checkOut: '2026-09-04', amount: 1440, status: 'Active' }
      ]
    },
    {
      id: 'GST-1005',
      name: 'David Miller',
      email: 'david.miller@gmail.com',
      phone: '+1 (555) 439-0192',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
      idType: 'National ID',
      idNumber: 'US-ID-7819203',
      country: 'United States',
      vipTier: 'Silver',
      totalStays: 2,
      totalSpent: 720,
      currentRoom: '102',
      preferences: ['Extra room keycard', 'Ground or 1st floor for easy access'],
      notes: 'Leisure traveler visiting local surf spots.',
      stayHistory: [
        { bookingId: 'BK-8905', room: '102', checkIn: '2026-08-28', checkOut: '2026-08-31', amount: 360, status: 'Active' }
      ]
    },
    {
      id: 'GST-1006',
      name: 'Marcus & Olivia Vance',
      email: 'm.vance@vancemedia.com',
      phone: '+1 (555) 601-8823',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
      idType: 'Passport',
      idNumber: 'US-9912048',
      country: 'United States',
      vipTier: 'Platinum',
      totalStays: 5,
      totalSpent: 5120,
      currentRoom: '402',
      preferences: ['Honeymoon package / Fresh roses', 'Spa booking for 2 daily at 4 PM', 'Late breakfast in bed'],
      notes: 'Celebrating wedding anniversary.',
      stayHistory: [
        { bookingId: 'BK-8906', room: '402', checkIn: '2026-08-27', checkOut: '2026-09-01', amount: 1900, status: 'Active' }
      ]
    },
    {
      id: 'GST-1007',
      name: 'Amina Al-Mansoor',
      email: 'amina.almansoor@gulfinvest.ae',
      phone: '+971 50 123 4567',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
      idType: 'Passport',
      idNumber: 'AE-8901239',
      country: 'United Arab Emirates',
      vipTier: 'Gold',
      totalStays: 3,
      totalSpent: 3450,
      currentRoom: null,
      preferences: ['Halal certified dining only', 'Daily laundry express', 'High floor sunset view'],
      notes: 'Upcoming arrival scheduled for tomorrow.',
      stayHistory: [
        { bookingId: 'BK-8908', room: '401', checkIn: '2026-08-31', checkOut: '2026-09-06', amount: 2280, status: 'Confirmed' }
      ]
    }
  ],
  bookings: [
    {
      id: 'BK-8901',
      guestId: 'GST-1001',
      guestName: 'Sophia Laurent',
      guestEmail: 'sophia.laurent@luxemail.com',
      roomNumber: '201',
      roomType: 'Deluxe Double',
      checkIn: '2026-08-28',
      checkOut: '2026-09-02',
      nights: 5,
      adults: 1,
      children: 0,
      status: 'Confirmed',
      paymentStatus: 'Paid',
      totalAmount: 1140.75,
      createdAt: '2026-08-20'
    },
    {
      id: 'BK-8902',
      guestId: 'GST-1002',
      guestName: 'James Chen',
      guestEmail: 'j.chen@apextechnologies.io',
      roomNumber: '203',
      roomType: 'Executive Suite',
      checkIn: '2026-08-27',
      checkOut: '2026-08-30', // Today's check-out!
      nights: 3,
      adults: 1,
      children: 0,
      status: 'Confirmed',
      paymentStatus: 'Paid',
      totalAmount: 1285.20,
      createdAt: '2026-08-15'
    },
    {
      id: 'BK-8903',
      guestId: 'GST-1003',
      guestName: 'Lord Jonathan Sterling',
      guestEmail: 'sterling.estates@ukholding.co.uk',
      roomNumber: '501',
      roomType: 'Presidential Penthouse',
      checkIn: '2026-08-29',
      checkOut: '2026-09-05',
      nights: 7,
      adults: 2,
      children: 0,
      status: 'Confirmed',
      paymentStatus: 'Paid',
      totalAmount: 6142.50,
      createdAt: '2026-08-10'
    },
    {
      id: 'BK-8904',
      guestId: 'GST-1004',
      guestName: 'Elena Rostova',
      guestEmail: 'elena.rostova@artdesign.ch',
      roomNumber: '302',
      roomType: 'Premier Ocean Deluxe',
      checkIn: '2026-08-29',
      checkOut: '2026-09-04',
      nights: 6,
      adults: 1,
      children: 0,
      status: 'Confirmed',
      paymentStatus: 'Partial',
      totalAmount: 1684.80,
      createdAt: '2026-08-22'
    },
    {
      id: 'BK-8905',
      guestId: 'GST-1005',
      guestName: 'David Miller',
      guestEmail: 'david.miller@gmail.com',
      roomNumber: '102',
      roomType: 'Standard Single',
      checkIn: '2026-08-28',
      checkOut: '2026-08-31',
      nights: 3,
      adults: 1,
      children: 0,
      status: 'Confirmed',
      paymentStatus: 'Paid',
      totalAmount: 421.20,
      createdAt: '2026-08-25'
    },
    {
      id: 'BK-8906',
      guestId: 'GST-1006',
      guestName: 'Marcus & Olivia Vance',
      guestEmail: 'm.vance@vancemedia.com',
      roomNumber: '402',
      roomType: 'Executive Suite',
      checkIn: '2026-08-27',
      checkOut: '2026-09-01',
      nights: 5,
      adults: 2,
      children: 0,
      status: 'Confirmed',
      paymentStatus: 'Paid',
      totalAmount: 2320.00,
      createdAt: '2026-08-18'
    },
    {
      id: 'BK-8907',
      guestId: null,
      guestName: 'Lucas Bernard',
      guestEmail: 'lucas.bernard@paris.fr',
      roomNumber: '103',
      roomType: 'Deluxe Double',
      checkIn: '2026-08-30', // Today's check-in!
      checkOut: '2026-09-03',
      nights: 4,
      adults: 2,
      children: 1,
      status: 'Pending',
      paymentStatus: 'Pending',
      totalAmount: 842.40,
      createdAt: '2026-08-29'
    },
    {
      id: 'BK-8908',
      guestId: 'GST-1007',
      guestName: 'Amina Al-Mansoor',
      guestEmail: 'amina.almansoor@gulfinvest.ae',
      roomNumber: '401',
      roomType: 'Executive Suite',
      checkIn: '2026-08-31',
      checkOut: '2026-09-06',
      nights: 6,
      adults: 2,
      children: 0,
      status: 'Confirmed',
      paymentStatus: 'Paid',
      totalAmount: 2667.60,
      createdAt: '2026-08-24'
    },
    {
      id: 'BK-8909',
      guestId: null,
      guestName: 'Robert & Sarah Henderson',
      guestEmail: 'r.henderson@outlook.com',
      roomNumber: '502',
      roomType: 'Presidential Penthouse',
      checkIn: '2026-09-02',
      checkOut: '2026-09-08',
      nights: 6,
      adults: 2,
      children: 2,
      status: 'Confirmed',
      paymentStatus: 'Partial',
      totalAmount: 5265.00,
      createdAt: '2026-08-26'
    },
    {
      id: 'BK-8910',
      guestId: null,
      guestName: 'Carlos Morales',
      guestEmail: 'carlos.m@techcorp.mx',
      roomNumber: '301',
      roomType: 'Premier Ocean Deluxe',
      checkIn: '2026-08-24',
      checkOut: '2026-08-28',
      nights: 4,
      adults: 1,
      children: 0,
      status: 'Cancelled',
      paymentStatus: 'Refunded',
      totalAmount: 1123.20,
      createdAt: '2026-08-12'
    }
  ],
  invoices: [
    {
      id: 'INV-2026-0891',
      bookingId: 'BK-8902',
      guestName: 'James Chen',
      roomNumber: '203',
      issueDate: '2026-08-30',
      dueDate: '2026-08-30',
      nights: 3,
      roomRate: 340,
      roomCharges: 1020.00,
      services: [
        { name: 'Gourmet In-Room Dining (Filet Mignon & Wine)', category: 'Food & Dining', amount: 115.00, date: '2026-08-28' },
        { name: 'Dry Cleaning Express Suit Service', category: 'Laundry', amount: 45.00, date: '2026-08-29' },
        { name: 'Airport Luxury Sedan Transfer', category: 'Transportation', amount: 65.00, date: '2026-08-27' },
        { name: 'Mini-Bar Consumables', category: 'Mini-Bar', amount: 40.20, date: '2026-08-29' }
      ],
      subtotal: 1285.20,
      taxPercent: 12,
      taxAmount: 154.22,
      serviceChargePercent: 5,
      serviceChargeAmount: 64.26,
      discountAmount: 50.00,
      totalAmount: 1453.68,
      paymentMethod: 'Credit Card (Visa ending in 4092)',
      status: 'Paid'
    },
    {
      id: 'INV-2026-0892',
      bookingId: 'BK-8901',
      guestName: 'Sophia Laurent',
      roomNumber: '201',
      issueDate: '2026-08-28',
      dueDate: '2026-09-02',
      nights: 5,
      roomRate: 195,
      roomCharges: 975.00,
      services: [
        { name: 'Deep Tissue Holistic Spa (90 min)', category: 'Spa & Wellness', amount: 140.00, date: '2026-08-29' },
        { name: 'Artisanal Breakfast in Bed', category: 'Food & Dining', amount: 35.00, date: '2026-08-29' }
      ],
      subtotal: 1150.00,
      taxPercent: 12,
      taxAmount: 138.00,
      serviceChargePercent: 5,
      serviceChargeAmount: 57.50,
      discountAmount: 0.00,
      totalAmount: 1345.50,
      paymentMethod: 'Mastercard (ending in 8812)',
      status: 'Paid'
    },
    {
      id: 'INV-2026-0893',
      bookingId: 'BK-8903',
      guestName: 'Lord Jonathan Sterling',
      roomNumber: '501',
      issueDate: '2026-08-29',
      dueDate: '2026-09-05',
      nights: 7,
      roomRate: 750,
      roomCharges: 5250.00,
      services: [
        { name: 'Private Sommelier Wine Tasting Experience', category: 'Food & Dining', amount: 480.00, date: '2026-08-29' },
        { name: 'VIP Chauffeur Service (Full Day)', category: 'Transportation', amount: 350.00, date: '2026-08-30' },
        { name: 'Couples Rejuvenation Spa Package', category: 'Spa & Wellness', amount: 320.00, date: '2026-08-30' }
      ],
      subtotal: 6400.00,
      taxPercent: 12,
      taxAmount: 768.00,
      serviceChargePercent: 5,
      serviceChargeAmount: 320.00,
      discountAmount: 200.00,
      totalAmount: 7288.00,
      paymentMethod: 'American Express Centurion',
      status: 'Paid'
    },
    {
      id: 'INV-2026-0894',
      bookingId: 'BK-8904',
      guestName: 'Elena Rostova',
      roomNumber: '302',
      issueDate: '2026-08-29',
      dueDate: '2026-09-04',
      nights: 6,
      roomRate: 240,
      roomCharges: 1440.00,
      services: [
        { name: 'Signature Organic Vegan Dinner', category: 'Food & Dining', amount: 85.00, date: '2026-08-29' }
      ],
      subtotal: 1525.00,
      taxPercent: 12,
      taxAmount: 183.00,
      serviceChargePercent: 5,
      serviceChargeAmount: 76.25,
      discountAmount: 0.00,
      totalAmount: 1784.25,
      paymentMethod: 'Apple Pay / UPI',
      status: 'Partial'
    }
  ],
  housekeepingTasks: [
    {
      id: 'TSK-301',
      roomNumber: '104',
      floor: 1,
      roomType: 'Deluxe Double',
      assignedTo: 'Maria Santos',
      staffRole: 'Senior Housekeeper',
      status: 'In Progress',
      priority: 'High',
      type: 'Checkout Turnover',
      estimatedMins: 35,
      startedAt: '13:30',
      checklist: [
        { task: 'Strip and replace bed linens with fresh sheets', done: true },
        { task: 'Sanitize bathroom, mirrors, and replace towels', done: true },
        { task: 'Restock luxury toiletries & tea/coffee station', done: false },
        { task: 'Vacuum carpet & mop balcony tiles', done: false },
        { task: 'Final aroma diffuser and inspection check', done: false }
      ]
    },
    {
      id: 'TSK-302',
      roomNumber: '304',
      floor: 3,
      roomType: 'Deluxe Double',
      assignedTo: 'Elena Gomez',
      staffRole: 'Housekeeper',
      status: 'Pending',
      priority: 'Urgent',
      type: 'Checkout Turnover',
      estimatedMins: 40,
      startedAt: null,
      checklist: [
        { task: 'Change bedding and feather pillows', done: false },
        { task: 'Deep clean bathroom and jacuzzi shower', done: false },
        { task: 'Restock mini-bar inventory', done: false },
        { task: 'Dust surfaces and polish mirrors', done: false },
        { task: 'Safety inspection & smart lock check', done: false }
      ]
    },
    {
      id: 'TSK-303',
      roomNumber: '204',
      floor: 2,
      roomType: 'Executive Suite',
      assignedTo: 'Rajesh Patel',
      staffRole: 'Maintenance Lead',
      status: 'In Progress',
      priority: 'Routine',
      type: 'AC Thermostat Calibration',
      estimatedMins: 60,
      startedAt: '11:15',
      checklist: [
        { task: 'Inspect central HVAC airflow sensors', done: true },
        { task: 'Replace HEPA air filter cartridge', done: true },
        { task: 'Test digital smart thermostat connectivity', done: false }
      ]
    },
    {
      id: 'TSK-304',
      roomNumber: '203',
      floor: 2,
      roomType: 'Executive Suite',
      assignedTo: 'Maria Santos',
      staffRole: 'Senior Housekeeper',
      status: 'Pending',
      priority: 'Urgent',
      type: 'Departing Today - Priority Clean',
      estimatedMins: 45,
      startedAt: null,
      checklist: [
        { task: 'Full suite turnover for next arrival', done: false },
        { task: 'Jacuzzi sterilization', done: false },
        { task: 'Champagne bucket preparation', done: false }
      ]
    },
    {
      id: 'TSK-305',
      roomNumber: '502',
      floor: 5,
      roomType: 'Presidential Penthouse',
      assignedTo: 'Marcus Vance',
      staffRole: 'Executive Butler & Inspector',
      status: 'Inspected',
      priority: 'Routine',
      type: 'VIP Pre-Arrival Deep Inspection',
      estimatedMins: 50,
      startedAt: '10:00',
      checklist: [
        { task: 'Verify temperature is preset to 21°C', done: true },
        { task: 'Arrange fresh orchid floral displays', done: true },
        { task: 'Verify master audio sound system preset', done: true },
        { task: 'Quality audit signed off by Head of Housekeeping', done: true }
      ]
    },
    {
      id: 'TSK-306',
      roomNumber: '101',
      floor: 1,
      roomType: 'Standard Single',
      assignedTo: 'Elena Gomez',
      staffRole: 'Housekeeper',
      status: 'Clean',
      priority: 'Routine',
      type: 'Daily Refresh & Turndown',
      estimatedMins: 20,
      startedAt: '09:00',
      checklist: [
        { task: 'Bed neatly made and cushions arranged', done: true },
        { task: 'Towels replaced and bathroom sanitized', done: true },
        { task: 'Trash emptied and water bottles refilled', done: true }
      ]
    }
  ],
  staff: [
    { id: 'STF-01', name: 'Maria Santos', role: 'Senior Housekeeper', shift: 'Morning (07:00 - 15:30)', activeTasks: 2, completedToday: 5, avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=120&auto=format&fit=crop&q=80', phone: '+1 555-0192' },
    { id: 'STF-02', name: 'Elena Gomez', role: 'Housekeeping Specialist', shift: 'Morning (07:00 - 15:30)', activeTasks: 2, completedToday: 4, avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80', phone: '+1 555-0144' },
    { id: 'STF-03', name: 'Rajesh Patel', role: 'Maintenance Lead', shift: 'Full Day (08:00 - 17:00)', activeTasks: 1, completedToday: 3, avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&auto=format&fit=crop&q=80', phone: '+1 555-0188' },
    { id: 'STF-04', name: 'Alexander Wright', role: 'Head Butler & Concierge', shift: 'Evening (14:00 - 22:30)', activeTasks: 1, completedToday: 6, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&auto=format&fit=crop&q=80', phone: '+1 555-0129' },
    { id: 'STF-05', name: 'Chloe Dubois', role: 'Front Desk Supervisor', shift: 'Morning (06:30 - 15:00)', activeTasks: 0, completedToday: 12, avatar: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=120&auto=format&fit=crop&q=80', phone: '+1 555-0111' }
  ],
  occupancyTrend: [
    { day: 'Mon', occupancy: 72, revenue: 3840 },
    { day: 'Tue', occupancy: 78, revenue: 4120 },
    { day: 'Wed', occupancy: 83, revenue: 4650 },
    { day: 'Thu', occupancy: 88, revenue: 5210 },
    { day: 'Fri', occupancy: 94, revenue: 6890 },
    { day: 'Sat', occupancy: 98, revenue: 7450 },
    { day: 'Sun (Today)', occupancy: 83, revenue: 5180 }
  ]
};

// Data Store Class with PubSub
class StayEaseStore {
  constructor() {
    this.listeners = [];
    this.data = this.loadData();
  }

  loadData() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn('Could not read from localStorage, using default data:', e);
    }
    this.saveData(defaultData);
    return JSON.parse(JSON.stringify(defaultData));
  }

  saveData(data) {
    this.data = data || this.data;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch (e) {
      console.warn('Could not write to localStorage:', e);
    }
    this.notify();
  }

  resetToDefault() {
    this.data = JSON.parse(JSON.stringify(defaultData));
    this.saveData();
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  notify() {
    this.listeners.forEach(fn => {
      try { fn(this.data); } catch (err) { console.error('Store listener error:', err); }
    });
  }

  // --- STATS & KPI GETTERS ---
  getKPIs() {
    const totalRooms = this.data.rooms.length;
    const occupiedRooms = this.data.rooms.filter(r => r.status === 'Occupied').length;
    const availableRooms = this.data.rooms.filter(r => r.status === 'Available').length;
    const cleaningRooms = this.data.rooms.filter(r => r.status === 'Under Cleaning').length;
    const maintenanceRooms = this.data.rooms.filter(r => r.status === 'Under Maintenance').length;

    // Today is simulated as 2026-08-30
    const todayStr = '2026-08-30';
    const todayCheckIns = this.data.bookings.filter(b => b.checkIn === todayStr && b.status !== 'Cancelled').length;
    const todayCheckOuts = this.data.bookings.filter(b => b.checkOut === todayStr && b.status !== 'Cancelled').length;

    // Daily revenue calculation
    const totalDailyRevenue = this.data.invoices
      .filter(i => i.status === 'Paid')
      .reduce((sum, i) => sum + i.totalAmount, 0);

    const occupancyRate = totalRooms > 0 ? Math.round((occupiedRooms / totalRooms) * 100) : 0;

    return {
      totalRooms,
      occupiedRooms,
      availableRooms,
      cleaningRooms,
      maintenanceRooms,
      todayCheckIns,
      todayCheckOuts,
      totalDailyRevenue,
      occupancyRate
    };
  }

  // --- ROOM MUTATIONS ---
  updateRoomStatus(roomId, newStatus, currentGuest = null, checkOut = null) {
    const room = this.data.rooms.find(r => r.id === String(roomId) || r.number === String(roomId));
    if (room) {
      room.status = newStatus;
      if (newStatus === 'Available' || newStatus === 'Under Cleaning' || newStatus === 'Under Maintenance') {
        room.currentGuest = null;
        room.checkOut = null;
      } else if (newStatus === 'Occupied') {
        if (currentGuest) room.currentGuest = currentGuest;
        if (checkOut) room.checkOut = checkOut;
      }
      this.saveData();
    }
  }

  // --- BOOKING MUTATIONS ---
  addBooking(bookingPayload) {
    const newId = 'BK-' + Math.floor(1000 + Math.random() * 9000);
    const nights = parseInt(bookingPayload.nights) || 1;
    const totalAmount = parseFloat(bookingPayload.totalAmount) || 0;

    const booking = {
      id: newId,
      guestId: bookingPayload.guestId || null,
      guestName: bookingPayload.guestName,
      guestEmail: bookingPayload.guestEmail,
      roomNumber: bookingPayload.roomNumber,
      roomType: bookingPayload.roomType || 'Standard',
      checkIn: bookingPayload.checkIn,
      checkOut: bookingPayload.checkOut,
      nights: nights,
      adults: parseInt(bookingPayload.adults) || 1,
      children: parseInt(bookingPayload.children) || 0,
      status: bookingPayload.status || 'Confirmed',
      paymentStatus: bookingPayload.paymentStatus || 'Pending',
      totalAmount: totalAmount,
      createdAt: '2026-08-30'
    };

    this.data.bookings.unshift(booking);

    // Update room status
    const todayStr = '2026-08-30';
    if (booking.checkIn <= todayStr && booking.checkOut >= todayStr) {
      this.updateRoomStatus(booking.roomNumber, 'Occupied', booking.guestName, booking.checkOut);
    }

    // Guest update/creation
    let existingGuest = this.data.guests.find(g => g.email.toLowerCase() === booking.guestEmail.toLowerCase());
    if (!existingGuest) {
      const newGuestId = 'GST-' + Math.floor(1000 + Math.random() * 9000);
      existingGuest = {
        id: newGuestId,
        name: booking.guestName,
        email: booking.guestEmail,
        phone: bookingPayload.phone || '+1 (555) 000-0000',
        avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(booking.guestName)}`,
        idType: bookingPayload.idType || 'Passport',
        idNumber: bookingPayload.idNumber || 'N/A',
        country: bookingPayload.country || 'United States',
        vipTier: 'Silver',
        totalStays: 1,
        totalSpent: totalAmount,
        currentRoom: booking.roomNumber,
        preferences: bookingPayload.preferences ? [bookingPayload.preferences] : ['Standard Luxury Setup'],
        notes: bookingPayload.specialRequests || 'Front desk reservation.',
        stayHistory: [{
          bookingId: newId,
          room: booking.roomNumber,
          checkIn: booking.checkIn,
          checkOut: booking.checkOut,
          amount: totalAmount,
          status: 'Active'
        }]
      };
      this.data.guests.unshift(existingGuest);
      booking.guestId = newGuestId;
    } else {
      existingGuest.totalStays += 1;
      existingGuest.totalSpent += totalAmount;
      existingGuest.currentRoom = booking.roomNumber;
      existingGuest.stayHistory.unshift({
        bookingId: newId,
        room: booking.roomNumber,
        checkIn: booking.checkIn,
        checkOut: booking.checkOut,
        amount: totalAmount,
        status: 'Active'
      });
      booking.guestId = existingGuest.id;
    }

    // Auto generate invoice
    const newInvoiceId = 'INV-2026-' + Math.floor(1000 + Math.random() * 9000);
    const roomRate = (totalAmount / nights) / (1 + this.data.hotelInfo.taxRate + this.data.hotelInfo.serviceTax);
    const roomCharges = roomRate * nights;
    const taxAmount = roomCharges * this.data.hotelInfo.taxRate;
    const serviceChargeAmount = roomCharges * this.data.hotelInfo.serviceTax;

    const invoice = {
      id: newInvoiceId,
      bookingId: newId,
      guestName: booking.guestName,
      roomNumber: booking.roomNumber,
      issueDate: booking.checkIn,
      dueDate: booking.checkOut,
      nights: nights,
      roomRate: Math.round(roomRate),
      roomCharges: parseFloat(roomCharges.toFixed(2)),
      services: [],
      subtotal: parseFloat(roomCharges.toFixed(2)),
      taxPercent: Math.round(this.data.hotelInfo.taxRate * 100),
      taxAmount: parseFloat(taxAmount.toFixed(2)),
      serviceChargePercent: Math.round(this.data.hotelInfo.serviceTax * 100),
      serviceChargeAmount: parseFloat(serviceChargeAmount.toFixed(2)),
      discountAmount: 0,
      totalAmount: parseFloat((roomCharges + taxAmount + serviceChargeAmount).toFixed(2)),
      paymentMethod: booking.paymentStatus === 'Paid' ? 'Credit Card' : 'Pending at Front Desk',
      status: booking.paymentStatus === 'Paid' ? 'Paid' : 'Unpaid'
    };

    this.data.invoices.unshift(invoice);
    this.saveData();
    return booking;
  }

  updateBookingStatus(bookingId, newStatus) {
    const booking = this.data.bookings.find(b => b.id === bookingId);
    if (booking) {
      booking.status = newStatus;
      if (newStatus === 'Checked In') {
        this.updateRoomStatus(booking.roomNumber, 'Occupied', booking.guestName, booking.checkOut);
      } else if (newStatus === 'Checked Out') {
        this.updateRoomStatus(booking.roomNumber, 'Under Cleaning');
        this.addHousekeepingTask({
          roomNumber: booking.roomNumber,
          type: 'Checkout Turnover',
          priority: 'Urgent'
        });
      } else if (newStatus === 'Cancelled') {
        this.updateRoomStatus(booking.roomNumber, 'Available');
      }
      this.saveData();
    }
  }

  // --- INVOICE MUTATIONS ---
  addServiceToInvoice(invoiceId, service) {
    const invoice = this.data.invoices.find(i => i.id === invoiceId);
    if (invoice) {
      invoice.services.push({
        name: service.name,
        category: service.category,
        amount: parseFloat(service.amount),
        date: '2026-08-30'
      });

      const servicesTotal = invoice.services.reduce((s, item) => s + item.amount, 0);
      invoice.subtotal = parseFloat((invoice.roomCharges + servicesTotal).toFixed(2));
      invoice.taxAmount = parseFloat((invoice.subtotal * (invoice.taxPercent / 100)).toFixed(2));
      invoice.serviceChargeAmount = parseFloat((invoice.subtotal * (invoice.serviceChargePercent / 100)).toFixed(2));
      invoice.totalAmount = parseFloat((invoice.subtotal + invoice.taxAmount + invoice.serviceChargeAmount - (invoice.discountAmount || 0)).toFixed(2));

      this.saveData();
    }
  }

  markInvoicePaid(invoiceId, paymentMethod = 'Credit Card') {
    const invoice = this.data.invoices.find(i => i.id === invoiceId);
    if (invoice) {
      invoice.status = 'Paid';
      invoice.paymentMethod = paymentMethod;

      const booking = this.data.bookings.find(b => b.id === invoice.bookingId);
      if (booking) {
        booking.paymentStatus = 'Paid';
      }
      this.saveData();
    }
  }

  // --- HOUSEKEEPING MUTATIONS ---
  addHousekeepingTask(taskPayload) {
    const room = this.data.rooms.find(r => r.number === String(taskPayload.roomNumber));
    const newTask = {
      id: 'TSK-' + Math.floor(100 + Math.random() * 900),
      roomNumber: String(taskPayload.roomNumber),
      floor: room ? room.floor : 1,
      roomType: room ? room.category : 'Deluxe Room',
      assignedTo: taskPayload.assignedTo || 'Elena Gomez',
      staffRole: 'Housekeeper',
      status: 'Pending',
      priority: taskPayload.priority || 'Routine',
      type: taskPayload.type || 'Room Refresh',
      estimatedMins: 30,
      startedAt: null,
      checklist: [
        { task: 'Strip and change bedding with fresh luxury linens', done: false },
        { task: 'Deep sanitize bathroom and replace bathrobes/towels', done: false },
        { task: 'Restock luxury vanity amenities & Nespresso pods', done: false },
        { task: 'Vacuum floor, polish glass & inspect smart controls', done: false }
      ]
    };
    this.data.housekeepingTasks.unshift(newTask);
    this.saveData();
  }

  updateTaskStatus(taskId, newStatus) {
    const task = this.data.housekeepingTasks.find(t => t.id === taskId);
    if (task) {
      task.status = newStatus;
      if (newStatus === 'In Progress' && !task.startedAt) {
        task.startedAt = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      }
      if (newStatus === 'Clean') {
        task.checklist.forEach(item => item.done = true);
        this.updateRoomStatus(task.roomNumber, 'Available');
      }
      this.saveData();
    }
  }

  toggleChecklistItem(taskId, index) {
    const task = this.data.housekeepingTasks.find(t => t.id === taskId);
    if (task && task.checklist[index]) {
      task.checklist[index].done = !task.checklist[index].done;
      const allDone = task.checklist.every(item => item.done);
      if (allDone) {
        task.status = 'Clean';
        this.updateRoomStatus(task.roomNumber, 'Available');
      }
      this.saveData();
    }
  }
}

// Global store instance
window.store = new StayEaseStore();
