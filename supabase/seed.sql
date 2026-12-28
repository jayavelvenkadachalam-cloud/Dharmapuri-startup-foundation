-- =============================================================================
-- Dharmapuri Startup Foundation (DSF) - CLEARLY LABELLED DEMO DATA
-- Do NOT treat these entries as verified real-world entities, partnerships,
-- endorsements, funding commitments, or statistics.
-- =============================================================================

-- PROGRAMMES (Demo)
insert into public.programmes (
  slug, title_en, title_ta, summary_en, summary_ta, description_en, description_ta,
  eligibility_en, eligibility_ta, benefits_en, benefits_ta,
  category, duration_en, duration_ta, format, is_open, is_demo, status
) values
(
  'dsf-idea-sprint-demo',
  '[DEMO] Dharmapuri Idea-to-Prototype Sprint',
  '[மாதிரி] தர்மபுரி யோசனை-முதல்-மாதிரி வரை பயிற்சி',
  'A proposed 6-week learning sprint helping students and first-time founders turn local problems into validated concepts.',
  'மாணவர்கள் மற்றும் புதிய நிறுவனர்கள் உள்ளூர் பிரச்சினைகளைச் சரிபார்க்கப்பட்ட தீர்வுகளாக மாற்ற உதவும் 6 வார முன்மொழியப்பட்ட பயிற்சி.',
  'This sample programme illustrates how DSF intends to structure beginner-friendly startup sprints. Participants would explore problem discovery, customer interviews, business model canvas, and prototype pitching. Dates and cohort details will be published once officially launched.',
  'புதியவர்களுக்கான ஸ்டார்ட்அப் பயிற்சிகளை DSF எவ்வாறு கட்டமைக்கத் திட்டமிடுகிறது என்பதை இந்த மாதிரித் திட்டம் விளக்குகிறது. பிரச்சினை கண்டறிதல், வாடிக்கையாளர் நேர்காணல், வணிக மாதிரி மற்றும் முன்மாதிரி விளக்கம் ஆகியவை இதில் அடங்கும்.',
  'Students, aspiring founders, and working professionals based in or connected to Dharmapuri district.',
  'தர்மபுரி மாவட்டத்தைச் சேர்ந்த அல்லது தொடர்புடைய மாணவர்கள், தொழில்முனைவோர் ஆர்வலர்கள் மற்றும் பணியாளர்கள்.',
  'Structured weekly workshops, peer feedback circles, and pitch readiness checklist (no guaranteed funding).',
  'வாராந்திர பயிற்சிப் பட்டறைகள், சக நிறுவனர் கருத்துப் பரிமாற்றம் மற்றும் பிட்ச் தயாரிப்பு வழிகாட்டி (உறுதியளிக்கப்பட்ட நிதி இல்லை).',
  'Pre-Incubation', '6 Weeks (Proposed)', '6 வாரங்கள் (முன்மொழியப்பட்டது)', 'Hybrid', true, true, 'approved'
),
(
  'agri-food-lab-demo',
  '[DEMO] Agri & Food Processing Founder Lab',
  '[மாதிரி] வேளாண் மற்றும் உணவுப் பதப்படுத்தல் நிறுவனர் ஆய்வகம்',
  'A proposed cohort exploring value addition for regional produce such as mango, millets, and tamarind.',
  'மாம்பழம், சிறுதானியங்கள் மற்றும் புளி போன்ற உள்ளூர் விளைபொருட்களுக்கான மதிப்புக் கூட்டலை ஆராயும் முன்மொழியப்பட்ட திட்டம்.',
  'Sample curriculum focused on food safety compliance basics, packaging design, cold-chain awareness, and direct-to-consumer channel testing for entrepreneurs interested in agri-value chains.',
  'உணவுப் பாதுகாப்பு அடிப்படைகள், பேக்கேஜிங் வடிவமைப்பு, குளிர்பதனச் சங்கிலி விழிப்புணர்வு மற்றும் நேரடி விற்பனை வழிகளைப் பற்றிய மாதிரிப் பாடத்திட்டம்.',
  'Early-stage teams, FPO members, or local processors with an idea or pilot.',
  'தொடக்க நிலை அணிகள், உழவர் உற்பத்தியாளர் குழுக்கள் அல்லது யோசனை கொண்ட உள்ளூர் பதப்படுத்துபவர்கள்.',
  'Domain reading packs, peer workshops, and guidance on researching public support schemes.',
  'துறை சார்ந்த வாசிப்பு வழிகாட்டிகள், குழுப் பட்டறைகள் மற்றும் அரசு திட்டங்களை ஆராயும் வழிகாட்டுதல்.',
  'Sector Track', '8 Weeks (Proposed)', '8 வாரங்கள் (முன்மொழியப்பட்டது)', 'Hybrid', true, true, 'approved'
)
on conflict (slug) do nothing;

