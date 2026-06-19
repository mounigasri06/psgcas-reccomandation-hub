// ====================================================
// PSGCAS Recommendation Dashboard Core Logic (app.js)
// ====================================================

// ----------------------------------------------------
// 1. DATASETS
// ----------------------------------------------------

const CLUBS_DATA = [
  {
    id: "gdsc",
    name: "Google Developer Student Clubs (GDSC)",
    category: "Technical",
    interests: ["Coding", "Cybersecurity"],
    description: "A developer community for students to learn modern technologies, build real-world software, and participate in global hackathons.",
    activities: "Weekly coding labs, Android development workshops, Cloud study jams, and annual hackathons.",
    lead: "Sanjay Kumar (III MCA)",
    contact: "gdsc.psgcas@gmail.com"
  },
  {
    id: "innopreneurs",
    name: "Innopreneurs Club",
    category: "Special",
    interests: ["Entrepreneurship", "Coding"],
    description: "The official startup and incubation hub of PSGCAS. We help students turn innovative projects into commercial business plans.",
    activities: "Pitch fests, guest lectures from local startup founders, funding guides, and incubation mentorship.",
    lead: "Rishi V. (III BBA)",
    contact: "innopreneurs@psgcas.ac.in"
  },
  {
    id: "dramatix",
    name: "Dramatix Club",
    category: "Cultural",
    interests: ["Acting & Drama", "Music & Dance"],
    description: "The dramatic, street play, and theatrical production society of the college. Express yourself on stage!",
    activities: "Inter-college cultural plays, street theatre on social issues, scriptwriting workshops, and stage design.",
    lead: "Harish R. (III BSC Psychology)",
    contact: "dramatix@psgcas.ac.in"
  },
  {
    id: "finearts",
    name: "Fine Arts Club",
    category: "Cultural",
    interests: ["Creative Arts", "Music & Dance"],
    description: "The home of painters, sculptors, designers, and decorators. We handle all visual branding for college fests.",
    activities: "Rangoli competitions, canvas painting, face art, clay modeling, and event decor design.",
    lead: "Anjali Menon (III B.Des)",
    contact: "finearts@psgcas.ac.in"
  },
  {
    id: "rotaract",
    name: "Rotaract Club of PSGCAS",
    category: "Service",
    interests: ["Social Work", "Books & Reading"],
    description: "A massive youth service forum affiliated with Rotary International, focusing on community development and youth leadership.",
    activities: "Blood donation camps, literacy campaigns in rural Coimbatore, environment cleaning drives, and youth exchange programs.",
    lead: "Karthik Raja (III B.Com CA)",
    contact: "rotaract@psgcas.ac.in"
  },
  {
    id: "aeromodelling",
    name: "AeroModeling Club",
    category: "Special",
    interests: ["Astronomy & Science", "Coding"],
    description: "Design, build, and pilot remote-controlled fixed-wing aircraft and drones. Perfect for electronics and mechanics enthusiasts.",
    activities: "Drone flight simulations, RC plane design contests, flight physics seminars, and drone racing.",
    lead: "Nithin Prasad (III BSC Physics)",
    contact: "aeromodelling@psgcas.ac.in"
  },
  {
    id: "astronomy",
    name: "Astronomy Club",
    category: "Special",
    interests: ["Astronomy & Science", "Books & Reading"],
    description: "A community for space enthusiasts, stargazers, and cosmology geeks. Explore the universe from our campus roof.",
    activities: "Night sky observation camps, telescope handling workshops, astrophotography seminars, and space news discussions.",
    lead: "Shruthi Nair (III BSC Maths)",
    contact: "astronomy@psgcas.ac.in"
  },
  {
    id: "bookreaders",
    name: "Book Readers Club",
    category: "Special",
    interests: ["Books & Reading"],
    description: "A warm community for bibliophiles. Share reviews, critique literature, and debate on your favorite authors.",
    activities: "Monthly book reviews, writing workshops, poetry reading circles, and literature debate panels.",
    lead: "Pavithra S. (III BA English)",
    contact: "bookreaders@psgcas.ac.in"
  },
  {
    id: "cybersec",
    name: "Cyber Security Club",
    category: "Technical",
    interests: ["Cybersecurity", "Coding"],
    description: "Learn white-hat hacking, secure programming, network security protocols, and participate in ethical CTF hackfests.",
    activities: "Ethical hacking bootcamps, CTF practice runs, server defence drills, and online security safety campaigns.",
    lead: "Abhishek S. (III BSC Computer Science)",
    contact: "cybersec.psgcas@gmail.com"
  },
  {
    id: "yrc",
    name: "Youth Red Cross (YRC)",
    category: "Service",
    interests: ["Social Work"],
    description: "A health and humanitarian services society emphasizing volunteer safety, disaster drills, and public health awareness.",
    activities: "First-aid response training, health check-up booths, disaster management workshops, and public road safety campaigns.",
    lead: "Pooja Hegde (III B.Com)",
    contact: "yrc@psgcas.ac.in"
  },
  {
    id: "codingclub",
    name: "PSGCAS Coding Club",
    category: "Technical",
    interests: ["Coding"],
    description: "Develop high-speed algorithmic thinking. Our focus is helping students crack product-based tech placement interviews.",
    activities: "Daily coding challenges on LeetCode/HackerRank, mock placement technical interviews, and DSA logic lectures.",
    lead: "Naveen Raj (III BSC IT)",
    contact: "codingclub.psgcas@gmail.com"
  },
  {
    id: "econature",
    name: "Eco & Nature Club",
    category: "Special",
    interests: ["Social Work", "Astronomy & Science"],
    description: "Dedicated to local conservation, tree plantation, recycling, and raising environmental consciousness around Coimbatore.",
    activities: "Tree planting inside campus, botanical trekking tours, trash cleaning drives, and waste-recycling seminars.",
    lead: "Vidyut G. (III BSC Biotech)",
    contact: "natureclub@psgcas.ac.in"
  }
];

