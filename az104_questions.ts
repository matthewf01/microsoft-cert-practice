import { Question } from './types';

export const AZ104_QUESTIONS: Question[] = [
  {
    "id": 1,
    "category": "Deploy and manage Azure compute resources",
    "question": "Which of the following is responsible for providing IaaS compute capabilities?",
    "options": [
      {
        "text": "Azure Kubernetes Service (AKS)",
        "rationale": "Incorrect. Azure Kubernetes Service (AKS) is used for deploying and managing containerized applications using managed Kubernetes.",
        "isCorrect": false
      },
      {
        "text": "Virtual Machines",
        "rationale": "Correct. Virtual Machines is used for providing IaaS compute capabilities.",
        "isCorrect": true
      },
      {
        "text": "Virtual Network (VNet)",
        "rationale": "Incorrect. Virtual Network (VNet) is used for creating a private network in Azure.",
        "isCorrect": false
      },
      {
        "text": "Azure Automation",
        "rationale": "Incorrect. Azure Automation is used for automating frequent, time-consuming, and error-prone cloud management tasks.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 2,
    "category": "Deploy and manage Azure compute resources",
    "question": "Which of the following is responsible for hosting web applications in a fully managed PaaS environment?",
    "options": [
      {
        "text": "Role-Based Access Control (RBAC)",
        "rationale": "Incorrect. Role-Based Access Control (RBAC) is used for managing who has access to Azure resources and what they can do.",
        "isCorrect": false
      },
      {
        "text": "Azure Import/Export",
        "rationale": "Incorrect. Azure Import/Export is used for transferring large amounts of data to Azure using physical disk drives.",
        "isCorrect": false
      },
      {
        "text": "Application Security Groups (ASG)",
        "rationale": "Incorrect. Application Security Groups (ASG) is used for grouping virtual machines to simplify NSG rule management.",
        "isCorrect": false
      },
      {
        "text": "App Service",
        "rationale": "Correct. App Service is used for hosting web applications in a fully managed PaaS environment.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 3,
    "category": "Deploy and manage Azure compute resources",
    "question": "Which of the following is responsible for deploying and managing containerized applications using managed Kubernetes?",
    "options": [
      {
        "text": "Azure Virtual Desktop",
        "rationale": "Incorrect. Azure Virtual Desktop is used for delivering a desktop and app virtualization service running on the cloud.",
        "isCorrect": false
      },
      {
        "text": "Azure Firewall",
        "rationale": "Incorrect. Azure Firewall is used for providing managed, cloud-based network security to protect VNet resources.",
        "isCorrect": false
      },
      {
        "text": "Azure Kubernetes Service (AKS)",
        "rationale": "Correct. Azure Kubernetes Service (AKS) is used for deploying and managing containerized applications using managed Kubernetes.",
        "isCorrect": true
      },
      {
        "text": "App Service",
        "rationale": "Incorrect. App Service is used for hosting web applications in a fully managed PaaS environment.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 4,
    "category": "Deploy and manage Azure compute resources",
    "question": "Which of the following is responsible for running containers without managing servers?",
    "options": [
      {
        "text": "Azure Kubernetes Service (AKS)",
        "rationale": "Incorrect. Azure Kubernetes Service (AKS) is used for deploying and managing containerized applications using managed Kubernetes.",
        "isCorrect": false
      },
      {
        "text": "Azure Firewall",
        "rationale": "Incorrect. Azure Firewall is used for providing managed, cloud-based network security to protect VNet resources.",
        "isCorrect": false
      },
      {
        "text": "Azure Container Instances (ACI)",
        "rationale": "Correct. Azure Container Instances (ACI) is used for running containers without managing servers.",
        "isCorrect": true
      },
      {
        "text": "Network Security Groups (NSG)",
        "rationale": "Incorrect. Network Security Groups (NSG) is used for filtering network traffic to and from Azure resources.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 5,
    "category": "Configure and manage virtual networking",
    "question": "Which of the following is responsible for creating a private network in Azure?",
    "options": [
      {
        "text": "Virtual Network (VNet)",
        "rationale": "Correct. Virtual Network (VNet) is used for creating a private network in Azure.",
        "isCorrect": true
      },
      {
        "text": "Traffic Manager",
        "rationale": "Incorrect. Traffic Manager is used for routing traffic globally based on DNS.",
        "isCorrect": false
      },
      {
        "text": "Application Gateway",
        "rationale": "Incorrect. Application Gateway is used for providing Layer 7 load balancing and web application firewall (WAF) capabilities.",
        "isCorrect": false
      },
      {
        "text": "Azure File Sync",
        "rationale": "Incorrect. Azure File Sync is used for centralizing file shares in Azure while keeping local access fast.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 6,
    "category": "Configure and manage virtual networking",
    "question": "Which of the following is responsible for connecting two Virtual Networks directly over the Microsoft backbone?",
    "options": [
      {
        "text": "Azure Virtual Desktop",
        "rationale": "Incorrect. Azure Virtual Desktop is used for delivering a desktop and app virtualization service running on the cloud.",
        "isCorrect": false
      },
      {
        "text": "VNet Peering",
        "rationale": "Correct. VNet Peering is used for connecting two Virtual Networks directly over the Microsoft backbone.",
        "isCorrect": true
      },
      {
        "text": "Log Analytics",
        "rationale": "Incorrect. Log Analytics is used for querying and analyzing log data collected by Azure Monitor.",
        "isCorrect": false
      },
      {
        "text": "Network Security Groups (NSG)",
        "rationale": "Incorrect. Network Security Groups (NSG) is used for filtering network traffic to and from Azure resources.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 7,
    "category": "Configure and manage virtual networking",
    "question": "Which of the following is responsible for establishing a Site-to-Site VPN connection to on-premises networks?",
    "options": [
      {
        "text": "VPN Gateway",
        "rationale": "Correct. VPN Gateway is used for establishing a Site-to-Site VPN connection to on-premises networks.",
        "isCorrect": true
      },
      {
        "text": "Traffic Manager",
        "rationale": "Incorrect. Traffic Manager is used for routing traffic globally based on DNS.",
        "isCorrect": false
      },
      {
        "text": "Application Gateway",
        "rationale": "Incorrect. Application Gateway is used for providing Layer 7 load balancing and web application firewall (WAF) capabilities.",
        "isCorrect": false
      },
      {
        "text": "ARM templates",
        "rationale": "Incorrect. ARM templates is used for deploying infrastructure as code using JSON format.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 8,
    "category": "Configure and manage virtual networking",
    "question": "Which of the following is responsible for providing a dedicated, private connection to Azure that does not go over the public internet?",
    "options": [
      {
        "text": "Azure Files",
        "rationale": "Incorrect. Azure Files is used for providing fully managed file shares accessible via SMB or NFS.",
        "isCorrect": false
      },
      {
        "text": "Azure Site Recovery",
        "rationale": "Incorrect. Azure Site Recovery is used for providing disaster recovery and business continuity by replicating workloads.",
        "isCorrect": false
      },
      {
        "text": "Azure Firewall",
        "rationale": "Incorrect. Azure Firewall is used for providing managed, cloud-based network security to protect VNet resources.",
        "isCorrect": false
      },
      {
        "text": "ExpressRoute",
        "rationale": "Correct. ExpressRoute is used for providing a dedicated, private connection to Azure that does not go over the public internet.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 9,
    "category": "Configure and manage virtual networking",
    "question": "Which of the following is responsible for distributing inbound traffic at Layer 4 (TCP/UDP)?",
    "options": [
      {
        "text": "Azure Virtual Desktop",
        "rationale": "Incorrect. Azure Virtual Desktop is used for delivering a desktop and app virtualization service running on the cloud.",
        "isCorrect": false
      },
      {
        "text": "Azure Container Instances (ACI)",
        "rationale": "Incorrect. Azure Container Instances (ACI) is used for running containers without managing servers.",
        "isCorrect": false
      },
      {
        "text": "VPN Gateway",
        "rationale": "Incorrect. VPN Gateway is used for establishing a Site-to-Site VPN connection to on-premises networks.",
        "isCorrect": false
      },
      {
        "text": "Azure Load Balancer",
        "rationale": "Correct. Azure Load Balancer is used for distributing inbound traffic at Layer 4 (TCP/UDP).",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 10,
    "category": "Configure and manage virtual networking",
    "question": "Which of the following is responsible for providing Layer 7 load balancing and web application firewall (WAF) capabilities?",
    "options": [
      {
        "text": "Application Gateway",
        "rationale": "Correct. Application Gateway is used for providing Layer 7 load balancing and web application firewall (WAF) capabilities.",
        "isCorrect": true
      },
      {
        "text": "Virtual Network (VNet)",
        "rationale": "Incorrect. Virtual Network (VNet) is used for creating a private network in Azure.",
        "isCorrect": false
      },
      {
        "text": "Azure Data Box",
        "rationale": "Incorrect. Azure Data Box is used for transferring massive amounts of data to Azure using a Microsoft-provided appliance.",
        "isCorrect": false
      },
      {
        "text": "Application Security Groups (ASG)",
        "rationale": "Incorrect. Application Security Groups (ASG) is used for grouping virtual machines to simplify NSG rule management.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 11,
    "category": "Configure and manage virtual networking",
    "question": "Which of the following is responsible for providing global Layer 7 load balancing and content delivery?",
    "options": [
      {
        "text": "Azure Front Door",
        "rationale": "Correct. Azure Front Door is used for providing global Layer 7 load balancing and content delivery.",
        "isCorrect": true
      },
      {
        "text": "Azure Firewall",
        "rationale": "Incorrect. Azure Firewall is used for providing managed, cloud-based network security to protect VNet resources.",
        "isCorrect": false
      },
      {
        "text": "Virtual Machines",
        "rationale": "Incorrect. Virtual Machines is used for providing IaaS compute capabilities.",
        "isCorrect": false
      },
      {
        "text": "VPN Gateway",
        "rationale": "Incorrect. VPN Gateway is used for establishing a Site-to-Site VPN connection to on-premises networks.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 12,
    "category": "Configure and manage virtual networking",
    "question": "Which of the following is responsible for routing traffic globally based on DNS?",
    "options": [
      {
        "text": "Azure Container Instances (ACI)",
        "rationale": "Incorrect. Azure Container Instances (ACI) is used for running containers without managing servers.",
        "isCorrect": false
      },
      {
        "text": "Azure Key Vault",
        "rationale": "Incorrect. Azure Key Vault is used for securely storing and accessing secrets, keys, and certificates.",
        "isCorrect": false
      },
      {
        "text": "Network Security Groups (NSG)",
        "rationale": "Incorrect. Network Security Groups (NSG) is used for filtering network traffic to and from Azure resources.",
        "isCorrect": false
      },
      {
        "text": "Traffic Manager",
        "rationale": "Correct. Traffic Manager is used for routing traffic globally based on DNS.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 13,
    "category": "Implement and manage storage",
    "question": "Which of the following is responsible for storing massive amounts of unstructured object data?",
    "options": [
      {
        "text": "Conditional Access",
        "rationale": "Incorrect. Conditional Access is used for enforcing access controls based on identity, location, and device state.",
        "isCorrect": false
      },
      {
        "text": "Azure File Sync",
        "rationale": "Incorrect. Azure File Sync is used for centralizing file shares in Azure while keeping local access fast.",
        "isCorrect": false
      },
      {
        "text": "Blob Storage",
        "rationale": "Correct. Blob Storage is used for storing massive amounts of unstructured object data.",
        "isCorrect": true
      },
      {
        "text": "App Service",
        "rationale": "Incorrect. App Service is used for hosting web applications in a fully managed PaaS environment.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 14,
    "category": "Implement and manage storage",
    "question": "Which of the following is responsible for providing fully managed file shares accessible via SMB or NFS?",
    "options": [
      {
        "text": "Azure Files",
        "rationale": "Correct. Azure Files is used for providing fully managed file shares accessible via SMB or NFS.",
        "isCorrect": true
      },
      {
        "text": "Azure Site Recovery",
        "rationale": "Incorrect. Azure Site Recovery is used for providing disaster recovery and business continuity by replicating workloads.",
        "isCorrect": false
      },
      {
        "text": "Azure Load Balancer",
        "rationale": "Incorrect. Azure Load Balancer is used for distributing inbound traffic at Layer 4 (TCP/UDP).",
        "isCorrect": false
      },
      {
        "text": "Application Gateway",
        "rationale": "Incorrect. Application Gateway is used for providing Layer 7 load balancing and web application firewall (WAF) capabilities.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 15,
    "category": "Implement and manage storage",
    "question": "Which of the following is responsible for backing up and restoring Virtual Machines and files?",
    "options": [
      {
        "text": "Network Security Groups (NSG)",
        "rationale": "Incorrect. Network Security Groups (NSG) is used for filtering network traffic to and from Azure resources.",
        "isCorrect": false
      },
      {
        "text": "Azure Backup",
        "rationale": "Correct. Azure Backup is used for backing up and restoring Virtual Machines and files.",
        "isCorrect": true
      },
      {
        "text": "Microsoft Entra ID",
        "rationale": "Incorrect. Microsoft Entra ID is used for providing cloud-based identity and access management.",
        "isCorrect": false
      },
      {
        "text": "Azure Policy",
        "rationale": "Incorrect. Azure Policy is used for enforcing organizational standards and assessing compliance at scale.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 16,
    "category": "Implement and manage storage",
    "question": "Which of the following is responsible for providing disaster recovery and business continuity by replicating workloads?",
    "options": [
      {
        "text": "Azure Load Balancer",
        "rationale": "Incorrect. Azure Load Balancer is used for distributing inbound traffic at Layer 4 (TCP/UDP).",
        "isCorrect": false
      },
      {
        "text": "Azure Firewall",
        "rationale": "Incorrect. Azure Firewall is used for providing managed, cloud-based network security to protect VNet resources.",
        "isCorrect": false
      },
      {
        "text": "Azure Files",
        "rationale": "Incorrect. Azure Files is used for providing fully managed file shares accessible via SMB or NFS.",
        "isCorrect": false
      },
      {
        "text": "Azure Site Recovery",
        "rationale": "Correct. Azure Site Recovery is used for providing disaster recovery and business continuity by replicating workloads.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 17,
    "category": "Manage Azure identities and governance",
    "question": "Which of the following is responsible for providing cloud-based identity and access management?",
    "options": [
      {
        "text": "Azure Policy",
        "rationale": "Incorrect. Azure Policy is used for enforcing organizational standards and assessing compliance at scale.",
        "isCorrect": false
      },
      {
        "text": "Azure Import/Export",
        "rationale": "Incorrect. Azure Import/Export is used for transferring large amounts of data to Azure using physical disk drives.",
        "isCorrect": false
      },
      {
        "text": "ARM templates",
        "rationale": "Incorrect. ARM templates is used for deploying infrastructure as code using JSON format.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Entra ID",
        "rationale": "Correct. Microsoft Entra ID is used for providing cloud-based identity and access management.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 18,
    "category": "Manage Azure identities and governance",
    "question": "Which of the following is responsible for enforcing access controls based on identity, location, and device state?",
    "options": [
      {
        "text": "Azure Firewall",
        "rationale": "Incorrect. Azure Firewall is used for providing managed, cloud-based network security to protect VNet resources.",
        "isCorrect": false
      },
      {
        "text": "Conditional Access",
        "rationale": "Correct. Conditional Access is used for enforcing access controls based on identity, location, and device state.",
        "isCorrect": true
      },
      {
        "text": "Azure Kubernetes Service (AKS)",
        "rationale": "Incorrect. Azure Kubernetes Service (AKS) is used for deploying and managing containerized applications using managed Kubernetes.",
        "isCorrect": false
      },
      {
        "text": "Role-Based Access Control (RBAC)",
        "rationale": "Incorrect. Role-Based Access Control (RBAC) is used for managing who has access to Azure resources and what they can do.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 19,
    "category": "Manage Azure identities and governance",
    "question": "Which of the following is responsible for managing who has access to Azure resources and what they can do?",
    "options": [
      {
        "text": "Azure Key Vault",
        "rationale": "Incorrect. Azure Key Vault is used for securely storing and accessing secrets, keys, and certificates.",
        "isCorrect": false
      },
      {
        "text": "Resource Groups",
        "rationale": "Incorrect. Resource Groups is used for acting as a logical container for Azure resources.",
        "isCorrect": false
      },
      {
        "text": "Role-Based Access Control (RBAC)",
        "rationale": "Correct. Role-Based Access Control (RBAC) is used for managing who has access to Azure resources and what they can do.",
        "isCorrect": true
      },
      {
        "text": "Azure Container Instances (ACI)",
        "rationale": "Incorrect. Azure Container Instances (ACI) is used for running containers without managing servers.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 20,
    "category": "Manage Azure identities and governance",
    "question": "Which of the following is responsible for enforcing organizational standards and assessing compliance at scale?",
    "options": [
      {
        "text": "ARM templates",
        "rationale": "Incorrect. ARM templates is used for deploying infrastructure as code using JSON format.",
        "isCorrect": false
      },
      {
        "text": "Network Security Groups (NSG)",
        "rationale": "Incorrect. Network Security Groups (NSG) is used for filtering network traffic to and from Azure resources.",
        "isCorrect": false
      },
      {
        "text": "Azure Policy",
        "rationale": "Correct. Azure Policy is used for enforcing organizational standards and assessing compliance at scale.",
        "isCorrect": true
      },
      {
        "text": "Traffic Manager",
        "rationale": "Incorrect. Traffic Manager is used for routing traffic globally based on DNS.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 21,
    "category": "Manage Azure identities and governance",
    "question": "Which of the following is responsible for acting as a logical container for Azure resources?",
    "options": [
      {
        "text": "Azure Files",
        "rationale": "Incorrect. Azure Files is used for providing fully managed file shares accessible via SMB or NFS.",
        "isCorrect": false
      },
      {
        "text": "Azure Data Box",
        "rationale": "Incorrect. Azure Data Box is used for transferring massive amounts of data to Azure using a Microsoft-provided appliance.",
        "isCorrect": false
      },
      {
        "text": "Azure Import/Export",
        "rationale": "Incorrect. Azure Import/Export is used for transferring large amounts of data to Azure using physical disk drives.",
        "isCorrect": false
      },
      {
        "text": "Resource Groups",
        "rationale": "Correct. Resource Groups is used for acting as a logical container for Azure resources.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 22,
    "category": "Deploy and manage Azure compute resources",
    "question": "Which of the following is responsible for deploying infrastructure as code using JSON format?",
    "options": [
      {
        "text": "ARM templates",
        "rationale": "Correct. ARM templates is used for deploying infrastructure as code using JSON format.",
        "isCorrect": true
      },
      {
        "text": "Azure Front Door",
        "rationale": "Incorrect. Azure Front Door is used for providing global Layer 7 load balancing and content delivery.",
        "isCorrect": false
      },
      {
        "text": "VPN Gateway",
        "rationale": "Incorrect. VPN Gateway is used for establishing a Site-to-Site VPN connection to on-premises networks.",
        "isCorrect": false
      },
      {
        "text": "Azure Load Balancer",
        "rationale": "Incorrect. Azure Load Balancer is used for distributing inbound traffic at Layer 4 (TCP/UDP).",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 23,
    "category": "Monitor and maintain Azure resources",
    "question": "Which of the following is responsible for collecting, analyzing, and acting on telemetry data?",
    "options": [
      {
        "text": "Azure Key Vault",
        "rationale": "Incorrect. Azure Key Vault is used for securely storing and accessing secrets, keys, and certificates.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Entra ID",
        "rationale": "Incorrect. Microsoft Entra ID is used for providing cloud-based identity and access management.",
        "isCorrect": false
      },
      {
        "text": "App Service",
        "rationale": "Incorrect. App Service is used for hosting web applications in a fully managed PaaS environment.",
        "isCorrect": false
      },
      {
        "text": "Azure Monitor",
        "rationale": "Correct. Azure Monitor is used for collecting, analyzing, and acting on telemetry data.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 24,
    "category": "Monitor and maintain Azure resources",
    "question": "Which of the following is responsible for querying and analyzing log data collected by Azure Monitor?",
    "options": [
      {
        "text": "Azure Policy",
        "rationale": "Incorrect. Azure Policy is used for enforcing organizational standards and assessing compliance at scale.",
        "isCorrect": false
      },
      {
        "text": "Resource Groups",
        "rationale": "Incorrect. Resource Groups is used for acting as a logical container for Azure resources.",
        "isCorrect": false
      },
      {
        "text": "Log Analytics",
        "rationale": "Correct. Log Analytics is used for querying and analyzing log data collected by Azure Monitor.",
        "isCorrect": true
      },
      {
        "text": "Azure Bastion",
        "rationale": "Incorrect. Azure Bastion is used for providing secure and seamless RDP/SSH connectivity to VMs directly from the Azure portal.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 25,
    "category": "Configure and manage virtual networking",
    "question": "Which of the following is responsible for filtering network traffic to and from Azure resources?",
    "options": [
      {
        "text": "Network Security Groups (NSG)",
        "rationale": "Correct. Network Security Groups (NSG) is used for filtering network traffic to and from Azure resources.",
        "isCorrect": true
      },
      {
        "text": "Application Security Groups (ASG)",
        "rationale": "Incorrect. Application Security Groups (ASG) is used for grouping virtual machines to simplify NSG rule management.",
        "isCorrect": false
      },
      {
        "text": "Virtual Network (VNet)",
        "rationale": "Incorrect. Virtual Network (VNet) is used for creating a private network in Azure.",
        "isCorrect": false
      },
      {
        "text": "VPN Gateway",
        "rationale": "Incorrect. VPN Gateway is used for establishing a Site-to-Site VPN connection to on-premises networks.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 26,
    "category": "Configure and manage virtual networking",
    "question": "Which of the following is responsible for grouping virtual machines to simplify NSG rule management?",
    "options": [
      {
        "text": "Azure Load Balancer",
        "rationale": "Incorrect. Azure Load Balancer is used for distributing inbound traffic at Layer 4 (TCP/UDP).",
        "isCorrect": false
      },
      {
        "text": "Azure Site Recovery",
        "rationale": "Incorrect. Azure Site Recovery is used for providing disaster recovery and business continuity by replicating workloads.",
        "isCorrect": false
      },
      {
        "text": "ARM templates",
        "rationale": "Incorrect. ARM templates is used for deploying infrastructure as code using JSON format.",
        "isCorrect": false
      },
      {
        "text": "Application Security Groups (ASG)",
        "rationale": "Correct. Application Security Groups (ASG) is used for grouping virtual machines to simplify NSG rule management.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 27,
    "category": "Configure and manage virtual networking",
    "question": "Which of the following is responsible for providing secure and seamless RDP/SSH connectivity to VMs directly from the Azure portal?",
    "options": [
      {
        "text": "Azure Container Instances (ACI)",
        "rationale": "Incorrect. Azure Container Instances (ACI) is used for running containers without managing servers.",
        "isCorrect": false
      },
      {
        "text": "Azure Bastion",
        "rationale": "Correct. Azure Bastion is used for providing secure and seamless RDP/SSH connectivity to VMs directly from the Azure portal.",
        "isCorrect": true
      },
      {
        "text": "Azure Monitor",
        "rationale": "Incorrect. Azure Monitor is used for collecting, analyzing, and acting on telemetry data.",
        "isCorrect": false
      },
      {
        "text": "Azure Site Recovery",
        "rationale": "Incorrect. Azure Site Recovery is used for providing disaster recovery and business continuity by replicating workloads.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 28,
    "category": "Configure and manage virtual networking",
    "question": "Which of the following is responsible for providing managed, cloud-based network security to protect VNet resources?",
    "options": [
      {
        "text": "Azure Firewall",
        "rationale": "Correct. Azure Firewall is used for providing managed, cloud-based network security to protect VNet resources.",
        "isCorrect": true
      },
      {
        "text": "Azure Files",
        "rationale": "Incorrect. Azure Files is used for providing fully managed file shares accessible via SMB or NFS.",
        "isCorrect": false
      },
      {
        "text": "Azure File Sync",
        "rationale": "Incorrect. Azure File Sync is used for centralizing file shares in Azure while keeping local access fast.",
        "isCorrect": false
      },
      {
        "text": "Network Security Groups (NSG)",
        "rationale": "Incorrect. Network Security Groups (NSG) is used for filtering network traffic to and from Azure resources.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 29,
    "category": "Manage Azure identities and governance",
    "question": "Which of the following is responsible for securely storing and accessing secrets, keys, and certificates?",
    "options": [
      {
        "text": "Resource Groups",
        "rationale": "Incorrect. Resource Groups is used for acting as a logical container for Azure resources.",
        "isCorrect": false
      },
      {
        "text": "Azure Key Vault",
        "rationale": "Correct. Azure Key Vault is used for securely storing and accessing secrets, keys, and certificates.",
        "isCorrect": true
      },
      {
        "text": "Azure Kubernetes Service (AKS)",
        "rationale": "Incorrect. Azure Kubernetes Service (AKS) is used for deploying and managing containerized applications using managed Kubernetes.",
        "isCorrect": false
      },
      {
        "text": "Azure Firewall",
        "rationale": "Incorrect. Azure Firewall is used for providing managed, cloud-based network security to protect VNet resources.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 30,
    "category": "Implement and manage storage",
    "question": "Which of the following is responsible for centralizing file shares in Azure while keeping local access fast?",
    "options": [
      {
        "text": "Azure File Sync",
        "rationale": "Correct. Azure File Sync is used for centralizing file shares in Azure while keeping local access fast.",
        "isCorrect": true
      },
      {
        "text": "ExpressRoute",
        "rationale": "Incorrect. ExpressRoute is used for providing a dedicated, private connection to Azure that does not go over the public internet.",
        "isCorrect": false
      },
      {
        "text": "Azure Firewall",
        "rationale": "Incorrect. Azure Firewall is used for providing managed, cloud-based network security to protect VNet resources.",
        "isCorrect": false
      },
      {
        "text": "Resource Groups",
        "rationale": "Incorrect. Resource Groups is used for acting as a logical container for Azure resources.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 31,
    "category": "Implement and manage storage",
    "question": "Which of the following is responsible for transferring large amounts of data to Azure using physical disk drives?",
    "options": [
      {
        "text": "App Service",
        "rationale": "Incorrect. App Service is used for hosting web applications in a fully managed PaaS environment.",
        "isCorrect": false
      },
      {
        "text": "Azure Import/Export",
        "rationale": "Correct. Azure Import/Export is used for transferring large amounts of data to Azure using physical disk drives.",
        "isCorrect": true
      },
      {
        "text": "Azure Backup",
        "rationale": "Incorrect. Azure Backup is used for backing up and restoring Virtual Machines and files.",
        "isCorrect": false
      },
      {
        "text": "Traffic Manager",
        "rationale": "Incorrect. Traffic Manager is used for routing traffic globally based on DNS.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 32,
    "category": "Implement and manage storage",
    "question": "Which of the following is responsible for transferring massive amounts of data to Azure using a Microsoft-provided appliance?",
    "options": [
      {
        "text": "Virtual Machines",
        "rationale": "Incorrect. Virtual Machines is used for providing IaaS compute capabilities.",
        "isCorrect": false
      },
      {
        "text": "Log Analytics",
        "rationale": "Incorrect. Log Analytics is used for querying and analyzing log data collected by Azure Monitor.",
        "isCorrect": false
      },
      {
        "text": "ARM templates",
        "rationale": "Incorrect. ARM templates is used for deploying infrastructure as code using JSON format.",
        "isCorrect": false
      },
      {
        "text": "Azure Data Box",
        "rationale": "Correct. Azure Data Box is used for transferring massive amounts of data to Azure using a Microsoft-provided appliance.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 33,
    "category": "Deploy and manage Azure compute resources",
    "question": "Which of the following is responsible for delivering a desktop and app virtualization service running on the cloud?",
    "options": [
      {
        "text": "Azure Virtual Desktop",
        "rationale": "Correct. Azure Virtual Desktop is used for delivering a desktop and app virtualization service running on the cloud.",
        "isCorrect": true
      },
      {
        "text": "Role-Based Access Control (RBAC)",
        "rationale": "Incorrect. Role-Based Access Control (RBAC) is used for managing who has access to Azure resources and what they can do.",
        "isCorrect": false
      },
      {
        "text": "Azure Bastion",
        "rationale": "Incorrect. Azure Bastion is used for providing secure and seamless RDP/SSH connectivity to VMs directly from the Azure portal.",
        "isCorrect": false
      },
      {
        "text": "VPN Gateway",
        "rationale": "Incorrect. VPN Gateway is used for establishing a Site-to-Site VPN connection to on-premises networks.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 34,
    "category": "Monitor and maintain Azure resources",
    "question": "Which of the following is responsible for automating frequent, time-consuming, and error-prone cloud management tasks?",
    "options": [
      {
        "text": "Role-Based Access Control (RBAC)",
        "rationale": "Incorrect. Role-Based Access Control (RBAC) is used for managing who has access to Azure resources and what they can do.",
        "isCorrect": false
      },
      {
        "text": "Network Security Groups (NSG)",
        "rationale": "Incorrect. Network Security Groups (NSG) is used for filtering network traffic to and from Azure resources.",
        "isCorrect": false
      },
      {
        "text": "Azure File Sync",
        "rationale": "Incorrect. Azure File Sync is used for centralizing file shares in Azure while keeping local access fast.",
        "isCorrect": false
      },
      {
        "text": "Azure Automation",
        "rationale": "Correct. Azure Automation is used for automating frequent, time-consuming, and error-prone cloud management tasks.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 35,
    "category": "Deploy and manage Azure compute resources",
    "question": "What is the primary purpose of Virtual Machines?",
    "options": [
      {
        "text": "Transferring massive amounts of data to Azure using a Microsoft-provided appliance",
        "rationale": "Incorrect. This describes Azure Data Box.",
        "isCorrect": false
      },
      {
        "text": "Providing IaaS compute capabilities",
        "rationale": "Correct. Virtual Machines is used for providing IaaS compute capabilities.",
        "isCorrect": true
      },
      {
        "text": "Providing a dedicated, private connection to Azure that does not go over the public internet",
        "rationale": "Incorrect. This describes ExpressRoute.",
        "isCorrect": false
      },
      {
        "text": "Providing disaster recovery and business continuity by replicating workloads",
        "rationale": "Incorrect. This describes Azure Site Recovery.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 36,
    "category": "Deploy and manage Azure compute resources",
    "question": "What is the primary purpose of App Service?",
    "options": [
      {
        "text": "Hosting web applications in a fully managed PaaS environment",
        "rationale": "Correct. App Service is used for hosting web applications in a fully managed PaaS environment.",
        "isCorrect": true
      },
      {
        "text": "Securely storing and accessing secrets, keys, and certificates",
        "rationale": "Incorrect. This describes Azure Key Vault.",
        "isCorrect": false
      },
      {
        "text": "Routing traffic globally based on DNS",
        "rationale": "Incorrect. This describes Traffic Manager.",
        "isCorrect": false
      },
      {
        "text": "Collecting, analyzing, and acting on telemetry data",
        "rationale": "Incorrect. This describes Azure Monitor.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 37,
    "category": "Deploy and manage Azure compute resources",
    "question": "What is the primary purpose of Azure Kubernetes Service (AKS)?",
    "options": [
      {
        "text": "Providing a dedicated, private connection to Azure that does not go over the public internet",
        "rationale": "Incorrect. This describes ExpressRoute.",
        "isCorrect": false
      },
      {
        "text": "Deploying and managing containerized applications using managed Kubernetes",
        "rationale": "Correct. Azure Kubernetes Service (AKS) is used for deploying and managing containerized applications using managed Kubernetes.",
        "isCorrect": true
      },
      {
        "text": "Transferring massive amounts of data to Azure using a Microsoft-provided appliance",
        "rationale": "Incorrect. This describes Azure Data Box.",
        "isCorrect": false
      },
      {
        "text": "Deploying infrastructure as code using JSON format",
        "rationale": "Incorrect. This describes ARM templates.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 38,
    "category": "Deploy and manage Azure compute resources",
    "question": "What is the primary purpose of Azure Container Instances (ACI)?",
    "options": [
      {
        "text": "Running containers without managing servers",
        "rationale": "Correct. Azure Container Instances (ACI) is used for running containers without managing servers.",
        "isCorrect": true
      },
      {
        "text": "Deploying and managing containerized applications using managed Kubernetes",
        "rationale": "Incorrect. This describes Azure Kubernetes Service (AKS).",
        "isCorrect": false
      },
      {
        "text": "Automating frequent, time-consuming, and error-prone cloud management tasks",
        "rationale": "Incorrect. This describes Azure Automation.",
        "isCorrect": false
      },
      {
        "text": "Centralizing file shares in Azure while keeping local access fast",
        "rationale": "Incorrect. This describes Azure File Sync.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 39,
    "category": "Configure and manage virtual networking",
    "question": "What is the primary purpose of Virtual Network (VNet)?",
    "options": [
      {
        "text": "Creating a private network in Azure",
        "rationale": "Correct. Virtual Network (VNet) is used for creating a private network in Azure.",
        "isCorrect": true
      },
      {
        "text": "Delivering a desktop and app virtualization service running on the cloud",
        "rationale": "Incorrect. This describes Azure Virtual Desktop.",
        "isCorrect": false
      },
      {
        "text": "Providing a dedicated, private connection to Azure that does not go over the public internet",
        "rationale": "Incorrect. This describes ExpressRoute.",
        "isCorrect": false
      },
      {
        "text": "Providing Layer 7 load balancing and web application firewall (WAF) capabilities",
        "rationale": "Incorrect. This describes Application Gateway.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 40,
    "category": "Configure and manage virtual networking",
    "question": "What is the primary purpose of VNet Peering?",
    "options": [
      {
        "text": "Deploying infrastructure as code using JSON format",
        "rationale": "Incorrect. This describes ARM templates.",
        "isCorrect": false
      },
      {
        "text": "Distributing inbound traffic at Layer 4 (TCP/UDP)",
        "rationale": "Incorrect. This describes Azure Load Balancer.",
        "isCorrect": false
      },
      {
        "text": "Transferring massive amounts of data to Azure using a Microsoft-provided appliance",
        "rationale": "Incorrect. This describes Azure Data Box.",
        "isCorrect": false
      },
      {
        "text": "Connecting two Virtual Networks directly over the Microsoft backbone",
        "rationale": "Correct. VNet Peering is used for connecting two Virtual Networks directly over the Microsoft backbone.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 41,
    "category": "Configure and manage virtual networking",
    "question": "What is the primary purpose of VPN Gateway?",
    "options": [
      {
        "text": "Deploying infrastructure as code using JSON format",
        "rationale": "Incorrect. This describes ARM templates.",
        "isCorrect": false
      },
      {
        "text": "Providing disaster recovery and business continuity by replicating workloads",
        "rationale": "Incorrect. This describes Azure Site Recovery.",
        "isCorrect": false
      },
      {
        "text": "Routing traffic globally based on DNS",
        "rationale": "Incorrect. This describes Traffic Manager.",
        "isCorrect": false
      },
      {
        "text": "Establishing a Site-to-Site VPN connection to on-premises networks",
        "rationale": "Correct. VPN Gateway is used for establishing a Site-to-Site VPN connection to on-premises networks.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 42,
    "category": "Configure and manage virtual networking",
    "question": "What is the primary purpose of ExpressRoute?",
    "options": [
      {
        "text": "Distributing inbound traffic at Layer 4 (TCP/UDP)",
        "rationale": "Incorrect. This describes Azure Load Balancer.",
        "isCorrect": false
      },
      {
        "text": "Providing a dedicated, private connection to Azure that does not go over the public internet",
        "rationale": "Correct. ExpressRoute is used for providing a dedicated, private connection to Azure that does not go over the public internet.",
        "isCorrect": true
      },
      {
        "text": "Securely storing and accessing secrets, keys, and certificates",
        "rationale": "Incorrect. This describes Azure Key Vault.",
        "isCorrect": false
      },
      {
        "text": "Backing up and restoring Virtual Machines and files",
        "rationale": "Incorrect. This describes Azure Backup.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 43,
    "category": "Configure and manage virtual networking",
    "question": "What is the primary purpose of Azure Load Balancer?",
    "options": [
      {
        "text": "Providing cloud-based identity and access management",
        "rationale": "Incorrect. This describes Microsoft Entra ID.",
        "isCorrect": false
      },
      {
        "text": "Distributing inbound traffic at Layer 4 (TCP/UDP)",
        "rationale": "Correct. Azure Load Balancer is used for distributing inbound traffic at Layer 4 (TCP/UDP).",
        "isCorrect": true
      },
      {
        "text": "Delivering a desktop and app virtualization service running on the cloud",
        "rationale": "Incorrect. This describes Azure Virtual Desktop.",
        "isCorrect": false
      },
      {
        "text": "Providing fully managed file shares accessible via SMB or NFS",
        "rationale": "Incorrect. This describes Azure Files.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 44,
    "category": "Configure and manage virtual networking",
    "question": "What is the primary purpose of Application Gateway?",
    "options": [
      {
        "text": "Querying and analyzing log data collected by Azure Monitor",
        "rationale": "Incorrect. This describes Log Analytics.",
        "isCorrect": false
      },
      {
        "text": "Providing global Layer 7 load balancing and content delivery",
        "rationale": "Incorrect. This describes Azure Front Door.",
        "isCorrect": false
      },
      {
        "text": "Securely storing and accessing secrets, keys, and certificates",
        "rationale": "Incorrect. This describes Azure Key Vault.",
        "isCorrect": false
      },
      {
        "text": "Providing Layer 7 load balancing and web application firewall (WAF) capabilities",
        "rationale": "Correct. Application Gateway is used for providing Layer 7 load balancing and web application firewall (WAF) capabilities.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 45,
    "category": "Configure and manage virtual networking",
    "question": "What is the primary purpose of Azure Front Door?",
    "options": [
      {
        "text": "Connecting two Virtual Networks directly over the Microsoft backbone",
        "rationale": "Incorrect. This describes VNet Peering.",
        "isCorrect": false
      },
      {
        "text": "Providing a dedicated, private connection to Azure that does not go over the public internet",
        "rationale": "Incorrect. This describes ExpressRoute.",
        "isCorrect": false
      },
      {
        "text": "Providing global Layer 7 load balancing and content delivery",
        "rationale": "Correct. Azure Front Door is used for providing global Layer 7 load balancing and content delivery.",
        "isCorrect": true
      },
      {
        "text": "Deploying and managing containerized applications using managed Kubernetes",
        "rationale": "Incorrect. This describes Azure Kubernetes Service (AKS).",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 46,
    "category": "Configure and manage virtual networking",
    "question": "What is the primary purpose of Traffic Manager?",
    "options": [
      {
        "text": "Providing IaaS compute capabilities",
        "rationale": "Incorrect. This describes Virtual Machines.",
        "isCorrect": false
      },
      {
        "text": "Delivering a desktop and app virtualization service running on the cloud",
        "rationale": "Incorrect. This describes Azure Virtual Desktop.",
        "isCorrect": false
      },
      {
        "text": "Running containers without managing servers",
        "rationale": "Incorrect. This describes Azure Container Instances (ACI).",
        "isCorrect": false
      },
      {
        "text": "Routing traffic globally based on DNS",
        "rationale": "Correct. Traffic Manager is used for routing traffic globally based on DNS.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 47,
    "category": "Implement and manage storage",
    "question": "What is the primary purpose of Blob Storage?",
    "options": [
      {
        "text": "Providing fully managed file shares accessible via SMB or NFS",
        "rationale": "Incorrect. This describes Azure Files.",
        "isCorrect": false
      },
      {
        "text": "Providing a dedicated, private connection to Azure that does not go over the public internet",
        "rationale": "Incorrect. This describes ExpressRoute.",
        "isCorrect": false
      },
      {
        "text": "Storing massive amounts of unstructured object data",
        "rationale": "Correct. Blob Storage is used for storing massive amounts of unstructured object data.",
        "isCorrect": true
      },
      {
        "text": "Acting as a logical container for Azure resources",
        "rationale": "Incorrect. This describes Resource Groups.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 48,
    "category": "Implement and manage storage",
    "question": "What is the primary purpose of Azure Files?",
    "options": [
      {
        "text": "Providing secure and seamless RDP/SSH connectivity to VMs directly from the Azure portal",
        "rationale": "Incorrect. This describes Azure Bastion.",
        "isCorrect": false
      },
      {
        "text": "Establishing a Site-to-Site VPN connection to on-premises networks",
        "rationale": "Incorrect. This describes VPN Gateway.",
        "isCorrect": false
      },
      {
        "text": "Providing fully managed file shares accessible via SMB or NFS",
        "rationale": "Correct. Azure Files is used for providing fully managed file shares accessible via SMB or NFS.",
        "isCorrect": true
      },
      {
        "text": "Enforcing organizational standards and assessing compliance at scale",
        "rationale": "Incorrect. This describes Azure Policy.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 49,
    "category": "Implement and manage storage",
    "question": "What is the primary purpose of Azure Backup?",
    "options": [
      {
        "text": "Automating frequent, time-consuming, and error-prone cloud management tasks",
        "rationale": "Incorrect. This describes Azure Automation.",
        "isCorrect": false
      },
      {
        "text": "Transferring large amounts of data to Azure using physical disk drives",
        "rationale": "Incorrect. This describes Azure Import/Export.",
        "isCorrect": false
      },
      {
        "text": "Backing up and restoring Virtual Machines and files",
        "rationale": "Correct. Azure Backup is used for backing up and restoring Virtual Machines and files.",
        "isCorrect": true
      },
      {
        "text": "Providing cloud-based identity and access management",
        "rationale": "Incorrect. This describes Microsoft Entra ID.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 50,
    "category": "Implement and manage storage",
    "question": "What is the primary purpose of Azure Site Recovery?",
    "options": [
      {
        "text": "Providing disaster recovery and business continuity by replicating workloads",
        "rationale": "Correct. Azure Site Recovery is used for providing disaster recovery and business continuity by replicating workloads.",
        "isCorrect": true
      },
      {
        "text": "Securely storing and accessing secrets, keys, and certificates",
        "rationale": "Incorrect. This describes Azure Key Vault.",
        "isCorrect": false
      },
      {
        "text": "Enforcing access controls based on identity, location, and device state",
        "rationale": "Incorrect. This describes Conditional Access.",
        "isCorrect": false
      },
      {
        "text": "Enforcing organizational standards and assessing compliance at scale",
        "rationale": "Incorrect. This describes Azure Policy.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 51,
    "category": "Manage Azure identities and governance",
    "question": "What is the primary purpose of Microsoft Entra ID?",
    "options": [
      {
        "text": "Running containers without managing servers",
        "rationale": "Incorrect. This describes Azure Container Instances (ACI).",
        "isCorrect": false
      },
      {
        "text": "Providing a dedicated, private connection to Azure that does not go over the public internet",
        "rationale": "Incorrect. This describes ExpressRoute.",
        "isCorrect": false
      },
      {
        "text": "Providing cloud-based identity and access management",
        "rationale": "Correct. Microsoft Entra ID is used for providing cloud-based identity and access management.",
        "isCorrect": true
      },
      {
        "text": "Providing Layer 7 load balancing and web application firewall (WAF) capabilities",
        "rationale": "Incorrect. This describes Application Gateway.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 52,
    "category": "Manage Azure identities and governance",
    "question": "What is the primary purpose of Conditional Access?",
    "options": [
      {
        "text": "Enforcing access controls based on identity, location, and device state",
        "rationale": "Correct. Conditional Access is used for enforcing access controls based on identity, location, and device state.",
        "isCorrect": true
      },
      {
        "text": "Collecting, analyzing, and acting on telemetry data",
        "rationale": "Incorrect. This describes Azure Monitor.",
        "isCorrect": false
      },
      {
        "text": "Providing disaster recovery and business continuity by replicating workloads",
        "rationale": "Incorrect. This describes Azure Site Recovery.",
        "isCorrect": false
      },
      {
        "text": "Transferring massive amounts of data to Azure using a Microsoft-provided appliance",
        "rationale": "Incorrect. This describes Azure Data Box.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 53,
    "category": "Manage Azure identities and governance",
    "question": "What is the primary purpose of Role-Based Access Control (RBAC)?",
    "options": [
      {
        "text": "Providing Layer 7 load balancing and web application firewall (WAF) capabilities",
        "rationale": "Incorrect. This describes Application Gateway.",
        "isCorrect": false
      },
      {
        "text": "Collecting, analyzing, and acting on telemetry data",
        "rationale": "Incorrect. This describes Azure Monitor.",
        "isCorrect": false
      },
      {
        "text": "Distributing inbound traffic at Layer 4 (TCP/UDP)",
        "rationale": "Incorrect. This describes Azure Load Balancer.",
        "isCorrect": false
      },
      {
        "text": "Managing who has access to Azure resources and what they can do",
        "rationale": "Correct. Role-Based Access Control (RBAC) is used for managing who has access to Azure resources and what they can do.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 54,
    "category": "Manage Azure identities and governance",
    "question": "What is the primary purpose of Azure Policy?",
    "options": [
      {
        "text": "Providing a dedicated, private connection to Azure that does not go over the public internet",
        "rationale": "Incorrect. This describes ExpressRoute.",
        "isCorrect": false
      },
      {
        "text": "Automating frequent, time-consuming, and error-prone cloud management tasks",
        "rationale": "Incorrect. This describes Azure Automation.",
        "isCorrect": false
      },
      {
        "text": "Enforcing organizational standards and assessing compliance at scale",
        "rationale": "Correct. Azure Policy is used for enforcing organizational standards and assessing compliance at scale.",
        "isCorrect": true
      },
      {
        "text": "Deploying and managing containerized applications using managed Kubernetes",
        "rationale": "Incorrect. This describes Azure Kubernetes Service (AKS).",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 55,
    "category": "Manage Azure identities and governance",
    "question": "What is the primary purpose of Resource Groups?",
    "options": [
      {
        "text": "Transferring massive amounts of data to Azure using a Microsoft-provided appliance",
        "rationale": "Incorrect. This describes Azure Data Box.",
        "isCorrect": false
      },
      {
        "text": "Creating a private network in Azure",
        "rationale": "Incorrect. This describes Virtual Network (VNet).",
        "isCorrect": false
      },
      {
        "text": "Transferring large amounts of data to Azure using physical disk drives",
        "rationale": "Incorrect. This describes Azure Import/Export.",
        "isCorrect": false
      },
      {
        "text": "Acting as a logical container for Azure resources",
        "rationale": "Correct. Resource Groups is used for acting as a logical container for Azure resources.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 56,
    "category": "Deploy and manage Azure compute resources",
    "question": "What is the primary purpose of ARM templates?",
    "options": [
      {
        "text": "Deploying infrastructure as code using JSON format",
        "rationale": "Correct. ARM templates is used for deploying infrastructure as code using JSON format.",
        "isCorrect": true
      },
      {
        "text": "Providing a dedicated, private connection to Azure that does not go over the public internet",
        "rationale": "Incorrect. This describes ExpressRoute.",
        "isCorrect": false
      },
      {
        "text": "Deploying and managing containerized applications using managed Kubernetes",
        "rationale": "Incorrect. This describes Azure Kubernetes Service (AKS).",
        "isCorrect": false
      },
      {
        "text": "Querying and analyzing log data collected by Azure Monitor",
        "rationale": "Incorrect. This describes Log Analytics.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 57,
    "category": "Monitor and maintain Azure resources",
    "question": "What is the primary purpose of Azure Monitor?",
    "options": [
      {
        "text": "Creating a private network in Azure",
        "rationale": "Incorrect. This describes Virtual Network (VNet).",
        "isCorrect": false
      },
      {
        "text": "Collecting, analyzing, and acting on telemetry data",
        "rationale": "Correct. Azure Monitor is used for collecting, analyzing, and acting on telemetry data.",
        "isCorrect": true
      },
      {
        "text": "Providing IaaS compute capabilities",
        "rationale": "Incorrect. This describes Virtual Machines.",
        "isCorrect": false
      },
      {
        "text": "Filtering network traffic to and from Azure resources",
        "rationale": "Incorrect. This describes Network Security Groups (NSG).",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 58,
    "category": "Monitor and maintain Azure resources",
    "question": "What is the primary purpose of Log Analytics?",
    "options": [
      {
        "text": "Providing cloud-based identity and access management",
        "rationale": "Incorrect. This describes Microsoft Entra ID.",
        "isCorrect": false
      },
      {
        "text": "Filtering network traffic to and from Azure resources",
        "rationale": "Incorrect. This describes Network Security Groups (NSG).",
        "isCorrect": false
      },
      {
        "text": "Deploying infrastructure as code using JSON format",
        "rationale": "Incorrect. This describes ARM templates.",
        "isCorrect": false
      },
      {
        "text": "Querying and analyzing log data collected by Azure Monitor",
        "rationale": "Correct. Log Analytics is used for querying and analyzing log data collected by Azure Monitor.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 59,
    "category": "Configure and manage virtual networking",
    "question": "What is the primary purpose of Network Security Groups (NSG)?",
    "options": [
      {
        "text": "Routing traffic globally based on DNS",
        "rationale": "Incorrect. This describes Traffic Manager.",
        "isCorrect": false
      },
      {
        "text": "Providing Layer 7 load balancing and web application firewall (WAF) capabilities",
        "rationale": "Incorrect. This describes Application Gateway.",
        "isCorrect": false
      },
      {
        "text": "Automating frequent, time-consuming, and error-prone cloud management tasks",
        "rationale": "Incorrect. This describes Azure Automation.",
        "isCorrect": false
      },
      {
        "text": "Filtering network traffic to and from Azure resources",
        "rationale": "Correct. Network Security Groups (NSG) is used for filtering network traffic to and from Azure resources.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 60,
    "category": "Configure and manage virtual networking",
    "question": "What is the primary purpose of Application Security Groups (ASG)?",
    "options": [
      {
        "text": "Filtering network traffic to and from Azure resources",
        "rationale": "Incorrect. This describes Network Security Groups (NSG).",
        "isCorrect": false
      },
      {
        "text": "Collecting, analyzing, and acting on telemetry data",
        "rationale": "Incorrect. This describes Azure Monitor.",
        "isCorrect": false
      },
      {
        "text": "Enforcing access controls based on identity, location, and device state",
        "rationale": "Incorrect. This describes Conditional Access.",
        "isCorrect": false
      },
      {
        "text": "Grouping virtual machines to simplify NSG rule management",
        "rationale": "Correct. Application Security Groups (ASG) is used for grouping virtual machines to simplify NSG rule management.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 61,
    "category": "Configure and manage virtual networking",
    "question": "What is the primary purpose of Azure Bastion?",
    "options": [
      {
        "text": "Acting as a logical container for Azure resources",
        "rationale": "Incorrect. This describes Resource Groups.",
        "isCorrect": false
      },
      {
        "text": "Providing secure and seamless RDP/SSH connectivity to VMs directly from the Azure portal",
        "rationale": "Correct. Azure Bastion is used for providing secure and seamless RDP/SSH connectivity to VMs directly from the Azure portal.",
        "isCorrect": true
      },
      {
        "text": "Automating frequent, time-consuming, and error-prone cloud management tasks",
        "rationale": "Incorrect. This describes Azure Automation.",
        "isCorrect": false
      },
      {
        "text": "Enforcing organizational standards and assessing compliance at scale",
        "rationale": "Incorrect. This describes Azure Policy.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 62,
    "category": "Configure and manage virtual networking",
    "question": "What is the primary purpose of Azure Firewall?",
    "options": [
      {
        "text": "Delivering a desktop and app virtualization service running on the cloud",
        "rationale": "Incorrect. This describes Azure Virtual Desktop.",
        "isCorrect": false
      },
      {
        "text": "Providing IaaS compute capabilities",
        "rationale": "Incorrect. This describes Virtual Machines.",
        "isCorrect": false
      },
      {
        "text": "Transferring massive amounts of data to Azure using a Microsoft-provided appliance",
        "rationale": "Incorrect. This describes Azure Data Box.",
        "isCorrect": false
      },
      {
        "text": "Providing managed, cloud-based network security to protect VNet resources",
        "rationale": "Correct. Azure Firewall is used for providing managed, cloud-based network security to protect VNet resources.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 63,
    "category": "Manage Azure identities and governance",
    "question": "What is the primary purpose of Azure Key Vault?",
    "options": [
      {
        "text": "Backing up and restoring Virtual Machines and files",
        "rationale": "Incorrect. This describes Azure Backup.",
        "isCorrect": false
      },
      {
        "text": "Automating frequent, time-consuming, and error-prone cloud management tasks",
        "rationale": "Incorrect. This describes Azure Automation.",
        "isCorrect": false
      },
      {
        "text": "Securely storing and accessing secrets, keys, and certificates",
        "rationale": "Correct. Azure Key Vault is used for securely storing and accessing secrets, keys, and certificates.",
        "isCorrect": true
      },
      {
        "text": "Managing who has access to Azure resources and what they can do",
        "rationale": "Incorrect. This describes Role-Based Access Control (RBAC).",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 64,
    "category": "Implement and manage storage",
    "question": "What is the primary purpose of Azure File Sync?",
    "options": [
      {
        "text": "Routing traffic globally based on DNS",
        "rationale": "Incorrect. This describes Traffic Manager.",
        "isCorrect": false
      },
      {
        "text": "Providing secure and seamless RDP/SSH connectivity to VMs directly from the Azure portal",
        "rationale": "Incorrect. This describes Azure Bastion.",
        "isCorrect": false
      },
      {
        "text": "Delivering a desktop and app virtualization service running on the cloud",
        "rationale": "Incorrect. This describes Azure Virtual Desktop.",
        "isCorrect": false
      },
      {
        "text": "Centralizing file shares in Azure while keeping local access fast",
        "rationale": "Correct. Azure File Sync is used for centralizing file shares in Azure while keeping local access fast.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 65,
    "category": "Implement and manage storage",
    "question": "What is the primary purpose of Azure Import/Export?",
    "options": [
      {
        "text": "Hosting web applications in a fully managed PaaS environment",
        "rationale": "Incorrect. This describes App Service.",
        "isCorrect": false
      },
      {
        "text": "Transferring large amounts of data to Azure using physical disk drives",
        "rationale": "Correct. Azure Import/Export is used for transferring large amounts of data to Azure using physical disk drives.",
        "isCorrect": true
      },
      {
        "text": "Routing traffic globally based on DNS",
        "rationale": "Incorrect. This describes Traffic Manager.",
        "isCorrect": false
      },
      {
        "text": "Providing Layer 7 load balancing and web application firewall (WAF) capabilities",
        "rationale": "Incorrect. This describes Application Gateway.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 66,
    "category": "Implement and manage storage",
    "question": "What is the primary purpose of Azure Data Box?",
    "options": [
      {
        "text": "Delivering a desktop and app virtualization service running on the cloud",
        "rationale": "Incorrect. This describes Azure Virtual Desktop.",
        "isCorrect": false
      },
      {
        "text": "Providing Layer 7 load balancing and web application firewall (WAF) capabilities",
        "rationale": "Incorrect. This describes Application Gateway.",
        "isCorrect": false
      },
      {
        "text": "Establishing a Site-to-Site VPN connection to on-premises networks",
        "rationale": "Incorrect. This describes VPN Gateway.",
        "isCorrect": false
      },
      {
        "text": "Transferring massive amounts of data to Azure using a Microsoft-provided appliance",
        "rationale": "Correct. Azure Data Box is used for transferring massive amounts of data to Azure using a Microsoft-provided appliance.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 67,
    "category": "Deploy and manage Azure compute resources",
    "question": "What is the primary purpose of Azure Virtual Desktop?",
    "options": [
      {
        "text": "Providing global Layer 7 load balancing and content delivery",
        "rationale": "Incorrect. This describes Azure Front Door.",
        "isCorrect": false
      },
      {
        "text": "Running containers without managing servers",
        "rationale": "Incorrect. This describes Azure Container Instances (ACI).",
        "isCorrect": false
      },
      {
        "text": "Delivering a desktop and app virtualization service running on the cloud",
        "rationale": "Correct. Azure Virtual Desktop is used for delivering a desktop and app virtualization service running on the cloud.",
        "isCorrect": true
      },
      {
        "text": "Collecting, analyzing, and acting on telemetry data",
        "rationale": "Incorrect. This describes Azure Monitor.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 68,
    "category": "Monitor and maintain Azure resources",
    "question": "What is the primary purpose of Azure Automation?",
    "options": [
      {
        "text": "Automating frequent, time-consuming, and error-prone cloud management tasks",
        "rationale": "Correct. Azure Automation is used for automating frequent, time-consuming, and error-prone cloud management tasks.",
        "isCorrect": true
      },
      {
        "text": "Providing disaster recovery and business continuity by replicating workloads",
        "rationale": "Incorrect. This describes Azure Site Recovery.",
        "isCorrect": false
      },
      {
        "text": "Establishing a Site-to-Site VPN connection to on-premises networks",
        "rationale": "Incorrect. This describes VPN Gateway.",
        "isCorrect": false
      },
      {
        "text": "Transferring large amounts of data to Azure using physical disk drives",
        "rationale": "Incorrect. This describes Azure Import/Export.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 69,
    "category": "Deploy and manage Azure compute resources",
    "question": "Your company needs a solution for providing IaaS compute capabilities. Which technology should you recommend?",
    "options": [
      {
        "text": "Azure Container Instances (ACI)",
        "rationale": "Incorrect. Azure Container Instances (ACI) is used for running containers without managing servers.",
        "isCorrect": false
      },
      {
        "text": "Azure Key Vault",
        "rationale": "Incorrect. Azure Key Vault is used for securely storing and accessing secrets, keys, and certificates.",
        "isCorrect": false
      },
      {
        "text": "Azure Load Balancer",
        "rationale": "Incorrect. Azure Load Balancer is used for distributing inbound traffic at Layer 4 (TCP/UDP).",
        "isCorrect": false
      },
      {
        "text": "Virtual Machines",
        "rationale": "Correct. Virtual Machines is used for providing IaaS compute capabilities.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 70,
    "category": "Deploy and manage Azure compute resources",
    "question": "Your company needs a solution for hosting web applications in a fully managed PaaS environment. Which technology should you recommend?",
    "options": [
      {
        "text": "Application Gateway",
        "rationale": "Incorrect. Application Gateway is used for providing Layer 7 load balancing and web application firewall (WAF) capabilities.",
        "isCorrect": false
      },
      {
        "text": "Network Security Groups (NSG)",
        "rationale": "Incorrect. Network Security Groups (NSG) is used for filtering network traffic to and from Azure resources.",
        "isCorrect": false
      },
      {
        "text": "App Service",
        "rationale": "Correct. App Service is used for hosting web applications in a fully managed PaaS environment.",
        "isCorrect": true
      },
      {
        "text": "Role-Based Access Control (RBAC)",
        "rationale": "Incorrect. Role-Based Access Control (RBAC) is used for managing who has access to Azure resources and what they can do.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 71,
    "category": "Deploy and manage Azure compute resources",
    "question": "Your company needs a solution for deploying and managing containerized applications using managed Kubernetes. Which technology should you recommend?",
    "options": [
      {
        "text": "VPN Gateway",
        "rationale": "Incorrect. VPN Gateway is used for establishing a Site-to-Site VPN connection to on-premises networks.",
        "isCorrect": false
      },
      {
        "text": "Application Security Groups (ASG)",
        "rationale": "Incorrect. Application Security Groups (ASG) is used for grouping virtual machines to simplify NSG rule management.",
        "isCorrect": false
      },
      {
        "text": "Azure Kubernetes Service (AKS)",
        "rationale": "Correct. Azure Kubernetes Service (AKS) is used for deploying and managing containerized applications using managed Kubernetes.",
        "isCorrect": true
      },
      {
        "text": "Azure Key Vault",
        "rationale": "Incorrect. Azure Key Vault is used for securely storing and accessing secrets, keys, and certificates.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 72,
    "category": "Deploy and manage Azure compute resources",
    "question": "Your company needs a solution for running containers without managing servers. Which technology should you recommend?",
    "options": [
      {
        "text": "Azure Container Instances (ACI)",
        "rationale": "Correct. Azure Container Instances (ACI) is used for running containers without managing servers.",
        "isCorrect": true
      },
      {
        "text": "Azure Monitor",
        "rationale": "Incorrect. Azure Monitor is used for collecting, analyzing, and acting on telemetry data.",
        "isCorrect": false
      },
      {
        "text": "Log Analytics",
        "rationale": "Incorrect. Log Analytics is used for querying and analyzing log data collected by Azure Monitor.",
        "isCorrect": false
      },
      {
        "text": "Azure Front Door",
        "rationale": "Incorrect. Azure Front Door is used for providing global Layer 7 load balancing and content delivery.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 73,
    "category": "Configure and manage virtual networking",
    "question": "Your company needs a solution for creating a private network in Azure. Which technology should you recommend?",
    "options": [
      {
        "text": "Resource Groups",
        "rationale": "Incorrect. Resource Groups is used for acting as a logical container for Azure resources.",
        "isCorrect": false
      },
      {
        "text": "Virtual Network (VNet)",
        "rationale": "Correct. Virtual Network (VNet) is used for creating a private network in Azure.",
        "isCorrect": true
      },
      {
        "text": "Network Security Groups (NSG)",
        "rationale": "Incorrect. Network Security Groups (NSG) is used for filtering network traffic to and from Azure resources.",
        "isCorrect": false
      },
      {
        "text": "Azure Site Recovery",
        "rationale": "Incorrect. Azure Site Recovery is used for providing disaster recovery and business continuity by replicating workloads.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 74,
    "category": "Configure and manage virtual networking",
    "question": "Your company needs a solution for connecting two Virtual Networks directly over the Microsoft backbone. Which technology should you recommend?",
    "options": [
      {
        "text": "Azure Kubernetes Service (AKS)",
        "rationale": "Incorrect. Azure Kubernetes Service (AKS) is used for deploying and managing containerized applications using managed Kubernetes.",
        "isCorrect": false
      },
      {
        "text": "ARM templates",
        "rationale": "Incorrect. ARM templates is used for deploying infrastructure as code using JSON format.",
        "isCorrect": false
      },
      {
        "text": "App Service",
        "rationale": "Incorrect. App Service is used for hosting web applications in a fully managed PaaS environment.",
        "isCorrect": false
      },
      {
        "text": "VNet Peering",
        "rationale": "Correct. VNet Peering is used for connecting two Virtual Networks directly over the Microsoft backbone.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 75,
    "category": "Configure and manage virtual networking",
    "question": "Your company needs a solution for establishing a Site-to-Site VPN connection to on-premises networks. Which technology should you recommend?",
    "options": [
      {
        "text": "Virtual Machines",
        "rationale": "Incorrect. Virtual Machines is used for providing IaaS compute capabilities.",
        "isCorrect": false
      },
      {
        "text": "Azure Site Recovery",
        "rationale": "Incorrect. Azure Site Recovery is used for providing disaster recovery and business continuity by replicating workloads.",
        "isCorrect": false
      },
      {
        "text": "VPN Gateway",
        "rationale": "Correct. VPN Gateway is used for establishing a Site-to-Site VPN connection to on-premises networks.",
        "isCorrect": true
      },
      {
        "text": "App Service",
        "rationale": "Incorrect. App Service is used for hosting web applications in a fully managed PaaS environment.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 76,
    "category": "Configure and manage virtual networking",
    "question": "Your company needs a solution for providing a dedicated, private connection to Azure that does not go over the public internet. Which technology should you recommend?",
    "options": [
      {
        "text": "Network Security Groups (NSG)",
        "rationale": "Incorrect. Network Security Groups (NSG) is used for filtering network traffic to and from Azure resources.",
        "isCorrect": false
      },
      {
        "text": "Azure Firewall",
        "rationale": "Incorrect. Azure Firewall is used for providing managed, cloud-based network security to protect VNet resources.",
        "isCorrect": false
      },
      {
        "text": "Azure Key Vault",
        "rationale": "Incorrect. Azure Key Vault is used for securely storing and accessing secrets, keys, and certificates.",
        "isCorrect": false
      },
      {
        "text": "ExpressRoute",
        "rationale": "Correct. ExpressRoute is used for providing a dedicated, private connection to Azure that does not go over the public internet.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 77,
    "category": "Configure and manage virtual networking",
    "question": "Your company needs a solution for distributing inbound traffic at Layer 4 (TCP/UDP). Which technology should you recommend?",
    "options": [
      {
        "text": "Virtual Machines",
        "rationale": "Incorrect. Virtual Machines is used for providing IaaS compute capabilities.",
        "isCorrect": false
      },
      {
        "text": "Azure Bastion",
        "rationale": "Incorrect. Azure Bastion is used for providing secure and seamless RDP/SSH connectivity to VMs directly from the Azure portal.",
        "isCorrect": false
      },
      {
        "text": "Azure Load Balancer",
        "rationale": "Correct. Azure Load Balancer is used for distributing inbound traffic at Layer 4 (TCP/UDP).",
        "isCorrect": true
      },
      {
        "text": "Azure Policy",
        "rationale": "Incorrect. Azure Policy is used for enforcing organizational standards and assessing compliance at scale.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 78,
    "category": "Configure and manage virtual networking",
    "question": "Your company needs a solution for providing Layer 7 load balancing and web application firewall (WAF) capabilities. Which technology should you recommend?",
    "options": [
      {
        "text": "Application Gateway",
        "rationale": "Correct. Application Gateway is used for providing Layer 7 load balancing and web application firewall (WAF) capabilities.",
        "isCorrect": true
      },
      {
        "text": "Log Analytics",
        "rationale": "Incorrect. Log Analytics is used for querying and analyzing log data collected by Azure Monitor.",
        "isCorrect": false
      },
      {
        "text": "Azure Bastion",
        "rationale": "Incorrect. Azure Bastion is used for providing secure and seamless RDP/SSH connectivity to VMs directly from the Azure portal.",
        "isCorrect": false
      },
      {
        "text": "Conditional Access",
        "rationale": "Incorrect. Conditional Access is used for enforcing access controls based on identity, location, and device state.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 79,
    "category": "Configure and manage virtual networking",
    "question": "Your company needs a solution for providing global Layer 7 load balancing and content delivery. Which technology should you recommend?",
    "options": [
      {
        "text": "Azure Front Door",
        "rationale": "Correct. Azure Front Door is used for providing global Layer 7 load balancing and content delivery.",
        "isCorrect": true
      },
      {
        "text": "Virtual Machines",
        "rationale": "Incorrect. Virtual Machines is used for providing IaaS compute capabilities.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Entra ID",
        "rationale": "Incorrect. Microsoft Entra ID is used for providing cloud-based identity and access management.",
        "isCorrect": false
      },
      {
        "text": "VPN Gateway",
        "rationale": "Incorrect. VPN Gateway is used for establishing a Site-to-Site VPN connection to on-premises networks.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 80,
    "category": "Configure and manage virtual networking",
    "question": "Your company needs a solution for routing traffic globally based on DNS. Which technology should you recommend?",
    "options": [
      {
        "text": "Traffic Manager",
        "rationale": "Correct. Traffic Manager is used for routing traffic globally based on DNS.",
        "isCorrect": true
      },
      {
        "text": "Azure Data Box",
        "rationale": "Incorrect. Azure Data Box is used for transferring massive amounts of data to Azure using a Microsoft-provided appliance.",
        "isCorrect": false
      },
      {
        "text": "Virtual Network (VNet)",
        "rationale": "Incorrect. Virtual Network (VNet) is used for creating a private network in Azure.",
        "isCorrect": false
      },
      {
        "text": "Azure Files",
        "rationale": "Incorrect. Azure Files is used for providing fully managed file shares accessible via SMB or NFS.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 81,
    "category": "Implement and manage storage",
    "question": "Your company needs a solution for storing massive amounts of unstructured object data. Which technology should you recommend?",
    "options": [
      {
        "text": "Virtual Network (VNet)",
        "rationale": "Incorrect. Virtual Network (VNet) is used for creating a private network in Azure.",
        "isCorrect": false
      },
      {
        "text": "ExpressRoute",
        "rationale": "Incorrect. ExpressRoute is used for providing a dedicated, private connection to Azure that does not go over the public internet.",
        "isCorrect": false
      },
      {
        "text": "Blob Storage",
        "rationale": "Correct. Blob Storage is used for storing massive amounts of unstructured object data.",
        "isCorrect": true
      },
      {
        "text": "Azure Bastion",
        "rationale": "Incorrect. Azure Bastion is used for providing secure and seamless RDP/SSH connectivity to VMs directly from the Azure portal.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 82,
    "category": "Implement and manage storage",
    "question": "Your company needs a solution for providing fully managed file shares accessible via SMB or NFS. Which technology should you recommend?",
    "options": [
      {
        "text": "Azure Files",
        "rationale": "Correct. Azure Files is used for providing fully managed file shares accessible via SMB or NFS.",
        "isCorrect": true
      },
      {
        "text": "Conditional Access",
        "rationale": "Incorrect. Conditional Access is used for enforcing access controls based on identity, location, and device state.",
        "isCorrect": false
      },
      {
        "text": "App Service",
        "rationale": "Incorrect. App Service is used for hosting web applications in a fully managed PaaS environment.",
        "isCorrect": false
      },
      {
        "text": "Virtual Machines",
        "rationale": "Incorrect. Virtual Machines is used for providing IaaS compute capabilities.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 83,
    "category": "Implement and manage storage",
    "question": "Your company needs a solution for backing up and restoring Virtual Machines and files. Which technology should you recommend?",
    "options": [
      {
        "text": "Application Gateway",
        "rationale": "Incorrect. Application Gateway is used for providing Layer 7 load balancing and web application firewall (WAF) capabilities.",
        "isCorrect": false
      },
      {
        "text": "Blob Storage",
        "rationale": "Incorrect. Blob Storage is used for storing massive amounts of unstructured object data.",
        "isCorrect": false
      },
      {
        "text": "Azure Files",
        "rationale": "Incorrect. Azure Files is used for providing fully managed file shares accessible via SMB or NFS.",
        "isCorrect": false
      },
      {
        "text": "Azure Backup",
        "rationale": "Correct. Azure Backup is used for backing up and restoring Virtual Machines and files.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 84,
    "category": "Implement and manage storage",
    "question": "Your company needs a solution for providing disaster recovery and business continuity by replicating workloads. Which technology should you recommend?",
    "options": [
      {
        "text": "Microsoft Entra ID",
        "rationale": "Incorrect. Microsoft Entra ID is used for providing cloud-based identity and access management.",
        "isCorrect": false
      },
      {
        "text": "Azure Backup",
        "rationale": "Incorrect. Azure Backup is used for backing up and restoring Virtual Machines and files.",
        "isCorrect": false
      },
      {
        "text": "Azure Monitor",
        "rationale": "Incorrect. Azure Monitor is used for collecting, analyzing, and acting on telemetry data.",
        "isCorrect": false
      },
      {
        "text": "Azure Site Recovery",
        "rationale": "Correct. Azure Site Recovery is used for providing disaster recovery and business continuity by replicating workloads.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 85,
    "category": "Manage Azure identities and governance",
    "question": "Your company needs a solution for providing cloud-based identity and access management. Which technology should you recommend?",
    "options": [
      {
        "text": "App Service",
        "rationale": "Incorrect. App Service is used for hosting web applications in a fully managed PaaS environment.",
        "isCorrect": false
      },
      {
        "text": "Azure Backup",
        "rationale": "Incorrect. Azure Backup is used for backing up and restoring Virtual Machines and files.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Entra ID",
        "rationale": "Correct. Microsoft Entra ID is used for providing cloud-based identity and access management.",
        "isCorrect": true
      },
      {
        "text": "Azure Site Recovery",
        "rationale": "Incorrect. Azure Site Recovery is used for providing disaster recovery and business continuity by replicating workloads.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 86,
    "category": "Manage Azure identities and governance",
    "question": "Your company needs a solution for enforcing access controls based on identity, location, and device state. Which technology should you recommend?",
    "options": [
      {
        "text": "VNet Peering",
        "rationale": "Incorrect. VNet Peering is used for connecting two Virtual Networks directly over the Microsoft backbone.",
        "isCorrect": false
      },
      {
        "text": "Azure Files",
        "rationale": "Incorrect. Azure Files is used for providing fully managed file shares accessible via SMB or NFS.",
        "isCorrect": false
      },
      {
        "text": "Network Security Groups (NSG)",
        "rationale": "Incorrect. Network Security Groups (NSG) is used for filtering network traffic to and from Azure resources.",
        "isCorrect": false
      },
      {
        "text": "Conditional Access",
        "rationale": "Correct. Conditional Access is used for enforcing access controls based on identity, location, and device state.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 87,
    "category": "Manage Azure identities and governance",
    "question": "Your company needs a solution for managing who has access to Azure resources and what they can do. Which technology should you recommend?",
    "options": [
      {
        "text": "Network Security Groups (NSG)",
        "rationale": "Incorrect. Network Security Groups (NSG) is used for filtering network traffic to and from Azure resources.",
        "isCorrect": false
      },
      {
        "text": "Role-Based Access Control (RBAC)",
        "rationale": "Correct. Role-Based Access Control (RBAC) is used for managing who has access to Azure resources and what they can do.",
        "isCorrect": true
      },
      {
        "text": "Azure Virtual Desktop",
        "rationale": "Incorrect. Azure Virtual Desktop is used for delivering a desktop and app virtualization service running on the cloud.",
        "isCorrect": false
      },
      {
        "text": "Resource Groups",
        "rationale": "Incorrect. Resource Groups is used for acting as a logical container for Azure resources.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 88,
    "category": "Manage Azure identities and governance",
    "question": "Your company needs a solution for enforcing organizational standards and assessing compliance at scale. Which technology should you recommend?",
    "options": [
      {
        "text": "Virtual Network (VNet)",
        "rationale": "Incorrect. Virtual Network (VNet) is used for creating a private network in Azure.",
        "isCorrect": false
      },
      {
        "text": "Azure Container Instances (ACI)",
        "rationale": "Incorrect. Azure Container Instances (ACI) is used for running containers without managing servers.",
        "isCorrect": false
      },
      {
        "text": "Application Security Groups (ASG)",
        "rationale": "Incorrect. Application Security Groups (ASG) is used for grouping virtual machines to simplify NSG rule management.",
        "isCorrect": false
      },
      {
        "text": "Azure Policy",
        "rationale": "Correct. Azure Policy is used for enforcing organizational standards and assessing compliance at scale.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 89,
    "category": "Manage Azure identities and governance",
    "question": "Your company needs a solution for acting as a logical container for Azure resources. Which technology should you recommend?",
    "options": [
      {
        "text": "Azure Site Recovery",
        "rationale": "Incorrect. Azure Site Recovery is used for providing disaster recovery and business continuity by replicating workloads.",
        "isCorrect": false
      },
      {
        "text": "ExpressRoute",
        "rationale": "Incorrect. ExpressRoute is used for providing a dedicated, private connection to Azure that does not go over the public internet.",
        "isCorrect": false
      },
      {
        "text": "Resource Groups",
        "rationale": "Correct. Resource Groups is used for acting as a logical container for Azure resources.",
        "isCorrect": true
      },
      {
        "text": "Azure Data Box",
        "rationale": "Incorrect. Azure Data Box is used for transferring massive amounts of data to Azure using a Microsoft-provided appliance.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 90,
    "category": "Deploy and manage Azure compute resources",
    "question": "Your company needs a solution for deploying infrastructure as code using JSON format. Which technology should you recommend?",
    "options": [
      {
        "text": "Azure Container Instances (ACI)",
        "rationale": "Incorrect. Azure Container Instances (ACI) is used for running containers without managing servers.",
        "isCorrect": false
      },
      {
        "text": "ARM templates",
        "rationale": "Correct. ARM templates is used for deploying infrastructure as code using JSON format.",
        "isCorrect": true
      },
      {
        "text": "Conditional Access",
        "rationale": "Incorrect. Conditional Access is used for enforcing access controls based on identity, location, and device state.",
        "isCorrect": false
      },
      {
        "text": "App Service",
        "rationale": "Incorrect. App Service is used for hosting web applications in a fully managed PaaS environment.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 91,
    "category": "Monitor and maintain Azure resources",
    "question": "Your company needs a solution for collecting, analyzing, and acting on telemetry data. Which technology should you recommend?",
    "options": [
      {
        "text": "ExpressRoute",
        "rationale": "Incorrect. ExpressRoute is used for providing a dedicated, private connection to Azure that does not go over the public internet.",
        "isCorrect": false
      },
      {
        "text": "Azure Key Vault",
        "rationale": "Incorrect. Azure Key Vault is used for securely storing and accessing secrets, keys, and certificates.",
        "isCorrect": false
      },
      {
        "text": "Azure Monitor",
        "rationale": "Correct. Azure Monitor is used for collecting, analyzing, and acting on telemetry data.",
        "isCorrect": true
      },
      {
        "text": "Network Security Groups (NSG)",
        "rationale": "Incorrect. Network Security Groups (NSG) is used for filtering network traffic to and from Azure resources.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 92,
    "category": "Monitor and maintain Azure resources",
    "question": "Your company needs a solution for querying and analyzing log data collected by Azure Monitor. Which technology should you recommend?",
    "options": [
      {
        "text": "Virtual Machines",
        "rationale": "Incorrect. Virtual Machines is used for providing IaaS compute capabilities.",
        "isCorrect": false
      },
      {
        "text": "Resource Groups",
        "rationale": "Incorrect. Resource Groups is used for acting as a logical container for Azure resources.",
        "isCorrect": false
      },
      {
        "text": "Log Analytics",
        "rationale": "Correct. Log Analytics is used for querying and analyzing log data collected by Azure Monitor.",
        "isCorrect": true
      },
      {
        "text": "Traffic Manager",
        "rationale": "Incorrect. Traffic Manager is used for routing traffic globally based on DNS.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 93,
    "category": "Configure and manage virtual networking",
    "question": "Your company needs a solution for filtering network traffic to and from Azure resources. Which technology should you recommend?",
    "options": [
      {
        "text": "Azure Kubernetes Service (AKS)",
        "rationale": "Incorrect. Azure Kubernetes Service (AKS) is used for deploying and managing containerized applications using managed Kubernetes.",
        "isCorrect": false
      },
      {
        "text": "Azure Load Balancer",
        "rationale": "Incorrect. Azure Load Balancer is used for distributing inbound traffic at Layer 4 (TCP/UDP).",
        "isCorrect": false
      },
      {
        "text": "Network Security Groups (NSG)",
        "rationale": "Correct. Network Security Groups (NSG) is used for filtering network traffic to and from Azure resources.",
        "isCorrect": true
      },
      {
        "text": "Azure Automation",
        "rationale": "Incorrect. Azure Automation is used for automating frequent, time-consuming, and error-prone cloud management tasks.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 94,
    "category": "Configure and manage virtual networking",
    "question": "Your company needs a solution for grouping virtual machines to simplify NSG rule management. Which technology should you recommend?",
    "options": [
      {
        "text": "ARM templates",
        "rationale": "Incorrect. ARM templates is used for deploying infrastructure as code using JSON format.",
        "isCorrect": false
      },
      {
        "text": "Azure File Sync",
        "rationale": "Incorrect. Azure File Sync is used for centralizing file shares in Azure while keeping local access fast.",
        "isCorrect": false
      },
      {
        "text": "Application Security Groups (ASG)",
        "rationale": "Correct. Application Security Groups (ASG) is used for grouping virtual machines to simplify NSG rule management.",
        "isCorrect": true
      },
      {
        "text": "Azure Files",
        "rationale": "Incorrect. Azure Files is used for providing fully managed file shares accessible via SMB or NFS.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 95,
    "category": "Configure and manage virtual networking",
    "question": "Your company needs a solution for providing secure and seamless RDP/SSH connectivity to VMs directly from the Azure portal. Which technology should you recommend?",
    "options": [
      {
        "text": "Virtual Machines",
        "rationale": "Incorrect. Virtual Machines is used for providing IaaS compute capabilities.",
        "isCorrect": false
      },
      {
        "text": "Azure Files",
        "rationale": "Incorrect. Azure Files is used for providing fully managed file shares accessible via SMB or NFS.",
        "isCorrect": false
      },
      {
        "text": "Azure Data Box",
        "rationale": "Incorrect. Azure Data Box is used for transferring massive amounts of data to Azure using a Microsoft-provided appliance.",
        "isCorrect": false
      },
      {
        "text": "Azure Bastion",
        "rationale": "Correct. Azure Bastion is used for providing secure and seamless RDP/SSH connectivity to VMs directly from the Azure portal.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 96,
    "category": "Configure and manage virtual networking",
    "question": "Your company needs a solution for providing managed, cloud-based network security to protect VNet resources. Which technology should you recommend?",
    "options": [
      {
        "text": "Application Security Groups (ASG)",
        "rationale": "Incorrect. Application Security Groups (ASG) is used for grouping virtual machines to simplify NSG rule management.",
        "isCorrect": false
      },
      {
        "text": "Azure Firewall",
        "rationale": "Correct. Azure Firewall is used for providing managed, cloud-based network security to protect VNet resources.",
        "isCorrect": true
      },
      {
        "text": "Azure File Sync",
        "rationale": "Incorrect. Azure File Sync is used for centralizing file shares in Azure while keeping local access fast.",
        "isCorrect": false
      },
      {
        "text": "Azure Policy",
        "rationale": "Incorrect. Azure Policy is used for enforcing organizational standards and assessing compliance at scale.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 97,
    "category": "Manage Azure identities and governance",
    "question": "Your company needs a solution for securely storing and accessing secrets, keys, and certificates. Which technology should you recommend?",
    "options": [
      {
        "text": "Application Security Groups (ASG)",
        "rationale": "Incorrect. Application Security Groups (ASG) is used for grouping virtual machines to simplify NSG rule management.",
        "isCorrect": false
      },
      {
        "text": "Azure Key Vault",
        "rationale": "Correct. Azure Key Vault is used for securely storing and accessing secrets, keys, and certificates.",
        "isCorrect": true
      },
      {
        "text": "Azure Data Box",
        "rationale": "Incorrect. Azure Data Box is used for transferring massive amounts of data to Azure using a Microsoft-provided appliance.",
        "isCorrect": false
      },
      {
        "text": "Virtual Machines",
        "rationale": "Incorrect. Virtual Machines is used for providing IaaS compute capabilities.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 98,
    "category": "Implement and manage storage",
    "question": "Your company needs a solution for centralizing file shares in Azure while keeping local access fast. Which technology should you recommend?",
    "options": [
      {
        "text": "Microsoft Entra ID",
        "rationale": "Incorrect. Microsoft Entra ID is used for providing cloud-based identity and access management.",
        "isCorrect": false
      },
      {
        "text": "Azure File Sync",
        "rationale": "Correct. Azure File Sync is used for centralizing file shares in Azure while keeping local access fast.",
        "isCorrect": true
      },
      {
        "text": "Resource Groups",
        "rationale": "Incorrect. Resource Groups is used for acting as a logical container for Azure resources.",
        "isCorrect": false
      },
      {
        "text": "ExpressRoute",
        "rationale": "Incorrect. ExpressRoute is used for providing a dedicated, private connection to Azure that does not go over the public internet.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 99,
    "category": "Implement and manage storage",
    "question": "Your company needs a solution for transferring large amounts of data to Azure using physical disk drives. Which technology should you recommend?",
    "options": [
      {
        "text": "Azure Load Balancer",
        "rationale": "Incorrect. Azure Load Balancer is used for distributing inbound traffic at Layer 4 (TCP/UDP).",
        "isCorrect": false
      },
      {
        "text": "Azure Site Recovery",
        "rationale": "Incorrect. Azure Site Recovery is used for providing disaster recovery and business continuity by replicating workloads.",
        "isCorrect": false
      },
      {
        "text": "Azure Monitor",
        "rationale": "Incorrect. Azure Monitor is used for collecting, analyzing, and acting on telemetry data.",
        "isCorrect": false
      },
      {
        "text": "Azure Import/Export",
        "rationale": "Correct. Azure Import/Export is used for transferring large amounts of data to Azure using physical disk drives.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 100,
    "category": "Implement and manage storage",
    "question": "Your company needs a solution for transferring massive amounts of data to Azure using a Microsoft-provided appliance. Which technology should you recommend?",
    "options": [
      {
        "text": "Conditional Access",
        "rationale": "Incorrect. Conditional Access is used for enforcing access controls based on identity, location, and device state.",
        "isCorrect": false
      },
      {
        "text": "Azure Automation",
        "rationale": "Incorrect. Azure Automation is used for automating frequent, time-consuming, and error-prone cloud management tasks.",
        "isCorrect": false
      },
      {
        "text": "Traffic Manager",
        "rationale": "Incorrect. Traffic Manager is used for routing traffic globally based on DNS.",
        "isCorrect": false
      },
      {
        "text": "Azure Data Box",
        "rationale": "Correct. Azure Data Box is used for transferring massive amounts of data to Azure using a Microsoft-provided appliance.",
        "isCorrect": true
      }
    ]
  }
];
