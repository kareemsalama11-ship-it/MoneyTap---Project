# MoneyTap — Integrated GRC Framework

[![ISO/IEC 27001:2022](https://img.shields.io/badge/ISO%2FIEC_27001-2022-005A9C?style=flat-square)](https://www.iso.org/standard/27001)
[![PCI DSS](https://img.shields.io/badge/PCI_DSS-v4.0.1-1D3557?style=flat-square)](https://www.pcisecuritystandards.org/)
[![Project Type](https://img.shields.io/badge/Project-GRC_Framework-2A9D8F?style=flat-square)](#)
[![FinTech](https://img.shields.io/badge/Industry-FinTech-F4A261?style=flat-square)](#)

## Project Resources

- **Presentation:** [View on Canva](https://canva.link/qgszefyljlg76vd)
- **Project files:** [Google Drive folder](https://drive.google.com/drive/folders/19EuGor6kNtKLfcju4UDq-Ac-MwsXfqnZ?usp=drive_link)

---

## Project Overview

MoneyTap is modeled as an Egyptian FinTech organization providing digital-wallet and merchant-payment services through a mobile application and Payment Integration API.

This project delivers an integrated Governance, Risk, and Compliance framework designed to:

- Establish security governance, ownership, and accountability.
- Implement an ISO/IEC 27001:2022-aligned Information Security Management System.
- Map applicable controls to PCI DSS v4.0.1 requirements.
- Identify, assess, treat, and monitor information-security risks.
- Build an asset inventory and information-classification model.
- Develop practical security policies and operating procedures.
- Organize compliance evidence into an audit-ready package.
- Present implementation status through an interactive GRC dashboard.

MoneyTap integrates with Paymob for payment processing. The project scope assumes that cardholder data is not stored within the MoneyTap environment, while secure integrations, trust boundaries, access controls, encryption, monitoring, and third-party risk remain subject to governance and assessment.

---

> An integrated Governance, Risk, and Compliance framework for a FinTech environment, combining ISO/IEC 27001:2022 Information Security Management System requirements with PCI DSS v4.0.1 controls, risk management, governance, security policies, audit evidence, and an interactive implementation dashboard.



## Run the Project on Your Device

### 1. Download or clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/moneytap.git
cd moneytap
```

Replace `YOUR-USERNAME` with the GitHub account that owns the repository.

You can also click **Code → Download ZIP** on GitHub, extract the folder, and open it on your computer.

### 2. Open the dashboard

For a quick preview, open `index.html` in a modern browser.

For the best local experience, run the project through a local server.

### 3. Run with Visual Studio Code

1. Open the repository folder in Visual Studio Code.
2. Install the **Live Server** extension.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

### 4. Run with Python

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

### 5. Verify the project

Confirm that the dashboard loads correctly, styles are applied, navigation works, and all images or assets are visible.


---



---

## Interactive GRC Dashboard

The dashboard provides a centralized view of the project and its major implementation components, including:

- Framework implementation status.
- Governance structure and assigned responsibilities.
- ISMS objectives and security KPIs.
- Risk-register results and treatment priorities.
- Asset inventory and classification.
- ISO 27001 and PCI DSS control mappings.
- Policy and procedure coverage.
- Compliance gaps, evidence, and audit-readiness.
- Recommended actions and future improvements.

The dashboard is intended to help management, security teams, risk owners, auditors, and compliance stakeholders understand the organization's current security posture and implementation progress.

---

## Core Deliverables

### Governance and Accountability

- ISMS scope and governance model.
- Security roles and responsibilities.
- Executive sponsorship and management oversight.
- RACI matrix for key ISMS activities.
- Segregation-of-duties assignments.
- Control ownership and evidence ownership.
- Management-review and continual-improvement structure.

### Risk Management

- Information-security risk-management methodology.
- Risk identification and assessment criteria.
- Likelihood and impact scoring.
- Risk register.
- Risk-treatment decisions and action plans.
- Risk ownership and monitoring.
- Residual-risk evaluation.
- Alignment of risks with ISO 27001 and PCI DSS controls.

### Asset Management

- Information-asset inventory.
- Asset owners and custodians.
- Asset types and business functions.
- Confidentiality, integrity, and availability impact ratings.
- Information-classification scheme.
- Handling and protection requirements.
- Identification of payment-related and PCI-relevant assets.

### Compliance and Control Mapping

- ISO/IEC 27001:2022 clauses and Annex A controls.
- PCI DSS v4.0.1 requirements.
- Financial Regulatory Authority considerations.
- Egyptian Personal Data Protection Law considerations.
- Cross-framework control mapping.
- Evidence requirements and implementation ownership.
- Gap identification and remediation priorities.

### Audit-Ready Evidence

The project organizes expected evidence such as:

- Approved policies and procedures.
- Management-review records.
- Risk-register entries.
- Asset-register records.
- Access-review evidence.
- Network and data-flow documentation.
- Change-management records.
- Vulnerability and patch reports.
- Logging and monitoring records.
- Incident tickets and response records.
- Supplier-security assessments.
- Corrective-action tracking.

---

## Policies and Procedures Developed

The framework includes a structured policy suite covering governance, technical security, operations, resilience, and compliance.

### Governance and Risk

- Information Security Policy.
- ISMS Scope and Objectives.
- Risk Management Policy and Methodology.
- Asset Management and Classification Standard.
- Roles, Responsibilities, and Segregation of Duties.
- Supplier and Third-Party Security Policy.
- Compliance and Internal Audit Procedure.

### Identity and Data Protection

- Access Control Policy.
- Identity Lifecycle and Privileged Access Requirements.
- Periodic Access Review Procedure.
- Cryptography and Key Management Standard.
- Data Protection and Privacy Requirements.
- Secure Information Handling and Retention Rules.

### Secure Engineering and Operations

- Secure Software Development Lifecycle procedure.
- Vulnerability and Patch Management Procedure.
- Change Management Procedure.
- Security Configuration and Hardening Requirements.
- Logging, Monitoring, and Alerting Standard.
- Network Security and Segmentation Requirements.
- Backup Management Procedure.

### Incident, Continuity, and Recovery

- Incident Response Plan.
- Security Incident Escalation Procedure.
- Business Continuity Plan.
- Disaster Recovery Plan.
- Backup Restoration and Recovery Testing.
- Lessons-Learned and Corrective-Action Process.

---

## Information Security Management System

The ISMS is structured to protect:

- **Confidentiality** — preventing unauthorized access or disclosure.
- **Integrity** — protecting the accuracy and completeness of information.
- **Availability** — ensuring systems and information remain accessible when required.

It supports a continual-improvement lifecycle based on:

1. Establishing context, scope, leadership, and objectives.
2. Identifying assets, threats, vulnerabilities, and risks.
3. Selecting and implementing appropriate controls.
4. Monitoring performance and collecting evidence.
5. Conducting audits and management reviews.
6. Correcting weaknesses and improving the system.

---

## Security Objectives and KPIs

The project defines measurable objectives for evaluating ISMS performance.

| Objective | Example KPI or target |
|---|---|
| Reduce account-takeover impact | Track incidents per 10,000 users |
| Improve patch hygiene | At least 95% of critical vulnerabilities remediated within SLA |
| Improve detection capability | Mean Time to Detect for high-severity events of 30 minutes or less |
| Improve payment resilience | At least 99.9% wallet and gateway availability |
| Strengthen supplier assurance | 100% of Tier 1 suppliers assessed |
| Improve security awareness | 100% completion of mandatory awareness training |
| Support privacy compliance | Data-subject requests handled within statutory deadlines |

---

## PCI DSS Scope and Trust Boundaries

The project considers four primary trust boundaries:

1. **Customer environment** — customer devices and external networks used to access the service.
2. **MoneyTap environment** — application services, Payment Integration API, cloud infrastructure, firewalls, identity systems, monitoring platforms, and administrative access.
3. **Paymob environment** — the third-party payment gateway responsible for payment processing.
4. **Payment-network environment** — acquiring banks, card schemes, and issuing banks involved in authorization and settlement.

Security considerations include:

- TLS-protected communication.
- Network segmentation.
- Strong identity and access management.
- Least privilege and privileged-access control.
- Secure API integration.
- Logging and monitoring.
- Third-party risk management.
- Incident-response coordination.
- Evidence supporting PCI DSS responsibility boundaries.

---




## Project Team

- Salma Elkholy
- Christine Osama
- Kareem Salama
- Lily Ahmed
- Raneen Ahmed
- Ahmed Qabeel

Developed as part of a National Telecommunication Institute project.

---

## Important Notice

This repository is an educational GRC implementation and demonstration. It does not, by itself, certify an organization as compliant with ISO/IEC 27001, PCI DSS, Egyptian data-protection legislation, or Financial Regulatory Authority requirements.

Formal compliance requires verified scope, approved documentation, implemented controls, operating evidence, independent assessment, and ongoing monitoring by qualified stakeholders.

---

## Acknowledgements

- National Telecommunication Institute.
- ISO/IEC 27001:2022.
- PCI Security Standards Council and PCI DSS v4.0.1.
- Relevant Egyptian privacy and financial-regulatory requirements.
- Paymob integration scenario used in the project architecture.

---

## Contact and Contributions

For academic review, feedback, or collaboration, open an issue in the repository or contact the project team through the repository owner.

---

<p align="center">
  <strong>MoneyTap GRC Framework</strong><br>
  Governance • Risk Management • Compliance • Security • Audit Readiness
</p>
