import heroReception from "@/assets/hero-reception.jpg";
import corporateKiosk from "@/assets/corporate-kiosk.jpg";
import apartmentGate from "@/assets/apartment-gate.jpg";
import schoolSecurity from "@/assets/school-security.jpg";
import visitorBadge from "@/assets/visitor-badge.jpg";
import aboutTeam from "@/assets/about-team.jpg";

export const images = {
  heroReception,
  corporateKiosk,
  apartmentGate,
  schoolSecurity,
  visitorBadge,
  aboutTeam,
};

/* ------------------------------------------------------------------
 * Company details — sourced from embassyit.com (Home, About, Contact)
 * ------------------------------------------------------------------ */
export const company = {
  name: "Embassy IT Solutions",
  short: "EITS",
  tagline: "Enhanced IT Services",
  vision:
    "To empower every industry to work smart and achieve better by implementing smart IT solutions and services.",
  address: {
    line1: "#2, 2nd Floor, R.R. Chambers",
    line2: "11th Main (Off Miller's Road), Vasanth Nagar",
    city: "Bengaluru – 560 052, Karnataka, India",
  },
  contactPerson: "Mr. Bhanu",
  hours: "Mon – Sat, 9:35 AM – 6:30 PM",
  primaryPhone: { label: "+91 98863 32347", tel: "+919886332347" },
  phones: [
    { label: "+91 80316 30712", tel: "+918031630712", note: "General" },
    { label: "+91 98863 32347", tel: "+919886332347", note: "General / Sales" },
    { label: "+91 81500 85444", tel: "+918150085444", note: "Sales" },
    { label: "+91 97413 73136", tel: "+919741373136", note: "Tech-support" },
  ],
  emails: [
    { label: "prakash@embassyit.com", note: "General" },
    { label: "sales@embassyit.com", note: "Sales" },
    { label: "helpdesk@embassyit.com", note: "Sales / Support" },
    { label: "shivaram@embassyit.com", note: "Tech-support" },
  ],
  primaryEmail: "sales@embassyit.com",
  whatsapp: "https://api.whatsapp.com/send?phone=919886332347",
  website: "https://embassyit.com/",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7775.440436113076!2d77.5906057!3d12.9897383!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x101a98a606ffccaa!2sRR%20Chambers!5e0!3m2!1sen!2sin!4v1636719823966!5m2!1sen!2sin",
  mapLink: "https://www.google.com/maps/search/?api=1&query=R.R.+Chambers+Vasanth+Nagar+Bengaluru",
  social: {
    facebook: "https://www.facebook.com/EITSallinonesolutions",
    instagram: "https://www.instagram.com/embassyitsolution",
    twitter: "https://x.com/EmbassyITSEO",
    linkedin: "https://www.linkedin.com/company/embassyitsolutions2022/",
    youtube: "https://www.youtube.com/@eits-embassyitsolutions703",
  },
};

/* Official "Our Journey" counters — published on embassyit.com */
export const stats = [
  { value: "01", label: "One Vision" },
  { value: "10+", label: "Years of excellence" },
  { value: "650+", label: "Happy customers" },
  { value: "1200+", label: "Websites & applications" },
];

/* Official "Our Journey" timeline — sourced from embassyit.com/vertical_line.html */
export const milestones = [
  {
    year: "2010",
    text: "Started our journey as a website design and hosting company serving startups and small and medium-scale industries.",
  },
  {
    year: "2012",
    text: "Entered software development by building desktop applications for manufacturing and processing industries.",
  },
  {
    year: "2014",
    text: "Developed customised LAN/web-based ERP software for OEMs, processing industries and sugar industries, along with B2B and B2C e-commerce solutions.",
  },
  {
    year: "2016",
    text: "Developed and deployed smart security systems for the defence sector, corporates, tech parks, research centres and public-sector organisations.",
  },
  {
    year: "2018",
    text: "Expanded into mobile app development, helping businesses move towards mobility with custom mobile applications.",
  },
  {
    year: "2020",
    text: "Building on extensive experience in web applications, internet technologies and system integration, began developing IoT solutions aligned with India's Smart Cities Mission.",
  },
];

