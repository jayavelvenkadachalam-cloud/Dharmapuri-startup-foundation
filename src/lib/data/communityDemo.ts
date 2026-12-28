export type MemberVisibility = "public" | "private";
export type CommunityType = "public" | "private" | "collaborative";
export type RequestStatus = "none" | "pending" | "accepted" | "declined";

export interface DemoMember {
  id: string;
  slug: string;
  initials: string;
  name: string;
  role: string;
  roleTa: string;
  company: string;
  taluk: string;
  category: string;
  bio: string;
  bioTa: string;
  skills: string[];
  visibility: MemberVisibility;
  showEmail: boolean;
  showPhone: boolean;
  email: string;
  phone: string;
  verified: boolean;
  aiApprovedFacts: string[];
  services: string[];
  languages: string[];
}

export interface DemoCommunity {
  id: string;
  slug: string;
  name: string;
  nameTa: string;
  type: CommunityType;
  taluk: string;
  category: string;
  membersCount: number;
  description: string;
  descriptionTa: string;
  ownerName: string;
  inviteCode: string;
  requiresApproval: boolean;
  partnerCommunity?: string;
}

export interface DemoPost {
  id: string;
  author: string;
  authorRole: string;
  community: string;
  timeAgo: string;
  content: string;
  tags: string[];
  likes: number;
  helpful: number;
}

export interface DemoJoinRequest {
  id: string;
  communityId: string;
  communityName: string;
  memberName: string;
  role: string;
  taluk: string;
  note: string;
  status: "pending" | "approved" | "rejected";
}

export const TALUK_HUBS = [
  { id: "dharmapuri", name: "Dharmapuri Town", ta: "தர்மபுரி நகரம்", focus: "Founders, Retail & Tech Services", status: "Launch Hub", sampleCount: 42 },
  { id: "harur", name: "Harur", ta: "அரூர்", focus: "Agri Trade & Food Processing", status: "Launch Hub", sampleCount: 28 },
  { id: "palacode", name: "Palacode", ta: "பாலக்கோடு", focus: "Tomato, Mango & Cold Chain", status: "Launch Hub", sampleCount: 31 },
  { id: "pennagaram", name: "Pennagaram", ta: "பென்னாகரம்", focus: "Rural Commerce & Eco-Tourism", status: "Growing", sampleCount: 14 },
  { id: "karimangalam", name: "Karimangalam", ta: "காரிமங்கலம்", focus: "MSMEs, Logistics & Supply", status: "Growing", sampleCount: 18 },
  { id: "pappireddipatti", name: "Pappireddipatti", ta: "பாப்பிரெட்டிப்பட்டி", focus: "Agriculture & Local Crafts", status: "Growing", sampleCount: 11 },
  { id: "nallampalli", name: "Nallampalli", ta: "நல்லம்பள்ளி", focus: "Manufacturing & Transport", status: "Upcoming", sampleCount: 9 },
  { id: "hogenakkal", name: "Hogenakkal", ta: "ஒகேனக்கல்", focus: "Hospitality & Local Tourism", status: "Upcoming", sampleCount: 7 },
];

export const REGIONAL_HUBS = [
  {
    id: "DPI",
    label: "Dharmapuri District",
    division: "Taluk Hub",
    rows: [
      ["Dharmapuri", "Dharmapuri Town"],
      ["Harur", "Harur Town"],
      ["Palacode", "Palacode Town"],
      ["Pennagaram", "Pennagaram & Hogenakkal"],
      ["Karimangalam", "Karimangalam"],
      ["Pappireddipatti", "Pappireddipatti"],
    ],
  },
  {
    id: "TN",
    label: "Tamil Nadu",
    division: "District",
    rows: [
      ["Dharmapuri", "Dharmapuri (Primary)"],
      ["Krishnagiri", "Hosur & Krishnagiri"],
      ["Salem", "Salem"],
      ["Coimbatore", "Coimbatore"],
      ["Chennai", "Chennai"],
      ["Madurai", "Madurai"],
    ],
  },
  {
    id: "IN",
    label: "India (Expansion)",
    division: "State",
    rows: [
      ["Tamil Nadu", "Dharmapuri / Chennai"],
      ["Karnataka", "Bengaluru"],
      ["Telangana", "Hyderabad"],
      ["Maharashtra", "Mumbai / Pune"],
      ["Kerala", "Kochi"],
    ],
  },
];