const CAMPUS_SPOTS = {
  "grd-block": {
    title: "GRD Administrative Block",
    location: "Main Entrance Central Drive",
    timings: "8:30 AM - 5:30 PM (Mon - Sat)",
    utility: "Principal's Office, Admissions, Accounts Office, Administrative Helpdesk",
    tip: "Go here to get official student certificates, pay your term fees, or apply for hostel admissions. The administrative staff are located in the main ground floor wing.",
    image: "ADMIN BLOCK"
  },
  "library": {
    title: "GRD Central Library",
    location: "East Wing, opposite Main Canteen",
    timings: "8:00 AM - 8:00 PM (Monday - Friday)",
    utility: "Books collection, research journals, digital library, silent study zones",
    tip: "The ground floor contains a digital library zone with PCs for research. The second and third floors contain extensive text collections and feature strict silent study rooms.",
    image: "CENTRAL LIBRARY"
  },
  "commerce-block": {
    title: "Commerce & Management Block",
    location: "West wing, close to Hostel Entrance",
    timings: "8:30 AM - 5:00 PM",
    utility: "B.Com, BBA, and management classrooms, department labs, mini seminar hall",
    tip: "Commerce students will have most lectures here. The building features an excellent computer lab with Bloomberg finance data systems on the second floor.",
    image: "COMMERCE BLOCK"
  },
  "science-block": {
    title: "Science & Biotechnology Block",
    location: "North wing, next to Central Plaza",
    timings: "8:30 AM - 5:00 PM",
    utility: "Computer labs, Physics & Chemistry labs, BCA & BSC department offices",
    tip: "Known for the biotech courtyard garden. If you are in BCA/BSc Computer Science, your programming lab sessions are held on the third-floor lab halls.",
    image: "SCIENCE BLOCK"
  },
  "auditorium": {
    title: "GRD Memorial Auditorium",
    location: "Center Campus, next to Science Block",
    timings: "Based on Scheduled Events",
    utility: "College welcome ceremonies, cultural fests, national guest lectures",
    tip: "With a seating capacity of 1,200+, this is where your first-day college induction occurs. Annual inter-collegiate culturals are hosted on this stage.",
    image: "GRD AUDITORIUM"
  },
  "stadium": {
    title: "Indoor Stadium & Gymnasiums",
    location: "Northeast Corner of the Campus",
    timings: "6:00 AM - 9:00 AM, 4:00 PM - 7:30 PM",
    utility: "Badminton, basketball, table tennis, modern fitness gym nasiums",
    tip: "New students can sign up for sports trials (basketball, cricket, track) at the Physical Director's office located at the stadium entrance.",
    image: "INDOOR STADIUM"
  },
  "food-court": {
    title: "Central Food Court & Canteen",
    location: "East side, adjacent to Library Block",
    timings: "7:30 AM - 6:30 PM",
    utility: "Main meals canteen, coffee counters, juices, bakery snack bar",
    tip: "Try the fresh samosas and filter coffee! Avoid visiting exactly at 12:30 PM as all departments let out for lunch, creating huge queues.",
    image: "CENTRAL FOOD COURT"
  },
  "hostels": {
    title: "Residential Hostels (Boys & Girls)",
    location: "Southwest Campus Boundary",
    timings: "Curfew: 7:00 PM (Girls), 8:00 PM (Boys)",
    utility: "Student living quarters, hostel mess kitchen, common laundry, recreation room",
    tip: "Hostellers have access to the inner sports fields after general college hours. The central mess features a specialized menu on Wednesday dinners and Sundays.",
    image: "CAMPUS HOSTELS"
  }
};

const INDUCTION_EVENTS = [
  {
    id: 1,
    title: "Grand Freshers' Induction Ceremony",
    date: "22",
    month: "Jun",
    time: "09:30 AM",
    venue: "GRD Memorial Auditorium",
    category: "Academic",
    desc: "The official opening ceremony for all newly joined 1st-year undergraduate students and their parents, featuring the Principal's Address.",
    tags: ["Mandatory", "Formal Dress"]
  },
  {
    id: 2,
    title: "Tutor Interaction & Welcome Kit Collection",
    date: "23",
    month: "Jun",
    time: "10:00 AM",
    venue: "Respective Classrooms",
    category: "Academic",
    desc: "Meet your class advisors, collect syllabus books, ID cards, and get instructions on internal assessment policies.",
    tags: ["Mandatory", "Department"]
  },
  {
    id: 3,
    title: "Google DSC Core Selection Presentation",
    date: "26",
    month: "Jun",
    time: "03:30 PM",
    venue: "Science Block Seminar Hall",
    category: "Clubs",
    desc: "A brief session outlining recruitment for the Google Developer Student Clubs. Apply for tech leads, creators, or volunteer positions.",
    tags: ["Coding", "Workshop"]
  },
  {
    id: 4,
    title: "Freshers Sports Team Trials",
    date: "28",
    month: "Jun",
    time: "07:00 AM",
    venue: "Indoor Stadium & Main Ground",
    category: "Sports",
    desc: "Selection trials for basketball, volleyball, cricket, and athletic teams representing PSGCAS in inter-university matches.",
    tags: ["Athletic Gear", "Sports"]
  },
  {
    id: 5,
    title: "Innopreneurs Club Business Pitch Challenge",
    date: "01",
    month: "Jul",
    time: "02:00 PM",
    venue: "Commerce Block Lab 3",
    category: "Clubs",
    desc: "A mini-pitch hackathon. Present a 2-minute business solution for a common campus problem. Winners get incubation guides and rewards.",
    tags: ["Business", "Startups"]
  },
  {
    id: 6,
    title: "Rotaract Annual Blood Donation Camp",
    date: "03",
    month: "Jul",
    time: "09:00 AM",
    venue: "Health Centre Block",
    category: "Service",
    desc: "Organized by the Rotaract Club in coordination with Coimbatore Government Hospital. Volunteer or donate to receive certificates.",
    tags: ["Social Service", "Volunteer"]
  },
  {
    id: 7,
    title: "Dramatix Club Talent Hunt & Auditions",
    date: "05",
    month: "Jul",
    time: "04:00 PM",
    venue: "Auditorium Stage Wing",
    category: "Clubs",
    desc: "Auditions for acting, scripting, miming, or event management roles in the college's drama theatre troupe.",
    tags: ["Theatre", "Culturals"]
  }
];

const PEER_PROFILES = [
  {
    id: "arun",
    name: "Arun Kumar K.",
    avatar: "AK",
    dept: "Computer Applications (BCA)",
    residency: "Day Scholar",
    goal: "Placements",
    interests: ["Coding", "Cybersecurity"],
    bio: "Tech enthusiast, likes solving coding problems on Leetcode, planning to apply for GDSC."
  },
  {
    id: "divya",
    name: "Divya Swaminathan",
    avatar: "DS",
    dept: "Commerce & Accounting",
    residency: "Hosteller",
    goal: "Entrepreneurship",
    interests: ["Entrepreneurship", "Books & Reading"],
    bio: "Enjoys reading financial journals and working on mock business plans, wants to join Innopreneurs."
  },
  {
    id: "sanjay",
    name: "Sanjay Rajan",
    avatar: "SR",
    dept: "Management Studies (BBA)",
    residency: "Day Scholar",
    goal: "Placements",
    interests: ["Sports", "Entrepreneurship"],
    bio: "Basketball player, interested in corporate marketing and pitching ideas at college fests."
  },
  {
    id: "meera",
    name: "Meera Rangan",
    avatar: "MR",
    dept: "Life Sciences (Micro/Biotech)",
    residency: "Hosteller",
    goal: "Research",
    interests: ["Social Work", "Astronomy & Science"],
    bio: "Passionate about microbiology research, stargazing, and volunteering for environment camps."
  },
  {
    id: "praveen",
    name: "Praveen Sundar",
    avatar: "PS",
    dept: "Computer Applications (BCA)",
    residency: "Hosteller",
    goal: "Higher Studies",
    interests: ["Coding", "Music & Dance"],
    bio: "Enjoys web development and playing keyboard. Looking forward to coding and cultural events."
  },
  {
    id: "sneha",
    name: "Sneha Nair",
    avatar: "SN",
    dept: "Arts, Humanities",
    residency: "Day Scholar",
    goal: "Higher Studies",
    interests: ["Music & Dance", "Creative Arts"],
    bio: "Classical dancer, painter, loves designing campus backgrounds and listening to music."
  }
];

