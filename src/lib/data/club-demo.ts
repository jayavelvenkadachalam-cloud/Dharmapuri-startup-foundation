// Clearly labelled SAMPLE / DEMO data for Dharmapuri Startup Club.
// Do NOT treat any entry as a real partnership, member, mentor, testimonial, or statistic.

export interface ClubProgram {
  id: string;
  slug: string;
  icon: "rocket" | "users" | "sparkles" | "heart" | "wrench" | "network";
  titleEn: string;
  titleTa: string;
  descEn: string;
  descTa: string;
  benefitsEn: string[];
  benefitsTa: string[];
  whoEn: string;
  whoTa: string;
  href: string;
  ctaEn: string;
  ctaTa: string;
}

export const CLUB_PROGRAMS: ClubProgram[] = [
  {
    id: "prog-incubation",
    slug: "startup-incubation",
    icon: "rocket",
    titleEn: "Startup Incubation",
    titleTa: "ஸ்டார்ட்அப் இன்குபேஷன்",
    descEn: "Structured community-led cohort pathway from idea validation to pilot readiness. Note: Independent initiative, not an accredited incubator.",
    descTa: "யோசனை சரிபார்ப்பு முதல் முன்னோட்டத் தயாரிப்பு வரை சமூக வழிநடத்தலுடன் கூடிய திட்டம். (அங்கீகரிக்கப்பட்ட அரசு இன்குபேட்டர் அல்ல.)",
    benefitsEn: ["Idea validation framework", "Structured 6-step review process", "Peer cohort feedback", "Growth & networking introductions"],
    benefitsTa: ["யோசனை சரிபார்ப்பு வழிகாட்டி", "6-படி கட்டமைக்கப்பட்ட பரிசீலனை", "சக நிறுவனர் கருத்துப் பரிமாற்றம்", "வளர்ச்சி & தொடர்பு அறிமுகங்கள்"],
    whoEn: "Early-stage founders and teams in Dharmapuri with an idea or prototype.",
    whoTa: "யோசனை அல்லது முன்மாதிரி கொண்ட தர்மபுரி தொடக்க நிலை நிறுவனர்கள்.",
    href: "/incubation",
    ctaEn: "Explore Incubation",
    ctaTa: "விவரங்கள் காண்க",
  },
  {
    id: "prog-mentorship",
    slug: "mentorship",
    icon: "users",
    titleEn: "Mentorship",
    titleTa: "வழிகாட்டல்",
    descEn: "One-on-one guidance and startup-to-mentor matching concept across product, business, finance, and regional sectors.",
    descTa: "தயாரிப்பு, வணிகம், நிதி மற்றும் உள்ளூர் துறைகளில் வழிகாட்டிகளுடன் இணைக்கும் திட்டம்.",
    benefitsEn: ["Industry & expertise filtering", "Goal-oriented mentoring sessions", "Honest feedback on pitch decks"],
    benefitsTa: ["துறை & நிபுணத்துவ வடிகட்டல்", "இலக்கு சார்ந்த வழிகாட்டல் அமர்வுகள்", "பிட்ச் டெக் கருத்துரைகள்"],
    whoEn: "Students, aspiring entrepreneurs, and active founders seeking guidance.",
    whoTa: "வழிகாட்டல் தேடும் மாணவர்கள், ஆர்வலர்கள் மற்றும் நிறுவனர்கள்.",
    href: "/mentorship",
    ctaEn: "Find a Mentor",
    ctaTa: "வழிகாட்டியைத் தேடுக",
  },
  {
    id: "prog-women",
    slug: "women-entrepreneurs",
    icon: "sparkles",
    titleEn: "Women Entrepreneurs",
    titleTa: "பெண் தொழில்முனைவோர்",
    descEn: "A welcoming space encouraging women-led businesses, SHG micro-enterprises, and digital startups across Dharmapuri.",
    descTa: "பெண்கள் தலைமை வகிக்கும் வணிகங்கள், சுய உதவிக்குழு முயற்சிகள் மற்றும் டிஜிட்டல் ஸ்டார்ட்அப்களை ஊக்குவிக்கும் தளம்.",
    benefitsEn: ["Safe peer-learning circles", "Dedicated scheme awareness guides", "Visibility for women-led ideas"],
    benefitsTa: ["பாதுகாப்பான கற்றல் குழுக்கள்", "சிறப்பு அரசு திட்ட விழிப்புணர்வு", "பெண் நிறுவனர்களுக்கான அறிமுகம்"],
    whoEn: "Women founders, students, homemakers, and SHG leaders exploring ventures.",
    whoTa: "பெண் நிறுவனர்கள், மாணவிகள், இல்லத்தரசிகள் மற்றும் குழுத் தலைவர்கள்.",
    href: "/women-entrepreneurs",
    ctaEn: "Women Track",
    ctaTa: "மேலும் அறிக",
  },
  {
    id: "prog-inclusive",
    slug: "inclusive-innovation",
    icon: "heart",
    titleEn: "Inclusive Innovation",
    titleTa: "உள்ளடக்கிய புதுமை",
    descEn: "Dedicated support ensuring rural innovators and persons with disabilities can participate equally in entrepreneurship.",
    descTa: "கிராமப்புற புதுமையாளர்களும் மாற்றுத்திறனாளிகளும் சம வாய்ப்புடன் பங்கேற்க உதவும் சிறப்பு முயற்சி.",
    benefitsEn: ["Accessible-first digital platform", "Tamil-language learning resources", "Community support pathways"],
    benefitsTa: ["அணுகல்தன்மை கொண்ட டிஜிட்டல் தளம்", "தமிழ் மொழி கற்றல் வளங்கள்", "சமூக ஆதரவு வழிகள்"],
    whoEn: "Rural innovators, persons with disabilities, and assistive-tech builders.",
    whoTa: "கிராமப்புற புதுமையாளர்கள், மாற்றுத்திறனாளிகள் மற்றும் உதவித் தொழில்நுட்ப உருவாக்குநர்கள்.",
    href: "/inclusive-innovation",
    ctaEn: "Inclusive Support",
    ctaTa: "மேலும் அறிக",
  },
  {
    id: "prog-workshops",
    slug: "startup-workshops",
    icon: "wrench",
    titleEn: "Startup Workshops",
    titleTa: "ஸ்டார்ட்அப் பட்டறைகள்",
    descEn: "Practical hands-on clinics covering business model canvas, customer interviews, compliance basics, and pitching.",
    descTa: "வணிக மாதிரி, வாடிக்கையாளர் நேர்காணல், அடிப்படை விதிகள் மற்றும் பிட்ச்சிங் குறித்த நடைமுறைப் பட்டறைகள்.",
    benefitsEn: ["Actionable worksheets", "Bilingual Tamil & English delivery", "Real-time Q&A sessions"],
    benefitsTa: ["செயல்முறைப் பயிற்சித் தாள்கள்", "தமிழ் & ஆங்கில வழங்குதல்", "நேரடி கேள்வி-பதில்"],
    whoEn: "Anyone curious about building a sustainable venture.",
    whoTa: "தொழில் தொடங்க ஆர்வமுள்ள எவரும்.",
    href: "/events",
    ctaEn: "View Workshops",
    ctaTa: "பட்டறைகளைப் பார்க்க",
  },
  {
    id: "prog-networking",
    slug: "networking",
    icon: "network",
    titleEn: "Networking",
    titleTa: "தொடர்பு & சமூக இணைப்பு",
    descEn: "Open meetups, founder circles, and co-founder discovery channels connecting talent across Dharmapuri.",
    descTa: "தர்மபுரி முழுவதும் திறமையாளர்களை இணைக்கும் திறந்த சந்திப்புகள் மற்றும் இணை-நிறுவனர் தேடல் தளம்.",
    benefitsEn: ["Co-founder discovery discussions", "Local ecosystem awareness", "Cross-sector collaboration"],
    benefitsTa: ["இணை-நிறுவனர் தேடல் விவாதங்கள்", "உள்ளூர் சூழலமைப்பு அறிமுகம்", "பல்துறை ஒத்துழைப்பு"],
    whoEn: "Entrepreneurs, developers, designers, mentors, and supporters.",
    whoTa: "தொழில்முனைவோர், மென்பொருள் வல்லுநர்கள், வடிவமைப்பாளர்கள் மற்றும் ஆதரவாளர்கள்.",
    href: "/community",
    ctaEn: "Join Community",
    ctaTa: "சமூகத்தில் இணையுங்கள்",
  },
];