export const PROFESSIONAL_CATEGORIES = [
  { slug: "founders", name: "Startup Founders", ta: "நிறுவனர்கள்", desc: "Early-stage and growing startups solving regional or global problems.", count: 24 },
  { slug: "agritech", name: "AgriTech & Farms", ta: "வேளாண் தொழில்நுட்பம்", desc: "Mango, tomato, millet, dairy, irrigation, and cold-chain ventures.", count: 31 },
  { slug: "food-processing", name: "Food Processing & Exports", ta: "உணவுப் பதப்படுத்துதல்", desc: "Value-added foods, packaging, FPOs, and export-ready local brands.", count: 19 },
  { slug: "tech-freelancers", name: "Tech & Freelancers", ta: "தொழில்நுட்பம் & ஃப்ரீலான்சர்கள்", desc: "Software developers, UI/UX designers, digital marketers, and AI builders.", count: 27 },
  { slug: "students", name: "Students & Campus Builders", ta: "மாணவர்கள்", desc: "College innovators, hackathon teams, and aspiring student founders.", count: 48 },
  { slug: "local-business", name: "Small Business Owners", ta: "சிறு வணிக உரிமையாளர்கள்", desc: "Retailers, wholesalers, distributors, and family businesses modernizing.", count: 35 },
  { slug: "healthcare", name: "Healthcare & Wellness", ta: "மருத்துவம் & நல்வாழ்வு", desc: "Clinics, diagnostics, tele-health, and wellness practitioners.", count: 12 },
  { slug: "manufacturing", name: "Manufacturing & MSME", ta: "உற்பத்தி & MSME", desc: "Light engineering, textiles, packaging, and local industrial units.", count: 16 },
  { slug: "mentors", name: "Mentors & Advisors", ta: "வழிகாட்டிகள்", desc: "Experienced professionals offering guidance on product, finance, and growth.", count: 14 },
];

