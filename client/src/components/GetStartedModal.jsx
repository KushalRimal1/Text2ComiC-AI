import { useEffect } from "react";
import { useRouter } from "next/router";
import { motion, AnimatePresence } from "framer-motion";

const GetStartedModal = ({ isOpen, onClose }) => {
  const router = useRouter();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleGetStarted = () => {
    onClose();
    router.push("/dashboard");
  };

  if (!isOpen) return null;

  const comicFeatures = [
    {
      icon: "🎭",
      title: "Multiple Styles",
      desc: "Marvel, DC, Anime, Manga & more",
      color: "from-pink-500 to-rose-500"
    },
    {
      icon: "🤖",
      title: "AI Powered",
      desc: "Advanced Stable Diffusion",
      color: "from-purple-500 to-indigo-500"
    },
    {
      icon: "⚡",
      title: "Lightning Fast",
      desc: "Generate in seconds",
      color: "from-teal-500 to-cyan-500"
    },
    {
      icon: "🎨",
      title: "Customizable",
      desc: "Fine-tune every detail",
      color: "from-orange-500 to-pink-500"
    }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Animated Backdrop with Particles */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-gradient-to-br from-black via-purple-900/50 to-black backdrop-blur-md"
            onClick={onClose}
          >
            {/* Floating Particles */}
            {typeof window !== 'undefined' && [...Array(20)].map((_, i) => {
              const randomX = Math.random() * (window.innerWidth || 1920);
              const randomY = Math.random() * (window.innerHeight || 1080);
              const randomY2 = Math.random() * (window.innerHeight || 1080);
              return (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-white/30 rounded-full"
                  initial={{
                    x: randomX,
                    y: randomY,
                    opacity: 0
                  }}
                  animate={{
                    y: [randomY, randomY2, randomY],
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0]
                  }}
                  transition={{
                    duration: 3 + Math.random() * 2,
                    repeat: Infinity,
                    delay: Math.random() * 2
                  }}
                />
              );
            })}
          </motion.div>

          {/* Main Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7, rotateX: -15 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, scale: 0.7, rotateX: 15 }}
            transition={{ 
              duration: 0.5, 
              type: "spring", 
              damping: 20,
              stiffness: 100
            }}
            className="relative w-full max-w-4xl mx-auto"
            style={{ perspective: 1000 }}
          >
            {/* Glowing Border Effect */}
            <motion.div
              className="absolute inset-0 rounded-3xl bg-gradient-to-r from-pink-600 via-purple-600 to-teal-600 opacity-75 blur-xl"
              animate={{
                opacity: [0.5, 0.8, 0.5],
                scale: [1, 1.05, 1]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />

            {/* Modal Content */}
            <div className="relative bg-gradient-to-br from-gray-900 via-purple-900/80 to-gray-900 rounded-3xl shadow-2xl border-2 border-purple-500/50 overflow-hidden">
              {/* Animated Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                  backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)`,
                  backgroundSize: '40px 40px'
                }} />
              </div>

              {/* Close Button */}
              <motion.button
                onClick={onClose}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                className="absolute top-6 right-6 z-10 w-10 h-10 flex items-center justify-center text-white hover:text-purple-300 transition-colors duration-200 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-sm border border-white/20"
                aria-label="Close modal"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </motion.button>

              {/* Content */}
              <div className="relative p-8 md:p-12">
                {/* Header Section */}
                <div className="text-center mb-8">
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                    className="inline-block mb-4"
                  >
                    <div className="text-8xl animate-bounce" style={{ animationDuration: '2s' }}>
                      🎨
                    </div>
                  </motion.div>

                  <motion.h2
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, type: "spring" }}
                    className="text-5xl md:text-6xl font-black mb-4"
                  >
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 via-teal-400 to-pink-400 bg-[length:200%_auto] animate-gradient">
                      Welcome to Text2ComicAI
                    </span>
                  </motion.h2>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-xl text-gray-300 font-medium"
                  >
                    Transform text into <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-purple-400 font-bold">stunning comics</span> with AI magic ✨
                  </motion.p>
                </div>

                {/* Features Grid */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
                >
                  {comicFeatures.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 30, scale: 0.8 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ 
                        delay: 0.7 + index * 0.1,
                        type: "spring",
                        stiffness: 100
                      }}
                      whileHover={{ scale: 1.1, y: -5, rotate: 2 }}
                      className="group relative"
                    >
                      <div className={`bg-gradient-to-br ${feature.color} p-6 rounded-2xl cursor-pointer border-2 border-white/20 hover:border-white/40 transition-all duration-300 shadow-lg hover:shadow-2xl`}>
                        <div className="text-5xl mb-3 transform group-hover:scale-125 transition-transform duration-300">
                          {feature.icon}
                        </div>
                        <h3 className="text-white font-bold text-sm md:text-base mb-1">
                          {feature.title}
                        </h3>
                        <p className="text-white/80 text-xs">
                          {feature.desc}
                        </p>
                      </div>
                      {/* Glow effect on hover */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} rounded-2xl opacity-0 group-hover:opacity-50 blur-xl -z-10 transition-opacity duration-300`} />
                    </motion.div>
                  ))}
                </motion.div>

                {/* Quick Stats */}
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1 }}
                  className="grid grid-cols-3 gap-4 mb-8"
                >
                  {[
                    { label: "Styles", value: "10+", icon: "🎭" },
                    { label: "Speed", value: "<5s", icon: "⚡" },
                    { label: "Quality", value: "4K", icon: "✨" }
                  ].map((stat, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1.1 + index * 0.1, type: "spring" }}
                      className="text-center bg-white/5 rounded-xl p-4 border border-purple-500/20 backdrop-blur-sm"
                    >
                      <div className="text-2xl mb-2">{stat.icon}</div>
                      <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-purple-400">
                        {stat.value}
                      </div>
                      <div className="text-sm text-gray-400">{stat.label}</div>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Action Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.3, type: "spring" }}
                  className="flex flex-col sm:flex-row gap-4 justify-center"
                >
                  <motion.button
                    onClick={handleGetStarted}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="group relative bg-gradient-to-r from-teal-600 via-purple-600 to-pink-600 hover:from-teal-500 hover:via-purple-500 hover:to-pink-500 text-white font-bold py-5 px-10 rounded-full shadow-2xl text-lg overflow-hidden"
                  >
                    {/* Shimmer effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                      animate={{ x: ['-100%', '200%'] }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                    />
                    <span className="relative z-10 flex items-center gap-2">
                      Let's Create Magic! 🚀
                      <motion.span
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1, repeat: Infinity }}
                      >
                        →
                      </motion.span>
                    </span>
                  </motion.button>

                  <motion.button
                    onClick={onClose}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white/10 hover:bg-white/20 text-white font-semibold py-5 px-10 rounded-full border-2 border-white/30 hover:border-white/50 backdrop-blur-sm transition-all duration-200 text-lg"
                  >
                    Explore Later
                  </motion.button>
                </motion.div>

                {/* Decorative Elements */}
                <div className="absolute top-0 left-0 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl -z-10" />
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-teal-500/20 rounded-full blur-3xl -z-10" />
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default GetStartedModal;

