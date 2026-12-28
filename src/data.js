// All website content lives here. Edit this file to update the site.

export const profile = {
  name: 'Suhail K',
  role: 'Associate Network & Security Engineer',
  targets: ['Security Engineer', 'SOC Analyst', 'Network Engineer'],
  location: 'Dubai, UAE',
  origin: 'Tamil Nadu, India',
  email: 'suhail.profess@gmail.com',
  linkedin: 'https://www.linkedin.com/in/suhailml',
  github: '', // add later, e.g. 'https://github.com/yourname'
  cv: '', // set to 'Suhail_CV.pdf' (in public/) to show a Download CV button
  photo: 'img/profile.jpg',
  intro:
    'I keep enterprise networks running and secure: Fortinet firewall policies, VPNs, VLANs, Active Directory and on-site support for a multi-department client in Dubai. I automate the boring parts with Python and AI, and I am building toward a career in security engineering and SOC operations.',
  focus: ['Network Security', 'SOC Operations', 'Secure Infrastructure'],
  now: [
    'Securing the perimeter with FortiGate policies & VPN',
    'Segmenting site networks with VLANs',
    'Hardening identity with Active Directory & GPO',
    'Triaging abnormal network activity',
    'Automating IT operations with Python & AI',
  ],
  badges: ['FortiGate', 'Active Directory', 'VLAN / VPN', 'Python', 'Microsoft 365', 'CCTV / NVR', 'AI Automation'],
  languages: ['English', 'Tamil (native)', 'Malayalam'],
}

export const about = {
  text: [
    'I am an Associate Network & Security Engineer at Microsafe Surveillance Security LLC in Dubai, where I run day-to-day IT, network and security operations for HGRC, Himalaya Global Management and The Himalaya Drug Company at DAFZA.',
    'Before that I worked across Python automation, cyber security training and machine learning research, and I graduated in B.Tech Information Technology (Honours) from Anna University with first class and distinction. I also founded MentorX Academy, which runs hands-on tech training for students in Tamil Nadu.',
  ],
  stats: [
    { value: '9.1', label: 'CGPA, B.Tech IT (Honours)' },
    { value: '4', label: 'Roles & internships' },
    { value: '1st', label: 'Prize, national hackathon' },
    { value: '1', label: 'Research paper presented' },
  ],
}

export const skills = [
  {
    group: 'Network',
    items: ['VLAN design & config', 'VPN', 'LAN / WAN troubleshooting', 'TCP/IP, DNS, DHCP, NAT', 'Switching & routing basics', 'Wi-Fi & access points', 'IP phones'],
  },
  {
    group: 'Security',
    items: ['FortiGate firewall policies', 'Access management', 'Abnormal activity triage', 'Endpoint security / Defender', 'Backup management', 'CCTV, IP cameras & NVR'],
  },
  {
    group: 'Systems',
    items: ['Active Directory', 'Group Policy (GPO)', 'Windows Server 2019 / 2022', 'Shared folders & permissions', 'Microsoft 365 & Exchange', 'Windows, Linux, macOS'],
  },
  {
    group: 'Automation & AI',
    items: ['Python scripting', 'Claude Code', 'ChatGPT & prompt engineering', 'Image processing', 'Dataset creation', 'Attendance automation'],
  },
  {
    group: 'Design & Docs',
    items: ['Network topology in Visio', 'AutoCAD network layouts', 'IT documentation', 'Figma & Canva'],
  },
]

export const experience = [
  {
    period: 'Nov 2025 – Present',
    title: 'Associate Network & Security Engineer',
    org: 'Microsafe Surveillance Security LLC, Dubai',
    client: 'Client: HGRC · Himalaya Global Management Ltd · The Himalaya Drug Company (DAFZA)',
    points: [
      'Manage FortiGate firewall policies, VPN access and VLANs for the client site.',
      'Administer Active Directory, GPOs, user and access management, shared folder permissions and backups.',
      'Investigate abnormal network activity and coordinate fixes with the India IT team.',
      'Support users, printers, IP phones and access points to keep the site running without interruption.',
      'Operate IP cameras and pull NVR footage on request.',
      'Built Python automations including attendance automation, plus the safety committee website flow and digital IT programme plans.',
    ],
  },
  {
    period: 'Aug 2025 – Oct 2025',
    title: 'Python Automation Intern',
    org: 'Petsmart.ae, Abu Hail, Dubai',
    points: ['Wrote Python scripts to automate repetitive business and IT tasks.'],
  },
  {
    period: 'Mar 2025 – Aug 2025',
    title: 'Cyber Security Engineer Trainee',
    org: 'Teksible IT Solutions Pvt Ltd, Sivagangai',
    points: [
      'Hands-on training in Windows Server, AD DS and Group Policy.',
      'Configured Cisco switches and routers, VLANs and basic routing; worked with TCP/IP, DNS, DHCP, NAT and subnetting.',
      'Applied security best practices in lab network and server builds.',
    ],
  },
  {
    period: 'Jul 2024 – Dec 2024',
    title: 'Machine Learning Intern',
    org: 'Chip to Start-up programme, sponsored by MeitY (Govt. of India)',
    points: ['Built ML and image processing models, including dataset creation for computer vision.'],
  },
  {
    period: '2025 – Present',
    title: 'Founder & Director',
    org: 'MentorX Academy, Tamil Nadu',
    points: ['Run hands-on tech training programmes for college students and graduates, with a team of juniors.'],
  },
]