export const DEMO_MEMBERS: DemoMember[] = [
  {
    id: "m1",
    slug: "karthik-subramanian",
    initials: "KS",
    name: "Karthik Subramanian",
    role: "Founder • Agri Supply-Chain & Cold Storage",
    roleTa: "நிறுவனர் • வேளாண் விநியோக சங்கிலி",
    company: "Kaveri Fresh Link (DEMO)",
    taluk: "Palacode",
    category: "AgriTech & Farms",
    bio: "Connecting local mango and tomato growers in Palacode with regional processors and retail buyers through transparent grading and cold-chain scheduling.",
    bioTa: "பாலக்கோடு மாம்பழம் மற்றும் தக்காளி விவசாயிகளை நேரடி கொள்முதல் மையங்களுடன் இணைக்கும் தொழில்முனைவோர்.",
    skills: ["Cold Chain", "Agri Supply", "B2B Trade", "Operations"],
    visibility: "private",
    showEmail: false,
    showPhone: false,
    email: "karthik@example.org",
    phone: "+91 98XXX XXXXX (Demo)",
    verified: true,
    services: [
      "Farm-gate grading and bulk aggregation",
      "Short-term cold storage slot coordination",
      "Direct B2B buyer matching for mango & tomato lots",
    ],
    aiApprovedFacts: [
      "Operates in Palacode and Harur belts of Dharmapuri district.",
      "Focuses on mango, tomato, and seasonal produce aggregation.",
      "Open to partnerships with retail chains, FPOs, and food processors.",
      "Preferred language: Tamil and English.",
    ],
    languages: ["Tamil", "English"],
  },
  {
    id: "m2",
    slug: "priya-narayanan",
    initials: "PN",
    name: "Priya Narayanan",
    role: "Managing Partner • Food Processing & Exports",
    roleTa: "நிர்வாக பங்குதாரர் • உணவுப் பதப்படுத்துதல்",
    company: "Dharmapuri Spice & Pulp Co. (DEMO)",
    taluk: "Harur",
    category: "Food Processing & Exports",
    bio: "Building value-added millet mixes, mango pulp packs, and retail-ready packaging units supporting women-led self-help groups around Harur.",
    bioTa: "அரூர் பகுதியில் சிறுதானிய மற்றும் மாம்பழ மதிப்பு கூட்டப்பட்ட பொருட்களைத் தயாரித்து ஏற்றுமதி செய்யும் நிறுவனம்.",
    skills: ["Food Processing", "FSSAI Compliance", "Packaging", "Exports"],
    visibility: "public",
    showEmail: true,
    showPhone: false,
    email: "priya.demo@example.org",
    phone: "+91 97XXX XXXXX (Demo)",
    verified: true,
    services: [
      "Private-label millet & spice packaging",
      "Value-added mango pulp processing consultation",
      "Small-batch retail distribution planning",
    ],
    aiApprovedFacts: [
      "Based in Harur, Dharmapuri district.",
      "Works with local farmers and women-led SHGs on millet and mango products.",
      "Public business enquiries can be initiated via Network Request or approved email.",
    ],
    languages: ["Tamil", "English"],
  },
  {
    id: "m3",
    slug: "aravind-selvam",
    initials: "AS",
    name: "Aravind Selvam",
    role: "Full-Stack Developer & Startup Freelancer",
    roleTa: "முழு-ஸ்டாக் டெவலப்பர் & ஃப்ரீலான்சர்",
    company: "Independent Studio (DEMO)",
    taluk: "Dharmapuri Town",
    category: "Tech & Freelancers",
    bio: "Helping Dharmapuri local businesses and early-stage founders launch fast web apps, e-commerce catalogs, and WhatsApp-friendly booking flows.",
    bioTa: "உள்ளூர் வணிகங்கள் மற்றும் ஸ்டார்ட்அப்களுக்கு நவீன இணையதளங்கள் மற்றும் மென்பொருள் உருவாக்கித் தருபவர்.",
    skills: ["Next.js", "TypeScript", "UI/UX", "Supabase"],
    visibility: "public",
    showEmail: true,
    showPhone: false,
    email: "aravind.demo@example.org",
    phone: "+91 96XXX XXXXX (Demo)",
    verified: true,
    services: [
      "Business websites & product catalogs",
      "MVP prototyping for local startups",
      "Bilingual English & Tamil web applications",
    ],
    aiApprovedFacts: [
      "Available for remote and Dharmapuri-based freelance projects.",
      "Specializes in Next.js, Tailwind CSS, and Supabase MVPs.",
      "Offers free 20-minute scoping chats for student startup teams after connection approval.",
    ],
    languages: ["Tamil", "English"],
  },
  {
    id: "m4",
    slug: "divya-bharathi",
    initials: "DB",
    name: "Divya Bharathi",
    role: "Student Innovator • Campus Entrepreneurship Lead",
    roleTa: "மாணவ கண்டுபிடிப்பாளர்",
    company: "DPI Campus Builders (DEMO)",
    taluk: "Dharmapuri Town",
    category: "Students & Campus Builders",
    bio: "Final-year engineering student organizing peer study jams, design sprints, and local problem-discovery meetups for college students.",
    bioTa: "கல்லூரி மாணவர்களுக்காக ஸ்டார்ட்அப் பயிலரங்குகள் மற்றும் புதுமைச் சந்திப்புகளை ஒருங்கிணைப்பவர்.",
    skills: ["Product Thinking", "Community", "Canva", "Public Speaking"],
    visibility: "private",
    showEmail: false,
    showPhone: false,
    email: "divya.demo@example.org",
    phone: "+91 95XXX XXXXX (Demo)",
    verified: false,
    services: [
      "Campus startup club collaboration",
      "Hackathon team coordination",
    ],
    aiApprovedFacts: [
      "Leads student problem-discovery sessions in Dharmapuri Town.",
      "Interested in mentorship from local founders and software engineers.",
    ],
    languages: ["Tamil", "English"],
  },
  {
    id: "m5",
    slug: "suresh-kumar-msme",
    initials: "SK",
    name: "Suresh Kumar",
    role: "Director • Packaging & Local Logistics",
    roleTa: "இயக்குனர் • பேக்கேஜிங் & லாஜிஸ்டிக்ஸ்",
    company: "Karimangalam Freight & Pack (DEMO)",
    taluk: "Karimangalam",
    category: "Manufacturing & MSME",
    bio: "Running a family-owned corrugated box and regional dispatch unit serving traders across Dharmapuri, Krishnagiri, and Salem highways.",
    bioTa: "தர்மபுரி, கிருஷ்ணகிரி மற்றும் சேலம் பகுதி வணிகர்களுக்கான பேக்கேஜிங் மற்றும் சரக்கு சேவை.",
    skills: ["Packaging", "Logistics", "MSME", "Wholesale"],
    visibility: "private",
    showEmail: false,
    showPhone: false,
    email: "suresh.demo@example.org",
    phone: "+91 94XXX XXXXX (Demo)",
    verified: true,
    services: [
      "Custom corrugated box manufacturing",
      "Highway dispatch coordination across Dharmapuri–Salem–Hosur",
    ],
    aiApprovedFacts: [
      "Operates out of Karimangalam industrial corridor.",
      "Minimum order quantities depend on box size and print type.",
    ],
    languages: ["Tamil", "English"],
  },
  {
    id: "m6",
    slug: "meena-rajendran",
    initials: "MR",
    name: "Meena Rajendran",
    role: "Eco-Tourism Host & Craft Curator",
    roleTa: "சுற்றுலா மற்றும் கைவினைப் பொருட்கள் ஒருங்கிணைப்பாளர்",
    company: "Hogenakkal Green Stays (DEMO)",
    taluk: "Hogenakkal",
    category: "Small Business Owners",
    bio: "Promoting responsible weekend stays, local handcrafts, and guided nature experiences around Pennagaram and Hogenakkal.",
    bioTa: "பென்னாகரம் மற்றும் ஒகேனக்கல் பகுதியில் பொறுப்பான சுற்றுலா மற்றும் உள்ளூர் கைவினைப் பொருட்களை ஊக்குவிப்பவர்.",
    skills: ["Hospitality", "Local Branding", "Events", "Handcrafts"],
    visibility: "public",
    showEmail: true,
    showPhone: false,
    email: "meena.demo@example.org",
    phone: "+91 93XXX XXXXX (Demo)",
    verified: true,
    services: [
      "Curated local stays & group retreat planning",
      "Local artisan gift hampers for business events",
    ],
    aiApprovedFacts: [
      "Focuses on eco-tourism and local artisan partnerships in Hogenakkal and Pennagaram.",
      "Open to collaborations with event organizers and corporate teams.",
    ],
    languages: ["Tamil", "English"],
  },
];

