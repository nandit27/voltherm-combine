// Admin data management utilities

export interface Product {
    id: number;
    backendId?: string; // Original backend UUID for updates
    title: string;
    description: string;
    image: string;
    specs: string[];
    color?: string; // Optional color gradient for carousel/display
    category?: string;
    subCategoryId?: string; // Link to SubCategory
    categoryId?: string; // Deprecated - for backward compatibility
    visible?: boolean;
    available?: boolean; // Product availability for store
    featured?: boolean; // Product featured on home page slider
    price?: number; // Optional price field
    capacity?: string; // Battery capacity (e.g., "75 kWh")
    voltage?: string; // Battery voltage (e.g., "400V")
    technicalSpecs?: Array<{ key: string; value: string }>; // Technical specifications (max 6)
    pdfDownloadUrl?: string; // URL for downloadable product datasheet
}

export interface MainCategory {
    id: string;
    name: string;
    slug: string;
    description: string;
    image: string;
    visible: boolean;
    order: number;
}

export interface SubCategory {
    id: string;
    mainCategoryId: string; // Link to MainCategory
    name: string;
    slug: string;
    description: string;
    icon: string; // Icon name or emoji
    visible: boolean;
    order: number;
}

// For backward compatibility
export interface Category {
    id: string;
    name: string;
    slug: string;
    description: string;
    icon?: string; // Icon name or emoji
    visible: boolean;
    order: number;
}

export interface Inquiry {
    id: string;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    companyName?: string;
    requirements: string;
    products: {
        id: number;
        title: string;
        quantity: number;
    }[];
    status: 'new' | 'in-progress' | 'completed' | 'rejected';
    createdAt: number;
    notes?: string;
}

export interface Certificate {
    id: string;
    src: string;
    alt: string;
    title: string;
}

export interface ContactInfo {
    sales: {
        email: string;
        phone: string;
    };
    business: {
        email: string;
    };
    support: {
        phone: string;
    };
    socialMedia?: {
        facebook?: string;
        instagram?: string;
        linkedin?: string;
        twitter?: string;
        indiamart?: string;
    };
    mainAddress?: {
        companyName: string;
        addressLine1: string;
        addressLine2: string;
        city: string;
        state: string;
        pincode: string;
        phoneNumber: string;
        gst?: string;
        mapUrl?: string;
    };
    branches?: Array<{
        id: string;
        name: string;
        addressLine1: string;
        addressLine2: string;
        city: string;
        state: string;
        pincode: string;
        phone: string;
        mapUrl?: string;
    }>;
}

export interface Section {
    id: string;
    title: string;
    content: string;
    visible: boolean;
}

export const defaultMainCategories: MainCategory[] = [
    {
        id: 'main1',
        name: 'Electric Vehicles Batteries',
        slug: 'electric-vehicles',
        description: 'High-performance lithium battery solutions for 2-wheelers, 3-wheelers, and industrial EV applications.',
        image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&auto=format',
        visible: true,
        order: 1
    },
    {
        id: 'main2',
        name: 'Solar Batteries & Solar Products',
        slug: 'solar',
        description: 'Complete solar energy solutions including batteries, street lights, smart benches, and solar gadgets.',
        image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&auto=format',
        visible: true,
        order: 2
    },
    {
        id: 'main3',
        name: 'Drone Batteries',
        slug: 'drone-batteries',
        description: 'Made in India SMART Drone Battery Packs with remote monitoring and active cell balancing.',
        image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&auto=format',
        visible: true,
        order: 3
    },
    {
        id: 'main4',
        name: 'Telecom & Industrial Solutions',
        slug: 'telecom-industrial',
        description: 'High energy density lithium batteries for telecom towers, data centers, and industrial applications.',
        image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&auto=format',
        visible: true,
        order: 4
    }
];

