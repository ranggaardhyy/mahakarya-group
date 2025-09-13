import { useState } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const links = ["Home", "About", "Services", "Contact"];

  return (
    <motion.nav
      className="fixed w-full bg-gray-900 bg-opacity-90 text-white px-8 py-4 flex justify-between items-center z-50"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="text-2xl font-bold">Mahakarya Group</div>
      <div className="hidden md:flex gap-8">
        {links.map((link) => (
          <a key={link} href={`#${link.toLowerCase()}`} className="hover:text-blue-500 transition">
            {link}
          </a>
        ))}
      </div>
      <div className="md:hidden cursor-pointer" onClick={() => setOpen(!open)}>
        ☰
      </div>
      {open && (
        <motion.div
          className="absolute top-full left-0 w-full bg-gray-900 flex flex-col items-center py-4 gap-4 md:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {links.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="hover:text-blue-500 transition" onClick={() => setOpen(false)}>
              {link}
            </a>
          ))}
        </motion.div>
      )}
    </motion.nav>
  );
}
