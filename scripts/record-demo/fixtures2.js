const base = require('./fixtures.js');
const page = (content) => ({ content, totalElements: content.length, totalPages: 1, number: 0, size: 10, first: true, last: true, empty: !content.length });
const people = ["Rauf Aliyev", "Leyla Huseynova", "Aysel Mammadova", "Nigar Karimova", "Tural Hasanov"];
const ctl = (id, name, desc, st, pkg, audits, issues, i) => ({ id, name, description: desc, dynamicStatus: st, status: "PRODUCTION",
  controlOperatorContactNames: [people[i % 5]], responsibleContactNames: [people[(i + 2) % 5]], compliancePackageNames: [pkg], compliancePackageName: pkg,
  auditsCount: audits, issuesCount: issues, maintenancesCount: 1, plannedStart: "2026-01-15", endDate: "2026-12-31" });
module.exports = {
  ...base,
  "/control/internal-controls": page([
    ctl("c1", "Multi-factor authentication", "MFA enforced for all workforce and admin accounts", "COMPLIANT", "ISO/IEC 27001:2022", 5, 0, 0),
    ctl("c2", "Quarterly privileged access review", "Admin rights reviewed and signed off each quarter", "COMPLIANT", "ISO/IEC 27001:2022", 4, 0, 1),
    ctl("c3", "Weekly backup restore test", "Restore of a sample backup to an isolated host", "AUDIT_OVERDUE", "ISO 22301", 3, 1, 2),
    ctl("c4", "Network segmentation", "Card data environment separated from office network", "COMPLIANT", "PCI DSS 4.0", 2, 0, 3),
    ctl("c5", "Laptop disk encryption", "Full-disk encryption on all company laptops", "ISSUE_OPEN", "ISO/IEC 27001:2022", 2, 2, 4),
    ctl("c6", "Vendor security assessment", "Assessment before onboarding critical vendors", "COMPLIANT", "Central Bank rules", 1, 0, 0),
    ctl("c7", "Security awareness training", "Annual training with phishing simulation", "IN_PROGRESS", "ISO/IEC 27001:2022", 1, 0, 1),
  ]),
  "/thirdparty/vendors": page([
    { id: "v1", name: "Cloud hosting provider", description: "IaaS for the customer portal", type: "IT services", contactName: "Account manager", grcContactName: "Rauf Aliyev", dynamicStatus: "ACTIVE", thirdPartyRisksCount: 3 },
    { id: "v2", name: "Card processing service", description: "Card authorisation and settlement", type: "Payments", contactName: "Relationship manager", grcContactName: "Leyla Huseynova", dynamicStatus: "ACTIVE", thirdPartyRisksCount: 2 },
    { id: "v3", name: "Data centre colocation", description: "Primary data centre space and power", type: "Facilities", contactName: "Site manager", grcContactName: "Nigar Karimova", dynamicStatus: "ACTIVE", thirdPartyRisksCount: 1 },
    { id: "v4", name: "Payroll software", description: "HR and payroll SaaS", type: "Software", contactName: "Support desk", grcContactName: "Aysel Mammadova", dynamicStatus: "UNDER_REVIEW", thirdPartyRisksCount: 1 },
    { id: "v5", name: "Office supplies", description: "Stationery and consumables", type: "Goods", contactName: "Sales", grcContactName: "Tural Hasanov", dynamicStatus: "ACTIVE", thirdPartyRisksCount: 0 },
  ]),
  "/compliance/packages": page([
    { id: "p1", name: "ISO/IEC 27001:2022", description: "Information security management", grcContactName: "Rauf Aliyev", dynamicStatus: "ACTIVE", itemsCount: 93 },
    { id: "p2", name: "PCI DSS 4.0", description: "Payment card data security", grcContactName: "Leyla Huseynova", dynamicStatus: "ACTIVE", itemsCount: 64 },
    { id: "p3", name: "Law on Personal Data", description: "Azerbaijan, personal data protection", grcContactName: "Aysel Mammadova", dynamicStatus: "ACTIVE", itemsCount: 24 },
    { id: "p4", name: "ISO 22301", description: "Business continuity management", grcContactName: "Nigar Karimova", dynamicStatus: "DRAFT", itemsCount: 41 },
  ]),
  "/control/policies-standards": page([
    { id: "s1", name: "Information security policy", policyName: "Information security policy", type: "Policy", policyType: "Policy", version: "4", policyVersion: "4", status: "PUBLISHED", dynamicStatus: "CURRENT", publishedDate: "2026-09-01", nextReviewDate: "2027-09-01", reviewsCount: 3 },
    { id: "s2", name: "Access control policy", policyName: "Access control policy", type: "Policy", policyType: "Policy", version: "3", policyVersion: "3", status: "PUBLISHED", dynamicStatus: "REVIEW_DUE", publishedDate: "2025-11-20", nextReviewDate: "2026-11-20", reviewsCount: 2 },
    { id: "s3", name: "Backup standard", policyName: "Backup standard", type: "Standard", policyType: "Standard", version: "2", policyVersion: "2", status: "PUBLISHED", dynamicStatus: "CURRENT", publishedDate: "2026-04-10", nextReviewDate: "2027-04-10", reviewsCount: 1 },
    { id: "s4", name: "Vendor management policy", policyName: "Vendor management policy", type: "Policy", policyType: "Policy", version: "1", policyVersion: "1", status: "DRAFT", dynamicStatus: "DRAFT", publishedDate: null, nextReviewDate: "2027-01-15", reviewsCount: 0 },
  ]),
};
