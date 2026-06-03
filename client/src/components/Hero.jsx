import styles from "../styles/style";
import Lottie from "react-lottie-player";
import animationData from '@/../../public/assets/astronout.json';
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Link from "next/link";
import GetStartedModal from "./GetStartedModal";
import { motion } from "framer-motion";

const Hero = () => {
  const router = useRouter();
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    document.title = "Text2ComicAI";
  }, []);

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <>
      <section
        id="home"
        className={`flex md:flex-row flex-col mb-14 ${styles.paddingY} min-h-screen`}
      >
        <div className="flex flex-col w-full items-center justify-center relative">
          {/* Animated Title */}
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="text-5xl md:text-7xl font-bold text-center mb-6 px-4"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-teal-400 animate-gradient">
              Text2ComicAI
            </span>
          </motion.div>

          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-xl md:text-2xl text-white font-semibold bg-gradient-to-r from-pink-600/80 to-purple-600/80 p-4 rounded-xl -skew-y-1 mb-8 px-8 shadow-2xl backdrop-blur-sm border border-white/20"
          >
            Transform Boring Text Into Stunning Comics! 🎨
          </motion.div>

          {/* Project Description Section - More Prominent */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="w-full max-w-6xl px-6 space-y-12 mt-8 mb-12"
          >
            {/* Main Description - Enhanced */}
            <motion.div
              variants={fadeInUp}
              className="relative text-center overflow-hidden"
            >
              {/* Glowing background effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 via-pink-600/20 to-teal-600/20 rounded-3xl blur-3xl -z-10" />
              
              <motion.div
                className="relative bg-gradient-to-br from-white/15 via-purple-900/30 to-pink-900/30 backdrop-blur-xl rounded-3xl p-8 md:p-10 border-2 border-purple-500/40 shadow-2xl"
                whileHover={{ scale: 1.02, borderColor: "rgba(168, 85, 247, 0.6)" }}
                transition={{ duration: 0.3 }}
              >
                {/* Decorative corner elements */}
                <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-purple-500/30 to-transparent rounded-tl-3xl" />
                <div className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-tl from-teal-500/30 to-transparent rounded-br-3xl" />
                
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                  className="inline-block mb-4"
                >
                  <span className="text-5xl animate-float">🎭</span>
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="text-3xl md:text-5xl font-black text-white mb-4 relative z-10"
                >
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-teal-400 bg-[length:200%_auto] animate-gradient">
                    Welcome to Text2ComicAI
                  </span>
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="text-lg md:text-xl text-gray-100 leading-relaxed font-medium relative z-10 max-w-4xl mx-auto"
                >
                  <span className="text-white font-semibold">Text2ComicAI</span> is a revolutionary AI-powered platform that transforms your 
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-purple-400 font-bold"> plain text into stunning comic book artwork</span>. 
                  Using cutting-edge <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-orange-400 font-bold">Stable Diffusion technology</span>, 
                  we bring your stories, ideas, and narratives to life with professional-grade visual illustrations 
                  in <span className="text-white font-bold">various comic styles</span> - from Marvel and DC to Anime and Manga! 🚀
                </motion.p>

                {/* Animated underline */}
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 0.9, duration: 1, ease: "easeOut" }}
                  className="h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-teal-500 rounded-full mt-6 max-w-md mx-auto"
                />
              </motion.div>
            </motion.div>

            {/* Features Grid - Enhanced with animations */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="w-full"
            >
              <motion.h3
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 }}
                className="text-3xl md:text-4xl font-bold text-center text-white mb-10"
              >
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-purple-400 to-pink-400">
                  Powerful Features
                </span>
              </motion.h3>

              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    icon: "🎭",
                    title: "Multiple Styles",
                    description: "Choose from Marvel, DC, Anime, Manga, and custom comic styles",
                    gradient: "from-purple-600 to-indigo-600",
                    delay: 1.2
                  },
                  {
                    icon: "🤖",
                    title: "AI Powered",
                    description: "Leveraging state-of-the-art Stable Diffusion AI models",
                    gradient: "from-pink-600 to-rose-600",
                    delay: 1.3
                  },
                  {
                    icon: "⚙️",
                    title: "Customizable",
                    description: "Fine-tune CFG scale, steps, and style to match your vision",
                    gradient: "from-teal-600 to-cyan-600",
                    delay: 1.4
                  },
                  {
                    icon: "✨",
                    title: "Easy to Use",
                    description: "Simple interface - just describe what you want and watch the magic",
                    gradient: "from-orange-600 to-pink-600",
                    delay: 1.5
                  },
                  {
                    icon: "🎨",
                    title: "High Quality",
                    description: "Generate professional-grade comic illustrations in seconds",
                    gradient: "from-purple-600 to-pink-600",
                    delay: 1.6
                  },
                  {
                    icon: "📱",
                    title: "Accessible",
                    description: "Works on all devices - desktop, tablet, and mobile",
                    gradient: "from-teal-600 to-blue-600",
                    delay: 1.7
                  }
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ 
                      delay: feature.delay,
                      type: "spring",
                      stiffness: 100
                    }}
                    whileHover={{ 
                      scale: 1.08, 
                      y: -10,
                      rotate: 1,
                      transition: { duration: 0.2 }
                    }}
                    className="group relative"
                  >
                    {/* Glow effect */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} rounded-2xl opacity-0 group-hover:opacity-50 blur-xl transition-opacity duration-300 -z-10`} />
                    
                    <div className="relative bg-gradient-to-br from-white/10 via-purple-900/30 to-pink-900/30 backdrop-blur-xl rounded-2xl p-6 border-2 border-purple-500/30 shadow-xl hover:border-purple-400/60 transition-all duration-300 h-full">
                      <motion.div
                        animate={{ 
                          rotate: [0, 10, -10, 0],
                          scale: [1, 1.2, 1]
                        }}
                        transition={{ 
                          duration: 2,
                          repeat: Infinity,
                          repeatDelay: 3,
                          delay: feature.delay
                        }}
                        className="text-5xl mb-4 inline-block"
                      >
                        {feature.icon}
                      </motion.div>
                      <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
                        {feature.title}
                      </h3>
                      <p className="text-gray-200 text-sm md:text-base leading-relaxed">
                        {feature.description}
                      </p>
                      
                      {/* Shine effect on hover */}
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-0" 
                           style={{ transform: 'translateX(-100%)' }} 
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* How It Works - Enhanced */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8 }}
              className="relative w-full"
            >
              {/* Background glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-teal-600/20 via-purple-600/20 to-pink-600/20 rounded-3xl blur-3xl -z-10" />
              
              <motion.div
                className="relative text-center bg-gradient-to-br from-teal-900/40 via-purple-900/40 to-pink-900/40 backdrop-blur-xl rounded-3xl p-8 md:p-10 border-2 border-teal-500/40 shadow-2xl"
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.3 }}
              >
                <motion.h2
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.9, type: "spring" }}
                  className="text-3xl md:text-4xl font-black text-white mb-8"
                >
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-purple-400 to-pink-400">
                    How It Works
                  </span>
                </motion.h2>

                <div className="grid md:grid-cols-3 gap-6 relative">
                  {/* Connecting line for desktop */}
                  <div className="hidden md:block absolute top-16 left-1/4 right-1/4 h-1 bg-gradient-to-r from-teal-500 via-purple-500 to-pink-500 opacity-50" />

                  {[
                    { 
                      step: "1", 
                      title: "Enter Your Story", 
                      desc: "Describe what you want to comicify in detail",
                      icon: "📝",
                      gradient: "from-teal-500 to-cyan-500",
                      delay: 2.0
                    },
                    { 
                      step: "2", 
                      title: "Choose Style", 
                      desc: "Select your preferred comic style",
                      icon: "🎨",
                      gradient: "from-purple-500 to-pink-500",
                      delay: 2.2
                    },
                    { 
                      step: "3", 
                      title: "Get Results", 
                      desc: "Download your AI-generated comic masterpiece",
                      icon: "✨",
                      gradient: "from-pink-500 to-orange-500",
                      delay: 2.4
                    }
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 50, scale: 0.8 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ 
                        delay: item.delay,
                        type: "spring",
                        stiffness: 100
                      }}
                      whileHover={{ 
                        scale: 1.1, 
                        y: -10,
                        transition: { duration: 0.2 }
                      }}
                      className="relative flex flex-col items-center group"
                    >
                      {/* Glow ring */}
                      <motion.div
                        className={`absolute w-24 h-24 bg-gradient-to-br ${item.gradient} rounded-full opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-300`}
                        animate={{
                          scale: [1, 1.2, 1],
                          opacity: [0.1, 0.3, 0.1]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: item.delay
                        }}
                      />
                      
                      <motion.div
                        className={`relative w-20 h-20 bg-gradient-to-br ${item.gradient} rounded-full flex items-center justify-center text-3xl font-black text-white mb-4 shadow-2xl z-10 border-4 border-white/20`}
                        animate={{
                          rotate: [0, 5, -5, 0],
                          scale: [1, 1.05, 1]
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          repeatDelay: 2,
                          delay: item.delay
                        }}
                      >
                        <span className="text-2xl mb-1">{item.icon}</span>
                      </motion.div>
                      
                      <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
                        {item.title}
                      </h3>
                      <p className="text-gray-200 text-sm md:text-base text-center max-w-xs">
                        {item.desc}
                      </p>

                      {/* Arrow connector */}
                      {index < 2 && (
                        <div className="hidden md:block absolute top-16 left-full w-8 h-8 text-purple-400 opacity-50">
                          <motion.svg
                            animate={{ x: [0, 5, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="w-full h-full"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                          </motion.svg>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 2.6, duration: 0.8, type: "spring" }}
            className="flex flex-col items-center justify-center mb-8"
          >
            <Lottie loop animationData={animationData} play className="h-[40vh] md:h-[50vh]" />
          </motion.div>

          {/* Get Started Button */}
          <motion.button
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-teal-600 via-purple-600 to-pink-600 hover:from-teal-700 hover:via-purple-700 hover:to-pink-700 text-white py-4 px-10 rounded-full drop-shadow-2xl font-poppins font-semibold text-2xl mb-12 shadow-lg hover:shadow-2xl transition-all duration-300 animate-pulse-slow"
            onClick={() => setShowModal(true)}
          >
            Get Started 🚀
          </motion.button>
        </div>
      </section>

      <GetStartedModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </>
  );
};

export default Hero;