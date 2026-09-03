import { FaReact, FaYoutube, FaNodeJs, FaPython, FaAws, FaDocker, FaMicrochip} from "react-icons/fa";
import { SiNextdotjs, SiElectron, SiFramer, SiN8N, SiTailwindcss, SiJavascript, SiTypescript, SiPostgresql, SiMongodb, SiStreamlit, MdSensors} from "react-icons/si";
import { TbApi } from "react-icons/tb";
import Ubidots from "@/assets/Ubidots.png";
import Portofolio from "@/assets/Portofolio.png";
import Willify from "@/assets/Willify.png";
import Smarthub from "@/assets/Smarthub.png";
import Tableu from "@/assets/Tableu Visualitation.jpg";
import Purifier from "@/assets/AirPurifier.png";
import Graph from "@/assets/Graph.png"

// Notes : Tambahin Tag seperti "AI / ML", "IoT", "Web Development", "Mobile Development", "Desktop Development" pada setiap card project

export const projects = [
  {
    slug: "air-purifier",
    title: "Portable Automatic Air Purifier",
    subtitle: "IoT Based Portable Air Purifier using Ubidots and Streamlit Platform for Real-time Monitoring.",
    thumbnail: Purifier,
    overview:"This project is an AI-based and IoT-based Portable Automatic Air Purifier was created with my team for the Samsung Innovation Campus competition, where my role focused on the IoT and database components. The device uses sensors to send real-time data to the Ubidots IoT platform for live monitoring, while historical data is stored in a MongoDB database for long-term analysis. All data is visualized on an interactive Streamlit web dashboard, enabling users to monitor air quality.",
    problem: "Traditional air purifiers often suffer from slow response times and limited functionality, leading to high energy consumption and poor user experience.",
    solution: "By leveraging ESP32 Microcontroller for device control and MongoDB for data storage, we optimized the air purifier's performance and enabled real-time monitoring.",
    features: [
      "Real-time Air Quality Monitoring",
      "Historical Data Analysis",
      "Automatic Operation Mode"
    ],
    howItWorks: [
      { step: 1, title: "Data Collection", desc: "The ESP32 Microcontroller collects real-time data from various sensors." },
      { step: 2, title: "Data Storage", desc: "Data is sent to the Ubidots IoT platform for live monitoring and MongoDB for long-term analysis." },
      { step: 3, title: "Visualization", desc: "The Streamlit web dashboard visualizes the data"}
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
      "Song and chord link library",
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
    ],

    demoLink: "#",

    githubLink: "https://github.com/4CeL/Portofolio",
  }
  ,
  {
    slug: "netflix-analysis",
    title: "Netflix Data Analysis",
    subtitle: "Analyzing Netflix Data with Python and Tableau.",
    thumbnail: Tableu,
    overview: "This project presents an in-depth analysis of the Netflix content catalog, starting with the pre-processing of raw data using Python to ensure data cleanliness and consistency. Subsequently, the cleaned data is visualized using Tableau to uncover various insights, such as content growth trends, the distribution of dominant genres, and the global mapping of film and TV show production.",
    problem: "Netflix's large content catalog contains various attributes such as release dates, genres, countries, and content types. Without proper analysis and visualization, it can be difficult to identify meaningful trends and understand how Netflix's content has evolved over time.",
    solution: "Cleaned and analyzed the Netflix dataset using Python in Google Colab, then transformed the findings into interactive Tableau visualizations to explore content growth, genre distribution, production countries, and the relationship between movies and TV shows.",
    features: [ 
      "Data cleaning and preprocessing with Python", 
      "Exploratory data analysis", 
      "Content growth trend analysis", 
      "Genre and content type distribution", 
      "Global production country analysis", 
      "Interactive Tableau dashboard" 
    ],
    howItWorks: [ 
      { step: 1, 
        title: "Prepare", 
        desc: "Imported and cleaned the raw Netflix dataset using Python in Google Colab, including handling missing values and preparing data for analysis." 
      }, 
      { step: 2, 
        title: "Analyze", 
        desc: "Performed exploratory data analysis to identify trends in content types, release years, genres, ratings, and production countries." 
      }, 
      { step: 3, 
        title: "Visualize", 
        desc: "Built interactive Tableau visualizations and dashboards to present the analysis and make key insights easier to understand." 
      } 
    ],
    contribution: "I performed the complete data analysis workflow, from data cleaning and exploratory analysis in Python",
    challenges: "One of the main challenges was handling incomplete and inconsistent data, particularly missing values across multiple attributes. The dataset also contained complex categorical information such as multiple genres and production countries, which required careful preprocessing before visualization.",
    stack: [
      { name: "Python", icon: FaPython }
    ],
    demoLink: "#",
    githubLink: "#"
  },
  {
    slug: "flood-analysis",
    title: "Flood Analysis",
    subtitle: "Analyzing flood in Indonesia using Tableau.",
    thumbnail: Graph,
    overview: "For a Big Data Processing group project, me and my group developed a predictive flood analysis model using a large-scale environmental dataset from kaggle. We implemented and compared two machine learning algorithms, Random Forest and Logistic Regression, to accurately forecast flood occurrences and identify the most significant contributing factors.",
    problem: "Jakarta is highly vulnerable to flooding due to factors such as rainfall, water levels, and geographical conditions. Understanding historical patterns and identifying factors associated with flood events can help provide better insights for monitoring and prediction.",
    solution: "Analyzed historical flood-related data using Python and developed multiple machine learning models to evaluate both numerical flood levels and flood occurrence. Linear Regression was used to analyze continuous flood levels, while Logistic Regression and Random Forest were applied to classify flood conditions and compare predictive performance.",
    features: [ 
      "Flood data preprocessing and cleaning", 
      "Exploratory data analysis", 
      "Flood level trend analysis", 
      "Linear Regression modeling", 
      "Logistic Regression classification", 
      "Random Forest classification", 
      "Model performance comparison" 
    ],
    howItWorks: [ 
      { step: 1, 
        title: "Prepare", 
        desc: "Collected, cleaned, and prepared historical flood-related data using Python in Google Colab." 
      }, 
      { step: 2, 
        title: "Analyze", 
        desc: "Performed exploratory data analysis to identify patterns, trends, and relationships between variables related to flooding." 
      }, 
      { step: 3, 
        title: "Predict", 
        desc: "Built and evaluated Linear Regression, Logistic Regression, and Random Forest models to analyze and predict flood conditions." 
      } 
    ],
    contribution: "I performed the complete data analysis and machine learning workflow, including data preprocessing, exploratory analysis, model development, evaluation, and interpretation using Python in Google Colab.",
    challenges: "One of the main challenges was determining which variables were most relevant for predicting flood conditions and comparing different machine learning approaches. Each model also required different evaluation methods depending on whether the target represented a continuous flood level or a categorical flood condition.",
    stack: [
      { name: "Python", icon: FaPython }
    ],
    demoLink: "#",
    githubLink: "#"
  },
  {
    slug: "willify",
    title: "Willify",
    subtitle: "Secure and seamless asset management.",
    thumbnail: Willify,
    overview: "Willify is a responsive web application I developed as an individual project for my Human-Computer Interaction class, designed to provide an interface for discovering music and viewing lyrics. I managed the entire project lifecycle, from initial UI/UX design to front-end development.",
    problem: "Managing traditional banking and crypto assets usually requires separate applications, making it difficult to track total net worth and transfer funds between the two ecosystems.",
    solution: "Built a secure, unified wallet that interfaces with both traditional banking APIs (Plaid) and blockchain networks for real-time asset management and swaps.",
    features: [ 
      "Flood data preprocessing and cleaning", 
      "Exploratory data analysis", 
      "Flood level trend analysis", 
      "Linear Regression modeling", 
      "Logistic Regression classification", 
      "Random Forest classification", 
      "Model performance comparison" ],
    howItWorks: [ 
      { step: 1, 
        title: "Prepare", 
        desc: "Collected, cleaned, and prepared historical flood-related data using Python in Google Colab." 
      }, 
      { step: 2, 
        title: "Analyze", 
        desc: "Performed exploratory data analysis to identify patterns, trends, and relationships between variables related to flooding." 
      }, 
      { step: 3, 
        title: "Predict", 
        desc: "Built and evaluated Linear Regression, Logistic Regression, and Random Forest models to analyze and predict flood conditions." 
      } 
    ],
    contribution: "I performed the complete data analysis and machine learning workflow, including data preprocessing, exploratory analysis, model development, evaluation, and interpretation using Python in Google Colab.", 
    challenges: "One of the main challenges was determining which variables were most relevant for predicting flood conditions and comparing different machine learning approaches. Each model also required different evaluation methods depending on whether the target represented a continuous flood level or a categorical flood condition.",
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