export interface DemoMentor {
  id: string;
  name: string;
  expertise: string[];
  industry: string;
  experienceYears: string;
  location: string;
  bioEn: string;
  bioTa: string;
  isDemo: true;
}

export const CLUB_DEMO_MENTORS: DemoMentor[] = [
  {
    id: "m-1",
    name: "Sample Mentor Profile A",
    expertise: ["Product Strategy", "MVP", "SaaS"],
    industry: "Technology",
    experienceYears: "8+ yrs (Sample)",
    location: "Dharmapuri",
    bioEn: "Demo placeholder illustrating how mentor expertise and industry tags appear. Real mentors will be listed only after verified consent.",
    bioTa: "வழிகாட்டி நிபுணத்துவம் எவ்வாறு காட்டப்படும் என்பதற்கான மாதிரி சுயவிவரம். ஒப்புதல் பெற்ற பிறகே உண்மையான சுயவிவரங்கள் சேர்க்கப்படும்.",
    isDemo: true,
  },
  {
    id: "m-2",
    name: "Sample Mentor Profile B",
    expertise: ["Agri-Business", "Food Processing", "Supply Chain"],
    industry: "Agriculture",
    experienceYears: "10+ yrs (Sample)",
    location: "Harur",
    bioEn: "Demo profile representing value-addition and food-processing mentorship for regional founders.",
    bioTa: "வேளாண் மதிப்புக் கூட்டுதல் மற்றும் உணவுப் பதப்படுத்தல் வழிகாட்டலுக்கான மாதிரி சுயவிவரம்.",
    isDemo: true,
  },
  {
    id: "m-3",
    name: "Sample Mentor Profile C",
    expertise: ["Finance", "Compliance", "Business Plan"],
    industry: "MSME & Retail",
    experienceYears: "6+ yrs (Sample)",
    location: "Remote / Online",
    bioEn: "Demo placeholder for financial planning, accounting basics, and grant documentation readiness.",
    bioTa: "நிதித் திட்டமிடல், கணக்கியல் அடிப்படை மற்றும் மானிய ஆவணத் தயாரிப்புக்கான மாதிரி சுயவிவரம்.",
    isDemo: true,
  },
  {
    id: "m-4",
    name: "Sample Mentor Profile D",
    expertise: ["Marketing", "Branding", "E-Commerce"],
    industry: "Consumer Goods",
    experienceYears: "5+ yrs (Sample)",
    location: "Salem / Dharmapuri",
    bioEn: "Demo profile showing digital marketing and go-to-market guidance for emerging consumer brands.",
    bioTa: "டிஜிட்டல் சந்தைப்படுத்தல் மற்றும் பிராண்ட் வளர்ச்சிக்கான மாதிரி சுயவிவரம்.",
    isDemo: true,
  },
];