export const defaultSubCategories: SubCategory[] = [
    // Electric Vehicles Batteries
    {
        id: 'sub1',
        mainCategoryId: 'main1',
        name: '2W/3W EV Batteries',
        slug: '2w-3w-ev-batteries',
        description: 'Lithium batteries for 2-wheeler and 3-wheeler electric vehicles with smart BMS and thermal management',
        icon: 'Bike',
        visible: true,
        order: 1
    },
    {
        id: 'sub2',
        mainCategoryId: 'main1',
        name: 'Industrial Stackable Packs',
        slug: 'industrial-stackable-packs',
        description: 'High voltage stackable battery packs (110 Vdc & 240 Vdc) for industrial EV applications',
        icon: 'BatteryCharging',
        visible: true,
        order: 2
    },
    {
        id: 'sub3',
        mainCategoryId: 'main1',
        name: 'Small Device Batteries',
        slug: 'small-device-batteries',
        description: 'Small lithium batteries for POS machines, printers, smoke detectors, and fire alarm systems',
        icon: 'Smartphone',
        visible: true,
        order: 3
    },
    // Solar Batteries & Products
    {
        id: 'sub4',
        mainCategoryId: 'main2',
        name: 'Solar Energy Storage',
        slug: 'solar-energy-storage',
        description: 'Energy storage systems for solar, industrial, residential, and data center applications',
        icon: 'Sun',
        visible: true,
        order: 1
    },
    {
        id: 'sub5',
        mainCategoryId: 'main2',
        name: 'Solar Smart Furniture',
        slug: 'solar-smart-furniture',
        description: 'Solar-powered smart park benches and advertising benches with Wi-Fi and charging',
        icon: 'TreePine',
        visible: true,
        order: 2
    },
    {
        id: 'sub6',
        mainCategoryId: 'main2',
        name: 'Solar Gadgets & Lights',
        slug: 'solar-gadgets-lights',
        description: 'Solar street lights, power banks, table lamps, decorative lights, and emergency lights',
        icon: 'Lightbulb',
        visible: true,
        order: 3
    },
    {
        id: 'sub7',
        mainCategoryId: 'main2',
        name: 'Off-grid & Portable',
        slug: 'off-grid-portable',
        description: 'Off-grid solar systems, portable solar powerhouses, and solar advertisement boards',
        icon: 'Zap',
        visible: true,
        order: 4
    },
    // Drone Batteries
    {
        id: 'sub8',
        mainCategoryId: 'main3',
        name: 'Drone Battery Packs',
        slug: 'drone-battery-packs',
        description: 'Made in India SMART Drone Battery Packs with remote monitoring and active balancing',
        icon: 'Plane',
        visible: true,
        order: 1
    },
    // Telecom & Industrial
    {
        id: 'sub9',
        mainCategoryId: 'main4',
        name: 'Telecom Batteries',
        slug: 'telecom-batteries',
        description: 'Lithium batteries for telecom sector with rack-mounted stackable design and RS485/RS232 communication',
        icon: 'Radio',
        visible: true,
        order: 1
    },
    {
        id: 'sub10',
        mainCategoryId: 'main4',
        name: 'Raw Materials & BMS',
        slug: 'raw-materials-bms',
        description: 'Smart BMS, cell holders, connectors, epoxy sheets, and raw materials for battery pack manufacturing',
        icon: 'Settings',
        visible: true,
        order: 2
    }
];

// Backward compatibility - return sub-categories as categories
export const defaultCategories: Category[] = defaultSubCategories.map(sub => ({
    ...sub,
    icon: sub.icon
}));

