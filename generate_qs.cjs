const fs = require('fs');

const az104_data = [
  { name: "Virtual Machines", desc: "providing IaaS compute capabilities", category: "Deploy and manage Azure compute resources" },
  { name: "App Service", desc: "hosting web applications in a fully managed PaaS environment", category: "Deploy and manage Azure compute resources" },
  { name: "Azure Kubernetes Service (AKS)", desc: "deploying and managing containerized applications using managed Kubernetes", category: "Deploy and manage Azure compute resources" },
  { name: "Azure Container Instances (ACI)", desc: "running containers without managing servers", category: "Deploy and manage Azure compute resources" },
  { name: "Virtual Network (VNet)", desc: "creating a private network in Azure", category: "Configure and manage virtual networking" },
  { name: "VNet Peering", desc: "connecting two Virtual Networks directly over the Microsoft backbone", category: "Configure and manage virtual networking" },
  { name: "VPN Gateway", desc: "establishing a Site-to-Site VPN connection to on-premises networks", category: "Configure and manage virtual networking" },
  { name: "ExpressRoute", desc: "providing a dedicated, private connection to Azure that does not go over the public internet", category: "Configure and manage virtual networking" },
  { name: "Azure Load Balancer", desc: "distributing inbound traffic at Layer 4 (TCP/UDP)", category: "Configure and manage virtual networking" },
  { name: "Application Gateway", desc: "providing Layer 7 load balancing and web application firewall (WAF) capabilities", category: "Configure and manage virtual networking" },
  { name: "Azure Front Door", desc: "providing global Layer 7 load balancing and content delivery", category: "Configure and manage virtual networking" },
  { name: "Traffic Manager", desc: "routing traffic globally based on DNS", category: "Configure and manage virtual networking" },
  { name: "Blob Storage", desc: "storing massive amounts of unstructured object data", category: "Implement and manage storage" },
  { name: "Azure Files", desc: "providing fully managed file shares accessible via SMB or NFS", category: "Implement and manage storage" },
  { name: "Azure Backup", desc: "backing up and restoring Virtual Machines and files", category: "Implement and manage storage" },
  { name: "Azure Site Recovery", desc: "providing disaster recovery and business continuity by replicating workloads", category: "Implement and manage storage" },
  { name: "Microsoft Entra ID", desc: "providing cloud-based identity and access management", category: "Manage Azure identities and governance" },
  { name: "Conditional Access", desc: "enforcing access controls based on identity, location, and device state", category: "Manage Azure identities and governance" },
  { name: "Role-Based Access Control (RBAC)", desc: "managing who has access to Azure resources and what they can do", category: "Manage Azure identities and governance" },
  { name: "Azure Policy", desc: "enforcing organizational standards and assessing compliance at scale", category: "Manage Azure identities and governance" },
  { name: "Resource Groups", desc: "acting as a logical container for Azure resources", category: "Manage Azure identities and governance" },
  { name: "ARM templates", desc: "deploying infrastructure as code using JSON format", category: "Deploy and manage Azure compute resources" },
  { name: "Azure Monitor", desc: "collecting, analyzing, and acting on telemetry data", category: "Monitor and maintain Azure resources" },
  { name: "Log Analytics", desc: "querying and analyzing log data collected by Azure Monitor", category: "Monitor and maintain Azure resources" },
  { name: "Network Security Groups (NSG)", desc: "filtering network traffic to and from Azure resources", category: "Configure and manage virtual networking" },
  { name: "Application Security Groups (ASG)", desc: "grouping virtual machines to simplify NSG rule management", category: "Configure and manage virtual networking" },
  { name: "Azure Bastion", desc: "providing secure and seamless RDP/SSH connectivity to VMs directly from the Azure portal", category: "Configure and manage virtual networking" },
  { name: "Azure Firewall", desc: "providing managed, cloud-based network security to protect VNet resources", category: "Configure and manage virtual networking" },
  { name: "Azure Key Vault", desc: "securely storing and accessing secrets, keys, and certificates", category: "Manage Azure identities and governance" },
  { name: "Azure File Sync", desc: "centralizing file shares in Azure while keeping local access fast", category: "Implement and manage storage" },
  { name: "Azure Import/Export", desc: "transferring large amounts of data to Azure using physical disk drives", category: "Implement and manage storage" },
  { name: "Azure Data Box", desc: "transferring massive amounts of data to Azure using a Microsoft-provided appliance", category: "Implement and manage storage" },
  { name: "Azure Virtual Desktop", desc: "delivering a desktop and app virtualization service running on the cloud", category: "Deploy and manage Azure compute resources" },
  { name: "Azure Automation", desc: "automating frequent, time-consuming, and error-prone cloud management tasks", category: "Monitor and maintain Azure resources" }
];

