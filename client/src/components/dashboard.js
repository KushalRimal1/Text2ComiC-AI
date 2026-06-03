import Link from "next/link";
import { useState, useEffect } from "react";
import { FileUploader } from "react-drag-drop-files";
import Lottie from "react-lottie-player";
import loader from '@/../../public/assets/loader.json';
import CustomizedSnackbars from "./Snackbar";
import Tooltip from '@mui/material/Tooltip';
import { motion, AnimatePresence } from "framer-motion";

export default function Dashboard() {
  const [userInput, setUserInput] = useState("");
  const [stableDiffusionKey, setStableDiffusionKey] = useState("");
  const [file, setFile] = useState(null);
  const handleChange = (file) => {
    setFile(file);
  };
  const [loading, setLoading] = useState(false)
  const [cfgValue, setCfgValue] = useState(8)
  const [steps, setSteps] = useState(30)
  const [customizations, setCustomizations] = useState("")
  const [errMessage, setErrMessage] = useState("")
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.title = "Dashboard | Text2ComicAI";
  }, []);

  const fileTypes = ["PDF"];

  const limitCharacters = (text) => {
    return (text.length <= 30) ? text : (text.slice(0, 120) + "...");
  };

  const submitHandler = async () => {
    try {
      setLoading(true)
      const requestOptions = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          'userInput': userInput,
          'cfgValue': cfgValue,
          'steps': steps,
          'customizations': customizations,
          'key': stableDiffusionKey
        }),
        redirect: "follow",
      }


      const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/`, requestOptions)
      if (response.ok) {
        const blob = await response.blob();
        const downloadUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.setAttribute('download', 'file.pdf'); // Specify the filename for the downloaded file
        document.body.appendChild(link);
        link.click();
        link.remove();

        setLoading(false)
        setUserInput("")
        setStableDiffusionKey("")

      } else {
        const err = await response.json()
        const message = limitCharacters(err.error)
        setErrMessage(message)
        setLoading(false)
        setOpen(true)
      }

    } catch (err) {
      setLoading(false)
    }

  }

  const clickHandler = () => {
    if (userInput.length == 0 || stableDiffusionKey.length == 0) {
      setErrMessage("Prompt or Stable Diffusion Key cannot be empty!")
      setOpen(true)
    } else {
      submitHandler();
    }
  }

  return (
    <main className="flex justify-center items-center flex-col min-h-[80vh] p-4 relative">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-600/20 rounded-full blur-3xl" />
      </div>

      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed inset-0 backdrop-blur-md bg-black/50 flex items-center justify-center flex-col z-50"
          >
            <motion.div
              initial={{ scale: 0.5, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="relative bg-gradient-to-br from-gray-900 via-purple-900/80 to-gray-900 rounded-3xl shadow-2xl border-2 border-purple-500/50 p-8 md:p-12"
            >
              {/* Glowing border */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-pink-600 via-purple-600 to-teal-600 opacity-50 blur-xl -z-10" />
              
              <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <Lottie loop animationData={loader} play className="h-[30vh] md:h-[40vh]" />
              </div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-6 text-center"
              >
                <h3 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-purple-400 to-pink-400 mb-2">
                  Comicifying...
                </h3>
                <p className="text-gray-300 text-sm md:text-base">
                  It might take up to a minute, so please be patient ⏳
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="flex justify-center w-full max-w-4xl relative z-10"
          >
            <section className="relative w-full">
              {/* Glowing Border Effect */}
              <motion.div
                className="absolute inset-0 rounded-3xl bg-gradient-to-r from-pink-600 via-purple-600 to-teal-600 opacity-75 blur-xl"
                animate={{
                  opacity: [0.5, 0.8, 0.5],
                  scale: [1, 1.02, 1]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />

              {/* Main Form Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="relative bg-gradient-to-br from-gray-900 via-purple-900/80 to-gray-900 rounded-3xl shadow-2xl border-2 border-purple-500/50 overflow-hidden p-6 md:p-10"
              >
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute inset-0" style={{
                    backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)`,
                    backgroundSize: '40px 40px'
                  }} />
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-0 left-0 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl -z-10" />
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-teal-500/20 rounded-full blur-3xl -z-10" />

                <div className="relative z-10 flex flex-col space-y-6">
                  {/* Header */}
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-6"
                  >
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                      className="inline-block mb-4 text-5xl"
                    >
                      🎨
                    </motion.div>
                    <h1 className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-teal-400 mb-2">
                      Create Your Comic
                    </h1>
                    <p className="text-gray-400 text-sm">Transform your text into stunning comics with AI</p>
                  </motion.div>

                  {/* Prompt Input */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <label
                      htmlFor="UserMessage"
                      className="block text-sm font-semibold text-white mb-2"
                    >
                      Prompt <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      rows="5"
                      id="UserMessage"
                      placeholder="Write a clear and descriptive message about what you would like to comicify. Check the Examples if you'd like to get some inspiration!"
                      value={userInput}
                      className="w-full p-4 rounded-xl bg-white/10 backdrop-blur-sm border-2 border-purple-500/30 text-white placeholder-gray-400 focus:border-purple-400 focus:outline-none transition-all duration-300 resize-none"
                      onChange={(e) => setUserInput(e.target.value)}
                    />
                  </motion.div>

                  {/* Style Input */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <label
                      htmlFor="customizations"
                      className="block text-sm font-semibold text-white mb-2"
                    >
                      Style of the Comic <span className="text-purple-400">🎭</span>
                    </label>
                    <input
                      id="customizations"
                      type="text"
                      placeholder="Enter your favourite comic style like DC, Marvel, Anime or get creative!"
                      value={customizations}
                      onChange={(e) => setCustomizations(e.target.value)}
                      className="w-full p-4 rounded-xl bg-white/10 backdrop-blur-sm border-2 border-purple-500/30 text-white placeholder-gray-400 focus:border-purple-400 focus:outline-none transition-all duration-300"
                    />
                  </motion.div>

                  {/* Stable Diffusion Key */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                      <label
                        htmlFor="stableDiffusionKey"
                        className="block text-sm font-semibold text-white mb-2 md:mb-0"
                      >
                        Stable Diffusion Key <span className="text-red-400">*</span>
                      </label>
                      <span className="text-xs text-gray-400 italic">
                        Get a key{" "}
                        <a
                          href="https://beta.dreamstudio.ai/account"
                          target="_blank"
                          className="text-teal-400 hover:text-teal-300 underline transition-colors"
                          rel="noopener noreferrer"
                        >
                          here
                        </a>
                      </span>
                    </div>
                    <Tooltip
                      title="Don't worry, your keys are encrypted and not saved :)"
                      placement="top"
                      arrow
                    >
                      <input
                        id="stableDiffusionKey"
                        type="password"
                        placeholder="Enter your stable diffusion key (e.g., sk-C2Y**************Pjr)"
                        value={stableDiffusionKey}
                        onChange={(e) => setStableDiffusionKey(e.target.value)}
                        className="w-full p-4 rounded-xl bg-white/10 backdrop-blur-sm border-2 border-purple-500/30 text-white placeholder-gray-400 focus:border-purple-400 focus:outline-none transition-all duration-300"
                      />
                    </Tooltip>
                  </motion.div>

                  {/* Sliders */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="grid md:grid-cols-2 gap-6 mt-6"
                  >
                    {/* CFG Scale */}
                    <div className="space-y-2">
                      <label
                        htmlFor="cfg_scale"
                        className="block text-sm font-semibold text-white"
                      >
                        CFG Scale: <span className="text-teal-400">{cfgValue}</span>
                      </label>
                      <div className="relative">
                        <input
                          id="cfg_scale"
                          type="range"
                          min="0"
                          max="10"
                          value={cfgValue}
                          step="1"
                          className="w-full h-3 bg-gradient-to-r from-purple-600 to-teal-600 rounded-lg appearance-none cursor-pointer slider"
                          style={{
                            background: `linear-gradient(to right, rgb(147, 51, 234) 0%, rgb(147, 51, 234) ${(cfgValue / 10) * 100}%, rgba(255,255,255,0.2) ${(cfgValue / 10) * 100}%, rgba(255,255,255,0.2) 100%)`
                          }}
                          onChange={(e) => setCfgValue(parseInt(e.target.value))}
                        />
                      </div>
                    </div>

                    {/* Steps */}
                    <div className="space-y-2">
                      <label
                        htmlFor="steps"
                        className="block text-sm font-semibold text-white"
                      >
                        Steps: <span className="text-purple-400">{steps}</span>
                      </label>
                      <div className="relative">
                        <input
                          id="steps"
                          type="range"
                          min="10"
                          max="100"
                          value={steps}
                          step="10"
                          className="w-full h-3 bg-gradient-to-r from-pink-600 to-purple-600 rounded-lg appearance-none cursor-pointer slider"
                          style={{
                            background: `linear-gradient(to right, rgb(219, 39, 119) 0%, rgb(219, 39, 119) ${((steps - 10) / 90) * 100}%, rgba(255,255,255,0.2) ${((steps - 10) / 90) * 100}%, rgba(255,255,255,0.2) 100%)`
                          }}
                          onChange={(e) => setSteps(parseInt(e.target.value))}
                        />
                      </div>
                    </div>
                  </motion.div>

                  {/* Submit Button */}
                  <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={clickHandler}
                    className="group relative mt-8 bg-gradient-to-r from-teal-600 via-purple-600 to-pink-600 hover:from-teal-500 hover:via-purple-500 hover:to-pink-500 text-white font-bold py-4 px-8 rounded-full shadow-2xl text-lg overflow-hidden transition-all duration-300"
                  >
                    {/* Shimmer effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                      animate={{ x: ['-100%', '200%'] }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                    />
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      Create Comic 🚀
                      <motion.span
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1, repeat: Infinity }}
                      >
                        →
                      </motion.span>
                    </span>
                  </motion.button>
                </div>
              </motion.div>
            </section>
          </motion.div>
        )}
      </AnimatePresence>

      <div>
        <CustomizedSnackbars open={open} setOpen={setOpen} message={errMessage} />
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: linear-gradient(135deg, #8b5cf6, #06b6d4);
          cursor: pointer;
          box-shadow: 0 2px 6px rgba(139, 92, 246, 0.5);
          transition: all 0.2s;
        }
        .slider::-webkit-slider-thumb:hover {
          transform: scale(1.2);
          box-shadow: 0 4px 12px rgba(139, 92, 246, 0.8);
        }
        .slider::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: linear-gradient(135deg, #8b5cf6, #06b6d4);
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 6px rgba(139, 92, 246, 0.5);
        }
      `}</style>
    </main>
  );
}

