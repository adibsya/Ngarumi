import React, { useState } from "react";
import { motion } from "framer-motion";
import { fadeIn, staggerContainer } from "../utils/motion";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, you would handle form submission here
    console.log("Form submitted:", formData);
    alert(
      "Terima kasih! Pesan Anda telah dikirim. Kami akan segera menghubungi Anda."
    );
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const contactInfo = [
    {
      icon: "/icons/whatsapp.svg",
      title: "Telepon/WhatsApp",
      details: "+62 812 3456 7890",
      action: "tel:+6281234567890",
    },
    {
      icon: "/icons/email.svg",
      title: "Email",
      details: "info@ngarumisoft.com",
      action: "mailto:info@ngarumisoft.com",
    },
    {
      icon: "/icons/location.svg",
      title: "Alamat",
      details: "Jl. Tech Boulevard No. 123, Jakarta Selatan",
      action: "https://maps.google.com",
    },
  ];

  const formInputVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
    focus: {
      scale: 1.01,
      boxShadow: "0 0 0 3px rgba(103, 61, 230, 0.15)",
      borderColor: "#673de6",
      transition: { duration: 0.2 },
    },
  };

  return (
    <section id="kontak" className="py-20 bg-white relative overflow-hidden">
      <motion.div
        className="absolute w-full h-full top-0 left-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <img
          src="/patterns/contact-circles.svg"
          alt="Background Circles"
          className="w-full h-full object-cover"
        />
      </motion.div>

      <motion.div
        className="container mx-auto px-4 md:px-6 relative"
        variants={staggerContainer(0.1, 0.1)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
      >
        <motion.div className="text-center mb-12" variants={fadeIn("up", 0.1)}>
          <motion.span
            className="badge-purple mb-4"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Hubungi Kami
          </motion.span>
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-4 text-slate-800"
            variants={fadeIn("up", 0.2)}
          >
            Diskusikan <span className="text-primary">Project</span> Anda
          </motion.h2>
          <motion.p
            className="text-slate-600 md:text-lg max-w-2xl mx-auto"
            variants={fadeIn("up", 0.3)}
          >
            Kami siap membantu mewujudkan website impian untuk mengembangkan
            bisnis Anda
          </motion.p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-5 gap-8 max-w-6xl mx-auto"
          variants={staggerContainer(0.2, 0.2)}
        >
          <motion.div className="md:col-span-2" variants={fadeIn("right", 0.2)}>
            <motion.div
              className="bg-white shadow-sm hover:shadow-md transition-shadow rounded-2xl border border-slate-100 p-6 mb-8"
              whileHover={{
                boxShadow:
                  "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
              }}
              transition={{ duration: 0.3 }}
            >
              <motion.h3
                className="text-xl font-bold mb-5 text-slate-800"
                variants={fadeIn("up", 0.1)}
              >
                Informasi Kontak
              </motion.h3>
              <motion.div
                className="space-y-6"
                variants={staggerContainer(0.1, 0.1)}
              >
                {contactInfo.map((item, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start"
                    variants={fadeIn("right", 0.1 * (index + 1))}
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <motion.div
                      className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center shrink-0"
                      whileHover={{
                        scale: 1.1,
                        backgroundColor: "#673de6",
                        transition: { duration: 0.2 },
                      }}
                    >
                      <motion.img
                        src={item.icon}
                        alt={item.title}
                        className="w-5 h-5"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ duration: 0.2 }}
                      />
                    </motion.div>
                    <div className="ml-4">
                      <motion.h4
                        className="text-base font-medium text-slate-800"
                        variants={fadeIn("right", 0.2 + 0.1 * index)}
                      >
                        {item.title}
                      </motion.h4>
                      <motion.a
                        href={item.action}
                        className="text-slate-600 hover:text-primary transition-colors"
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ color: "#673de6", x: 3 }}
                        transition={{ duration: 0.2 }}
                        variants={fadeIn("right", 0.3 + 0.1 * index)}
                      >
                        {item.details}
                      </motion.a>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              className="bg-white shadow-sm hover:shadow-md transition-shadow rounded-2xl border border-slate-100 p-6"
              variants={fadeIn("right", 0.4)}
              whileHover={{
                boxShadow:
                  "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
              }}
              transition={{ duration: 0.3 }}
            >
              <motion.h3
                className="text-xl font-bold mb-5 text-slate-800"
                variants={fadeIn("up", 0.1)}
              >
                Jam Operasional
              </motion.h3>
              <motion.div
                className="space-y-3"
                variants={staggerContainer(0.1, 0.1)}
              >
                <motion.div
                  className="flex justify-between pb-2 border-b border-slate-100"
                  variants={fadeIn("up", 0.1)}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="text-slate-600">Senin - Jumat</span>
                  <span className="font-medium text-slate-800">
                    09:00 - 17:00
                  </span>
                </motion.div>
                <motion.div
                  className="flex justify-between pb-2 border-b border-slate-100"
                  variants={fadeIn("up", 0.2)}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="text-slate-600">Sabtu</span>
                  <span className="font-medium text-slate-800">
                    09:00 - 14:00
                  </span>
                </motion.div>
                <motion.div
                  className="flex justify-between"
                  variants={fadeIn("up", 0.3)}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="text-slate-600">Minggu</span>
                  <span className="font-medium text-primary">Tutup</span>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            className="md:col-span-3 bg-white shadow-md rounded-2xl border border-slate-100 p-6 md:p-8"
            variants={fadeIn("left", 0.2)}
            whileHover={{
              boxShadow:
                "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
            }}
            transition={{ duration: 0.3 }}
          >
            <motion.form
              onSubmit={handleSubmit}
              className="space-y-5"
              variants={staggerContainer(0.05, 0.05)}
            >
              <motion.h3
                className="text-xl font-bold mb-5 text-slate-800"
                variants={fadeIn("left", 0.1)}
              >
                Kirim Pesan
              </motion.h3>
              <motion.div
                className="grid md:grid-cols-2 gap-5"
                variants={staggerContainer(0.05, 0.05)}
              >
                <motion.div variants={fadeIn("up", 0.1)}>
                  <motion.label
                    className="block text-sm font-medium text-slate-700 mb-1.5"
                    htmlFor="name"
                    variants={fadeIn("left", 0.1)}
                  >
                    Nama Lengkap
                  </motion.label>
                  <motion.input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full border border-slate-300 rounded-lg px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                    placeholder="Nama Anda"
                    required
                    variants={formInputVariants}
                    initial="hidden"
                    animate="visible"
                    whileFocus="focus"
                  />
                </motion.div>
                <motion.div variants={fadeIn("up", 0.2)}>
                  <motion.label
                    className="block text-sm font-medium text-slate-700 mb-1.5"
                    htmlFor="email"
                    variants={fadeIn("left", 0.2)}
                  >
                    Email
                  </motion.label>
                  <motion.input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full border border-slate-300 rounded-lg px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                    placeholder="email@anda.com"
                    required
                    variants={formInputVariants}
                    initial="hidden"
                    animate="visible"
                    whileFocus="focus"
                  />
                </motion.div>
              </motion.div>

              <motion.div variants={fadeIn("up", 0.3)}>
                <motion.label
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                  htmlFor="phone"
                  variants={fadeIn("left", 0.3)}
                >
                  Nomor Telepon
                </motion.label>
                <motion.input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-lg px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                  placeholder="+62 8xx xxxx xxxx"
                  required
                  variants={formInputVariants}
                  initial="hidden"
                  animate="visible"
                  whileFocus="focus"
                />
              </motion.div>

              <motion.div variants={fadeIn("up", 0.4)}>
                <motion.label
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                  htmlFor="message"
                  variants={fadeIn("left", 0.4)}
                >
                  Pesan
                </motion.label>
                <motion.textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  className="w-full border border-slate-300 rounded-lg px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                  placeholder="Jelaskan kebutuhan project Anda..."
                  required
                  variants={formInputVariants}
                  initial="hidden"
                  animate="visible"
                  whileFocus="focus"
                ></motion.textarea>
              </motion.div>

              <motion.button
                type="submit"
                className="btn-primary py-3 px-8 rounded-lg font-medium"
                variants={fadeIn("up", 0.5)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                Kirim Pesan
              </motion.button>
            </motion.form>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Contact;
