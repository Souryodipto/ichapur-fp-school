const body = document.body;
const langButtons = document.querySelectorAll("[data-lang-btn]");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const noticeList = document.querySelector("#noticeList");
const noticeForm = document.querySelector("#noticeForm");
const lightbox = document.querySelector("#lightbox");
const visitorCount = document.querySelector("#visitorCount");
let currentLang = localStorage.getItem("ichapurLang") || "en";

const originalTextNodes = new WeakMap();
const originalAttributes = new WeakMap();

const translations = {
  "Ichapur F.P. School": "ইছাপুর এফ.পি. স্কুল",
  "Government Aided Free Primary School · Established 1958": "সরকারি সাহায্যপ্রাপ্ত বিনামূল্যের প্রাথমিক বিদ্যালয় · প্রতিষ্ঠিত ১৯৫৮",
  "Admission Information": "ভর্তির তথ্য",
  "Explore Our School": "আমাদের বিদ্যালয় দেখুন",
  "Contact Us": "যোগাযোগ করুন",
  "Dolkhola, North 24 Parganas": "দোলখোলা, উত্তর ২৪ পরগনা",
  "বাংলা মাধ্যম · Co-Educational · Government Aided": "বাংলা মাধ্যম · সহশিক্ষা · সরকারি সাহায্যপ্রাপ্ত",
  "About": "পরিচিতি",
  "Heritage": "ঐতিহ্য",
  "Facilities": "সুবিধা",
  "Academics": "পঠনপাঠন",
  "Students": "শিক্ষার্থী",
  "Mid-Day Meal": "মিড-ডে মিল",
  "Gallery": "গ্যালারি",
  "Notices": "নোটিশ",
  "Downloads": "ডাউনলোড",
  "Contact": "যোগাযোগ",
  "About School": "বিদ্যালয় পরিচিতি",
  "Rooted in community, focused on every child.": "সমাজের সঙ্গে যুক্ত, প্রতিটি শিশুর বিকাশে নিবেদিত।",
  "Established in 1958, Ichapur F.P. School has been a beacon of learning for generations. The school provides free and quality primary education while fostering values, discipline, creativity, and social responsibility.": "১৯৫৮ সালে প্রতিষ্ঠিত ইছাপুর এফ.পি. স্কুল বহু প্রজন্মের শিক্ষার আলোকবর্তিকা। বিদ্যালয়টি মূল্যবোধ, শৃঙ্খলা, সৃজনশীলতা ও সামাজিক দায়িত্ববোধ গড়ে তুলে বিনামূল্যে মানসম্মত প্রাথমিক শিক্ষা প্রদান করে।",
  "Managed by the Department of School Education, Government of West Bengal, the school serves boys and girls through Bengali-medium child-centered learning.": "পশ্চিমবঙ্গ সরকারের স্কুল শিক্ষা দপ্তর পরিচালিত এই বিদ্যালয় বাংলা মাধ্যমের শিশু-কেন্দ্রিক শিক্ষার মাধ্যমে ছেলে ও মেয়েদের শিক্ষা দেয়।",
  "Established": "প্রতিষ্ঠিত",
  "Co-Ed": "সহশিক্ষা",
  "Govt.": "সরকারি",
  "Free": "বিনামূল্যে",
  "Local": "স্থানীয়",
  "Bengali Medium": "বাংলা মাধ্যম",
  "Boys & Girls": "ছেলে ও মেয়ে",
  "Aided School": "সাহায্যপ্রাপ্ত বিদ্যালয়",
  "Primary Education": "প্রাথমিক শিক্ষা",
  "Community Based": "সমাজভিত্তিক",
  "History & Heritage": "ইতিহাস ও ঐতিহ্য",
  "Inspired by Bengal's educational awakening.": "বাংলার শিক্ষাজাগরণের অনুপ্রেরণায়।",
  "The Vidyasagar Connection": "বিদ্যাসাগরের অনুপ্রেরণা",
  "Pandit Iswar Chandra Vidyasagar revolutionized primary education in Bengal through vernacular learning, pathshalas, and the belief that education must reach every child. His vision of universal education continues to inspire our institution.": "পণ্ডিত ঈশ্বরচন্দ্র বিদ্যাসাগর মাতৃভাষাভিত্তিক শিক্ষা, পাঠশালা এবং প্রতিটি শিশুর কাছে শিক্ষা পৌঁছে দেওয়ার আদর্শ দিয়ে বাংলার প্রাথমিক শিক্ষায় নবজাগরণ এনেছিলেন। তাঁর সার্বজনীন শিক্ষার ভাবনা আমাদের বিদ্যালয়কে আজও অনুপ্রাণিত করে।",
  "Community Roots": "সমাজের শিকড়",
  "Local visionaries helped create a school where village children could learn close to home, with dignity, care, and the support of families.": "স্থানীয় দূরদর্শী মানুষদের উদ্যোগে এমন একটি বিদ্যালয় গড়ে ওঠে, যেখানে গ্রামের শিশুরা বাড়ির কাছেই মর্যাদা, যত্ন ও পরিবারের সহযোগিতায় পড়াশোনা করতে পারে।",
  "Growth Through Generations": "প্রজন্মের পথে অগ্রগতি",
  "From a community initiative, Ichapur F.P. School grew into a government-supported institution trusted by generations of learners.": "সমাজের উদ্যোগ থেকে ইছাপুর এফ.পি. স্কুল আজ বহু প্রজন্মের আস্থাভাজন সরকারি সাহায্যপ্রাপ্ত বিদ্যালয়ে পরিণত হয়েছে।",
  "Modern Educational Mission": "আধুনিক শিক্ষার লক্ষ্য",
  "Today the school blends foundational literacy, numeracy, cultural participation, safety, wellness, and digital readiness for the 21st century.": "আজ বিদ্যালয় মৌলিক সাক্ষরতা, গণনা দক্ষতা, সাংস্কৃতিক অংশগ্রহণ, নিরাপত্তা, স্বাস্থ্য এবং একবিংশ শতকের ডিজিটাল প্রস্তুতিকে একসঙ্গে এগিয়ে নিয়ে চলে।",
  "Heritage program at Ichapur F.P. School": "ইছাপুর এফ.পি. স্কুলের ঐতিহ্য অনুষ্ঠান",
  "Student creativity and cultural learning": "শিক্ষার্থীর সৃজনশীলতা ও সাংস্কৃতিক শিক্ষা",
  "Vision": "দৃষ্টি",
  "To create a nurturing environment where every child receives quality education and develops into a responsible citizen.": "এমন স্নেহময় পরিবেশ গড়ে তোলা যেখানে প্রতিটি শিশু মানসম্মত শিক্ষা পেয়ে দায়িত্বশীল নাগরিক হিসেবে বেড়ে ওঠে।",
  "Mission": "মিশন",
  "Free Education for All": "সবার জন্য বিনামূল্যে শিক্ষা",
  "Inclusive Learning": "অন্তর্ভুক্তিমূলক শিক্ষা",
  "Academic Excellence": "শিক্ষাগত উৎকর্ষ",
  "Cultural Development": "সাংস্কৃতিক বিকাশ",
  "Community Participation": "সমাজের অংশগ্রহণ",
  "Child Safety and Wellbeing": "শিশু নিরাপত্তা ও মঙ্গল",
  "Core Values": "মূল মূল্যবোধ",
  "Principles that guide the school day.": "যে মূল্যবোধে বিদ্যালয়ের প্রতিদিন এগিয়ে চলে।",
  "Inclusivity": "অন্তর্ভুক্তি",
  "Every child deserves education.": "প্রতিটি শিশুর শিক্ষার অধিকার আছে।",
  "Holistic Development": "সর্বাঙ্গীণ বিকাশ",
  "Academics, sports, arts, and values.": "পড়াশোনা, খেলাধুলা, শিল্প ও মূল্যবোধ।",
  "Community Partnership": "সমাজের সহযোগিতা",
  "Strong parent-teacher collaboration.": "অভিভাবক-শিক্ষকের দৃঢ় সহযোগিতা।",
  "Respect": "সম্মান",
  "Respect for all cultures and backgrounds.": "সব সংস্কৃতি ও পটভূমির প্রতি সম্মান।",
  "Integrity": "সততা",
  "Honesty and responsibility.": "সততা ও দায়িত্ববোধ।",
  "Excellence": "উৎকর্ষ",
  "Continuous improvement.": "নিয়মিত উন্নতির চেষ্টা।",
  "A child-friendly campus for healthy learning.": "সুস্থ শিক্ষার জন্য শিশু-বান্ধব পরিবেশ।",
  "Library": "গ্রন্থাগার",
  "Playground": "খেলার মাঠ",
  "Safe Drinking Water": "নিরাপদ পানীয় জল",
  "Handwash Facilities": "হাত ধোয়ার ব্যবস্থা",
  "Mid-Day Meal Program": "মিড-ডে মিল কর্মসূচি",
  "Health Checkups": "স্বাস্থ্য পরীক্ষা",
  "Clean Toilets": "পরিচ্ছন্ন শৌচাগার",
  "Learning Materials": "শিক্ষাসামগ্রী",
  "Government Textbooks": "সরকারি পাঠ্যপুস্তক",
  "Digital Learning": "ডিজিটাল শিক্ষা",
  "Preparing Students for the Future": "ভবিষ্যতের জন্য শিক্ষার্থীদের প্রস্তুত করা",
  "Smart classroom initiatives, audio visual learning, educational apps, and activity-based learning help children connect classroom lessons with the world around them.": "স্মার্ট ক্লাসরুম উদ্যোগ, অডিও-ভিজ্যুয়াল শিক্ষা, শিক্ষামূলক অ্যাপ এবং কার্যভিত্তিক শিক্ষা শিশুদের পাঠ্য বিষয়কে বাস্তব জীবনের সঙ্গে যুক্ত করতে সাহায্য করে।",
  "Smart Classroom Initiatives": "স্মার্ট ক্লাসরুম উদ্যোগ",
  "Digital Learning Resources": "ডিজিটাল শিক্ষাসামগ্রী",
  "Audio Visual Learning": "অডিও-ভিজ্যুয়াল শিক্ষা",
  "Educational Apps": "শিক্ষামূলক অ্যাপ",
  "Government Educational Schemes": "সরকারি শিক্ষামূলক প্রকল্প",
  "Strong foundations from Pre-Primary to Class IV.": "প্রাক-প্রাথমিক থেকে চতুর্থ শ্রেণি পর্যন্ত মজবুত ভিত্তি।",
  "Classes": "শ্রেণি",
  "Pre-Primary": "প্রাক-প্রাথমিক",
  "Class I": "প্রথম শ্রেণি",
  "Class II": "দ্বিতীয় শ্রেণি",
  "Class III": "তৃতীয় শ্রেণি",
  "Class IV": "চতুর্থ শ্রেণি",
  "Subjects": "বিষয়",
  "Bengali": "বাংলা",
  "English": "ইংরেজি",
  "Mathematics": "গণিত",
  "Environmental Studies": "পরিবেশ পরিচিতি",
  "Drawing": "অঙ্কন",
  "Physical Activities": "শারীরিক কার্যকলাপ",
  "Teaching Methodology": "শিক্ষাদান পদ্ধতি",
  "Teachers use child-centered learning, continuous assessment, storytelling, activity sheets, games, and guided practice to build confidence in every learner.": "শিক্ষকেরা শিশু-কেন্দ্রিক শিক্ষা, ধারাবাহিক মূল্যায়ন, গল্প, কার্যপত্র, খেলা এবং নির্দেশিত অনুশীলনের মাধ্যমে প্রতিটি শিক্ষার্থীর আত্মবিশ্বাস গড়ে তোলেন।",
  "Students Corner": "শিক্ষার্থী কর্নার",
  "Resources and activities for young learners.": "ছোট শিক্ষার্থীদের জন্য উপকরণ ও কার্যক্রম।",
  "Academic Resources": "শিক্ষা উপকরণ",
  "Worksheets, reading practice, class notes, and learning links.": "ওয়ার্কশিট, পড়ার অনুশীলন, ক্লাস নোট ও শিক্ষার লিংক।",
  "Learning Activities": "শেখার কার্যক্রম",
  "Fun exercises for language, numbers, observation, and creativity.": "ভাষা, সংখ্যা, পর্যবেক্ষণ ও সৃজনশীলতার মজার অনুশীলন।",
  "Children's Art Gallery": "শিশুদের শিল্প গ্যালারি",
  "Space to celebrate student drawings and craft work.": "শিক্ষার্থীদের আঁকা ও হাতের কাজকে সম্মান জানানোর জায়গা।",
  "Story Corner": "গল্প কর্নার",
  "Bengali and English stories for reading habits.": "পড়ার অভ্যাস গড়তে বাংলা ও ইংরেজি গল্প।",
  "Quiz Corner": "কুইজ কর্নার",
  "Quick questions for curiosity and general knowledge.": "কৌতূহল ও সাধারণ জ্ঞানের জন্য দ্রুত প্রশ্ন।",
  "Poems & Rhymes": "কবিতা ও ছড়া",
  "Rhymes, poems, recitation practice, and rhythm activities.": "ছড়া, কবিতা, আবৃত্তি অনুশীলন ও ছন্দের কার্যক্রম।",
  "Nutrition, hygiene, and care at school.": "বিদ্যালয়ে পুষ্টি, স্বাস্থ্যবিধি ও যত্ন।",
  "Day": "দিন",
  "Menu": "মেনু",
  "Monday": "সোমবার",
  "Tuesday": "মঙ্গলবার",
  "Wednesday": "বুধবার",
  "Thursday": "বৃহস্পতিবার",
  "Friday": "শুক্রবার",
  "Saturday": "শনিবার",
  "Egg Curry & Rice": "ডিমের তরকারি ও ভাত",
  "Khichdi with Vegetables": "সবজি খিচুড়ি",
  "Soybean Curry & Rice": "সয়াবিন তরকারি ও ভাত",
  "Vegetable Pulao": "সবজি পোলাও",
  "Dal, Rice & Seasonal Vegetables": "ডাল, ভাত ও মৌসুমি সবজি",
  "Nutritious Khichdi": "পুষ্টিকর খিচুড়ি",
  "Program Standards": "কর্মসূচির মানদণ্ড",
  "The school prioritizes nutrition, hygiene standards, clean cooking practices, safe drinking water, and regular handwashing habits.": "বিদ্যালয় পুষ্টি, স্বাস্থ্যবিধি, পরিচ্ছন্ন রান্না, নিরাপদ পানীয় জল এবং নিয়মিত হাত ধোয়ার অভ্যাসকে গুরুত্ব দেয়।",
  "Nutrition Program": "পুষ্টি কর্মসূচি",
  "Hygiene Standards": "স্বাস্থ্যবিধির মান",
  "Clean Cooking Practices": "পরিচ্ছন্ন রান্নার পদ্ধতি",
  "Health & Wellness": "স্বাস্থ্য ও সুস্থতা",
  "Healthy children learn with confidence.": "সুস্থ শিশুরা আত্মবিশ্বাসের সঙ্গে শেখে।",
  "Regular Health Checkups": "নিয়মিত স্বাস্থ্য পরীক্ষা",
  "Medical Camps": "চিকিৎসা শিবির",
  "Iron & Vitamin Distribution": "আয়রন ও ভিটামিন বিতরণ",
  "Hygiene Awareness": "স্বাস্থ্য সচেতনতা",
  "Handwashing Campaigns": "হাত ধোয়ার প্রচার",
  "Beyond the Classroom": "শ্রেণিকক্ষের বাইরে",
  "Culture, sports, and confidence building.": "সংস্কৃতি, খেলাধুলা ও আত্মবিশ্বাস গঠন।",
  "Cultural Programs": "সাংস্কৃতিক অনুষ্ঠান",
  "Classroom Activities": "শ্রেণিকক্ষের কার্যক্রম",
  "Rabindra Jayanti, Vidyasagar Jayanti, Netaji Jayanti, Independence Day, Republic Day.": "রবীন্দ্র জয়ন্তী, বিদ্যাসাগর জয়ন্তী, নেতাজি জয়ন্তী, স্বাধীনতা দিবস, প্রজাতন্ত্র দিবস।",
  "Sports Activities": "ক্রীড়া কার্যক্রম",
  "Running, athletics, local sports meet, games, and recreation.": "দৌড়, অ্যাথলেটিক্স, স্থানীয় ক্রীড়া প্রতিযোগিতা, খেলা ও বিনোদন।",
  "Competitions": "প্রতিযোগিতা",
  "Drawing, recitation, singing, quiz, and class-level activities.": "অঙ্কন, আবৃত্তি, গান, কুইজ ও শ্রেণিভিত্তিক কার্যক্রম।",
  "Achievements": "সাফল্য",
  "Generations of learning and community impact.": "প্রজন্মের শিক্ষা ও সমাজে প্রভাব।",
  "Years of Excellence": "উৎকর্ষের বছর",
  "Students Educated": "শিক্ষিত শিক্ষার্থী",
  "Community Impact": "সমাজে প্রভাব",
  "Academic Success": "শিক্ষাগত সাফল্য",
  "Hall of Fame": "সম্মাননা বিভাগ",
  "Former students have gone on to serve society as teachers, engineers, police officers, government employees, and community leaders.": "প্রাক্তন শিক্ষার্থীরা শিক্ষক, প্রকৌশলী, পুলিশ কর্মী, সরকারি কর্মচারী ও সমাজনেতা হিসেবে সমাজে কাজ করছেন।",
  "Moments from school life.": "বিদ্যালয় জীবনের কিছু মুহূর্ত।",
  "Student Art": "শিক্ষার্থীর শিল্পকর্ম",
  "Heritage Programs": "ঐতিহ্য অনুষ্ঠান",
  "School Assembly": "বিদ্যালয় সমাবেশ",
  "Art Activity": "অঙ্কন কার্যক্রম",
  "Notice Board": "নোটিশ বোর্ড",
  "Dynamic notices, ready for admin publishing.": "ডাইনামিক নোটিশ, প্রশাসনিক প্রকাশনার জন্য প্রস্তুত।",
  "Management Dashboard": "পরিচালনা ড্যাশবোর্ড",
  "Category": "বিভাগ",
  "Admission Notice": "ভর্তি বিজ্ঞপ্তি",
  "Holiday Notice": "ছুটির বিজ্ঞপ্তি",
  "Government Circulars": "সরকারি বিজ্ঞপ্তি",
  "Events": "অনুষ্ঠান",
  "Examination Notices": "পরীক্ষার বিজ্ঞপ্তি",
  "Notice title": "নোটিশের শিরোনাম",
  "Publish a new notice": "নতুন নোটিশ প্রকাশ করুন",
  "Publish Notice": "নোটিশ প্রকাশ",
  "Important forms and school documents.": "গুরুত্বপূর্ণ ফর্ম ও বিদ্যালয়ের নথি।",
  "Admission Form": "ভর্তি ফর্ম",
  "Transfer Certificate Form": "ট্রান্সফার সার্টিফিকেট ফর্ম",
  "School Prospectus": "বিদ্যালয় পরিচিতি পুস্তিকা",
  "Government Guidelines": "সরকারি নির্দেশিকা",
  "Academic Calendar": "শিক্ষাবর্ষের ক্যালেন্ডার",
  "Parents Corner": "অভিভাবক কর্নার",
  "Clear guidance for families.": "পরিবারের জন্য স্পষ্ট নির্দেশিকা।",
  "Uniform Guidelines": "পোশাক নির্দেশিকা",
  "Attendance Policy": "উপস্থিতি নীতি",
  "School Timings": "বিদ্যালয়ের সময়সূচি",
  "Parent Teacher Meetings": "অভিভাবক-শিক্ষক সভা",
  "Safety Guidelines": "নিরাপত্তা নির্দেশিকা",
  "Child Protection Policy": "শিশু সুরক্ষা নীতি",
  "Disaster Management & Safety": "দুর্যোগ ব্যবস্থাপনা ও নিরাপত্তা",
  "Prepared, watchful, and child-safe.": "প্রস্তুত, সতর্ক ও শিশু-নিরাপদ।",
  "Fire Safety": "অগ্নি নিরাপত্তা",
  "Awareness and safe response practices.": "সচেতনতা ও নিরাপদ প্রতিক্রিয়ার অনুশীলন।",
  "Evacuation Plan": "নির্গমন পরিকল্পনা",
  "Simple emergency routes and drills.": "সহজ জরুরি পথ ও মহড়া।",
  "Monsoon Preparedness": "বর্ষা প্রস্তুতি",
  "Weather-aware campus safety.": "আবহাওয়া-সচেতন বিদ্যালয় নিরাপত্তা।",
  "Child Safety": "শিশু নিরাপত্তা",
  "Supervision, care, and protection measures.": "পর্যবেক্ষণ, যত্ন ও সুরক্ষা ব্যবস্থা।",
  "Admission Inquiry": "ভর্তি অনুসন্ধান",
  "Start a conversation with the school office.": "বিদ্যালয় অফিসের সঙ্গে যোগাযোগ শুরু করুন।",
  "Guardian Name": "অভিভাবকের নাম",
  "Mobile": "মোবাইল",
  "Class Interested": "যে শ্রেণিতে আগ্রহী",
  "Submit Inquiry": "অনুসন্ধান জমা দিন",
  "Ichapur F.P. School, Dolkhola.": "ইছাপুর এফ.পি. স্কুল, দোলখোলা।",
  "Address": "ঠিকানা",
  "Dolkhola, P.O. Dolkhola, North 24 Parganas, West Bengal - 743252, India": "দোলখোলা, পোষ্ট অফিস দোলখোলা, উত্তর ২৪ পরগনা, পশ্চিমবঙ্গ - ৭৪৩২৫২, ভারত",
  "Phone": "ফোন",
  "Office number to be updated": "অফিস নম্বর আপডেট করা হবে",
  "Email": "ইমেল",
  "school email to be updated": "বিদ্যালয়ের ইমেল আপডেট করা হবে",
  "Office Hours": "অফিস সময়",
  "Monday to Saturday, school hours": "সোমবার থেকে শনিবার, বিদ্যালয়ের সময়",
  "Name": "নাম",
  "Message": "বার্তা",
  "Send Message": "বার্তা পাঠান",
  "Education for All, Development for All": "সবার জন্য শিক্ষা, সবার জন্য উন্নয়ন",
  "© 2026 Ichapur F.P. School. All Rights Reserved.": "© ২০২৬ ইছাপুর এফ.পি. স্কুল। সর্বস্বত্ব সংরক্ষিত।",
  "Visitor count:": "ভিজিটর সংখ্যা:",
  "Quick Links": "দ্রুত লিংক",
  "Government Education Links": "সরকারি শিক্ষা লিংক",
  "Banglar Shiksha": "বাংলার শিক্ষা",
  "School Education Portal": "বিদ্যালয় শিক্ষা পোর্টাল",
  "Government of West Bengal": "পশ্চিমবঙ্গ সরকার",
  "School Photos": "বিদ্যালয়ের ছবি",
  "All displayed website photos use real images provided from Ichapur F.P. School activities and cultural events.": "ওয়েবসাইটে প্রদর্শিত সব ছবি ইছাপুর এফ.পি. স্কুলের কার্যক্রম ও সাংস্কৃতিক অনুষ্ঠানের বাস্তব ছবি।",
  "Contact school on WhatsApp": "হোয়াটসঅ্যাপে বিদ্যালয়ে যোগাযোগ করুন",
  "Gallery preview": "গ্যালারি প্রিভিউ",
  "Close gallery": "গ্যালারি বন্ধ করুন",
  "Open menu": "মেনু খুলুন",
  "Close menu": "মেনু বন্ধ করুন",
  "School facts": "বিদ্যালয়ের তথ্য",
  "Google Map for Dolkhola, West Bengal": "দোলখোলা, পশ্চিমবঙ্গের গুগল ম্যাপ",
  "Thank you. The school office will follow up after this prototype is connected to a backend.": "ধন্যবাদ। এই প্রোটোটাইপ ব্যাকএন্ডের সঙ্গে যুক্ত হলে বিদ্যালয় অফিস যোগাযোগ করবে।",
  "Admission inquiry is open for Pre-Primary and Classes I-IV.": "প্রাক-প্রাথমিক ও প্রথম থেকে চতুর্থ শ্রেণির ভর্তি অনুসন্ধান খোলা আছে।",
  "Vidyasagar Jayanti cultural preparation will be announced soon.": "বিদ্যাসাগর জয়ন্তীর সাংস্কৃতিক প্রস্তুতির ঘোষণা শীঘ্রই করা হবে।",
  "Parents are requested to follow all school safety and attendance guidelines.": "অভিভাবকদের বিদ্যালয়ের নিরাপত্তা ও উপস্থিতি সংক্রান্ত নির্দেশিকা মানার অনুরোধ করা হচ্ছে।",
  "22 June 2026": "২২ জুন ২০২৬",
};