export interface ClubDemoEvent {
  id: string;
  slug: string;
  titleEn: string;
  titleTa: string;
  date: string;
  time: string;
  locationEn: string;
  locationTa: string;
  category: string;
  descEn: string;
  descTa: string;
  seats: string;
  image: string;
  isDemo: true;
}

export const CLUB_DEMO_EVENTS: ClubDemoEvent[] = [
  {
    id: "ev-1",
    slug: "startup-pitch-night-demo",
    titleEn: "Startup Pitch Night (Sample Event)",
    titleTa: "ஸ்டார்ட்அப் பிட்ச் இரவு (மாதிரி நிகழ்வு)",
    date: "Coming Soon (Demo Date)",
    time: "5:00 PM – 7:30 PM",
    locationEn: "[To be updated] Dharmapuri Town Venue",
    locationTa: "[புதுப்பிக்கப்படும்] தர்மபுரி நகர இடம்",
    category: "Pitch Night",
    descEn: "A sample flagship community evening where early-stage founders share 5-minute pitches and receive constructive peer feedback.",
    descTa: "தொடக்க நிலை நிறுவனர்கள் 5 நிமிட விளக்கம் அளித்து கருத்துக்களைப் பெறும் மாதிரி சமூக நிகழ்வு.",
    seats: "60 Seats (Sample)",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80",
    isDemo: true,
  },
  {
    id: "ev-2",
    slug: "women-founders-circle-demo",
    titleEn: "Women Founders Open Circle (Sample Event)",
    titleTa: "பெண் நிறுவனர்கள் திறந்த சந்திப்பு (மாதிரி நிகழ்வு)",
    date: "Coming Soon (Demo Date)",
    time: "10:30 AM – 12:30 PM",
    locationEn: "Hybrid — Dharmapuri & Online",
    locationTa: "நேரடி & இணையவழி",
    category: "Women Entrepreneurs",
    descEn: "Illustrative meetup connecting women entrepreneurs to share business challenges, packaging ideas, and scheme information.",
    descTa: "பெண் தொழில்முனைவோர் வணிகச் சவால்கள் மற்றும் திட்டத் தகவல்களைப் பகிர்ந்துகொள்ளும் மாதிரி சந்திப்பு.",
    seats: "40 Seats (Sample)",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1000&q=80",
    isDemo: true,
  },
  {
    id: "ev-3",
    slug: "idea-validation-clinic-demo",
    titleEn: "Idea Validation Workshop (Sample Event)",
    titleTa: "யோசனை சரிபார்ப்புப் பட்டறை (மாதிரி நிகழ்வு)",
    date: "Coming Soon (Demo Date)",
    time: "11:00 AM – 1:00 PM",
    locationEn: "Online Workshop",
    locationTa: "இணையவழி பட்டறை",
    category: "Workshop",
    descEn: "Demo clinic demonstrating practical customer discovery and business model canvas templates in English and Tamil.",
    descTa: "தமிழ் மற்றும் ஆங்கிலத்தில் வாடிக்கையாளர் ஆய்வு மற்றும் வணிக மாதிரி பயிற்சியைக் காட்டும் மாதிரி பட்டறை.",
    seats: "100 Seats (Sample)",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=80",
    isDemo: true,
  },
];

