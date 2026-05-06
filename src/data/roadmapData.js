// ── Roadmap Templates (smart mock AI logic) ──
// Generates roadmap based on keyword matching from the user's goal

const roadmapTemplates = {
  'data scientist': {
    title: 'Data Scientist',
    steps: [
      {
        id: 1,
        phase: 'Where You Are',
        title: 'University Foundation',
        icon: '🎓',
        color: '#64748b',
        items: [
          'Physics practicals — Stefan\'s Law, Solar Cell Lab',
          'Mathematics — Linear Algebra, Probability & Statistics',
          'Basic programming in C/C++ labs',
          'Database Management System coursework',
        ],
        tip: 'Your lab work builds the analytical mindset needed for data science.',
      },
      {
        id: 2,
        phase: 'Skills to Learn',
        title: 'Core Skill Stack',
        icon: '⚡',
        color: '#3b82f6',
        items: [
          'Python — NumPy, Pandas, Matplotlib',
          'Statistics & Probability (deep dive)',
          'SQL & Database querying',
          'Machine Learning — Scikit-learn, basics of supervised/unsupervised',
          'Data Visualization — Tableau, Power BI',
        ],
        tip: 'Start with Python + SQL. These two alone open 80% of data science doors.',
      },
      {
        id: 3,
        phase: 'Projects to Build',
        title: 'Portfolio Projects',
        icon: '🚀',
        color: '#f59e0b',
        items: [
          'Crop Yield Prediction using ML (agri-tech angle)',
          'Sentiment Analysis on Social Media data',
          'Interactive Dashboard with Streamlit',
          'Kaggle competitions — aim for top 20%',
        ],
        tip: 'Agri-tech projects stand out — leverage your GBPUAT background!',
      },
      {
        id: 4,
        phase: 'Internships to Target',
        title: 'Industry Experience',
        icon: '💼',
        color: '#8b5cf6',
        items: [
          'Data Analyst intern at startups (AngelList, Internshala)',
          'Research intern at ICAR / IARI',
          'ML intern at product companies',
          'Open source contributions — pandas, scikit-learn',
        ],
        tip: 'Research internships from GBPUAT carry weight. Professors can refer you directly to ICAR.',
      },
      {
        id: 5,
        phase: 'Dream Role',
        title: 'Data Scientist 🎯',
        icon: '🏆',
        color: '#22c55e',
        items: [
          'Avg. salary: ₹12-25 LPA (India) / $120-180K (US)',
          'Top companies: Google, Amazon, Flipkart, ICAR',
          'Deep Learning & NLP specialization recommended',
          'Consider M.Tech/MS for research-heavy roles',
        ],
        tip: 'GBPUAT alumni are thriving at Google, Amazon, and top research labs. You\'re next!',
      },
    ],
    alumni: [
      {
        name: 'Dr. Meera Joshi',
        batch: 'Agriculture — 2018',
        role: 'Research Scientist',
        company: 'ICAR',
        story: 'Started with M.Sc. thesis on precision farming, transitioned to data science through Python and ML self-study. Published in Nature Food.',
        gradient: 'linear-gradient(135deg, #22c55e, #16a34a)',
      },
      {
        name: 'Arjun Mehta',
        batch: 'CSE — 2020',
        role: 'Data Scientist',
        company: 'Amazon',
        story: 'Competitive programming → ML projects → Kaggle Expert → Amazon internship converted to full-time. Key: consistency over 2 years.',
        gradient: 'linear-gradient(135deg, #f59e0b, #d97706)',
      },
      {
        name: 'Priyanka Negi',
        batch: 'IT — 2019',
        role: 'Senior Analyst',
        company: 'McKinsey',
        story: 'Business analytics + SQL mastery. Leveraged agri-tech domain knowledge to crack consulting interviews at McKinsey.',
        gradient: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
      },
    ],
  },

  'sde': {
    title: 'Software Development Engineer',
    steps: [
      {
        id: 1,
        phase: 'Where You Are',
        title: 'University Foundation',
        icon: '🎓',
        color: '#64748b',
        items: [
          'C/C++ programming labs',
          'Data Structures & Algorithms coursework',
          'Operating Systems & Computer Networks',
          'Mini projects in web development',
        ],
        tip: 'Your DSA course is literally the interview syllabus. Pay attention!',
      },
      {
        id: 2,
        phase: 'Skills to Learn',
        title: 'Core Skill Stack',
        icon: '⚡',
        color: '#3b82f6',
        items: [
          'Data Structures & Algorithms (LeetCode grind)',
          'System Design fundamentals',
          'One backend language deeply — Java/Python/Go',
          'Frontend — React or Next.js',
          'Git, Linux, Docker basics',
        ],
        tip: 'Solve 300+ LeetCode problems. Quality > quantity. Understand patterns.',
      },
      {
        id: 3,
        phase: 'Projects to Build',
        title: 'Portfolio Projects',
        icon: '🚀',
        color: '#f59e0b',
        items: [
          'Full-stack web app (e.g., campus portal)',
          'REST API with authentication & database',
          'Open source contribution (1-2 meaningful PRs)',
          'System design practice — URL shortener, chat app',
        ],
        tip: 'Build projects that solve real campus problems. Interviewers love domain context.',
      },
      {
        id: 4,
        phase: 'Internships to Target',
        title: 'Industry Experience',
        icon: '💼',
        color: '#8b5cf6',
        items: [
          'Google STEP / Microsoft Engage',
          'Off-campus applications via LinkedIn',
          'GSoC / LFX Mentorship programs',
          'Startup internships for rapid learning',
        ],
        tip: 'Apply early — Google STEP opens in August. Set calendar reminders!',
      },
      {
        id: 5,
        phase: 'Dream Role',
        title: 'SDE at Top Tech 🎯',
        icon: '🏆',
        color: '#22c55e',
        items: [
          'Avg. salary: ₹15-45 LPA (India) / $150-250K (US)',
          'Top targets: Google, Microsoft, Amazon, Flipkart',
          'Specialize in backend, frontend, or infra',
          'Continuous learning — system design, new frameworks',
        ],
        tip: 'Multiple GBPUAT alumni are SDE-2+ at Google and Microsoft. The path is proven!',
      },
    ],
    alumni: [
      {
        name: 'Rahul Negi',
        batch: 'CSE — 2022',
        role: 'SDE-2',
        company: 'Google',
        story: 'Coding club → competitive programming → GSoC → Google internship → full-time SDE. Promoted to SDE-2 in 2 years.',
        gradient: 'linear-gradient(135deg, #4285f4, #34a853)',
      },
      {
        name: 'Divya Sharma',
        batch: 'IT — 2021',
        role: 'SDE',
        company: 'Microsoft',
        story: 'Self-taught web dev, built campus event portal, cracked Microsoft Engage program, converted to full-time offer.',
        gradient: 'linear-gradient(135deg, #00a4ef, #7fba00)',
      },
      {
        name: 'Kunal Rawat',
        batch: 'CSE — 2020',
        role: 'Backend Engineer',
        company: 'Flipkart',
        story: 'Started with competitive programming, mastered Java & system design. Built an e-commerce clone that impressed Flipkart interviewers.',
        gradient: 'linear-gradient(135deg, #f59e0b, #047857)',
      },
    ],
  },

  'product manager': {
    title: 'Product Manager',
    steps: [
      {
        id: 1,
        phase: 'Where You Are',
        title: 'University Foundation',
        icon: '🎓',
        color: '#64748b',
        items: [
          'Engineering coursework & analytical thinking',
          'Group projects & team leadership',
          'Presentation skills from seminars',
          'Understanding tech fundamentals',
        ],
        tip: 'Your engineering mindset is a PM superpower. Learn to communicate it clearly.',
      },
      {
        id: 2,
        phase: 'Skills to Learn',
        title: 'Core Skill Stack',
        icon: '⚡',
        color: '#3b82f6',
        items: [
          'Product thinking & user empathy',
          'Data analytics — SQL, Excel, basic Python',
          'Wireframing — Figma, Whimsical',
          'A/B testing & metrics (AARRR framework)',
          'Communication & stakeholder management',
        ],
        tip: 'Read "Inspired" by Marty Cagan and "Decode and Conquer" for PM interviews.',
      },
      {
        id: 3,
        phase: 'Projects to Build',
        title: 'Portfolio Projects',
        icon: '🚀',
        color: '#f59e0b',
        items: [
          'Product teardown case studies (write on Medium)',
          'Design a feature for an existing app (PRD)',
          'User research project on campus apps',
          'Build an MVP with a developer team',
        ],
        tip: 'Document everything. A well-written PRD is worth more than code for PM roles.',
      },
      {
        id: 4,
        phase: 'Internships to Target',
        title: 'Industry Experience',
        icon: '💼',
        color: '#8b5cf6',
        items: [
          'APM programs — Google, Flipkart, Razorpay',
          'Startup PM intern (high ownership)',
          'Business analyst roles as stepping stone',
          'Product fellowships — ProductHunt, On Deck',
        ],
        tip: 'Startup PM internships give you 10x more ownership than big company roles.',
      },
      {
        id: 5,
        phase: 'Dream Role',
        title: 'Product Manager 🎯',
        icon: '🏆',
        color: '#22c55e',
        items: [
          'Avg. salary: ₹18-40 LPA (India) / $140-220K (US)',
          'Top targets: Google, Razorpay, Swiggy, Flipkart',
          'Specialize in growth, platform, or B2B products',
          'MBA optional but helpful for career switches',
        ],
        tip: 'PM roles value diverse backgrounds. Your agriculture + tech combo is unique!',
      },
    ],
    alumni: [
      {
        name: 'Aisha Khan',
        batch: 'IT — 2019',
        role: 'Product Manager',
        company: 'Razorpay',
        story: 'Started as a developer, fell in love with product thinking. Transitioned through an APM program at a fintech startup.',
        gradient: 'linear-gradient(135deg, #2563eb, #7c3aed)',
      },
      {
        name: 'Saurabh Tiwari',
        batch: 'CSE — 2018',
        role: 'Senior PM',
        company: 'Swiggy',
        story: 'Built campus food delivery app at GBPUAT → caught attention of Swiggy recruiter on LinkedIn → joined as APM.',
        gradient: 'linear-gradient(135deg, #f97316, #ef4444)',
      },
      {
        name: 'Neha Bisht',
        batch: 'Agriculture — 2020',
        role: 'PM — AgriTech',
        company: 'DeHaat',
        story: 'Combined agriculture domain expertise with product management skills. Now building farmer-facing products impacting 1M+ users.',
        gradient: 'linear-gradient(135deg, #22c55e, #15803d)',
      },
    ],
  },
};

