import { Question } from './types';

export const SC900_QUESTIONS: Question[] = [
  {
    "id": 1,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "Which of the following is a security model based on the principle of 'never trust, always verify'?",
    "options": [
      {
        "text": "Defense in Depth",
        "rationale": "Defense in Depth is a strategy that employs a series of mechanisms to slow the advance of an attack aimed at acquiring unauthorized access to information.",
        "isCorrect": false
      },
      {
        "text": "Authorization",
        "rationale": "Authorization is the process of granting or denying access to a network resource.",
        "isCorrect": false
      },
      {
        "text": "Microsoft 365 Defender",
        "rationale": "Microsoft 365 Defender is a unified pre- and post-breach enterprise defense suite that natively coordinates detection, prevention, investigation, and response across endpoints, identities, email, and applications.",
        "isCorrect": false
      },
      {
        "text": "Zero Trust",
        "rationale": "Zero Trust is a security model based on the principle of 'never trust, always verify'.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 2,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "Which of the following is a strategy that employs a series of mechanisms to slow the advance of an attack aimed at acquiring unauthorized access to information?",
    "options": [
      {
        "text": "Microsoft Entra Conditional Access",
        "rationale": "Microsoft Entra Conditional Access is the tool used by Microsoft Entra ID to bring signals together, to make decisions, and enforce organizational policies.",
        "isCorrect": false
      },
      {
        "text": "Defense in Depth",
        "rationale": "Defense in Depth is a strategy that employs a series of mechanisms to slow the advance of an attack aimed at acquiring unauthorized access to information.",
        "isCorrect": true
      },
      {
        "text": "Microsoft Purview Insider Risk Management",
        "rationale": "Microsoft Purview Insider Risk Management helps you minimize internal risks by enabling you to detect, investigate, and act on malicious and inadvertent activities in your organization.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Purview Compliance Manager",
        "rationale": "Microsoft Purview Compliance Manager helps you manage your organization's compliance requirements with greater ease and convenience.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 3,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "Which of the following is the principle of ensuring that data is accessible only to those authorized to have access?",
    "options": [
      {
        "text": "Passwordless authentication",
        "rationale": "Passwordless authentication is an authentication method that replaces passwords with a more secure alternative, such as biometrics or a hardware token.",
        "isCorrect": false
      },
      {
        "text": "Azure Bastion",
        "rationale": "Azure Bastion is a fully managed service that provides more secure and seamless Remote Desktop Protocol (RDP) and Secure Shell Protocol (SSH) access to virtual machines.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Entra Privileged Identity Management (PIM)",
        "rationale": "Microsoft Entra Privileged Identity Management (PIM) is a service that enables you to manage, control, and monitor access to important resources in your organization.",
        "isCorrect": false
      },
      {
        "text": "Confidentiality",
        "rationale": "Confidentiality is the principle of ensuring that data is accessible only to those authorized to have access.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 4,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "Which of the following is the principle of safeguarding the accuracy and completeness of information and processing methods?",
    "options": [
      {
        "text": "Microsoft Entra Identity Governance",
        "rationale": "Microsoft Entra Identity Governance allows you to balance your organization's need for security and employee productivity with the right processes and visibility.",
        "isCorrect": false
      },
      {
        "text": "Integrity",
        "rationale": "Integrity is the principle of safeguarding the accuracy and completeness of information and processing methods.",
        "isCorrect": true
      },
      {
        "text": "Data Protection Addendum (DPA)",
        "rationale": "Data Protection Addendum (DPA) defines the data processing and security terms for online services.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Entra Privileged Identity Management (PIM)",
        "rationale": "Microsoft Entra Privileged Identity Management (PIM) is a service that enables you to manage, control, and monitor access to important resources in your organization.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 5,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "Which of the following is the principle of ensuring that authorized users have access to information and associated assets when required?",
    "options": [
      {
        "text": "Microsoft Privacy Statement",
        "rationale": "Microsoft Privacy Statement explains what personal data Microsoft collects, how Microsoft uses it, and for what purposes.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Defender for Identity",
        "rationale": "Microsoft Defender for Identity is a cloud-based security solution that leverages your on-premises Active Directory signals to identify, detect, and investigate advanced threats.",
        "isCorrect": false
      },
      {
        "text": "Federation",
        "rationale": "Federation is a collection of domains that have established trust for identity authentication and access.",
        "isCorrect": false
      },
      {
        "text": "Availability",
        "rationale": "Availability is the principle of ensuring that authorized users have access to information and associated assets when required.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 6,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "Which of the following is the process of proving that a person or entity is who they claim to be?",
    "options": [
      {
        "text": "Asymmetric encryption",
        "rationale": "Asymmetric encryption is a type of encryption where a public key is used to encrypt data and a private key is used to decrypt it.",
        "isCorrect": false
      },
      {
        "text": "Data residency",
        "rationale": "Data residency refers to the physical or geographic location of an organization's data or information.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Entra Identity Governance",
        "rationale": "Microsoft Entra Identity Governance allows you to balance your organization's need for security and employee productivity with the right processes and visibility.",
        "isCorrect": false
      },
      {
        "text": "Authentication",
        "rationale": "Authentication is the process of proving that a person or entity is who they claim to be.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 7,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "Which of the following is the process of granting or denying access to a network resource?",
    "options": [
      {
        "text": "Integrity",
        "rationale": "Integrity is the principle of safeguarding the accuracy and completeness of information and processing methods.",
        "isCorrect": false
      },
      {
        "text": "Authorization",
        "rationale": "Authorization is the process of granting or denying access to a network resource.",
        "isCorrect": true
      },
      {
        "text": "Authentication",
        "rationale": "Authentication is the process of proving that a person or entity is who they claim to be.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Entra Identity Governance",
        "rationale": "Microsoft Entra Identity Governance allows you to balance your organization's need for security and employee productivity with the right processes and visibility.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 8,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "Which of the following is the process of tracking user activity and resource utilization?",
    "options": [
      {
        "text": "Integrity",
        "rationale": "Integrity is the principle of safeguarding the accuracy and completeness of information and processing methods.",
        "isCorrect": false
      },
      {
        "text": "Accounting",
        "rationale": "Accounting is the process of tracking user activity and resource utilization.",
        "isCorrect": true
      },
      {
        "text": "Confidentiality",
        "rationale": "Confidentiality is the principle of ensuring that data is accessible only to those authorized to have access.",
        "isCorrect": false
      },
      {
        "text": "Azure Web Application Firewall (WAF)",
        "rationale": "Azure Web Application Firewall (WAF) provides centralized protection of your web applications from common exploits and vulnerabilities.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 9,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "Which of the following is the concept that identity is the new control plane for security, replacing the traditional network perimeter?",
    "options": [
      {
        "text": "Microsoft Purview",
        "rationale": "Microsoft Purview is a family of data governance, risk, and compliance solutions that can help you get a single, unified view into your data.",
        "isCorrect": false
      },
      {
        "text": "Identity as the primary security perimeter",
        "rationale": "Identity as the primary security perimeter is the concept that identity is the new control plane for security, replacing the traditional network perimeter.",
        "isCorrect": true
      },
      {
        "text": "Microsoft Entra Domain Services",
        "rationale": "Microsoft Entra Domain Services provides managed domain services such as domain join, group policy, LDAP, and Kerberos/NTLM authentication.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Defender for Cloud",
        "rationale": "Microsoft Defender for Cloud is a cloud-native application protection platform (CNAPP) with security posture management and threat protection capabilities.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 10,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "Which of the following is a collection of domains that have established trust for identity authentication and access?",
    "options": [
      {
        "text": "Federation",
        "rationale": "Federation is a collection of domains that have established trust for identity authentication and access.",
        "isCorrect": true
      },
      {
        "text": "Zero Trust",
        "rationale": "Zero Trust is a security model based on the principle of 'never trust, always verify'.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Defender for Endpoint",
        "rationale": "Microsoft Defender for Endpoint is an enterprise endpoint security platform designed to help enterprise networks prevent, detect, investigate, and respond to advanced threats.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Purview Audit",
        "rationale": "Microsoft Purview Audit helps you investigate specific activities across your organization.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 11,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "Which of the following is an authentication method that enables users to securely authenticate with multiple applications and websites by using just one set of credentials?",
    "options": [
      {
        "text": "Single Sign-On (SSO)",
        "rationale": "Single Sign-On (SSO) is an authentication method that enables users to securely authenticate with multiple applications and websites by using just one set of credentials.",
        "isCorrect": true
      },
      {
        "text": "Online Services Terms (OST)",
        "rationale": "Online Services Terms (OST) is a legal agreement between Microsoft and the customer that details the obligations by both parties with respect to the processing and security of customer data and personal data.",
        "isCorrect": false
      },
      {
        "text": "Data Protection Addendum (DPA)",
        "rationale": "Data Protection Addendum (DPA) defines the data processing and security terms for online services.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Entra Conditional Access",
        "rationale": "Microsoft Entra Conditional Access is the tool used by Microsoft Entra ID to bring signals together, to make decisions, and enforce organizational policies.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 12,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "Which of the following is a process where a user is prompted during the sign-in process for an additional form of identification?",
    "options": [
      {
        "text": "Multi-Factor Authentication (MFA)",
        "rationale": "Multi-Factor Authentication (MFA) is a process where a user is prompted during the sign-in process for an additional form of identification.",
        "isCorrect": true
      },
      {
        "text": "Microsoft Defender for Office 365",
        "rationale": "Microsoft Defender for Office 365 safeguards your organization against malicious threats posed by email messages, links (URLs), and collaboration tools.",
        "isCorrect": false
      },
      {
        "text": "Passwordless authentication",
        "rationale": "Passwordless authentication is an authentication method that replaces passwords with a more secure alternative, such as biometrics or a hardware token.",
        "isCorrect": false
      },
      {
        "text": "Hashing",
        "rationale": "Hashing is the process of converting data into a fixed-size string of characters, which is typically a digest that represents the data.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 13,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "Which of the following is an authentication method that replaces passwords with a more secure alternative, such as biometrics or a hardware token?",
    "options": [
      {
        "text": "Hashing",
        "rationale": "Hashing is the process of converting data into a fixed-size string of characters, which is typically a digest that represents the data.",
        "isCorrect": false
      },
      {
        "text": "Azure Web Application Firewall (WAF)",
        "rationale": "Azure Web Application Firewall (WAF) provides centralized protection of your web applications from common exploits and vulnerabilities.",
        "isCorrect": false
      },
      {
        "text": "Passwordless authentication",
        "rationale": "Passwordless authentication is an authentication method that replaces passwords with a more secure alternative, such as biometrics or a hardware token.",
        "isCorrect": true
      },
      {
        "text": "Data sovereignty",
        "rationale": "Data sovereignty refers to the concept that data is subject to the laws and governance structures within the nation it is collected.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 14,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "Which of the following is the process of converting data into a fixed-size string of characters, which is typically a digest that represents the data?",
    "options": [
      {
        "text": "Microsoft Defender for Identity",
        "rationale": "Microsoft Defender for Identity is a cloud-based security solution that leverages your on-premises Active Directory signals to identify, detect, and investigate advanced threats.",
        "isCorrect": false
      },
      {
        "text": "Integrity",
        "rationale": "Integrity is the principle of safeguarding the accuracy and completeness of information and processing methods.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Defender for Cloud",
        "rationale": "Microsoft Defender for Cloud is a cloud-native application protection platform (CNAPP) with security posture management and threat protection capabilities.",
        "isCorrect": false
      },
      {
        "text": "Hashing",
        "rationale": "Hashing is the process of converting data into a fixed-size string of characters, which is typically a digest that represents the data.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 15,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "Which of the following is the process of converting plaintext into ciphertext to prevent unauthorized access?",
    "options": [
      {
        "text": "Microsoft Purview Audit",
        "rationale": "Microsoft Purview Audit helps you investigate specific activities across your organization.",
        "isCorrect": false
      },
      {
        "text": "Encryption",
        "rationale": "Encryption is the process of converting plaintext into ciphertext to prevent unauthorized access.",
        "isCorrect": true
      },
      {
        "text": "Microsoft Entra Privileged Identity Management (PIM)",
        "rationale": "Microsoft Entra Privileged Identity Management (PIM) is a service that enables you to manage, control, and monitor access to important resources in your organization.",
        "isCorrect": false
      },
      {
        "text": "Symmetric encryption",
        "rationale": "Symmetric encryption is a type of encryption where the same key is used to encrypt and decrypt data.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 16,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "Which of the following is a type of encryption where the same key is used to encrypt and decrypt data?",
    "options": [
      {
        "text": "Microsoft Defender for Identity",
        "rationale": "Microsoft Defender for Identity is a cloud-based security solution that leverages your on-premises Active Directory signals to identify, detect, and investigate advanced threats.",
        "isCorrect": false
      },
      {
        "text": "Defense in Depth",
        "rationale": "Defense in Depth is a strategy that employs a series of mechanisms to slow the advance of an attack aimed at acquiring unauthorized access to information.",
        "isCorrect": false
      },
      {
        "text": "Symmetric encryption",
        "rationale": "Symmetric encryption is a type of encryption where the same key is used to encrypt and decrypt data.",
        "isCorrect": true
      },
      {
        "text": "Microsoft Sentinel",
        "rationale": "Microsoft Sentinel is a scalable, cloud-native, security information and event management (SIEM) and security orchestration, automation, and response (SOAR) solution.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 17,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "Which of the following is a type of encryption where a public key is used to encrypt data and a private key is used to decrypt it?",
    "options": [
      {
        "text": "Asymmetric encryption",
        "rationale": "Asymmetric encryption is a type of encryption where a public key is used to encrypt data and a private key is used to decrypt it.",
        "isCorrect": true
      },
      {
        "text": "Availability",
        "rationale": "Availability is the principle of ensuring that authorized users have access to information and associated assets when required.",
        "isCorrect": false
      },
      {
        "text": "Data privacy",
        "rationale": "Data privacy refers to the proper handling of data, focusing on compliance with data protection regulations.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Entra Domain Services",
        "rationale": "Microsoft Entra Domain Services provides managed domain services such as domain join, group policy, LDAP, and Kerberos/NTLM authentication.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 18,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "Which of the following refers to the physical or geographic location of an organization's data or information?",
    "options": [
      {
        "text": "Authentication",
        "rationale": "Authentication is the process of proving that a person or entity is who they claim to be.",
        "isCorrect": false
      },
      {
        "text": "Federation",
        "rationale": "Federation is a collection of domains that have established trust for identity authentication and access.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Purview eDiscovery",
        "rationale": "Microsoft Purview eDiscovery is the process of identifying and delivering electronic information that can be used as evidence in legal cases.",
        "isCorrect": false
      },
      {
        "text": "Data residency",
        "rationale": "Data residency refers to the physical or geographic location of an organization's data or information.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 19,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "Which of the following refers to the concept that data is subject to the laws and governance structures within the nation it is collected?",
    "options": [
      {
        "text": "Integrity",
        "rationale": "Integrity is the principle of safeguarding the accuracy and completeness of information and processing methods.",
        "isCorrect": false
      },
      {
        "text": "Data sovereignty",
        "rationale": "Data sovereignty refers to the concept that data is subject to the laws and governance structures within the nation it is collected.",
        "isCorrect": true
      },
      {
        "text": "Online Services Terms (OST)",
        "rationale": "Online Services Terms (OST) is a legal agreement between Microsoft and the customer that details the obligations by both parties with respect to the processing and security of customer data and personal data.",
        "isCorrect": false
      },
      {
        "text": "Microsoft 365 Defender",
        "rationale": "Microsoft 365 Defender is a unified pre- and post-breach enterprise defense suite that natively coordinates detection, prevention, investigation, and response across endpoints, identities, email, and applications.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 20,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "Which of the following refers to the proper handling of data, focusing on compliance with data protection regulations?",
    "options": [
      {
        "text": "Data privacy",
        "rationale": "Data privacy refers to the proper handling of data, focusing on compliance with data protection regulations.",
        "isCorrect": true
      },
      {
        "text": "Microsoft Entra Domain Services",
        "rationale": "Microsoft Entra Domain Services provides managed domain services such as domain join, group policy, LDAP, and Kerberos/NTLM authentication.",
        "isCorrect": false
      },
      {
        "text": "Defense in Depth",
        "rationale": "Defense in Depth is a strategy that employs a series of mechanisms to slow the advance of an attack aimed at acquiring unauthorized access to information.",
        "isCorrect": false
      },
      {
        "text": "Azure Key Vault",
        "rationale": "Azure Key Vault is a cloud service for securely storing and accessing secrets, keys, and certificates.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 21,
    "category": "Capabilities of Microsoft Entra",
    "question": "Which of the following is a cloud-based identity and access management service?",
    "options": [
      {
        "text": "Azure Key Vault",
        "rationale": "Azure Key Vault is a cloud service for securely storing and accessing secrets, keys, and certificates.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Entra ID (formerly Azure AD)",
        "rationale": "Microsoft Entra ID (formerly Azure AD) is a cloud-based identity and access management service.",
        "isCorrect": true
      },
      {
        "text": "Microsoft Purview Communication Compliance",
        "rationale": "Microsoft Purview Communication Compliance helps you minimize communication risks by helping you detect, capture, and act on inappropriate messages in your organization.",
        "isCorrect": false
      },
      {
        "text": "Data Protection Addendum (DPA)",
        "rationale": "Data Protection Addendum (DPA) defines the data processing and security terms for online services.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 22,
    "category": "Capabilities of Microsoft Entra",
    "question": "Which of the following automates the detection and remediation of identity-based risks?",
    "options": [
      {
        "text": "Microsoft Privacy Statement",
        "rationale": "Microsoft Privacy Statement explains what personal data Microsoft collects, how Microsoft uses it, and for what purposes.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Entra ID Protection",
        "rationale": "Microsoft Entra ID Protection automates the detection and remediation of identity-based risks.",
        "isCorrect": true
      },
      {
        "text": "Passwordless authentication",
        "rationale": "Passwordless authentication is an authentication method that replaces passwords with a more secure alternative, such as biometrics or a hardware token.",
        "isCorrect": false
      },
      {
        "text": "Integrity",
        "rationale": "Integrity is the principle of safeguarding the accuracy and completeness of information and processing methods.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 23,
    "category": "Capabilities of Microsoft Entra",
    "question": "Which of the following is the tool used by Microsoft Entra ID to bring signals together, to make decisions, and enforce organizational policies?",
    "options": [
      {
        "text": "Microsoft Entra Conditional Access",
        "rationale": "Microsoft Entra Conditional Access is the tool used by Microsoft Entra ID to bring signals together, to make decisions, and enforce organizational policies.",
        "isCorrect": true
      },
      {
        "text": "Microsoft Entra Privileged Identity Management (PIM)",
        "rationale": "Microsoft Entra Privileged Identity Management (PIM) is a service that enables you to manage, control, and monitor access to important resources in your organization.",
        "isCorrect": false
      },
      {
        "text": "Data Protection Addendum (DPA)",
        "rationale": "Data Protection Addendum (DPA) defines the data processing and security terms for online services.",
        "isCorrect": false
      },
      {
        "text": "Single Sign-On (SSO)",
        "rationale": "Single Sign-On (SSO) is an authentication method that enables users to securely authenticate with multiple applications and websites by using just one set of credentials.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 24,
    "category": "Capabilities of Microsoft Entra",
    "question": "Which of the following is a service that enables you to manage, control, and monitor access to important resources in your organization?",
    "options": [
      {
        "text": "Azure DDoS Protection",
        "rationale": "Azure DDoS Protection provides enhanced DDoS mitigation features to defend against DDoS attacks.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Entra Privileged Identity Management (PIM)",
        "rationale": "Microsoft Entra Privileged Identity Management (PIM) is a service that enables you to manage, control, and monitor access to important resources in your organization.",
        "isCorrect": true
      },
      {
        "text": "Microsoft Purview Audit",
        "rationale": "Microsoft Purview Audit helps you investigate specific activities across your organization.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Purview Compliance Manager",
        "rationale": "Microsoft Purview Compliance Manager helps you manage your organization's compliance requirements with greater ease and convenience.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 25,
    "category": "Capabilities of Microsoft Entra",
    "question": "Which of the following allows you to balance your organization's need for security and employee productivity with the right processes and visibility?",
    "options": [
      {
        "text": "Microsoft Entra Identity Governance",
        "rationale": "Microsoft Entra Identity Governance allows you to balance your organization's need for security and employee productivity with the right processes and visibility.",
        "isCorrect": true
      },
      {
        "text": "Microsoft Defender for Cloud",
        "rationale": "Microsoft Defender for Cloud is a cloud-native application protection platform (CNAPP) with security posture management and threat protection capabilities.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Entra Privileged Identity Management (PIM)",
        "rationale": "Microsoft Entra Privileged Identity Management (PIM) is a service that enables you to manage, control, and monitor access to important resources in your organization.",
        "isCorrect": false
      },
      {
        "text": "Availability",
        "rationale": "Availability is the principle of ensuring that authorized users have access to information and associated assets when required.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 26,
    "category": "Capabilities of Microsoft Entra",
    "question": "Which of the following provides secure interactions with external users, including customers and partners?",
    "options": [
      {
        "text": "Microsoft Defender for Identity",
        "rationale": "Microsoft Defender for Identity is a cloud-based security solution that leverages your on-premises Active Directory signals to identify, detect, and investigate advanced threats.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Purview Communication Compliance",
        "rationale": "Microsoft Purview Communication Compliance helps you minimize communication risks by helping you detect, capture, and act on inappropriate messages in your organization.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Entra External ID",
        "rationale": "Microsoft Entra External ID provides secure interactions with external users, including customers and partners.",
        "isCorrect": true
      },
      {
        "text": "Zero Trust",
        "rationale": "Zero Trust is a security model based on the principle of 'never trust, always verify'.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 27,
    "category": "Capabilities of Microsoft Entra",
    "question": "Which of the following provides managed domain services such as domain join, group policy, LDAP, and Kerberos/NTLM authentication?",
    "options": [
      {
        "text": "Microsoft Defender for Identity",
        "rationale": "Microsoft Defender for Identity is a cloud-based security solution that leverages your on-premises Active Directory signals to identify, detect, and investigate advanced threats.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Entra ID Protection",
        "rationale": "Microsoft Entra ID Protection automates the detection and remediation of identity-based risks.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Entra Domain Services",
        "rationale": "Microsoft Entra Domain Services provides managed domain services such as domain join, group policy, LDAP, and Kerberos/NTLM authentication.",
        "isCorrect": true
      },
      {
        "text": "Single Sign-On (SSO)",
        "rationale": "Single Sign-On (SSO) is an authentication method that enables users to securely authenticate with multiple applications and websites by using just one set of credentials.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 28,
    "category": "Capabilities of Microsoft Security Solutions",
    "question": "Which of the following is a cloud-native application protection platform (CNAPP) with security posture management and threat protection capabilities?",
    "options": [
      {
        "text": "Microsoft Defender for Cloud Apps",
        "rationale": "Microsoft Defender for Cloud Apps is a Cloud Access Security Broker (CASB) that operates on multiple clouds.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Defender for Cloud",
        "rationale": "Microsoft Defender for Cloud is a cloud-native application protection platform (CNAPP) with security posture management and threat protection capabilities.",
        "isCorrect": true
      },
      {
        "text": "Accounting",
        "rationale": "Accounting is the process of tracking user activity and resource utilization.",
        "isCorrect": false
      },
      {
        "text": "Hashing",
        "rationale": "Hashing is the process of converting data into a fixed-size string of characters, which is typically a digest that represents the data.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 29,
    "category": "Capabilities of Microsoft Security Solutions",
    "question": "Which of the following is an enterprise endpoint security platform designed to help enterprise networks prevent, detect, investigate, and respond to advanced threats?",
    "options": [
      {
        "text": "Microsoft Purview",
        "rationale": "Microsoft Purview is a family of data governance, risk, and compliance solutions that can help you get a single, unified view into your data.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Defender for Endpoint",
        "rationale": "Microsoft Defender for Endpoint is an enterprise endpoint security platform designed to help enterprise networks prevent, detect, investigate, and respond to advanced threats.",
        "isCorrect": true
      },
      {
        "text": "Microsoft Privacy Statement",
        "rationale": "Microsoft Privacy Statement explains what personal data Microsoft collects, how Microsoft uses it, and for what purposes.",
        "isCorrect": false
      },
      {
        "text": "Data sovereignty",
        "rationale": "Data sovereignty refers to the concept that data is subject to the laws and governance structures within the nation it is collected.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 30,
    "category": "Capabilities of Microsoft Security Solutions",
    "question": "Which of the following safeguards your organization against malicious threats posed by email messages, links (URLs), and collaboration tools?",
    "options": [
      {
        "text": "Microsoft Defender for Office 365",
        "rationale": "Microsoft Defender for Office 365 safeguards your organization against malicious threats posed by email messages, links (URLs), and collaboration tools.",
        "isCorrect": true
      },
      {
        "text": "Microsoft Defender for Identity",
        "rationale": "Microsoft Defender for Identity is a cloud-based security solution that leverages your on-premises Active Directory signals to identify, detect, and investigate advanced threats.",
        "isCorrect": false
      },
      {
        "text": "Passwordless authentication",
        "rationale": "Passwordless authentication is an authentication method that replaces passwords with a more secure alternative, such as biometrics or a hardware token.",
        "isCorrect": false
      },
      {
        "text": "Data Protection Addendum (DPA)",
        "rationale": "Data Protection Addendum (DPA) defines the data processing and security terms for online services.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 31,
    "category": "Capabilities of Microsoft Security Solutions",
    "question": "Which of the following is a cloud-based security solution that leverages your on-premises Active Directory signals to identify, detect, and investigate advanced threats?",
    "options": [
      {
        "text": "Service Trust Portal",
        "rationale": "Service Trust Portal provides a variety of content, tools, and other resources about Microsoft security, privacy, and compliance practices.",
        "isCorrect": false
      },
      {
        "text": "Authentication",
        "rationale": "Authentication is the process of proving that a person or entity is who they claim to be.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Entra Identity Governance",
        "rationale": "Microsoft Entra Identity Governance allows you to balance your organization's need for security and employee productivity with the right processes and visibility.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Defender for Identity",
        "rationale": "Microsoft Defender for Identity is a cloud-based security solution that leverages your on-premises Active Directory signals to identify, detect, and investigate advanced threats.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 32,
    "category": "Capabilities of Microsoft Security Solutions",
    "question": "Which of the following is a Cloud Access Security Broker (CASB) that operates on multiple clouds?",
    "options": [
      {
        "text": "Microsoft Entra Identity Governance",
        "rationale": "Microsoft Entra Identity Governance allows you to balance your organization's need for security and employee productivity with the right processes and visibility.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Defender for Cloud Apps",
        "rationale": "Microsoft Defender for Cloud Apps is a Cloud Access Security Broker (CASB) that operates on multiple clouds.",
        "isCorrect": true
      },
      {
        "text": "Microsoft Defender for Identity",
        "rationale": "Microsoft Defender for Identity is a cloud-based security solution that leverages your on-premises Active Directory signals to identify, detect, and investigate advanced threats.",
        "isCorrect": false
      },
      {
        "text": "Single Sign-On (SSO)",
        "rationale": "Single Sign-On (SSO) is an authentication method that enables users to securely authenticate with multiple applications and websites by using just one set of credentials.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 33,
    "category": "Capabilities of Microsoft Security Solutions",
    "question": "Which of the following is a scalable, cloud-native, security information and event management (SIEM) and security orchestration, automation, and response (SOAR) solution?",
    "options": [
      {
        "text": "Microsoft Purview Communication Compliance",
        "rationale": "Microsoft Purview Communication Compliance helps you minimize communication risks by helping you detect, capture, and act on inappropriate messages in your organization.",
        "isCorrect": false
      },
      {
        "text": "Data sovereignty",
        "rationale": "Data sovereignty refers to the concept that data is subject to the laws and governance structures within the nation it is collected.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Sentinel",
        "rationale": "Microsoft Sentinel is a scalable, cloud-native, security information and event management (SIEM) and security orchestration, automation, and response (SOAR) solution.",
        "isCorrect": true
      },
      {
        "text": "Integrity",
        "rationale": "Integrity is the principle of safeguarding the accuracy and completeness of information and processing methods.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 34,
    "category": "Capabilities of Microsoft Security Solutions",
    "question": "Which of the following is a unified pre- and post-breach enterprise defense suite that natively coordinates detection, prevention, investigation, and response across endpoints, identities, email, and applications?",
    "options": [
      {
        "text": "Microsoft 365 Defender",
        "rationale": "Microsoft 365 Defender is a unified pre- and post-breach enterprise defense suite that natively coordinates detection, prevention, investigation, and response across endpoints, identities, email, and applications.",
        "isCorrect": true
      },
      {
        "text": "Multi-Factor Authentication (MFA)",
        "rationale": "Multi-Factor Authentication (MFA) is a process where a user is prompted during the sign-in process for an additional form of identification.",
        "isCorrect": false
      },
      {
        "text": "Accounting",
        "rationale": "Accounting is the process of tracking user activity and resource utilization.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Entra Identity Governance",
        "rationale": "Microsoft Entra Identity Governance allows you to balance your organization's need for security and employee productivity with the right processes and visibility.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 35,
    "category": "Capabilities of Microsoft Security Solutions",
    "question": "Which of the following is a managed, cloud-based network security service that protects your Azure Virtual Network resources?",
    "options": [
      {
        "text": "Microsoft Entra Identity Governance",
        "rationale": "Microsoft Entra Identity Governance allows you to balance your organization's need for security and employee productivity with the right processes and visibility.",
        "isCorrect": false
      },
      {
        "text": "Data residency",
        "rationale": "Data residency refers to the physical or geographic location of an organization's data or information.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Purview Data Lifecycle Management",
        "rationale": "Microsoft Purview Data Lifecycle Management helps you govern your data for compliance or regulatory requirements.",
        "isCorrect": false
      },
      {
        "text": "Azure Firewall",
        "rationale": "Azure Firewall is a managed, cloud-based network security service that protects your Azure Virtual Network resources.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 36,
    "category": "Capabilities of Microsoft Security Solutions",
    "question": "Which of the following provides enhanced DDoS mitigation features to defend against DDoS attacks?",
    "options": [
      {
        "text": "Data privacy",
        "rationale": "Data privacy refers to the proper handling of data, focusing on compliance with data protection regulations.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Purview Data Loss Prevention (DLP)",
        "rationale": "Microsoft Purview Data Loss Prevention (DLP) helps you prevent the unintentional or accidental sharing of sensitive information.",
        "isCorrect": false
      },
      {
        "text": "Symmetric encryption",
        "rationale": "Symmetric encryption is a type of encryption where the same key is used to encrypt and decrypt data.",
        "isCorrect": false
      },
      {
        "text": "Azure DDoS Protection",
        "rationale": "Azure DDoS Protection provides enhanced DDoS mitigation features to defend against DDoS attacks.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 37,
    "category": "Capabilities of Microsoft Security Solutions",
    "question": "Which of the following provides centralized protection of your web applications from common exploits and vulnerabilities?",
    "options": [
      {
        "text": "Microsoft Purview eDiscovery",
        "rationale": "Microsoft Purview eDiscovery is the process of identifying and delivering electronic information that can be used as evidence in legal cases.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Entra Conditional Access",
        "rationale": "Microsoft Entra Conditional Access is the tool used by Microsoft Entra ID to bring signals together, to make decisions, and enforce organizational policies.",
        "isCorrect": false
      },
      {
        "text": "Azure Web Application Firewall (WAF)",
        "rationale": "Azure Web Application Firewall (WAF) provides centralized protection of your web applications from common exploits and vulnerabilities.",
        "isCorrect": true
      },
      {
        "text": "Microsoft Privacy Statement",
        "rationale": "Microsoft Privacy Statement explains what personal data Microsoft collects, how Microsoft uses it, and for what purposes.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 38,
    "category": "Capabilities of Microsoft Security Solutions",
    "question": "Which of the following is a cloud service for securely storing and accessing secrets, keys, and certificates?",
    "options": [
      {
        "text": "Azure Key Vault",
        "rationale": "Azure Key Vault is a cloud service for securely storing and accessing secrets, keys, and certificates.",
        "isCorrect": true
      },
      {
        "text": "Integrity",
        "rationale": "Integrity is the principle of safeguarding the accuracy and completeness of information and processing methods.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Defender for Cloud Apps",
        "rationale": "Microsoft Defender for Cloud Apps is a Cloud Access Security Broker (CASB) that operates on multiple clouds.",
        "isCorrect": false
      },
      {
        "text": "Service Trust Portal",
        "rationale": "Service Trust Portal provides a variety of content, tools, and other resources about Microsoft security, privacy, and compliance practices.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 39,
    "category": "Capabilities of Microsoft Security Solutions",
    "question": "Which of the following is a fully managed service that provides more secure and seamless Remote Desktop Protocol (RDP) and Secure Shell Protocol (SSH) access to virtual machines?",
    "options": [
      {
        "text": "Azure Bastion",
        "rationale": "Azure Bastion is a fully managed service that provides more secure and seamless Remote Desktop Protocol (RDP) and Secure Shell Protocol (SSH) access to virtual machines.",
        "isCorrect": true
      },
      {
        "text": "Microsoft Defender for Endpoint",
        "rationale": "Microsoft Defender for Endpoint is an enterprise endpoint security platform designed to help enterprise networks prevent, detect, investigate, and respond to advanced threats.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Entra Conditional Access",
        "rationale": "Microsoft Entra Conditional Access is the tool used by Microsoft Entra ID to bring signals together, to make decisions, and enforce organizational policies.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Defender for Office 365",
        "rationale": "Microsoft Defender for Office 365 safeguards your organization against malicious threats posed by email messages, links (URLs), and collaboration tools.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 40,
    "category": "Capabilities of Microsoft Compliance Solutions",
    "question": "Which of the following is a family of data governance, risk, and compliance solutions that can help you get a single, unified view into your data?",
    "options": [
      {
        "text": "Microsoft Defender for Office 365",
        "rationale": "Microsoft Defender for Office 365 safeguards your organization against malicious threats posed by email messages, links (URLs), and collaboration tools.",
        "isCorrect": false
      },
      {
        "text": "Microsoft 365 Defender",
        "rationale": "Microsoft 365 Defender is a unified pre- and post-breach enterprise defense suite that natively coordinates detection, prevention, investigation, and response across endpoints, identities, email, and applications.",
        "isCorrect": false
      },
      {
        "text": "Encryption",
        "rationale": "Encryption is the process of converting plaintext into ciphertext to prevent unauthorized access.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Purview",
        "rationale": "Microsoft Purview is a family of data governance, risk, and compliance solutions that can help you get a single, unified view into your data.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 41,
    "category": "Capabilities of Microsoft Compliance Solutions",
    "question": "Which of the following helps you prevent the unintentional or accidental sharing of sensitive information?",
    "options": [
      {
        "text": "Microsoft Purview Data Loss Prevention (DLP)",
        "rationale": "Microsoft Purview Data Loss Prevention (DLP) helps you prevent the unintentional or accidental sharing of sensitive information.",
        "isCorrect": true
      },
      {
        "text": "Azure Bastion",
        "rationale": "Azure Bastion is a fully managed service that provides more secure and seamless Remote Desktop Protocol (RDP) and Secure Shell Protocol (SSH) access to virtual machines.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Purview Audit",
        "rationale": "Microsoft Purview Audit helps you investigate specific activities across your organization.",
        "isCorrect": false
      },
      {
        "text": "Accounting",
        "rationale": "Accounting is the process of tracking user activity and resource utilization.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 42,
    "category": "Capabilities of Microsoft Compliance Solutions",
    "question": "Which of the following helps you discover, classify, and protect sensitive information wherever it lives or travels?",
    "options": [
      {
        "text": "Microsoft Entra Identity Governance",
        "rationale": "Microsoft Entra Identity Governance allows you to balance your organization's need for security and employee productivity with the right processes and visibility.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Purview Insider Risk Management",
        "rationale": "Microsoft Purview Insider Risk Management helps you minimize internal risks by enabling you to detect, investigate, and act on malicious and inadvertent activities in your organization.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Defender for Cloud",
        "rationale": "Microsoft Defender for Cloud is a cloud-native application protection platform (CNAPP) with security posture management and threat protection capabilities.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Purview Information Protection",
        "rationale": "Microsoft Purview Information Protection helps you discover, classify, and protect sensitive information wherever it lives or travels.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 43,
    "category": "Capabilities of Microsoft Compliance Solutions",
    "question": "Which of the following helps you govern your data for compliance or regulatory requirements?",
    "options": [
      {
        "text": "Online Services Terms (OST)",
        "rationale": "Online Services Terms (OST) is a legal agreement between Microsoft and the customer that details the obligations by both parties with respect to the processing and security of customer data and personal data.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Purview Data Lifecycle Management",
        "rationale": "Microsoft Purview Data Lifecycle Management helps you govern your data for compliance or regulatory requirements.",
        "isCorrect": true
      },
      {
        "text": "Authorization",
        "rationale": "Authorization is the process of granting or denying access to a network resource.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Entra Identity Governance",
        "rationale": "Microsoft Entra Identity Governance allows you to balance your organization's need for security and employee productivity with the right processes and visibility.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 44,
    "category": "Capabilities of Microsoft Compliance Solutions",
    "question": "Which of the following is the process of identifying and delivering electronic information that can be used as evidence in legal cases?",
    "options": [
      {
        "text": "Microsoft Purview Data Loss Prevention (DLP)",
        "rationale": "Microsoft Purview Data Loss Prevention (DLP) helps you prevent the unintentional or accidental sharing of sensitive information.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Purview eDiscovery",
        "rationale": "Microsoft Purview eDiscovery is the process of identifying and delivering electronic information that can be used as evidence in legal cases.",
        "isCorrect": true
      },
      {
        "text": "Microsoft Privacy Statement",
        "rationale": "Microsoft Privacy Statement explains what personal data Microsoft collects, how Microsoft uses it, and for what purposes.",
        "isCorrect": false
      },
      {
        "text": "Multi-Factor Authentication (MFA)",
        "rationale": "Multi-Factor Authentication (MFA) is a process where a user is prompted during the sign-in process for an additional form of identification.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 45,
    "category": "Capabilities of Microsoft Compliance Solutions",
    "question": "Which of the following helps you investigate specific activities across your organization?",
    "options": [
      {
        "text": "Microsoft Purview Audit",
        "rationale": "Microsoft Purview Audit helps you investigate specific activities across your organization.",
        "isCorrect": true
      },
      {
        "text": "Identity as the primary security perimeter",
        "rationale": "Identity as the primary security perimeter is the concept that identity is the new control plane for security, replacing the traditional network perimeter.",
        "isCorrect": false
      },
      {
        "text": "Multi-Factor Authentication (MFA)",
        "rationale": "Multi-Factor Authentication (MFA) is a process where a user is prompted during the sign-in process for an additional form of identification.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Defender for Endpoint",
        "rationale": "Microsoft Defender for Endpoint is an enterprise endpoint security platform designed to help enterprise networks prevent, detect, investigate, and respond to advanced threats.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 46,
    "category": "Capabilities of Microsoft Compliance Solutions",
    "question": "Which of the following helps you minimize internal risks by enabling you to detect, investigate, and act on malicious and inadvertent activities in your organization?",
    "options": [
      {
        "text": "Accounting",
        "rationale": "Accounting is the process of tracking user activity and resource utilization.",
        "isCorrect": false
      },
      {
        "text": "Defense in Depth",
        "rationale": "Defense in Depth is a strategy that employs a series of mechanisms to slow the advance of an attack aimed at acquiring unauthorized access to information.",
        "isCorrect": false
      },
      {
        "text": "Federation",
        "rationale": "Federation is a collection of domains that have established trust for identity authentication and access.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Purview Insider Risk Management",
        "rationale": "Microsoft Purview Insider Risk Management helps you minimize internal risks by enabling you to detect, investigate, and act on malicious and inadvertent activities in your organization.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 47,
    "category": "Capabilities of Microsoft Compliance Solutions",
    "question": "Which of the following helps you minimize communication risks by helping you detect, capture, and act on inappropriate messages in your organization?",
    "options": [
      {
        "text": "Azure DDoS Protection",
        "rationale": "Azure DDoS Protection provides enhanced DDoS mitigation features to defend against DDoS attacks.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Purview Communication Compliance",
        "rationale": "Microsoft Purview Communication Compliance helps you minimize communication risks by helping you detect, capture, and act on inappropriate messages in your organization.",
        "isCorrect": true
      },
      {
        "text": "Microsoft Purview Audit",
        "rationale": "Microsoft Purview Audit helps you investigate specific activities across your organization.",
        "isCorrect": false
      },
      {
        "text": "Asymmetric encryption",
        "rationale": "Asymmetric encryption is a type of encryption where a public key is used to encrypt data and a private key is used to decrypt it.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 48,
    "category": "Capabilities of Microsoft Compliance Solutions",
    "question": "Which of the following helps you manage your organization's compliance requirements with greater ease and convenience?",
    "options": [
      {
        "text": "Microsoft Defender for Identity",
        "rationale": "Microsoft Defender for Identity is a cloud-based security solution that leverages your on-premises Active Directory signals to identify, detect, and investigate advanced threats.",
        "isCorrect": false
      },
      {
        "text": "Service Trust Portal",
        "rationale": "Service Trust Portal provides a variety of content, tools, and other resources about Microsoft security, privacy, and compliance practices.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Purview Information Protection",
        "rationale": "Microsoft Purview Information Protection helps you discover, classify, and protect sensitive information wherever it lives or travels.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Purview Compliance Manager",
        "rationale": "Microsoft Purview Compliance Manager helps you manage your organization's compliance requirements with greater ease and convenience.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 49,
    "category": "Capabilities of Microsoft Compliance Solutions",
    "question": "Which of the following provides a variety of content, tools, and other resources about Microsoft security, privacy, and compliance practices?",
    "options": [
      {
        "text": "Microsoft Entra Conditional Access",
        "rationale": "Microsoft Entra Conditional Access is the tool used by Microsoft Entra ID to bring signals together, to make decisions, and enforce organizational policies.",
        "isCorrect": false
      },
      {
        "text": "Service Trust Portal",
        "rationale": "Service Trust Portal provides a variety of content, tools, and other resources about Microsoft security, privacy, and compliance practices.",
        "isCorrect": true
      },
      {
        "text": "Azure Bastion",
        "rationale": "Azure Bastion is a fully managed service that provides more secure and seamless Remote Desktop Protocol (RDP) and Secure Shell Protocol (SSH) access to virtual machines.",
        "isCorrect": false
      },
      {
        "text": "Encryption",
        "rationale": "Encryption is the process of converting plaintext into ciphertext to prevent unauthorized access.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 50,
    "category": "Capabilities of Microsoft Compliance Solutions",
    "question": "Which of the following explains what personal data Microsoft collects, how Microsoft uses it, and for what purposes?",
    "options": [
      {
        "text": "Microsoft Purview Data Lifecycle Management",
        "rationale": "Microsoft Purview Data Lifecycle Management helps you govern your data for compliance or regulatory requirements.",
        "isCorrect": false
      },
      {
        "text": "Online Services Terms (OST)",
        "rationale": "Online Services Terms (OST) is a legal agreement between Microsoft and the customer that details the obligations by both parties with respect to the processing and security of customer data and personal data.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Privacy Statement",
        "rationale": "Microsoft Privacy Statement explains what personal data Microsoft collects, how Microsoft uses it, and for what purposes.",
        "isCorrect": true
      },
      {
        "text": "Microsoft Entra Identity Governance",
        "rationale": "Microsoft Entra Identity Governance allows you to balance your organization's need for security and employee productivity with the right processes and visibility.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 51,
    "category": "Capabilities of Microsoft Compliance Solutions",
    "question": "Which of the following is a legal agreement between Microsoft and the customer that details the obligations by both parties with respect to the processing and security of customer data and personal data?",
    "options": [
      {
        "text": "Azure Bastion",
        "rationale": "Azure Bastion is a fully managed service that provides more secure and seamless Remote Desktop Protocol (RDP) and Secure Shell Protocol (SSH) access to virtual machines.",
        "isCorrect": false
      },
      {
        "text": "Multi-Factor Authentication (MFA)",
        "rationale": "Multi-Factor Authentication (MFA) is a process where a user is prompted during the sign-in process for an additional form of identification.",
        "isCorrect": false
      },
      {
        "text": "Online Services Terms (OST)",
        "rationale": "Online Services Terms (OST) is a legal agreement between Microsoft and the customer that details the obligations by both parties with respect to the processing and security of customer data and personal data.",
        "isCorrect": true
      },
      {
        "text": "Microsoft Defender for Endpoint",
        "rationale": "Microsoft Defender for Endpoint is an enterprise endpoint security platform designed to help enterprise networks prevent, detect, investigate, and respond to advanced threats.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 52,
    "category": "Capabilities of Microsoft Compliance Solutions",
    "question": "Which of the following defines the data processing and security terms for online services?",
    "options": [
      {
        "text": "Microsoft Purview Compliance Manager",
        "rationale": "Microsoft Purview Compliance Manager helps you manage your organization's compliance requirements with greater ease and convenience.",
        "isCorrect": false
      },
      {
        "text": "Asymmetric encryption",
        "rationale": "Asymmetric encryption is a type of encryption where a public key is used to encrypt data and a private key is used to decrypt it.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Entra External ID",
        "rationale": "Microsoft Entra External ID provides secure interactions with external users, including customers and partners.",
        "isCorrect": false
      },
      {
        "text": "Data Protection Addendum (DPA)",
        "rationale": "Data Protection Addendum (DPA) defines the data processing and security terms for online services.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 53,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "What is the primary function of Zero Trust?",
    "options": [
      {
        "text": "It is a security model based on the principle of 'never trust, always verify'",
        "rationale": "This is the correct definition of Zero Trust.",
        "isCorrect": true
      },
      {
        "text": "It provides a variety of content, tools, and other resources about Microsoft security, privacy, and compliance practices",
        "rationale": "This describes Service Trust Portal.",
        "isCorrect": false
      },
      {
        "text": "It provides managed domain services such as domain join, group policy, LDAP, and Kerberos/NTLM authentication",
        "rationale": "This describes Microsoft Entra Domain Services.",
        "isCorrect": false
      },
      {
        "text": "It provides secure interactions with external users, including customers and partners",
        "rationale": "This describes Microsoft Entra External ID.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 54,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "What is the primary function of Defense in Depth?",
    "options": [
      {
        "text": "It is a managed, cloud-based network security service that protects your Azure Virtual Network resources",
        "rationale": "This describes Azure Firewall.",
        "isCorrect": false
      },
      {
        "text": "It is a strategy that employs a series of mechanisms to slow the advance of an attack aimed at acquiring unauthorized access to information",
        "rationale": "This is the correct definition of Defense in Depth.",
        "isCorrect": true
      },
      {
        "text": "It is the process of proving that a person or entity is who they claim to be",
        "rationale": "This describes Authentication.",
        "isCorrect": false
      },
      {
        "text": "It helps you govern your data for compliance or regulatory requirements",
        "rationale": "This describes Microsoft Purview Data Lifecycle Management.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 55,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "What is the primary function of Confidentiality?",
    "options": [
      {
        "text": "It is the principle of ensuring that data is accessible only to those authorized to have access",
        "rationale": "This is the correct definition of Confidentiality.",
        "isCorrect": true
      },
      {
        "text": "It helps you manage your organization's compliance requirements with greater ease and convenience",
        "rationale": "This describes Microsoft Purview Compliance Manager.",
        "isCorrect": false
      },
      {
        "text": "It provides secure interactions with external users, including customers and partners",
        "rationale": "This describes Microsoft Entra External ID.",
        "isCorrect": false
      },
      {
        "text": "It is the process of converting plaintext into ciphertext to prevent unauthorized access",
        "rationale": "This describes Encryption.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 56,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "What is the primary function of Integrity?",
    "options": [
      {
        "text": "It is the principle of safeguarding the accuracy and completeness of information and processing methods",
        "rationale": "This is the correct definition of Integrity.",
        "isCorrect": true
      },
      {
        "text": "It is the principle of ensuring that data is accessible only to those authorized to have access",
        "rationale": "This describes Confidentiality.",
        "isCorrect": false
      },
      {
        "text": "It is a collection of domains that have established trust for identity authentication and access",
        "rationale": "This describes Federation.",
        "isCorrect": false
      },
      {
        "text": "It is the process of granting or denying access to a network resource",
        "rationale": "This describes Authorization.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 57,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "What is the primary function of Availability?",
    "options": [
      {
        "text": "It is a security model based on the principle of 'never trust, always verify'",
        "rationale": "This describes Zero Trust.",
        "isCorrect": false
      },
      {
        "text": "It is the principle of ensuring that authorized users have access to information and associated assets when required",
        "rationale": "This is the correct definition of Availability.",
        "isCorrect": true
      },
      {
        "text": "It helps you prevent the unintentional or accidental sharing of sensitive information",
        "rationale": "This describes Microsoft Purview Data Loss Prevention (DLP).",
        "isCorrect": false
      },
      {
        "text": "It is a cloud-based identity and access management service",
        "rationale": "This describes Microsoft Entra ID (formerly Azure AD).",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 58,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "What is the primary function of Authentication?",
    "options": [
      {
        "text": "It is an authentication method that enables users to securely authenticate with multiple applications and websites by using just one set of credentials",
        "rationale": "This describes Single Sign-On (SSO).",
        "isCorrect": false
      },
      {
        "text": "It automates the detection and remediation of identity-based risks",
        "rationale": "This describes Microsoft Entra ID Protection.",
        "isCorrect": false
      },
      {
        "text": "It is the process of proving that a person or entity is who they claim to be",
        "rationale": "This is the correct definition of Authentication.",
        "isCorrect": true
      },
      {
        "text": "It is a scalable, cloud-native, security information and event management (SIEM) and security orchestration, automation, and response (SOAR) solution",
        "rationale": "This describes Microsoft Sentinel.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 59,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "What is the primary function of Authorization?",
    "options": [
      {
        "text": "It is the process of converting plaintext into ciphertext to prevent unauthorized access",
        "rationale": "This describes Encryption.",
        "isCorrect": false
      },
      {
        "text": "It defines the data processing and security terms for online services",
        "rationale": "This describes Data Protection Addendum (DPA).",
        "isCorrect": false
      },
      {
        "text": "It is the process of granting or denying access to a network resource",
        "rationale": "This is the correct definition of Authorization.",
        "isCorrect": true
      },
      {
        "text": "It is a strategy that employs a series of mechanisms to slow the advance of an attack aimed at acquiring unauthorized access to information",
        "rationale": "This describes Defense in Depth.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 60,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "What is the primary function of Accounting?",
    "options": [
      {
        "text": "It is a collection of domains that have established trust for identity authentication and access",
        "rationale": "This describes Federation.",
        "isCorrect": false
      },
      {
        "text": "It is a family of data governance, risk, and compliance solutions that can help you get a single, unified view into your data",
        "rationale": "This describes Microsoft Purview.",
        "isCorrect": false
      },
      {
        "text": "It provides secure interactions with external users, including customers and partners",
        "rationale": "This describes Microsoft Entra External ID.",
        "isCorrect": false
      },
      {
        "text": "It is the process of tracking user activity and resource utilization",
        "rationale": "This is the correct definition of Accounting.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 61,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "What is the primary function of Identity as the primary security perimeter?",
    "options": [
      {
        "text": "It is a cloud-native application protection platform (CNAPP) with security posture management and threat protection capabilities",
        "rationale": "This describes Microsoft Defender for Cloud.",
        "isCorrect": false
      },
      {
        "text": "It is the process of tracking user activity and resource utilization",
        "rationale": "This describes Accounting.",
        "isCorrect": false
      },
      {
        "text": "It is an enterprise endpoint security platform designed to help enterprise networks prevent, detect, investigate, and respond to advanced threats",
        "rationale": "This describes Microsoft Defender for Endpoint.",
        "isCorrect": false
      },
      {
        "text": "It is the concept that identity is the new control plane for security, replacing the traditional network perimeter",
        "rationale": "This is the correct definition of Identity as the primary security perimeter.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 62,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "What is the primary function of Federation?",
    "options": [
      {
        "text": "It provides centralized protection of your web applications from common exploits and vulnerabilities",
        "rationale": "This describes Azure Web Application Firewall (WAF).",
        "isCorrect": false
      },
      {
        "text": "It is a collection of domains that have established trust for identity authentication and access",
        "rationale": "This is the correct definition of Federation.",
        "isCorrect": true
      },
      {
        "text": "It is the principle of ensuring that data is accessible only to those authorized to have access",
        "rationale": "This describes Confidentiality.",
        "isCorrect": false
      },
      {
        "text": "It is an authentication method that replaces passwords with a more secure alternative, such as biometrics or a hardware token",
        "rationale": "This describes Passwordless authentication.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 63,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "What is the primary function of Single Sign-On (SSO)?",
    "options": [
      {
        "text": "It is an authentication method that enables users to securely authenticate with multiple applications and websites by using just one set of credentials",
        "rationale": "This is the correct definition of Single Sign-On (SSO).",
        "isCorrect": true
      },
      {
        "text": "It allows you to balance your organization's need for security and employee productivity with the right processes and visibility",
        "rationale": "This describes Microsoft Entra Identity Governance.",
        "isCorrect": false
      },
      {
        "text": "It is a type of encryption where the same key is used to encrypt and decrypt data",
        "rationale": "This describes Symmetric encryption.",
        "isCorrect": false
      },
      {
        "text": "It is a process where a user is prompted during the sign-in process for an additional form of identification",
        "rationale": "This describes Multi-Factor Authentication (MFA).",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 64,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "What is the primary function of Multi-Factor Authentication (MFA)?",
    "options": [
      {
        "text": "It explains what personal data Microsoft collects, how Microsoft uses it, and for what purposes",
        "rationale": "This describes Microsoft Privacy Statement.",
        "isCorrect": false
      },
      {
        "text": "It is a family of data governance, risk, and compliance solutions that can help you get a single, unified view into your data",
        "rationale": "This describes Microsoft Purview.",
        "isCorrect": false
      },
      {
        "text": "It is a fully managed service that provides more secure and seamless Remote Desktop Protocol (RDP) and Secure Shell Protocol (SSH) access to virtual machines",
        "rationale": "This describes Azure Bastion.",
        "isCorrect": false
      },
      {
        "text": "It is a process where a user is prompted during the sign-in process for an additional form of identification",
        "rationale": "This is the correct definition of Multi-Factor Authentication (MFA).",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 65,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "What is the primary function of Passwordless authentication?",
    "options": [
      {
        "text": "It is an enterprise endpoint security platform designed to help enterprise networks prevent, detect, investigate, and respond to advanced threats",
        "rationale": "This describes Microsoft Defender for Endpoint.",
        "isCorrect": false
      },
      {
        "text": "It refers to the physical or geographic location of an organization's data or information",
        "rationale": "This describes Data residency.",
        "isCorrect": false
      },
      {
        "text": "It allows you to balance your organization's need for security and employee productivity with the right processes and visibility",
        "rationale": "This describes Microsoft Entra Identity Governance.",
        "isCorrect": false
      },
      {
        "text": "It is an authentication method that replaces passwords with a more secure alternative, such as biometrics or a hardware token",
        "rationale": "This is the correct definition of Passwordless authentication.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 66,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "What is the primary function of Hashing?",
    "options": [
      {
        "text": "It helps you investigate specific activities across your organization",
        "rationale": "This describes Microsoft Purview Audit.",
        "isCorrect": false
      },
      {
        "text": "It is the process of converting data into a fixed-size string of characters, which is typically a digest that represents the data",
        "rationale": "This is the correct definition of Hashing.",
        "isCorrect": true
      },
      {
        "text": "It is a service that enables you to manage, control, and monitor access to important resources in your organization",
        "rationale": "This describes Microsoft Entra Privileged Identity Management (PIM).",
        "isCorrect": false
      },
      {
        "text": "It allows you to balance your organization's need for security and employee productivity with the right processes and visibility",
        "rationale": "This describes Microsoft Entra Identity Governance.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 67,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "What is the primary function of Encryption?",
    "options": [
      {
        "text": "It allows you to balance your organization's need for security and employee productivity with the right processes and visibility",
        "rationale": "This describes Microsoft Entra Identity Governance.",
        "isCorrect": false
      },
      {
        "text": "It is a type of encryption where the same key is used to encrypt and decrypt data",
        "rationale": "This describes Symmetric encryption.",
        "isCorrect": false
      },
      {
        "text": "It is the process of converting plaintext into ciphertext to prevent unauthorized access",
        "rationale": "This is the correct definition of Encryption.",
        "isCorrect": true
      },
      {
        "text": "It is the principle of ensuring that data is accessible only to those authorized to have access",
        "rationale": "This describes Confidentiality.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 68,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "What is the primary function of Symmetric encryption?",
    "options": [
      {
        "text": "It is a Cloud Access Security Broker (CASB) that operates on multiple clouds",
        "rationale": "This describes Microsoft Defender for Cloud Apps.",
        "isCorrect": false
      },
      {
        "text": "It is a cloud service for securely storing and accessing secrets, keys, and certificates",
        "rationale": "This describes Azure Key Vault.",
        "isCorrect": false
      },
      {
        "text": "It helps you minimize internal risks by enabling you to detect, investigate, and act on malicious and inadvertent activities in your organization",
        "rationale": "This describes Microsoft Purview Insider Risk Management.",
        "isCorrect": false
      },
      {
        "text": "It is a type of encryption where the same key is used to encrypt and decrypt data",
        "rationale": "This is the correct definition of Symmetric encryption.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 69,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "What is the primary function of Asymmetric encryption?",
    "options": [
      {
        "text": "It is a type of encryption where a public key is used to encrypt data and a private key is used to decrypt it",
        "rationale": "This is the correct definition of Asymmetric encryption.",
        "isCorrect": true
      },
      {
        "text": "It is an authentication method that replaces passwords with a more secure alternative, such as biometrics or a hardware token",
        "rationale": "This describes Passwordless authentication.",
        "isCorrect": false
      },
      {
        "text": "It helps you govern your data for compliance or regulatory requirements",
        "rationale": "This describes Microsoft Purview Data Lifecycle Management.",
        "isCorrect": false
      },
      {
        "text": "It automates the detection and remediation of identity-based risks",
        "rationale": "This describes Microsoft Entra ID Protection.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 70,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "What is the primary function of Data residency?",
    "options": [
      {
        "text": "It is a family of data governance, risk, and compliance solutions that can help you get a single, unified view into your data",
        "rationale": "This describes Microsoft Purview.",
        "isCorrect": false
      },
      {
        "text": "It refers to the physical or geographic location of an organization's data or information",
        "rationale": "This is the correct definition of Data residency.",
        "isCorrect": true
      },
      {
        "text": "It helps you minimize communication risks by helping you detect, capture, and act on inappropriate messages in your organization",
        "rationale": "This describes Microsoft Purview Communication Compliance.",
        "isCorrect": false
      },
      {
        "text": "It is a cloud-native application protection platform (CNAPP) with security posture management and threat protection capabilities",
        "rationale": "This describes Microsoft Defender for Cloud.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 71,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "What is the primary function of Data sovereignty?",
    "options": [
      {
        "text": "It is a cloud-based identity and access management service",
        "rationale": "This describes Microsoft Entra ID (formerly Azure AD).",
        "isCorrect": false
      },
      {
        "text": "It refers to the concept that data is subject to the laws and governance structures within the nation it is collected",
        "rationale": "This is the correct definition of Data sovereignty.",
        "isCorrect": true
      },
      {
        "text": "It is a fully managed service that provides more secure and seamless Remote Desktop Protocol (RDP) and Secure Shell Protocol (SSH) access to virtual machines",
        "rationale": "This describes Azure Bastion.",
        "isCorrect": false
      },
      {
        "text": "It is a strategy that employs a series of mechanisms to slow the advance of an attack aimed at acquiring unauthorized access to information",
        "rationale": "This describes Defense in Depth.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 72,
    "category": "Concepts of Security, Compliance, and Identity",
    "question": "What is the primary function of Data privacy?",
    "options": [
      {
        "text": "It refers to the proper handling of data, focusing on compliance with data protection regulations",
        "rationale": "This is the correct definition of Data privacy.",
        "isCorrect": true
      },
      {
        "text": "It is a cloud-based security solution that leverages your on-premises Active Directory signals to identify, detect, and investigate advanced threats",
        "rationale": "This describes Microsoft Defender for Identity.",
        "isCorrect": false
      },
      {
        "text": "It allows you to balance your organization's need for security and employee productivity with the right processes and visibility",
        "rationale": "This describes Microsoft Entra Identity Governance.",
        "isCorrect": false
      },
      {
        "text": "It is the process of tracking user activity and resource utilization",
        "rationale": "This describes Accounting.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 73,
    "category": "Capabilities of Microsoft Entra",
    "question": "What is the primary function of Microsoft Entra ID (formerly Azure AD)?",
    "options": [
      {
        "text": "It is the concept that identity is the new control plane for security, replacing the traditional network perimeter",
        "rationale": "This describes Identity as the primary security perimeter.",
        "isCorrect": false
      },
      {
        "text": "It provides managed domain services such as domain join, group policy, LDAP, and Kerberos/NTLM authentication",
        "rationale": "This describes Microsoft Entra Domain Services.",
        "isCorrect": false
      },
      {
        "text": "It is a cloud-based identity and access management service",
        "rationale": "This is the correct definition of Microsoft Entra ID (formerly Azure AD).",
        "isCorrect": true
      },
      {
        "text": "It is an authentication method that enables users to securely authenticate with multiple applications and websites by using just one set of credentials",
        "rationale": "This describes Single Sign-On (SSO).",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 74,
    "category": "Capabilities of Microsoft Entra",
    "question": "What is the primary function of Microsoft Entra ID Protection?",
    "options": [
      {
        "text": "It is the tool used by Microsoft Entra ID to bring signals together, to make decisions, and enforce organizational policies",
        "rationale": "This describes Microsoft Entra Conditional Access.",
        "isCorrect": false
      },
      {
        "text": "It automates the detection and remediation of identity-based risks",
        "rationale": "This is the correct definition of Microsoft Entra ID Protection.",
        "isCorrect": true
      },
      {
        "text": "It is the concept that identity is the new control plane for security, replacing the traditional network perimeter",
        "rationale": "This describes Identity as the primary security perimeter.",
        "isCorrect": false
      },
      {
        "text": "It helps you discover, classify, and protect sensitive information wherever it lives or travels",
        "rationale": "This describes Microsoft Purview Information Protection.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 75,
    "category": "Capabilities of Microsoft Entra",
    "question": "What is the primary function of Microsoft Entra Conditional Access?",
    "options": [
      {
        "text": "It is the tool used by Microsoft Entra ID to bring signals together, to make decisions, and enforce organizational policies",
        "rationale": "This is the correct definition of Microsoft Entra Conditional Access.",
        "isCorrect": true
      },
      {
        "text": "It refers to the concept that data is subject to the laws and governance structures within the nation it is collected",
        "rationale": "This describes Data sovereignty.",
        "isCorrect": false
      },
      {
        "text": "It is a service that enables you to manage, control, and monitor access to important resources in your organization",
        "rationale": "This describes Microsoft Entra Privileged Identity Management (PIM).",
        "isCorrect": false
      },
      {
        "text": "It is a Cloud Access Security Broker (CASB) that operates on multiple clouds",
        "rationale": "This describes Microsoft Defender for Cloud Apps.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 76,
    "category": "Capabilities of Microsoft Entra",
    "question": "What is the primary function of Microsoft Entra Privileged Identity Management (PIM)?",
    "options": [
      {
        "text": "It provides secure interactions with external users, including customers and partners",
        "rationale": "This describes Microsoft Entra External ID.",
        "isCorrect": false
      },
      {
        "text": "It is a legal agreement between Microsoft and the customer that details the obligations by both parties with respect to the processing and security of customer data and personal data",
        "rationale": "This describes Online Services Terms (OST).",
        "isCorrect": false
      },
      {
        "text": "It is a service that enables you to manage, control, and monitor access to important resources in your organization",
        "rationale": "This is the correct definition of Microsoft Entra Privileged Identity Management (PIM).",
        "isCorrect": true
      },
      {
        "text": "It allows you to balance your organization's need for security and employee productivity with the right processes and visibility",
        "rationale": "This describes Microsoft Entra Identity Governance.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 77,
    "category": "Capabilities of Microsoft Entra",
    "question": "What is the primary function of Microsoft Entra Identity Governance?",
    "options": [
      {
        "text": "It is the process of converting plaintext into ciphertext to prevent unauthorized access",
        "rationale": "This describes Encryption.",
        "isCorrect": false
      },
      {
        "text": "It is a cloud service for securely storing and accessing secrets, keys, and certificates",
        "rationale": "This describes Azure Key Vault.",
        "isCorrect": false
      },
      {
        "text": "It allows you to balance your organization's need for security and employee productivity with the right processes and visibility",
        "rationale": "This is the correct definition of Microsoft Entra Identity Governance.",
        "isCorrect": true
      },
      {
        "text": "It is a cloud-based identity and access management service",
        "rationale": "This describes Microsoft Entra ID (formerly Azure AD).",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 78,
    "category": "Capabilities of Microsoft Entra",
    "question": "What is the primary function of Microsoft Entra External ID?",
    "options": [
      {
        "text": "It helps you prevent the unintentional or accidental sharing of sensitive information",
        "rationale": "This describes Microsoft Purview Data Loss Prevention (DLP).",
        "isCorrect": false
      },
      {
        "text": "It is the principle of ensuring that authorized users have access to information and associated assets when required",
        "rationale": "This describes Availability.",
        "isCorrect": false
      },
      {
        "text": "It provides secure interactions with external users, including customers and partners",
        "rationale": "This is the correct definition of Microsoft Entra External ID.",
        "isCorrect": true
      },
      {
        "text": "It is the tool used by Microsoft Entra ID to bring signals together, to make decisions, and enforce organizational policies",
        "rationale": "This describes Microsoft Entra Conditional Access.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 79,
    "category": "Capabilities of Microsoft Entra",
    "question": "What is the primary function of Microsoft Entra Domain Services?",
    "options": [
      {
        "text": "It provides enhanced DDoS mitigation features to defend against DDoS attacks",
        "rationale": "This describes Azure DDoS Protection.",
        "isCorrect": false
      },
      {
        "text": "It helps you prevent the unintentional or accidental sharing of sensitive information",
        "rationale": "This describes Microsoft Purview Data Loss Prevention (DLP).",
        "isCorrect": false
      },
      {
        "text": "It provides managed domain services such as domain join, group policy, LDAP, and Kerberos/NTLM authentication",
        "rationale": "This is the correct definition of Microsoft Entra Domain Services.",
        "isCorrect": true
      },
      {
        "text": "It is a managed, cloud-based network security service that protects your Azure Virtual Network resources",
        "rationale": "This describes Azure Firewall.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 80,
    "category": "Capabilities of Microsoft Security Solutions",
    "question": "What is the primary function of Microsoft Defender for Cloud?",
    "options": [
      {
        "text": "It is the concept that identity is the new control plane for security, replacing the traditional network perimeter",
        "rationale": "This describes Identity as the primary security perimeter.",
        "isCorrect": false
      },
      {
        "text": "It allows you to balance your organization's need for security and employee productivity with the right processes and visibility",
        "rationale": "This describes Microsoft Entra Identity Governance.",
        "isCorrect": false
      },
      {
        "text": "It is a cloud-native application protection platform (CNAPP) with security posture management and threat protection capabilities",
        "rationale": "This is the correct definition of Microsoft Defender for Cloud.",
        "isCorrect": true
      },
      {
        "text": "It is a service that enables you to manage, control, and monitor access to important resources in your organization",
        "rationale": "This describes Microsoft Entra Privileged Identity Management (PIM).",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 81,
    "category": "Capabilities of Microsoft Security Solutions",
    "question": "What is the primary function of Microsoft Defender for Endpoint?",
    "options": [
      {
        "text": "It helps you govern your data for compliance or regulatory requirements",
        "rationale": "This describes Microsoft Purview Data Lifecycle Management.",
        "isCorrect": false
      },
      {
        "text": "It is an enterprise endpoint security platform designed to help enterprise networks prevent, detect, investigate, and respond to advanced threats",
        "rationale": "This is the correct definition of Microsoft Defender for Endpoint.",
        "isCorrect": true
      },
      {
        "text": "It provides centralized protection of your web applications from common exploits and vulnerabilities",
        "rationale": "This describes Azure Web Application Firewall (WAF).",
        "isCorrect": false
      },
      {
        "text": "It provides managed domain services such as domain join, group policy, LDAP, and Kerberos/NTLM authentication",
        "rationale": "This describes Microsoft Entra Domain Services.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 82,
    "category": "Capabilities of Microsoft Security Solutions",
    "question": "What is the primary function of Microsoft Defender for Office 365?",
    "options": [
      {
        "text": "It helps you minimize internal risks by enabling you to detect, investigate, and act on malicious and inadvertent activities in your organization",
        "rationale": "This describes Microsoft Purview Insider Risk Management.",
        "isCorrect": false
      },
      {
        "text": "It refers to the physical or geographic location of an organization's data or information",
        "rationale": "This describes Data residency.",
        "isCorrect": false
      },
      {
        "text": "It safeguards your organization against malicious threats posed by email messages, links (URLs), and collaboration tools",
        "rationale": "This is the correct definition of Microsoft Defender for Office 365.",
        "isCorrect": true
      },
      {
        "text": "It is a strategy that employs a series of mechanisms to slow the advance of an attack aimed at acquiring unauthorized access to information",
        "rationale": "This describes Defense in Depth.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 83,
    "category": "Capabilities of Microsoft Security Solutions",
    "question": "What is the primary function of Microsoft Defender for Identity?",
    "options": [
      {
        "text": "It is a scalable, cloud-native, security information and event management (SIEM) and security orchestration, automation, and response (SOAR) solution",
        "rationale": "This describes Microsoft Sentinel.",
        "isCorrect": false
      },
      {
        "text": "It provides enhanced DDoS mitigation features to defend against DDoS attacks",
        "rationale": "This describes Azure DDoS Protection.",
        "isCorrect": false
      },
      {
        "text": "It is a cloud-based security solution that leverages your on-premises Active Directory signals to identify, detect, and investigate advanced threats",
        "rationale": "This is the correct definition of Microsoft Defender for Identity.",
        "isCorrect": true
      },
      {
        "text": "It is a cloud-native application protection platform (CNAPP) with security posture management and threat protection capabilities",
        "rationale": "This describes Microsoft Defender for Cloud.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 84,
    "category": "Capabilities of Microsoft Security Solutions",
    "question": "What is the primary function of Microsoft Defender for Cloud Apps?",
    "options": [
      {
        "text": "It is a managed, cloud-based network security service that protects your Azure Virtual Network resources",
        "rationale": "This describes Azure Firewall.",
        "isCorrect": false
      },
      {
        "text": "It is a legal agreement between Microsoft and the customer that details the obligations by both parties with respect to the processing and security of customer data and personal data",
        "rationale": "This describes Online Services Terms (OST).",
        "isCorrect": false
      },
      {
        "text": "It is a Cloud Access Security Broker (CASB) that operates on multiple clouds",
        "rationale": "This is the correct definition of Microsoft Defender for Cloud Apps.",
        "isCorrect": true
      },
      {
        "text": "It helps you minimize internal risks by enabling you to detect, investigate, and act on malicious and inadvertent activities in your organization",
        "rationale": "This describes Microsoft Purview Insider Risk Management.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 85,
    "category": "Capabilities of Microsoft Security Solutions",
    "question": "What is the primary function of Microsoft Sentinel?",
    "options": [
      {
        "text": "It is a process where a user is prompted during the sign-in process for an additional form of identification",
        "rationale": "This describes Multi-Factor Authentication (MFA).",
        "isCorrect": false
      },
      {
        "text": "It explains what personal data Microsoft collects, how Microsoft uses it, and for what purposes",
        "rationale": "This describes Microsoft Privacy Statement.",
        "isCorrect": false
      },
      {
        "text": "It is a legal agreement between Microsoft and the customer that details the obligations by both parties with respect to the processing and security of customer data and personal data",
        "rationale": "This describes Online Services Terms (OST).",
        "isCorrect": false
      },
      {
        "text": "It is a scalable, cloud-native, security information and event management (SIEM) and security orchestration, automation, and response (SOAR) solution",
        "rationale": "This is the correct definition of Microsoft Sentinel.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 86,
    "category": "Capabilities of Microsoft Security Solutions",
    "question": "What is the primary function of Microsoft 365 Defender?",
    "options": [
      {
        "text": "It provides enhanced DDoS mitigation features to defend against DDoS attacks",
        "rationale": "This describes Azure DDoS Protection.",
        "isCorrect": false
      },
      {
        "text": "It is the concept that identity is the new control plane for security, replacing the traditional network perimeter",
        "rationale": "This describes Identity as the primary security perimeter.",
        "isCorrect": false
      },
      {
        "text": "It is a unified pre- and post-breach enterprise defense suite that natively coordinates detection, prevention, investigation, and response across endpoints, identities, email, and applications",
        "rationale": "This is the correct definition of Microsoft 365 Defender.",
        "isCorrect": true
      },
      {
        "text": "It is the process of tracking user activity and resource utilization",
        "rationale": "This describes Accounting.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 87,
    "category": "Capabilities of Microsoft Security Solutions",
    "question": "What is the primary function of Azure Firewall?",
    "options": [
      {
        "text": "It is a managed, cloud-based network security service that protects your Azure Virtual Network resources",
        "rationale": "This is the correct definition of Azure Firewall.",
        "isCorrect": true
      },
      {
        "text": "It provides centralized protection of your web applications from common exploits and vulnerabilities",
        "rationale": "This describes Azure Web Application Firewall (WAF).",
        "isCorrect": false
      },
      {
        "text": "It is a strategy that employs a series of mechanisms to slow the advance of an attack aimed at acquiring unauthorized access to information",
        "rationale": "This describes Defense in Depth.",
        "isCorrect": false
      },
      {
        "text": "It provides managed domain services such as domain join, group policy, LDAP, and Kerberos/NTLM authentication",
        "rationale": "This describes Microsoft Entra Domain Services.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 88,
    "category": "Capabilities of Microsoft Security Solutions",
    "question": "What is the primary function of Azure DDoS Protection?",
    "options": [
      {
        "text": "It helps you prevent the unintentional or accidental sharing of sensitive information",
        "rationale": "This describes Microsoft Purview Data Loss Prevention (DLP).",
        "isCorrect": false
      },
      {
        "text": "It provides enhanced DDoS mitigation features to defend against DDoS attacks",
        "rationale": "This is the correct definition of Azure DDoS Protection.",
        "isCorrect": true
      },
      {
        "text": "It refers to the concept that data is subject to the laws and governance structures within the nation it is collected",
        "rationale": "This describes Data sovereignty.",
        "isCorrect": false
      },
      {
        "text": "It is a legal agreement between Microsoft and the customer that details the obligations by both parties with respect to the processing and security of customer data and personal data",
        "rationale": "This describes Online Services Terms (OST).",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 89,
    "category": "Capabilities of Microsoft Security Solutions",
    "question": "What is the primary function of Azure Web Application Firewall (WAF)?",
    "options": [
      {
        "text": "It provides centralized protection of your web applications from common exploits and vulnerabilities",
        "rationale": "This is the correct definition of Azure Web Application Firewall (WAF).",
        "isCorrect": true
      },
      {
        "text": "It helps you discover, classify, and protect sensitive information wherever it lives or travels",
        "rationale": "This describes Microsoft Purview Information Protection.",
        "isCorrect": false
      },
      {
        "text": "It helps you minimize communication risks by helping you detect, capture, and act on inappropriate messages in your organization",
        "rationale": "This describes Microsoft Purview Communication Compliance.",
        "isCorrect": false
      },
      {
        "text": "It is the concept that identity is the new control plane for security, replacing the traditional network perimeter",
        "rationale": "This describes Identity as the primary security perimeter.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 90,
    "category": "Capabilities of Microsoft Security Solutions",
    "question": "What is the primary function of Azure Key Vault?",
    "options": [
      {
        "text": "It refers to the proper handling of data, focusing on compliance with data protection regulations",
        "rationale": "This describes Data privacy.",
        "isCorrect": false
      },
      {
        "text": "It is a cloud service for securely storing and accessing secrets, keys, and certificates",
        "rationale": "This is the correct definition of Azure Key Vault.",
        "isCorrect": true
      },
      {
        "text": "It is a security model based on the principle of 'never trust, always verify'",
        "rationale": "This describes Zero Trust.",
        "isCorrect": false
      },
      {
        "text": "It is the process of granting or denying access to a network resource",
        "rationale": "This describes Authorization.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 91,
    "category": "Capabilities of Microsoft Security Solutions",
    "question": "What is the primary function of Azure Bastion?",
    "options": [
      {
        "text": "It provides a variety of content, tools, and other resources about Microsoft security, privacy, and compliance practices",
        "rationale": "This describes Service Trust Portal.",
        "isCorrect": false
      },
      {
        "text": "It allows you to balance your organization's need for security and employee productivity with the right processes and visibility",
        "rationale": "This describes Microsoft Entra Identity Governance.",
        "isCorrect": false
      },
      {
        "text": "It is a fully managed service that provides more secure and seamless Remote Desktop Protocol (RDP) and Secure Shell Protocol (SSH) access to virtual machines",
        "rationale": "This is the correct definition of Azure Bastion.",
        "isCorrect": true
      },
      {
        "text": "It is a legal agreement between Microsoft and the customer that details the obligations by both parties with respect to the processing and security of customer data and personal data",
        "rationale": "This describes Online Services Terms (OST).",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 92,
    "category": "Capabilities of Microsoft Compliance Solutions",
    "question": "What is the primary function of Microsoft Purview?",
    "options": [
      {
        "text": "It is the process of converting plaintext into ciphertext to prevent unauthorized access",
        "rationale": "This describes Encryption.",
        "isCorrect": false
      },
      {
        "text": "It is a scalable, cloud-native, security information and event management (SIEM) and security orchestration, automation, and response (SOAR) solution",
        "rationale": "This describes Microsoft Sentinel.",
        "isCorrect": false
      },
      {
        "text": "It helps you minimize internal risks by enabling you to detect, investigate, and act on malicious and inadvertent activities in your organization",
        "rationale": "This describes Microsoft Purview Insider Risk Management.",
        "isCorrect": false
      },
      {
        "text": "It is a family of data governance, risk, and compliance solutions that can help you get a single, unified view into your data",
        "rationale": "This is the correct definition of Microsoft Purview.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 93,
    "category": "Capabilities of Microsoft Compliance Solutions",
    "question": "What is the primary function of Microsoft Purview Data Loss Prevention (DLP)?",
    "options": [
      {
        "text": "It is the concept that identity is the new control plane for security, replacing the traditional network perimeter",
        "rationale": "This describes Identity as the primary security perimeter.",
        "isCorrect": false
      },
      {
        "text": "It is a cloud service for securely storing and accessing secrets, keys, and certificates",
        "rationale": "This describes Azure Key Vault.",
        "isCorrect": false
      },
      {
        "text": "It is a security model based on the principle of 'never trust, always verify'",
        "rationale": "This describes Zero Trust.",
        "isCorrect": false
      },
      {
        "text": "It helps you prevent the unintentional or accidental sharing of sensitive information",
        "rationale": "This is the correct definition of Microsoft Purview Data Loss Prevention (DLP).",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 94,
    "category": "Capabilities of Microsoft Compliance Solutions",
    "question": "What is the primary function of Microsoft Purview Information Protection?",
    "options": [
      {
        "text": "It provides managed domain services such as domain join, group policy, LDAP, and Kerberos/NTLM authentication",
        "rationale": "This describes Microsoft Entra Domain Services.",
        "isCorrect": false
      },
      {
        "text": "It helps you discover, classify, and protect sensitive information wherever it lives or travels",
        "rationale": "This is the correct definition of Microsoft Purview Information Protection.",
        "isCorrect": true
      },
      {
        "text": "It refers to the proper handling of data, focusing on compliance with data protection regulations",
        "rationale": "This describes Data privacy.",
        "isCorrect": false
      },
      {
        "text": "It helps you minimize communication risks by helping you detect, capture, and act on inappropriate messages in your organization",
        "rationale": "This describes Microsoft Purview Communication Compliance.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 95,
    "category": "Capabilities of Microsoft Compliance Solutions",
    "question": "What is the primary function of Microsoft Purview Data Lifecycle Management?",
    "options": [
      {
        "text": "It allows you to balance your organization's need for security and employee productivity with the right processes and visibility",
        "rationale": "This describes Microsoft Entra Identity Governance.",
        "isCorrect": false
      },
      {
        "text": "It is an authentication method that enables users to securely authenticate with multiple applications and websites by using just one set of credentials",
        "rationale": "This describes Single Sign-On (SSO).",
        "isCorrect": false
      },
      {
        "text": "It helps you govern your data for compliance or regulatory requirements",
        "rationale": "This is the correct definition of Microsoft Purview Data Lifecycle Management.",
        "isCorrect": true
      },
      {
        "text": "It is a cloud-native application protection platform (CNAPP) with security posture management and threat protection capabilities",
        "rationale": "This describes Microsoft Defender for Cloud.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 96,
    "category": "Capabilities of Microsoft Compliance Solutions",
    "question": "What is the primary function of Microsoft Purview eDiscovery?",
    "options": [
      {
        "text": "It refers to the physical or geographic location of an organization's data or information",
        "rationale": "This describes Data residency.",
        "isCorrect": false
      },
      {
        "text": "It is the process of identifying and delivering electronic information that can be used as evidence in legal cases",
        "rationale": "This is the correct definition of Microsoft Purview eDiscovery.",
        "isCorrect": true
      },
      {
        "text": "It is the process of converting data into a fixed-size string of characters, which is typically a digest that represents the data",
        "rationale": "This describes Hashing.",
        "isCorrect": false
      },
      {
        "text": "It helps you prevent the unintentional or accidental sharing of sensitive information",
        "rationale": "This describes Microsoft Purview Data Loss Prevention (DLP).",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 97,
    "category": "Capabilities of Microsoft Compliance Solutions",
    "question": "What is the primary function of Microsoft Purview Audit?",
    "options": [
      {
        "text": "It is the concept that identity is the new control plane for security, replacing the traditional network perimeter",
        "rationale": "This describes Identity as the primary security perimeter.",
        "isCorrect": false
      },
      {
        "text": "It is a scalable, cloud-native, security information and event management (SIEM) and security orchestration, automation, and response (SOAR) solution",
        "rationale": "This describes Microsoft Sentinel.",
        "isCorrect": false
      },
      {
        "text": "It is a family of data governance, risk, and compliance solutions that can help you get a single, unified view into your data",
        "rationale": "This describes Microsoft Purview.",
        "isCorrect": false
      },
      {
        "text": "It helps you investigate specific activities across your organization",
        "rationale": "This is the correct definition of Microsoft Purview Audit.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 98,
    "category": "Capabilities of Microsoft Compliance Solutions",
    "question": "What is the primary function of Microsoft Purview Insider Risk Management?",
    "options": [
      {
        "text": "It helps you minimize communication risks by helping you detect, capture, and act on inappropriate messages in your organization",
        "rationale": "This describes Microsoft Purview Communication Compliance.",
        "isCorrect": false
      },
      {
        "text": "It is an authentication method that replaces passwords with a more secure alternative, such as biometrics or a hardware token",
        "rationale": "This describes Passwordless authentication.",
        "isCorrect": false
      },
      {
        "text": "It helps you minimize internal risks by enabling you to detect, investigate, and act on malicious and inadvertent activities in your organization",
        "rationale": "This is the correct definition of Microsoft Purview Insider Risk Management.",
        "isCorrect": true
      },
      {
        "text": "It helps you discover, classify, and protect sensitive information wherever it lives or travels",
        "rationale": "This describes Microsoft Purview Information Protection.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 99,
    "category": "Capabilities of Microsoft Compliance Solutions",
    "question": "What is the primary function of Microsoft Purview Communication Compliance?",
    "options": [
      {
        "text": "It provides secure interactions with external users, including customers and partners",
        "rationale": "This describes Microsoft Entra External ID.",
        "isCorrect": false
      },
      {
        "text": "It allows you to balance your organization's need for security and employee productivity with the right processes and visibility",
        "rationale": "This describes Microsoft Entra Identity Governance.",
        "isCorrect": false
      },
      {
        "text": "It helps you minimize communication risks by helping you detect, capture, and act on inappropriate messages in your organization",
        "rationale": "This is the correct definition of Microsoft Purview Communication Compliance.",
        "isCorrect": true
      },
      {
        "text": "It is the tool used by Microsoft Entra ID to bring signals together, to make decisions, and enforce organizational policies",
        "rationale": "This describes Microsoft Entra Conditional Access.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 100,
    "category": "Capabilities of Microsoft Compliance Solutions",
    "question": "What is the primary function of Microsoft Purview Compliance Manager?",
    "options": [
      {
        "text": "It safeguards your organization against malicious threats posed by email messages, links (URLs), and collaboration tools",
        "rationale": "This describes Microsoft Defender for Office 365.",
        "isCorrect": false
      },
      {
        "text": "It helps you manage your organization's compliance requirements with greater ease and convenience",
        "rationale": "This is the correct definition of Microsoft Purview Compliance Manager.",
        "isCorrect": true
      },
      {
        "text": "It allows you to balance your organization's need for security and employee productivity with the right processes and visibility",
        "rationale": "This describes Microsoft Entra Identity Governance.",
        "isCorrect": false
      },
      {
        "text": "It is the process of identifying and delivering electronic information that can be used as evidence in legal cases",
        "rationale": "This describes Microsoft Purview eDiscovery.",
        "isCorrect": false
      }
    ]
  }
];