const PEER_MOCK_CHATS = {
  "arun": {
    prompts: [
      { text: "Hey! What interests you about BCA?", id: "q1" },
      { text: "Do you want to form a study group?", id: "q2" },
      { text: "Are you planning to join any tech clubs?", id: "q3" },
      { text: "Are you staying in the hostel?", id: "q4" }
    ],
    responses: {
      "q1": "Hey! I've always loved computers and building websites. Programming feels like a puzzle to solve. I want to build a career in software development.",
      "q2": "Yes, absolutely! We should coordinate and share notes before the internal exams. BCA labs have some tough assignments, so studying together helps.",
      "q3": "Definitely! I'm applying for GDSC and the Cyber Security Club. The coding selections are happening on June 26. You should apply too!",
      "q4": "No, I'm a Day Scholar. I commute by college bus (Route 12) from Gandhipuram. What about you?"
    }
  },
  "divya": {
    prompts: [
      { text: "Hi! Why did you choose Commerce?", id: "q1" },
      { text: "Are you interested in pitching a startup?", id: "q2" },
      { text: "Are you planning to join the Rotaract Club?", id: "q3" },
      { text: "How is hostel life so far?", id: "q4" }
    ],
    responses: {
      "q1": "Hi! Accounting and finance always made sense to me. I want to learn corporate finance and hopefully manage a business portfolio someday.",
      "q2": "Yes! I'm planning to pitch a basic fintech idea at the Innopreneurs Idea Hack on July 1. We could team up if you are interested!",
      "q3": "Yes, Rotaract is very active here! I want to join for social service and to build leadership skills. Their blood donation camp is on July 3.",
      "q4": "It's decent! The girls' hostel compound is nice, and we play basketball in the evenings. The food mess is okay, Wednesday dinner is the best."
    }
  },
  "sanjay": {
    prompts: [
      { text: "Hey! What's BBA like at PSGCAS?", id: "q1" },
      { text: "Are you trying out for college sports?", id: "q2" },
      { text: "Want to team up for business fests?", id: "q3" },
      { text: "Do you take the public town buses?", id: "q4" }
    ],
    responses: {
      "q1": "Hey! It's very interactive. We do presentations almost weekly and discuss case studies. Lots of management fests to coordinate!",
      "q2": "Yes! I'm attending the basketball selection trials on June 28. The indoor stadium here has fantastic wooden courts.",
      "q3": "Oh definitely! BBA holds symposiums and marketing fests. Let's form a team for 'Best Manager' or business quiz events.",
      "q4": "Yes, I take the town bus (533 or 20A) from Avinashi Road to college. The college gate has a direct bus stop, very convenient."
    }
  },
  "meera": {
    prompts: [
      { text: "Hey! What research goals do you have?", id: "q1" },
      { text: "Are you visiting the science block labs?", id: "q2" },
      { text: "Are you joining the Eco Club?", id: "q3" },
      { text: "Do you go to the Central Library often?", id: "q4" }
    ],
    responses: {
      "q1": "Hey! I'm interested in environmental biotech and renewable energy. I want to work in labs and eventually apply for a PhD.",
      "q2": "Yes, our labs are on the second floor of the Science Block. The facilities are advanced, and the courtyard has a peaceful biotech garden.",
      "q3": "Yes! I love nature. I'm registering for the Eco & Nature Club. They organize trekking and planting drives, which sounds super fun.",
      "q4": "Yes, almost daily! The digital library section on the ground floor has free access to scientific research journals. It is perfect for project references."
    }
  },
  "praveen": {
    prompts: [
      { text: "Hi! Do you write code or code software?", id: "q1" },
      { text: "Are you interested in playing music?", id: "q2" },
      { text: "Are you joining the Dramatix Club?", id: "q3" },
      { text: "Are you staying in Hostel Block 3?", id: "q4" }
    ],
    responses: {
      "q1": "Hi! I build full-stack websites using Javascript. I love coding UI, and I'm learning Node.js now.",
      "q2": "Yes, I play keyboard! I'm auditioning for the Fine Arts / Cultural bands. Let's jam sometime in the campus music room!",
      "q3": "I might! I heard they have auditions on July 5 at the auditorium. I might apply for background music scoring.",
      "q4": "Yes, I am in Block 3. The rooms are spacious, and we have high-speed Wi-Fi in the common rooms. Let's catch up sometime!"
    }
  },
  "sneha": {
    prompts: [
      { text: "Hello! What fine arts do you do?", id: "q1" },
      { text: "Are you auditioning for cultural events?", id: "q2" },
      { text: "Are you planning to check out the Book Club?", id: "q3" },
      { text: "Where do you hang out in free hours?", id: "q4" }
    ],
    responses: {
      "q1": "Hello! I do canvas acrylic painting and classical Bharatanatyam dance. I love sketching abstract concepts.",
      "q2": "Yes! I'm registering for the Fine Arts Club. They handle all the backdrops, rangoli, and stage decors for our college cultural fests.",
      "q3": "Yes! I love fiction and novels. The Book Readers Club holds reading circles and debates which seem perfect to join.",
      "q4": "Mainly at the Central Food Court or under the shaded trees near the Library. It's a nice, lively place to relax between lectures."
    }
  }
};