-- EVENTS (Demo)
insert into public.events (
  slug, title_en, title_ta, summary_en, summary_ta, description_en, description_ta,
  event_type, start_at, venue_en, venue_ta, mode, capacity, registration_open, is_demo, status
) values
(
  'dsf-community-intro-demo',
  '[DEMO] Dharmapuri Founders Open Meetup',
  '[மாதிரி] தர்மபுரி நிறுவனர்கள் திறந்தவெளி சந்திப்பு',
  'A sample introductory meetup to gather students, aspiring founders, and local business owners.',
  'மாணவர்கள், தொழில்முனைவோர் ஆர்வலர்கள் மற்றும் உள்ளூர் வணிகர்களை இணைக்கும் மாதிரி அறிமுகச் சந்திப்பு.',
  'Placeholder event demonstrating how DSF will host open community meetups. Verified venue, date, and agenda will be updated prior to any confirmed session.',
  'DSF திறந்த சமூகச் சந்திப்புகளை எவ்வாறு நடத்தும் என்பதைக் காட்டும் மாதிரி நிகழ்வு. உறுதிப்படுத்தப்பட்ட இடம், தேதி மற்றும் நிகழ்ச்சி நிரல் பின்னர் புதுப்பிக்கப்படும்.',
  'Community Meetup', now() + interval '21 days',
  '[Editable Placeholder] Dharmapuri Town Venue TBA',
  '[திருத்தக்கூடிய இடமாற்று] தர்மபுரி நகர இடம் அறிவிக்கப்படும்',
  'hybrid', 60, true, true, 'approved'
),
(
  'pitch-deck-workshop-demo',
  '[DEMO] Zero-to-One Pitch Deck Clinic',
  '[மாதிரி] தொடக்க நிலை பிட்ச் டெக் பயிற்சி',
  'An online sample clinic on framing customer problems and building clear 10-slide decks.',
  'வாடிக்கையாளர் பிரச்சினைகளைத் தெளிவாக விவரிப்பது மற்றும் 10 ஸ்லைடு விளக்கப்படம் உருவாக்குவது குறித்த மாதிரி இணையவழி பயிற்சி.',
  'Demonstrates DSF workshop registration workflow. Covers problem statements, target market sizing, and honest traction reporting.',
  'DSF பட்டறைப் பதிவு செயல்முறையை விளக்கும் மாதிரி நிகழ்வு. பிரச்சினை விளக்கம், சந்தை அளவீடு மற்றும் வெளிப்படையான முன்னேற்ற அறிக்கையிடல் ஆகியவற்றை உள்ளடக்கியது.',
  'Workshop', now() + interval '35 days',
  'Online Session (Link shared after confirmation)',
  'இணையவழி அமர்வு (உறுதிப்படுத்திய பின் இணைப்பு பகிரப்படும்)',
  'online', 100, true, true, 'approved'
)
on conflict (slug) do nothing;