export const defaultProducts: Product[] = [
    // === Electric Vehicles Batteries (main1) ===
    {
        id: 1,
        title: 'Lithium Batteries for 2W/3W Electric Vehicles',
        description:
            'High-performance lithium battery packs for 2-wheeler and 3-wheeler electric vehicles featuring active/passive advanced thermal management, quick charge capability, and built-in active balancing smart BMS for comprehensive protection.',
        image: '/images/products/2w-3wbattery.jpg',
        specs: ['Smart BMS', 'Quick Charge', 'Thermal Management', 'Cost-Effective', '3 Year Warranty'],
        color: 'from-teal-500 to-cyan-400',
        visible: true,
        available: true,
        featured: true,
        subCategoryId: 'sub1',
        categoryId: 'sub1',
        technicalSpecs: [
            { key: 'BMS', value: 'Active/Passive Smart BMS' },
            { key: 'Thermal Management', value: 'Advanced Active/Passive System' },
            { key: 'Round Trip Efficiency', value: '100%' },
            { key: 'Warranty', value: '3 Years' },
            { key: 'Enclosure', value: 'Customized Tough Enclosure' }
        ]
    },
    {
        id: 2,
        title: 'Industrial Stackable Battery Pack',
        description:
            'High voltage battery packs available in 110 Vdc and 240 Vdc configurations. Features lightweight aluminium extrusion cabinets with over charge, under voltage, over temperature, and short circuit protection.',
        image: '/images/products/industrialstackable.jpg',
        specs: ['110-240 Vdc', 'Lightweight', 'Stackable', 'Fuel Gauge', 'Small Footprint'],
        color: 'from-slate-500 to-gray-600',
        visible: true,
        available: true,
        featured: true,
        subCategoryId: 'sub2',
        categoryId: 'sub2',
        technicalSpecs: [
            { key: 'Voltage Options', value: '110 Vdc & 240 Vdc' },
            { key: 'Cabinet Material', value: 'Lightweight Aluminium Extrusion' },
            { key: 'Protection', value: 'Over Charge, Under Voltage, Over Temp, Short Circuit' },
            { key: 'SOC Monitoring', value: 'Fuel Gauge' },
            { key: 'Footprint', value: 'Small Footprints' }
        ]
    },
    {
        id: 3,
        title: 'Small Lithium Batteries for Electronic Devices',
        description:
            'Compact lithium batteries designed for a wide range of electronic devices including solar lights, LED lights, emergency lights, POS machines, ticket/receipt printers, smoke detectors, fire alarm systems, Wi-Fi modem/routers, and toys.',
        image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=800&auto=format&fit=crop',
        specs: ['Compact', 'Versatile', 'Multi-Device', 'Reliable'],
        color: 'from-purple-500 to-pink-400',
        visible: true,
        available: true,
        subCategoryId: 'sub3',
        categoryId: 'sub3',
        technicalSpecs: [
            { key: 'Applications', value: 'Solar Lights, LED, Emergency Lights' },
            { key: 'Devices', value: 'POS Machines, Printers, Smoke Detectors' },
            { key: 'IoT', value: 'Wi-Fi Modem/Routers' },
            { key: 'Safety', value: 'Fire Alarm Systems' }
        ]
    },
    // === Solar Batteries & Products (main2) ===
    {
        id: 4,
        title: 'Energy Storage System',
        description:
            'Versatile energy storage solutions suitable for solar applications, industrial use, data centers, server rooms, and residential applications. Reliable power backup with advanced lithium battery technology.',
        image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&auto=format',
        specs: ['Solar Ready', 'Industrial Grade', 'Residential', 'Data Centers'],
        color: 'from-blue-500 to-cyan-400',
        visible: true,
        available: true,
        featured: true,
        subCategoryId: 'sub4',
        categoryId: 'sub4',
        technicalSpecs: [
            { key: 'Applications', value: 'Solar, Industrial, Residential' },
            { key: 'Data Centers', value: 'Server Room Backup' },
            { key: 'Battery Type', value: 'Lithium-based' },
            { key: 'Scalability', value: 'Modular Design' }
        ]
    },
    {
        id: 5,
        title: 'Off-grid Solar System',
        description:
            'Complete off-grid solar power system with lithium batteries offering prolonged lifespan. Includes LED lights, DC fan, mobile charging capabilities with long backup hours and 5-years warranty.',
        image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=800&auto=format&fit=crop',
        specs: ['Off-grid', '5-Year Warranty', 'Long Backup', 'Mobile Charging'],
        color: 'from-amber-500 to-orange-400',
        visible: true,
        available: true,
        featured: true,
        subCategoryId: 'sub7',
        categoryId: 'sub7',
        technicalSpecs: [
            { key: 'Warranty', value: '5 Years for the System' },
            { key: 'Battery', value: 'Lithium with Prolonged Lifespan' },
            { key: 'Includes', value: 'LED Lights, DC Fan, Mobile Charging' },
            { key: 'Backup', value: 'Long Backup Hours' }
        ]
    },
    {
        id: 6,
        title: 'Solar Smart Park Bench',
        description:
            'Enjoy your leisure time with full connectivity and power backup. Features Wi-Fi connectivity, laptop and smartphone charging, solar-powered Li-ion battery system, warm LED lights, and all-weather protection. Fully customizable.',
        image: '/images/products/smartparkbench.jpg',
        specs: ['Wi-Fi', 'Solar Powered', 'Phone Charging', 'All-Weather', 'Customizable'],
        color: 'from-green-500 to-emerald-400',
        visible: true,
        available: true,
        featured: true,
        subCategoryId: 'sub5',
        categoryId: 'sub5',
        technicalSpecs: [
            { key: 'Connectivity', value: 'Wi-Fi, Laptop & Smartphone Charging' },
            { key: 'Power', value: 'Solar-powered Li-ion Battery System' },
            { key: 'Lighting', value: 'Warm LED Lights' },
            { key: 'Protection', value: 'All-Weather Protection' },
            { key: 'Customization', value: 'Fully Customizable' }
        ]
    },
    {
        id: 7,
        title: 'Solar Smart Bench with Advertising Screen',
        description:
            'A bench that pays for itself with an integrated advertising screen. Features solar-powered Li-ion battery system, Wi-Fi connectivity, laptop and smartphone charging, warm LED lights, and all-weather protection.',
        image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=800&auto=format&fit=crop',
        specs: ['Advertising Screen', 'Solar Powered', 'Wi-Fi', 'Revenue Generating'],
        color: 'from-yellow-500 to-amber-400',
        visible: true,
        available: true,
        subCategoryId: 'sub5',
        categoryId: 'sub5',
        technicalSpecs: [
            { key: 'Revenue', value: 'Built-in Advertising Screen' },
            { key: 'Connectivity', value: 'Wi-Fi, Laptop & Smartphone Charging' },
            { key: 'Power', value: 'Solar-powered Li-ion Battery System' },
            { key: 'Lighting', value: 'Warm LED Lights' },
            { key: 'Protection', value: 'All-Weather Protection' }
        ]
    },
    {
        id: 8,
        title: 'Portable Solar Powerhouse',
        description:
            'A portable power-house based on high-density Li-ion batteries. Perfect companion for outings, tours, picnics, and adventurous trips. Features LED dashboard, car charger, and power adapter options.',
        image: '/images/products/powerhouse.jpeg',
        specs: ['Portable', 'High-Density', 'LED Dashboard', 'Car Charger', 'Compact'],
        color: 'from-orange-500 to-red-400',
        visible: true,
        available: true,
        subCategoryId: 'sub7',
        categoryId: 'sub7',
        technicalSpecs: [
            { key: 'Battery', value: 'High-Density Li-ion' },
            { key: 'Charging', value: 'Laptops, Speakers, Camera, Smartphones' },
            { key: 'Dashboard', value: 'LED Dashboard' },
            { key: 'Power Options', value: 'Car Charger, Power Adapter' },
            { key: 'Design', value: 'Light-weight and Compact' }
        ]
    },
    {
        id: 9,
        title: 'Solar Advertisement Boards',
        description:
            'Advertise your products on well-lit large screens powered by solar. Maintenance-free and long-lasting system that increases your outreach even at far-out places. Let solar take care of your electricity bill for years.',
        image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=800&auto=format&fit=crop',
        specs: ['Solar Powered', 'Maintenance Free', 'Large Screen', 'Far Outreach'],
        color: 'from-blue-500 to-indigo-400',
        visible: true,
        available: true,
        subCategoryId: 'sub7',
        categoryId: 'sub7',
        technicalSpecs: [
            { key: 'Power', value: 'Solar Powered' },
            { key: 'Maintenance', value: 'Maintenance Free' },
            { key: 'Lifespan', value: 'Long-lasting System' },
            { key: 'Outreach', value: 'Effective at Far-out Places' }
        ]
    },
    {
        id: 10,
        title: 'Solar Gadgets Collection',
        description:
            'Complete range of solar-powered gadgets including solar power banks, table lamps, wall-mounted lights, decorative lights, pillar lamps, stud lights, and emergency lights.',
        image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=800&auto=format&fit=crop',
        specs: ['Power Bank', 'Table Lamps', 'Wall Lights', 'Decorative', 'Emergency'],
        color: 'from-yellow-500 to-orange-400',
        visible: true,
        available: true,
        subCategoryId: 'sub6',
        categoryId: 'sub6',
        technicalSpecs: [
            { key: 'Power Bank', value: 'Solar Power Bank' },
            { key: 'Indoor Lighting', value: 'Table Lamps, Wall-mounted Lights' },
            { key: 'Outdoor Lighting', value: 'Decorative Lights, Pillar Lamps, Stud Lights' },
            { key: 'Emergency', value: 'Emergency Lights' }
        ]
    },
    {
        id: 11,
        title: 'Solar Street Lights',
        description:
            'Lithium battery-powered street lights with integrated solar panel. Features best quality casing, over charge protection, under voltage protection, over temperature protection, short circuit protection, and 5 years warranty.',
        image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=800&auto=format&fit=crop',
        specs: ['Solar Panel', '5-Year Warranty', 'Integrated Design', 'Auto Protection'],
        color: 'from-slate-500 to-gray-600',
        visible: true,
        available: true,
        subCategoryId: 'sub6',
        categoryId: 'sub6',
        technicalSpecs: [
            { key: 'Battery', value: 'Lithium Battery Powered' },
            { key: 'Panel', value: 'Integrated Solar Panel' },
            { key: 'Protection', value: 'Over Charge, Under Voltage, Over Temp, Short Circuit' },
            { key: 'Warranty', value: '5 Years' },
            { key: 'Casing', value: 'Best Quality Casing' }
        ]
    },
    // === Drone Batteries (main3) ===
    {
        id: 12,
        title: 'SMART Drone Battery Pack',
        description:
            'Made in India SMART Drone Battery Packs with remote battery monitoring, cell-level voltage active balancing, soft charging feature when cell goes below 3V, over charge and discharge protection, and high discharge current capability.',
        image: 'https://5.imimg.com/data5/ANDROID/Default/2025/9/546735543/OQ/MC/GY/100678072/product-jpeg.jpg',
        specs: ['Made in India', 'Remote Monitoring', 'Active Balancing', 'High Discharge', 'BIS Certified'],
        color: 'from-red-500 to-pink-400',
        visible: true,
        available: true,
        featured: true,
        subCategoryId: 'sub8',
        categoryId: 'sub8',
        technicalSpecs: [
            { key: 'Monitoring', value: 'Remote Battery Monitoring' },
            { key: 'Balancing', value: 'Cell-level Voltage Active Balancing' },
            { key: 'Soft Charging', value: 'When Cell Goes Below 3V' },
            { key: 'Protection', value: 'Over Charge and Discharge Protection' },
            { key: 'Discharge', value: 'High Discharge Current Capability' },
            { key: 'Certification', value: 'BIS & ISO Certified' }
        ]
    },
    // === Telecom & Industrial (main4) ===
    {
        id: 13,
        title: 'Lithium Batteries for Telecom Sector',
        description:
            'High energy density lithium batteries designed for telecom applications. Features stackable rack-mounted design, fuel gauge, RS485/RS232 communication protocol, unique space-saving design, and advanced BMS.',
        image: '/images/products/telecom.jpg',
        specs: ['Rack Mounted', 'Stackable', 'RS485/RS232', 'Space Saving', 'Advanced BMS'],
        color: 'from-teal-500 to-cyan-400',
        visible: true,
        available: true,
        featured: true,
        subCategoryId: 'sub9',
        categoryId: 'sub9',
        technicalSpecs: [
            { key: 'Energy Density', value: 'High Energy Density' },
            { key: 'Mounting', value: 'Stackable Rack Mounted' },
            { key: 'Communication', value: 'RS485/RS232' },
            { key: 'BMS', value: 'Advanced BMS' },
            { key: 'Design', value: 'Unique Space Saving Design' },
            { key: 'Fuel Gauge', value: 'Fuel Gauge for SOC' }
        ]
    },
    {
        id: 14,
        title: 'Raw Materials for Battery Pack',
        description:
            'Complete range of raw materials for battery pack manufacturing including Smart BMS (up to 24S and 77V, waterproof with balance and temperature sensor), epoxy sheets, Anderson connectors, cell holders, PVC heat shrink, nickel strips, insulation tapes, and protection circuits.',
        image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&auto=format',
        specs: ['Smart BMS', 'Connectors', 'Cell Holders', 'Nickel Strips', 'Insulation'],
        color: 'from-gray-500 to-slate-600',
        visible: true,
        available: true,
        subCategoryId: 'sub10',
        categoryId: 'sub10',
        technicalSpecs: [
            { key: 'BMS Range', value: 'Up to 24S and 77V' },
            { key: 'BMS Features', value: 'Waterproof, Balance, Temperature Sensor' },
            { key: 'Materials', value: 'Epoxy Sheets, Anderson Connectors, Cell Holders' },
            { key: 'Accessories', value: 'PVC Heat Shrink, Nickel Strips, Insulation Tapes' },
            { key: 'BMS Warranty', value: '1 Year Warranty' }
        ]
    }
];

