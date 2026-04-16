import { useEffect } from "react";
import { motion } from "framer-motion";

export default function Web3Landing() {
  useEffect(() => {
    document.title = "Web3 Design Agency";
  }, []);

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" },
    }),
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const navAnimation = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const scaleIn = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.23, 1, 0.32, 1],
      },
    },
  };

  const float = {
    initial: { y: 0 },
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0f10] via-[#141417] to-black text-white font-inter">
      {/* Navbar */}
      <motion.header 
        className="max-w-6xl mx-auto flex items-center justify-between px-6 py-6"
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
      >
        <motion.div 
          className="font-extrabold text-lg tracking-wider text-amber-300" 
          role="banner"
          variants={navAnimation}
          whileHover={{ scale: 1.05 }}
        >
          WEB3
        </motion.div>
        <motion.nav 
          className="hidden md:flex gap-8 text-sm text-white/70" 
          role="navigation" 
          aria-label="Main navigation"
          variants={navAnimation}
        >
          {["products", "solutions", "services", "pricing"].map((item) => (
            <motion.a
              key={item}
              href={`#${item}`}
              className="hover:text-white transition-colors relative"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
              <motion.span
                className="absolute left-0 right-0 bottom-0 h-0.5 bg-gradient-to-r from-pink-400 to-amber-300"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
          ))}
        </motion.nav>
        <motion.a
          href="#contact"
          className="ml-6 bg-gradient-to-r from-pink-400 to-amber-300 px-5 py-2 rounded-full font-bold text-black hover:opacity-90 transition-opacity"
          role="button"
          variants={navAnimation}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Get Started
        </motion.a>
      </motion.header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 px-6 py-16 items-center">
        <motion.div
          className="space-y-6"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.h1 
            className="text-5xl md:text-6xl font-extrabold leading-tight"
            variants={fadeUp}
          >
            Web3 Design{" "}
            <motion.span 
              className="bg-gradient-to-r from-pink-400 to-amber-300 bg-clip-text text-transparent inline-block"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              Agency
            </motion.span>
          </motion.h1>
          <motion.p 
            className="text-white/70 max-w-md"
            variants={fadeUp}
          >
            Kami membuat experience dan interface modern untuk proyek Web3 — NFT, dashboard, landing page, dan produk crypto dengan estetika high-end dan performa yang baik.
          </motion.p>
          <motion.div 
            className="flex gap-4"
            variants={fadeUp}
          >
            <motion.a
              className="bg-gradient-to-r from-pink-400 to-amber-300 px-6 py-3 rounded-full font-bold text-black"
              href="#services"
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(236, 72, 153, 0.5)" }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started
            </motion.a>
            <motion.a
              className="px-6 py-3 border border-white/10 rounded-xl text-white/70"
              href="#portfolio"
              whileHover={{ 
                scale: 1.05, 
                borderColor: "rgba(255,255,255,0.3)",
                backgroundColor: "rgba(255,255,255,0.1)" 
              }}
              whileTap={{ scale: 0.95 }}
            >
              See Portfolio
            </motion.a>
          </motion.div>
          <motion.div 
            className="flex gap-4"
            variants={fadeUp}
          >
            {[
              { number: "240+", label: "Partners" },
              { number: "92%", label: "Past Tech" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="bg-white/5 p-4 rounded-xl text-center min-w-[100px] relative overflow-hidden group"
                whileHover={{ scale: 1.05 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-pink-400/20 to-amber-300/20 opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.3 }}
                />
                <motion.strong 
                  className="block text-xl"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  {stat.number}
                </motion.strong>
                <span className="text-sm text-white/60">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="relative flex justify-center"
          variants={float}
          initial="initial"
          animate="animate"
        >
          <motion.div 
            className="relative w-80 h-96 rounded-2xl bg-white/5 backdrop-blur-md shadow-2xl flex items-center justify-center overflow-hidden"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-pink-400/20 via-transparent to-amber-300/20"
              animate={{
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "linear"
              }}
            />
            <img
              src="/images/hero.jpg"
              alt="Web3 Design Agency Showcase"
              className="w-full h-full object-cover scale-105"
              onError={(e) => {
                e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="600" viewBox="0 0 400 600"><rect width="100%" height="100%" fill="%23333"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="system-ui" font-size="24" fill="%23666">Web3 Design Agency</text></svg>';
              }}
            />
            <motion.div
              className="absolute bottom-4 left-4 bg-black/50 px-4 py-2 rounded-full text-white/70 text-xs backdrop-blur-sm"
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              NFT ART • Development • Strategy
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Services */}
      <section id="services" className="max-w-6xl mx-auto px-6 py-20">
        <motion.h2 
          className="text-center text-3xl font-bold mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Our Services
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "UI/UX Design",
              desc: "Design modern, prototype interaktif, design system, dan style guide untuk produk Web3 dan aplikasi mobile.",
              icon: "🎨"
            },
            {
              title: "Dashboard",
              desc: "Membuat dashboard analytics, wallet management, dan panel admin yang mudah digunakan dan aman.",
              icon: "📊"
            },
            {
              title: "NFT Art & Minting",
              desc: "Landing page untuk NFT drops, integrasi smart contract, IPFS hosting, dan workflow minting.",
              icon: "🎭"
            },
          ].map((service, i) => (
            <motion.div
              key={i}
              className="bg-white/5 p-6 rounded-xl relative group"
              variants={scaleIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
              whileHover={{ 
                scale: 1.05,
                backgroundColor: "rgba(255,255,255,0.1)" 
              }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-pink-400/20 via-transparent to-amber-300/20 rounded-xl opacity-0 group-hover:opacity-100"
                transition={{ duration: 0.3 }}
              />
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="text-3xl mb-4"
              >
                {service.icon}
              </motion.div>
              <motion.h3 
                className="font-semibold text-lg mb-2 relative z-10"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                {service.title}
              </motion.h3>
              <motion.p 
                className="text-white/70 text-sm relative z-10"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + i * 0.1 }}
              >
                {service.desc}
              </motion.p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="grid md:grid-cols-4 gap-6 mt-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          {[
            { num: "5M+", label: "Customer", icon: "👥" },
            { num: "450M+", label: "Coverage", icon: "🌍" },
            { num: "22%", label: "Earning", icon: "📈" },
            { num: "10.95%", label: "Interest", icon: "💎" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              className="bg-[#141417] rounded-xl p-6 text-center relative group overflow-hidden"
              variants={scaleIn}
              whileHover={{ 
                scale: 1.05,
                backgroundColor: "rgba(255,255,255,0.05)" 
              }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-pink-400/10 to-amber-300/10 opacity-0 group-hover:opacity-100"
                transition={{ duration: 0.3 }}
              />
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="text-2xl mb-2"
              >
                {stat.icon}
              </motion.div>
              <motion.div 
                className="text-2xl font-extrabold bg-gradient-to-r from-pink-400 to-amber-300 bg-clip-text text-transparent"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                {stat.num}
              </motion.div>
              <motion.div 
                className="text-white/60 mt-2 text-sm"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + i * 0.1 }}
              >
                {stat.label}
              </motion.div>
              <motion.div
                className="absolute inset-0 border-2 border-transparent group-hover:border-gradient-to-r group-hover:from-pink-400/30 group-hover:to-amber-300/30 rounded-xl"
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Customers */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <motion.h2 
          className="text-center text-3xl font-bold mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Our Happy Customers
        </motion.h2>
        <motion.div 
          className="flex gap-6 justify-center flex-wrap"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {["🎮", "🚀", "💎", "🎨", "🌟"].map((icon, i) => (
            <motion.div
              key={i}
              className="w-20 h-20 bg-gradient-to-r from-amber-300 to-pink-400 rounded-xl flex items-center justify-center text-2xl relative group overflow-hidden"
              variants={scaleIn}
              whileHover={{ 
                scale: 1.1,
                rotate: 5,
                transition: { duration: 0.2 }
              }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100"
                transition={{ duration: 0.3 }}
              />
              <motion.div
                animate={{
                  y: [-2, 2, -2],
                  transition: {
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.2
                  }
                }}
              >
                {icon}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Footer */}
      <motion.footer 
        className="max-w-6xl mx-auto px-6 py-10 border-t border-white/10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <motion.div
            className="text-sm text-white/70"
            initial={{ x: -20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            © <motion.strong 
                whileHover={{ color: "#F59E0B" }}
                transition={{ duration: 0.2 }}
              >
                Web3 Design Agency
              </motion.strong> — Built with{" "}
            <motion.span
              animate={{
                scale: [1, 1.2, 1],
                transition: {
                  duration: 1,
                  repeat: Infinity,
                }
              }}
              className="inline-block text-red-500"
            >
              ❤️
            </motion.span>
          </motion.div>
          <motion.div
            className="text-sm text-white/70"
            initial={{ x: 20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            Made to visually match the design
          </motion.div>
        </div>
      </motion.footer>
    </div>
  );
}
