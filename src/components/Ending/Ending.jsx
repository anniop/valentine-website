import { motion } from "framer-motion";

export default function Ending() {
  return (
    <section>
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          Distance means so little  
          when someone means so much 💗
        </motion.h2>

        <motion.p
          style={{ marginTop: "30px", fontSize: "18px", lineHeight: "1.8" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          viewport={{ once: true }}
        >
          I can’t wait for the day  
          I don’t have to say goodnight through a screen.
        </motion.p>

        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          style={{
            fontSize: "40px",
            marginTop: "40px",
          }}
        >
          💖
        </motion.div>
      </div>
    </section>
  );
}