const defaultNotices = [
  {
    category: "Admission Notice",
    title: "Admission inquiry is open for Pre-Primary and Classes I-IV.",
    date: "22 June 2026",
  },
  {
    category: "Events",
    title: "Vidyasagar Jayanti cultural preparation will be announced soon.",
    date: "22 June 2026",
  },
  {
    category: "Government Circulars",
    title: "Parents are requested to follow all school safety and attendance guidelines.",
    date: "22 June 2026",
  },
];

const getNotices = () => {
  const saved = localStorage.getItem("ichapurNotices");
  return saved ? JSON.parse(saved) : defaultNotices;
};

const normalizeText = (value) => value.replace(/\s+/g, " ").trim();
const translateValue = (value) => {
  if (currentLang !== "bn") return value;
  return translations[value] || translations[normalizeText(value)] || value;
};

const applyPageTranslations = () => {
  const walker = document.createTreeWalker(body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || ["SCRIPT", "STYLE"].includes(parent.tagName)) {
        return NodeFilter.FILTER_REJECT;
      }
      return node.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    },
  });

  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);

  textNodes.forEach((node) => {
    if (!originalTextNodes.has(node)) originalTextNodes.set(node, node.nodeValue);
    const original = originalTextNodes.get(node);
    const trimmed = original.trim();
    const translated = translateValue(trimmed);
    node.nodeValue = original.replace(trimmed, translated);
  });

  document.querySelectorAll("[placeholder], [aria-label], [title], img[alt], iframe[title]").forEach((element) => {
    ["placeholder", "aria-label", "title", "alt"].forEach((attr) => {
      if (!element.hasAttribute(attr)) return;
      if (!originalAttributes.has(element)) originalAttributes.set(element, {});
      const attrs = originalAttributes.get(element);
      if (!attrs[attr]) attrs[attr] = element.getAttribute(attr);
      element.setAttribute(attr, translateValue(attrs[attr]));
    });
  });
};

