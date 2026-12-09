import { Scale, FileText, ShieldCheck, Gavel, Receipt, RefreshCcw, ClipboardCheck, BookCheck, Landmark, Search, Briefcase, Building2, Calculator, Percent, TrendingUp, Globe2, HardHat, HeartPulse, ShoppingBag, Factory, Cpu, Rocket, User, type LucideIcon } from "lucide-react";

// ===== EDIT YOUR DETAILS HERE (all placeholders below must be replaced) =====
export const site = {
  name: "S. K. Neharkar Co.",
  tagline: "Tax Consultant and Financial Advisor",
  description: "S. K. Neharkar Co. is a Pune-based tax consultancy offering income tax, GST, TDS, accounting, ROC compliance support and business advisory services.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000", // Set NEXT_PUBLIC_SITE_URL before deployment
  phone: "+91 85300 00515",
  whatsapp: "918530000515", // country code + number, no + or spaces
  email: "s.k.neharkar.consultant@gmail.com",
  address: "D-307, Avenir Society, Near Uttkarsha School, Singhad Road, Pune, Maharashtra 411041, India",
  hours: "Monday to Saturday, 10:00 am to 7:00 pm",
  social: { linkedin: "", facebook: "", instagram: "" },
};

export type Service = { title: string; icon: LucideIcon; group: string; desc: string };
export const services: Service[] = [
  { title: "Income Tax Advisory and Consultancy", icon: Scale, group: "Taxation", desc: "Tax planning under the Income-tax Act, 1961 for individuals, HUFs, firms and companies, including choice of tax regime, capital gains and deductions under Chapter VI-A." },
  { title: "Income Tax Return Filing", icon: FileText, group: "Taxation", desc: "Preparation and e-filing of income tax returns, reconciliation with Form 26AS and AIS, advance tax computation and help with notices on processing of returns." },
  { title: "Income Tax Scrutiny and Assessment", icon: Search, group: "Taxation", desc: "Help in preparing replies and documentation for scrutiny, reassessment and faceless assessment proceedings, and in attending them as an authorised representative where the law permits." },
  { title: "Income Tax Appeals and Rectification", icon: Gavel, group: "Taxation", desc: "Drafting of appeals before the CIT(Appeals), applications for rectification under Section 154 and requests for stay of demand." },
  { title: "GST Registration and Compliance", icon: ShieldCheck, group: "GST", desc: "GST registration, amendments, composition scheme advice, e-invoicing and e-way bill applicability, and periodic compliance under the CGST Act, 2017." },
  { title: "GST Return Filing and Reconciliation", icon: RefreshCcw, group: "GST", desc: "Filing of GSTR-1, GSTR-3B and annual returns, and reconciliation of books with GSTR-2B for input tax credit under Section 16." },
  { title: "GST Advisory and Notice Support", icon: ClipboardCheck, group: "GST", desc: "Advice on classification, place of supply and ITC eligibility, and help with preparing replies to GST notices and departmental queries." },
  { title: "Tax Audit Preparation (Section 44AB)", icon: BookCheck, group: "Audit support", desc: "Preparing books, schedules and data so your tax audit runs smoothly. The audit report and certification are issued only by a practising Chartered Accountant, as the law requires." },
  { title: "Audit Preparation and Coordination", icon: Landmark, group: "Audit support", desc: "Getting accounts, reconciliations and records ready for statutory audit of companies and LLPs, and coordinating queries with your auditor. We do not carry out audits ourselves." },
  { title: "Company Incorporation and ROC Compliance Support", icon: Building2, group: "Corporate compliance", desc: "Assistance with incorporation formalities and annual ROC filings such as AOC-4, MGT-7 and DIR-3 KYC. Where a filing needs certification by a practising professional, it is done by that professional." },
  { title: "Accounting and Bookkeeping", icon: Calculator, group: "Corporate compliance", desc: "Maintenance of books of accounts, bank reconciliation, preparation of financial statements and MIS reports." },
  { title: "TDS and TCS Compliance", icon: Percent, group: "Taxation", desc: "Deduction and collection of tax at source, quarterly statements in Forms 24Q, 26Q and 27Q, TRACES corrections and issue of Forms 16 and 16A." },
  { title: "Financial Planning and Business Advisory", icon: TrendingUp, group: "Advisory", desc: "Tax-aware budgeting, cash flow planning, project reports for bank finance and structuring advice. We do not give investment advice on securities." },
  { title: "NRI Taxation and DTAA Advisory", icon: Globe2, group: "Taxation", desc: "Residential status, taxation of Indian income, Form 15CA preparation and relief under Double Taxation Avoidance Agreements. A Form 15CB certificate, where needed, is issued by a Chartered Accountant." },
];

export const industries = [
  { title: "Real Estate and Construction", icon: HardHat, desc: "Project accounting, GST on works contracts and real estate, and RERA-related compliance." },
  { title: "Healthcare and Hospitals", icon: HeartPulse, desc: "Compliance support for clinics, hospitals, diagnostic centres and medical professionals." },
  { title: "Retail and Trading", icon: ShoppingBag, desc: "Inventory-linked accounting, GST reconciliation and TDS compliance for traders and retailers." },
  { title: "Manufacturing", icon: Factory, desc: "Cost records, ITC management, audit preparation and compliance coordination for manufacturing units." },
  { title: "Information Technology", icon: Cpu, desc: "Export of services, GST on IT services, transfer of funds and professional tax matters." },
  { title: "Startups and New Businesses", icon: Rocket, desc: "Entity selection, incorporation, bookkeeping set-up and statutory compliance from day one." },
  { title: "Professionals and Individuals", icon: User, desc: "Tax planning, return filing and advisory for doctors, consultants, salaried persons and investors." },
];
