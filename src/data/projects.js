import { FaReact, FaNodeJs, FaPython, FaAws, FaDocker, FaMicrochip } from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss, SiTypescript, SiPostgresql, SiMongodb, SiStreamlit, MdSensors} from "react-icons/si";
import {CiMicrochip} from "react-icons/ci";
import Ubidots from "@/assets/Ubidots.png";

export const projects = [
  {
    slug: "air-purifier",
    title: "Portable Automatic Air Purifier",
    subtitle: "IoT Based Portable Air Purifier using Ubidots and Streamlit Platform for Real-time Monitoring.",
    thumbnail: Ubidots,
    overview:"This project is an AI-based and IoT-based Portable Automatic Air Purifier was created with my team for the Samsung Innovation Campus competition, where my role focused on the IoT and database components. The device uses sensors to send real-time data to the Ubidots IoT platform for live monitoring, while historical data is stored in a MongoDB database for long-term analysis. All data is visualized on an interactive Streamlit web dashboard, enabling users to monitor air quality and control the device remotely.",
    problem: "Traditional air purifiers often suffer from slow response times and limited functionality, leading to high energy consumption and poor user experience.",
    solution: "By leveraging ESP32 Microcontroller for device control and MongoDB for data storage, we optimized the air purifier's performance and enabled real-time monitoring and control through a web dashboard.",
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
      { name: "Micorcontroler", icon: FaMicrochip },
    ],
    demoLink: "#",
    githubLink: "#",
  },
  {
    slug: "smarthub",
    title: "Smart Hub",
    subtitle: "Intelligent messaging powered by machine learning.",
    thumbnail: Ubidots,
    overview: "A real-time messaging platform that incorporates AI to help users draft messages, translate languages on the fly, and summarize long conversations.",
    problem: "In global teams, language barriers and information overload in chat channels reduce productivity.",
    solution: "Integrated a fine-tuned LLM that provides instant translation and smart summaries directly within the chat interface.",
    features: [
      "Real-time bidirectional messaging",
      "On-the-fly language translation",
      "Thread summarization",
      "End-to-end encryption"
    ],
    howItWorks: [
      { step: 1, title: "Connect", desc: "Users connect via WebSocket for real-time data." },
      { step: 2, title: "Message", desc: "Text is sent and optionally routed through the AI model." },
      { step: 3, title: "Receive", desc: "The recipient instantly gets the translated or summarized output." }
    ],
    contribution: "I built the entire WebSocket infrastructure and integrated the external AI APIs.",
    challenges: "Maintaining low latency while waiting for AI responses was tricky. We solved this by using optimistic UI updates and streaming the AI responses chunk-by-chunk.",
    stack: [
      { name: "React", icon: FaReact },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Python", icon: FaPython },
      { name: "MongoDB", icon: SiMongodb }
    ],
    demoLink: "#",
    githubLink: "#",
  },
  {
    slug: "portofolio",
    title: "Portofolio Website",
    subtitle: "Centralized monitoring for cloud infrastructure.",
    thumbnail: Ubidots,
    overview: "A unified dashboard that aggregates metrics, logs, and billing information from multiple cloud providers (AWS, GCP, Azure) into a single pane of glass.",
    problem: "DevOps teams struggle to monitor spending and resource usage when infrastructure is spread across multiple cloud providers.",
    solution: "Created a centralized API gateway that normalizes data from different clouds and visualizes it through intuitive, interactive charts.",
    features: [
      "Multi-cloud support",
      "Customizable alert thresholds",
      "Predictive billing analytics",
      "Automated resource scaling"
    ],
    howItWorks: [
      { step: 1, title: "Ingest", desc: "Data is pulled continuously from cloud APIs." },
      { step: 2, title: "Process", desc: "A microservice normalizes the data format." },
      { step: 3, title: "Visualize", desc: "The frontend renders the data using advanced charting libraries." }
    ],
    contribution: "Developed the data aggregation pipeline and the automated scaling triggers using AWS Lambda.",
    challenges: "API rate limiting from cloud providers caused gaps in data. I implemented an intelligent backoff and queueing system to ensure consistent data retrieval.",
    stack: [
      { name: "AWS", icon: FaAws },
      { name: "Docker", icon: FaDocker },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Tailwind CSS", icon: SiTailwindcss }
    ],
    demoLink: "#",
    githubLink: "#",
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