const setLanguage = (lang) => {
  currentLang = lang;
  body.classList.toggle("bn", lang === "bn");
  document.documentElement.lang = lang === "bn" ? "bn" : "en";
  langButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.langBtn === lang);
  });
  renderNotices();
  applyPageTranslations();
  updateVisitorCount();
  localStorage.setItem("ichapurLang", lang);
};

const renderNotices = () => {
  if (!noticeList) return;
  noticeList.innerHTML = getNotices()
    .map(
      (notice) => `
        <article class="notice-item">
          <span>${translateValue(notice.category)}</span>
          <h3>${translateValue(notice.title)}</h3>
          <p>${translateValue(notice.date)}</p>
        </article>
      `
    )
    .join("");
};

const animateCounters = () => {
  document.querySelectorAll("[data-count]").forEach((counter) => {
    const target = Number(counter.dataset.count);
    const suffix = target === 100 || target === 95 ? "%" : "+";
    let current = 0;
    const step = Math.max(1, Math.round(target / 52));
    const tick = () => {
      current = Math.min(target, current + step);
      counter.textContent = `${current}${suffix}`;
      if (current < target) requestAnimationFrame(tick);
    };
    tick();
  });
};

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const counterObserver = new IntersectionObserver(
  (entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      animateCounters();
      counterObserver.disconnect();
    }
  },
  { threshold: 0.3 }
);