export const DEMO_COMMUNITIES: DemoCommunity[] = [
  {
    id: "c1",
    slug: "dharmapuri-public-network",
    name: "Dharmapuri Public Network",
    nameTa: "தர்மபுரி பொது நெட்வொர்க்",
    type: "public",
    taluk: "Dharmapuri Town",
    category: "All Sectors",
    membersCount: 142,
    description: "One moderated open feed for verified founders, business owners, freelancers, and students across Dharmapuri district.",
    descriptionTa: "தர்மபுரி மாவட்டம் முழுவதும் உள்ள தொழில்முனைவோர் மற்றும் மாணவர்களுக்கான திறந்த சமூகம்.",
    ownerName: "DSF Community Team",
    inviteCode: "DPI-PUBLIC",
    requiresApproval: false,
  },
  {
    id: "c2",
    slug: "palacode-agri-founders",
    name: "Palacode Agri & Cold-Chain Circle",
    nameTa: "பாலக்கோடு வேளாண் & குளிர்பதன குழு",
    type: "private",
    taluk: "Palacode",
    category: "AgriTech & Farms",
    membersCount: 38,
    description: "Invite-only circle for mango/tomato aggregators, cold-storage operators, and agri-tech builders discussing seasonal pricing and logistics.",
    descriptionTa: "மாம்பழம் மற்றும் தக்காளி விநியோகம், குளிர்பதன கிடங்கு மற்றும் வேளாண் தொழில்நுட்பத்திற்கான தனிப்பட்ட குழு.",
    ownerName: "Karthik Subramanian",
    inviteCode: "PALACODE-AGRI-26",
    requiresApproval: true,
  },
  {
    id: "c3",
    slug: "dpi-tech-freelancers",
    name: "Dharmapuri Builders & Freelancers",
    nameTa: "தர்மபுரி டெக் & ஃப்ரீலான்சர்கள்",
    type: "private",
    taluk: "Dharmapuri Town",
    category: "Tech & Freelancers",
    membersCount: 54,
    description: "Private peer room for developers, UI/UX designers, and digital marketers collaborating on client work and SaaS ideas.",
    descriptionTa: "மென்பொருள் உருவாக்குநர்கள் மற்றும் டிசைனர்களுக்கான அழைப்பு-மட்டும் குழு.",
    ownerName: "Aravind Selvam",
    inviteCode: "DPI-BUILDERS-01",
    requiresApproval: true,
  },
  {
    id: "c4",
    slug: "harur-agri-food-collab",
    name: "Agri × Food Processing Collab Hub",
    nameTa: "வேளாண் × உணவுப் பதப்படுத்துதல் கூட்டு மையம்",
    type: "collaborative",
    taluk: "Harur",
    category: "Food Processing & Exports",
    membersCount: 62,
    description: "A collaborative bridge connecting Palacode Agri Circle with Harur Food Processors for direct farm-to-pack sourcing.",
    descriptionTa: "பாலக்கோடு வேளாண் குழு மற்றும் அரூர் உணவுப் பதப்படுத்துதல் குழுவை இணைக்கும் கூட்டு சமூகம்.",
    ownerName: "Priya Narayanan & Karthik S.",
    inviteCode: "COLLAB-AGRI-FOOD",
    requiresApproval: true,
    partnerCommunity: "Palacode Agri Circle ↔ Harur Processors",
  },
  {
    id: "c5",
    slug: "campus-to-startup-dpi",
    name: "Campus to Startup Circle",
    nameTa: "கல்லூரி முதல் ஸ்டார்ட்அப் வரை",
    type: "public",
    taluk: "Dharmapuri Town",
    category: "Students & Campus Builders",
    membersCount: 89,
    description: "Open community helping college students explore entrepreneurship, join hackathons, and connect with mentors.",
    descriptionTa: "கல்லூரி மாணவர்கள் ஸ்டார்ட்அப் பயணத்தைத் தொடங்க உதவும் திறந்த சமூகம்.",
    ownerName: "Divya Bharathi",
    inviteCode: "DPI-CAMPUS",
    requiresApproval: false,
  },
  {
    id: "c6",
    slug: "msme-logistics-collab",
    name: "MSME × Logistics Alliance",
    nameTa: "MSME × லாஜிஸ்டிக்ஸ் கூட்டணி",
    type: "collaborative",
    taluk: "Karimangalam",
    category: "Manufacturing & MSME",
    membersCount: 41,
    description: "Two private networks joined together to coordinate packaging bulk orders and Salem–Hosur highway dispatch routes.",
    descriptionTa: "பேக்கேஜிங் மற்றும் சரக்கு போக்குவரத்தை ஒருங்கிணைக்க இரண்டு தனியார் குழுக்களின் இணைப்பு.",
    ownerName: "Suresh Kumar",
    inviteCode: "COLLAB-MSME-LOG",
    requiresApproval: true,
    partnerCommunity: "Karimangalam MSME ↔ Regional Transport",
  },
];

