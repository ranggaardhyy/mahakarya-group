import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-900 text-white px-6 md:px-20">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl font-bold mb-6">About Mahakarya Group</h2>
        <p className="text-lg md:text-xl leading-relaxed">
          Mahakarya Group specializes in providing top-notch electronics repair services and efficient transport solutions. Our mission is to deliver quality and reliability to our clients.
        </p>
      </motion.div>
    </section>
  );
}
