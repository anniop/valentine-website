import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section>
      <div className="container">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Happy Valentine’s Day 💗
        </motion.h1>

        <motion.p
          style={{ marginTop: "20px", fontSize: "18px" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          Even though miles keep us apart,
          you are always right here in my heart.
        </motion.p>
      </div>
    </section>
  );
}
