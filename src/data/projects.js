import { FaReact, FaYoutube, FaNodeJs, FaPython, FaAws, FaDocker, FaMicrochip } from "react-icons/fa";
import { SiNextdotjs, SiElectron, SiFramer, SiN8N, SiTailwindcss, SiJavascript, SiTypescript, SiPostgresql, SiMongodb, SiStreamlit, MdSensors} from "react-icons/si";
import { TbApi } from "react-icons/tb";
import Ubidots from "@/assets/Ubidots.png";
import Portofolio from "@/assets/Portofolio.png";
import Willify from "@/assets/Willify.png";
import Smarthub from "@/assets/Smarthub.png";

// Notes : Tambahin Tag seperti "AI / ML", "IoT", "Web Development", "Mobile Development", "Desktop Development" pada setiap card project

export const projects = [
  {
    slug: "air-purifier",
    title: "Portable Automatic Air Purifier",
    subtitle: "IoT Based Portable Air Purifier using Ubidots and Streamlit Platform for Real-time Monitoring.",
    thumbnail: Ubidots,
    overview:"This project is an AI-based and IoT-based Portable Automatic Air Purifier was created with my team for the Samsung Innovation Campus competition, where my role focused on the IoT and database components. The device uses sensors to send real-time data to the Ubidots IoT platform for live monitoring, while historical data is stored in a MongoDB database for long-term analysis. All data is visualized on an interactive Streamlit web dashboard, enabling users to monitor air quality.",
    problem: "Traditional air purifiers often suffer from slow response times and limited functionality, leading to high energy consumption and poor user experience.",
    solution: "By leveraging ESP32 Microcontroller for device control and MongoDB for data storage, we optimized the air purifier's performance and enabled real-time monitoring.",
    features: [
      "Real-time Air Quality Monitoring",
      "Dynamic Fan Speed Control",
      "Historical Data Analysis",
      "Automatic Operation Mode"
    ],
    howItWorks: [
      { step: 1, title: "Data Collection", desc: "The ESP32 Microcontroller collects real-time data from various sensors." },
      { step: 2, title: "Data Storage", desc: "Data is sent to the Ubidots IoT platform for live monitoring and MongoDB for long-term analysis." },
      { step: 3, title: "Visualization", desc: "The Streamlit web dashboard visualizes the data and enables remote control of the device." }
    ],
    contribution: "In this project, I was responsible for the IoT and backend development, where I designed the ESP32 Microcontroller programming, integrated the Ubidots IoT platform, and implemented the MongoDB database for data storage.",
    challenges: "Ensuring seamless real-time data flow between the ESP32 Microcontroller, Ubidots IoT platform, and MongoDB database while maintaining data integrity and security was a major hurdle. We implemented a Redis caching layer to handle the spike in read requests without crashing the database.",
    stack: [
      { name: "Python", icon: FaPython },
      { name: "MongoDB", icon: SiMongodb },
      { name: "Streamlit", icon: SiStreamlit },
      { name: "Microcontroler", icon: FaMicrochip },
    ],
    demoLink: "#",
    githubLink: "#",
  },
  {
    slug: "smarthub",
    title: "SmartHub",
    subtitle:"A centralized platform for livestream scheduling, content management, and workflow automation.",
    thumbnail: Smarthub,
    overview:"SmartHub is a centralized digital platform that brings together livestream scheduling, song and chord management, AI-powered content generation, and content automation into a single workspace. The platform integrates services such as Canva, YouTube, Google Drive, and n8n to simplify and automate recurring content workflows.",
    problem:"Managing livestreams and digital content across multiple platforms can involve repetitive manual tasks, scattered information, and switching between different tools. This makes it difficult to manage schedules, content assets, and supporting materials efficiently from a single place.",
    solution:"SmartHub provides a centralized workspace that combines livestream scheduling, song and chord data, AI-powered teaching material generation, and automated content workflows. By connecting external services through APIs and n8n automation, repetitive processes can be streamlined while keeping related information within one platform.",
    features: [
      "Livestream scheduling and management",
      "Song and chord library",
      "AI-powered teaching material generation",
      "Automated content and asset workflow",
      "n8n workflow automation",
      "Electron-based desktop application"
    ],
    howItWorks: [
      {
        step: 1,
        title: "Manage",
        desc:
          "Users manage livestream schedules, song and chord data, and other content through the SmartHub interface."
      },
      {
        step: 2,
        title: "Connect",
        desc:
          "SmartHub connects with external services such as Canva, YouTube, Google Drive, and n8n to exchange data and automate workflows."
      },
      {
        step: 3,
        title: "Automate",
        desc:
          "n8n workflows handle repetitive processes such as content processing, asset management, and integrations between different services."
      },
      {
        step: 4,
        title: "Deliver",
        desc:
          "Processed content and scheduled activities are delivered to the appropriate platforms and storage services."
      }
    ],
    contribution:"I contributed to the development of SmartHub across the frontend, application integration, workflow automation, and desktop application packaging. I worked on the user interface, integrated external services and APIs, developed n8n automation workflows, handled application logic and debugging, and packaged the application into a Windows desktop application using Electron.",
    challenges:"One of the main challenges was coordinating multiple external services and local applications into a single workflow. The system involved Next.js, Electron, n8n, Docker, Canva, YouTube, and Google Drive, each with different integration requirements. The solution was to separate application responsibilities and use n8n as the automation layer for workflows that involved multiple external services.",
    stack: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "React", icon: FaReact },
      { name: "Electron", icon: SiElectron },
      { name: "n8n", icon: SiN8N },
      { name: "Docker", icon: FaDocker },
      { name: "Canva / Youtube / Drive API", icon: TbApi },
    ],

    demoLink: "#",

    githubLink: "https://github.com/4CeL/SmartHub", 
  },
  {
    slug: "portofolio",
    title: "Personal Portofolio Website",
    subtitle: "A modern and interactive portfolio website to showcase my projects, skills, and experience.",
    thumbnail: Portofolio,
    overview:"A personal portfolio website designed to showcase my projects, technical skills, experience, and achievements in a clean and interactive interface. The website provides detailed information about each project, including the problem, solution, features, development process, challenges, and technologies used.",
    problem:"A traditional portfolio often provides only a brief overview of projects, making it difficult for visitors to understand the actual development process, technical challenges, and my contribution to each project.",
    solution:"Built an interactive portfolio website with dedicated project detail pages that present each project in a structured and engaging way. The website combines responsive layouts, smooth animations, technology icons, and detailed project explanations to provide a better overview of my technical experience.",
    features: [
      "Responsive design for desktop and mobile devices",
      "Interactive project showcase",
      "Detailed project information pages",
      "Project filtering and navigation",
      "Smooth page and component animations",
      "Technology and skills showcase",
      "Modern and minimal user interface"
    ],

    howItWorks: [
      {
        step: 1,
        title: "Explore",
        desc: "Visitors can browse the portfolio and explore the projects displayed on the website."
      },
      {
        step: 2,
        title: "Discover",
        desc: "Each project provides detailed information about its background, problem, solution, features, and development challenges."
      },
      {
        step: 3,
        title: "Learn",
        desc: "Visitors can review the technologies used, my contribution, and the development process behind each project."
      }
    ],
    contribution:"Designed and developed the portfolio website from the frontend structure to the interactive project detail pages. I implemented the responsive UI, reusable components, animations, project data structure, navigation, and technology stack showcase.",
    challenges:"One of the main challenges was designing a portfolio that could present detailed technical information without making the interface feel overwhelming. I solved this by organizing project information into structured sections, using reusable components, responsive layouts, and subtle animations to improve the overall user experience.",
    stack: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "React", icon: FaReact },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Framer Motion", icon: SiFramer },
      { name: "JavaScript", icon: SiJavascript }
    ],

    demoLink: "#",

    githubLink: "https://github.com/4CeL/Portofolio",
  }
  ,
  {
    slug: "netflix-analysis",
    title: "Netflix Data Analysis",
    subtitle: "A central control panel for all your smart devices.",
    thumbnail: Ubidots,
    overview: "This IoT Hub connects and manages various smart home devices from different manufacturers, providing a unified interface for automation and monitoring.",
    problem: "Users with multiple smart devices often have to juggle different apps to control them, leading to a fragmented user experience.",
    solution: "Developed a centralized hub using Node.js and WebSockets that communicates with different IoT protocols (Zigbee, Z-Wave, Wi-Fi) and exposes them through a single React-based dashboard.",
    features: [
      "Cross-protocol device integration",
      "Customizable automation rules",
      "Real-time energy consumption monitoring",
      "Voice assistant integration"
    ],
    howItWorks: [
      { step: 1, title: "Discover", desc: "The hub automatically scans the local network for compatible smart devices." },
      { step: 2, title: "Connect", desc: "Devices are paired securely and assigned to virtual rooms." },
      { step: 3, title: "Automate", desc: "Users create custom 'if this then that' routines." }
    ],
    contribution: "I built the frontend dashboard using React and Tailwind CSS, focusing on an intuitive drag-and-drop interface for creating automation rules.",
    challenges: "Ensuring real-time status updates across dozens of devices simultaneously was challenging. I optimized the WebSocket state management to batch updates and prevent UI freezing.",
    stack: [
      { name: "React", icon: FaReact },
      { name: "Node.js", icon: FaNodeJs },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "TypeScript", icon: SiTypescript }
    ],
    demoLink: "#",
    githubLink: "#"
  },
  {
    slug: "flood-analysis",
    title: "Flood Analysis",
    subtitle: "Your daily companion for fitness and nutrition.",
    thumbnail: Ubidots,
    overview: "A comprehensive health tracking application that logs workouts, monitors dietary intake, and provides actionable insights based on user goals.",
    problem: "Many health apps either focus solely on fitness or solely on nutrition, requiring users to manage multiple apps to get a holistic view of their health.",
    solution: "Created an all-in-one platform that seamlessly integrates diet tracking with workout logging, using machine learning to suggest personalized meal plans.",
    features: [
      "Calorie and macro tracking",
      "Custom workout plan generation",
      "Integration with Apple Health and Google Fit",
      "Progress visualization charts"
    ],
    howItWorks: [
      { step: 1, title: "Set Goals", desc: "Users input their body metrics and fitness objectives." },
      { step: 2, title: "Log Activity", desc: "Daily meals and exercises are logged via search or barcode scanning." },
      { step: 3, title: "Analyze", desc: "The app generates weekly reports and adjusts recommendations." }
    ],
    contribution: "I designed the PostgreSQL database schema and developed the REST API to handle the complex relational data of foods, workouts, and user logs.",
    challenges: "Searching through a massive database of food items quickly was a bottleneck. I implemented a search index using PostgreSQL full-text search to reduce query times to under 50ms.",
    stack: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Python", icon: FaPython },
      { name: "Tailwind CSS", icon: SiTailwindcss }
    ],
    demoLink: "#",
    githubLink: "#"
  },
  {
    slug: "willify",
    title: "Willify",
    subtitle: "Secure and seamless asset management.",
    thumbnail: Willify,
    overview: "A secure digital wallet application that allows users to manage both traditional fiat currencies and various cryptocurrencies in a single unified portfolio.",
    problem: "Managing traditional banking and crypto assets usually requires separate applications, making it difficult to track total net worth and transfer funds between the two ecosystems.",
    solution: "Built a secure, unified wallet that interfaces with both traditional banking APIs (Plaid) and blockchain networks for real-time asset management and swaps.",
    features: [
      "Unified portfolio dashboard",
      "Instant fiat-to-crypto swaps",
      "Biometric authentication",
      "Automated tax reporting generation"
    ],
    howItWorks: [
      { step: 1, title: "Link", desc: "Users link their bank accounts and crypto wallets securely." },
      { step: 2, title: "Manage", desc: "View all balances and historical performance on one screen." },
      { step: 3, title: "Transact", desc: "Send, receive, or swap assets with a few taps." }
    ],
    contribution: "I was responsible for implementing the secure authentication flow and integrating the blockchain APIs to fetch real-time wallet balances.",
    challenges: "Handling the high volatility of crypto prices required highly responsive UI updates. I utilized WebSockets for live price feeds and implemented strict data validation to prevent transaction errors during rapid price swings.",
    stack: [
      { name: "React", icon: FaReact },
      { name: "Node.js", icon: FaNodeJs },
      { name: "MongoDB", icon: SiMongodb },
      { name: "AWS", icon: FaAws }
    ],
    demoLink: "#",
    githubLink: "#"
  },
  {
    slug: "task-management",
    title: "Task Management Application",
    subtitle: "Secure and seamless asset management.",
    thumbnail: Ubidots,
    overview: "A secure digital wallet application that allows users to manage both traditional fiat currencies and various cryptocurrencies in a single unified portfolio.",
    problem: "Managing traditional banking and crypto assets usually requires separate applications, making it difficult to track total net worth and transfer funds between the two ecosystems.",
    solution: "Built a secure, unified wallet that interfaces with both traditional banking APIs (Plaid) and blockchain networks for real-time asset management and swaps.",
    features: [
      "Unified portfolio dashboard",
      "Instant fiat-to-crypto swaps",
      "Biometric authentication",
      "Automated tax reporting generation"
    ],
    howItWorks: [
      { step: 1, title: "Link", desc: "Users link their bank accounts and crypto wallets securely." },
      { step: 2, title: "Manage", desc: "View all balances and historical performance on one screen." },
      { step: 3, title: "Transact", desc: "Send, receive, or swap assets with a few taps." }
    ],
    contribution: "I was responsible for implementing the secure authentication flow and integrating the blockchain APIs to fetch real-time wallet balances.",
    challenges: "Handling the high volatility of crypto prices required highly responsive UI updates. I utilized WebSockets for live price feeds and implemented strict data validation to prevent transaction errors during rapid price swings.",
    stack: [
      { name: "React", icon: FaReact },
      { name: "Node.js", icon: FaNodeJs },
      { name: "MongoDB", icon: SiMongodb },
      { name: "AWS", icon: FaAws }
    ],
    demoLink: "#",
    githubLink: "#"
  },
  {
    slug: "edunext",
    title: "EDUNEXT",
    subtitle: "Secure and seamless asset management.",
    thumbnail: Ubidots,
    overview: "A secure digital wallet application that allows users to manage both traditional fiat currencies and various cryptocurrencies in a single unified portfolio.",
    problem: "Managing traditional banking and crypto assets usually requires separate applications, making it difficult to track total net worth and transfer funds between the two ecosystems.",
    solution: "Built a secure, unified wallet that interfaces with both traditional banking APIs (Plaid) and blockchain networks for real-time asset management and swaps.",
    features: [
      "Unified portfolio dashboard",
      "Instant fiat-to-crypto swaps",
      "Biometric authentication",
      "Automated tax reporting generation"
    ],
    howItWorks: [
      { step: 1, title: "Link", desc: "Users link their bank accounts and crypto wallets securely." },
      { step: 2, title: "Manage", desc: "View all balances and historical performance on one screen." },
      { step: 3, title: "Transact", desc: "Send, receive, or swap assets with a few taps." }
    ],
    contribution: "I was responsible for implementing the secure authentication flow and integrating the blockchain APIs to fetch real-time wallet balances.",
    challenges: "Handling the high volatility of crypto prices required highly responsive UI updates. I utilized WebSockets for live price feeds and implemented strict data validation to prevent transaction errors during rapid price swings.",
    stack: [
      { name: "React", icon: FaReact },
      { name: "Node.js", icon: FaNodeJs },
      { name: "MongoDB", icon: SiMongodb },
      { name: "AWS", icon: FaAws }
    ],
    demoLink: "#",
    githubLink: "#"
  },
  {
    slug: "nibble",
    title: "Nibble",
    subtitle: "Secure and seamless asset management.",
    thumbnail: Ubidots,
    overview: "A secure digital wallet application that allows users to manage both traditional fiat currencies and various cryptocurrencies in a single unified portfolio.",
    problem: "Managing traditional banking and crypto assets usually requires separate applications, making it difficult to track total net worth and transfer funds between the two ecosystems.",
    solution: "Built a secure, unified wallet that interfaces with both traditional banking APIs (Plaid) and blockchain networks for real-time asset management and swaps.",
    features: [
      "Unified portfolio dashboard",
      "Instant fiat-to-crypto swaps",
      "Biometric authentication",
      "Automated tax reporting generation"
    ],
    howItWorks: [
      { step: 1, title: "Link", desc: "Users link their bank accounts and crypto wallets securely." },
      { step: 2, title: "Manage", desc: "View all balances and historical performance on one screen." },
      { step: 3, title: "Transact", desc: "Send, receive, or swap assets with a few taps." }
    ],
    contribution: "I was responsible for implementing the secure authentication flow and integrating the blockchain APIs to fetch real-time wallet balances.",
    challenges: "Handling the high volatility of crypto prices required highly responsive UI updates. I utilized WebSockets for live price feeds and implemented strict data validation to prevent transaction errors during rapid price swings.",
    stack: [
      { name: "React", icon: FaReact },
      { name: "Node.js", icon: FaNodeJs },
      { name: "MongoDB", icon: SiMongodb },
      { name: "AWS", icon: FaAws }
    ],
    demoLink: "#",
    githubLink: "#"
  }
];