export const projects = [
  {
    tag: 'Security · ML',
    title: 'CCTV Abnormal Activity Detection',
    text: 'Machine learning system that flags abnormal activity in CCTV footage. Presented as a research paper at NCON 2024 (NCRTCS 2024).',
    tech: ['Python', 'OpenCV', 'Machine Learning'],
    link: '',
  },
  {
    tag: 'Computer Vision',
    title: 'Gesture Recognition System',
    text: 'Real-time hand gesture recognition. Won 1st prize at a national-level hackathon at Syed Ammal Engineering College.',
    tech: ['Python', 'Image Processing'],
    link: '',
  },
  {
    tag: 'Automation',
    title: 'Attendance Automation',
    text: 'Python workflow that automates staff attendance tracking at the client site, replacing manual entry.',
    tech: ['Python', 'Automation'],
    link: '',
  },
  {
    tag: 'Network Design',
    title: 'Site Network Topology',
    text: 'Network topology and layout drawings in Visio and AutoCAD for documentation and planning.',
    tech: ['Visio', 'AutoCAD'],
    link: '',
  },
]

export const achievements = [
  { title: '1st Prize, National-Level Hackathon', detail: 'Syed Ammal Engineering College · Gesture Recognition System' },
  { title: 'Paper presented at NCON 2024 (NCRTCS 2024)', detail: '“Detection of Abnormal Activities Captured by CCTV Using Machine Learning”' },
  { title: 'B.Tech IT (Honours), First Class with Distinction', detail: 'Anna University · 2021 – 2025 · CGPA 9.1' },
  { title: 'School topper in 12th, 3rd in 10th', detail: '92% in both board exams' },
  { title: 'Founder, MentorX Academy', detail: 'Hands-on tech training for students and graduates' },
]

export const learning = ['Fortinet (Udemy course)', 'Cisco Networking Basics', 'Microsoft 365 (TN Govt)', 'AI/ML (MeitY)', 'ML with Python (freeCodeCamp)']

// Gallery: add photos or videos. For a video use { type: 'video', src: 'img/clip.mp4', poster: 'img/clip.jpg', ... }
// cat must be one of the galleryTabs below.
export const galleryTabs = ['All', 'Talks', 'Awards', 'Events', 'Industry']
export const gallery = [
  { src: 'img/ncon-presentation.jpg', cat: 'Talks', caption: 'Presenting my CCTV ML paper at NCON 2024' },
  { src: 'img/ncon-certificate.jpg', cat: 'Awards', caption: 'Receiving the NCON 2024 certificate' },
  { src: 'img/codefurry-award.jpg', cat: 'Awards', caption: 'CodeFurry ’25 certificate' },
  { src: 'img/syed-ammal-hackathon.jpg', cat: 'Events', caption: 'National hackathon, Syed Ammal Engineering College' },
  { src: 'img/project-demo.jpg', cat: 'Events', caption: 'Project demo with my team' },
  { src: 'img/workshop-talk.jpg', cat: 'Talks', caption: 'Leading a hands-on session' },
  { src: 'img/workshop-audience.jpg', cat: 'Talks', caption: 'Student training session' },
  { src: 'img/hcltech.jpg', cat: 'Industry', caption: 'At HCLTech' },
  { src: 'img/industry-visit.jpg', cat: 'Industry', caption: 'Industry visit' },
  { src: 'img/event-team.jpg', cat: 'Events', caption: 'Tech event with my team' },
  { src: 'img/stage-team.jpg', cat: 'Events', caption: 'On stage at a college event' },
]

export const strengths = [
  { icon: 'shield', title: 'Network Security', text: 'FortiGate firewall policies, VPN access, NAT and least-privilege access control for a live enterprise site.' },
  { icon: 'net', title: 'Infrastructure', text: 'VLANs, switching, Wi-Fi and IP telephony, documented in Visio and AutoCAD topologies.' },
  { icon: 'id', title: 'Identity & Access', text: 'Active Directory, Group Policy, shared folder permissions and Microsoft 365 administration.' },
  { icon: 'pulse', title: 'Monitoring & Response', text: 'Triage abnormal activity, coordinate fixes with remote teams, pull CCTV/NVR evidence and verify backups.' },
  { icon: 'bolt', title: 'Automation & AI', text: 'Python, Claude Code and prompt engineering to automate attendance, reports and repetitive IT work.' },
]

// Career roadmap. status: 'done' | 'now' | 'next'
export const roadmap = [
  { status: 'done', title: 'B.Tech IT (Honours)', detail: 'Anna University, CGPA 9.1' },
  { status: 'done', title: 'Cisco Networking Basics', detail: 'Routing, switching and IP fundamentals' },
  { status: 'done', title: 'Fortinet firewall course', detail: 'Udemy, applied daily on FortiGate' },
  { status: 'now', title: 'Fortinet Certified Associate (FCA)', detail: 'Formalising hands-on FortiGate skills' },
  { status: 'next', title: 'Cisco CCNA', detail: 'Enterprise routing & switching' },
  { status: 'next', title: 'CompTIA Security+', detail: 'Security foundations for SOC roles' },
  { status: 'next', title: 'SOC analyst track', detail: 'SIEM, log analysis and incident response' },
]