export interface OfficialResource {
  id: string;
  titleEn: string;
  titleTa: string;
  descEn: string;
  descTa: string;
  eligibilityEn: string;
  eligibilityTa: string;
  category: string;
  url: string;
  lastUpdated: string;
}

export const OFFICIAL_RESOURCES: OfficialResource[] = [
  {
    id: "res-1",
    titleEn: "Startup India Portal",
    titleTa: "ஸ்டார்ட்அப் இந்தியா தளம்",
    descEn: "National portal for startup recognition (DPIIT), learning programs, and information on central government schemes.",
    descTa: "DPIIT அங்கீகாரம், கற்றல் திட்டங்கள் மற்றும் மத்திய அரசு திட்டங்களுக்கான தேசிய இணையதளம்.",
    eligibilityEn: "Verify exact eligibility criteria directly on the official portal.",
    eligibilityTa: "தகுதி விவரங்களை அதிகாரப்பூர்வ இணையதளத்தில் நேரடியாகச் சரிபார்க்கவும்.",
    category: "Government Schemes",
    url: "https://www.startupindia.gov.in/",
    lastUpdated: "2026-12",
  },
  {
    id: "res-2",
    titleEn: "StartupTN (Tamil Nadu Startup & Innovation Mission)",
    titleTa: "ஸ்டார்ட்அப் தமிழ்நாடு (StartupTN)",
    descEn: "Official state mission supporting startups across Tamil Nadu through grants, hubs, and ecosystem programs.",
    descTa: "மானியங்கள், மையங்கள் மற்றும் சூழலமைப்புத் திட்டங்கள் மூலம் தமிழ்நாட்டு ஸ்டார்ட்அப்களை ஆதரிக்கும் அரசுத் தளம்.",
    eligibilityEn: "Open to eligible Tamil Nadu-based startups; check official guidelines.",
    eligibilityTa: "தமிழ்நாட்டைச் சேர்ந்த தகுதியுள்ள ஸ்டார்ட்அப்கள்; அதிகாரப்பூர்வ விதிகளைப் பார்க்கவும்.",
    category: "Startup Programs",
    url: "https://startuptn.in/",
    lastUpdated: "2026-12",
  },
  {
    id: "res-3",
    titleEn: "Udyam Registration (MSME)",
    titleTa: "உத்யம் பதிவு (MSME)",
    descEn: "Official Government of India portal for registering micro, small, and medium enterprises online.",
    descTa: "சிறு, குறு மற்றும் நடுத்தர நிறுவனங்களை இணையவழியில் பதிவு செய்வதற்கான அதிகாரப்பூர்வ தளம்.",
    eligibilityEn: "Applicable to eligible manufacturing and service enterprises in India.",
    eligibilityTa: "இந்தியாவில் தகுதியுள்ள உற்பத்தி மற்றும் சேவை நிறுவனங்களுக்குப் பொருந்தும்.",
    category: "MSME Support",
    url: "https://udyamregistration.gov.in/",
    lastUpdated: "2026-12",
  },
  {
    id: "res-4",
    titleEn: "Stand-Up India Scheme",
    titleTa: "ஸ்டாண்ட்-அப் இந்தியா திட்டம்",
    descEn: "Information portal on bank loans for greenfield enterprises by women and SC/ST entrepreneurs.",
    descTa: "பெண் மற்றும் பட்டியலின/பழங்குடியின தொழில்முனைவோருக்கான வங்கிக் கடன் தகவல் தளம்.",
    eligibilityEn: "Check official scheme eligibility and participating bank rules.",
    eligibilityTa: "அதிகாரப்பூர்வ தகுதி மற்றும் வங்கி விதிகளைச் சரிபார்க்கவும்.",
    category: "Women Entrepreneurs",
    url: "https://www.standupmitra.in/",
    lastUpdated: "2026-12",
  },
  {
    id: "res-5",
    titleEn: "Atal Innovation Mission (AIM)",
    titleTa: "அடல் புதுமை இயக்கம் (AIM)",
    descEn: "Official initiative promoting innovation, Atal Incubation Centres, and entrepreneurship across India.",
    descTa: "நாடு முழுவதும் புதுமை, அடல் இன்குபேஷன் மையங்கள் மற்றும் தொழில்முனைவை ஊக்குவிக்கும் அதிகாரப்பூர்வ திட்டம்.",
    eligibilityEn: "Varies by program and incubator centre.",
    eligibilityTa: "திட்டம் மற்றும் மையத்திற்கு ஏற்ப மாறுபடும்.",
    category: "Incubators",
    url: "https://aim.gov.in/",
    lastUpdated: "2026-12",
  },
  {
    id: "res-6",
    titleEn: "Startup India Seed Fund Scheme",
    titleTa: "ஸ்டார்ட்அப் இந்தியா சீட் ஃபண்ட் திட்டம்",
    descEn: "Official portal with details on early-stage proof-of-concept and prototype support via participating incubators.",
    descTa: "பங்கேற்கும் இன்குபேட்டர்கள் மூலம் தொடக்க நிலை முன்மாதிரி ஆதரவு குறித்த அதிகாரப்பூர்வ தளம்.",
    eligibilityEn: "Verify DPIIT recognition and current call dates officially.",
    eligibilityTa: "DPIIT அங்கீகாரம் மற்றும் விண்ணப்பத் தேதிகளை அதிகாரப்பூர்வமாகச் சரிபார்க்கவும்.",
    category: "Funding",
    url: "https://seedfund.startupindia.gov.in/",
    lastUpdated: "2026-12",
  },
  {
    id: "res-7",
    titleEn: "Tamil Nadu Innovation Initiatives (TANSEED)",
    titleTa: "தமிழ்நாடு புதுமை முயற்சிகள் (TANSEED)",
    descEn: "Information about seed funding announcements and calls published through StartupTN.",
    descTa: "StartupTN மூலம் வெளியிடப்படும் விதை நிதி அறிவிப்புகள் பற்றிய தகவல்கள்.",
    eligibilityEn: "Refer to official StartupTN call notifications for current rounds.",
    eligibilityTa: "தற்போதைய சுற்று விவரங்களுக்கு அதிகாரப்பூர்வ StartupTN அறிவிப்புகளைப் பார்க்கவும்.",
    category: "Innovation",
    url: "https://startuptn.in/",
    lastUpdated: "2026-12",
  },
  {
    id: "res-8",
    titleEn: "NHFDC / Divyangjan Support Information",
    titleTa: "மாற்றுத்திறனாளிகள் ஆதரவுத் தகவல்கள்",
    descEn: "Official national portal for financial assistance and entrepreneurship support for persons with disabilities.",
    descTa: "மாற்றுத்திறனாளிகளுக்கான நிதி உதவி மற்றும் தொழில்முனைவு ஆதரவு பற்றிய அதிகாரப்பூர்வ தளம்.",
    eligibilityEn: "Check official eligibility guidelines directly on the portal.",
    eligibilityTa: "தகுதி விவரங்களை இணையதளத்தில் நேரடியாகச் சரிபார்க்கவும்.",
    category: "Accessibility",
    url: "https://www.nhfdc.nic.in/",
    lastUpdated: "2026-12",
  },
];