const FAQS_DATA = {
  academics: [
    {
      q: "What is the passing criteria for exams at PSGCAS?",
      a: "For all UG programs, the passing minimum is 40% in internal assessments (CA) and 40% in the end-semester examinations separately, with an aggregate passing mark of 40%. For PG courses, the aggregate minimum is 50%."
    },
    {
      q: "Where do I check my semester grades and attendance status?",
      a: "You can check your attendance and grades via the official PSGCAS Student Portal using your roll number. Attendance is updated weekly by your class tutor."
    },
    {
      q: "How many internal assessment tests are conducted per semester?",
      a: "Two internal assessment exams are conducted per semester, followed by model exams before the final end-semester examinations."
    }
  ],
  facilities: [
    {
      q: "How can I obtain a library card/access code?",
      a: "Library card application forms are distributed during your initial department tutor meeting. You submit the form along with a passport photo. Once issued, your ID barcode grants entry and book lending privileges."
    },
    {
      q: "Where can I buy record notebooks and stationery?",
      a: "The college Book Depot, located near the main hostels gate, supplies standard record notebooks, stationery, writing sheets, and all prescribed textbooks at subsidized prices."
    },
    {
      q: "Is there a student health centre on campus?",
      a: "Yes, the campus Health Centre has a resident doctor and medical staff located near the admin gate, providing free emergency medical check-ups and first-aid services to students."
    }
  ],
  regulations: [
    {
      q: "What is the dress code policy for students?",
      a: "Students should wear neat, casual formals. For boys, shirts (formal or polo-collar) and trousers/jeans are permitted. For girls, salwar kameez, kurti, or formal trousers with tops are allowed. Round-neck t-shirts, sleeveless tops, and ripped jeans are strictly prohibited."
    },
    {
      q: "What are the rules regarding campus attendance?",
      a: "You must maintain a minimum of 75% attendance in each subject to be eligible to write end-semester exams. Attendance between 65-75% requires a medical condonation fee, while below 65% will result in repeating the semester courses."
    },
    {
      q: "Are mobile phones allowed in the classroom?",
      a: "Yes, phones are allowed on campus, but must be switched off or placed on silent mode inside classrooms, labs, and the library. Unauthorized use during lectures can lead to confiscation."
    }
  ],
  lifestyle: [
    {
      q: "What food options are available in the canteens?",
      a: "The Central Food Court offers diverse South Indian and North Indian food options, including full meals, fried rice, chat items, juice counters, and coffee shops. There are also smaller snack shops near individual blocks."
    },
    {
      q: "How can I apply for public bus/train pass concession?",
      a: "Collect the transport concession forms from the Administrative Office. Get it signed by your HOD and submit it back to the admin desk with copies of your ID card and residence proof."
    },
    {
      q: "How can I join the college sports teams?",
      a: "Selections occur at the Indoor Stadium at the start of each semester. Monitor class bulletin boards or visit the Physical Education department office directly to sign up for trials."
    }
  ]
};

// ----------------------------------------------------
// 2. APP STATE MANAGEMENT
// ----------------------------------------------------

let studentProfile = {
  name: "",
  department: "",
  residency: "",
  goals: "",
  interests: [],
  vibe: "",
  leadership: ""
};

let savedEvents = [];
let activeChatPeer = null;

// ----------------------------------------------------
// 3. ONBOARDING STATE & TRANSITIONS
// ----------------------------------------------------

const onboardingContainer = document.getElementById("onboarding-container");
const dashboardContainer = document.getElementById("dashboard-container");
const onboardingForm = document.getElementById("onboarding-form");
const quizSteps = document.querySelectorAll(".quiz-step");
const progressFill = document.getElementById("quiz-progress-fill");
const btnNext = document.getElementById("quiz-next-btn");
const btnBack = document.getElementById("quiz-back-btn");

let currentStep = 1;
const totalSteps = quizSteps.length;

function updateProgress() {
  const percentage = (currentStep / totalSteps) * 100;
  progressFill.style.width = percentage + "%";
}

function showStep(stepNum) {
  quizSteps.forEach(step => {
    step.classList.remove("active");
    if (parseInt(step.dataset.step) === stepNum) {
      step.classList.add("active");
    }
  });

  // Back button control
  if (stepNum === 1) {
    btnBack.setAttribute("disabled", "true");
  } else {
    btnBack.removeAttribute("disabled");
  }

  // Next / Submit button text control
  if (stepNum === totalSteps) {
    btnNext.innerText = "Finish & Explore";
  } else {
    btnNext.innerText = "Next";
  }

  currentStep = stepNum;
  updateProgress();
}

// Navigation event listeners
btnNext.addEventListener("click", () => {
  if (validateStep(currentStep)) {
    if (currentStep < totalSteps) {
      saveStepData(currentStep);
      showStep(currentStep + 1);
    } else {
      saveStepData(currentStep);
      completeOnboarding();
    }
  }
});

btnBack.addEventListener("click", () => {
  if (currentStep > 1) {
    showStep(currentStep - 1);
  }
});

// Step validation helper
function validateStep(stepNum) {
  if (stepNum === 1) {
    const nameVal = document.getElementById("student-name").value.trim();
    const deptSelected = document.querySelector('input[name="department"]:checked');
    if (!nameVal) {
      alert("Please enter your name.");
      return false;
    }
    if (!deptSelected) {
      alert("Please select your department / stream.");
      return false;
    }
  } else if (stepNum === 2) {
    const resSelected = document.querySelector('input[name="residency"]:checked');
    const goalsSelected = document.querySelector('input[name="goals"]:checked');
    if (!resSelected || !goalsSelected) {
      alert("Please make a selection for both residency and post-graduation goals.");
      return false;
    }
  } else if (stepNum === 3) {
    const interestsChecked = document.querySelectorAll('input[name="interests"]:checked');
    if (interestsChecked.length === 0) {
      alert("Please select at least one interest to customize your recommendations.");
      return false;
    }
  } else if (stepNum === 4) {
    const vibeSelected = document.querySelector('input[name="vibe"]:checked');
    const leadSelected = document.querySelector('input[name="leadership"]:checked');
    if (!vibeSelected || !leadSelected) {
      alert("Please answer all questions before proceeding.");
      return false;
    }
  }
  return true;
}

// Save data from current step state
function saveStepData(stepNum) {
  if (stepNum === 1) {
    studentProfile.name = document.getElementById("student-name").value.trim();
    studentProfile.department = document.querySelector('input[name="department"]:checked').value;
  } else if (stepNum === 2) {
    studentProfile.residency = document.querySelector('input[name="residency"]:checked').value;
    studentProfile.goals = document.querySelector('input[name="goals"]:checked').value;
  } else if (stepNum === 3) {
    const checkboxes = document.querySelectorAll('input[name="interests"]:checked');
    studentProfile.interests = [];
    checkboxes.forEach(cb => {
      studentProfile.interests.push(cb.value);
    });
  } else if (stepNum === 4) {
    studentProfile.vibe = document.querySelector('input[name="vibe"]:checked').value;
    studentProfile.leadership = document.querySelector('input[name="leadership"]:checked').value;
  }
}

