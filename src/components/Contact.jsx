import { motion } from "framer-motion";
import instagram from "../assets/instagram.jpeg";

export default function Contact() {
  const socials = [
    {
      name: "Instagram 1",
      img: instagram,
      link: "https://www.instagram.com/akun1",
    },
    {
      name: "Instagram 2",
      img: instagram,
      link: "https://www.instagram.com/akun2",
    },
  ];

  return (
    <section id="contact" className="py-20 bg-gray-900 text-white px-6 md:px-20">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl font-bold mb-6">Sosmed</h2>
        <p className="mb-6">Reach out to us for inquiries or service requests.</p>
      </motion.div>

      <div className="flex flex-col md:flex-row justify-center gap-8">
        {socials.map((social, i) => (
          <motion.div
            key={i}
            className="bg-gray-800 p-6 rounded-xl flex items-center w-full md:w-80 justify-between shadow-lg"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.2 }}
          >
            {/* Foto sosial media */}
            <img src={social.img} alt={social.name} className="w-16 h-16 rounded-full object-cover" />
            {/* Button arahkan ke Instagram */}
            <a
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-pink-500 hover:bg-pink-600 text-white font-semibold py-2 px-4 rounded-full transition-colors duration-300"
            >
              Visit
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
