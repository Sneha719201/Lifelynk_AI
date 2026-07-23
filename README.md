##Contributers
[@SridharSailash](https://github.com/SridharSailash) for co-authoring this project
# 🫀 LifeLynk AI

### Agentic AI-Powered Organ Transplant Coordination Platform using Model Context Protocol (MCP)

## 📌 Overview

LifeLynk AI is an **Agentic AI-powered organ transplant coordination platform** designed to streamline the organ donation and transplantation workflow. By leveraging the **Model Context Protocol (MCP)**, the platform enables AI agents to securely access donor information, retrieve patient medical records, identify compatible recipients, and recommend the most suitable transplant candidate.

Instead of replacing medical professionals, LifeLynk AI serves as an intelligent coordination assistant that reduces the time required for donor verification and recipient matching during the critical transplant window.

---

# 🚨 Problem Statement

Organ transplantation is a race against time. Hospitals often need to:

* Verify donor consent
* Retrieve historical medical records
* Search for compatible recipients
* Rank patients by urgency
* Coordinate between multiple hospitals

These steps are frequently spread across different systems, increasing delays when every minute matters.

---

# 💡 Our Solution

LifeLynk AI centralizes transplant coordination through AI-powered MCP tools.

The platform can:

* Retrieve donor information
* Verify donor consent
* Access patient medical records
* Match donors with compatible recipients
* Rank recipients based on multiple medical factors
* Recommend the best recipient for transplantation

---

# ⚙️ Tech Stack

### AI & Backend

* Python
* Agentic AI
* Model Context Protocol (MCP)

### Data

* Mock Donor Database
* Mock Recipient Database
* CSV-based datasets

### Platform

* NitroStack MCP

---

# 🛠 MCP Tools

| Tool                   | Description                             |
| ---------------------- | --------------------------------------- |
| List Donors            | Lists all registered organ donors       |
| Get Donor              | Retrieves donor information             |
| Get Patient Records    | Retrieves patient medical history       |
| Find Matches for Donor | Finds compatible recipients for a donor |
| Match Donor Recipient  | Ranks compatible recipients             |
| Get Best Match         | Returns the highest-priority recipient  |

---

# 🔄 Workflow

1. Donor becomes available.
2. AI verifies donor consent.
3. Medical records are retrieved.
4. Compatible recipients are identified.
5. Recipients are ranked using:

   * Blood group compatibility
   * Organ requirement
   * Medical urgency
   * Hospital readiness
   * Compatibility score
6. The best recipient is recommended for clinical review.

---

# 📂 Project Structure

```text
LifeLynk-AI/
│── data/
│   ├── mock_donors.csv
│   └── mock_recipients.csv
│
│── mcp/
│   ├── donor_tools.py
│   ├── matching_tools.py
│   ├── patient_tools.py
│
│── backend/
│── frontend/
│── docs/
│── screenshots/
│── README.md
```

---

# 📊 Demo Dataset

The project includes realistic mock datasets containing:

### Donor Information

* Donor ID
* Name
* Blood Group
* Available Organs
* Consent Status
* Hospital
* Geographic Location

### Recipient Information

* Patient ID
* Blood Group
* Organ Needed
* Medical Urgency
* Hospital Readiness
* Compatibility Score
* Hospital Location

---

# 🚀 Example Workflow

**Input**

Donor ID: `D-1001`

Organ: `Kidney`

Blood Group: `O+`

↓

The AI verifies donor consent.

↓

Patient medical records are retrieved.

↓

Compatible recipients are identified.

↓

Recipients are ranked.

↓

**Best Match**

* Patient: LL-P-1001
* Compatibility Score: 94%
* Hospital Ready: ✅
* Urgency: High

---

# ✨ Key Features

* Agentic AI-based coordination
* Secure donor verification
* Patient medical record retrieval
* AI-assisted recipient matching
* Compatibility-based ranking
* Hospital readiness evaluation
* Fast transplant coordination
* Modular MCP architecture

---

# 🎯 Future Enhancements

* Integration with hospital EHR systems
* Real-time national donor registry support
* HLA tissue matching
* AI-powered transplant outcome prediction
* Secure cloud deployment
* Multi-hospital collaboration
* Live notification system

---

# 👥 Team

**Team LifeLynk AI**

Built for the **NitroStack Agentic AI Hackathon**.

---

# ⚠️ Disclaimer

This project is a prototype created for demonstration and educational purposes. The matching results are intended to support transplant coordination only and must not replace clinical evaluation or medical decision-making by authorized healthcare professionals.





//Explanation of ui:
1. Dashboard (Landing Page)

LifeLinkAI Command Center

The centralized AI-powered command dashboard provides a real-time overview of the national organ donation ecosystem. It aggregates donor registrations, recipient waitlists, organ availability, search latency metrics, AI matching accuracy, and organ scarcity analytics into a unified interface. Built using an agentic AI architecture, it enables clinicians to instantly monitor the complete transplantation pipeline while dramatically reducing manual search complexity.
<img width="1600" height="758" alt="image" src="https://github.com/user-attachments/assets/fc3cc531-74bd-4d5e-a38a-95fe298cd25d" />

2. Organ Scarcity Analytics

Real-Time Organ Scarcity Intelligence

This module continuously visualizes organ demand versus available donor supply across multiple organ categories. Live scarcity indices, waiting statistics, and predictive availability metrics help healthcare authorities identify shortages, optimize allocation strategies, and improve nationwide transplant planning using data-driven insights.
<img width="1600" height="764" alt="WhatsApp Image 2026-07-18 at 17 25 23" src="https://github.com/user-attachments/assets/e329fdfd-4b76-40a5-ac12-38ddc3e057ea" />

3. Registered Donor Database

Secure Digital Donor Registry

A centralized repository containing all registered organ donors indexed through structured medical metadata. Advanced filtering, search indexing, and eligibility categorization allow rapid retrieval of potential donors based on blood group, geography, clinical status, and donation consent, significantly accelerating emergency organ discovery.
<img width="1600" height="765" alt="WhatsApp Image 2026-07-18 at 17 26 14" src="https://github.com/user-attachments/assets/251d5ccd-22a2-4a7c-b1af-9b64f9ec7c88" />

4. Donor Registration Portal

Clinical Donor Enrollment Interface

Healthcare professionals can securely register donors by capturing demographic information, biological parameters, medical history, consent specifications, and geographical metadata. The platform establishes a digitally verifiable donor profile which later becomes searchable by the AI matching engine.
<img width="1508" height="885" alt="WhatsApp Image 2026-07-18 at 17 26 45" src="https://github.com/user-attachments/assets/f36ecd76-ee1f-4c82-99cf-73377864d798" />

5. AI Medical Report Analyzer

Pathology & Imaging Intelligence Pipeline

Medical reports including Blood Analysis, ECG, CT, MRI, and pathology documents are uploaded into the AI analysis engine. Large Language Models combined with document intelligence automatically extract clinical biomarkers, detect organ viability indicators, summarize findings, and generate a structured Master Health Profile for downstream compatibility analysis.
<img width="419" height="907" alt="WhatsApp Image 2026-07-18 at 17 27 46" src="https://github.com/user-attachments/assets/a6fb0924-a229-4f4e-878c-5711fd8c0417" />

6. Recipient Waitlist Registry

Recipient Management System

Hospitals register transplant candidates with urgency classifications, required organ specifications, clinical evaluations, waiting duration, and hospital information. This standardized registry enables rapid indexing of patients while maintaining structured medical prioritization for emergency transplantation workflows.
<img width="1528" height="892" alt="WhatsApp Image 2026-07-18 at 17 28 28" src="https://github.com/user-attachments/assets/48ece6a3-949f-4728-aafe-ff75a2db38d7" />

7. Recipient Registration

Emergency Recipient Enrollment

Clinicians create recipient profiles by entering organ requirements, blood group, urgency level, hospital location, and diagnostic information. Every profile is automatically normalized and prepared for AI-assisted compatibility scoring against the donor registry.
<img width="1086" height="813" alt="WhatsApp Image 2026-07-18 at 17 28 44" src="https://github.com/user-attachments/assets/c4749cb6-26e3-4ca7-9af9-5c02344fc4c3" />


8. AI Compatibility Matching Engine

Agentic Clinical Search Core

The heart of LifeLinkAI utilizes a weighted multi-factor compatibility engine to identify optimal donor-recipient matches. The system evaluates Blood Group Compatibility (40%), Organ Viability (25%), Donor Health Score (15%), Recipient Urgency (10%), and Geographical Proximity (10%) to generate clinically prioritized recommendations within seconds.
<img width="1516" height="699" alt="WhatsApp Image 2026-07-18 at 17 30 01" src="https://github.com/user-attachments/assets/1b1caf47-7001-49e7-8734-be2bbe7b2391" />


9. Top Match Recommendation Engine

Ranked AI Match Retrieval

After executing compatibility analysis, the platform generates the Top-N ranked donor recommendations with confidence scores, estimated transport distance, travel duration, and biological suitability. This dramatically reduces manual cross-referencing and enables near real-time transplant decision support.
<img width="1570" height="905" alt="WhatsApp Image 2026-07-18 at 17 30 23" src="https://github.com/user-attachments/assets/8110ba8d-87d6-4af0-bba9-d1e322ebc4a8" />

10. Logistics & Explainable AI

Clinical Decision Intelligence

Beyond identifying the best donor, LifeLinkAI explains why each recommendation was selected using Explainable AI (XAI). It visualizes transport telemetry, estimated emergency delivery routes, compatibility coefficients, organ viability assessments, and AI reasoning, providing clinicians with complete transparency before transplantation decisions.
<img width="654" height="970" alt="WhatsApp Image 2026-07-18 at 17 31 33" src="https://github.com/user-attachments/assets/ba62b6fe-26e0-45bb-a18d-ae200dc7f112" />

11. Workflow Timeline

End-to-End Organ Transplant Lifecycle

An interactive workflow visualization illustrating the complete clinical journey—from donor registration, medical report analysis, AI health profiling, donor declaration, recipient discovery, compatibility evaluation, nearest donor recommendation, logistics coordination, and automated notification generation. This ensures complete process traceability and operational transparency.
<img width="717" height="704" alt="WhatsApp Image 2026-07-18 at 17 31 55" src="https://github.com/user-attachments/assets/73f67b32-29d2-4be6-884e-6686739ec0e8" />

12. AI Clinical Health Advisor

Personalized Medical Advisory Assistant

Powered by a medical Large Language Model, the AI Clinical Advisor interprets laboratory reports, lifestyle factors, nutrition, and physiological indicators to provide evidence-informed health guidance. It assists registered donors in maintaining long-term organ health while reinforcing preventive healthcare practices through conversational clinical intelligence.
<img width="1600" height="678" alt="WhatsApp Image 2026-07-18 at 17 32 30" src="https://github.com/user-attachments/assets/d4d22d90-431b-4ff7-bd0d-0a081cd16b04" />

13. AI Health Consultation

Context-Aware Medical Intelligence

The conversational AI analyzes user queries together with previously generated health profiles to deliver personalized recommendations. Responses incorporate clinical reasoning, organ preservation guidelines, nutrition strategies, hydration protocols, and preventive wellness insights while maintaining transparent medical disclaimers.
<img width="1600" height="662" alt="WhatsApp Image 2026-07-18 at 17 32 54" src="https://github.com/user-attachments/assets/8a020983-0162-41cf-9ac0-2a094de23d49" />

14. NitroChat Integration

Secure Clinical Communication Bridge

LifeLinkAI integrates NitroChat as a secure telehealth communication layer enabling encrypted clinician interaction, remote consultation, and AI-assisted medical collaboration. This module supports browser-based deployment without requiring additional client-side installations.
<img width="1054" height="608" alt="WhatsApp Image 2026-07-18 at 17 33 48" src="https://github.com/user-attachments/assets/20f29cdd-91b4-4f68-a31b-d57a290f8bb8" />

15. Intelligent Medical Assistant

Conversational Clinical Retrieval

Using Retrieval-Augmented Generation (RAG) with structured donor records, the assistant retrieves donor information, summarizes clinical availability, answers transplantation queries, and assists healthcare professionals in navigating large medical datasets through natural language interaction.
<img width="1600" height="483" alt="WhatsApp Image 2026-07-18 at 17 34 10" src="https://github.com/user-attachments/assets/1d4933eb-0815-4283-b568-7ff9ce8e9d78" />

16. Closing Summary 

LifeLinkAI transforms the traditionally fragmented organ transplantation workflow into a unified AI-driven ecosystem. By combining intelligent document processing, clinical knowledge extraction, explainable compatibility scoring, geospatial logistics optimization, conversational AI, and real-time decision support, the platform reduces donor search time from hours to minutes while improving transparency, operational efficiency, and transplant readiness across the healthcare network.
<img width="926" height="468" alt="WhatsApp Image 2026-07-18 at 17 34 46" src="https://github.com/user-attachments/assets/2363a0f9-5534-4b06-9da5-00799db684c2" />






