// Handle checkbox/radio visually selecting cards
document.querySelectorAll(".option-card").forEach(card => {
  const input = card.querySelector('input');

  input.addEventListener("change", () => {
    if (input.type === 'radio') {
      // Unselect other radios with same name
      const name = input.name;
      document.querySelectorAll(`input[name="${name}"]`).forEach(otherInput => {
        otherInput.closest(".option-card").classList.remove("selected");
      });
      if (input.checked) {
        card.classList.add("selected");
      }
    } else if (input.type === 'checkbox') {
      if (input.checked) {
        card.classList.add("selected");
      } else {
        card.classList.remove("selected");
      }
    }
  });
});

// Finalize onboarding quiz
function completeOnboarding() {
  localStorage.setItem("psgcas_profile", JSON.stringify(studentProfile));
  
  onboardingContainer.style.display = "none";
  dashboardContainer.classList.add("active");
  
  // Initialize Dashboard
  initDashboard();
}

// Check local storage for existing session
window.addEventListener("DOMContentLoaded", () => {
  const stored = localStorage.getItem("psgcas_profile");
  const storedEvents = localStorage.getItem("psgcas_events");
  
  if (storedEvents) {
    savedEvents = JSON.parse(storedEvents);
  }

  if (stored) {
    studentProfile = JSON.parse(stored);
    onboardingContainer.style.display = "none";
    dashboardContainer.classList.add("active");
    initDashboard();
  } else {
    // Start Onboarding quiz
    showStep(1);
  }
});

// Reset application preferences
document.getElementById("reset-preference-btn").addEventListener("click", () => {
  if (confirm("Are you sure you want to reset your preferences and retake the quiz?")) {
    localStorage.removeItem("psgcas_profile");
    localStorage.removeItem("psgcas_events");
    savedEvents = [];
    window.location.reload();
  }
});


// ----------------------------------------------------
// 4. MAIN NAVIGATION & TABS
// ----------------------------------------------------

const sidebarItems = document.querySelectorAll(".sidebar-item");
const tabPanels = document.querySelectorAll(".tab-panel");

sidebarItems.forEach(item => {
  item.addEventListener("click", (e) => {
    e.preventDefault();
    
    // Toggle active sidebar item
    sidebarItems.forEach(si => si.classList.remove("active"));
    item.classList.add("active");
    
    // Toggle active panel
    const tabName = item.dataset.tab;
    tabPanels.forEach(panel => {
      panel.classList.remove("active");
      if (panel.id === `tab-${tabName}`) {
        panel.classList.add("active");
      }
    });

    // Sub-tab initializations
    if (tabName === "map") {
      // Auto-select GRD block on load
      selectMapSpot("grd-block");
    } else if (tabName === "clubs") {
      renderClubs("all");
    } else if (tabName === "calendar") {
      renderEvents();
      renderSavedSchedule();
    } else if (tabName === "peers") {
      renderPeers(false);
    } else if (tabName === "guide") {
      renderFAQs("academics");
    }
  });
});


// ----------------------------------------------------
// 5. RECOMMENDATION ALGORITHM ENGINE
// ----------------------------------------------------

function calculateClubScores() {
  return CLUBS_DATA.map(club => {
    let score = 50; // Base score
    
    // Interest matches (Heavy weight)
    let interestMatches = 0;
    club.interests.forEach(interest => {
      // Map simplified interests to onboarding interest check-boxes
      // Onboarding interests: Coding, Entrepreneurship, Music & Dance, Acting & Drama, Sports, Social Work, Astronomy & Science, Books & Reading, Cybersecurity, Creative Arts
      
      let mappedCheck = interest;
      if (interest === "Coding") mappedCheck = "Coding";
      if (interest === "Cybersecurity") mappedCheck = "Cybersecurity";
      if (interest === "Entrepreneurship") mappedCheck = "Entrepreneurship";
      
      if (studentProfile.interests.includes(mappedCheck)) {
        interestMatches++;
      }
    });
    score += (interestMatches * 20);

    // Goal alignment (medium weight)
    if (studentProfile.goals === "Placements" && club.category === "Technical") score += 15;
    if (studentProfile.goals === "Research" && club.interests.includes("Astronomy & Science")) score += 15;
    if (studentProfile.goals === "Entrepreneurship" && club.id === "innopreneurs") score += 30;

    // Leadership adjustments
    if (studentProfile.leadership === "Yes" && club.category === "Service") score += 10;

    // Cap at 99%
    const finalPercent = Math.min(Math.round(score), 98);
    return { ...club, matchPercent: finalPercent };
  }).sort((a, b) => b.matchPercent - a.matchPercent);
}

function getRecommendedSpots() {
  const spots = [];
  
  // Hostellers get hostel recommendation immediately
  if (studentProfile.residency === "Hosteller") {
    spots.push({
      id: "hostels",
      badge: "Living Space",
      matchText: "Your Campus Home",
      ...CAMPUS_SPOTS["hostels"]
    });
  }

  // Academic matching
  if (studentProfile.department.includes("Commerce") || studentProfile.department.includes("Management")) {
    spots.push({
      id: "commerce-block",
      badge: "Academic Wing",
      matchText: "Primary Lecture Block",
      ...CAMPUS_SPOTS["commerce-block"]
    });
  } else if (studentProfile.department.includes("Computer") || studentProfile.department.includes("Sciences")) {
    spots.push({
      id: "science-block",
      badge: "Academic Wing",
      matchText: "Primary Lab Block",
      ...CAMPUS_SPOTS["science-block"]
    });
  }

  // Vibe / Lifestyle spots
  if (studentProfile.vibe === "Read") {
    spots.push({
      id: "library",
      badge: "Quiet Space",
      matchText: "Best for Studying",
      ...CAMPUS_SPOTS["library"]
    });
  } else if (studentProfile.vibe === "Active") {
    spots.push({
      id: "stadium",
      badge: "Recreation Hub",
      matchText: "Sports & Gyms",
      ...CAMPUS_SPOTS["stadium"]
    });
  } else {
    spots.push({
      id: "food-court",
      badge: "Social Hub",
      matchText: "Top Snacks & Coffee",
      ...CAMPUS_SPOTS["food-court"]
    });
  }

  // Always suggest Admin block for freshers survival
  spots.push({
    id: "grd-block",
    badge: "Key Utility",
    matchText: "Admin & Helpdesk Office",
    ...CAMPUS_SPOTS["grd-block"]
  });

  return spots.slice(0, 3);
}

// ----------------------------------------------------
// 6. DASHBOARD TAB RENDERING
// ----------------------------------------------------

