export const PROFILE = {
  displayName: 'Ravindu Induwara',
  fullName: 'K.G.R.I. Nishshanka',
  cvName: 'Ravindu Induwara',
  headline: 'Network Technology Undergraduate',
  institution: 'University of Sri Jayewardenepura',
  degree: 'BICT (Hons)',
  location: 'Kegalle, Sri Lanka',
  summary:
    'Motivated and detail-oriented BICT (Hons) undergraduate at the University of Sri Jayewardenepura, specializing in Network Technology with a solid grounding in computer networking, emerging technologies, and digital infrastructure. Possesses hands-on technical skills in network design, enterprise routing, switching protocols, network security, and infrastructure troubleshooting, complemented by ongoing CCNA preparation.',
  extendedBio:
    'A methodical problem-solver and collaborative team player, eager to apply practical engineering skills, embrace emerging technological challenges, and contribute effectively to IT operations and networking projects.',
  contact: {
    phoneDisplay: '+94 769260275',
    phoneHref: 'tel:+94769260275',
    whatsappDisplay: '0769260275',
    whatsappHref: 'https://wa.me/94769260275',
    email: 'induvararavindu@gmail.com',
    emailHref: 'mailto:induvararavindu@gmail.com',
    githubLabel: 'Ravindu0Induwara',
    githubHref: 'https://github.com/Ravindu0Induwara',
    linkedinLabel: 'Ravindu Induwara',
    linkedinHref: 'https://www.linkedin.com/in/ravindu-induwara-68a78529b',
  },
  images: {
    heroPortrait: '/images/kgr-nishshanka-hero-portrait.jpg',
    aboutPortrait: '/images/kgr-nishshanka-about-portrait.jpg',
    lumosensePhoto: '/images/kgr-nishshanka-lumosense-iot.jpg',
  },
  cv: {
    href: '/cv/Ravindu-Induwara-CV.pdf',
    fileName: 'Ravindu-Induwara-CV.pdf',
    pages: '2 Pages',
    format: 'PDF Document',
    size: '497 KB',
    highlights: [
      'BICT (Hons) in Network Technology · USJ',
      'CCNA 200-301 (In Progress)',
      'Enterprise Networking & Web/IoT Projects',
      'Academic Referees Included',
    ],
  },
}

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

export const FOCUS_HIGHLIGHTS = [
  { label: 'Specialization', value: 'Network Technology' },
  { label: 'Certification Track', value: 'CCNA 200-301 (In Progress)' },
  { label: 'A/L District Rank', value: 'Rank 10 · Kegalle (2022)' },
  { label: 'Base Location', value: 'Kegalle, Sri Lanka' },
]

export const EDUCATION = [
  {
    id: 'bict',
    period: '2024 – Present',
    degree: 'Bachelor of Information and Communication Technology (BICT Hons)',
    institution: 'University of Sri Jayewardenepura',
    specialization: 'Specialized in Network Technology',
    highlights: [
      'Advanced Networking & Distributed Networks',
      'Computer Security & Network Security',
      'Advanced Database Systems',
      'Service Oriented Architecture & Web Services',
      'Software Quality Assurance',
      'System Administration',
    ],
  },
  {
    id: 'al',
    period: '2022',
    degree: 'G.C.E. Advanced Level Examination',
    institution: 'Kegalle District, Sri Lanka',
    specialization: 'Academic Merit',
    metrics: [
      { label: 'Results', value: 'AAB' },
      { label: 'Z-Score', value: '2.2640' },
      { label: 'District Rank', value: '10 (Kegalle)' },
    ],
  },
]

export const SKILL_CATEGORIES = [
  {
    id: 'networking',
    title: 'Networking Technologies & Infrastructure',
    icon: 'network',
    description: 'Core enterprise routing, Layer 2/3 switching, addressing, and perimeter security.',
    skills: [
      'Network Design & Troubleshooting',
      'Network Security',
      'IPv4 / IPv6 Addressing & Subnetting',
      'LAN / WAN / WLAN',
      'OSPF',
      'RIP',
      'Static Routing',
      'Inter-VLAN Routing',
      'VTP',
      'STP / RSTP',
      'EtherChannel / LACP',
      'Cisco Router & Switch Config',
      'DHCP',
      'NAT / PAT',
      'ACLs',
      'SSH',
    ],
  },
  {
    id: 'programming',
    title: 'Programming Languages',
    icon: 'code',
    description: 'Languages used across coursework, scripting, systems, and web engineering.',
    skills: ['Java', 'Python', 'JavaScript', 'C', 'PHP'],
  },
  {
    id: 'web',
    title: 'Web Technologies',
    icon: 'globe',
    description: 'Building standards-compliant interfaces and service-oriented backend APIs.',
    skills: ['HTML5', 'CSS3', 'REST APIs', 'Web Services'],
  },
  {
    id: 'databases',
    title: 'Database Technologies',
    icon: 'database',
    description: 'Structured data modeling, querying, and relational database systems.',
    skills: ['SQL', 'Relational Database Management Systems (RDBMS)'],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    icon: 'terminal',
    description: 'Simulation, version control, operating systems, and infrastructure administration.',
    skills: ['Cisco Packet Tracer', 'Git', 'GitHub', 'Linux', 'System Administration'],
  },
]

