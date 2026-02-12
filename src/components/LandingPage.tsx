import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Lock, ArrowRight, ChevronLeft, Sparkles } from 'lucide-react';
import { decodeSecret } from '../utils/base64';
import { RomanticSecret } from '../lib/types';
import { CodeGenerator } from './CodeGenerator';

interface LandingPageProps {
  onSecretDecoded: (secret: RomanticSecret) => void;
}

export function LandingPage({ onSecretDecoded }: LandingPageProps) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [showGenerator, setShowGenerator] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;

    try {
      const decodedString = decodeSecret(code.trim());
      if (!decodedString) throw new Error("Invalid code");
      
      const secret: RomanticSecret = JSON.parse(decodedString);
      if (!secret.receiverName || !secret.message) throw new Error("Incomplete secret");
      
      onSecretDecoded(secret);
    } catch (err) {
      console.error(err);
      setError("This secret code seems invalid. Please check and try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 md:p-6 relative overflow-hidden font-sans">
      
      {/* Animated stars background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>

      <AnimatePresence mode="wait">
        {!showGenerator ? (
          <motion.div 
            key="landing"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-lg z-10"
          >
            {/* Main Card */}
            <div className="bg-white/10 backdrop-blur-2xl p-8 md:p-12 rounded-3xl border border-white/20 shadow-2xl">
              
              {/* Logo */}
              <motion.div 
                className="flex justify-center mb-8"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.2 }}
              >
                <div className="relative">
                  <div className="w-20 h-20 bg-gradient-to-br from-pink-500 via-rose-500 to-red-500 rounded-2xl flex items-center justify-center shadow-lg shadow-pink-500/30 rotate-12">
                    <Heart className="text-white w-10 h-10 fill-white -rotate-12" />
                  </div>
                  <motion.div
                    className="absolute -top-2 -right-2"
                    animate={{ rotate: [0, 20, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Sparkles className="w-6 h-6 text-yellow-400" />
                  </motion.div>
                </div>
              </motion.div>

              <h1 className="text-4xl md:text-5xl font-bold text-center text-white mb-3 tracking-tight">
                Romantic AI
              </h1>
              <p className="text-center text-white/60 mb-10 text-lg flex items-center justify-center gap-2">
                Unlock a secret message crafted just for you
                <Sparkles className="w-4 h-4 text-yellow-400" />
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 rounded-2xl blur opacity-30 group-hover:opacity-50 transition-opacity"></div>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 w-5 h-5" />
                    <input
                      type="text"
                      value={code}
                      onChange={(e) => {
                        setCode(e.target.value);
                        setError('');
                      }}
                      placeholder="Paste your secret code here..."
                      className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder:text-white/40 focus:ring-2 focus:ring-pink-500/50 focus:border-pink-500/50 outline-none transition-all text-lg"
                    />
                  </div>
                </div>

                {error && (
                  <motion.p 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-400 text-sm text-center bg-red-500/10 border border-red-500/20 p-3 rounded-xl"
                  >
                    {error}
                  </motion.p>
                )}

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-gradient-to-r from-pink-500 via-rose-500 to-red-500 text-white rounded-2xl font-semibold text-lg shadow-lg shadow-pink-500/30 hover:shadow-pink-500/50 transition-all flex items-center justify-center gap-3 group"
                >
                  <span>Reveal My Message</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </form>

              <div className="mt-10 pt-8 border-t border-white/10 text-center">
                <p className="text-white/40 text-sm mb-3">Don't have a code?</p>
                <button
                  onClick={() => setShowGenerator(true)}
                  className="inline-flex items-center gap-2 text-pink-400 hover:text-pink-300 transition-colors font-medium"
                >
                  <Heart className="w-4 h-4" />
                  Create a secret message for someone special
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="generator"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-lg z-10"
          >
            {/* Back Button - Fixed at top with proper styling */}
            <motion.button
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              onClick={() => setShowGenerator(false)}
              className="mb-6 flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full text-white/80 hover:text-white transition-all group border border-white/10"
            >
              <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span className="text-sm font-medium">Back to main</span>
            </motion.button>
            
            <CodeGenerator />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