-- DISTRICT OPPORTUNITIES (Clearly marked potential)
insert into public.district_opportunities (
  slug, title_en, title_ta, category, summary_en, summary_ta,
  potential_ideas_en, potential_ideas_ta, local_context_en, local_context_ta, research_status, is_demo, status
) values
(
  'mango-millet-value-addition',
  'Mango & Millet Value Addition',
  'மாம்பழம் மற்றும் சிறுதானிய மதிப்புக் கூட்டுதல்',
  'Food Processing',
  'Potential opportunity area to explore grading, pulp processing, dehydrated snacks, and millet-based nutrition products.',
  'தரப்படுத்துதல், கூழ் பதப்படுத்துதல், உலர்ந்த சிற்றுண்டிகள் மற்றும் சிறுதானிய ஊட்டச்சத்து பொருட்களை ஆராயும் சாத்தியமான வாய்ப்புத் துறை.',
  array['Hygienic solar-dried fruit snacks', 'Millet flour & ready-to-cook mixes', 'B2B supply traceability software', 'Eco-friendly retail packaging'],
  array['சுகாதாரமான சூரிய உலர் பழ சிற்றுண்டிகள்', 'சிறுதானிய மாவு மற்றும் உடனடி சமையல் கலவைகள்', 'வணிக விநியோகக் கண்காணிப்பு மென்பொருள்', 'சுற்றுச்சூழலுக்கு உகந்த பேக்கேஜிங்'],
  'Listed as a potential opportunity based on general regional agricultural visibility; founders should conduct independent feasibility and market research before investing.',
  'பொதுவான பிராந்திய வேளாண் பின்னணியை அடிப்படையாகக் கொண்டு சாத்தியமான வாய்ப்பாகப் பட்டியலிடப்பட்டுள்ளது; முதலீடு செய்வதற்கு முன் சுயாதீன சந்தை ஆய்வு அவசியம்.',
  'potential', true, 'approved'
),
(
  'rural-digital-services',
  'Digital Services & Software Studios',
  'டிஜிட்டல் சேவைகள் மற்றும் மென்பொருள் மையங்கள்',
  'Technology',
  'Potential opportunity to build remote-first software, design, localization, and SME digitization services staffed by local graduates.',
  'உள்ளூர் பட்டதாரிகளைக் கொண்டு மென்பொருள், வடிவமைப்பு, தமிழ் மொழிமாற்றம் மற்றும் சிறு வணிக டிஜிட்டல் சேவைகளை உருவாக்கும் சாத்தியமான வாய்ப்பு.',
  array['Tamil-first SaaS tools for local shops', 'Web & e-commerce studio for regional brands', 'Quality assurance & data annotation pods', 'Vernacular digital marketing services'],
  array['உள்ளூர் கடைகளுக்கான தமிழ் மென்பொருள் கருவிகள்', 'பிராந்திய வணிகங்களுக்கான இணையதள வடிவமைப்பு', 'மென்பொருள் சோதனை மற்றும் தரவுக் குழுக்கள்', 'தமிழ் டிஜிட்டல் சந்தைப்படுத்தல் சேவைகள்'],
  'Potential opportunity subject to broadband readiness, talent training, and client acquisition research.',
  'இணைய வசதி, திறன் மேம்பாடு மற்றும் வாடிக்கையாளர் தேடல் ஆய்வுக்கு உட்பட்ட சாத்தியமான வாய்ப்பு.',
  'potential', true, 'approved'
)
on conflict (slug) do nothing;

-- RESOURCES (Demo)
insert into public.resources (
  slug, title_en, title_ta, summary_en, summary_ta, content_en, content_ta,
  category, format, reading_time_minutes, is_demo, status
) values
(
  'first-time-founder-checklist',
  '[DEMO] First-Time Founder Validation Checklist',
  '[மாதிரி] முதல் முறை நிறுவனருக்கான சரிபார்ப்புப் பட்டியல்',
  'A practical step-by-step guide to validating a startup idea before spending heavily on development.',
  'அதிக செலவு செய்வதற்கு முன் ஸ்டார்ட்அப் யோசனையைச் சரிபார்க்க உதவும் எளிய வழிகாட்டி.',
  '1. Write a one-sentence problem statement.\n2. Interview at least 15 potential customers.\n3. Document how they solve the problem today.\n4. Build the smallest testable prototype.\n5. Measure willingness to pay or commit time.\n\nNote: This is an educational template provided by DSF.',
  '1. பிரச்சினையை ஒரே வாக்கியத்தில் எழுதுங்கள்.\n2. குறைந்தது 15 சாத்தியமான வாடிக்கையாளர்களைச் சந்தியுங்கள்.\n3. இன்று அவர்கள் அப்பிரச்சினையை எவ்வாறு தீர்க்கிறார்கள் என்பதைக் குறிப்பெடுங்கள்.\n4. மிகச்சிறிய முன்மாதிரியை உருவாக்குங்கள்.\n5. கட்டணம் செலுத்தும் விருப்பத்தைச் சோதியுங்கள்.\n\nகுறிப்பு: இது DSF வழங்கும் கல்வி மாதிரி வழிகாட்டியாகும்.',
  'Validation', 'Checklist', 6, true, 'approved'
)
on conflict (slug) do nothing;

-- CMS CONTENT (Starter editable bilingual strings)
insert into public.cms_content (key, section, value_en, value_ta) values
('contact.address', 'contact', '[Editable Placeholder] Dharmapuri, Tamil Nadu, India', '[திருத்தக்கூடிய இடமாற்று] தர்மபுரி, தமிழ்நாடு, இந்தியா'),
('contact.email', 'contact', '[Editable Placeholder] contact@example.org', '[திருத்தக்கூடிய இடமாற்று] contact@example.org'),
('contact.phone', 'contact', '[Editable Placeholder] +91 00000 00000', '[திருத்தக்கூடிய இடமாற்று] +91 00000 00000')
on conflict (key) do nothing;
