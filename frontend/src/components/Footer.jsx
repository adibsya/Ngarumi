import React from "react";
import { motion } from "framer-motion";
import { fadeIn, staggerContainer } from "../utils/motion";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: "Facebook", icon: "/icons/facebook.svg", url: "#" },
    { name: "Instagram", icon: "/icons/instagram.svg", url: "#" },
    { name: "Twitter", icon: "/icons/twitter.svg", url: "#" },
    { name: "LinkedIn", icon: "/icons/linkedin.svg", url: "#" },
  ];

  const quickLinks = [
    { name: "Beranda", url: "#home" },
    { name: "Layanan", url: "#layanan" },
    { name: "Proses", url: "#proses" },
    { name: "Harga", url: "#harga" },
    { name: "Kontak", url: "#kontak" },
  ];

  const layananLinks = [
    { name: "Website Company Profile", url: "#layanan" },
    { name: "Website E-Commerce", url: "#layanan" },
    { name: "Website Sekolah", url: "#layanan" },
    { name: "Web App Custom", url: "#layanan" },
  ];

  return (
    <motion.footer
      className="bg-slate-50 py-16 border-t border-slate-100"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      variants={fadeIn("up", 0.2)}
    >
      <motion.div
        className="container mx-auto px-4 md:px-6"
        variants={staggerContainer(0.1, 0.1)}
      >
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <motion.div
            variants={fadeIn("right", 0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <motion.img
              src="/logo-dark.svg"
              alt="NgarumiSoft"
              className="h-9 mb-5"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
            />
            <motion.p
              className="text-slate-600 mb-6"
              variants={fadeIn("up", 0.2)}
            >
              Solusi digital terbaik untuk kebutuhan website bisnis Anda. Kami
              hadir untuk membantu Anda tumbuh di era digital.
            </motion.p>
            <motion.div
              className="flex space-x-3"
              variants={staggerContainer(0.1, 0.1)}
            >
              {socialLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.url}
                  className="w-9 h-9 rounded-lg bg-white shadow-sm border border-slate-100 flex items-center justify-center hover:border-primary hover:shadow-md transition-all"
                  aria-label={link.name}
                  variants={fadeIn("up", 0.1 * index)}
                  whileHover={{
                    scale: 1.1,
                    borderColor: "#673de6",
                    boxShadow:
                      "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
                  }}
                  whileTap={{ scale: 0.9 }}
                >
                  <motion.img
                    src={link.icon}
                    alt={link.name}
                    className="w-5 h-5"
                    whileHover={{ rotate: 5 }}
                  />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            className="md:ml-8"
            variants={fadeIn("up", 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <motion.h4
              className="text-lg font-semibold mb-5 text-slate-800"
              variants={fadeIn("up", 0.1)}
            >
              Menu
            </motion.h4>
            <motion.ul
              className="space-y-3"
              variants={staggerContainer(0.05, 0.05)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              {quickLinks.map((link, index) => (
                <motion.li key={index} variants={fadeIn("left", 0.05 * index)}>
                  <motion.a
                    href={link.url}
                    className="text-slate-600 hover:text-primary transition-colors"
                    whileHover={{ x: 5, color: "#673de6" }}
                    transition={{ duration: 0.2 }}
                  >
                    {link.name}
                  </motion.a>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          <motion.div
            variants={fadeIn("up", 0.3)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <motion.h4
              className="text-lg font-semibold mb-5 text-slate-800"
              variants={fadeIn("up", 0.1)}
            >
              Layanan
            </motion.h4>
            <motion.ul
              className="space-y-3"
              variants={staggerContainer(0.05, 0.05)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              {layananLinks.map((link, index) => (
                <motion.li key={index} variants={fadeIn("left", 0.05 * index)}>
                  <motion.a
                    href={link.url}
                    className="text-slate-600 hover:text-primary transition-colors"
                    whileHover={{ x: 5, color: "#673de6" }}
                    transition={{ duration: 0.2 }}
                  >
                    {link.name}
                  </motion.a>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          <motion.div
            variants={fadeIn("left", 0.4)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <motion.h4
              className="text-lg font-semibold mb-5 text-slate-800"
              variants={fadeIn("up", 0.1)}
            >
              Kontak
            </motion.h4>
            <motion.ul
              className="space-y-4"
              variants={staggerContainer(0.1, 0.1)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <motion.li
                className="flex items-start"
                variants={fadeIn("left", 0.1)}
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <motion.img
                  src="/icons/location.svg"
                  alt="Alamat"
                  className="w-5 h-5 mt-1 mr-3"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                />
                <span className="text-slate-600">
                  Jl. Tech Boulevard No. 123, Jakarta Selatan
                </span>
              </motion.li>
              <motion.li
                className="flex items-center"
                variants={fadeIn("left", 0.2)}
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <motion.img
                  src="/icons/whatsapp.svg"
                  alt="WhatsApp"
                  className="w-5 h-5 mr-3"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                />
                <motion.a
                  href="tel:+6281234567890"
                  className="text-slate-600 hover:text-primary transition-colors"
                  whileHover={{ color: "#673de6" }}
                >
                  +62 812 3456 7890
                </motion.a>
              </motion.li>
              <motion.li
                className="flex items-center"
                variants={fadeIn("left", 0.3)}
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <motion.img
                  src="/icons/email.svg"
                  alt="Email"
                  className="w-5 h-5 mr-3"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                />
                <motion.a
                  href="mailto:info@ngarumisoft.com"
                  className="text-slate-600 hover:text-primary transition-colors"
                  whileHover={{ color: "#673de6" }}
                >
                  info@ngarumisoft.com
                </motion.a>
              </motion.li>
            </motion.ul>
          </motion.div>
        </div>

        <motion.div
          className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center"
          variants={fadeIn("up", 0.5)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <motion.div
            className="text-slate-500 mb-4 md:mb-0 text-sm"
            variants={fadeIn("right", 0.2)}
          >
            &copy; {currentYear} NgarumiSoft. All Rights Reserved.
          </motion.div>
          <motion.div
            className="flex space-x-6 text-sm"
            variants={staggerContainer(0.1, 0.1)}
          >
            <motion.a
              href="#"
              className="text-slate-500 hover:text-primary transition-colors"
              variants={fadeIn("left", 0.1)}
              whileHover={{ scale: 1.05, color: "#673de6" }}
            >
              Terms & Conditions
            </motion.a>
            <motion.a
              href="#"
              className="text-slate-500 hover:text-primary transition-colors"
              variants={fadeIn("left", 0.2)}
              whileHover={{ scale: 1.05, color: "#673de6" }}
            >
              Privacy Policy
            </motion.a>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.footer>
  );
};

export default Footer;
