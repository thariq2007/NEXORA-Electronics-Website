/**
 * NEXORA Campaign Website Configuration
 * -------------------------------------
 * Centralized content & branding configuration.
 * Replace values here to adapt this template for any electronics brand or campaign.
 */

window.NEXORA_CONFIG = {
  brand: {
    name: "NEXORA",
    tagline: "Next-Gen Personal Technology",
    description:
      "Engineering intelligent devices, precision hardware, and connected ecosystems designed for modern life.",
    copyright: "© 2026 NEXORA Technologies. All rights reserved. ",
  },

  announcement: {
    message: "NEXT-GEN TECHNOLOGY. BETTER EVERYDAY.",
    linkText: "Explore X1 Series",
    linkHref: "#featured",
  },

  navigation: [
    { label: "Home", href: "#home" },
    { label: "Products", href: "#products" },
    { label: "Innovation", href: "#innovation" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],

  navCta: {
    label: "Explore Collection",
    href: "#trending",
  },

  hero: {
    eyebrow: "2026 FLAGSHIP CAMPAIGN",
    heading: "TECHNOLOGY THAT MOVES YOU FORWARD.",
    description:
      "Discover smarter devices, powerful performance, and technology designed for the way you live.",
    primaryCta: {
      label: "Explore Products",
      href: "#products",
    },
    secondaryCta: {
      label: "Discover Innovation",
      href: "#innovation",
    },
    image: "assets/images/hero-device.jpg",
    imageAlt: "NEXORA flagship smartphone with luminous violet and cyan edge-to-edge display",
    stats: [
      { value: "4nm", label: "Neural Architecture" },
      { value: "120Hz", label: "Adaptive AMOLED" },
      { value: "48hr", label: "Ecosystem Battery" },
    ],
  },

  featuredProduct: {
    sectionHeading: "MEET THE NEXT GENERATION",
    badge: "FLAGSHIP RELEASE",
    name: "NEXORA X1 PRO",
    description:
      "Crafted from aerospace-grade titanium with an adaptive 120Hz OLED display, AI-accelerated imaging, and all-day thermal efficiency.",
    startingPriceLabel: "Starting at",
    price: "₹49,999",
    ctaLabel: "Discover More",
    ctaHref: "#trending",
    image: "assets/images/featured-x1-pro.jpg",
    imageAlt: "NEXORA X1 Pro dual view showing titanium camera array and edge-to-edge OLED screen",
    features: [
      {
        title: "N1 Neural Processor",
        detail: "On-device AI acceleration with ultra-low power draw.",
      },
      {
        title: "Titanium Unibody",
        detail: "Precision-machined frame with matte micro-textured glass.",
      },
      {
        title: "Pro Spectrum Optics",
        detail: "50MP triple-lens array engineered for low-light clarity.",
      },
      {
        title: "65W HyperCharge",
        detail: "0 to 70% power in under 25 minutes.",
      },
    ],
  },

  categories: {
    heading: "EXPLORE OUR ECOSYSTEM",
    subtitle: "Precision hardware designed to work effortlessly together across every part of your day.",
    items: [
      {
        id: "smartphones",
        name: "Smartphones",
        description: "Flagship speed, vibrant OLED clarity, and intelligent cameras.",
        image: "assets/images/cat-smartphones.jpg",
        imageAlt: "Minimalist lineup of sleek dark NEXORA smartphones",
        href: "#trending",
      },
      {
        id: "laptops",
        name: "Laptops",
        description: "Ultra-thin aluminum workstations built for creators and developers.",
        image: "assets/images/cat-laptops.jpg",
        imageAlt: "Ultra-thin dark anodized aluminum NEXORA laptop",
        href: "#trending",
      },
      {
        id: "audio",
        name: "Audio Devices",
        description: "Spatial acoustics and adaptive noise cancellation without compromise.",
        image: "assets/images/cat-audio.jpg",
        imageAlt: "Matte black wireless over-ear studio headphones with cyan accent",
        href: "#trending",
      },
      {
        id: "smartwatches",
        name: "Smartwatches",
        description: "Continuous biometric insights in a sculpted titanium silhouette.",
        image: "assets/images/cat-smartwatches.jpg",
        imageAlt: "Dark titanium NEXORA smartwatch showing glowing biometric rings",
        href: "#trending",
      },
      {
        id: "smarthome",
        name: "Smart Home",
        description: "Ambient intelligence that adapts lighting, sound, and climate.",
        image: "assets/images/cat-smarthome.jpg",
        imageAlt: "Cylindrical smart home acoustic hub with glowing cyan ring",
        href: "#trending",
      },
      {
        id: "accessories",
        name: "Accessories",
        description: "Magnetic fast chargers, GaN hubs, and precision travel essentials.",
        image: "assets/images/cat-accessories.jpg",
        imageAlt: "Magnetic wireless charging pad, GaN adapter, and braided USB-C cable",
        href: "#trending",
      },
    ],
  },

  trending: {
    heading: "TECH PICKS OF THE WEEK",
    subtitle: "Sample campaign showcase highlighting our most requested devices this season.",
    items: [
      {
        id: "nexora-x1-pro",
        name: "NEXORA X1 Pro",
        category: "Smartphones",
        price: "₹49,999",
        description: "6.7\" 120Hz LTPO AMOLED, N1 Neural Chip, and 50MP titanium optics.",
        image: "assets/images/prod-x1-pro.jpg",
        imageAlt: "NEXORA X1 Pro smartphone front view on dark surface",
        specs: [
          "6.7-inch 120Hz LTPO AMOLED Display",
          "NEXORA N1 4nm Neural Processor",
          "50MP Triple-Lens Optical Array",
          "5000mAh Battery with 65W Fast Charge",
        ],
      },
      {
        id: "nexora-airpods-x",
        name: "NEXORA AirPods X",
        category: "Audio Devices",
        price: "₹7,999",
        description: "48dB hybrid ANC, lossless wireless audio, and 36-hour pocket case.",
        image: "assets/images/prod-airpods-x.jpg",
        imageAlt: "NEXORA AirPods X matte black wireless earbuds in open charging case",
        specs: [
          "48dB Adaptive Hybrid Noise Cancellation",
          "11mm Custom Titanium Drivers",
          "36 Hours Combined Battery Life",
          "IPX5 Sweat & Splash Resistance",
        ],
      },
      {
        id: "nexora-watch-s",
        name: "NEXORA Watch S",
        category: "Smartwatches",
        price: "₹12,999",
        description: "Sapphire glass AMOLED, dual-band GPS, and 10-day battery endurance.",
        image: "assets/images/prod-watch-s.jpg",
        imageAlt: "NEXORA Watch S dark titanium smartwatch with glowing fitness rings",
        specs: [
          "1.43-inch Sapphire Crystal AMOLED",
          "Dual-Band GNSS Precision Tracking",
          "24/7 Heart Rate, SpO2 & Sleep Telemetry",
          "10-Day Typical Battery Endurance",
        ],
      },
      {
        id: "nexora-book-pro",
        name: "NEXORA Book Pro",
        category: "Laptops",
        price: "₹74,999",
        description: "14-inch 2.8K OLED ultrabook with whisper-quiet vapor chamber cooling.",
        image: "assets/images/prod-book-pro.jpg",
        imageAlt: "NEXORA Book Pro open dark ultrabook displaying vibrant geometric UI",
        specs: [
          "14-inch 2.8K 120Hz OLED Display",
          "16GB LPDDR5X Memory & 1TB NVMe SSD",
          "CNC Anodized Aluminum Chassis (1.18 kg)",
          "Up to 16 Hours Video Playback",
        ],
      },
    ],
  },

  innovation: {
    eyebrow: "ENGINEERING PHILOSOPHY",
    heading: "BUILT FOR WHAT'S NEXT",
    description:
      "Every NEXORA device is engineered from the silicon up to eliminate friction—combining intelligent automation, instant cross-device continuity, and enduring materials.",
    image: "assets/images/innovation-tech.jpg",
    imageAlt: "Macro view of futuristic neural processor microchip with glowing purple and cyan pathways",
    highlights: [
      {
        title: "Intelligent Technology",
        description: "On-device neural processing adapts performance, battery, and acoustics in real time.",
        icon: "cpu",
      },
      {
        title: "Seamless Connectivity",
        description: "Instant handoff between phone, laptop, watch, and audio with zero manual pairing.",
        icon: "wireless",
      },
      {
        title: "Powerful Performance",
        description: "High-efficiency thermal architecture sustains peak speed without noise or throttling.",
        icon: "bolt",
      },
      {
        title: "Thoughtful Design",
        description: "Balanced ergonomics, recycled aerospace alloys, and distraction-free interfaces.",
        icon: "layers",
      },
    ],
  },

  promoBanner: {
    eyebrow: "LIMITED SEASON CAMPAIGN",
    heading: "UPGRADE YOUR WORLD.",
    description: "Discover technology that makes every moment smarter.",
    ctaLabel: "Explore the Collection",
    ctaHref: "#products",
    image: "assets/images/promo-banner.jpg",
    imageAlt: "NEXORA connected ecosystem devices illuminated by violet and cyan studio lighting",
  },

  whyChoose: {
    heading: "WHY CHOOSE NEXORA?",
    subtitle: "Built around reliability, refined industrial design, and responsive support.",
    items: [
      {
        title: "Modern Design",
        description: "Minimalist silhouettes crafted from anodized aluminum, titanium, and matte glass.",
        icon: "design",
      },
      {
        title: "Reliable Performance",
        description: "Stress-tested hardware engineered for consistent speed year after year.",
        icon: "performance",
      },
      {
        title: "Smart Connectivity",
        description: "Unified ecosystem protocols keep your devices synced effortlessly.",
        icon: "connectivity",
      },
      {
        title: "Customer Support",
        description: "Dedicated specialist assistance, transparent diagnostics, and rapid care.",
        icon: "support",
      },
    ],
  },

  contactSection: {
    heading: "CONNECT WITH NEXORA",
    description:
      "Explore our flagship devices, visit a regional experience studio, or reach our campaign team directly.",
  },

  contact: {
    email: "hello@nexora-tech.example",
    phone: "+91 80 4000 2026",
    location: "Bengaluru, India",
  },

  socials: [
    { name: "X / Twitter", href: "https://example.com/nexora-x", icon: "x" },
    { name: "Instagram", href: "https://example.com/nexora-ig", icon: "instagram" },
    { name: "YouTube", href: "https://example.com/nexora-yt", icon: "youtube" },
    { name: "LinkedIn", href: "https://example.com/nexora-li", icon: "linkedin" },
  ],
};