const ai900_data = [
  { name: "Machine Learning", desc: "teaching a computer model to make predictions or decisions from data", category: "Describe fundamental principles of machine learning on Azure" },
  { name: "Supervised Learning", desc: "training a model using labeled data", category: "Describe fundamental principles of machine learning on Azure" },
  { name: "Unsupervised Learning", desc: "training a model to find patterns in unlabeled data", category: "Describe fundamental principles of machine learning on Azure" },
  { name: "Regression", desc: "predicting a continuous numeric value", category: "Describe fundamental principles of machine learning on Azure" },
  { name: "Classification", desc: "predicting a category or class label for an item", category: "Describe fundamental principles of machine learning on Azure" },
  { name: "Clustering", desc: "grouping similar items together without prior labels", category: "Describe fundamental principles of machine learning on Azure" },
  { name: "Anomaly Detection", desc: "identifying unusual patterns or events in data", category: "Describe Artificial Intelligence workloads and considerations" },
  { name: "Computer Vision", desc: "processing and analyzing images and video", category: "Describe features of computer vision workloads on Azure" },
  { name: "Image Classification", desc: "categorizing an entire image into a specific class", category: "Describe features of computer vision workloads on Azure" },
  { name: "Object Detection", desc: "finding and drawing bounding boxes around specific objects in an image", category: "Describe features of computer vision workloads on Azure" },
  { name: "Semantic Segmentation", desc: "classifying each individual pixel in an image to a specific class", category: "Describe features of computer vision workloads on Azure" },
  { name: "Optical Character Recognition (OCR)", desc: "extracting printed or handwritten text from images", category: "Describe features of computer vision workloads on Azure" },
  { name: "Facial Recognition", desc: "identifying or verifying individuals from their faces", category: "Describe features of computer vision workloads on Azure" },
  { name: "Natural Language Processing (NLP)", desc: "processing and analyzing human language text or speech", category: "Describe features of Natural Language Processing (NLP) workloads on Azure" },
  { name: "Key Phrase Extraction", desc: "identifying the main concepts or talking points in a text", category: "Describe features of Natural Language Processing (NLP) workloads on Azure" },
  { name: "Sentiment Analysis", desc: "determining whether text has a positive, negative, or neutral tone", category: "Describe features of Natural Language Processing (NLP) workloads on Azure" },
  { name: "Named Entity Recognition (NER)", desc: "identifying people, places, organizations, and other entities in text", category: "Describe features of Natural Language Processing (NLP) workloads on Azure" },
  { name: "Language Detection", desc: "identifying the language in which a text is written", category: "Describe features of Natural Language Processing (NLP) workloads on Azure" },
  { name: "Text Translation", desc: "translating text from one language to another", category: "Describe features of Natural Language Processing (NLP) workloads on Azure" },
  { name: "Speech Recognition", desc: "converting spoken audio into text", category: "Describe features of Natural Language Processing (NLP) workloads on Azure" },
  { name: "Speech Synthesis", desc: "converting text into spoken audio", category: "Describe features of Natural Language Processing (NLP) workloads on Azure" },
  { name: "Conversational AI", desc: "creating bots and virtual agents that can engage in dialogue", category: "Describe Artificial Intelligence workloads and considerations" },
  { name: "Azure Machine Learning", desc: "providing a comprehensive platform for training, deploying, and managing ML models", category: "Describe fundamental principles of machine learning on Azure" },
  { name: "Automated ML (AutoML)", desc: "automating the process of feature engineering, model selection, and hyperparameter tuning", category: "Describe fundamental principles of machine learning on Azure" },
  { name: "Azure Machine Learning Designer", desc: "providing a drag-and-drop visual interface for building ML pipelines", category: "Describe fundamental principles of machine learning on Azure" },
  { name: "Azure AI Vision", desc: "providing pre-built models for image analysis, OCR, and spatial analysis", category: "Describe features of computer vision workloads on Azure" },
  { name: "Azure AI Face", desc: "providing algorithms that detect, recognize, and analyze human faces", category: "Describe features of computer vision workloads on Azure" },
  { name: "Azure AI Language", desc: "providing pre-built models for text analysis, sentiment, and entity recognition", category: "Describe features of Natural Language Processing (NLP) workloads on Azure" },
  { name: "Azure AI Speech", desc: "providing capabilities for speech-to-text, text-to-speech, and speech translation", category: "Describe features of Natural Language Processing (NLP) workloads on Azure" },
  { name: "Azure AI Search", desc: "providing a cloud search service with built-in AI capabilities for information retrieval", category: "Describe features of Natural Language Processing (NLP) workloads on Azure" },
  { name: "Azure OpenAI", desc: "providing access to advanced generative AI models like GPT-4", category: "Describe features of generative AI workloads on Azure" },
  { name: "Fairness", desc: "ensuring AI systems treat all people equally and do not exhibit bias", category: "Describe Artificial Intelligence workloads and considerations" },
  { name: "Reliability and Safety", desc: "ensuring AI systems perform as expected under various conditions", category: "Describe Artificial Intelligence workloads and considerations" },
  { name: "Privacy and Security", desc: "ensuring AI systems protect user data and maintain confidentiality", category: "Describe Artificial Intelligence workloads and considerations" },
  { name: "Inclusiveness", desc: "ensuring AI systems empower everyone and engage people of all abilities", category: "Describe Artificial Intelligence workloads and considerations" },
  { name: "Transparency", desc: "ensuring users understand how the AI system makes decisions", category: "Describe Artificial Intelligence workloads and considerations" },
  { name: "Accountability", desc: "ensuring humans remain responsible for the outcomes of AI systems", category: "Describe Artificial Intelligence workloads and considerations" }
];

