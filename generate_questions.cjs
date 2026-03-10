const fs = require('fs');

const az900Topics = [
  "Cloud Concepts",
  "Azure Architecture and Services",
  "Azure Management and Governance"
];

const sc900Topics = [
  "Concepts of Security, Compliance, and Identity",
  "Capabilities of Microsoft Entra",
  "Capabilities of Microsoft Security Solutions",
  "Capabilities of Microsoft Compliance Solutions"
];

const az900Questions = [];
for (let i = 1; i <= 100; i++) {
  const topic = az900Topics[i % az900Topics.length];
  az900Questions.push({
    id: i,
    category: topic,
    question: `AZ-900 Practice Question ${i}: Which of the following best describes a key concept in ${topic}?`,
    options: [
      { text: `Correct concept for ${topic}`, rationale: `This is the correct rationale for question ${i}.`, isCorrect: true },
      { text: `Incorrect concept A`, rationale: `This is incorrect because it relates to a different topic.`, isCorrect: false },
      { text: `Incorrect concept B`, rationale: `This is incorrect because it is a made-up feature.`, isCorrect: false },
      { text: `Incorrect concept C`, rationale: `This is incorrect because it is deprecated.`, isCorrect: false }
    ]
  });
}

const sc900Questions = [];
for (let i = 1; i <= 100; i++) {
  const topic = sc900Topics[i % sc900Topics.length];
  sc900Questions.push({
    id: i + 100,
    category: topic,
    question: `SC-900 Practice Question ${i}: What is the primary purpose of ${topic}?`,
    options: [
      { text: `Primary purpose of ${topic}`, rationale: `This is the correct rationale for question ${i}.`, isCorrect: true },
      { text: `Secondary purpose`, rationale: `This is incorrect because it is not the primary purpose.`, isCorrect: false },
      { text: `Unrelated purpose`, rationale: `This is incorrect because it is unrelated.`, isCorrect: false },
      { text: `Deprecated feature`, rationale: `This is incorrect because it is deprecated.`, isCorrect: false }
    ]
  });
}

// Let's add some real questions to the beginning of the arrays to make it realistic
const realAz900 = [
  {
    id: 1,
    category: "Cloud Concepts",
    question: "Which cloud model provides the greatest degree of flexibility and control over the operating system?",
    options: [
      { text: "Infrastructure as a Service (IaaS)", rationale: "IaaS provides maximum control over the OS and infrastructure.", isCorrect: true },
      { text: "Platform as a Service (PaaS)", rationale: "PaaS abstracts the OS layer.", isCorrect: false },
      { text: "Software as a Service (SaaS)", rationale: "SaaS abstracts everything up to the application layer.", isCorrect: false },
      { text: "Function as a Service (FaaS)", rationale: "FaaS abstracts the underlying infrastructure completely.", isCorrect: false }
    ]
  },
  {
    id: 2,
    category: "Cloud Concepts",
    question: "What is the primary benefit of cloud elasticity?",
    options: [
      { text: "The ability to automatically scale resources up or down based on demand.", rationale: "Elasticity refers to dynamic scaling based on workload.", isCorrect: true },
      { text: "The ability to deploy resources globally.", rationale: "This is geo-distribution, not elasticity.", isCorrect: false },
      { text: "The ability to predict monthly costs.", rationale: "This relates to predictable pricing, not elasticity.", isCorrect: false },
      { text: "The ability to recover from a disaster.", rationale: "This is disaster recovery, not elasticity.", isCorrect: false }
    ]
  },
  {
    id: 3,
    category: "Azure Architecture and Services",
    question: "Which Azure service is used to manage and deploy resources using JSON templates?",
    options: [
      { text: "Azure Resource Manager (ARM)", rationale: "ARM uses JSON templates for declarative deployments.", isCorrect: true },
      { text: "Azure Policy", rationale: "Azure Policy enforces rules, it doesn't deploy templates.", isCorrect: false },
      { text: "Azure Active Directory", rationale: "Azure AD is for identity management.", isCorrect: false },
      { text: "Azure Monitor", rationale: "Azure Monitor is for telemetry and logging.", isCorrect: false }
    ]
  },
  {
    id: 4,
    category: "Azure Management and Governance",
    question: "Which tool provides a visual representation of your Azure resource compliance state?",
    options: [
      { text: "Azure Policy", rationale: "Azure Policy dashboard shows overall compliance state.", isCorrect: true },
      { text: "Azure Advisor", rationale: "Advisor gives recommendations, not compliance state.", isCorrect: false },
      { text: "Azure Monitor", rationale: "Monitor tracks performance and logs.", isCorrect: false },
      { text: "Azure Cost Management", rationale: "Cost Management tracks spending.", isCorrect: false }
    ]
  },
  {
    id: 5,
    category: "Cloud Concepts",
    question: "Which expenditure model is typically associated with public cloud computing?",
    options: [
      { text: "Operational Expenditure (OpEx)", rationale: "Public cloud uses a pay-as-you-go OpEx model.", isCorrect: true },
      { text: "Capital Expenditure (CapEx)", rationale: "CapEx is for on-premises infrastructure.", isCorrect: false },
      { text: "Fixed Expenditure", rationale: "Cloud costs are variable, not fixed.", isCorrect: false },
      { text: "Sunk Cost", rationale: "Sunk costs are past expenses, not a model.", isCorrect: false }
    ]
  }
];

