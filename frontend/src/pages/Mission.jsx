import { motion } from "framer-motion";

export default function Mission() {
  return (
    <div style={styles.container}>
      
      <motion.h1
        style={styles.heading}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        🌍 Our Mission
      </motion.h1>

      <motion.p
        style={styles.text}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Every year, thousands of mothers in rural areas lose their lives due to
        delayed medical intervention. Our mission is to bridge this gap using
        intelligent technology that predicts risks early and ensures timely care.
      </motion.p>

      <div style={styles.section}>
        <motion.div style={styles.card} whileHover={{ scale: 1.05 }}>
          <h3>🎯 Our Goal</h3>
          <p>Reduce preventable maternal deaths through early detection.</p>
        </motion.div>

        <motion.div style={styles.card} whileHover={{ scale: 1.05 }}>
          <h3>💡 Our Approach</h3>
          <p>Combine AI, Graph Tech, and Blockchain for smarter healthcare.</p>
        </motion.div>

        <motion.div style={styles.card} whileHover={{ scale: 1.05 }}>
          <h3>🌱 Long-Term Vision</h3>
          <p>Build a scalable healthcare network across rural India.</p>
        </motion.div>
      </div>

      <div style={styles.stats}>
        <motion.div style={styles.stat} initial={{ scale: 0 }} animate={{ scale: 1 }}>
          🔻 30% Mortality Reduction
        </motion.div>
        <motion.div style={styles.stat} initial={{ scale: 0 }} animate={{ scale: 1 }}>
          ⚡ Faster Emergency Care
        </motion.div>
        <motion.div style={styles.stat} initial={{ scale: 0 }} animate={{ scale: 1 }}>
          🧠 Data-Driven Decisions
        </motion.div>
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "60px 20px", textAlign: "center" },
  heading: { fontSize: "36px" },
  text: {
    maxWidth: "700px",
    margin: "20px auto",
    color: "#555",
  },
  section: {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
    flexWrap: "wrap",
    marginTop: "40px",
  },
  card: {
    padding: "20px",
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    width: "250px",
  },
  stats: {
    marginTop: "40px",
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap",
  },
  stat: {
    background: "#ec4899",
    color: "#fff",
    padding: "15px 20px",
    borderRadius: "10px",
  },
};