// Default/fallback roadmap
const defaultRoadmap = {
  title: 'Tech Professional',
  steps: [
    {
      id: 1, phase: 'Where You Are', title: 'University Foundation', icon: '🎓', color: '#64748b',
      items: ['Current coursework & practicals', 'Lab work and fundamentals', 'Group projects and teamwork', 'Technical communication skills'],
      tip: 'Every course is building your foundation. Connect the dots later.',
    },
    {
      id: 2, phase: 'Skills to Learn', title: 'Core Skills', icon: '⚡', color: '#3b82f6',
      items: ['Programming in Python/Java/C++', 'Problem solving & logical thinking', 'Domain-specific tools & frameworks', 'Soft skills — communication, leadership'],
      tip: 'Focus on depth over breadth. Master one stack before expanding.',
    },
    {
      id: 3, phase: 'Projects to Build', title: 'Build & Ship', icon: '🚀', color: '#f59e0b',
      items: ['Personal projects that solve real problems', 'Open source contributions', 'Hackathon participation', 'Technical blog writing'],
      tip: 'Ship early, ship often. A deployed project beats a perfect plan.',
    },
    {
      id: 4, phase: 'Internships to Target', title: 'Industry Exposure', icon: '💼', color: '#8b5cf6',
      items: ['Apply to internship programs early', 'Network with alumni on LinkedIn', 'Attend tech meetups and conferences', 'Build your online presence'],
      tip: 'Your GBPUAT network is stronger than you think. Reach out to alumni!',
    },
    {
      id: 5, phase: 'Dream Role', title: 'Career Launch 🎯', icon: '🏆', color: '#22c55e',
      items: ['Leverage your unique background', 'Never stop learning', 'Give back to the community', 'Mentor the next generation'],
      tip: 'Every GBPUAT alumnus who made it started exactly where you are now.',
    },
  ],
  alumni: [
    {
      name: 'Rahul Negi', batch: 'CSE — 2022', role: 'SDE-2', company: 'Google',
      story: 'From GBPUAT coding club to Google. Consistency and community made the difference.',
      gradient: 'linear-gradient(135deg, #4285f4, #34a853)',
    },
    {
      name: 'Dr. Meera Joshi', batch: 'Agriculture — 2018', role: 'Research Scientist', company: 'ICAR',
      story: 'Bridged agriculture and AI. Published groundbreaking research in precision farming.',
      gradient: 'linear-gradient(135deg, #22c55e, #16a34a)',
    },
    {
      name: 'Aisha Khan', batch: 'IT — 2019', role: 'Product Manager', company: 'Razorpay',
      story: 'Transitioned from engineering to product management through relentless curiosity.',
      gradient: 'linear-gradient(135deg, #2563eb, #7c3aed)',
    },
  ],
};

/**
 * Smart mock AI roadmap generator.
 * Matches user input against known templates using keyword matching.
 */
export function generateRoadmap(goal) {
  if (!goal || !goal.trim()) return null;

  const lower = goal.toLowerCase();

  // Match against templates
  if (lower.includes('data scien') || lower.includes('data analyst') || lower.includes('ml engineer') || lower.includes('machine learning')) {
    return { ...roadmapTemplates['data scientist'], userGoal: goal };
  }

  if (lower.includes('sde') || lower.includes('software') || lower.includes('developer') || lower.includes('engineer') || lower.includes('google') || lower.includes('microsoft') || lower.includes('amazon') || lower.includes('backend') || lower.includes('frontend') || lower.includes('full stack') || lower.includes('fullstack') || lower.includes('web dev')) {
    return { ...roadmapTemplates['sde'], userGoal: goal };
  }

  if (lower.includes('product manager') || lower.includes('pm ') || lower.includes('product') || lower.includes('apm')) {
    return { ...roadmapTemplates['product manager'], userGoal: goal };
  }

  // Fallback with custom title
  return { ...defaultRoadmap, title: goal, userGoal: goal };
}

export { roadmapTemplates };