export const values = [
  { title: "Micro Solutions", text: "Focused solutions that address the precise need." },
  { title: "Optimal Approach", text: "Practical, efficient ways of solving problems." },
  { title: "Passion for Quality", text: "High standards without compromise." },
  { title: "Service Conscious", text: "Responsive support for every customer." },
  { title: "Timely Deliveries", text: "Commitments delivered on schedule." },
];

/* ------------------------------------------------------------------
 * Products — features kept strictly separate per product page
 * ------------------------------------------------------------------ */
export type ProductId = "corporate" | "apartment" | "school";

export const products = {
  corporate: {
    id: "corporate" as ProductId,
    name: "Corporate Visitor Management System",
    code: "EITS-VMS",
    short: "Corporate VMS",
    image: images.corporateKiosk,
    suitedFor: ["Corporates", "Industries", "Research centres", "Tech parks", "Business centres", "Commercial complexes", "Hospital campuses"],
    summary:
      "A simple, reliable and secure visitor management software for corporates, industries, modern organisations and research centres — and for multi-tenant sites such as tech parks, business centres, commercial complexes and hospital campuses.",
    modules: ["Visitor registration", "Visitor badge printing", "Reporting"],
    advantages: [
      "Better control over unwanted visitors",
      "Faster, more efficient check-in / check-out",
      "Quick and detailed visitor verification",
      "Instant access to relevant visitor information",
      "Storage of photo and biometric information",
      "Material tracking",
    ],
    features: [
      { icon: "FileX", title: "No Pen & Logbook", text: "No pens, logbooks, handwritten entries, carbon copies or tear-off passes." },
      { icon: "Monitor", title: "Smart Security System", text: "User-friendly software to manage, monitor, record and retrieve information whenever required." },
      { icon: "IdCard", title: "Photo ID Visitor Badge", text: "Professional colour or B/W badges with company logo, pass type, visitor photo, accompanying count, host, purpose and authorised signatory." },
      { icon: "Languages", title: "Multi-language", text: "Available in single or dual languages — English, Hindi, Polish, French, Kannada, Telugu and more." },
      { icon: "Timer", title: "Streamlined Check-in/out", text: "Handles high visitor turnover smoothly and cuts registration, sign-in and sign-out time." },
      { icon: "Fingerprint", title: "Biometric Security", text: "Verifies identity, prevents false visitor information and removes human error." },
      { icon: "BellRing", title: "Email & SMS Alerts", text: "Acknowledgement alerts for staff and visitors." },
      { icon: "ScanBarcode", title: "Barcode Scanning", text: "Supports barcode scanner systems for faster processing." },
      { icon: "CalendarCheck", title: "Prior Appointments", text: "Import expected visitor details via registered host email IDs, including reason for visit." },
      { icon: "Repeat", title: "Multi-entry Pass", text: "Single pass with due date for regular visitors such as suppliers, contract staff and maintenance teams." },
      { icon: "Building2", title: "Multi-tenant Ready", text: "Add tenants and their staff/emails so one system serves a whole tech park or business centre." },
      { icon: "PackageCheck", title: "Item Tracking", text: "Alerts on returnable and non-returnable materials at check-in and check-out." },
      { icon: "BarChart3", title: "Information at Your Fingertips", text: "Visitor, staff and material movement by date or date range in a single click." },
      { icon: "Wallet", title: "Cost-effective", text: "Works with your regular computer, printer and stationery — no special hardware required." },
      { icon: "MousePointerClick", title: "Easy to Operate", text: "Desktop-based and user-friendly; minimal computer knowledge is sufficient." },
      { icon: "Settings2", title: "Customisable", text: "Adaptable for events and seminars, hotel lobbies, guest registration and ID card printing." },
    ],
  },
  apartment: {
    id: "apartment" as ProductId,
    name: "Apartment Visitor Management System",
    code: "C-Gate",
    short: "Apartment VMS",
    image: images.apartmentGate,
    suitedFor: ["Residential complexes", "Gated communities", "Business complexes", "Multi-tenant business centres", "IT parks", "Commercial-cum-residential complexes"],
    summary:
      "“C-Gate” (Community Gate) is an advanced visitor management system built for the security needs of apartments and gated communities — giving every home the individual security it deserves, beyond guards, CCTV and boom barriers.",
    modules: [
      {
        title: "Gate Module",
        audience: "For security guards at the gate",
        text: "Finding consistently reliable guards is hard — contractors often change or relocate them. C-Gate is simple, secure and reliable enough to be operated by any security guard.",
      },
      {
        title: "Residents Module",
        audience: "For flat owners and family members",
        text: "Track visitors to your home from wherever you are. Accept or reject walk-in visitor requests, and pre-inform the gate about expected guests for a smooth entry and exit.",
      },
      {
        title: "RWA Module",
        audience: "For Resident Welfare Association administrators",
        text: "A PC/mobile web application to manage and monitor all VMS activity, along with Association and Guard Patrolling Management.",
      },
    ],
    rwaBenefits: [
      "Administer, manage and monitor the application from anywhere",
      "Import resident information and authorise residents to use the VMS app",
      "Add, edit or delete resident information as required",
      "Create and update security guard login accounts",
      "Real-time dashboard of visitor traffic and movement",
      "Issue periodic (multi-day) passes for admin staff, housekeeping and regular visitors — valid multiple times a day",
      "Block visitors by visitor mobile number or flat number",
      "Manage association and security guard patrolling activities",
      "Receive daily, weekly or monthly reports automatically by email",
      "View, save and print MIS reports",
    ],
    platforms: ["Windows-based", "Web-based"],
  },
  school: {
    id: "school" as ProductId,
    name: "School Visitor Management System",
    code: "School VMS",
    short: "School VMS",
    image: images.schoolSecurity,
    suitedFor: ["Schools", "Colleges", "Institutes", "Boarding / hostel campuses"],
    summary:
      "Keeping track of visitors, parents and guardians who enter the campus — along with staff, workers, housekeeping and suppliers — is a real challenge. Our School VMS streamlines this with visitor passes, biometrics and a smart camera, relieving the stress on management and administrative teams.",
    note: "Runs on a standard computer or a touch-screen kiosk, with a regular or dedicated printer of your choice for visitor passes.",
    features: [
      { icon: "ShieldCheck", text: "Secure admin module to manage student and parent profiles" },
      { icon: "Fingerprint", text: "Biometric with photo enrolment to identify registered parents and guardians" },
      { icon: "IdCard", text: "Visitor pass with parent/guardian photo and student photo for better identification" },
      { icon: "Printer", text: "Print passes on a regular inkjet / LaserJet or printer of your choice" },
      { icon: "BellRing", text: "Email and SMS alerts to parents / centre head on student check-in and check-out" },
      { icon: "Users", text: "Manage and monitor regular visitors to the admin block and management team" },
      { icon: "Search", text: "Find repeat visitors by fingerprint scan or mobile number" },
      { icon: "UserCog", text: "Create VMS operators to track visitor traffic per operator or security staff" },
      { icon: "CalendarRange", text: "Multi-day / vacation passes for boarding and hostel students" },
      { icon: "Hash", text: "Search student information by school ID" },
      { icon: "PackageCheck", text: "Track items carried and deposited by students, parents, guardians and visitors" },
      { icon: "MessageSquare", text: "Send or broadcast SMS alerts and messages to registered parents and students" },
      { icon: "Clock", text: "Time-bar (overstay) alerts to parents, guardians or visitors still on campus" },
      { icon: "Siren", text: "One-click emergency broadcast to students, parents, guardians, visitors and staff" },
      { icon: "Mail", text: "Record postal, courier and letter IN/OUT entries" },
      { icon: "FileSpreadsheet", text: "Consolidated and date-range admin reports, exportable to Excel and PDF" },
    ],
  },
};

export const productList = [products.corporate, products.apartment, products.school];
