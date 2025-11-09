import React from "react";
import { motion } from "framer-motion";
import {
  staggerContainer,
  fadeIn,
  cardHover,
  iconHover,
} from "../utils/motion";

const Services = () => {
  const services = [
    {
      icon: "/icons/website-icon.svg",
      title: "Website Company Profile",
      description:
        "Website profesional untuk memperkenalkan bisnis, layanan, dan team Anda dengan tampilan elegan dan modern.",
    },
    {
      icon: "/icons/ecommerce-icon.svg",
      title: "Website E-Commerce",
      description:
        "Toko online lengkap dengan sistem manajemen produk, keranjang belanja, dan pembayaran untuk bisnis retail Anda.",
    },
    {
      icon: "/icons/school-icon.svg",
      title: "Website Sekolah/Kampus",
      description:
        "Website institusi pendidikan dengan sistem informasi akademik terintegrasi dan user-friendly.",
    },
    {
      icon: "/icons/landing-icon.svg",
      title: "Landing Page",
      description:
        "Halaman khusus untuk konversi dengan desain yang menarik dan copywriting yang persuasif untuk meningkatkan leads.",
    },
    {
      icon: "/icons/webapp-icon.svg",
      title: "Web App Custom",
      description:
        "Aplikasi web khusus yang disesuaikan dengan kebutuhan spesifik bisnis Anda dengan fitur-fitur sesuai permintaan.",
    },
    {
      icon: "/icons/seo-icon.svg",
      title: "SEO & Digital Marketing",
      description:
        "Optimasi website untuk mesin pencari dan strategi digital marketing untuk meningkatkan trafik dan konversi.",
    },
  ];

  return (
    <section id="layanan" className="py-24 bg-[#fafafa] overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          variants={fadeIn("up", 0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <span className="section-heading text-[#673de6] uppercase font-bold tracking-wider text-sm">
            Layanan Kami
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Solusi Digital <span className="text-[#673de6]">Lengkap</span> untuk
            Bisnis Anda
          </h2>
          <p className="text-lg text-gray-600">
            Kami menyediakan berbagai layanan pembuatan website yang disesuaikan
            dengan kebutuhan bisnis Anda
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer(0.1, 0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={fadeIn("up", index * 0.1 + 0.3)}
              whileHover="hover"
              initial="rest"
              className="feature-card p-8 rounded-xl"
            >
              <motion.div className="mb-6" variants={iconHover}>
                <img
                  src={service.icon}
                  alt={service.title}
                  className="w-16 h-16"
                />
              </motion.div>
              <h3 className="text-xl font-bold mb-3 text-[#2f1c6a]">
                {service.title}
              </h3>
              <p className="text-gray-600">{service.description}</p>
              <div className="mt-5 pt-5 border-t border-gray-100">
                <motion.a
                  href="#kontak"
                  className="text-[#673de6] font-medium hover:text-[#4d30bd] flex items-center"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  Info Lebih Lanjut
                  <motion.svg
                    className="w-5 h-5 ml-2"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    whileHover={{ x: 3 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <path
                      fillRule="evenodd"
                      d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </motion.svg>
                </motion.a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