export const DEMO_POSTS: DemoPost[] = [
  {
    id: "p1",
    author: "Priya Narayanan",
    authorRole: "Food Processing • Harur",
    community: "Dharmapuri Public Network",
    timeAgo: "2h ago • DEMO",
    content:
      "We are piloting small-batch retail packaging for millet mixes sourced from Harur. Looking to connect with local designers and eco-friendly pouch suppliers via Network Request.",
    tags: ["#FoodProcessing", "#Harur", "#Packaging"],
    likes: 18,
    helpful: 9,
  },
  {
    id: "p2",
    author: "Aravind Selvam",
    authorRole: "Tech & Freelancers • Dharmapuri Town",
    community: "Dharmapuri Builders & Freelancers",
    timeAgo: "6h ago • DEMO",
    content:
      "Hosting an informal weekend review session for student startup landing pages. Drop a comment or send a request if your team wants feedback on UI/UX or Next.js deployment.",
    tags: ["#Students", "#WebDev", "#Dharmapuri"],
    likes: 26,
    helpful: 14,
  },
  {
    id: "p3",
    author: "Meena Rajendran",
    authorRole: "Eco-Tourism • Hogenakkal",
    community: "Dharmapuri Public Network",
    timeAgo: "1d ago • DEMO",
    content:
      "Compiling a directory of local artisans across Pennagaram for corporate welcome hampers. Happy to collaborate with fellow small business owners.",
    tags: ["#Tourism", "#Artisans", "#Pennagaram"],
    likes: 21,
    helpful: 7,
  },
];

export const DEMO_JOIN_REQUESTS: DemoJoinRequest[] = [
  {
    id: "jr1",
    communityId: "c2",
    communityName: "Palacode Agri & Cold-Chain Circle",
    memberName: "Vigneshwaran R.",
    role: "FPO Coordinator",
    taluk: "Palacode",
    note: "Representing a group of 45 local tomato growers looking for grading partners.",
    status: "pending",
  },
  {
    id: "jr2",
    communityId: "c3",
    communityName: "Dharmapuri Builders & Freelancers",
    memberName: "Nandhini K.",
    role: "UI/UX Designer",
    taluk: "Dharmapuri Town",
    note: "Freelance product designer interested in collaborating with local startups.",
    status: "pending",
  },
  {
    id: "jr3",
    communityId: "c2",
    communityName: "Palacode Agri & Cold-Chain Circle",
    memberName: "Balamurugan T.",
    role: "Transport Owner",
    taluk: "Karimangalam",
    note: "Running insulated mini-vans on the Palacode–Bengaluru route.",
    status: "approved",
  },
];