export const defaultCertificates: Certificate[] = [
    {
        id: 'cert1',
        src: '/certificate/c1.png',
        alt: 'ISO Certificate 1',
        title: 'International Standard'
    },
    {
        id: 'cert2',
        src: '/certificate/c2.png',
        alt: 'ISO Certificate 2',
        title: 'Quality Management'
    },
    {
        id: 'cert3',
        src: '/certificate/c3.png',
        alt: 'ISO Certificate 3',
        title: 'Compliance'
    }
];

export const defaultContactInfo: ContactInfo = {
    sales: {
        email: 'Sales@VolthermTechnologies.com',
        phone: '+91-7485918169'
    },
    business: {
        email: 'Info@VolthermTechnologies.com'
    },
    support: {
        phone: '+91-9998974127'
    },
    socialMedia: {
        facebook: 'https://www.facebook.com/voltherm',
        instagram: 'https://www.instagram.com/volthermtech',
        linkedin: 'https://www.linkedin.com/company/volthermtechnologies',
        twitter: 'https://x.com/voltherm',
        indiamart: 'https://www.indiamart.com/voltherm-technologies'
    },
    mainAddress: {
        companyName: 'Voltherm Technologies',
        addressLine1: 'Plot No. B-5/2, Electronics Estate GIDC',
        addressLine2: 'Sector 25',
        city: 'Gandhinagar',
        state: 'Gujarat',
        pincode: '382024',
        phoneNumber: '+91-7485918169'
    },
    branches: [
        {
            id: 'branch1',
            name: 'Branch Office - Rajkot',
            addressLine1: 'Plot No. 103, Ruda Transport Nagar',
            addressLine2: 'Nr. Sat Hanuman, Ahmedabad Highway, Navagam',
            city: 'Rajkot',
            state: 'Gujarat',
            pincode: '360001',
            phone: '+91-9409421304'
        }
    ]
};

