import { Question } from './types';

export const AZ900_QUESTIONS: Question[] = [
  {
    "id": 1,
    "category": "Azure Architecture and Services",
    "question": "Which of the following provides infrastructure as a service (IaaS) compute capabilities?",
    "options": [
      {
        "text": "Azure Databricks",
        "rationale": "Azure Databricks is a data analytics platform optimized for the Microsoft Azure cloud services platform.",
        "isCorrect": false
      },
      {
        "text": "Azure Virtual Machines",
        "rationale": "Azure Virtual Machines provides infrastructure as a service (IaaS) compute capabilities.",
        "isCorrect": true
      },
      {
        "text": "Elasticity",
        "rationale": "Elasticity is the ability of a system to automatically scale resources up or down based on demand.",
        "isCorrect": false
      },
      {
        "text": "Azure Cosmos DB",
        "rationale": "Azure Cosmos DB is a globally distributed, multi-model database service for any scale.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 2,
    "category": "Azure Architecture and Services",
    "question": "Which of the following is a fully managed platform for building, deploying, and scaling web apps?",
    "options": [
      {
        "text": "Azure Cosmos DB",
        "rationale": "Azure Cosmos DB is a globally distributed, multi-model database service for any scale.",
        "isCorrect": false
      },
      {
        "text": "Azure App Service",
        "rationale": "Azure App Service is a fully managed platform for building, deploying, and scaling web apps.",
        "isCorrect": true
      },
      {
        "text": "Elasticity",
        "rationale": "Elasticity is the ability of a system to automatically scale resources up or down based on demand.",
        "isCorrect": false
      },
      {
        "text": "Azure Queue Storage",
        "rationale": "Azure Queue Storage provides a service for storing large numbers of messages that can be accessed from anywhere.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 3,
    "category": "Azure Architecture and Services",
    "question": "Which of the following provides serverless compute allowing you to run event-triggered code without managing infrastructure?",
    "options": [
      {
        "text": "Consumption-based model",
        "rationale": "Consumption-based model is a pricing model where you pay only for the resources that you use.",
        "isCorrect": false
      },
      {
        "text": "Azure Functions",
        "rationale": "Azure Functions provides serverless compute allowing you to run event-triggered code without managing infrastructure.",
        "isCorrect": true
      },
      {
        "text": "Disaster Recovery",
        "rationale": "Disaster Recovery is the ability to recover from an event which has negatively affected a business operation.",
        "isCorrect": false
      },
      {
        "text": "Azure Resource Manager (ARM)",
        "rationale": "Azure Resource Manager (ARM) provides a management layer that enables you to create, update, and delete resources in your Azure account.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 4,
    "category": "Azure Architecture and Services",
    "question": "Which of the following allows you to run Docker containers on-demand in a managed, serverless Azure environment?",
    "options": [
      {
        "text": "Azure Role-Based Access Control (RBAC)",
        "rationale": "Azure Role-Based Access Control (RBAC) helps you manage who has access to Azure resources, what they can do with those resources, and what areas they have access to.",
        "isCorrect": false
      },
      {
        "text": "Azure HDInsight",
        "rationale": "Azure HDInsight is a fully managed, full-spectrum, open-source analytics service in the cloud for enterprises.",
        "isCorrect": false
      },
      {
        "text": "Subscriptions",
        "rationale": "Subscriptions provide a logical boundary for scale and billing.",
        "isCorrect": false
      },
      {
        "text": "Azure Container Instances",
        "rationale": "Azure Container Instances allows you to run Docker containers on-demand in a managed, serverless Azure environment.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 5,
    "category": "Azure Architecture and Services",
    "question": "Which of the following is a managed container orchestration service based on Kubernetes?",
    "options": [
      {
        "text": "Azure Kubernetes Service (AKS)",
        "rationale": "Azure Kubernetes Service (AKS) is a managed container orchestration service based on Kubernetes.",
        "isCorrect": true
      },
      {
        "text": "Azure Traffic Manager",
        "rationale": "Azure Traffic Manager is a DNS-based traffic load balancer that enables you to distribute traffic optimally to services across global Azure regions.",
        "isCorrect": false
      },
      {
        "text": "Azure Key Vault",
        "rationale": "Azure Key Vault is a cloud service for securely storing and accessing secrets, keys, and certificates.",
        "isCorrect": false
      },
      {
        "text": "Region Pairs",
        "rationale": "Region Pairs are two regions within the same geography that are paired together for disaster recovery purposes.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 6,
    "category": "Azure Architecture and Services",
    "question": "Which of the following enables Azure resources to securely communicate with each other, the internet, and on-premises networks?",
    "options": [
      {
        "text": "Azure DevTest Labs",
        "rationale": "Azure DevTest Labs enables developers on teams to efficiently self-manage virtual machines (VMs) and PaaS resources without waiting for approvals.",
        "isCorrect": false
      },
      {
        "text": "Azure Virtual Network (VNet)",
        "rationale": "Azure Virtual Network (VNet) enables Azure resources to securely communicate with each other, the internet, and on-premises networks.",
        "isCorrect": true
      },
      {
        "text": "Azure Active Directory (Azure AD) / Microsoft Entra ID",
        "rationale": "Azure Active Directory (Azure AD) / Microsoft Entra ID is Microsoft's cloud-based identity and access management service.",
        "isCorrect": false
      },
      {
        "text": "Azure Machine Learning",
        "rationale": "Azure Machine Learning is a cloud-based environment you can use to train, deploy, automate, manage, and track ML models.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 7,
    "category": "Azure Architecture and Services",
    "question": "Which of the following sends encrypted traffic between an Azure virtual network and an on-premises location over the public internet?",
    "options": [
      {
        "text": "Region Pairs",
        "rationale": "Region Pairs are two regions within the same geography that are paired together for disaster recovery purposes.",
        "isCorrect": false
      },
      {
        "text": "Azure VPN Gateway",
        "rationale": "Azure VPN Gateway sends encrypted traffic between an Azure virtual network and an on-premises location over the public internet.",
        "isCorrect": true
      },
      {
        "text": "Azure Container Instances",
        "rationale": "Azure Container Instances allows you to run Docker containers on-demand in a managed, serverless Azure environment.",
        "isCorrect": false
      },
      {
        "text": "Azure ExpressRoute Global Reach",
        "rationale": "Azure ExpressRoute Global Reach allows you to link ExpressRoute circuits together to make a private network between your on-premises networks.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 8,
    "category": "Azure Architecture and Services",
    "question": "Which of the following provides a dedicated, private connection to Azure that does not go over the public internet?",
    "options": [
      {
        "text": "Azure ExpressRoute",
        "rationale": "Azure ExpressRoute provides a dedicated, private connection to Azure that does not go over the public internet.",
        "isCorrect": true
      },
      {
        "text": "Azure SQL Database",
        "rationale": "Azure SQL Database is a fully managed relational database with auto-scale, integral intelligence, and robust security.",
        "isCorrect": false
      },
      {
        "text": "Azure Kubernetes Service (AKS)",
        "rationale": "Azure Kubernetes Service (AKS) is a managed container orchestration service based on Kubernetes.",
        "isCorrect": false
      },
      {
        "text": "Azure Application Gateway",
        "rationale": "Azure Application Gateway is a web traffic load balancer that enables you to manage traffic to your web applications.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 9,
    "category": "Azure Architecture and Services",
    "question": "Which of the following is optimized for storing massive amounts of unstructured data, such as text or binary data?",
    "options": [
      {
        "text": "Azure Virtual Network (VNet)",
        "rationale": "Azure Virtual Network (VNet) enables Azure resources to securely communicate with each other, the internet, and on-premises networks.",
        "isCorrect": false
      },
      {
        "text": "Azure Role-Based Access Control (RBAC)",
        "rationale": "Azure Role-Based Access Control (RBAC) helps you manage who has access to Azure resources, what they can do with those resources, and what areas they have access to.",
        "isCorrect": false
      },
      {
        "text": "Azure Blob Storage",
        "rationale": "Azure Blob Storage is optimized for storing massive amounts of unstructured data, such as text or binary data.",
        "isCorrect": true
      },
      {
        "text": "Software as a Service (SaaS)",
        "rationale": "Software as a Service (SaaS) is a cloud computing category that delivers software applications over the internet, on demand and typically on a subscription basis.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 10,
    "category": "Azure Architecture and Services",
    "question": "Which of the following offers fully managed file shares in the cloud that are accessible via the industry standard SMB protocol?",
    "options": [
      {
        "text": "Azure Role-Based Access Control (RBAC)",
        "rationale": "Azure Role-Based Access Control (RBAC) helps you manage who has access to Azure resources, what they can do with those resources, and what areas they have access to.",
        "isCorrect": false
      },
      {
        "text": "Azure Databricks",
        "rationale": "Azure Databricks is a data analytics platform optimized for the Microsoft Azure cloud services platform.",
        "isCorrect": false
      },
      {
        "text": "Azure Files",
        "rationale": "Azure Files offers fully managed file shares in the cloud that are accessible via the industry standard SMB protocol.",
        "isCorrect": true
      },
      {
        "text": "Azure Cosmos DB",
        "rationale": "Azure Cosmos DB is a globally distributed, multi-model database service for any scale.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 11,
    "category": "Azure Architecture and Services",
    "question": "Which of the following provides a service for storing large numbers of messages that can be accessed from anywhere?",
    "options": [
      {
        "text": "Azure Queue Storage",
        "rationale": "Azure Queue Storage provides a service for storing large numbers of messages that can be accessed from anywhere.",
        "isCorrect": true
      },
      {
        "text": "Subscriptions",
        "rationale": "Subscriptions provide a logical boundary for scale and billing.",
        "isCorrect": false
      },
      {
        "text": "Azure Advisor",
        "rationale": "Azure Advisor analyzes your resource configuration and usage telemetry and then recommends solutions that can help you improve the cost effectiveness, performance, Reliability, and security of your Azure resources.",
        "isCorrect": false
      },
      {
        "text": "Total Cost of Ownership (TCO) Calculator",
        "rationale": "Total Cost of Ownership (TCO) Calculator helps you estimate the cost savings you can realize by migrating your workloads to Azure.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 12,
    "category": "Azure Architecture and Services",
    "question": "Which of the following is a globally distributed, multi-model database service for any scale?",
    "options": [
      {
        "text": "Azure ExpressRoute",
        "rationale": "Azure ExpressRoute provides a dedicated, private connection to Azure that does not go over the public internet.",
        "isCorrect": false
      },
      {
        "text": "Software as a Service (SaaS)",
        "rationale": "Software as a Service (SaaS) is a cloud computing category that delivers software applications over the internet, on demand and typically on a subscription basis.",
        "isCorrect": false
      },
      {
        "text": "Azure Advisor",
        "rationale": "Azure Advisor analyzes your resource configuration and usage telemetry and then recommends solutions that can help you improve the cost effectiveness, performance, Reliability, and security of your Azure resources.",
        "isCorrect": false
      },
      {
        "text": "Azure Cosmos DB",
        "rationale": "Azure Cosmos DB is a globally distributed, multi-model database service for any scale.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 13,
    "category": "Azure Architecture and Services",
    "question": "Which of the following is a fully managed relational database with auto-scale, integral intelligence, and robust security?",
    "options": [
      {
        "text": "Azure SQL Database",
        "rationale": "Azure SQL Database is a fully managed relational database with auto-scale, integral intelligence, and robust security.",
        "isCorrect": true
      },
      {
        "text": "Azure Front Door",
        "rationale": "Azure Front Door is a global, scalable entry-point that uses the Microsoft global edge network to create fast, secure, and widely scalable web applications.",
        "isCorrect": false
      },
      {
        "text": "Agility",
        "rationale": "Agility is the ability to rapidly develop, test, and launch software applications that drive business growth.",
        "isCorrect": false
      },
      {
        "text": "Azure Blueprints",
        "rationale": "Azure Blueprints enables cloud architects to define a repeatable set of Azure resources that implements and adheres to an organization's standards, patterns, and requirements.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 14,
    "category": "Azure Architecture and Services",
    "question": "Which of the following provides a fully managed relational database service based on the open-source MySQL Server engine?",
    "options": [
      {
        "text": "Subscriptions",
        "rationale": "Subscriptions provide a logical boundary for scale and billing.",
        "isCorrect": false
      },
      {
        "text": "Azure Database for MySQL",
        "rationale": "Azure Database for MySQL provides a fully managed relational database service based on the open-source MySQL Server engine.",
        "isCorrect": true
      },
      {
        "text": "Azure Key Vault",
        "rationale": "Azure Key Vault is a cloud service for securely storing and accessing secrets, keys, and certificates.",
        "isCorrect": false
      },
      {
        "text": "Azure Cosmos DB",
        "rationale": "Azure Cosmos DB is a globally distributed, multi-model database service for any scale.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 15,
    "category": "Azure Architecture and Services",
    "question": "Which of the following is an online store that offers applications and services either built on or designed to integrate with Azure?",
    "options": [
      {
        "text": "Agility",
        "rationale": "Agility is the ability to rapidly develop, test, and launch software applications that drive business growth.",
        "isCorrect": false
      },
      {
        "text": "Azure Marketplace",
        "rationale": "Azure Marketplace is an online store that offers applications and services either built on or designed to integrate with Azure.",
        "isCorrect": true
      },
      {
        "text": "Azure Sphere",
        "rationale": "Azure Sphere is a secured, high-level application platform with built-in communication and security features for internet-connected devices.",
        "isCorrect": false
      },
      {
        "text": "Azure Monitor",
        "rationale": "Azure Monitor delivers a comprehensive solution for collecting, analyzing, and acting on telemetry from your cloud and on-premises environments.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 16,
    "category": "Azure Architecture and Services",
    "question": "Which of the following provides a management layer that enables you to create, update, and delete resources in your Azure account?",
    "options": [
      {
        "text": "Scalability",
        "rationale": "Scalability is the ability of a system to handle a growing amount of work by adding resources to the system.",
        "isCorrect": false
      },
      {
        "text": "Azure Virtual WAN",
        "rationale": "Azure Virtual WAN is a networking service that brings many networking, security, and routing functionalities together to provide a single operational interface.",
        "isCorrect": false
      },
      {
        "text": "Azure Event Grid",
        "rationale": "Azure Event Grid is a fully managed, intelligent event routing service that allows for uniform event consumption using a publish-subscribe model.",
        "isCorrect": false
      },
      {
        "text": "Azure Resource Manager (ARM)",
        "rationale": "Azure Resource Manager (ARM) provides a management layer that enables you to create, update, and delete resources in your Azure account.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 17,
    "category": "Azure Management and Governance",
    "question": "Which of the following helps to enforce organizational standards and to assess compliance at-scale?",
    "options": [
      {
        "text": "Azure Logic Apps",
        "rationale": "Azure Logic Apps is a cloud service that helps you schedule, automate, and orchestrate tasks, business processes, and workflows.",
        "isCorrect": false
      },
      {
        "text": "Azure Files",
        "rationale": "Azure Files offers fully managed file shares in the cloud that are accessible via the industry standard SMB protocol.",
        "isCorrect": false
      },
      {
        "text": "Azure DevTest Labs",
        "rationale": "Azure DevTest Labs enables developers on teams to efficiently self-manage virtual machines (VMs) and PaaS resources without waiting for approvals.",
        "isCorrect": false
      },
      {
        "text": "Azure Policy",
        "rationale": "Azure Policy helps to enforce organizational standards and to assess compliance at-scale.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 18,
    "category": "Azure Management and Governance",
    "question": "Which of the following helps you manage who has access to Azure resources, what they can do with those resources, and what areas they have access to?",
    "options": [
      {
        "text": "Availability Zones",
        "rationale": "Availability Zones are physically separate datacenters within an Azure region.",
        "isCorrect": false
      },
      {
        "text": "Azure Role-Based Access Control (RBAC)",
        "rationale": "Azure Role-Based Access Control (RBAC) helps you manage who has access to Azure resources, what they can do with those resources, and what areas they have access to.",
        "isCorrect": true
      },
      {
        "text": "Azure Blueprints",
        "rationale": "Azure Blueprints enables cloud architects to define a repeatable set of Azure resources that implements and adheres to an organization's standards, patterns, and requirements.",
        "isCorrect": false
      },
      {
        "text": "Azure Virtual Machines",
        "rationale": "Azure Virtual Machines provides infrastructure as a service (IaaS) compute capabilities.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 19,
    "category": "Azure Management and Governance",
    "question": "Which of the following enables cloud architects to define a repeatable set of Azure resources that implements and adheres to an organization's standards, patterns, and requirements?",
    "options": [
      {
        "text": "Software as a Service (SaaS)",
        "rationale": "Software as a Service (SaaS) is a cloud computing category that delivers software applications over the internet, on demand and typically on a subscription basis.",
        "isCorrect": false
      },
      {
        "text": "Public Cloud",
        "rationale": "Public Cloud is a cloud deployment model where computing services are offered by third-party providers over the public internet.",
        "isCorrect": false
      },
      {
        "text": "Hybrid Cloud",
        "rationale": "Hybrid Cloud is a cloud deployment model that combines public and private clouds, bound together by technology that allows data and applications to be shared between them.",
        "isCorrect": false
      },
      {
        "text": "Azure Blueprints",
        "rationale": "Azure Blueprints enables cloud architects to define a repeatable set of Azure resources that implements and adheres to an organization's standards, patterns, and requirements.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 20,
    "category": "Azure Management and Governance",
    "question": "Which of the following delivers a comprehensive solution for collecting, analyzing, and acting on telemetry from your cloud and on-premises environments?",
    "options": [
      {
        "text": "Azure Blueprints",
        "rationale": "Azure Blueprints enables cloud architects to define a repeatable set of Azure resources that implements and adheres to an organization's standards, patterns, and requirements.",
        "isCorrect": false
      },
      {
        "text": "Azure Monitor",
        "rationale": "Azure Monitor delivers a comprehensive solution for collecting, analyzing, and acting on telemetry from your cloud and on-premises environments.",
        "isCorrect": true
      },
      {
        "text": "Azure Queue Storage",
        "rationale": "Azure Queue Storage provides a service for storing large numbers of messages that can be accessed from anywhere.",
        "isCorrect": false
      },
      {
        "text": "Region Pairs",
        "rationale": "Region Pairs are two regions within the same geography that are paired together for disaster recovery purposes.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 21,
    "category": "Azure Management and Governance",
    "question": "Which of the following provides personalized guidance and support when issues with Azure services affect you?",
    "options": [
      {
        "text": "Azure Service Health",
        "rationale": "Azure Service Health provides personalized guidance and support when issues with Azure services affect you.",
        "isCorrect": true
      },
      {
        "text": "Azure Queue Storage",
        "rationale": "Azure Queue Storage provides a service for storing large numbers of messages that can be accessed from anywhere.",
        "isCorrect": false
      },
      {
        "text": "Capital Expenditure (CapEx)",
        "rationale": "Capital Expenditure (CapEx) is the up-front spending of money on physical infrastructure.",
        "isCorrect": false
      },
      {
        "text": "Availability Zones",
        "rationale": "Availability Zones are physically separate datacenters within an Azure region.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 22,
    "category": "Azure Management and Governance",
    "question": "Which of the following analyzes your resource configuration and usage telemetry and then recommends solutions that can help you improve the cost effectiveness, performance, Reliability, and security of your Azure resources?",
    "options": [
      {
        "text": "Azure Container Instances",
        "rationale": "Azure Container Instances allows you to run Docker containers on-demand in a managed, serverless Azure environment.",
        "isCorrect": false
      },
      {
        "text": "Azure Advisor",
        "rationale": "Azure Advisor analyzes your resource configuration and usage telemetry and then recommends solutions that can help you improve the cost effectiveness, performance, Reliability, and security of your Azure resources.",
        "isCorrect": true
      },
      {
        "text": "Infrastructure as a Service (IaaS)",
        "rationale": "Infrastructure as a Service (IaaS) is a cloud computing category that provides virtualized computing resources over the internet.",
        "isCorrect": false
      },
      {
        "text": "Azure Marketplace",
        "rationale": "Azure Marketplace is an online store that offers applications and services either built on or designed to integrate with Azure.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 23,
    "category": "Azure Management and Governance",
    "question": "Which of the following helps you monitor, allocate, and optimize cloud costs?",
    "options": [
      {
        "text": "Azure DDoS Protection",
        "rationale": "Azure DDoS Protection provides enhanced DDoS mitigation features to defend against DDoS attacks.",
        "isCorrect": false
      },
      {
        "text": "Azure Cost Management",
        "rationale": "Azure Cost Management helps you monitor, allocate, and optimize cloud costs.",
        "isCorrect": true
      },
      {
        "text": "Azure Bot Service",
        "rationale": "Azure Bot Service provides an integrated environment that is purpose-built for bot development.",
        "isCorrect": false
      },
      {
        "text": "Region Pairs",
        "rationale": "Region Pairs are two regions within the same geography that are paired together for disaster recovery purposes.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 24,
    "category": "Azure Management and Governance",
    "question": "Which of the following helps you estimate the cost of Azure products?",
    "options": [
      {
        "text": "Azure Cognitive Services",
        "rationale": "Azure Cognitive Services are cloud-based services with REST APIs and client library SDKs available to help you build cognitive intelligence into your applications.",
        "isCorrect": false
      },
      {
        "text": "Azure ExpressRoute Global Reach",
        "rationale": "Azure ExpressRoute Global Reach allows you to link ExpressRoute circuits together to make a private network between your on-premises networks.",
        "isCorrect": false
      },
      {
        "text": "Azure Regions",
        "rationale": "Azure Regions are geographical areas on the planet containing at least one, but potentially multiple datacenters that are nearby and networked together with a low-latency network.",
        "isCorrect": false
      },
      {
        "text": "Pricing Calculator",
        "rationale": "Pricing Calculator helps you estimate the cost of Azure products.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 25,
    "category": "Azure Management and Governance",
    "question": "Which of the following helps you estimate the cost savings you can realize by migrating your workloads to Azure?",
    "options": [
      {
        "text": "Total Cost of Ownership (TCO) Calculator",
        "rationale": "Total Cost of Ownership (TCO) Calculator helps you estimate the cost savings you can realize by migrating your workloads to Azure.",
        "isCorrect": true
      },
      {
        "text": "Consumption-based model",
        "rationale": "Consumption-based model is a pricing model where you pay only for the resources that you use.",
        "isCorrect": false
      },
      {
        "text": "Azure Monitor",
        "rationale": "Azure Monitor delivers a comprehensive solution for collecting, analyzing, and acting on telemetry from your cloud and on-premises environments.",
        "isCorrect": false
      },
      {
        "text": "Azure Blueprints",
        "rationale": "Azure Blueprints enables cloud architects to define a repeatable set of Azure resources that implements and adheres to an organization's standards, patterns, and requirements.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 26,
    "category": "Azure Management and Governance",
    "question": "Which of the following is Microsoft's cloud-based identity and access management service?",
    "options": [
      {
        "text": "Azure ExpressRoute",
        "rationale": "Azure ExpressRoute provides a dedicated, private connection to Azure that does not go over the public internet.",
        "isCorrect": false
      },
      {
        "text": "Azure Active Directory (Azure AD) / Microsoft Entra ID",
        "rationale": "Azure Active Directory (Azure AD) / Microsoft Entra ID is Microsoft's cloud-based identity and access management service.",
        "isCorrect": true
      },
      {
        "text": "Azure Marketplace",
        "rationale": "Azure Marketplace is an online store that offers applications and services either built on or designed to integrate with Azure.",
        "isCorrect": false
      },
      {
        "text": "Agility",
        "rationale": "Agility is the ability to rapidly develop, test, and launch software applications that drive business growth.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 27,
    "category": "Azure Management and Governance",
    "question": "Which of the following is a cloud service for securely storing and accessing secrets, keys, and certificates?",
    "options": [
      {
        "text": "Pricing Calculator",
        "rationale": "Pricing Calculator helps you estimate the cost of Azure products.",
        "isCorrect": false
      },
      {
        "text": "Azure Key Vault",
        "rationale": "Azure Key Vault is a cloud service for securely storing and accessing secrets, keys, and certificates.",
        "isCorrect": true
      },
      {
        "text": "Azure Advisor",
        "rationale": "Azure Advisor analyzes your resource configuration and usage telemetry and then recommends solutions that can help you improve the cost effectiveness, performance, Reliability, and security of your Azure resources.",
        "isCorrect": false
      },
      {
        "text": "Azure Marketplace",
        "rationale": "Azure Marketplace is an online store that offers applications and services either built on or designed to integrate with Azure.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 28,
    "category": "Azure Management and Governance",
    "question": "Which of the following is a unified infrastructure security management system that strengthens the security posture of your data centers?",
    "options": [
      {
        "text": "Azure Machine Learning",
        "rationale": "Azure Machine Learning is a cloud-based environment you can use to train, deploy, automate, manage, and track ML models.",
        "isCorrect": false
      },
      {
        "text": "Azure Monitor",
        "rationale": "Azure Monitor delivers a comprehensive solution for collecting, analyzing, and acting on telemetry from your cloud and on-premises environments.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Defender for Cloud",
        "rationale": "Microsoft Defender for Cloud is a unified infrastructure security management system that strengthens the security posture of your data centers.",
        "isCorrect": true
      },
      {
        "text": "Azure VPN Gateway",
        "rationale": "Azure VPN Gateway sends encrypted traffic between an Azure virtual network and an on-premises location over the public internet.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 29,
    "category": "Azure Management and Governance",
    "question": "Which of the following is a managed, cloud-based network security service that protects your Azure Virtual Network resources?",
    "options": [
      {
        "text": "Azure ExpressRoute",
        "rationale": "Azure ExpressRoute provides a dedicated, private connection to Azure that does not go over the public internet.",
        "isCorrect": false
      },
      {
        "text": "Azure Firewall",
        "rationale": "Azure Firewall is a managed, cloud-based network security service that protects your Azure Virtual Network resources.",
        "isCorrect": true
      },
      {
        "text": "Infrastructure as a Service (IaaS)",
        "rationale": "Infrastructure as a Service (IaaS) is a cloud computing category that provides virtualized computing resources over the internet.",
        "isCorrect": false
      },
      {
        "text": "Private Cloud",
        "rationale": "Private Cloud is a cloud deployment model where computing services are offered either over the internet or a private internal network and only to select users instead of the general public.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 30,
    "category": "Azure Management and Governance",
    "question": "Which of the following provides enhanced DDoS mitigation features to defend against DDoS attacks?",
    "options": [
      {
        "text": "Azure DDoS Protection",
        "rationale": "Azure DDoS Protection provides enhanced DDoS mitigation features to defend against DDoS attacks.",
        "isCorrect": true
      },
      {
        "text": "Azure ExpressRoute",
        "rationale": "Azure ExpressRoute provides a dedicated, private connection to Azure that does not go over the public internet.",
        "isCorrect": false
      },
      {
        "text": "Azure Machine Learning",
        "rationale": "Azure Machine Learning is a cloud-based environment you can use to train, deploy, automate, manage, and track ML models.",
        "isCorrect": false
      },
      {
        "text": "Azure SQL Database",
        "rationale": "Azure SQL Database is a fully managed relational database with auto-scale, integral intelligence, and robust security.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 31,
    "category": "Cloud Concepts",
    "question": "Which of the following is a cloud computing category that provides virtualized computing resources over the internet?",
    "options": [
      {
        "text": "Azure Logic Apps",
        "rationale": "Azure Logic Apps is a cloud service that helps you schedule, automate, and orchestrate tasks, business processes, and workflows.",
        "isCorrect": false
      },
      {
        "text": "Azure Policy",
        "rationale": "Azure Policy helps to enforce organizational standards and to assess compliance at-scale.",
        "isCorrect": false
      },
      {
        "text": "Infrastructure as a Service (IaaS)",
        "rationale": "Infrastructure as a Service (IaaS) is a cloud computing category that provides virtualized computing resources over the internet.",
        "isCorrect": true
      },
      {
        "text": "High Availability",
        "rationale": "High Availability is the ability of a system to remain operational and accessible for a long period of time.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 32,
    "category": "Cloud Concepts",
    "question": "Which of the following is a cloud computing category that provides a platform allowing customers to develop, run, and manage applications without the complexity of building and maintaining the infrastructure?",
    "options": [
      {
        "text": "Availability Zones",
        "rationale": "Availability Zones are physically separate datacenters within an Azure region.",
        "isCorrect": false
      },
      {
        "text": "Platform as a Service (PaaS)",
        "rationale": "Platform as a Service (PaaS) is a cloud computing category that provides a platform allowing customers to develop, run, and manage applications without the complexity of building and maintaining the infrastructure.",
        "isCorrect": true
      },
      {
        "text": "Private Cloud",
        "rationale": "Private Cloud is a cloud deployment model where computing services are offered either over the internet or a private internal network and only to select users instead of the general public.",
        "isCorrect": false
      },
      {
        "text": "Azure Virtual Network (VNet)",
        "rationale": "Azure Virtual Network (VNet) enables Azure resources to securely communicate with each other, the internet, and on-premises networks.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 33,
    "category": "Cloud Concepts",
    "question": "Which of the following is a cloud computing category that delivers software applications over the internet, on demand and typically on a subscription basis?",
    "options": [
      {
        "text": "Azure DDoS Protection",
        "rationale": "Azure DDoS Protection provides enhanced DDoS mitigation features to defend against DDoS attacks.",
        "isCorrect": false
      },
      {
        "text": "Azure DevTest Labs",
        "rationale": "Azure DevTest Labs enables developers on teams to efficiently self-manage virtual machines (VMs) and PaaS resources without waiting for approvals.",
        "isCorrect": false
      },
      {
        "text": "Private Cloud",
        "rationale": "Private Cloud is a cloud deployment model where computing services are offered either over the internet or a private internal network and only to select users instead of the general public.",
        "isCorrect": false
      },
      {
        "text": "Software as a Service (SaaS)",
        "rationale": "Software as a Service (SaaS) is a cloud computing category that delivers software applications over the internet, on demand and typically on a subscription basis.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 34,
    "category": "Cloud Concepts",
    "question": "Which of the following is a cloud deployment model where computing services are offered by third-party providers over the public internet?",
    "options": [
      {
        "text": "Azure Key Vault",
        "rationale": "Azure Key Vault is a cloud service for securely storing and accessing secrets, keys, and certificates.",
        "isCorrect": false
      },
      {
        "text": "Azure SQL Database",
        "rationale": "Azure SQL Database is a fully managed relational database with auto-scale, integral intelligence, and robust security.",
        "isCorrect": false
      },
      {
        "text": "Public Cloud",
        "rationale": "Public Cloud is a cloud deployment model where computing services are offered by third-party providers over the public internet.",
        "isCorrect": true
      },
      {
        "text": "GitHub Actions",
        "rationale": "GitHub Actions makes it easy to automate all your software workflows, now with world-class CI/CD.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 35,
    "category": "Cloud Concepts",
    "question": "Which of the following is a cloud deployment model where computing services are offered either over the internet or a private internal network and only to select users instead of the general public?",
    "options": [
      {
        "text": "Private Cloud",
        "rationale": "Private Cloud is a cloud deployment model where computing services are offered either over the internet or a private internal network and only to select users instead of the general public.",
        "isCorrect": true
      },
      {
        "text": "Azure Application Gateway",
        "rationale": "Azure Application Gateway is a web traffic load balancer that enables you to manage traffic to your web applications.",
        "isCorrect": false
      },
      {
        "text": "Azure App Service",
        "rationale": "Azure App Service is a fully managed platform for building, deploying, and scaling web apps.",
        "isCorrect": false
      },
      {
        "text": "Azure Virtual WAN",
        "rationale": "Azure Virtual WAN is a networking service that brings many networking, security, and routing functionalities together to provide a single operational interface.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 36,
    "category": "Cloud Concepts",
    "question": "Which of the following is a cloud deployment model that combines public and private clouds, bound together by technology that allows data and applications to be shared between them?",
    "options": [
      {
        "text": "GitHub Actions",
        "rationale": "GitHub Actions makes it easy to automate all your software workflows, now with world-class CI/CD.",
        "isCorrect": false
      },
      {
        "text": "Azure SQL Database",
        "rationale": "Azure SQL Database is a fully managed relational database with auto-scale, integral intelligence, and robust security.",
        "isCorrect": false
      },
      {
        "text": "Azure Content Delivery Network (CDN)",
        "rationale": "Azure Content Delivery Network (CDN) is a distributed network of servers that can efficiently deliver web content to users.",
        "isCorrect": false
      },
      {
        "text": "Hybrid Cloud",
        "rationale": "Hybrid Cloud is a cloud deployment model that combines public and private clouds, bound together by technology that allows data and applications to be shared between them.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 37,
    "category": "Cloud Concepts",
    "question": "Which of the following is the ability of a system to remain operational and accessible for a long period of time?",
    "options": [
      {
        "text": "High Availability",
        "rationale": "High Availability is the ability of a system to remain operational and accessible for a long period of time.",
        "isCorrect": true
      },
      {
        "text": "Azure SQL Database",
        "rationale": "Azure SQL Database is a fully managed relational database with auto-scale, integral intelligence, and robust security.",
        "isCorrect": false
      },
      {
        "text": "Fault Tolerance",
        "rationale": "Fault Tolerance is the ability of a system to continue operating properly in the event of the failure of some of its components.",
        "isCorrect": false
      },
      {
        "text": "Elasticity",
        "rationale": "Elasticity is the ability of a system to automatically scale resources up or down based on demand.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 38,
    "category": "Cloud Concepts",
    "question": "Which of the following is the ability of a system to handle a growing amount of work by adding resources to the system?",
    "options": [
      {
        "text": "Microsoft Defender for Cloud",
        "rationale": "Microsoft Defender for Cloud is a unified infrastructure security management system that strengthens the security posture of your data centers.",
        "isCorrect": false
      },
      {
        "text": "Scalability",
        "rationale": "Scalability is the ability of a system to handle a growing amount of work by adding resources to the system.",
        "isCorrect": true
      },
      {
        "text": "Azure Advisor",
        "rationale": "Azure Advisor analyzes your resource configuration and usage telemetry and then recommends solutions that can help you improve the cost effectiveness, performance, Reliability, and security of your Azure resources.",
        "isCorrect": false
      },
      {
        "text": "Azure DevTest Labs",
        "rationale": "Azure DevTest Labs enables developers on teams to efficiently self-manage virtual machines (VMs) and PaaS resources without waiting for approvals.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 39,
    "category": "Cloud Concepts",
    "question": "Which of the following is the ability of a system to automatically scale resources up or down based on demand?",
    "options": [
      {
        "text": "Azure App Service",
        "rationale": "Azure App Service is a fully managed platform for building, deploying, and scaling web apps.",
        "isCorrect": false
      },
      {
        "text": "Elasticity",
        "rationale": "Elasticity is the ability of a system to automatically scale resources up or down based on demand.",
        "isCorrect": true
      },
      {
        "text": "Azure Monitor",
        "rationale": "Azure Monitor delivers a comprehensive solution for collecting, analyzing, and acting on telemetry from your cloud and on-premises environments.",
        "isCorrect": false
      },
      {
        "text": "Azure Virtual WAN",
        "rationale": "Azure Virtual WAN is a networking service that brings many networking, security, and routing functionalities together to provide a single operational interface.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 40,
    "category": "Cloud Concepts",
    "question": "Which of the following is the ability to rapidly develop, test, and launch software applications that drive business growth?",
    "options": [
      {
        "text": "Azure SQL Database",
        "rationale": "Azure SQL Database is a fully managed relational database with auto-scale, integral intelligence, and robust security.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Defender for Cloud",
        "rationale": "Microsoft Defender for Cloud is a unified infrastructure security management system that strengthens the security posture of your data centers.",
        "isCorrect": false
      },
      {
        "text": "Azure Firewall",
        "rationale": "Azure Firewall is a managed, cloud-based network security service that protects your Azure Virtual Network resources.",
        "isCorrect": false
      },
      {
        "text": "Agility",
        "rationale": "Agility is the ability to rapidly develop, test, and launch software applications that drive business growth.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 41,
    "category": "Cloud Concepts",
    "question": "Which of the following is the ability of a system to continue operating properly in the event of the failure of some of its components?",
    "options": [
      {
        "text": "Fault Tolerance",
        "rationale": "Fault Tolerance is the ability of a system to continue operating properly in the event of the failure of some of its components.",
        "isCorrect": true
      },
      {
        "text": "Azure Logic Apps",
        "rationale": "Azure Logic Apps is a cloud service that helps you schedule, automate, and orchestrate tasks, business processes, and workflows.",
        "isCorrect": false
      },
      {
        "text": "Azure Service Health",
        "rationale": "Azure Service Health provides personalized guidance and support when issues with Azure services affect you.",
        "isCorrect": false
      },
      {
        "text": "Azure Virtual Network (VNet)",
        "rationale": "Azure Virtual Network (VNet) enables Azure resources to securely communicate with each other, the internet, and on-premises networks.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 42,
    "category": "Cloud Concepts",
    "question": "Which of the following is the ability to recover from an event which has negatively affected a business operation?",
    "options": [
      {
        "text": "Azure Machine Learning",
        "rationale": "Azure Machine Learning is a cloud-based environment you can use to train, deploy, automate, manage, and track ML models.",
        "isCorrect": false
      },
      {
        "text": "Software as a Service (SaaS)",
        "rationale": "Software as a Service (SaaS) is a cloud computing category that delivers software applications over the internet, on demand and typically on a subscription basis.",
        "isCorrect": false
      },
      {
        "text": "Azure Arc",
        "rationale": "Azure Arc simplifies governance and management by delivering a consistent multi-cloud and on-premises management platform.",
        "isCorrect": false
      },
      {
        "text": "Disaster Recovery",
        "rationale": "Disaster Recovery is the ability to recover from an event which has negatively affected a business operation.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 43,
    "category": "Cloud Concepts",
    "question": "Which of the following is the up-front spending of money on physical infrastructure?",
    "options": [
      {
        "text": "Azure Blob Storage",
        "rationale": "Azure Blob Storage is optimized for storing massive amounts of unstructured data, such as text or binary data.",
        "isCorrect": false
      },
      {
        "text": "Region Pairs",
        "rationale": "Region Pairs are two regions within the same geography that are paired together for disaster recovery purposes.",
        "isCorrect": false
      },
      {
        "text": "Capital Expenditure (CapEx)",
        "rationale": "Capital Expenditure (CapEx) is the up-front spending of money on physical infrastructure.",
        "isCorrect": true
      },
      {
        "text": "Azure ExpressRoute",
        "rationale": "Azure ExpressRoute provides a dedicated, private connection to Azure that does not go over the public internet.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 44,
    "category": "Cloud Concepts",
    "question": "Which of the following is spending money on services or products now and being billed for them now?",
    "options": [
      {
        "text": "Azure Virtual WAN",
        "rationale": "Azure Virtual WAN is a networking service that brings many networking, security, and routing functionalities together to provide a single operational interface.",
        "isCorrect": false
      },
      {
        "text": "Operational Expenditure (OpEx)",
        "rationale": "Operational Expenditure (OpEx) is spending money on services or products now and being billed for them now.",
        "isCorrect": true
      },
      {
        "text": "Azure Synapse Analytics",
        "rationale": "Azure Synapse Analytics is an enterprise analytics service that accelerates time to insight across data warehouses and big data systems.",
        "isCorrect": false
      },
      {
        "text": "Azure Machine Learning",
        "rationale": "Azure Machine Learning is a cloud-based environment you can use to train, deploy, automate, manage, and track ML models.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 45,
    "category": "Cloud Concepts",
    "question": "Which of the following is a pricing model where you pay only for the resources that you use?",
    "options": [
      {
        "text": "Consumption-based model",
        "rationale": "Consumption-based model is a pricing model where you pay only for the resources that you use.",
        "isCorrect": true
      },
      {
        "text": "Azure Regions",
        "rationale": "Azure Regions are geographical areas on the planet containing at least one, but potentially multiple datacenters that are nearby and networked together with a low-latency network.",
        "isCorrect": false
      },
      {
        "text": "Fault Tolerance",
        "rationale": "Fault Tolerance is the ability of a system to continue operating properly in the event of the failure of some of its components.",
        "isCorrect": false
      },
      {
        "text": "GitHub Actions",
        "rationale": "GitHub Actions makes it easy to automate all your software workflows, now with world-class CI/CD.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 46,
    "category": "Azure Architecture and Services",
    "question": "Which of the following are geographical areas on the planet containing at least one, but potentially multiple datacenters that are nearby and networked together with a low-latency network?",
    "options": [
      {
        "text": "Azure Regions",
        "rationale": "Azure Regions are geographical areas on the planet containing at least one, but potentially multiple datacenters that are nearby and networked together with a low-latency network.",
        "isCorrect": true
      },
      {
        "text": "Azure Cost Management",
        "rationale": "Azure Cost Management helps you monitor, allocate, and optimize cloud costs.",
        "isCorrect": false
      },
      {
        "text": "Region Pairs",
        "rationale": "Region Pairs are two regions within the same geography that are paired together for disaster recovery purposes.",
        "isCorrect": false
      },
      {
        "text": "Azure Kubernetes Service (AKS)",
        "rationale": "Azure Kubernetes Service (AKS) is a managed container orchestration service based on Kubernetes.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 47,
    "category": "Azure Architecture and Services",
    "question": "Which of the following are physically separate datacenters within an Azure region?",
    "options": [
      {
        "text": "Subscriptions",
        "rationale": "Subscriptions provide a logical boundary for scale and billing.",
        "isCorrect": false
      },
      {
        "text": "Azure VPN Gateway",
        "rationale": "Azure VPN Gateway sends encrypted traffic between an Azure virtual network and an on-premises location over the public internet.",
        "isCorrect": false
      },
      {
        "text": "Availability Zones",
        "rationale": "Availability Zones are physically separate datacenters within an Azure region.",
        "isCorrect": true
      },
      {
        "text": "Azure Sphere",
        "rationale": "Azure Sphere is a secured, high-level application platform with built-in communication and security features for internet-connected devices.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 48,
    "category": "Azure Architecture and Services",
    "question": "Which of the following are two regions within the same geography that are paired together for disaster recovery purposes?",
    "options": [
      {
        "text": "Azure SQL Database",
        "rationale": "Azure SQL Database is a fully managed relational database with auto-scale, integral intelligence, and robust security.",
        "isCorrect": false
      },
      {
        "text": "Azure Blueprints",
        "rationale": "Azure Blueprints enables cloud architects to define a repeatable set of Azure resources that implements and adheres to an organization's standards, patterns, and requirements.",
        "isCorrect": false
      },
      {
        "text": "Azure Kubernetes Service (AKS)",
        "rationale": "Azure Kubernetes Service (AKS) is a managed container orchestration service based on Kubernetes.",
        "isCorrect": false
      },
      {
        "text": "Region Pairs",
        "rationale": "Region Pairs are two regions within the same geography that are paired together for disaster recovery purposes.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 49,
    "category": "Azure Architecture and Services",
    "question": "Which of the following provide a level of scope above subscriptions to manage access, policies, and compliance?",
    "options": [
      {
        "text": "Azure IoT Central",
        "rationale": "Azure IoT Central is an IoT application platform that reduces the burden and cost of developing, managing, and maintaining enterprise-grade IoT solutions.",
        "isCorrect": false
      },
      {
        "text": "Azure Container Instances",
        "rationale": "Azure Container Instances allows you to run Docker containers on-demand in a managed, serverless Azure environment.",
        "isCorrect": false
      },
      {
        "text": "Management Groups",
        "rationale": "Management Groups provide a level of scope above subscriptions to manage access, policies, and compliance.",
        "isCorrect": true
      },
      {
        "text": "Resource Groups",
        "rationale": "Resource Groups are logical containers into which Azure resources are deployed and managed.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 50,
    "category": "Azure Architecture and Services",
    "question": "Which of the following provide a logical boundary for scale and billing?",
    "options": [
      {
        "text": "Azure Advisor",
        "rationale": "Azure Advisor analyzes your resource configuration and usage telemetry and then recommends solutions that can help you improve the cost effectiveness, performance, Reliability, and security of your Azure resources.",
        "isCorrect": false
      },
      {
        "text": "Azure Cognitive Services",
        "rationale": "Azure Cognitive Services are cloud-based services with REST APIs and client library SDKs available to help you build cognitive intelligence into your applications.",
        "isCorrect": false
      },
      {
        "text": "Azure Application Gateway",
        "rationale": "Azure Application Gateway is a web traffic load balancer that enables you to manage traffic to your web applications.",
        "isCorrect": false
      },
      {
        "text": "Subscriptions",
        "rationale": "Subscriptions provide a logical boundary for scale and billing.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 51,
    "category": "Azure Architecture and Services",
    "question": "Which of the following are logical containers into which Azure resources are deployed and managed?",
    "options": [
      {
        "text": "Azure Virtual Network (VNet)",
        "rationale": "Azure Virtual Network (VNet) enables Azure resources to securely communicate with each other, the internet, and on-premises networks.",
        "isCorrect": false
      },
      {
        "text": "Resource Groups",
        "rationale": "Resource Groups are logical containers into which Azure resources are deployed and managed.",
        "isCorrect": true
      },
      {
        "text": "Azure Resource Manager (ARM)",
        "rationale": "Azure Resource Manager (ARM) provides a management layer that enables you to create, update, and delete resources in your Azure account.",
        "isCorrect": false
      },
      {
        "text": "Azure Bot Service",
        "rationale": "Azure Bot Service provides an integrated environment that is purpose-built for bot development.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 52,
    "category": "Azure Architecture and Services",
    "question": "Which of the following simplifies governance and management by delivering a consistent multi-cloud and on-premises management platform?",
    "options": [
      {
        "text": "Azure IoT Hub",
        "rationale": "Azure IoT Hub is a managed service hosted in the cloud that acts as a central message hub for bi-directional communication between your IoT application and the devices it manages.",
        "isCorrect": false
      },
      {
        "text": "Azure Arc",
        "rationale": "Azure Arc simplifies governance and management by delivering a consistent multi-cloud and on-premises management platform.",
        "isCorrect": true
      },
      {
        "text": "Azure Resource Manager (ARM)",
        "rationale": "Azure Resource Manager (ARM) provides a management layer that enables you to create, update, and delete resources in your Azure account.",
        "isCorrect": false
      },
      {
        "text": "Pricing Calculator",
        "rationale": "Pricing Calculator helps you estimate the cost of Azure products.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 53,
    "category": "Azure Architecture and Services",
    "question": "Which of the following is a cloud service that helps you schedule, automate, and orchestrate tasks, business processes, and workflows?",
    "options": [
      {
        "text": "Azure Logic Apps",
        "rationale": "Azure Logic Apps is a cloud service that helps you schedule, automate, and orchestrate tasks, business processes, and workflows.",
        "isCorrect": true
      },
      {
        "text": "Resource Groups",
        "rationale": "Resource Groups are logical containers into which Azure resources are deployed and managed.",
        "isCorrect": false
      },
      {
        "text": "Azure Bot Service",
        "rationale": "Azure Bot Service provides an integrated environment that is purpose-built for bot development.",
        "isCorrect": false
      },
      {
        "text": "Infrastructure as a Service (IaaS)",
        "rationale": "Infrastructure as a Service (IaaS) is a cloud computing category that provides virtualized computing resources over the internet.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 54,
    "category": "Azure Architecture and Services",
    "question": "Which of the following is a fully managed, intelligent event routing service that allows for uniform event consumption using a publish-subscribe model?",
    "options": [
      {
        "text": "Region Pairs",
        "rationale": "Region Pairs are two regions within the same geography that are paired together for disaster recovery purposes.",
        "isCorrect": false
      },
      {
        "text": "Azure Event Grid",
        "rationale": "Azure Event Grid is a fully managed, intelligent event routing service that allows for uniform event consumption using a publish-subscribe model.",
        "isCorrect": true
      },
      {
        "text": "Azure Application Gateway",
        "rationale": "Azure Application Gateway is a web traffic load balancer that enables you to manage traffic to your web applications.",
        "isCorrect": false
      },
      {
        "text": "Azure Policy",
        "rationale": "Azure Policy helps to enforce organizational standards and to assess compliance at-scale.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 55,
    "category": "Azure Architecture and Services",
    "question": "Which of the following provides developer services to support teams to plan work, collaborate on code development, and build and deploy applications?",
    "options": [
      {
        "text": "Azure Cosmos DB",
        "rationale": "Azure Cosmos DB is a globally distributed, multi-model database service for any scale.",
        "isCorrect": false
      },
      {
        "text": "Azure DevOps",
        "rationale": "Azure DevOps provides developer services to support teams to plan work, collaborate on code development, and build and deploy applications.",
        "isCorrect": true
      },
      {
        "text": "Region Pairs",
        "rationale": "Region Pairs are two regions within the same geography that are paired together for disaster recovery purposes.",
        "isCorrect": false
      },
      {
        "text": "Azure ExpressRoute",
        "rationale": "Azure ExpressRoute provides a dedicated, private connection to Azure that does not go over the public internet.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 56,
    "category": "Azure Architecture and Services",
    "question": "Which of the following makes it easy to automate all your software workflows, now with world-class CI/CD?",
    "options": [
      {
        "text": "Azure Container Instances",
        "rationale": "Azure Container Instances allows you to run Docker containers on-demand in a managed, serverless Azure environment.",
        "isCorrect": false
      },
      {
        "text": "Azure Logic Apps",
        "rationale": "Azure Logic Apps is a cloud service that helps you schedule, automate, and orchestrate tasks, business processes, and workflows.",
        "isCorrect": false
      },
      {
        "text": "GitHub Actions",
        "rationale": "GitHub Actions makes it easy to automate all your software workflows, now with world-class CI/CD.",
        "isCorrect": true
      },
      {
        "text": "Azure Virtual Machines",
        "rationale": "Azure Virtual Machines provides infrastructure as a service (IaaS) compute capabilities.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 57,
    "category": "Azure Architecture and Services",
    "question": "Which of the following enables developers on teams to efficiently self-manage virtual machines (VMs) and PaaS resources without waiting for approvals?",
    "options": [
      {
        "text": "Azure DevTest Labs",
        "rationale": "Azure DevTest Labs enables developers on teams to efficiently self-manage virtual machines (VMs) and PaaS resources without waiting for approvals.",
        "isCorrect": true
      },
      {
        "text": "Azure Container Instances",
        "rationale": "Azure Container Instances allows you to run Docker containers on-demand in a managed, serverless Azure environment.",
        "isCorrect": false
      },
      {
        "text": "Region Pairs",
        "rationale": "Region Pairs are two regions within the same geography that are paired together for disaster recovery purposes.",
        "isCorrect": false
      },
      {
        "text": "Total Cost of Ownership (TCO) Calculator",
        "rationale": "Total Cost of Ownership (TCO) Calculator helps you estimate the cost savings you can realize by migrating your workloads to Azure.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 58,
    "category": "Azure Architecture and Services",
    "question": "Which of the following is a managed service hosted in the cloud that acts as a central message hub for bi-directional communication between your IoT application and the devices it manages?",
    "options": [
      {
        "text": "Azure Virtual Machines",
        "rationale": "Azure Virtual Machines provides infrastructure as a service (IaaS) compute capabilities.",
        "isCorrect": false
      },
      {
        "text": "Azure IoT Hub",
        "rationale": "Azure IoT Hub is a managed service hosted in the cloud that acts as a central message hub for bi-directional communication between your IoT application and the devices it manages.",
        "isCorrect": true
      },
      {
        "text": "Azure Logic Apps",
        "rationale": "Azure Logic Apps is a cloud service that helps you schedule, automate, and orchestrate tasks, business processes, and workflows.",
        "isCorrect": false
      },
      {
        "text": "Microsoft Defender for Cloud",
        "rationale": "Microsoft Defender for Cloud is a unified infrastructure security management system that strengthens the security posture of your data centers.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 59,
    "category": "Azure Architecture and Services",
    "question": "Which of the following is an IoT application platform that reduces the burden and cost of developing, managing, and maintaining enterprise-grade IoT solutions?",
    "options": [
      {
        "text": "Azure IoT Central",
        "rationale": "Azure IoT Central is an IoT application platform that reduces the burden and cost of developing, managing, and maintaining enterprise-grade IoT solutions.",
        "isCorrect": true
      },
      {
        "text": "Azure Blob Storage",
        "rationale": "Azure Blob Storage is optimized for storing massive amounts of unstructured data, such as text or binary data.",
        "isCorrect": false
      },
      {
        "text": "Azure App Service",
        "rationale": "Azure App Service is a fully managed platform for building, deploying, and scaling web apps.",
        "isCorrect": false
      },
      {
        "text": "Azure Firewall",
        "rationale": "Azure Firewall is a managed, cloud-based network security service that protects your Azure Virtual Network resources.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 60,
    "category": "Azure Architecture and Services",
    "question": "Which of the following is a secured, high-level application platform with built-in communication and security features for internet-connected devices?",
    "options": [
      {
        "text": "Azure Content Delivery Network (CDN)",
        "rationale": "Azure Content Delivery Network (CDN) is a distributed network of servers that can efficiently deliver web content to users.",
        "isCorrect": false
      },
      {
        "text": "Azure Files",
        "rationale": "Azure Files offers fully managed file shares in the cloud that are accessible via the industry standard SMB protocol.",
        "isCorrect": false
      },
      {
        "text": "Azure Sphere",
        "rationale": "Azure Sphere is a secured, high-level application platform with built-in communication and security features for internet-connected devices.",
        "isCorrect": true
      },
      {
        "text": "High Availability",
        "rationale": "High Availability is the ability of a system to remain operational and accessible for a long period of time.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 61,
    "category": "Azure Architecture and Services",
    "question": "Which of the following is an enterprise analytics service that accelerates time to insight across data warehouses and big data systems?",
    "options": [
      {
        "text": "Management Groups",
        "rationale": "Management Groups provide a level of scope above subscriptions to manage access, policies, and compliance.",
        "isCorrect": false
      },
      {
        "text": "Capital Expenditure (CapEx)",
        "rationale": "Capital Expenditure (CapEx) is the up-front spending of money on physical infrastructure.",
        "isCorrect": false
      },
      {
        "text": "Azure Synapse Analytics",
        "rationale": "Azure Synapse Analytics is an enterprise analytics service that accelerates time to insight across data warehouses and big data systems.",
        "isCorrect": true
      },
      {
        "text": "Azure Cognitive Services",
        "rationale": "Azure Cognitive Services are cloud-based services with REST APIs and client library SDKs available to help you build cognitive intelligence into your applications.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 62,
    "category": "Azure Architecture and Services",
    "question": "Which of the following is a fully managed, full-spectrum, open-source analytics service in the cloud for enterprises?",
    "options": [
      {
        "text": "Region Pairs",
        "rationale": "Region Pairs are two regions within the same geography that are paired together for disaster recovery purposes.",
        "isCorrect": false
      },
      {
        "text": "Total Cost of Ownership (TCO) Calculator",
        "rationale": "Total Cost of Ownership (TCO) Calculator helps you estimate the cost savings you can realize by migrating your workloads to Azure.",
        "isCorrect": false
      },
      {
        "text": "GitHub Actions",
        "rationale": "GitHub Actions makes it easy to automate all your software workflows, now with world-class CI/CD.",
        "isCorrect": false
      },
      {
        "text": "Azure HDInsight",
        "rationale": "Azure HDInsight is a fully managed, full-spectrum, open-source analytics service in the cloud for enterprises.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 63,
    "category": "Azure Architecture and Services",
    "question": "Which of the following is a data analytics platform optimized for the Microsoft Azure cloud services platform?",
    "options": [
      {
        "text": "Azure Monitor",
        "rationale": "Azure Monitor delivers a comprehensive solution for collecting, analyzing, and acting on telemetry from your cloud and on-premises environments.",
        "isCorrect": false
      },
      {
        "text": "Azure Application Gateway",
        "rationale": "Azure Application Gateway is a web traffic load balancer that enables you to manage traffic to your web applications.",
        "isCorrect": false
      },
      {
        "text": "Azure Databricks",
        "rationale": "Azure Databricks is a data analytics platform optimized for the Microsoft Azure cloud services platform.",
        "isCorrect": true
      },
      {
        "text": "Azure Virtual Network (VNet)",
        "rationale": "Azure Virtual Network (VNet) enables Azure resources to securely communicate with each other, the internet, and on-premises networks.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 64,
    "category": "Azure Architecture and Services",
    "question": "Which of the following is a cloud-based environment you can use to train, deploy, automate, manage, and track ML models?",
    "options": [
      {
        "text": "Azure Regions",
        "rationale": "Azure Regions are geographical areas on the planet containing at least one, but potentially multiple datacenters that are nearby and networked together with a low-latency network.",
        "isCorrect": false
      },
      {
        "text": "Azure Virtual Machines",
        "rationale": "Azure Virtual Machines provides infrastructure as a service (IaaS) compute capabilities.",
        "isCorrect": false
      },
      {
        "text": "Azure Policy",
        "rationale": "Azure Policy helps to enforce organizational standards and to assess compliance at-scale.",
        "isCorrect": false
      },
      {
        "text": "Azure Machine Learning",
        "rationale": "Azure Machine Learning is a cloud-based environment you can use to train, deploy, automate, manage, and track ML models.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 65,
    "category": "Azure Architecture and Services",
    "question": "Which of the following are cloud-based services with REST APIs and client library SDKs available to help you build cognitive intelligence into your applications?",
    "options": [
      {
        "text": "Azure Event Grid",
        "rationale": "Azure Event Grid is a fully managed, intelligent event routing service that allows for uniform event consumption using a publish-subscribe model.",
        "isCorrect": false
      },
      {
        "text": "Azure Cognitive Services",
        "rationale": "Azure Cognitive Services are cloud-based services with REST APIs and client library SDKs available to help you build cognitive intelligence into your applications.",
        "isCorrect": true
      },
      {
        "text": "Operational Expenditure (OpEx)",
        "rationale": "Operational Expenditure (OpEx) is spending money on services or products now and being billed for them now.",
        "isCorrect": false
      },
      {
        "text": "Azure Firewall",
        "rationale": "Azure Firewall is a managed, cloud-based network security service that protects your Azure Virtual Network resources.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 66,
    "category": "Azure Architecture and Services",
    "question": "Which of the following provides an integrated environment that is purpose-built for bot development?",
    "options": [
      {
        "text": "Azure Functions",
        "rationale": "Azure Functions provides serverless compute allowing you to run event-triggered code without managing infrastructure.",
        "isCorrect": false
      },
      {
        "text": "Availability Zones",
        "rationale": "Availability Zones are physically separate datacenters within an Azure region.",
        "isCorrect": false
      },
      {
        "text": "Azure Bot Service",
        "rationale": "Azure Bot Service provides an integrated environment that is purpose-built for bot development.",
        "isCorrect": true
      },
      {
        "text": "Azure Cosmos DB",
        "rationale": "Azure Cosmos DB is a globally distributed, multi-model database service for any scale.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 67,
    "category": "Azure Architecture and Services",
    "question": "Which of the following is a web traffic load balancer that enables you to manage traffic to your web applications?",
    "options": [
      {
        "text": "Azure Front Door",
        "rationale": "Azure Front Door is a global, scalable entry-point that uses the Microsoft global edge network to create fast, secure, and widely scalable web applications.",
        "isCorrect": false
      },
      {
        "text": "Azure Blueprints",
        "rationale": "Azure Blueprints enables cloud architects to define a repeatable set of Azure resources that implements and adheres to an organization's standards, patterns, and requirements.",
        "isCorrect": false
      },
      {
        "text": "Azure Application Gateway",
        "rationale": "Azure Application Gateway is a web traffic load balancer that enables you to manage traffic to your web applications.",
        "isCorrect": true
      },
      {
        "text": "Azure Container Instances",
        "rationale": "Azure Container Instances allows you to run Docker containers on-demand in a managed, serverless Azure environment.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 68,
    "category": "Azure Architecture and Services",
    "question": "Which of the following is a global, scalable entry-point that uses the Microsoft global edge network to create fast, secure, and widely scalable web applications?",
    "options": [
      {
        "text": "Azure Front Door",
        "rationale": "Azure Front Door is a global, scalable entry-point that uses the Microsoft global edge network to create fast, secure, and widely scalable web applications.",
        "isCorrect": true
      },
      {
        "text": "Azure VPN Gateway",
        "rationale": "Azure VPN Gateway sends encrypted traffic between an Azure virtual network and an on-premises location over the public internet.",
        "isCorrect": false
      },
      {
        "text": "Azure Synapse Analytics",
        "rationale": "Azure Synapse Analytics is an enterprise analytics service that accelerates time to insight across data warehouses and big data systems.",
        "isCorrect": false
      },
      {
        "text": "Azure SQL Database",
        "rationale": "Azure SQL Database is a fully managed relational database with auto-scale, integral intelligence, and robust security.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 69,
    "category": "Azure Architecture and Services",
    "question": "Which of the following is a distributed network of servers that can efficiently deliver web content to users?",
    "options": [
      {
        "text": "Software as a Service (SaaS)",
        "rationale": "Software as a Service (SaaS) is a cloud computing category that delivers software applications over the internet, on demand and typically on a subscription basis.",
        "isCorrect": false
      },
      {
        "text": "Azure Regions",
        "rationale": "Azure Regions are geographical areas on the planet containing at least one, but potentially multiple datacenters that are nearby and networked together with a low-latency network.",
        "isCorrect": false
      },
      {
        "text": "Azure Content Delivery Network (CDN)",
        "rationale": "Azure Content Delivery Network (CDN) is a distributed network of servers that can efficiently deliver web content to users.",
        "isCorrect": true
      },
      {
        "text": "Azure HDInsight",
        "rationale": "Azure HDInsight is a fully managed, full-spectrum, open-source analytics service in the cloud for enterprises.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 70,
    "category": "Azure Architecture and Services",
    "question": "Which of the following allows you to link ExpressRoute circuits together to make a private network between your on-premises networks?",
    "options": [
      {
        "text": "Microsoft Defender for Cloud",
        "rationale": "Microsoft Defender for Cloud is a unified infrastructure security management system that strengthens the security posture of your data centers.",
        "isCorrect": false
      },
      {
        "text": "Azure ExpressRoute Global Reach",
        "rationale": "Azure ExpressRoute Global Reach allows you to link ExpressRoute circuits together to make a private network between your on-premises networks.",
        "isCorrect": true
      },
      {
        "text": "Azure Virtual Machines",
        "rationale": "Azure Virtual Machines provides infrastructure as a service (IaaS) compute capabilities.",
        "isCorrect": false
      },
      {
        "text": "Infrastructure as a Service (IaaS)",
        "rationale": "Infrastructure as a Service (IaaS) is a cloud computing category that provides virtualized computing resources over the internet.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 71,
    "category": "Azure Architecture and Services",
    "question": "Which of the following is a networking service that brings many networking, security, and routing functionalities together to provide a single operational interface?",
    "options": [
      {
        "text": "Azure Virtual Network (VNet)",
        "rationale": "Azure Virtual Network (VNet) enables Azure resources to securely communicate with each other, the internet, and on-premises networks.",
        "isCorrect": false
      },
      {
        "text": "Azure Database for MySQL",
        "rationale": "Azure Database for MySQL provides a fully managed relational database service based on the open-source MySQL Server engine.",
        "isCorrect": false
      },
      {
        "text": "High Availability",
        "rationale": "High Availability is the ability of a system to remain operational and accessible for a long period of time.",
        "isCorrect": false
      },
      {
        "text": "Azure Virtual WAN",
        "rationale": "Azure Virtual WAN is a networking service that brings many networking, security, and routing functionalities together to provide a single operational interface.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 72,
    "category": "Azure Architecture and Services",
    "question": "Which of the following is a DNS-based traffic load balancer that enables you to distribute traffic optimally to services across global Azure regions?",
    "options": [
      {
        "text": "Azure Traffic Manager",
        "rationale": "Azure Traffic Manager is a DNS-based traffic load balancer that enables you to distribute traffic optimally to services across global Azure regions.",
        "isCorrect": true
      },
      {
        "text": "Azure HDInsight",
        "rationale": "Azure HDInsight is a fully managed, full-spectrum, open-source analytics service in the cloud for enterprises.",
        "isCorrect": false
      },
      {
        "text": "Platform as a Service (PaaS)",
        "rationale": "Platform as a Service (PaaS) is a cloud computing category that provides a platform allowing customers to develop, run, and manage applications without the complexity of building and maintaining the infrastructure.",
        "isCorrect": false
      },
      {
        "text": "Subscriptions",
        "rationale": "Subscriptions provide a logical boundary for scale and billing.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 73,
    "category": "Azure Architecture and Services",
    "question": "What is the primary function of Azure Virtual Machines?",
    "options": [
      {
        "text": "It provides infrastructure as a service (IaaS) compute capabilities",
        "rationale": "This is the correct definition of Azure Virtual Machines.",
        "isCorrect": true
      },
      {
        "text": "It delivers a comprehensive solution for collecting, analyzing, and acting on telemetry from your cloud and on-premises environments",
        "rationale": "This describes Azure Monitor.",
        "isCorrect": false
      },
      {
        "text": "It is optimized for storing massive amounts of unstructured data, such as text or binary data",
        "rationale": "This describes Azure Blob Storage.",
        "isCorrect": false
      },
      {
        "text": "It is a data analytics platform optimized for the Microsoft Azure cloud services platform",
        "rationale": "This describes Azure Databricks.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 74,
    "category": "Azure Architecture and Services",
    "question": "What is the primary function of Azure App Service?",
    "options": [
      {
        "text": "It is a cloud-based environment you can use to train, deploy, automate, manage, and track ML models",
        "rationale": "This describes Azure Machine Learning.",
        "isCorrect": false
      },
      {
        "text": "It is a fully managed platform for building, deploying, and scaling web apps",
        "rationale": "This is the correct definition of Azure App Service.",
        "isCorrect": true
      },
      {
        "text": "It simplifies governance and management by delivering a consistent multi-cloud and on-premises management platform",
        "rationale": "This describes Azure Arc.",
        "isCorrect": false
      },
      {
        "text": "It is a cloud computing category that provides a platform allowing customers to develop, run, and manage applications without the complexity of building and maintaining the infrastructure",
        "rationale": "This describes Platform as a Service (PaaS).",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 75,
    "category": "Azure Architecture and Services",
    "question": "What is the primary function of Azure Functions?",
    "options": [
      {
        "text": "It provides enhanced DDoS mitigation features to defend against DDoS attacks",
        "rationale": "This describes Azure DDoS Protection.",
        "isCorrect": false
      },
      {
        "text": "It provides serverless compute allowing you to run event-triggered code without managing infrastructure",
        "rationale": "This is the correct definition of Azure Functions.",
        "isCorrect": true
      },
      {
        "text": "It are two regions within the same geography that are paired together for disaster recovery purposes",
        "rationale": "This describes Region Pairs.",
        "isCorrect": false
      },
      {
        "text": "It are logical containers into which Azure resources are deployed and managed",
        "rationale": "This describes Resource Groups.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 76,
    "category": "Azure Architecture and Services",
    "question": "What is the primary function of Azure Container Instances?",
    "options": [
      {
        "text": "It allows you to run Docker containers on-demand in a managed, serverless Azure environment",
        "rationale": "This is the correct definition of Azure Container Instances.",
        "isCorrect": true
      },
      {
        "text": "It provides a dedicated, private connection to Azure that does not go over the public internet",
        "rationale": "This describes Azure ExpressRoute.",
        "isCorrect": false
      },
      {
        "text": "It is a managed, cloud-based network security service that protects your Azure Virtual Network resources",
        "rationale": "This describes Azure Firewall.",
        "isCorrect": false
      },
      {
        "text": "It provides enhanced DDoS mitigation features to defend against DDoS attacks",
        "rationale": "This describes Azure DDoS Protection.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 77,
    "category": "Azure Architecture and Services",
    "question": "What is the primary function of Azure Kubernetes Service (AKS)?",
    "options": [
      {
        "text": "It provide a level of scope above subscriptions to manage access, policies, and compliance",
        "rationale": "This describes Management Groups.",
        "isCorrect": false
      },
      {
        "text": "It is a managed container orchestration service based on Kubernetes",
        "rationale": "This is the correct definition of Azure Kubernetes Service (AKS).",
        "isCorrect": true
      },
      {
        "text": "It allows you to link ExpressRoute circuits together to make a private network between your on-premises networks",
        "rationale": "This describes Azure ExpressRoute Global Reach.",
        "isCorrect": false
      },
      {
        "text": "It is a managed service hosted in the cloud that acts as a central message hub for bi-directional communication between your IoT application and the devices it manages",
        "rationale": "This describes Azure IoT Hub.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 78,
    "category": "Azure Architecture and Services",
    "question": "What is the primary function of Azure Virtual Network (VNet)?",
    "options": [
      {
        "text": "It provides serverless compute allowing you to run event-triggered code without managing infrastructure",
        "rationale": "This describes Azure Functions.",
        "isCorrect": false
      },
      {
        "text": "It is the ability to recover from an event which has negatively affected a business operation",
        "rationale": "This describes Disaster Recovery.",
        "isCorrect": false
      },
      {
        "text": "It enables Azure resources to securely communicate with each other, the internet, and on-premises networks",
        "rationale": "This is the correct definition of Azure Virtual Network (VNet).",
        "isCorrect": true
      },
      {
        "text": "It are physically separate datacenters within an Azure region",
        "rationale": "This describes Availability Zones.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 79,
    "category": "Azure Architecture and Services",
    "question": "What is the primary function of Azure VPN Gateway?",
    "options": [
      {
        "text": "It sends encrypted traffic between an Azure virtual network and an on-premises location over the public internet",
        "rationale": "This is the correct definition of Azure VPN Gateway.",
        "isCorrect": true
      },
      {
        "text": "It is the ability of a system to handle a growing amount of work by adding resources to the system",
        "rationale": "This describes Scalability.",
        "isCorrect": false
      },
      {
        "text": "It is the ability to rapidly develop, test, and launch software applications that drive business growth",
        "rationale": "This describes Agility.",
        "isCorrect": false
      },
      {
        "text": "It helps you estimate the cost of Azure products",
        "rationale": "This describes Pricing Calculator.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 80,
    "category": "Azure Architecture and Services",
    "question": "What is the primary function of Azure ExpressRoute?",
    "options": [
      {
        "text": "It provides a dedicated, private connection to Azure that does not go over the public internet",
        "rationale": "This is the correct definition of Azure ExpressRoute.",
        "isCorrect": true
      },
      {
        "text": "It is a cloud computing category that provides a platform allowing customers to develop, run, and manage applications without the complexity of building and maintaining the infrastructure",
        "rationale": "This describes Platform as a Service (PaaS).",
        "isCorrect": false
      },
      {
        "text": "It provides infrastructure as a service (IaaS) compute capabilities",
        "rationale": "This describes Azure Virtual Machines.",
        "isCorrect": false
      },
      {
        "text": "It is a data analytics platform optimized for the Microsoft Azure cloud services platform",
        "rationale": "This describes Azure Databricks.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 81,
    "category": "Azure Architecture and Services",
    "question": "What is the primary function of Azure Blob Storage?",
    "options": [
      {
        "text": "It is a cloud deployment model that combines public and private clouds, bound together by technology that allows data and applications to be shared between them",
        "rationale": "This describes Hybrid Cloud.",
        "isCorrect": false
      },
      {
        "text": "It is optimized for storing massive amounts of unstructured data, such as text or binary data",
        "rationale": "This is the correct definition of Azure Blob Storage.",
        "isCorrect": true
      },
      {
        "text": "It helps you estimate the cost savings you can realize by migrating your workloads to Azure",
        "rationale": "This describes Total Cost of Ownership (TCO) Calculator.",
        "isCorrect": false
      },
      {
        "text": "It provides serverless compute allowing you to run event-triggered code without managing infrastructure",
        "rationale": "This describes Azure Functions.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 82,
    "category": "Azure Architecture and Services",
    "question": "What is the primary function of Azure Files?",
    "options": [
      {
        "text": "It analyzes your resource configuration and usage telemetry and then recommends solutions that can help you improve the cost effectiveness, performance, Reliability, and security of your Azure resources",
        "rationale": "This describes Azure Advisor.",
        "isCorrect": false
      },
      {
        "text": "It is a cloud computing category that provides virtualized computing resources over the internet",
        "rationale": "This describes Infrastructure as a Service (IaaS).",
        "isCorrect": false
      },
      {
        "text": "It offers fully managed file shares in the cloud that are accessible via the industry standard SMB protocol",
        "rationale": "This is the correct definition of Azure Files.",
        "isCorrect": true
      },
      {
        "text": "It enables cloud architects to define a repeatable set of Azure resources that implements and adheres to an organization's standards, patterns, and requirements",
        "rationale": "This describes Azure Blueprints.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 83,
    "category": "Azure Architecture and Services",
    "question": "What is the primary function of Azure Queue Storage?",
    "options": [
      {
        "text": "It is a cloud service that helps you schedule, automate, and orchestrate tasks, business processes, and workflows",
        "rationale": "This describes Azure Logic Apps.",
        "isCorrect": false
      },
      {
        "text": "It sends encrypted traffic between an Azure virtual network and an on-premises location over the public internet",
        "rationale": "This describes Azure VPN Gateway.",
        "isCorrect": false
      },
      {
        "text": "It is an online store that offers applications and services either built on or designed to integrate with Azure",
        "rationale": "This describes Azure Marketplace.",
        "isCorrect": false
      },
      {
        "text": "It provides a service for storing large numbers of messages that can be accessed from anywhere",
        "rationale": "This is the correct definition of Azure Queue Storage.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 84,
    "category": "Azure Architecture and Services",
    "question": "What is the primary function of Azure Cosmos DB?",
    "options": [
      {
        "text": "It allows you to run Docker containers on-demand in a managed, serverless Azure environment",
        "rationale": "This describes Azure Container Instances.",
        "isCorrect": false
      },
      {
        "text": "It is a DNS-based traffic load balancer that enables you to distribute traffic optimally to services across global Azure regions",
        "rationale": "This describes Azure Traffic Manager.",
        "isCorrect": false
      },
      {
        "text": "It is a globally distributed, multi-model database service for any scale",
        "rationale": "This is the correct definition of Azure Cosmos DB.",
        "isCorrect": true
      },
      {
        "text": "It is a fully managed, full-spectrum, open-source analytics service in the cloud for enterprises",
        "rationale": "This describes Azure HDInsight.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 85,
    "category": "Azure Architecture and Services",
    "question": "What is the primary function of Azure SQL Database?",
    "options": [
      {
        "text": "It is a fully managed relational database with auto-scale, integral intelligence, and robust security",
        "rationale": "This is the correct definition of Azure SQL Database.",
        "isCorrect": true
      },
      {
        "text": "It are two regions within the same geography that are paired together for disaster recovery purposes",
        "rationale": "This describes Region Pairs.",
        "isCorrect": false
      },
      {
        "text": "It is a cloud deployment model that combines public and private clouds, bound together by technology that allows data and applications to be shared between them",
        "rationale": "This describes Hybrid Cloud.",
        "isCorrect": false
      },
      {
        "text": "It provide a logical boundary for scale and billing",
        "rationale": "This describes Subscriptions.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 86,
    "category": "Azure Architecture and Services",
    "question": "What is the primary function of Azure Database for MySQL?",
    "options": [
      {
        "text": "It provides personalized guidance and support when issues with Azure services affect you",
        "rationale": "This describes Azure Service Health.",
        "isCorrect": false
      },
      {
        "text": "It provides a fully managed relational database service based on the open-source MySQL Server engine",
        "rationale": "This is the correct definition of Azure Database for MySQL.",
        "isCorrect": true
      },
      {
        "text": "It provide a logical boundary for scale and billing",
        "rationale": "This describes Subscriptions.",
        "isCorrect": false
      },
      {
        "text": "It is a globally distributed, multi-model database service for any scale",
        "rationale": "This describes Azure Cosmos DB.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 87,
    "category": "Azure Architecture and Services",
    "question": "What is the primary function of Azure Marketplace?",
    "options": [
      {
        "text": "It enables Azure resources to securely communicate with each other, the internet, and on-premises networks",
        "rationale": "This describes Azure Virtual Network (VNet).",
        "isCorrect": false
      },
      {
        "text": "It is an online store that offers applications and services either built on or designed to integrate with Azure",
        "rationale": "This is the correct definition of Azure Marketplace.",
        "isCorrect": true
      },
      {
        "text": "It helps you manage who has access to Azure resources, what they can do with those resources, and what areas they have access to",
        "rationale": "This describes Azure Role-Based Access Control (RBAC).",
        "isCorrect": false
      },
      {
        "text": "It is a cloud service for securely storing and accessing secrets, keys, and certificates",
        "rationale": "This describes Azure Key Vault.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 88,
    "category": "Azure Architecture and Services",
    "question": "What is the primary function of Azure Resource Manager (ARM)?",
    "options": [
      {
        "text": "It is a fully managed, full-spectrum, open-source analytics service in the cloud for enterprises",
        "rationale": "This describes Azure HDInsight.",
        "isCorrect": false
      },
      {
        "text": "It helps you estimate the cost of Azure products",
        "rationale": "This describes Pricing Calculator.",
        "isCorrect": false
      },
      {
        "text": "It are geographical areas on the planet containing at least one, but potentially multiple datacenters that are nearby and networked together with a low-latency network",
        "rationale": "This describes Azure Regions.",
        "isCorrect": false
      },
      {
        "text": "It provides a management layer that enables you to create, update, and delete resources in your Azure account",
        "rationale": "This is the correct definition of Azure Resource Manager (ARM).",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 89,
    "category": "Azure Management and Governance",
    "question": "What is the primary function of Azure Policy?",
    "options": [
      {
        "text": "It helps to enforce organizational standards and to assess compliance at-scale",
        "rationale": "This is the correct definition of Azure Policy.",
        "isCorrect": true
      },
      {
        "text": "It is a DNS-based traffic load balancer that enables you to distribute traffic optimally to services across global Azure regions",
        "rationale": "This describes Azure Traffic Manager.",
        "isCorrect": false
      },
      {
        "text": "It allows you to run Docker containers on-demand in a managed, serverless Azure environment",
        "rationale": "This describes Azure Container Instances.",
        "isCorrect": false
      },
      {
        "text": "It provides personalized guidance and support when issues with Azure services affect you",
        "rationale": "This describes Azure Service Health.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 90,
    "category": "Azure Management and Governance",
    "question": "What is the primary function of Azure Role-Based Access Control (RBAC)?",
    "options": [
      {
        "text": "It is a fully managed relational database with auto-scale, integral intelligence, and robust security",
        "rationale": "This describes Azure SQL Database.",
        "isCorrect": false
      },
      {
        "text": "It allows you to link ExpressRoute circuits together to make a private network between your on-premises networks",
        "rationale": "This describes Azure ExpressRoute Global Reach.",
        "isCorrect": false
      },
      {
        "text": "It helps you manage who has access to Azure resources, what they can do with those resources, and what areas they have access to",
        "rationale": "This is the correct definition of Azure Role-Based Access Control (RBAC).",
        "isCorrect": true
      },
      {
        "text": "It is the up-front spending of money on physical infrastructure",
        "rationale": "This describes Capital Expenditure (CapEx).",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 91,
    "category": "Azure Management and Governance",
    "question": "What is the primary function of Azure Blueprints?",
    "options": [
      {
        "text": "It is the up-front spending of money on physical infrastructure",
        "rationale": "This describes Capital Expenditure (CapEx).",
        "isCorrect": false
      },
      {
        "text": "It helps you manage who has access to Azure resources, what they can do with those resources, and what areas they have access to",
        "rationale": "This describes Azure Role-Based Access Control (RBAC).",
        "isCorrect": false
      },
      {
        "text": "It enables cloud architects to define a repeatable set of Azure resources that implements and adheres to an organization's standards, patterns, and requirements",
        "rationale": "This is the correct definition of Azure Blueprints.",
        "isCorrect": true
      },
      {
        "text": "It is the ability of a system to continue operating properly in the event of the failure of some of its components",
        "rationale": "This describes Fault Tolerance.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 92,
    "category": "Azure Management and Governance",
    "question": "What is the primary function of Azure Monitor?",
    "options": [
      {
        "text": "It is the ability of a system to remain operational and accessible for a long period of time",
        "rationale": "This describes High Availability.",
        "isCorrect": false
      },
      {
        "text": "It delivers a comprehensive solution for collecting, analyzing, and acting on telemetry from your cloud and on-premises environments",
        "rationale": "This is the correct definition of Azure Monitor.",
        "isCorrect": true
      },
      {
        "text": "It is a fully managed platform for building, deploying, and scaling web apps",
        "rationale": "This describes Azure App Service.",
        "isCorrect": false
      },
      {
        "text": "It is a fully managed relational database with auto-scale, integral intelligence, and robust security",
        "rationale": "This describes Azure SQL Database.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 93,
    "category": "Azure Management and Governance",
    "question": "What is the primary function of Azure Service Health?",
    "options": [
      {
        "text": "It is Microsoft's cloud-based identity and access management service",
        "rationale": "This describes Azure Active Directory (Azure AD) / Microsoft Entra ID.",
        "isCorrect": false
      },
      {
        "text": "It is a managed container orchestration service based on Kubernetes",
        "rationale": "This describes Azure Kubernetes Service (AKS).",
        "isCorrect": false
      },
      {
        "text": "It are two regions within the same geography that are paired together for disaster recovery purposes",
        "rationale": "This describes Region Pairs.",
        "isCorrect": false
      },
      {
        "text": "It provides personalized guidance and support when issues with Azure services affect you",
        "rationale": "This is the correct definition of Azure Service Health.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 94,
    "category": "Azure Management and Governance",
    "question": "What is the primary function of Azure Advisor?",
    "options": [
      {
        "text": "It sends encrypted traffic between an Azure virtual network and an on-premises location over the public internet",
        "rationale": "This describes Azure VPN Gateway.",
        "isCorrect": false
      },
      {
        "text": "It analyzes your resource configuration and usage telemetry and then recommends solutions that can help you improve the cost effectiveness, performance, Reliability, and security of your Azure resources",
        "rationale": "This is the correct definition of Azure Advisor.",
        "isCorrect": true
      },
      {
        "text": "It provide a level of scope above subscriptions to manage access, policies, and compliance",
        "rationale": "This describes Management Groups.",
        "isCorrect": false
      },
      {
        "text": "It is spending money on services or products now and being billed for them now",
        "rationale": "This describes Operational Expenditure (OpEx).",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 95,
    "category": "Azure Management and Governance",
    "question": "What is the primary function of Azure Cost Management?",
    "options": [
      {
        "text": "It are logical containers into which Azure resources are deployed and managed",
        "rationale": "This describes Resource Groups.",
        "isCorrect": false
      },
      {
        "text": "It helps to enforce organizational standards and to assess compliance at-scale",
        "rationale": "This describes Azure Policy.",
        "isCorrect": false
      },
      {
        "text": "It is a cloud service for securely storing and accessing secrets, keys, and certificates",
        "rationale": "This describes Azure Key Vault.",
        "isCorrect": false
      },
      {
        "text": "It helps you monitor, allocate, and optimize cloud costs",
        "rationale": "This is the correct definition of Azure Cost Management.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 96,
    "category": "Azure Management and Governance",
    "question": "What is the primary function of Pricing Calculator?",
    "options": [
      {
        "text": "It is a unified infrastructure security management system that strengthens the security posture of your data centers",
        "rationale": "This describes Microsoft Defender for Cloud.",
        "isCorrect": false
      },
      {
        "text": "It helps you estimate the cost of Azure products",
        "rationale": "This is the correct definition of Pricing Calculator.",
        "isCorrect": true
      },
      {
        "text": "It provides a dedicated, private connection to Azure that does not go over the public internet",
        "rationale": "This describes Azure ExpressRoute.",
        "isCorrect": false
      },
      {
        "text": "It is a cloud deployment model where computing services are offered by third-party providers over the public internet",
        "rationale": "This describes Public Cloud.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 97,
    "category": "Azure Management and Governance",
    "question": "What is the primary function of Total Cost of Ownership (TCO) Calculator?",
    "options": [
      {
        "text": "It helps you estimate the cost savings you can realize by migrating your workloads to Azure",
        "rationale": "This is the correct definition of Total Cost of Ownership (TCO) Calculator.",
        "isCorrect": true
      },
      {
        "text": "It is a cloud deployment model where computing services are offered either over the internet or a private internal network and only to select users instead of the general public",
        "rationale": "This describes Private Cloud.",
        "isCorrect": false
      },
      {
        "text": "It provides serverless compute allowing you to run event-triggered code without managing infrastructure",
        "rationale": "This describes Azure Functions.",
        "isCorrect": false
      },
      {
        "text": "It is a DNS-based traffic load balancer that enables you to distribute traffic optimally to services across global Azure regions",
        "rationale": "This describes Azure Traffic Manager.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 98,
    "category": "Azure Management and Governance",
    "question": "What is the primary function of Azure Active Directory (Azure AD) / Microsoft Entra ID?",
    "options": [
      {
        "text": "It helps you estimate the cost of Azure products",
        "rationale": "This describes Pricing Calculator.",
        "isCorrect": false
      },
      {
        "text": "It provides a dedicated, private connection to Azure that does not go over the public internet",
        "rationale": "This describes Azure ExpressRoute.",
        "isCorrect": false
      },
      {
        "text": "It is Microsoft's cloud-based identity and access management service",
        "rationale": "This is the correct definition of Azure Active Directory (Azure AD) / Microsoft Entra ID.",
        "isCorrect": true
      },
      {
        "text": "It helps you manage who has access to Azure resources, what they can do with those resources, and what areas they have access to",
        "rationale": "This describes Azure Role-Based Access Control (RBAC).",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 99,
    "category": "Azure Management and Governance",
    "question": "What is the primary function of Azure Key Vault?",
    "options": [
      {
        "text": "It is Microsoft's cloud-based identity and access management service",
        "rationale": "This describes Azure Active Directory (Azure AD) / Microsoft Entra ID.",
        "isCorrect": false
      },
      {
        "text": "It is a cloud deployment model that combines public and private clouds, bound together by technology that allows data and applications to be shared between them",
        "rationale": "This describes Hybrid Cloud.",
        "isCorrect": false
      },
      {
        "text": "It is the ability to rapidly develop, test, and launch software applications that drive business growth",
        "rationale": "This describes Agility.",
        "isCorrect": false
      },
      {
        "text": "It is a cloud service for securely storing and accessing secrets, keys, and certificates",
        "rationale": "This is the correct definition of Azure Key Vault.",
        "isCorrect": true
      }
    ]
  },
  {
    "id": 100,
    "category": "Azure Management and Governance",
    "question": "What is the primary function of Microsoft Defender for Cloud?",
    "options": [
      {
        "text": "It helps you monitor, allocate, and optimize cloud costs",
        "rationale": "This describes Azure Cost Management.",
        "isCorrect": false
      },
      {
        "text": "It offers fully managed file shares in the cloud that are accessible via the industry standard SMB protocol",
        "rationale": "This describes Azure Files.",
        "isCorrect": false
      },
      {
        "text": "It makes it easy to automate all your software workflows, now with world-class CI/CD",
        "rationale": "This describes GitHub Actions.",
        "isCorrect": false
      },
      {
        "text": "It is a unified infrastructure security management system that strengthens the security posture of your data centers",
        "rationale": "This is the correct definition of Microsoft Defender for Cloud.",
        "isCorrect": true
      }
    ]
  }
];
