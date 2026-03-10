const fs = require('fs');

const az900Data = [
  { name: "Azure Virtual Machines", desc: "provides infrastructure as a service (IaaS) compute capabilities", category: "Azure Architecture and Services" },
  { name: "Azure App Service", desc: "is a fully managed platform for building, deploying, and scaling web apps", category: "Azure Architecture and Services" },
  { name: "Azure Functions", desc: "provides serverless compute allowing you to run event-triggered code without managing infrastructure", category: "Azure Architecture and Services" },
  { name: "Azure Container Instances", desc: "allows you to run Docker containers on-demand in a managed, serverless Azure environment", category: "Azure Architecture and Services" },
  { name: "Azure Kubernetes Service (AKS)", desc: "is a managed container orchestration service based on Kubernetes", category: "Azure Architecture and Services" },
  { name: "Azure Virtual Network (VNet)", desc: "enables Azure resources to securely communicate with each other, the internet, and on-premises networks", category: "Azure Architecture and Services" },
  { name: "Azure VPN Gateway", desc: "sends encrypted traffic between an Azure virtual network and an on-premises location over the public internet", category: "Azure Architecture and Services" },
  { name: "Azure ExpressRoute", desc: "provides a dedicated, private connection to Azure that does not go over the public internet", category: "Azure Architecture and Services" },
  { name: "Azure Blob Storage", desc: "is optimized for storing massive amounts of unstructured data, such as text or binary data", category: "Azure Architecture and Services" },
  { name: "Azure Files", desc: "offers fully managed file shares in the cloud that are accessible via the industry standard SMB protocol", category: "Azure Architecture and Services" },
  { name: "Azure Queue Storage", desc: "provides a service for storing large numbers of messages that can be accessed from anywhere", category: "Azure Architecture and Services" },
  { name: "Azure Cosmos DB", desc: "is a globally distributed, multi-model database service for any scale", category: "Azure Architecture and Services" },
  { name: "Azure SQL Database", desc: "is a fully managed relational database with auto-scale, integral intelligence, and robust security", category: "Azure Architecture and Services" },
  { name: "Azure Database for MySQL", desc: "provides a fully managed relational database service based on the open-source MySQL Server engine", category: "Azure Architecture and Services" },
  { name: "Azure Marketplace", desc: "is an online store that offers applications and services either built on or designed to integrate with Azure", category: "Azure Architecture and Services" },
  { name: "Azure Resource Manager (ARM)", desc: "provides a management layer that enables you to create, update, and delete resources in your Azure account", category: "Azure Architecture and Services" },
  { name: "Azure Policy", desc: "helps to enforce organizational standards and to assess compliance at-scale", category: "Azure Management and Governance" },
  { name: "Azure Role-Based Access Control (RBAC)", desc: "helps you manage who has access to Azure resources, what they can do with those resources, and what areas they have access to", category: "Azure Management and Governance" },
  { name: "Azure Blueprints", desc: "enables cloud architects to define a repeatable set of Azure resources that implements and adheres to an organization's standards, patterns, and requirements", category: "Azure Management and Governance" },
  { name: "Azure Monitor", desc: "delivers a comprehensive solution for collecting, analyzing, and acting on telemetry from your cloud and on-premises environments", category: "Azure Management and Governance" },
  { name: "Azure Service Health", desc: "provides personalized guidance and support when issues with Azure services affect you", category: "Azure Management and Governance" },
  { name: "Azure Advisor", desc: "analyzes your resource configuration and usage telemetry and then recommends solutions that can help you improve the cost effectiveness, performance, Reliability, and security of your Azure resources", category: "Azure Management and Governance" },
  { name: "Azure Cost Management", desc: "helps you monitor, allocate, and optimize cloud costs", category: "Azure Management and Governance" },
  { name: "Pricing Calculator", desc: "helps you estimate the cost of Azure products", category: "Azure Management and Governance" },
  { name: "Total Cost of Ownership (TCO) Calculator", desc: "helps you estimate the cost savings you can realize by migrating your workloads to Azure", category: "Azure Management and Governance" },
  { name: "Azure Active Directory (Azure AD) / Microsoft Entra ID", desc: "is Microsoft's cloud-based identity and access management service", category: "Azure Management and Governance" },
  { name: "Azure Key Vault", desc: "is a cloud service for securely storing and accessing secrets, keys, and certificates", category: "Azure Management and Governance" },
  { name: "Microsoft Defender for Cloud", desc: "is a unified infrastructure security management system that strengthens the security posture of your data centers", category: "Azure Management and Governance" },
  { name: "Azure Firewall", desc: "is a managed, cloud-based network security service that protects your Azure Virtual Network resources", category: "Azure Management and Governance" },
  { name: "Azure DDoS Protection", desc: "provides enhanced DDoS mitigation features to defend against DDoS attacks", category: "Azure Management and Governance" },
  { name: "Infrastructure as a Service (IaaS)", desc: "is a cloud computing category that provides virtualized computing resources over the internet", category: "Cloud Concepts" },
  { name: "Platform as a Service (PaaS)", desc: "is a cloud computing category that provides a platform allowing customers to develop, run, and manage applications without the complexity of building and maintaining the infrastructure", category: "Cloud Concepts" },
  { name: "Software as a Service (SaaS)", desc: "is a cloud computing category that delivers software applications over the internet, on demand and typically on a subscription basis", category: "Cloud Concepts" },
  { name: "Public Cloud", desc: "is a cloud deployment model where computing services are offered by third-party providers over the public internet", category: "Cloud Concepts" },
  { name: "Private Cloud", desc: "is a cloud deployment model where computing services are offered either over the internet or a private internal network and only to select users instead of the general public", category: "Cloud Concepts" },
  { name: "Hybrid Cloud", desc: "is a cloud deployment model that combines public and private clouds, bound together by technology that allows data and applications to be shared between them", category: "Cloud Concepts" },
  { name: "High Availability", desc: "is the ability of a system to remain operational and accessible for a long period of time", category: "Cloud Concepts" },
  { name: "Scalability", desc: "is the ability of a system to handle a growing amount of work by adding resources to the system", category: "Cloud Concepts" },
  { name: "Elasticity", desc: "is the ability of a system to automatically scale resources up or down based on demand", category: "Cloud Concepts" },
  { name: "Agility", desc: "is the ability to rapidly develop, test, and launch software applications that drive business growth", category: "Cloud Concepts" },
  { name: "Fault Tolerance", desc: "is the ability of a system to continue operating properly in the event of the failure of some of its components", category: "Cloud Concepts" },
  { name: "Disaster Recovery", desc: "is the ability to recover from an event which has negatively affected a business operation", category: "Cloud Concepts" },
  { name: "Capital Expenditure (CapEx)", desc: "is the up-front spending of money on physical infrastructure", category: "Cloud Concepts" },
  { name: "Operational Expenditure (OpEx)", desc: "is spending money on services or products now and being billed for them now", category: "Cloud Concepts" },
  { name: "Consumption-based model", desc: "is a pricing model where you pay only for the resources that you use", category: "Cloud Concepts" },
  { name: "Azure Regions", desc: "are geographical areas on the planet containing at least one, but potentially multiple datacenters that are nearby and networked together with a low-latency network", category: "Azure Architecture and Services" },
  { name: "Availability Zones", desc: "are physically separate datacenters within an Azure region", category: "Azure Architecture and Services" },
  { name: "Region Pairs", desc: "are two regions within the same geography that are paired together for disaster recovery purposes", category: "Azure Architecture and Services" },
  { name: "Management Groups", desc: "provide a level of scope above subscriptions to manage access, policies, and compliance", category: "Azure Architecture and Services" },
  { name: "Subscriptions", desc: "provide a logical boundary for scale and billing", category: "Azure Architecture and Services" },
  { name: "Resource Groups", desc: "are logical containers into which Azure resources are deployed and managed", category: "Azure Architecture and Services" },
  { name: "Azure Arc", desc: "simplifies governance and management by delivering a consistent multi-cloud and on-premises management platform", category: "Azure Architecture and Services" },
  { name: "Azure Logic Apps", desc: "is a cloud service that helps you schedule, automate, and orchestrate tasks, business processes, and workflows", category: "Azure Architecture and Services" },
  { name: "Azure Event Grid", desc: "is a fully managed, intelligent event routing service that allows for uniform event consumption using a publish-subscribe model", category: "Azure Architecture and Services" },
  { name: "Azure DevOps", desc: "provides developer services to support teams to plan work, collaborate on code development, and build and deploy applications", category: "Azure Architecture and Services" },
  { name: "GitHub Actions", desc: "makes it easy to automate all your software workflows, now with world-class CI/CD", category: "Azure Architecture and Services" },
  { name: "Azure DevTest Labs", desc: "enables developers on teams to efficiently self-manage virtual machines (VMs) and PaaS resources without waiting for approvals", category: "Azure Architecture and Services" },
  { name: "Azure IoT Hub", desc: "is a managed service hosted in the cloud that acts as a central message hub for bi-directional communication between your IoT application and the devices it manages", category: "Azure Architecture and Services" },
  { name: "Azure IoT Central", desc: "is an IoT application platform that reduces the burden and cost of developing, managing, and maintaining enterprise-grade IoT solutions", category: "Azure Architecture and Services" },
  { name: "Azure Sphere", desc: "is a secured, high-level application platform with built-in communication and security features for internet-connected devices", category: "Azure Architecture and Services" },
  { name: "Azure Synapse Analytics", desc: "is an enterprise analytics service that accelerates time to insight across data warehouses and big data systems", category: "Azure Architecture and Services" },
  { name: "Azure HDInsight", desc: "is a fully managed, full-spectrum, open-source analytics service in the cloud for enterprises", category: "Azure Architecture and Services" },
  { name: "Azure Databricks", desc: "is a data analytics platform optimized for the Microsoft Azure cloud services platform", category: "Azure Architecture and Services" },
  { name: "Azure Machine Learning", desc: "is a cloud-based environment you can use to train, deploy, automate, manage, and track ML models", category: "Azure Architecture and Services" },
  { name: "Azure Cognitive Services", desc: "are cloud-based services with REST APIs and client library SDKs available to help you build cognitive intelligence into your applications", category: "Azure Architecture and Services" },
  { name: "Azure Bot Service", desc: "provides an integrated environment that is purpose-built for bot development", category: "Azure Architecture and Services" },
  { name: "Azure Application Gateway", desc: "is a web traffic load balancer that enables you to manage traffic to your web applications", category: "Azure Architecture and Services" },
  { name: "Azure Front Door", desc: "is a global, scalable entry-point that uses the Microsoft global edge network to create fast, secure, and widely scalable web applications", category: "Azure Architecture and Services" },
  { name: "Azure Content Delivery Network (CDN)", desc: "is a distributed network of servers that can efficiently deliver web content to users", category: "Azure Architecture and Services" },
  { name: "Azure ExpressRoute Global Reach", desc: "allows you to link ExpressRoute circuits together to make a private network between your on-premises networks", category: "Azure Architecture and Services" },
  { name: "Azure Virtual WAN", desc: "is a networking service that brings many networking, security, and routing functionalities together to provide a single operational interface", category: "Azure Architecture and Services" },
  { name: "Azure Traffic Manager", desc: "is a DNS-based traffic load balancer that enables you to distribute traffic optimally to services across global Azure regions", category: "Azure Architecture and Services" }
];