// Storage keys
const STORAGE_KEYS = {
    PRODUCTS: 'voltherm_products',
    CERTIFICATES: 'voltherm_certificates',
    CONTACT: 'voltherm_contact',
    SECTIONS: 'voltherm_sections',
    INQUIRIES: 'voltherm_inquiries',
    CATEGORIES: 'voltherm_categories',
    MAIN_CATEGORIES: 'voltherm_main_categories',
    SUB_CATEGORIES: 'voltherm_sub_categories'
};

// Data management functions
export function getProducts(): Product[] {
    if (typeof window === 'undefined') return defaultProducts;
    const stored = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    return stored ? JSON.parse(stored) : defaultProducts;
}

export function saveProducts(products: Product[]) {
    if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    }
}

export function getCertificates(): Certificate[] {
    if (typeof window === 'undefined') return defaultCertificates;
    const stored = localStorage.getItem(STORAGE_KEYS.CERTIFICATES);
    return stored ? JSON.parse(stored) : defaultCertificates;
}

export function saveCertificates(certificates: Certificate[]) {
    if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEYS.CERTIFICATES, JSON.stringify(certificates));
    }
}

export function getContactInfo(): ContactInfo {
    if (typeof window === 'undefined') return defaultContactInfo;
    const stored = localStorage.getItem(STORAGE_KEYS.CONTACT);
    return stored ? JSON.parse(stored) : defaultContactInfo;
}