function shuffle(array) {
  let currentIndex = array.length,  randomIndex;
  while (currentIndex != 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
  }
  return array;
}

function generateQuestions(data, totalCount) {
  const questions = [];
  let id = 1;
  
  // Type 1: Which service is used for X?
  for (let i = 0; i < data.length; i++) {
    const item = data[i];
    const others = shuffle(data.filter(d => d.name !== item.name)).slice(0, 3);
    const options = shuffle([item, ...others]);
    
    questions.push({
      id: id++,
      category: item.category,
      question: `Which of the following is responsible for ${item.desc}?`,
      options: options.map(o => ({
        text: o.name,
        rationale: o.name === item.name ? `Correct. ${item.name} is used for ${item.desc}.` : `Incorrect. ${o.name} is used for ${o.desc}.`,
        isCorrect: o.name === item.name
      }))
    });
  }
  
  // Type 2: What is the purpose of X?
  for (let i = 0; i < data.length; i++) {
    const item = data[i];
    const others = shuffle(data.filter(d => d.name !== item.name)).slice(0, 3);
    const options = shuffle([item, ...others]);
    
    questions.push({
      id: id++,
      category: item.category,
      question: `What is the primary purpose of ${item.name}?`,
      options: options.map(o => ({
        text: o.desc.charAt(0).toUpperCase() + o.desc.slice(1),
        rationale: o.name === item.name ? `Correct. ${item.name} is used for ${item.desc}.` : `Incorrect. This describes ${o.name}.`,
        isCorrect: o.name === item.name
      }))
    });
  }
  
  // Type 3: Scenario based
  for (let i = 0; i < data.length; i++) {
    const item = data[i];
    const others = shuffle(data.filter(d => d.name !== item.name)).slice(0, 3);
    const options = shuffle([item, ...others]);
    
    questions.push({
      id: id++,
      category: item.category,
      question: `Your company needs a solution for ${item.desc}. Which technology should you recommend?`,
      options: options.map(o => ({
        text: o.name,
        rationale: o.name === item.name ? `Correct. ${item.name} is used for ${item.desc}.` : `Incorrect. ${o.name} is used for ${o.desc}.`,
        isCorrect: o.name === item.name
      }))
    });
  }
  
  // If we need more, just loop and add slight variations
  while (questions.length < totalCount) {
    const item = data[questions.length % data.length];
    const others = shuffle(data.filter(d => d.name !== item.name)).slice(0, 3);
    const options = shuffle([item, ...others]);
    
    questions.push({
      id: id++,
      category: item.category,
      question: `You are designing an architecture that requires ${item.desc}. What should you include in the design?`,
      options: options.map(o => ({
        text: o.name,
        rationale: o.name === item.name ? `Correct. ${item.name} is used for ${item.desc}.` : `Incorrect. ${o.name} is used for ${o.desc}.`,
        isCorrect: o.name === item.name
      }))
    });
  }
  
  return questions.slice(0, totalCount);
}

const az104_qs = generateQuestions(az104_data, 100);
const ai900_qs = generateQuestions(ai900_data, 100);

fs.writeFileSync('az104_questions.ts', `import { Question } from './types';\n\nexport const AZ104_QUESTIONS: Question[] = ${JSON.stringify(az104_qs, null, 2)};\n`);
fs.writeFileSync('ai900_questions.ts', `import { Question } from './types';\n\nexport const AI900_QUESTIONS: Question[] = ${JSON.stringify(ai900_qs, null, 2)};\n`);

console.log('Generated 100 questions for AZ-104 and AI-900.');