export const SOFT_SKILLS = [
  'Teamwork & Collaboration',
  'Communication',
  'Time Management',
  'Leadership',
  'Problem-Solving',
  'Critical Thinking',
  'Quick Learning',
  'Adaptability',
]

export const PROJECTS = [
  {
    id: 'vlsm-multi-router-network',
    title: 'Multi-Router VLSM Network Design & Services',
    year: '2026',
    category: 'Cisco Packet Tracer · Routing, VLSM & Network Services',
    featured: true,
    highlightFullWidth: true,
    image: '/images/kgr-nishshanka-vlsm-packet-tracer.png',
    imageAlt:
      'Cisco Packet Tracer multi-router VLSM network topology by Ravindu Induwara (K.G.R.I. Nishshanka) showing serial WAN links, VLSM subnets, DNS/Email and Web/DHCP servers, and successful ICMP PDU tests',
    topology: 'vlsm',
    description:
      'Designed and implemented a multi-router, multi-switch network in Cisco Packet Tracer focusing on Variable Length Subnet Masking (VLSM), static routing across serial WAN links, network hardening, and essential enterprise services (DNS, HTTP, Email, and TFTP).',
    contribution:
      'Allocated IPv4 address blocks using VLSM (largest-to-smallest subnetting), configured Cisco routers and switches via Cisco IOS CLI, implemented security hardening (password policies, login blocking, SSH v2, and console/remote session timeouts), and verified DNS, HTTP web, SMTP/POP3 email, and TFTP backup services.',
    functionalities: [
      'Efficient IPv4 allocation across multiple LANs using VLSM (172.16.0.0/24 – 172.16.4.248/30)',
      'Inter-router connectivity via static routing over serial WAN links',
      'Configured & tested DNS, HTTP Web Server, Email (SMTP/POP3), and TFTP backup servers',
      'Device hardening with enable secret, MOTD banner, login block-for, SSH v2 (RSA 2048), and exec timeouts',
    ],
    technologies: [
      'Cisco Packet Tracer',
      'Cisco IOS',
      'VLSM',
      'IPv4 Subnetting',
      'Static Routing',
      'Serial WAN',
      'DNS',
      'HTTP',
      'SMTP / POP3',
      'TFTP',
      'SSH v2',
    ],
    linkLabel: 'LinkedIn Post',
    linkType: 'linkedin',
    linkHref:
      'https://www.linkedin.com/posts/ravindu-induwara-68a78529b_cisco-ciscopackettracer-ccna-activity-7540350832412839936-_0jb',
  },
  {
    id: 'enterprise-network',
    title: 'VLAN-RapidPVST-EtherChannel-Lab',
    year: '2026',
    category: 'Cisco Packet Tracer Network Simulation',
    featured: true,
    image: '/images/kgr-nishshanka-vlan-rapidpvst-etherchannel.png',
    imageAlt:
      'Cisco Packet Tracer VLAN-RapidPVST-EtherChannel-Lab topology by Ravindu Induwara showing Multilayer Switch, VLAN 10/20/30, Port-Channels 1-4, and successful ICMP PDU tests',
    topology: 'enterprise',
    description:
      'Designed and simulated a switched campus network architecture in Cisco Packet Tracer featuring segmented VLANs, Multilayer Switching, Rapid-PVST+ spanning tree optimization, and EtherChannel port bundling.',
    contribution:
      'Designed the switched topology, configured VLAN 10/20/30 segmentation, bundled redundant links into Port-Channels (pChannel 1–4), prioritized Rapid-PVST+ root bridging, and validated end-to-end ICMP connectivity.',
    functionalities: [
      'Departmental traffic segregation across VLAN 10, VLAN 20, and VLAN 30',
      'Inter-VLAN communication via Multilayer Switch routing',
      'Link aggregation across switches using EtherChannel (pChannel 1–4)',
      'Rapid loop-free convergence with Rapid-PVST+',
    ],
    technologies: [
      'Cisco Packet Tracer',
      'Cisco IOS',
      'Multilayer Switch',
      'VLANs (10, 20, 30)',
      'Rapid-PVST+',
      'EtherChannel',
      'Trunking (802.1Q)',
    ],
    linkLabel: 'GitHub · VLAN-RapidPVST-EtherChannel-Lab',
    linkHref: 'https://github.com/Ravindu0Induwara/VLAN-RapidPVST-EtherChannel-Lab',
  },
  {
    id: 'etherchannel-lacp',
    title: 'EtherChannel & LACP High-Availability Network Lab',
    year: '2026',
    category: 'Switching & Link Aggregation Topology',
    featured: true,
    image: '/images/kgr-nishshanka-etherchannel-lacp-lab.png',
    imageAlt:
      'Cisco Packet Tracer EtherChannel LACP High-Availability Network Lab topology by Ravindu Induwara showing 3-switch triangle LACP active port-channels, CLI config, and successful ICMP tests',
    topology: 'etherchannel',
    description:
      'Implemented a high-availability multi-switch network infrastructure to aggregate bandwidth, eliminate single points of failure, and provide Layer 2 redundancy.',
    contribution:
      'Configured switch port bundling with LACP active mode (channel-group 1–3), prioritized Spanning Tree root bridges, and conducted fault-tolerance and dynamic failover tests.',
    functionalities: [
      'Multi-link bundling via dynamic Link Aggregation Control Protocol (LACP)',
      'Load distribution across aggregated trunk links (Port-Channel 1–3)',
      'Rapid loop-free convergence using Spanning Tree Protocol',
    ],
    technologies: [
      'Cisco Packet Tracer',
      'Cisco Catalyst Switches',
      'LACP (IEEE 802.3ad)',
      'EtherChannel',
      'STP / Rapid-PVST+',
    ],
    linkLabel: 'GitHub · EtherChannel-LACP-Network-Lab-',
    linkHref: 'https://github.com/Ravindu0Induwara/EtherChannel-LACP-Network-Lab-',
  },
  {
    id: 'smart-lost-found',
    title: 'Smart Lost and Found Management System',
    year: '2025',
    category: 'Full-Stack Web Application · Live Web Platform',
    featured: false,
    topology: 'webapp',
    description:
      'Contributed to the development of a web-based platform for managing lost and found items, supporting item posts and communication between users.',
    contribution:
      'Collaborated on full-stack web features including item reporting workflows, user authentication, interactive mapping, and real-time user communication.',
    technologies: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Socket.IO',
      'JWT',
      'Leaflet',
      'OpenStreetMap',
    ],
    linkLabel: null,
    linkHref: null,
  },
  {
    id: 'lumosense',
    title: 'LumoSense – Smart Study Lamp',
    year: '2025',
    category: 'University IoT Project · Digital Control System',
    featured: false,
    images: [
      {
        src: '/images/ravindu-lumosense-slide-1.jpg',
        alt: 'Ravindu Induwara presenting the LumoSense Smart Study Lamp and ambient light sensor demo',
      },
      {
        src: '/images/ravindu-lumosense-slide-2.jpg',
        alt: 'Ravindu Induwara demonstrating LumoSense mobile control and distance sensing to students',
      },
      {
        src: '/images/ravindu-lumosense-slide-3.jpg',
        alt: 'LumoSense Smart Study Lamp live hardware and app showcase at University of Sri Jayewardenepura',
      },
      {
        src: '/images/ravindu-lumosense-slide-4.jpg',
        alt: 'Team demonstration of LumoSense closed-loop Arduino smart study lamp system',
      },
    ],
    description:
      'Worked on a university IoT project at the University of Sri Jayewardenepura involving embedded programming and sensor integration, collaborating with team members to develop a closed-loop smart study lamp.',
    contribution:
      'Collaborated with team members on embedded microcontroller integration combining ambient light detection, posture monitoring, and automatic presence sensing.',
    technologies: ['ESP32 / Arduino', 'Embedded Programming', 'Sensor Integration', 'IoT'],
    linkLabel: null,
    linkHref: null,
  },
]