export function saveContactInfo(contact: ContactInfo) {
    if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEYS.CONTACT, JSON.stringify(contact));
    }
}

export function getSections(): Section[] {
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem(STORAGE_KEYS.SECTIONS);
    return stored ? JSON.parse(stored) : [];
}

export function saveSections(sections: Section[]) {
    if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEYS.SECTIONS, JSON.stringify(sections));
    }
}

// Inquiry management functions
export function getInquiries(): Inquiry[] {
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem(STORAGE_KEYS.INQUIRIES);
    return stored ? JSON.parse(stored) : [];
}

export function saveInquiries(inquiries: Inquiry[]) {
    if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(inquiries));
    }
}

export function addInquiry(inquiry: Omit<Inquiry, 'id' | 'createdAt' | 'status'>): Inquiry {
    const newInquiry: Inquiry = {
        ...inquiry,
        id: `INQ${Date.now()}`,
        createdAt: Date.now(),
        status: 'new'
    };
    
    const inquiries = getInquiries();
    inquiries.unshift(newInquiry);
    saveInquiries(inquiries);
    
    return newInquiry;
}

export function updateInquiryStatus(id: string, status: Inquiry['status'], notes?: string) {
    const inquiries = getInquiries();
    const updated = inquiries.map(inq => 
        inq.id === id ? { ...inq, status, notes: notes || inq.notes } : inq
    );
    saveInquiries(updated);
}

