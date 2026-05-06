// ── Mock User (logged-in) ──
export const currentUser = {
  id: 'u1',
  name: 'Arjun Sharma',
  avatar: null, // will use initials
  branch: 'Computer Science & Engineering',
  year: '3rd Year',
  role: 'student',
  verified: true,
  bio: 'Full-stack dev | ML enthusiast | Open source contributor',
  skills: ['React', 'Python', 'Machine Learning', 'Node.js', 'Figma', 'TensorFlow'],
  connections: 248,
  profileViews: 132,
  postImpressions: 1847,
};

// ── Skill Database (for AI match calculation) ──
export const allSkills = [
  'React', 'Python', 'Machine Learning', 'Node.js', 'Figma', 'TensorFlow',
  'Java', 'C++', 'Flutter', 'Django', 'AWS', 'Docker', 'Kubernetes',
  'MongoDB', 'PostgreSQL', 'TypeScript', 'Vue.js', 'Angular', 'Rust',
  'Go', 'Swift', 'Kotlin', 'R', 'MATLAB', 'OpenCV', 'NLP',
  'Blockchain', 'Solidity', 'UI/UX Design', 'Data Science',
  'Deep Learning', 'Computer Vision', 'IoT', 'Embedded Systems',
  'Agriculture Tech', 'Bioinformatics', 'GIS', 'Remote Sensing',
];

// ── AI Match Score Calculator (smart mock logic — skill overlap based) ──
export function calculateMatchScore(userSkills, requiredSkills) {
  if (!requiredSkills || requiredSkills.length === 0) return null;

  const userSet = new Set(userSkills.map(s => s.toLowerCase()));
  let matchCount = 0;
  let partialCount = 0;

  for (const skill of requiredSkills) {
    const lower = skill.toLowerCase();
    if (userSet.has(lower)) {
      matchCount++;
    } else {
      // Check for partial/related skill matches
      for (const uSkill of userSet) {
        if (
          lower.includes(uSkill) || uSkill.includes(lower) ||
          areRelatedSkills(uSkill, lower)
        ) {
          partialCount++;
          break;
        }
      }
    }
  }

  const directScore = (matchCount / requiredSkills.length) * 70;
  const partialScore = (partialCount / requiredSkills.length) * 20;
  const baseScore = 10; // baseline affinity for being in same university

  return Math.min(Math.round(directScore + partialScore + baseScore), 99);
}

function areRelatedSkills(a, b) {
  const relatedGroups = [
    ['react', 'vue.js', 'angular', 'frontend', 'javascript', 'typescript'],
    ['python', 'django', 'flask', 'data science', 'machine learning'],
    ['machine learning', 'deep learning', 'tensorflow', 'pytorch', 'ai'],
    ['node.js', 'express', 'backend', 'javascript'],
    ['aws', 'docker', 'kubernetes', 'devops', 'cloud'],
    ['figma', 'ui/ux design', 'design'],
    ['mongodb', 'postgresql', 'database', 'sql'],
    ['flutter', 'kotlin', 'swift', 'mobile'],
    ['computer vision', 'opencv', 'image processing'],
    ['iot', 'embedded systems', 'arduino', 'raspberry pi'],
    ['agriculture tech', 'agritech', 'precision farming'],
  ];

  for (const group of relatedGroups) {
    const hasA = group.some(s => s.includes(a) || a.includes(s));
    const hasB = group.some(s => s.includes(b) || b.includes(s));
    if (hasA && hasB) return true;
  }
  return false;
}