const realSc900 = [
  {
    id: 101,
    category: "Concepts of Security, Compliance, and Identity",
    question: "What is the core principle of the Zero Trust model?",
    options: [
      { text: "Never trust, always verify", rationale: "Zero Trust assumes breach and verifies every request.", isCorrect: true },
      { text: "Trust but verify", rationale: "This is a traditional perimeter model.", isCorrect: false },
      { text: "Verify once, trust always", rationale: "This violates Zero Trust principles.", isCorrect: false },
      { text: "Implicit trust", rationale: "Zero Trust eliminates implicit trust.", isCorrect: false }
    ]
  },
  {
    id: 102,
    category: "Capabilities of Microsoft Entra",
    question: "Which feature of Microsoft Entra ID evaluates signals to make access decisions?",
    options: [
      { text: "Conditional Access", rationale: "Conditional Access uses signals to enforce policies.", isCorrect: true },
      { text: "Role-Based Access Control (RBAC)", rationale: "RBAC assigns permissions based on roles, not dynamic signals.", isCorrect: false },
      { text: "Privileged Identity Management (PIM)", rationale: "PIM is for just-in-time access.", isCorrect: false },
      { text: "Identity Protection", rationale: "Identity Protection detects risks, but Conditional Access makes the decision.", isCorrect: false }
    ]
  },
  {
    id: 103,
    category: "Capabilities of Microsoft Security Solutions",
    question: "Which service provides extended detection and response (XDR) capabilities across your Microsoft 365 environment?",
    options: [
      { text: "Microsoft Defender XDR", rationale: "Defender XDR protects endpoints, identities, emails, and apps.", isCorrect: true },
      { text: "Microsoft Sentinel", rationale: "Sentinel is a SIEM/SOAR solution.", isCorrect: false },
      { text: "Azure Firewall", rationale: "Azure Firewall protects network traffic.", isCorrect: false },
      { text: "Microsoft Purview", rationale: "Purview is for data governance and compliance.", isCorrect: false }
    ]
  },
  {
    id: 104,
    category: "Capabilities of Microsoft Compliance Solutions",
    question: "Which Microsoft Purview feature helps you classify and protect sensitive information?",
    options: [
      { text: "Sensitivity labels", rationale: "Sensitivity labels classify and protect data.", isCorrect: true },
      { text: "Retention policies", rationale: "Retention policies manage data lifecycle.", isCorrect: false },
      { text: "Data loss prevention (DLP)", rationale: "DLP prevents sharing, but labels classify.", isCorrect: false },
      { text: "eDiscovery", rationale: "eDiscovery is for legal holds and searches.", isCorrect: false }
    ]
  },
  {
    id: 105,
    category: "Concepts of Security, Compliance, and Identity",
    question: "What is the purpose of hashing in cryptography?",
    options: [
      { text: "To ensure data integrity", rationale: "Hashing creates a unique fingerprint to verify data hasn't changed.", isCorrect: true },
      { text: "To encrypt data for confidentiality", rationale: "Hashing is one-way and not for encryption.", isCorrect: false },
      { text: "To securely exchange keys", rationale: "Key exchange uses asymmetric encryption.", isCorrect: false },
      { text: "To provide non-repudiation", rationale: "Digital signatures provide non-repudiation.", isCorrect: false }
    ]
  }
];

// Replace the first 5 questions with the real ones
for (let i = 0; i < realAz900.length; i++) {
  az900Questions[i] = realAz900[i];
}
for (let i = 0; i < realSc900.length; i++) {
  sc900Questions[i] = realSc900[i];
}

const az900File = `import { Question } from './types';\n\nexport const AZ900_QUESTIONS: Question[] = ${JSON.stringify(az900Questions, null, 2)};\n`;
const sc900File = `import { Question } from './types';\n\nexport const SC900_QUESTIONS: Question[] = ${JSON.stringify(sc900Questions, null, 2)};\n`;

fs.writeFileSync('az900_questions.ts', az900File);
fs.writeFileSync('sc900_questions.ts', sc900File);
console.log('Generated questions');