export function deleteInquiry(id: string) {
    const inquiries = getInquiries();
    const filtered = inquiries.filter(inq => inq.id !== id);
    saveInquiries(filtered);
}

// Category management functions
export function getCategories(): Category[] {
    if (typeof window === 'undefined') return defaultCategories;
    const stored = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
    return stored ? JSON.parse(stored) : defaultCategories;
}

export function saveCategories(categories: Category[]) {
    if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
    }
}

export function addCategory(category: Omit<Category, 'id' | 'order'>): Category {
    const categories = getCategories();
    const newCategory: Category = {
        ...category,
        id: `cat${Date.now()}`,
        order: categories.length + 1
    };
    
    categories.push(newCategory);
    saveCategories(categories);
    
    return newCategory;
}

export function updateCategory(id: string, updates: Partial<Category>) {
    const categories = getCategories();
    const updated = categories.map(cat => 
        cat.id === id ? { ...cat, ...updates } : cat
    );
    saveCategories(updated);
}

export function deleteCategory(id: string) {
    const categories = getCategories();
    const filtered = categories.filter(cat => cat.id !== id);
    
    // Reorder remaining categories
    const reordered = filtered.map((cat, index) => ({
        ...cat,
        order: index + 1
    }));
    
    saveCategories(reordered);
    
    // Also remove categoryId from products
    const products = getProducts();
    const updatedProducts = products.map(p => 
        p.categoryId === id ? { ...p, categoryId: undefined } : p
    );
    saveProducts(updatedProducts);
}