export const CLUB_DEMO_NEWS = [
  {
    id: "n-1",
    date: "Coming Soon",
    category: "Announcement",
    titleEn: "Welcome to Dharmapuri Startup Club (Sample Post)",
    titleTa: "தர்மபுரி ஸ்டார்ட்அப் கிளப்பிற்கு வரவேற்கிறோம் (மாதிரி பதிவு)",
    summaryEn: "An overview of our independent community mission to connect entrepreneurs, mentors, and innovators in Dharmapuri.",
    summaryTa: "தர்மபுரியில் தொழில்முனைவோர், வழிகாட்டிகள் மற்றும் புதுமையாளர்களை இணைக்கும் எங்கள் சுயாதீன சமூக நோக்கம்.",
  },
  {
    id: "n-2",
    date: "Coming Soon",
    category: "Community",
    titleEn: "Planning Our First Open Meetup (To be updated)",
    titleTa: "எங்கள் முதல் திறந்தவெளி சந்திப்பு திட்டமிடல் (புதுப்பிக்கப்படும்)",
    summaryEn: "Confirmed dates, venue details, and agenda for community gatherings will be posted here once finalized.",
    summaryTa: "சமூகச் சந்திப்புகளுக்கான உறுதிப்படுத்தப்பட்ட தேதி, இடம் மற்றும் நிகழ்ச்சி நிரல் விரைவில் வெளியிடப்படும்.",
  },
  {
    id: "n-3",
    date: "Coming Soon",
    category: "Guide",
    titleEn: "How to Prepare for Startup Incubation (Sample Article)",
    titleTa: "ஸ்டார்ட்அப் இன்குபேஷனுக்குத் தயாராவது எப்படி (மாதிரி கட்டுரை)",
    summaryEn: "A beginner-friendly checklist covering problem discovery, customer interviews, and simple pitch decks.",
    summaryTa: "பிரச்சினை கண்டறிதல், வாடிக்கையாளர் நேர்காணல் மற்றும் எளிய பிட்ச் டெக் தயாரிப்புக்கான வழிகாட்டி.",
  },
];

