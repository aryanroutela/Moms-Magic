import { motion } from "framer-motion";

const steps = [
  {
    title: "Step 1: Data Collection",
    desc: "ASHA workers collect patient data such as symptoms, vitals, and history using a mobile app.",
  },
  {
    title: "Step 2: Data Processing",
    desc: "The collected data is sent to the backend where it is structured and stored securely.",
  },
  {
    title: "Step 3: AI Analysis",
    desc: "Our AI engine analyzes patterns and predicts potential complications.",
  },
  {
    title: "Step 4: Risk Classification",
    desc: "Patients are categorized into Low, Medium, or High risk based on analysis.",
  },
  {
    title: "Step 5: Smart Alerts",
    desc: "If risk is high, alerts are sent to doctors and nearby hospitals instantly.",
  },
  {
    title: "Step 6: Continuous Monitoring",
    desc: "Patient data is continuously updated to track progress and ensure safety.",
  },
];

export default function HowItWorks() {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>⚙️ How Our System Works</h1>
      <p style={styles.sub}>
        A seamless flow from data collection to life-saving decisions.
      </p>

      <div style={styles.timeline}>
        {steps.map((step, i) => (
          <motion.div
            key={i}
            style={styles.step}
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.2 }}
          >
            <div style={styles.number}>{i + 1}</div>
            <div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "60px 20px" },
  heading: { textAlign: "center", fontSize: "36px" },
  sub: { textAlign: "center", color: "#666", marginBottom: "40px" },
  timeline: { maxWidth: "800px", margin: "auto" },
  step: {
    display: "flex",
    gap: "20px",
    marginBottom: "25px",
    alignItems: "flex-start",
  },
  number: {
    minWidth: "40px",
    height: "40px",
    borderRadius: "50%",
    background: "#ec4899",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
  },
};