function initDashboard() {
  // Update Profile Panel
  document.getElementById("hello-name").innerText = studentProfile.name;
  document.getElementById("display-name").innerText = studentProfile.name;
  document.getElementById("display-dept").innerText = studentProfile.department;
  document.getElementById("avatar-circle").innerText = studentProfile.name.charAt(0).toUpperCase();

  document.getElementById("stat-residency").innerHTML = `Status: <strong>${studentProfile.residency}</strong>`;
  document.getElementById("stat-goal").innerHTML = `Goal: <strong>${studentProfile.goals}</strong>`;

  // Render top club recommendations
  const topClubs = calculateClubScores().slice(0, 2);
  const clubRecContainer = document.getElementById("dashboard-club-recs");
  clubRecContainer.innerHTML = "";

  topClubs.forEach(club => {
    const card = document.createElement("div");
    card.className = "premium-card glow";
    card.innerHTML = `
      <div class="rec-card-header">
        <span class="rec-card-badge">${club.category} Forum</span>
        <span class="match-percentage">${club.matchPercent}% Match</span>
      </div>
      <h3 class="rec-card-title">${club.name}</h3>
      <p class="rec-card-desc">${club.description}</p>
      <div class="rec-card-footer">
        <div class="tag-list">
          ${club.interests.map(i => `<span class="tag-pill">${i}</span>`).join("")}
        </div>
        <button class="link-btn" onclick="openClubModal('${club.id}')">
          View Profile 
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </button>
      </div>
    `;
    clubRecContainer.appendChild(card);
  });

  // Render top spot recommendations
  const topSpots = getRecommendedSpots();
  const spotRecContainer = document.getElementById("dashboard-spot-recs");
  spotRecContainer.innerHTML = "";

  topSpots.forEach(spot => {
    const card = document.createElement("div");
    card.className = "premium-card";
    card.innerHTML = `
      <div class="rec-card-header">
        <span class="rec-card-badge" style="background: rgba(245, 183, 35, 0.1); color: var(--accent); border-color: rgba(245, 183, 35, 0.2);">${spot.badge}</span>
        <span style="font-size: 11px; color: var(--text-muted); font-weight: 500;">${spot.matchText}</span>
      </div>
      <h3 class="rec-card-title">${spot.title}</h3>
      <p class="rec-card-desc">${spot.tip.substring(0, 100)}...</p>
      <div class="rec-card-footer">
        <span style="font-size: 12px; color: var(--text-secondary); display: flex; align-items: center; gap: 4px;">
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          ${spot.timings.split("(")[0]}
        </span>
        <button class="link-btn" onclick="navigateToMap('${spot.id}')">
          Locate on Map 
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>
        </button>
      </div>
    `;
    spotRecContainer.appendChild(card);
  });
}

function navigateToMap(spotId) {
  // Simulate click on sidebar map tab
  document.querySelector('.sidebar-item[data-tab="map"]').click();
  // Select spot
  selectMapSpot(spotId);
}


// ----------------------------------------------------
// 7. INTERACTIVE MAP CONTROLLER
// ----------------------------------------------------

const mapBuildings = document.querySelectorAll(".map-building");
const mapLandmarks = document.querySelectorAll(".map-landmark");

mapBuildings.forEach(building => {
  building.addEventListener("click", () => {
    const spotId = building.dataset.spot;
    selectMapSpot(spotId);
  });
});

mapLandmarks.forEach(landmark => {
  landmark.addEventListener("click", () => {
    const spotId = landmark.dataset.spot;
    selectMapSpot(spotId);
  });
});

function selectMapSpot(spotId) {
  // Highlight building in SVG
  mapBuildings.forEach(b => b.classList.remove("selected"));
  const targetElement = document.getElementById(`map-${spotId}`);
  if (targetElement) {
    targetElement.classList.add("selected");
  }

  // Populate info card
  const spotInfo = CAMPUS_SPOTS[spotId];
  if (spotInfo) {
    document.getElementById("spot-image").innerText = spotInfo.image;
    document.getElementById("spot-title").innerText = spotInfo.title;
    document.getElementById("spot-location").innerText = spotInfo.location;
    document.getElementById("spot-timings").innerText = spotInfo.timings;
    document.getElementById("spot-utility").innerText = spotInfo.utility;
    document.getElementById("spot-tip").innerText = spotInfo.tip;
  }
}


// ----------------------------------------------------
// 8. CLUBS TAB SEARCH & FILTER CONTROLLER
// ----------------------------------------------------

const clubSearchInput = document.getElementById("club-search-input");
const clubFilters = document.getElementById("club-filters");
const clubsGridContainer = document.getElementById("clubs-grid-container");

clubFilters.addEventListener("click", (e) => {
  if (e.target.classList.contains("filter-tab")) {
    document.querySelectorAll("#club-filters .filter-tab").forEach(tab => tab.classList.remove("active"));
    e.target.classList.add("active");
    renderClubs(e.target.dataset.filter, clubSearchInput.value);
  }
});

clubSearchInput.addEventListener("input", () => {
  const activeFilter = document.querySelector("#club-filters .filter-tab.active").dataset.filter;
  renderClubs(activeFilter, clubSearchInput.value);
});

