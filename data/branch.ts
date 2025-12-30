interface Branch {
  slug: string;
  name: string;
  image: string;
  address: string;
  phone: string;
  timing: string;
  mapUrl: string;
  reviewUrl: string;
  description: string;
  features: string[];
  services: string[];
}

export const branches: Branch[] = [
  {
    slug: "gamdevi",
    name: "Gamdevi",
    image: "https://kprivesalon.com/wp-content/uploads/elementor/thumbs/gamdevi-qpjfnz2jj03mjo3dj9drp2zn68giaznvca1reu6ayy.jpg",
    address: "Shop No. 4A/4B, Geeta Smriti Building, Pandita Ramabai Marg, next to Bank of Baroda, off N S Patkar Marg, Gamdevi, Mumbai, Maharashtra 400007",
    phone: "+91 91361 26644",
    timing: "10:00 AM – 09:00 PM",
    mapUrl: "https://g.co/kgs/VL8JbD6",
    reviewUrl: "https://g.page/r/CY8J5rBoGe4OEAE/review",
    description: "Our flagship Gamdevi branch is where the K Privé journey began in 2018. Located in the heart of South Mumbai, this salon offers a complete range of beauty services in a luxurious and welcoming environment.",
    features: ["Flagship Location", "Full Service Salon", "Bridal Suite", "Private Rooms", "Parking Available"],
    services: ["Hair Care", "Skin Care", "Nail Art", "Bridal Makeup", "PMU", "SPA"],
  },
  {
    slug: "pedder-road",
    name: "Pedder Road",
    image: "https://kprivesalon.com/wp-content/uploads/elementor/thumbs/Pedder-Road-qpjfnz2jj03mjo3dj9drp2zn68giaznvca1reu6ayy.jpg",
    address: "Ground Floor, Mitra Kunj, Shop No.1, 16, Pedder Rd, opposite Jaslok Hospital, Mumbai, Maharashtra 400026",
    phone: "+91 95240 88088",
    timing: "10:00 AM – 09:00 PM",
    mapUrl: "https://g.co/kgs/WT9N9ho",
    reviewUrl: "https://g.page/r/CWPWV1q3gSJbEAE/review",
    description: "Opened in 2020, our Pedder Road branch brings the K Privé experience to one of Mumbai's most prestigious neighborhoods. Conveniently located opposite Jaslok Hospital, this salon is perfect for clients in the area.",
    features: ["Premium Location", "Full Service Salon", "Group Bookings", "Walk-ins Welcome", "Easy Access"],
    services: ["Hair Care", "Skin Care", "Nail Art", "Bridal Makeup", "PMU", "SPA"],
  },
  {
    slug: "pdp-garden",
    name: "PDP Garden",
    image: "https://kprivesalon.com/wp-content/uploads/elementor/thumbs/PDP-qpjfnz2jj03mjo3dj9drp2zn68giaznvca1reu6ayy.jpg",
    address: "Ground Floor, Burhani Mahal, Nepean Sea Rd, opposite Priyadarshini Park, near Hyderabad Estate, Simla Nagar, Malabar Hill, Mumbai, Maharashtra 400006",
    phone: "+91 77000 05662",
    timing: "10:00 AM – 08:30 PM",
    mapUrl: "https://g.co/kgs/2aDvHfX",
    reviewUrl: "https://g.page/r/CZ_smYjRzWyuEAE/review",
    description: "Established in 2021, our PDP Garden branch is nestled in the serene Malabar Hill area. With views of Priyadarshini Park, this location offers a peaceful retreat for your beauty needs.",
    features: ["Scenic Location", "Peaceful Ambience", "Full Service Salon", "Relaxation Zone", "Premium Experience"],
    services: ["Hair Care", "Skin Care", "Nail Art", "Bridal Makeup", "PMU", "SPA"],
  },
  {
    slug: "petit-hall",
    name: "Petit Hall",
    image: "https://kprivesalon.com/wp-content/uploads/elementor/thumbs/Petit-Hall-qpjfnz2jj03mjo3dj9drp2zn68giaznvca1reu6ayy.jpg",
    address: "Shop No.3, K Prive Salon, Petit Hall Shopping Centre, 66, Nepean Sea Rd, Vasant Vihar, Petit, Mumbai, Maharashtra 400006",
    phone: "+91 90900 30358",
    timing: "10:00 AM – 08:30 PM",
    mapUrl: "https://g.co/kgs/6BMH6Vr",
    reviewUrl: "https://g.page/r/CfBrFScgux7pEAE/review",
    description: "Opened in 2022, our Petit Hall branch is located in the upscale Petit Hall Shopping Centre. This boutique salon offers personalized services in an intimate setting.",
    features: ["Shopping Centre Location", "Boutique Style", "Intimate Setting", "Personalized Service", "Premium Products"],
    services: ["Hair Care", "Skin Care", "Nail Art", "Bridal Makeup", "PMU", "SPA"],
  },
  {
    slug: "agripada",
    name: "Agripada",
    image: "https://kprivesalon.com/wp-content/uploads/elementor/thumbs/Kemps-Corner-qpjfo1w23i7hihza2slneka0ye2ly2z2co07uo24ga.jpg",
    address: "C1A Plot 20C, AnandRao Nair Road Opp. Agripada Police Station, Next To BP Petrol Pump Agripada, Mumbai Central, Mumbai, Maharashtra 400011",
    phone: "+91 70303 01064",
    timing: "10:00 AM – 09:00 PM",
    mapUrl: "https://g.co/kgs/q4aueEM",
    reviewUrl: "https://g.page/r/CTGw2Zpln6GJEAE/review",
    description: "Our newest branch opened in 2025, bringing the K Privé experience to the Mumbai Central area. This modern salon features the latest equipment and techniques.",
    features: ["Newest Branch", "Modern Equipment", "Full Service Salon", "Convenient Location", "Ample Parking"],
    services: ["Hair Care", "Skin Care", "Nail Art", "Bridal Makeup", "PMU", "SPA"],
  },
];