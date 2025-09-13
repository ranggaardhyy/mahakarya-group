import { motion } from "framer-motion";
import heroImage from "../assets/hero-bg.jpeg"; // ganti dengan gambar kamu

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center text-center text-white"
    >
      <img
        src={heroImage}
        alt="Hero Background"
        className="absolute inset-0 w-full h-full object-cover brightness-50"
      />
      <motion.div
        className="relative z-10 px-4"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-5xl md:text-6xl font-bold mb-4">Mahakarya Group</h1>
        <p className="text-xl md:text-2xl mb-6">
          Excellence in Electronics Service & Reliable Transport Solutions
        </p>
        <a
          href="#contact"
          className="bg-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-500 transition"
        >
          Contact Us
        </a>
      </motion.div>
    </section>
  );
}