export const CLUB_DEMO_DISCUSSIONS = [
  {
    id: "d-1",
    author: "Demo Member A",
    topic: "Looking for a technical co-founder",
    topicTa: "தொழில்நுட்ப இணை-நிறுவனரைத் தேடுகிறேன்",
    category: "Co-founder Request",
    replies: 0,
    tag: "SAMPLE",
  },
  {
    id: "d-2",
    author: "Demo Member B",
    topic: "Packaging suppliers for millet-based food products in Dharmapuri?",
    topicTa: "தர்மபுரியில் சிறுதானிய உணவு பேக்கேஜிங் வழங்குநர்கள் உள்ளார்களா?",
    category: "Local Networking",
    replies: 0,
    tag: "SAMPLE",
  },
  {
    id: "d-3",
    author: "Demo Member C",
    topic: "Feedback request: Tamil-first billing app for small retail shops",
    topicTa: "கருத்துத் தேவை: சிறு கடைகளுக்கான தமிழ் பில்லிங் செயலி",
    category: "Feedback",
    replies: 0,
    tag: "SAMPLE",
  },
];

export const CLUB_DEMO_MEMBERS = [
  { id: "mb-1", name: "Sample Member 1", role: "Aspiring Founder", expertise: "AgriTech", location: "Dharmapuri" },
  { id: "mb-2", name: "Sample Member 2", role: "Product Designer", expertise: "UI/UX & Branding", location: "Harur" },
  { id: "mb-3", name: "Sample Member 3", role: "Software Developer", expertise: "Web & Mobile", location: "Pennagaram" },
  { id: "mb-4", name: "Sample Member 4", role: "Business Student", expertise: "Market Research", location: "Dharmapuri" },
];