export function reorderCategories(categoryIds: string[]) {
    const categories = getCategories();
    const reordered = categoryIds.map((id, index) => {
        const cat = categories.find(c => c.id === id);
        return cat ? { ...cat, order: index + 1 } : null;
    }).filter(Boolean) as Category[];
    
    saveCategories(reordered);
}

// Main Category management functions
export function getMainCategories(): MainCategory[] {
    if (typeof window === 'undefined') return defaultMainCategories;
    const stored = localStorage.getItem(STORAGE_KEYS.MAIN_CATEGORIES);
    return stored ? JSON.parse(stored) : defaultMainCategories;
}

export function saveMainCategories(categories: MainCategory[]) {
    if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEYS.MAIN_CATEGORIES, JSON.stringify(categories));
    }
}

export function addMainCategory(category: Omit<MainCategory, 'id' | 'order'>): MainCategory {
    const categories = getMainCategories();
    const newCategory: MainCategory = {
        ...category,
        id: `main${Date.now()}`,
        order: categories.length + 1
    };
    
    categories.push(newCategory);
    saveMainCategories(categories);
    
    return newCategory;
}

export function updateMainCategory(id: string, updates: Partial<MainCategory>) {
    const categories = getMainCategories();
    const updated = categories.map(cat => 
        cat.id === id ? { ...cat, ...updates } : cat
    );
    saveMainCategories(updated);
}

export function deleteMainCategory(id: string) {
    const categories = getMainCategories();
    const filtered = categories.filter(cat => cat.id !== id);
    
    // Reorder remaining categories
    const reordered = filtered.map((cat, index) => ({
        ...cat,
        order: index + 1
    }));
    
    saveMainCategories(reordered);
    
    // Also delete all sub-categories under this main category
    const subCategories = getSubCategories();
    const filteredSubs = subCategories.filter(sub => sub.mainCategoryId !== id);
    saveSubCategories(filteredSubs);
    
    // Remove subCategoryId from affected products
    const products = getProducts();
    const affectedSubIds = subCategories
        .filter(sub => sub.mainCategoryId === id)
        .map(sub => sub.id);
    const updatedProducts = products.map(p => 
        affectedSubIds.includes(p.subCategoryId || '') 
            ? { ...p, subCategoryId: undefined, categoryId: undefined } 
            : p
    );
    saveProducts(updatedProducts);
}

// Sub-Category management functions
export function getSubCategories(): SubCategory[] {
    if (typeof window === 'undefined') return defaultSubCategories;
    const stored = localStorage.getItem(STORAGE_KEYS.SUB_CATEGORIES);
    return stored ? JSON.parse(stored) : defaultSubCategories;
}

export function getSubCategoriesByMainCategory(mainCategoryId: string): SubCategory[] {
    return getSubCategories().filter(sub => sub.mainCategoryId === mainCategoryId);
}

export function saveSubCategories(categories: SubCategory[]) {
    if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEYS.SUB_CATEGORIES, JSON.stringify(categories));
    }
}

export function addSubCategory(category: Omit<SubCategory, 'id' | 'order'>): SubCategory {
    const categories = getSubCategories();
    const sameCategorySubCategories = categories.filter(c => c.mainCategoryId === category.mainCategoryId);
    const newCategory: SubCategory = {
        ...category,
        id: `sub${Date.now()}`,
        order: sameCategorySubCategories.length + 1
    };
    
    categories.push(newCategory);
    saveSubCategories(categories);
    
    return newCategory;
}

export function updateSubCategory(id: string, updates: Partial<SubCategory>) {
    const categories = getSubCategories();
    const updated = categories.map(cat => 
        cat.id === id ? { ...cat, ...updates } : cat
    );
    saveSubCategories(updated);
}

export function deleteSubCategory(id: string) {
    const categories = getSubCategories();
    const filtered = categories.filter(cat => cat.id !== id);
    saveSubCategories(filtered);
    
    // Also remove subCategoryId from products
    const products = getProducts();
    const updatedProducts = products.map(p => 
        p.subCategoryId === id ? { ...p, subCategoryId: undefined, categoryId: undefined } : p
    );
    saveProducts(updatedProducts);
}