// ── Feed Posts ──
export const feedPosts = [
  {
    id: 'p1',
    type: 'project',
    author: {
      name: 'Priya Verma',
      branch: 'Information Technology',
      year: '4th Year',
      avatar: null,
    },
    timeAgo: '2h ago',
    content: `🚀 Looking for teammates for Smart Agriculture Dashboard!

We're building a real-time crop monitoring system using IoT sensors and ML-based disease detection. Need 2-3 more people to join before the deadline.

The project uses React for frontend, Python/Flask for backend, and TensorFlow for the ML pipeline. If you're interested in AgriTech + AI, let's connect!`,
    requiredSkills: ['React', 'Python', 'TensorFlow', 'IoT', 'Machine Learning'],
    likes: 34,
    comments: 12,
    shares: 5,
    isLiked: false,
    projectTitle: 'Smart Agriculture Dashboard',
    teamSize: '5 members needed',
    deadline: 'May 25, 2026',
  },
  {
    id: 'p2',
    type: 'alumni_update',
    author: {
      name: 'Rahul Negi',
      branch: 'CSE — Batch of 2022',
      year: 'Alumni',
      avatar: null,
      company: 'Google',
      role: 'SDE-2',
    },
    timeAgo: '5h ago',
    content: `Thrilled to share that I've been promoted to SDE-2 at Google! 🎉

The journey from GBPUAT to here has been incredible. Grateful to all the professors and friends who supported me. Special thanks to the coding club that pushed me to participate in competitive programming.

To current students — keep grinding, your time will come. Happy to mentor anyone interested in system design or DSA prep. DM me!`,
    likes: 156,
    comments: 43,
    shares: 21,
    isLiked: true,
  },
  {
    id: 'p3',
    type: 'project',
    author: {
      name: 'Sneha Rawat',
      branch: 'Electronics & Comm.',
      year: '3rd Year',
      avatar: null,
    },
    timeAgo: '8h ago',
    content: `📱 Building a Campus Navigation App with AR!

We want to create an augmented reality wayfinding app for the GBPUAT campus. It'll help new students and visitors navigate the massive campus using their phone camera.

Looking for Flutter devs and someone with 3D modeling experience. Backend will be Firebase.`,
    requiredSkills: ['Flutter', 'Firebase', 'UI/UX Design', 'AR', '3D Modeling'],
    likes: 22,
    comments: 8,
    shares: 3,
    isLiked: false,
    projectTitle: 'Campus AR Navigator',
    teamSize: '3 members needed',
    deadline: 'June 10, 2026',
  },
  {
    id: 'p4',
    type: 'alumni_update',
    author: {
      name: 'Dr. Meera Joshi',
      branch: 'Agriculture — Batch of 2018',
      year: 'Alumni',
      avatar: null,
      company: 'ICAR',
      role: 'Research Scientist',
    },
    timeAgo: '1d ago',
    content: `Published our paper on "AI-driven Precision Farming Techniques for Uttarakhand Hill Agriculture" in Nature Food! 🌾📄

This research combines satellite imagery, soil sensors, and deep learning to optimize crop yields in hilly terrains. Proud that this work started as my M.Sc. thesis at GBPUAT.

Open to collaborating with students on the next phase — especially those in Agriculture, CS, or Environmental Science.`,
    likes: 89,
    comments: 27,
    shares: 15,
    isLiked: false,
  },
  {
    id: 'p5',
    type: 'project',
    author: {
      name: 'Vikram Singh',
      branch: 'Mechanical Engineering',
      year: '2nd Year',
      avatar: null,
    },
    timeAgo: '1d ago',
    content: `🤖 Robotics Club Project — Autonomous Drone for Crop Surveillance

We're building a drone that can autonomously survey farmland and detect pest infestations using computer vision. Need help with the software side!

Tech stack: Python, OpenCV, ROS, Embedded C. Hardware is already sourced.`,
    requiredSkills: ['Python', 'OpenCV', 'Computer Vision', 'Embedded Systems', 'C++'],
    likes: 45,
    comments: 19,
    shares: 7,
    isLiked: false,
    projectTitle: 'Autonomous Crop Surveillance Drone',
    teamSize: '4 members needed',
    deadline: 'July 1, 2026',
  },
];

// ── People You May Know ──
export const suggestedPeople = [
  {
    id: 's1',
    name: 'Ananya Patel',
    branch: 'CSE • 3rd Year',
    mutualConnections: 12,
    skills: ['React', 'Node.js', 'MongoDB'],
  },
  {
    id: 's2',
    name: 'Karan Bisht',
    branch: 'IT • 4th Year',
    mutualConnections: 8,
    skills: ['Python', 'Django', 'AWS'],
  },
  {
    id: 's3',
    name: 'Riya Chauhan',
    branch: 'ECE • 2nd Year',
    mutualConnections: 5,
    skills: ['Flutter', 'Dart', 'Firebase'],
  },
  {
    id: 's4',
    name: 'Amit Thapa',
    branch: 'Agriculture • Alumni',
    mutualConnections: 3,
    skills: ['Data Science', 'R', 'GIS'],
  },
];

// ── Trending Skills ──
export const trendingSkills = [
  { name: 'Machine Learning', count: 342 },
  { name: 'React', count: 289 },
  { name: 'Python', count: 276 },
  { name: 'Flutter', count: 198 },
  { name: 'Cloud Computing', count: 167 },
  { name: 'Data Science', count: 154 },
];

// ── Open Projects ──
export const openProjects = [
  { id: 'op1', title: 'Smart Irrigation System', members: 3, maxMembers: 5, tag: 'IoT' },
  { id: 'op2', title: 'Alumni Mentorship Portal', members: 2, maxMembers: 4, tag: 'Web' },
  { id: 'op3', title: 'Soil Health Analyzer', members: 1, maxMembers: 3, tag: 'ML' },
  { id: 'op4', title: 'Campus Event Planner', members: 4, maxMembers: 6, tag: 'App' },
];