const counterGrid = document.querySelector(".counter-grid");
if (counterGrid) counterObserver.observe(counterGrid);

langButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.langBtn));
});

menuToggle?.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  const isOpen = navLinks.classList.contains("open");
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

noticeForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = document.querySelector("#noticeTitle").value.trim();
  const category = document.querySelector("#noticeCategory").value;
  if (!title) return;
  const notices = [
    {
      category,
      title,
      date: new Intl.DateTimeFormat("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }).format(new Date()),
    },
    ...getNotices(),
  ];
  localStorage.setItem("ichapurNotices", JSON.stringify(notices));
  noticeForm.reset();
  renderNotices();
  applyPageTranslations();
});

document.querySelectorAll(".gallery-grid button").forEach((button) => {
  button.addEventListener("click", () => {
    const image = button.querySelector("img");
    lightbox.querySelector("img").src = image.src;
    lightbox.querySelector("img").alt = image.alt;
    lightbox.querySelector("strong").textContent = translateValue(button.dataset.gallery);
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  });
});

lightbox?.querySelector("button").addEventListener("click", () => {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
});

lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  }
});

document.querySelectorAll("#contactForm, #admissionForm").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.reset();
    const message = document.createElement("p");
    message.className = "form-status";
    message.textContent = translateValue("Thank you. The school office will follow up after this prototype is connected to a backend.");
    form.append(message);
    setTimeout(() => message.remove(), 5000);
  });
});

const visits = Number(localStorage.getItem("ichapurVisits") || "0") + 1;
localStorage.setItem("ichapurVisits", visits);
const updateVisitorCount = () => {
  if (!visitorCount) return;
  visitorCount.textContent = visits.toLocaleString(currentLang === "bn" ? "bn-IN" : "en-IN");
};
updateVisitorCount();

const requestedLang = new URLSearchParams(window.location.search).get("lang");
setLanguage(requestedLang === "bn" || requestedLang === "en" ? requestedLang : localStorage.getItem("ichapurLang") || "en");
renderNotices();

if (window.lucide) {
  window.lucide.createIcons();
}
