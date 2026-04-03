import { motion } from "framer-motion";

const features = [
  {
    title: "Connected Patient Graph",
    desc: "All patient records are linked using graph technology, enabling doctors to view relationships between symptoms, history, and outcomes.",
    extra: "This helps identify hidden risk patterns that traditional systems miss.",
  },
  {
    title: "AI Risk Prediction",
    desc: "Our AI model analyzes symptoms, vitals, and historical data to predict pregnancy risk levels.",
    extra: "Patients are classified into Low, Medium, and High risk for early intervention.",
  },
  {
    title: "Real-Time Emergency Alerts",
    desc: "High-risk patients trigger instant alerts to nearby hospitals and doctors.",
    extra: "This reduces delay in treatment and increases survival chances.",
  },
  {
    title: "Blockchain Security",
    desc: "Patient data is stored securely using blockchain to prevent tampering.",
    extra: "Ensures trust, transparency, and data integrity across the system.",
  },
];

export default function Features() {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>🚀 Powerful Features</h1>
      <p style={styles.sub}>
        Built to solve real-world healthcare challenges in rural areas.
      </p>

      <div style={styles.grid}>
        {features.map((f, i) => (
          <motion.div
            key={i}
            style={styles.card}
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            whileHover={{ scale: 1.05 }}
          >
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
            <p style={styles.extra}>{f.extra}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "60px 20px", textAlign: "center" },
  heading: { fontSize: "36px" },
  sub: { color: "#666", marginBottom: "40px" },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "25px",
  },
  card: {
    padding: "25px",
    borderRadius: "15px",
    background: "#fff",
    boxShadow: "0 15px 35px rgba(0,0,0,0.1)",
    textAlign: "left",
  },
  extra: {
    marginTop: "10px",
    color: "#777",
    fontSize: "14px",
  },
};