const sc900Data = [
  { name: "Zero Trust", desc: "is a security model based on the principle of 'never trust, always verify'", category: "Concepts of Security, Compliance, and Identity" },
  { name: "Defense in Depth", desc: "is a strategy that employs a series of mechanisms to slow the advance of an attack aimed at acquiring unauthorized access to information", category: "Concepts of Security, Compliance, and Identity" },
  { name: "Confidentiality", desc: "is the principle of ensuring that data is accessible only to those authorized to have access", category: "Concepts of Security, Compliance, and Identity" },
  { name: "Integrity", desc: "is the principle of safeguarding the accuracy and completeness of information and processing methods", category: "Concepts of Security, Compliance, and Identity" },
  { name: "Availability", desc: "is the principle of ensuring that authorized users have access to information and associated assets when required", category: "Concepts of Security, Compliance, and Identity" },
  { name: "Authentication", desc: "is the process of proving that a person or entity is who they claim to be", category: "Concepts of Security, Compliance, and Identity" },
  { name: "Authorization", desc: "is the process of granting or denying access to a network resource", category: "Concepts of Security, Compliance, and Identity" },
  { name: "Accounting", desc: "is the process of tracking user activity and resource utilization", category: "Concepts of Security, Compliance, and Identity" },
  { name: "Identity as the primary security perimeter", desc: "is the concept that identity is the new control plane for security, replacing the traditional network perimeter", category: "Concepts of Security, Compliance, and Identity" },
  { name: "Federation", desc: "is a collection of domains that have established trust for identity authentication and access", category: "Concepts of Security, Compliance, and Identity" },
  { name: "Single Sign-On (SSO)", desc: "is an authentication method that enables users to securely authenticate with multiple applications and websites by using just one set of credentials", category: "Concepts of Security, Compliance, and Identity" },
  { name: "Multi-Factor Authentication (MFA)", desc: "is a process where a user is prompted during the sign-in process for an additional form of identification", category: "Concepts of Security, Compliance, and Identity" },
  { name: "Passwordless authentication", desc: "is an authentication method that replaces passwords with a more secure alternative, such as biometrics or a hardware token", category: "Concepts of Security, Compliance, and Identity" },
  { name: "Hashing", desc: "is the process of converting data into a fixed-size string of characters, which is typically a digest that represents the data", category: "Concepts of Security, Compliance, and Identity" },
  { name: "Encryption", desc: "is the process of converting plaintext into ciphertext to prevent unauthorized access", category: "Concepts of Security, Compliance, and Identity" },
  { name: "Symmetric encryption", desc: "is a type of encryption where the same key is used to encrypt and decrypt data", category: "Concepts of Security, Compliance, and Identity" },
  { name: "Asymmetric encryption", desc: "is a type of encryption where a public key is used to encrypt data and a private key is used to decrypt it", category: "Concepts of Security, Compliance, and Identity" },
  { name: "Data residency", desc: "refers to the physical or geographic location of an organization's data or information", category: "Concepts of Security, Compliance, and Identity" },
  { name: "Data sovereignty", desc: "refers to the concept that data is subject to the laws and governance structures within the nation it is collected", category: "Concepts of Security, Compliance, and Identity" },
  { name: "Data privacy", desc: "refers to the proper handling of data, focusing on compliance with data protection regulations", category: "Concepts of Security, Compliance, and Identity" },
  { name: "Microsoft Entra ID (formerly Azure AD)", desc: "is a cloud-based identity and access management service", category: "Capabilities of Microsoft Entra" },
  { name: "Microsoft Entra ID Protection", desc: "automates the detection and remediation of identity-based risks", category: "Capabilities of Microsoft Entra" },
  { name: "Microsoft Entra Conditional Access", desc: "is the tool used by Microsoft Entra ID to bring signals together, to make decisions, and enforce organizational policies", category: "Capabilities of Microsoft Entra" },
  { name: "Microsoft Entra Privileged Identity Management (PIM)", desc: "is a service that enables you to manage, control, and monitor access to important resources in your organization", category: "Capabilities of Microsoft Entra" },
  { name: "Microsoft Entra Identity Governance", desc: "allows you to balance your organization's need for security and employee productivity with the right processes and visibility", category: "Capabilities of Microsoft Entra" },
  { name: "Microsoft Entra External ID", desc: "provides secure interactions with external users, including customers and partners", category: "Capabilities of Microsoft Entra" },
  { name: "Microsoft Entra Domain Services", desc: "provides managed domain services such as domain join, group policy, LDAP, and Kerberos/NTLM authentication", category: "Capabilities of Microsoft Entra" },
  { name: "Microsoft Defender for Cloud", desc: "is a cloud-native application protection platform (CNAPP) with security posture management and threat protection capabilities", category: "Capabilities of Microsoft Security Solutions" },
  { name: "Microsoft Defender for Endpoint", desc: "is an enterprise endpoint security platform designed to help enterprise networks prevent, detect, investigate, and respond to advanced threats", category: "Capabilities of Microsoft Security Solutions" },
  { name: "Microsoft Defender for Office 365", desc: "safeguards your organization against malicious threats posed by email messages, links (URLs), and collaboration tools", category: "Capabilities of Microsoft Security Solutions" },
  { name: "Microsoft Defender for Identity", desc: "is a cloud-based security solution that leverages your on-premises Active Directory signals to identify, detect, and investigate advanced threats", category: "Capabilities of Microsoft Security Solutions" },
  { name: "Microsoft Defender for Cloud Apps", desc: "is a Cloud Access Security Broker (CASB) that operates on multiple clouds", category: "Capabilities of Microsoft Security Solutions" },
  { name: "Microsoft Sentinel", desc: "is a scalable, cloud-native, security information and event management (SIEM) and security orchestration, automation, and response (SOAR) solution", category: "Capabilities of Microsoft Security Solutions" },
  { name: "Microsoft 365 Defender", desc: "is a unified pre- and post-breach enterprise defense suite that natively coordinates detection, prevention, investigation, and response across endpoints, identities, email, and applications", category: "Capabilities of Microsoft Security Solutions" },
  { name: "Azure Firewall", desc: "is a managed, cloud-based network security service that protects your Azure Virtual Network resources", category: "Capabilities of Microsoft Security Solutions" },
  { name: "Azure DDoS Protection", desc: "provides enhanced DDoS mitigation features to defend against DDoS attacks", category: "Capabilities of Microsoft Security Solutions" },
  { name: "Azure Web Application Firewall (WAF)", desc: "provides centralized protection of your web applications from common exploits and vulnerabilities", category: "Capabilities of Microsoft Security Solutions" },
  { name: "Azure Key Vault", desc: "is a cloud service for securely storing and accessing secrets, keys, and certificates", category: "Capabilities of Microsoft Security Solutions" },
  { name: "Azure Bastion", desc: "is a fully managed service that provides more secure and seamless Remote Desktop Protocol (RDP) and Secure Shell Protocol (SSH) access to virtual machines", category: "Capabilities of Microsoft Security Solutions" },
  { name: "Microsoft Purview", desc: "is a family of data governance, risk, and compliance solutions that can help you get a single, unified view into your data", category: "Capabilities of Microsoft Compliance Solutions" },
  { name: "Microsoft Purview Data Loss Prevention (DLP)", desc: "helps you prevent the unintentional or accidental sharing of sensitive information", category: "Capabilities of Microsoft Compliance Solutions" },
  { name: "Microsoft Purview Information Protection", desc: "helps you discover, classify, and protect sensitive information wherever it lives or travels", category: "Capabilities of Microsoft Compliance Solutions" },
  { name: "Microsoft Purview Data Lifecycle Management", desc: "helps you govern your data for compliance or regulatory requirements", category: "Capabilities of Microsoft Compliance Solutions" },
  { name: "Microsoft Purview eDiscovery", desc: "is the process of identifying and delivering electronic information that can be used as evidence in legal cases", category: "Capabilities of Microsoft Compliance Solutions" },
  { name: "Microsoft Purview Audit", desc: "helps you investigate specific activities across your organization", category: "Capabilities of Microsoft Compliance Solutions" },
  { name: "Microsoft Purview Insider Risk Management", desc: "helps you minimize internal risks by enabling you to detect, investigate, and act on malicious and inadvertent activities in your organization", category: "Capabilities of Microsoft Compliance Solutions" },
  { name: "Microsoft Purview Communication Compliance", desc: "helps you minimize communication risks by helping you detect, capture, and act on inappropriate messages in your organization", category: "Capabilities of Microsoft Compliance Solutions" },
  { name: "Microsoft Purview Compliance Manager", desc: "helps you manage your organization's compliance requirements with greater ease and convenience", category: "Capabilities of Microsoft Compliance Solutions" },
  { name: "Service Trust Portal", desc: "provides a variety of content, tools, and other resources about Microsoft security, privacy, and compliance practices", category: "Capabilities of Microsoft Compliance Solutions" },
  { name: "Microsoft Privacy Statement", desc: "explains what personal data Microsoft collects, how Microsoft uses it, and for what purposes", category: "Capabilities of Microsoft Compliance Solutions" },
  { name: "Online Services Terms (OST)", desc: "is a legal agreement between Microsoft and the customer that details the obligations by both parties with respect to the processing and security of customer data and personal data", category: "Capabilities of Microsoft Compliance Solutions" },
  { name: "Data Protection Addendum (DPA)", desc: "defines the data processing and security terms for online services", category: "Capabilities of Microsoft Compliance Solutions" }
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

function generateQuestions(data, prefix) {
  const questions = [];
  let idCounter = 1;

  // Format 1: Which service does X?
  for (const item of data) {
    if (questions.length >= 100) break;
    const wrongOptions = shuffle(data.filter(d => d.name !== item.name)).slice(0, 3);
    const options = [
      { text: item.name, rationale: item.name + " " + item.desc + ".", isCorrect: true },
      { text: wrongOptions[0].name, rationale: wrongOptions[0].name + " " + wrongOptions[0].desc + ".", isCorrect: false },
      { text: wrongOptions[1].name, rationale: wrongOptions[1].name + " " + wrongOptions[1].desc + ".", isCorrect: false },
      { text: wrongOptions[2].name, rationale: wrongOptions[2].name + " " + wrongOptions[2].desc + ".", isCorrect: false }
    ];
    questions.push({
      id: idCounter++,
      category: item.category,
      question: "Which of the following " + item.desc + "?",
      options: shuffle(options)
    });
  }

  // Format 2: What is the primary function of X?
  for (const item of data) {
    if (questions.length >= 100) break;
    const wrongOptions = shuffle(data.filter(d => d.name !== item.name)).slice(0, 3);
    const options = [
      { text: "It " + item.desc, rationale: "This is the correct definition of " + item.name + ".", isCorrect: true },
      { text: "It " + wrongOptions[0].desc, rationale: "This describes " + wrongOptions[0].name + ".", isCorrect: false },
      { text: "It " + wrongOptions[1].desc, rationale: "This describes " + wrongOptions[1].name + ".", isCorrect: false },
      { text: "It " + wrongOptions[2].desc, rationale: "This describes " + wrongOptions[2].name + ".", isCorrect: false }
    ];
    questions.push({
      id: idCounter++,
      category: item.category,
      question: "What is the primary function of " + item.name + "?",
      options: shuffle(options)
    });
  }

  // Format 3: Scenario based
  for (const item of data) {
    if (questions.length >= 100) break;
    const wrongOptions = shuffle(data.filter(d => d.name !== item.name)).slice(0, 3);
    const options = [
      { text: item.name, rationale: item.name + " is the correct service because it " + item.desc + ".", isCorrect: true },
      { text: wrongOptions[0].name, rationale: "Incorrect. " + wrongOptions[0].name + " " + wrongOptions[0].desc + ".", isCorrect: false },
      { text: wrongOptions[1].name, rationale: "Incorrect. " + wrongOptions[1].name + " " + wrongOptions[1].desc + ".", isCorrect: false },
      { text: wrongOptions[2].name, rationale: "Incorrect. " + wrongOptions[2].name + " " + wrongOptions[2].desc + ".", isCorrect: false }
    ];
    questions.push({
      id: idCounter++,
      category: item.category,
      question: "Your organization needs a solution that " + item.desc + ". Which service should you choose?",
      options: shuffle(options)
    });
  }

  return questions.slice(0, 100);
}

const az900Questions = generateQuestions(az900Data, 'AZ-900');
const sc900Questions = generateQuestions(sc900Data, 'SC-900');

fs.writeFileSync('az900_questions.ts', "import { Question } from './types';\n\nexport const AZ900_QUESTIONS: Question[] = " + JSON.stringify(az900Questions, null, 2) + ";\n");
fs.writeFileSync('sc900_questions.ts', "import { Question } from './types';\n\nexport const SC900_QUESTIONS: Question[] = " + JSON.stringify(sc900Questions, null, 2) + ";\n");
console.log('Generated real questions');