export const CERTIFICATIONS = [
  {
    id: 'ccna',
    title: 'Cisco Certified Network Associate (CCNA 200-301)',
    issuer: 'Cisco Networking Academy',
    status: 'In Progress',
    description:
      'Undergoing training in network fundamentals, IP connectivity, IP services, network security fundamentals, and automation/programmability.',
    domains: [
      'Network Fundamentals',
      'IP Connectivity',
      'IP Services',
      'Network Security Fundamentals',
      'Automation & Programmability',
    ],
  },
]

export const REFEREES = [
  {
    name: 'Ms. K. K. Upeksha Madhu Hansani',
    role: 'Lecturer',
    department: 'Department of Information and Communication Technology',
    organization: 'Faculty of Technology, University of Sri Jayewardenepura',
    emails: ['upekshahansani@sjp.ac.lk'],
    phones: ['+94 11 280 2010'],
  },
  {
    name: 'Mr. H. A. Yasiru Nirmala Herath',
    role: 'Cisco Academy Contact & Secretary',
    department: 'Cisco Networking Academy Council (SL)',
    organization: 'Lecturer / Senior Network Instructor',
    emails: ['yasirunirmala@gmail.com', 'ynherath@gmail.com'],
    phones: ['+94 71 800 0849', '+94 74 380 5672'],
  },
]
