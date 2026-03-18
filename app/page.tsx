import React from "react";

export default function ChamaMotorsPage() {
  const galleryImages = [
    {
      src: "/images/chama1.jpg",
      title: "Custom Three-Wheeler Finish",
      text: "Premium detailing, styling, and finished presentation for customer builds.",
    },
    {
      src: "/images/chama2.jpg",
      title: "Front Rebuild & Styling",
      text: "Strong visual finishing, front-end repair, and custom presentation work.",
    },
    {
      src: "/images/chama3.jpg",
      title: "Creative Custom Design",
      text: "Unique customer-focused design work for standout three-wheeler builds.",
    },
    {
      src: "/images/chama4.jpg",
      title: "Rear Body Restoration",
      text: "Clean body finishing, repair quality, and custom rear-side presentation.",
    },
    {
      src: "/images/chama6.jpg",
      title: "Full Side Profile Work",
      text: "Three-wheeler body shaping, fitting, and polished final build quality.",
    },
    {
      src: "/images/chama7.jpg",
      title: "Color & Detail Finish",
      text: "Sharp finishing, paintwork quality, and detail-focused presentation.",
    },
    {
      src: "/images/chama8.jpg",
      title: "Specialist Three-Wheeler Build",
      text: "Complete work tailored for three-wheelers only, built with care and skill.",
    },
    {
      src: "/images/chama9.jpg",
      title: "Body Preparation Stage",
      text: "Rebuilding and paint-prep work showing the process behind the final result.",
    },
  ];

  const services = [
    {
      title: "Mechanical Repairs",
      description:
        "Three-wheeler engine diagnostics, tuning, brake repairs, suspension work, and complete mechanical repairs for tuk-tuks and commercial threewheelers.",
      emoji: "🔧",
    },
    {
      title: "Spare Parts & Accessories",
      description:
        "Three-wheeler spare parts, batteries, oils, filters, tyres, lights, and essential accessories chosen for reliability and daily use.",
      emoji: "⚙️",
    },
    {
      title: "Fast Service Support",
      description:
        "Fast turnaround, honest advice, and dependable workmanship to keep every three-wheeler road-ready and earning.",
      emoji: "🚗",
    },
  ];

  const highlights = [
    "Experienced garage team",
    "Quality spare parts",
    "Fair pricing",
    "Fast service support",
  ];

  const stats = [
    { label: "Followers", value: "60K+" },
    { label: "Location", value: "Ganemulla" },
    { label: "Status", value: "Always Open" },
    { label: "Trust", value: "Local Brand" },
  ];

  const features = [
    {
      title: "Three-Wheeler Tinkering",
      text: "Body tinkering, fitting work, adjustments, and repair solutions tailored specifically for three-wheelers.",
    },
    {
      title: "Engine Repairs & Rebuilding",
      text: "Engine repairs, full rebuilding, part replacement, and performance restoration for worn or damaged three-wheeler engines.",
    },
    {
      title: "Complete Three-Wheeler Garage Care",
      text: "From small fixes to major garage work, Chama Motors Three-Wheeler Garage handles nearly every service needed for three-wheelers.",
    },
  ];

  return (
    <main style={styles.page}>
      <section style={styles.heroSection}>
        <div style={styles.overlay} />
        <div style={styles.container}>
          <div style={styles.topBar}>
            <div style={styles.brandWrap}>
              <div style={styles.logoBox}>CM</div>
              <div>
                <p style={styles.brandTitle}>Chama Motors</p>
                <p style={styles.brandSubtitle}>Tinkering, Engine Repairs & Rebuilding for Three-Wheelers</p>
              </div>
            </div>
            <div style={styles.badgeRow}>
              <span style={styles.greenBadge}>Always Open</span>
              <span style={styles.darkBadge}>Ganemulla, Sri Lanka</span>
            </div>
          </div>

          <div style={styles.heroGrid}>
            <div>
              <div style={styles.smallBadge}>Premium Automotive Brand Experience</div>
              <h1 style={styles.heroTitle}>
                Specialized three-wheeler tinkering, engine repairs, rebuilding, and complete local service.
              </h1>
              <p style={styles.heroText}>
                Chama Motors deserves a powerful online presence. This modern design now positions your business as a dedicated three-wheeler specialist for tinkering, engine repairs, rebuilding, and full garage support, while making it easier for customers to contact you and explore your services.
              </p>

              <div style={styles.buttonRow}>
                <a href="#services" style={styles.primaryButton}>Explore Services</a>
                <a href="#contact" style={styles.secondaryButton}>Contact Us</a>
              </div>

              <div style={styles.highlightGrid}>
                {highlights.map((item) => (
                  <div key={item} style={styles.highlightCard}>
                    <span style={styles.checkIcon}>✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={styles.dashboardCard}>
              <div style={styles.dashboardHeader}>
                <div>
                  <p style={styles.dashboardMini}>Chama Motors</p>
                  <h2 style={styles.dashboardTitle}>Garage Dashboard</h2>
                </div>
                <div style={styles.openNow}>Open Now</div>
              </div>

              <div style={styles.statsList}>
                {stats.map((item) => (
                  <div key={item.label} style={styles.statRow}>
                    <span style={styles.statLabel}>{item.label}</span>
                    <span style={styles.statValue}>{item.value}</span>
                  </div>
                ))}
              </div>

              <div style={styles.promiseBox}>
                <p style={styles.promiseTitle}>Customer Promise</p>
                <p style={styles.promiseText}>
                  Quality work, dependable parts, fair pricing, and service customers can trust.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" style={styles.section}>
        <div style={styles.container}>
          <p style={styles.sectionLabel}>SERVICES</p>
          <h2 style={styles.sectionTitle}>
            Three-wheeler expertise and trusted garage support in one place.
          </h2>
          <p style={styles.sectionText}>
            Present Chama Motors as a serious three-wheeler specialist with clear, premium service sections built around your real expertise.
          </p>

          <div style={styles.cardGrid3}>
            {services.map((service) => (
              <div key={service.title} style={styles.serviceCard}>
                <div style={styles.serviceIcon}>{service.emoji}</div>
                <h3 style={styles.cardTitle}>{service.title}</h3>
                <p style={styles.cardText}>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={styles.sectionAlt}>
        <div style={styles.container}>
          <div style={styles.whyBox}>
            <div>
              <p style={styles.sectionLabel}>WHY CHOOSE US</p>
              <h3 style={styles.sectionTitle}>Built for drivers, families, and local businesses.</h3>
              <p style={styles.sectionText}>
                This design gives Chama Motors a cleaner, more premium identity instead of looking like a basic garage page.
              </p>
            </div>

            <div style={styles.reasonGrid}>
              <div style={styles.reasonCard}>Dedicated only for three-wheelers</div>
              <div style={styles.reasonCard}>Tinkering, repairs, and rebuilding in one place</div>
              <div style={styles.reasonCard}>Built for drivers who depend on daily income</div>
              <div style={styles.reasonCard}>Trusted local experience for tuk-tuk owners</div>
            </div>
          </div>
        </div>
      </section>

      <section style={styles.section}>
        <div style={styles.container}>
          <div style={styles.cardGrid3}>
            {features.map((item) => (
              <div key={item.title} style={styles.featureCard}>
                <h3 style={styles.cardTitle}>{item.title}</h3>
                <p style={styles.cardText}>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={styles.section}>
        <div style={styles.container}>
          <p style={styles.sectionLabel}>OUR WORK</p>
          <h2 style={styles.sectionTitle}>Real three-wheeler projects from Chama Motors.</h2>
          <p style={styles.sectionText}>
            This gallery makes your website feel real, premium, and trustworthy. It shows customers that Chama Motors does actual three-wheeler tinkering, rebuilding, styling, and finishing work.
          </p>

          <div style={styles.galleryGrid}>
            {galleryImages.map((image) => (
              <div key={image.src} style={styles.galleryCard}>
                <img src={image.src} alt={image.title} style={styles.galleryImage} />
                <div style={styles.galleryContent}>
                  <h3 style={styles.galleryTitle}>{image.title}</h3>
                  <p style={styles.galleryText}>{image.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" style={styles.section}>
        <div style={styles.container}>
          <div style={styles.contactBox}>
            <div>
              <p style={styles.sectionLabel}>CONTACT</p>
              <h2 style={styles.sectionTitle}>Make it easy for customers to call, visit, and trust your business.</h2>
              <p style={styles.sectionText}>
                I used the real details visible in your Facebook page screenshot, so this version already feels closer to your actual business.
              </p>
            </div>

            <div style={styles.contactGrid}>
              <div style={styles.contactCard}>
                <p style={styles.contactLabel}>Phone</p>
                <p style={styles.contactValue}>072 361 0426</p>
              </div>
              <div style={styles.contactCard}>
                <p style={styles.contactLabel}>Email</p>
                <p style={styles.contactValue}>chamodpriyadarshana20@gmail.com</p>
              </div>
              <div style={styles.contactCard}>
                <p style={styles.contactLabel}>Location</p>
                <p style={styles.contactValue}>Ganemulla, Sri Lanka</p>
              </div>
              <div style={styles.contactCard}>
                <p style={styles.contactLabel}>Hours</p>
                <p style={styles.contactValue}>Always Open</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  page: {
    minHeight: "100vh",
    background: "#070b14",
    color: "white",
    fontFamily: "Arial, sans-serif",
  },
  heroSection: {
    position: "relative",
    overflow: "hidden",
    borderBottom: "1px solid rgba(255,255,255,0.08)",
    background: "linear-gradient(135deg, #111827 0%, #0b1220 60%, #1f2937 100%)",
  },
  overlay: {
    position: "absolute",
    inset: 0,
    background: "radial-gradient(circle at top left, rgba(249,115,22,0.22), transparent 25%), radial-gradient(circle at bottom right, rgba(220,38,38,0.18), transparent 28%)",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 24px",
    position: "relative",
    zIndex: 1,
  },
  topBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "16px",
    flexWrap: "wrap",
    padding: "32px 0 12px",
  },
  brandWrap: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  logoBox: {
    width: "52px",
    height: "52px",
    borderRadius: "16px",
    background: "linear-gradient(135deg, #f97316, #dc2626)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 800,
    color: "#111827",
  },
  brandTitle: {
    margin: 0,
    fontSize: "20px",
    fontWeight: 700,
  },
  brandSubtitle: {
    margin: "4px 0 0",
    color: "#cbd5e1",
    fontSize: "14px",
  },
  badgeRow: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
  },
  greenBadge: {
    padding: "8px 14px",
    borderRadius: "999px",
    background: "rgba(16,185,129,0.15)",
    color: "#86efac",
    border: "1px solid rgba(16,185,129,0.25)",
    fontSize: "14px",
  },
  darkBadge: {
    padding: "8px 14px",
    borderRadius: "999px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    fontSize: "14px",
  },
  heroGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "40px",
    alignItems: "center",
    padding: "48px 0 72px",
  },
  smallBadge: {
    display: "inline-block",
    padding: "10px 16px",
    borderRadius: "999px",
    background: "rgba(249,115,22,0.12)",
    border: "1px solid rgba(249,115,22,0.25)",
    color: "#fdba74",
    fontSize: "14px",
    marginBottom: "20px",
  },
  heroTitle: {
    fontSize: "clamp(38px, 6vw, 68px)",
    lineHeight: 1.05,
    fontWeight: 900,
    margin: 0,
  },
  heroText: {
    marginTop: "20px",
    color: "#cbd5e1",
    fontSize: "18px",
    lineHeight: 1.8,
    maxWidth: "760px",
  },
  buttonRow: {
    display: "flex",
    gap: "14px",
    flexWrap: "wrap",
    marginTop: "32px",
  },
  primaryButton: {
    textDecoration: "none",
    background: "#f97316",
    color: "#111827",
    padding: "14px 24px",
    borderRadius: "18px",
    fontWeight: 700,
  },
  secondaryButton: {
    textDecoration: "none",
    background: "rgba(255,255,255,0.05)",
    color: "white",
    padding: "14px 24px",
    borderRadius: "18px",
    fontWeight: 700,
    border: "1px solid rgba(255,255,255,0.12)",
  },
  highlightGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
    gap: "12px",
    marginTop: "32px",
  },
  highlightCard: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "18px",
    padding: "16px",
    color: "#e2e8f0",
  },
  checkIcon: {
    color: "#fb923c",
    fontWeight: 700,
  },
  dashboardCard: {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "32px",
    overflow: "hidden",
    boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
  },
  dashboardHeader: {
    background: "linear-gradient(90deg, #f97316, #dc2626)",
    color: "#111827",
    padding: "24px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "12px",
    flexWrap: "wrap",
  },
  dashboardMini: {
    margin: 0,
    fontSize: "13px",
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.12em",
  },
  dashboardTitle: {
    margin: "8px 0 0",
    fontSize: "32px",
    fontWeight: 900,
  },
  openNow: {
    padding: "10px 16px",
    borderRadius: "999px",
    background: "rgba(0,0,0,0.12)",
    fontWeight: 700,
  },
  statsList: {
    padding: "24px",
    display: "grid",
    gap: "12px",
  },
  statRow: {
    display: "flex",
    justifyContent: "space-between",
    gap: "12px",
    alignItems: "center",
    padding: "16px",
    borderRadius: "18px",
    background: "#0d1322",
    border: "1px solid rgba(255,255,255,0.08)",
  },
  statLabel: {
    color: "#94a3b8",
  },
  statValue: {
    fontWeight: 800,
    fontSize: "18px",
  },
  promiseBox: {
    margin: "0 24px 24px",
    padding: "18px",
    borderRadius: "20px",
    background: "rgba(16,185,129,0.12)",
    border: "1px solid rgba(16,185,129,0.2)",
  },
  promiseTitle: {
    margin: 0,
    color: "#86efac",
    fontWeight: 700,
  },
  promiseText: {
    margin: "8px 0 0",
    color: "#e2e8f0",
    lineHeight: 1.8,
  },
  section: {
    padding: "80px 0",
  },
  sectionAlt: {
    padding: "0 0 40px",
  },
  sectionLabel: {
    margin: 0,
    color: "#fdba74",
    fontSize: "13px",
    fontWeight: 700,
    letterSpacing: "0.24em",
  },
  sectionTitle: {
    margin: "12px 0 0",
    fontSize: "clamp(30px, 4vw, 46px)",
    lineHeight: 1.15,
    fontWeight: 900,
  },
  sectionText: {
    marginTop: "16px",
    color: "#cbd5e1",
    lineHeight: 1.8,
    maxWidth: "800px",
    fontSize: "17px",
  },
  cardGrid3: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "24px",
    marginTop: "36px",
  },
  serviceCard: {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "28px",
    padding: "28px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
  },
  serviceIcon: {
    fontSize: "36px",
  },
  cardTitle: {
    margin: "18px 0 0",
    fontSize: "26px",
    fontWeight: 800,
  },
  cardText: {
    marginTop: "12px",
    color: "#cbd5e1",
    lineHeight: 1.8,
    fontSize: "16px",
  },
  whyBox: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "24px",
    borderRadius: "32px",
    background: "linear-gradient(90deg, rgba(249,115,22,0.12), rgba(220,38,38,0.08))",
    border: "1px solid rgba(255,255,255,0.08)",
    padding: "32px",
  },
  reasonGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "16px",
  },
  reasonCard: {
    background: "rgba(0,0,0,0.18)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "20px",
    padding: "18px",
    color: "#e2e8f0",
    lineHeight: 1.7,
  },
  featureCard: {
    background: "#0b1120",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "28px",
    padding: "28px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
  },
  galleryGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "22px",
    marginTop: "36px",
  },
  galleryCard: {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "24px",
    overflow: "hidden",
    boxShadow: "0 12px 30px rgba(0,0,0,0.25)",
  },
  galleryImage: {
    width: "100%",
    height: "300px",
    objectFit: "cover",
    display: "block",
  },
  galleryContent: {
    padding: "18px",
  },
  galleryTitle: {
    margin: 0,
    fontSize: "22px",
    fontWeight: 800,
    lineHeight: 1.3,
  },
  galleryText: {
    marginTop: "10px",
    color: "#cbd5e1",
    lineHeight: 1.7,
    fontSize: "15px",
  },
  contactBox: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "28px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "32px",
    padding: "32px",
    boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
  },
  contactGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "16px",
  },
  contactCard: {
    background: "#0c1220",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "20px",
    padding: "20px",
  },
  contactLabel: {
    margin: 0,
    color: "#94a3b8",
    fontSize: "14px",
  },
  contactValue: {
    margin: "8px 0 0",
    fontWeight: 700,
    fontSize: "18px",
    lineHeight: 1.6,
    wordBreak: "break-word",
  },
};