function renderClubs(categoryFilter = "all", searchText = "") {
  clubsGridContainer.innerHTML = "";
  
  const scores = calculateClubScores();
  const searchLower = searchText.toLowerCase();

  const filtered = scores.filter(club => {
    const matchesCategory = (categoryFilter === "all") || (club.category === categoryFilter);
    const matchesSearch = club.name.toLowerCase().includes(searchLower) || 
                          club.description.toLowerCase().includes(searchLower) ||
                          club.interests.some(i => i.toLowerCase().includes(searchLower));
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    clubsGridContainer.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; color: var(--text-secondary); padding: 40px;">
        No clubs match your query. Try searching for 'Coding', 'Music', or reset filters.
      </div>
    `;
    return;
  }

  filtered.forEach(club => {
    const card = document.createElement("div");
    card.className = "premium-card glow";
    card.innerHTML = `
      <div class="rec-card-header">
        <span class="rec-card-badge">${club.category} Forum</span>
        <span class="match-percentage">${club.matchPercent}% Match</span>
      </div>
      <h3 class="rec-card-title">${club.name}</h3>
      <p class="rec-card-desc">${club.description}</p>
      <div class="rec-card-footer">
        <div class="tag-list">
          ${club.interests.map(i => `<span class="tag-pill">${i}</span>`).join("")}
        </div>
        <button class="btn btn-secondary" style="padding: 8px 14px; font-size: 12px;" onclick="openClubModal('${club.id}')">
          Details
        </button>
      </div>
    `;
    clubsGridContainer.appendChild(card);
  });
}


// ----------------------------------------------------
// 9. DETAILS MODAL CONTROLLER
// ----------------------------------------------------

const detailModal = document.getElementById("detail-modal");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body-content");
const modalClose = document.getElementById("modal-close-btn");

modalClose.addEventListener("click", () => {
  detailModal.classList.remove("active");
});

detailModal.addEventListener("click", (e) => {
  if (e.target === detailModal) {
    detailModal.classList.remove("active");
  }
});

function openClubModal(clubId) {
  const club = CLUBS_DATA.find(c => c.id === clubId);
  if (!club) return;

  const scoreData = calculateClubScores().find(c => c.id === clubId);
  const matchPct = scoreData ? scoreData.matchPercent : 50;

  modalTitle.innerText = "Club Profile";
  modalBody.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px; border-bottom: 1px solid var(--border-light); padding-bottom: 15px;">
      <div>
        <h2 style="font-family: var(--font-heading); font-size: 22px; color: var(--accent);">${club.name}</h2>
        <span class="rec-card-badge" style="margin-top: 8px; display: inline-block;">${club.category} Group</span>
      </div>
      <div style="text-align: right;">
        <span class="match-percentage" style="font-size: 18px; display: block;">${matchPct}% Match</span>
        <span style="font-size: 11px; color: var(--text-muted);">Based on interests</span>
      </div>
    </div>
    
    <div style="margin-bottom: 20px;">
      <h4 style="font-family: var(--font-heading); font-size: 14px; color: var(--text-primary); margin-bottom: 6px;">Description</h4>
      <p style="font-size: 13.5px; color: var(--text-secondary); line-height: 1.6;">${club.description}</p>
    </div>

    <div style="margin-bottom: 20px;">
      <h4 style="font-family: var(--font-heading); font-size: 14px; color: var(--text-primary); margin-bottom: 6px;">Key Activities & Core Fests</h4>
      <p style="font-size: 13.5px; color: var(--text-secondary); line-height: 1.6;">${club.activities}</p>
    </div>

    <div style="background: var(--bg-surface-light); padding: 15px; border-radius: var(--radius-md); margin-bottom: 20px;">
      <div style="display: flex; justify-content: space-between; font-size: 13px; margin-bottom: 8px;">
        <span style="color: var(--text-muted);">Student Coordinator:</span>
        <span style="color: var(--text-primary); font-weight: 500;">${club.lead}</span>
      </div>
      <div style="display: flex; justify-content: space-between; font-size: 13px;">
        <span style="color: var(--text-muted);">Official Contact:</span>
        <span style="color: var(--accent); font-weight: 500;">${club.contact}</span>
      </div>
    </div>

    <div style="display: flex; gap: 10px;">
      <button class="btn btn-primary" onclick="alert('Join request sent! You will be notified via email when recruitment drives open.'); detailModal.classList.remove('active');">
        Register Interest to Join
      </button>
      <button class="btn btn-secondary" onclick="detailModal.classList.remove('active');">
        Close
      </button>
    </div>
  `;

  detailModal.classList.add("active");
}


// ----------------------------------------------------
// 10. EVENTS CALENDAR CONTROLLER
// ----------------------------------------------------

const timelineEventsContainer = document.getElementById("timeline-events-container");
const savedScheduleList = document.getElementById("saved-schedule-list");

function renderEvents() {
  timelineEventsContainer.innerHTML = "";
  
  // Sort events by date order
  const sorted = [...INDUCTION_EVENTS].sort((a, b) => parseInt(a.date) - parseInt(b.date));

  sorted.forEach(ev => {
    const isSaved = savedEvents.includes(ev.id);
    const rsvpText = isSaved ? "Cancel RSVP" : "RSVP / Save";
    const rsvpClass = isSaved ? "btn-secondary" : "btn-primary";
    
    const card = document.createElement("div");
    card.className = `timeline-item ${isSaved ? "active" : ""}`;
    card.innerHTML = `
      <div class="event-date">
        <div class="day">${ev.date}</div>
        <div class="month">${ev.month}</div>
      </div>
      
      <div class="event-details">
        <h3>${ev.title}</h3>
        <p>${ev.desc}</p>
        <div class="event-meta">
          <span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            ${ev.time}
          </span>
          <span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            ${ev.venue}
          </span>
        </div>
      </div>

      <div>
        <button class="btn ${rsvpClass}" style="padding: 8px 16px; font-size: 12px; font-family: var(--font-heading);" onclick="toggleRSVP(${ev.id})">
          ${rsvpText}
        </button>
      </div>
    `;
    timelineEventsContainer.appendChild(card);
  });
}

function toggleRSVP(eventId) {
  const index = savedEvents.indexOf(eventId);
  if (index === -1) {
    savedEvents.push(eventId);
  } else {
    savedEvents.splice(index, 1);
  }
  
  localStorage.setItem("psgcas_events", JSON.stringify(savedEvents));
  renderEvents();
  renderSavedSchedule();
}

function renderSavedSchedule() {
  savedScheduleList.innerHTML = "";
  
  const savedList = INDUCTION_EVENTS.filter(ev => savedEvents.includes(ev.id));

  if (savedList.length === 0) {
    savedScheduleList.innerHTML = `
      <div style="text-align: center; color: var(--text-muted); font-size: 13px; padding: 25px 0;">
        No events added to your schedule yet. Click 'RSVP' on events to save them here!
      </div>
    `;
    return;
  }

  savedList.forEach(ev => {
    const card = document.createElement("div");
    card.className = "schedule-card";
    card.innerHTML = `
      <div>
        <div class="schedule-title">${ev.title}</div>
        <div class="schedule-time">${ev.date} ${ev.month} | ${ev.time}</div>
      </div>
      <button style="background:none; border:none; color:var(--primary-light); cursor:pointer;" onclick="toggleRSVP(${ev.id})">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
      </button>
    `;
    savedScheduleList.appendChild(card);
  });
}


// ----------------------------------------------------
// 11. PEER CONNECT & CHAT SIMULATOR CONTROLLER
// ----------------------------------------------------

const peersListContainer = document.getElementById("peers-list-container");
const chatMessagesBox = document.getElementById("chat-messages-box");
const chatInputContainer = document.getElementById("chat-input-container");
const chatPromptsContainer = document.getElementById("chat-prompts-container");
const chatSendBtn = document.getElementById("chat-send-btn");
const chatTypedInput = document.getElementById("chat-typed-input");

document.getElementById("peer-filter-all").addEventListener("click", (e) => {
  document.getElementById("peer-filter-all").classList.add("active");
  document.getElementById("peer-filter-dept").classList.remove("active");
  renderPeers(false);
});

document.getElementById("peer-filter-dept").addEventListener("click", (e) => {
  document.getElementById("peer-filter-all").classList.remove("active");
  document.getElementById("peer-filter-dept").classList.add("active");
  renderPeers(true);
});

function calculatePeerScores() {
  return PEER_PROFILES.map(peer => {
    let score = 60; // Base score

    // Department match
    if (peer.dept === studentProfile.department) {
      score += 25;
    }

    // Shared interests match
    let sharedCount = 0;
    peer.interests.forEach(i => {
      // Map and match
      let simplified = i;
      if (i === "Books & Reading") simplified = "Books & Reading";
      if (i === "Music & Dance") simplified = "Music & Dance";
      
      if (studentProfile.interests.includes(simplified) || studentProfile.interests.some(item => simplified.includes(item))) {
        sharedCount++;
      }
    });
    score += (sharedCount * 12);

    // Goal matching
    if (peer.goal === studentProfile.goals) {
      score += 8;
    }

    // Residency status
    if (peer.residency === studentProfile.residency) {
      score += 5;
    }

    const finalScore = Math.min(score, 99);
    return { ...peer, matchPercent: finalScore, sharedCount };
  }).sort((a, b) => b.matchPercent - a.matchPercent);
}

function renderPeers(filterByDept = false) {
  peersListContainer.innerHTML = "";
  
  let list = calculatePeerScores();
  if (filterByDept) {
    list = list.filter(p => p.dept === studentProfile.department);
  }

  if (list.length === 0) {
    peersListContainer.innerHTML = `
      <div style="text-align: center; color: var(--text-secondary); font-size: 13px; padding: 40px 10px;">
        No peers found from your specific department. Swap to 'All Matches' to connect with other freshers!
      </div>
    `;
    return;
  }

  list.forEach(peer => {
    const isSelected = activeChatPeer && activeChatPeer.id === peer.id;
    const card = document.createElement("div");
    card.className = `peer-list-item ${isSelected ? "active" : ""}`;
    card.innerHTML = `
      <div class="peer-avatar">
        ${peer.avatar}
        <span class="peer-online-indicator"></span>
      </div>
      <div class="peer-meta">
        <div class="peer-name">${peer.name}</div>
        <span class="peer-subtext">${peer.dept.split(" / ")[0]}</span>
      </div>
      <span class="peer-match-score">${peer.matchPercent}% Match</span>
    `;
    
    card.addEventListener("click", () => {
      // Set active peer
      activeChatPeer = peer;
      // Re-render peer list items to show selected background
      document.querySelectorAll(".peer-list-item").forEach(item => item.classList.remove("active"));
      card.classList.add("active");
      // Load chat room
      loadPeerChat(peer);
    });

    peersListContainer.appendChild(card);
  });
}

function loadPeerChat(peer) {
  // Update header
  document.getElementById("chat-peer-avatar").innerText = peer.avatar;
  document.getElementById("chat-peer-name").innerText = peer.name;
  document.getElementById("chat-peer-dept").innerText = peer.dept;
  document.getElementById("chat-peer-match-badge").innerText = `${peer.matchPercent}% Match`;

  // Clear messages area and display intro greeting
  chatMessagesBox.innerHTML = `
    <div style="text-align: center; font-size: 11px; color: var(--text-muted); margin-bottom: 20px;">
      Encryption enabled. Starting chat simulator with ${peer.name}.
    </div>
    <div class="chat-bubble received">
      Hi! I'm ${peer.name.split(" ")[0]}. I'm also joining PSGCAS this year in the ${peer.dept.split(" / ")[0]} department. Let's get to know each other!
    </div>
  `;

  // Render suggestion query prompts
  chatInputContainer.style.display = "flex";
  chatPromptsContainer.innerHTML = "";
  chatTypedInput.value = "";

  const chatConfig = PEER_MOCK_CHATS[peer.id];
  if (chatConfig) {
    chatConfig.prompts.forEach(prompt => {
      const pill = document.createElement("div");
      pill.className = "suggestion-prompt";
      pill.innerText = prompt.text;
      
      pill.addEventListener("click", () => {
        // Send message
        sendUserMessage(prompt.text, prompt.id, chatConfig.responses[prompt.id]);
        pill.remove(); // Remove suggestions once tapped
      });

      chatPromptsContainer.appendChild(pill);
    });
  }
}

function sendUserMessage(text, promptId, replyText) {
  // Append User message
  const userBubble = document.createElement("div");
  userBubble.className = "chat-bubble sent";
  userBubble.innerText = text;
  chatMessagesBox.appendChild(userBubble);
  chatMessagesBox.scrollTop = chatMessagesBox.scrollHeight;

  // Append Typing bubble
  const typingBubble = document.createElement("div");
  typingBubble.className = "chat-bubble typing";
  typingBubble.id = "chat-typing-indicator";
  typingBubble.innerHTML = "<span></span><span></span><span></span>";
  chatMessagesBox.appendChild(typingBubble);
  chatMessagesBox.scrollTop = chatMessagesBox.scrollHeight;

  // Simulate realistic network delay before typing response
  setTimeout(() => {
    // Remove typing indicator
    const indicator = document.getElementById("chat-typing-indicator");
    if (indicator) indicator.remove();

    // Append Peer Reply bubble
    const replyBubble = document.createElement("div");
    replyBubble.className = "chat-bubble received";
    replyBubble.innerText = replyText;
    chatMessagesBox.appendChild(replyBubble);
    chatMessagesBox.scrollTop = chatMessagesBox.scrollHeight;
  }, 1500);
}


// ----------------------------------------------------
// 12. SURVIVAL GUIDE TAB CONTROLLER
// ----------------------------------------------------

const guideContentPanel = document.getElementById("guide-faqs-container");
const guideCategoryButtons = document.querySelectorAll(".guide-category-btn");

guideCategoryButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    guideCategoryButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderFAQs(btn.dataset.category);
  });
});

function renderFAQs(category = "academics") {
  guideContentPanel.innerHTML = "";
  
  const faqs = FAQS_DATA[category];
  if (!faqs) return;

  faqs.forEach(faq => {
    const card = document.createElement("div");
    card.className = "faq-card";
    card.innerHTML = `
      <div class="faq-question">
        <span>${faq.q}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </div>
      <div class="faq-answer">
        <div class="faq-answer-inner">
          ${faq.a}
        </div>
      </div>
    `;

    // Collapsible logic
    const questionHeader = card.querySelector(".faq-question");
    questionHeader.addEventListener("click", () => {
      const isOpen = card.classList.contains("open");
      
      // Close all open FAQs
      document.querySelectorAll(".faq-card").forEach(c => c.classList.remove("open"));

      if (!isOpen) {
        card.classList.add("open");
      }
    });

    guideContentPanel.appendChild(card);
  });
}
