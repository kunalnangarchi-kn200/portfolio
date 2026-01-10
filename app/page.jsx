"use client"; // Next.js App Router ke liye zaroori hai agar aap motion use kar rahe hain

import { motion } from "framer-motion";

// 1. Data arrays ko upar define karna best practice hai
const stats = [
  { value: "20%+", label: "Engagement Growth" },
  { value: "30%+", label: "Social Media Reach" },
  { value: "25%+", label: "Lead Growth" },
  { value: "5+", label: "Industries Served" },
];

const skills = [
  "Digital Marketing & Growth Strategy",
  "B2B Sales & CRM Optimization",
  "SAP MM • Procurement • Vendor Management",
  "Tender Documentation & Compliance",
  "Analytics, Reporting & Process Automation",
  "Client Communication & Stakeholder Management",
];

const experience = [
  {
    role: "Marketing Executive (Offer Department)",
    company: "Tempsens, Udaipur (2025-Present)",
    points: [
      "Streamlining SAP-based quotation and client query processes for faster response times. [cite: 13]",
      "Managing end-to-end tender documentation for large-scale industrial projects. [cite: 13]",
      "Analyzing client specifications to ensure 100% compliance in technical proposals. [cite: 14]",
    ],
  },
  {
    role: "Digital Marketing & Sales Executive",
    company: "Gulshan Infra Projects Pvt. Ltd. (2024-2025)",
    points: [
      "Spearheaded digital campaigns that resulted in a 20% increase in online engagement. [cite: 15]",
      "Grew social media presence by 30% through targeted content and trend analysis. [cite: 16]",
      "Optimized CRM systems to track high-value leads, improving conversion rates significantly. [cite: 17]",
    ],
  },
  {
    role: "B2B Sales Executive",
    company: "IndiaMart, Udaipur (Jan 2024 - Jun 2024)",
    points: [
      "Led a high-performing sales team, achieving a 25% growth in monthly lead generation. [cite: 21]",
      "Expanded the active client base by 10% through strategic networking and cold calling. [cite: 22]",
    ],
  },
  {
    role: "B2B Marketing Executive",
    company: "RADAGAST, Udaipur (Jun 2023 - Oct 2023)",
    points: [
      "Surpassed quarterly sales targets by 15% using an integrated marketing approach. ",
      "Achieved a high client satisfaction rate by ensuring 24-hour query resolution. [cite: 24]",
    ],
  },
  {
    role: "Customer Service Associate",
    company: "Reliance Retail, Udaipur (Jun 2022 - Mar 2023)",
    points: [
      "Improved NPS/CSAT scores by 10% through proactive customer handling. ",
      "Mentored and trained 5+ new hires in product knowledge and communication standards. ",
    ],
  },
];

// 2. Styling objects
const btnPrimary = {
  background: "#38bdf8",
  color: "#020617",
  padding: "14px 26px",
  borderRadius: "12px",
  fontWeight: "700",
  textDecoration: "none",
  display: "inline-block",
};

const btnSecondary = {
  border: "1px solid #38bdf8",
  color: "#38bdf8",
  padding: "14px 26px",
  borderRadius: "12px",
  fontWeight: "700",
  textDecoration: "none",
  display: "inline-block",
};

const card = {
  background: "rgba(255,255,255,0.04)",
  borderRadius: "16px",
  padding: "24px",
  boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
};

const sectionTitle = {
  fontSize: "32px",
  fontWeight: "800",
  marginBottom: "32px",
};

export default function Home() {
  return (
    <main style={{ fontFamily: "Inter, Arial, sans-serif", background: "linear-gradient(135deg,#0f172a,#020617)", color: "#e5e7eb", minHeight: "100vh" }}>
      
      {/* HERO SECTION */}
      <section style={{ maxWidth: "1100px", margin: "0 auto", padding: "80px 20px" }}>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.6 }} 
          style={{ fontSize: "48px", fontWeight: "800", marginBottom: "16px" }}
        >
          Kunal Nagarchi
        </motion.h1>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.1 }} 
          style={{ fontSize: "22px", color: "#38bdf8", marginBottom: "24px" }}
        >
          Digital Marketing • B2B Sales • Operations (SAP MM)
        </motion.h2>
        <p style={{ maxWidth: "720px", fontSize: "18px", lineHeight: "1.6", color: "#cbd5f5" }}>
          Result‑oriented professional helping companies grow through data‑driven digital marketing, high‑performance B2B sales, and SAP‑driven operational excellence.
        </p>
        <div style={{ display: "flex", gap: "16px", marginTop: "32px", flexWrap: "wrap" }}>
          <a href="mailto:kunalnangarchikn123@gmail.com" style={btnPrimary}>Hire</a>
          <a href="https://www.linkedin.com/in/kunal-nagarchi" target="_blank" rel="noopener noreferrer" style={btnSecondary}>LinkedIn</a>
        </div>
      </section>

      {/* STATS SECTION */}
      <section style={{ background: "#020617" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "60px 20px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: "24px" }}>
          {stats.map((s, i) => (
            <div key={i} style={card}>
              <h3 style={{ fontSize: "36px", fontWeight: "800", color: "#38bdf8", margin: "0" }}>{s.value}</h3>
              <p style={{ color: "#cbd5f5", marginTop: "8px" }}>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section style={{ maxWidth: "1100px", margin: "0 auto", padding: "80px 20px" }}>
        <h2 style={sectionTitle}>Core Expertise</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: "24px" }}>
          {skills.map((s, i) => (
            <div key={i} style={card}>{s}</div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section style={{ background: "#020617" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "80px 20px" }}>
          <h2 style={sectionTitle}>Professional Experience</h2>
          {experience.map((e, i) => (
            <div key={i} style={{ ...card, marginBottom: "20px" }}>
              <h3 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "4px" }}>{e.role}</h3>
              <p style={{ color: "#38bdf8", marginBottom: "12px" }}>{e.company}</p>
              <ul style={{ lineHeight: "1.6", color: "#cbd5f5", paddingLeft: "20px" }}>
                {e.points.map((p, j) => <li key={j} style={{ marginBottom: "8px" }}>{p}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ textAlign: "center", padding: "40px 20px", color: "#94a3b8", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
        <p>📧 kunalnangarchikn123@gmail.com | 📍 Udaipur, India</p>
        <p style={{ marginTop: "8px" }}>© {new Date().getFullYear()} Kunal Nagarchi</p>
      </footer>
    </main>
  );
}
