import { motion } from "framer-motion";
import electronicsImg from "../assets/bidang-servis.jpeg";
import transportImg from "../assets/bidang-ekspedisi.jpeg";

export default function Services() {
  const services = [
    {
      title: "Electronics Service",
      img: electronicsImg,
      desc: "Repair and maintain your electronics with precision and care.",
      whatsapp: "https://wa.me/6281234567890?text=Hi%20Mahakarya%20Group,%20I%20want%20to%20order%20Electronics%20Service"
    },
    {
      title: "Transport & Logistics",
      img: transportImg,
      desc: "Fast, reliable, and secure transportation solutions.",
      whatsapp: "https://wa.me/6281234567890?text=Hi%20Mahakarya%20Group,%20I%20want%20to%20order%20Transport%20Service"
    },
  ];

  return (
    <section id="services" className="py-20 bg-gray-800 text-white px-6 md:px-20 text-center">
      <h2 className="text-4xl font-bold mb-16">Our Services</h2>
      <div className="flex flex-col md:flex-row justify-center gap-12">
        {services.map((service, i) => (
          <motion.div
            key={i}
            className="bg-gray-900 p-8 rounded-2xl shadow-xl w-full md:w-96 flex flex-col items-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.3 }}
          >
            {/* Gambar besar */}
            <img
              src={service.img}
              alt={service.title}
              className="w-64 h-64 object-cover rounded-xl mb-6"
            />
            <h3 className="text-3xl font-semibold mb-4">{service.title}</h3>
            <p className="mb-6">{service.desc}</p>
            {/* Button WhatsApp */}
            <a
              href={service.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-full transition-colors duration-300"
            >
              Order Now
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
