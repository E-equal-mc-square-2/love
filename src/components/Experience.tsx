import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Mail, ArrowRight, X, MessageCircleHeart, ChevronLeft, Check, XCircle } from 'lucide-react';
import { RomanticSecret } from '../lib/types';
import { generateRomanticMessage } from '../lib/openrouter';

// Sad cat emojis for the No button interactions
const SAD_CAT_EMOJIS = ['😿', '🙀', '😾', '😿', '🙀', '😾'];

interface ExperienceProps {
  secret: RomanticSecret;
  onBack: () => void;
}

export function Experience({ secret, onBack }: ExperienceProps) {
  const [messages, setMessages] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);
  const [viewState, setViewState] = useState<'reading' | 'full' | 'question' | 'success'>('reading');
  
  // Yes/No Game State
  const [noCount, setNoCount] = useState(0);
  const MAX_NO_CLICKS = 6;

  useEffect(() => {
    const fetchMessage = async () => {
      setLoading(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 1500));
        const result = await generateRomanticMessage(secret);
        setMessages(result);
      } catch (error) {
        console.error(error);
        setMessages(["My heart is overwhelmed, but know that I love you."]);
      } finally {
        setLoading(false);
      }
    };
    fetchMessage();
  }, [secret]);

  const handleNext = () => {
    if (currentStep < messages.length) {
      setCurrentStep(prev => prev + 1);
    } else {
      setViewState('full');
    }
  };

  const handleNoClick = () => {
    if (noCount < MAX_NO_CLICKS) {
      setNoCount(prev => prev + 1);
    }
  };

  const getNoButtonText = () => {
    const texts = [
      "No",
      "Are you sure?",
      "Really?",
      "Think again!",
      "Please?",
      "Last chance!",
    ];
    return texts[Math.min(noCount, texts.length - 1)];
  };

  const getCurrentSadCat = () => {
    return SAD_CAT_EMOJIS[Math.min(noCount - 1, SAD_CAT_EMOJIS.length - 1)];
  };

  // Calculate button sizes based on noCount
  const yesScale = 1 + (noCount * 0.25);
  const noScale = Math.max(0.3, 1 - (noCount * 0.12));
  const noOpacity = noCount >= MAX_NO_CLICKS ? 0 : 1;

  // Loading State
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8 text-center relative overflow-hidden">
        {/* Animated particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            <Heart className="w-4 h-4 text-pink-400/30 fill-pink-400/30" />
          </motion.div>
        ))}

        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
          }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-pink-500/30 rounded-full blur-2xl animate-pulse"></div>
          <Heart className="w-24 h-24 text-pink-500 fill-pink-500 relative z-10" />
        </motion.div>
        
        <motion.h2 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-8 text-2xl text-white font-medium"
        >
          Crafting something special...
        </motion.h2>
        <p className="mt-2 text-white/50">Please wait a moment</p>
      </div>
    );
  }

  // Success View
  if (viewState === 'success') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-pink-900 p-6 text-center relative overflow-hidden">
        {/* Celebration hearts - falling gently */}
        {[...Array(50)].map((_, i) => {
          const size = 10 + Math.random() * 20;
          const delay = Math.random() * 5;
          const duration = 4 + Math.random() * 4;
          const startX = Math.random() * 100;
          
          return (
            <motion.div
              key={i}
              className="absolute pointer-events-none"
              style={{ left: `${startX}%` }}
              initial={{ y: -50, opacity: 0, rotate: 0 }}
              animate={{ 
                y: '110vh', 
                opacity: [0, 1, 1, 0],
                rotate: Math.random() > 0.5 ? 360 : -360,
              }}
              transition={{ 
                duration: duration, 
                repeat: Infinity, 
                delay: delay,
                ease: "linear"
              }}
            >
              <Heart 
                className="text-pink-400 fill-pink-400" 
                style={{ 
                  width: size, 
                  height: size,
                  opacity: 0.4 + Math.random() * 0.4
                }} 
              />
            </motion.div>
          );
        })}

        {/* Sparkle effects */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={`sparkle-${i}`}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [0, 1, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          >
            <Sparkles className="text-yellow-300 w-4 h-4" />
          </motion.div>
        ))}

        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="relative z-10"
        >
          {/* Glowing ring */}
          <motion.div 
            className="absolute inset-0 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full blur-2xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <div className="relative bg-gradient-to-br from-pink-500 to-red-500 p-8 rounded-full shadow-2xl">
            <Heart className="w-20 h-20 md:w-24 md:h-24 text-white fill-white" />
          </div>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-5xl md:text-7xl text-white font-bold mt-10 z-10 flex items-center gap-4"
        >
          <span>Yay!</span>
          <motion.div
            animate={{ rotate: [0, 15, -15, 0] }}
            transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 1 }}
          >
            <Sparkles className="w-12 h-12 md:w-16 md:h-16 text-yellow-300" />
          </motion.div>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ delay: 0.5 }}
          className="text-xl md:text-2xl text-pink-200 mt-4 z-10 max-w-md"
        >
          You just made someone incredibly happy!
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-8 z-10 flex items-center gap-2 text-pink-300"
        >
          <Heart className="w-5 h-5 fill-pink-300" />
          <span>Love wins</span>
          <Heart className="w-5 h-5 fill-pink-300" />
        </motion.div>

        <motion.button 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          onClick={onBack} 
          className="mt-12 text-white/50 hover:text-white z-10 transition-colors flex items-center gap-2 hover:gap-3"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to start
        </motion.button>
      </div>
    );
  }

  // Question View with Yes/No Buttons
  if (viewState === 'question') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6 relative overflow-hidden">
        {/* Subtle floating hearts background */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-pink-500/5"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 5, -5, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 6 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          >
            <Heart size={40 + Math.random() * 60} fill="currentColor" />
          </motion.div>
        ))}

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center z-10 w-full max-w-2xl px-4"
        >
          {/* Sad Cat Emoji - appears when clicking No */}
          <AnimatePresence>
            {noCount > 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.5 }}
                className="mb-8"
              >
                <motion.div
                  key={noCount}
                  initial={{ scale: 0.5, rotate: -10 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  className="text-8xl md:text-9xl mb-4"
                >
                  {getCurrentSadCat()}
                </motion.div>
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-white/70 text-base md:text-lg font-medium"
                >
                  {noCount === 1 && "Meow... don't make me sad..."}
                  {noCount === 2 && "The kitty is getting sadder..."}
                  {noCount === 3 && "Please reconsider... meow..."}
                  {noCount === 4 && "I can't take it anymore..."}
                  {noCount === 5 && "One more chance? Purr..."}
                  {noCount >= 6 && "The kitty has given up... 💔"}
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Question */}
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className={noCount > 0 ? "mb-8" : "mb-12"}
          >
            {noCount === 0 && (
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-pink-500 to-rose-600 rounded-full mb-6 shadow-lg shadow-pink-500/30">
                <MessageCircleHeart className="w-10 h-10 text-white" />
              </div>
            )}
            
            <h2 className="text-2xl md:text-4xl font-bold text-white leading-tight">
              {secret.finalQuestion || "Do you love me?"}
            </h2>
          </motion.div>

          {/* Buttons Container */}
          <div className="flex flex-col items-center gap-6 w-full max-w-md mx-auto">
            {/* Yes Button - grows with each No click */}
            <motion.button
              layout
              animate={{ 
                scale: yesScale,
              }}
              whileHover={{ 
                scale: yesScale * 1.05,
              }}
              whileTap={{ scale: yesScale * 0.95 }}
              onClick={() => setViewState('success')}
              className="relative group overflow-hidden rounded-2xl shadow-2xl"
              style={{ 
                zIndex: 20,
                boxShadow: `0 ${10 + noCount * 3}px ${30 + noCount * 5}px rgba(34, 197, 94, ${0.3 + noCount * 0.05})`,
              }}
            >
              {/* 3D effect - top highlight */}
              <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/30 to-transparent rounded-t-2xl"></div>
              
              {/* Main gradient background */}
              <div className="absolute inset-0 bg-gradient-to-b from-emerald-400 via-green-500 to-green-600"></div>
              
              {/* Inner shadow for depth */}
              <div className="absolute inset-0 shadow-inner rounded-2xl"></div>
              
              {/* Shimmer effect */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              />
              
              {/* Button content */}
              <div className="relative flex items-center justify-center gap-3 text-white font-bold py-5 px-12 text-xl md:text-2xl">
                <Check className="w-7 h-7" strokeWidth={3} />
                <span>Yes, I do!</span>
                <Heart className="w-6 h-6 fill-white" />
              </div>
              
              {/* Bottom edge for 3D effect */}
              <div className="absolute inset-x-0 bottom-0 h-2 bg-green-700 rounded-b-2xl"></div>
            </motion.button>

            {/* No Button - shrinks with each click */}
            <AnimatePresence>
              {noOpacity > 0 && (
                <motion.button
                  layout
                  initial={{ scale: 1, opacity: 1 }}
                  animate={{ 
                    scale: noScale,
                    opacity: noOpacity,
                  }}
                  exit={{ scale: 0, opacity: 0, y: 20 }}
                  whileHover={{ scale: noScale * 1.03 }}
                  whileTap={{ scale: noScale * 0.95 }}
                  onClick={handleNoClick}
                  className="relative group rounded-xl overflow-hidden shadow-lg"
                  style={{ 
                    zIndex: 10,
                    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.3)',
                  }}
                >
                  {/* 3D effect - top highlight */}
                  <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent rounded-t-xl"></div>
                  
                  {/* Main gradient background */}
                  <div className="absolute inset-0 bg-gradient-to-b from-slate-500 via-slate-600 to-slate-700"></div>
                  
                  {/* Button content */}
                  <div className="relative flex items-center justify-center gap-2 text-white/80 font-medium py-3 px-8 text-base">
                    <XCircle className="w-5 h-5" />
                    <span>{getNoButtonText()}</span>
                  </div>
                  
                  {/* Bottom edge for 3D effect */}
                  <div className="absolute inset-x-0 bottom-0 h-1 bg-slate-800 rounded-b-xl"></div>
                </motion.button>
              )}
            </AnimatePresence>

            {/* Encouraging message */}
            {noCount > 0 && noCount < MAX_NO_CLICKS && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-2 flex items-center gap-2 text-pink-300/80 text-sm"
              >
                <Sparkles className="w-4 h-4" />
                <span>The Yes button looks more appealing now...</span>
              </motion.div>
            )}

            {noCount >= MAX_NO_CLICKS && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-white/60 text-sm mt-2"
              >
                There's only one choice left...
              </motion.p>
            )}
          </div>
        </motion.div>
      </div>
    );
  }

  // Full Letter View
  if (viewState === 'full') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 md:p-8 overflow-y-auto">
        {/* Background decoration */}
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto relative z-10 my-8"
        >
          {/* Letter Paper */}
          <div className="bg-white/95 backdrop-blur-xl p-8 md:p-16 rounded-3xl shadow-2xl relative overflow-hidden">
            {/* Decorative corner */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-pink-100 to-transparent rounded-bl-full"></div>
            
            <button 
              onClick={onBack} 
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors p-2 hover:bg-gray-100 rounded-full z-20"
            >
              <X size={20} />
            </button>
            
            <div className="text-center mb-10">
              <Heart className="w-12 h-12 text-pink-500 fill-pink-500 mx-auto mb-4" />
              <h1 className="text-3xl md:text-4xl text-gray-800 font-serif font-bold">
                Dearest {secret.receiverName},
              </h1>
            </div>

            <div className="space-y-6 text-lg md:text-xl text-gray-700 leading-relaxed font-serif">
              {messages.map((msg, idx) => (
                <motion.p 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.2 }}
                  className="first-letter:text-4xl first-letter:font-bold first-letter:text-pink-500 first-letter:mr-1 first-letter:float-left"
                >
                  {msg}
                </motion.p>
              ))}
            </div>

            <div className="mt-16 text-center border-t border-pink-100 pt-10">
              <p className="text-xl text-pink-400 italic font-serif">
                Forever Yours,
              </p>
              <p className="text-2xl text-gray-800 mt-2 font-bold font-serif flex items-center justify-center gap-2">
                {secret.senderName}
                <Heart className="w-5 h-5 text-pink-500 fill-pink-500 inline" />
              </p>
            </div>

            <div className="mt-12 text-center">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setViewState('question')}
                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-2xl font-bold shadow-lg shadow-pink-500/30 hover:shadow-pink-500/50 transition-all text-lg"
              >
                <MessageCircleHeart size={22} />
                I have something to ask you...
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // Step-by-Step Reading Experience
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6 relative overflow-hidden">
      {/* Floating hearts background */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-pink-500/20"
          style={{
            left: `${Math.random() * 100}%`,
          }}
          initial={{ y: '100vh' }}
          animate={{ y: '-100px' }}
          transition={{ 
            duration: 15 + Math.random() * 10, 
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 5
          }}
        >
          <Heart size={20 + Math.random() * 40} fill="currentColor" />
        </motion.div>
      ))}

      <AnimatePresence mode="wait">
        {currentStep === 0 ? (
          // Envelope View
          <motion.div 
            key="envelope"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.2, opacity: 0 }}
            className="cursor-pointer group z-10"
            onClick={handleNext}
          >
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
              
              <div className="relative bg-white/10 backdrop-blur-xl p-12 md:p-16 rounded-3xl border border-white/20 transform transition-all duration-300 group-hover:scale-105 shadow-2xl">
                <div className="relative">
                  <Mail className="w-32 h-32 md:w-40 md:h-40 text-pink-400 mx-auto mb-6" />
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                  >
                    <Heart className="w-12 h-12 text-red-500 fill-red-500" />
                  </motion.div>
                </div>
                
                <h2 className="text-2xl md:text-3xl text-white text-center font-bold">
                  A Message for {secret.receiverName}
                </h2>
                <p className="text-center text-pink-300 mt-4 text-lg flex items-center justify-center gap-2">
                From {secret.senderName}
                <Heart className="w-4 h-4 fill-pink-300" />
              </p>
                <p className="text-center text-white/50 mt-6 text-sm tracking-wider uppercase">
                  Tap to open
                </p>
              </div>
            </div>
          </motion.div>
        ) : (
          // Reading Steps
          <motion.div 
            key={`step-${currentStep}`}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="max-w-2xl w-full z-10"
          >
            <div className="relative">
              {/* Glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 to-purple-500/20 rounded-3xl blur-xl"></div>
              
              <div className="relative bg-white/10 backdrop-blur-xl p-8 md:p-12 rounded-3xl border border-white/20 shadow-2xl">
                {/* Progress indicator */}
                <div className="flex justify-center gap-2 mb-8">
                  {messages.map((_, idx) => (
                    <div 
                      key={idx}
                      className={`w-2 h-2 rounded-full transition-all ${
                        idx < currentStep ? 'bg-pink-500' : 'bg-white/20'
                      }`}
                    />
                  ))}
                </div>

                <button 
                  onClick={onBack} 
                  className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-full"
                >
                  <X size={20} />
                </button>

                {/* Heart icon */}
                <div className="flex justify-center mb-6">
                  <div className="bg-gradient-to-r from-pink-500 to-rose-500 rounded-full p-4 shadow-lg shadow-pink-500/30">
                    <Heart className="w-8 h-8 text-white fill-white" />
                  </div>
                </div>
                
                {/* Message content */}
                <div className="text-center text-white text-xl md:text-2xl leading-relaxed font-serif italic px-4">
                  <span className="text-pink-400 text-4xl">"</span>
                  {messages[currentStep - 1]}
                  <span className="text-pink-400 text-4xl">"</span>
                </div>

                <div className="mt-10 flex justify-center">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleNext}
                    className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-2xl font-bold shadow-lg shadow-pink-500/30 hover:shadow-pink-500/50 transition-all text-lg"
                  >
                    {currentStep < messages.length ? (
                      <>
                        Continue <ArrowRight size={20} />
                      </>
                    ) : (
                      <>
                        Read Full Letter <Sparkles size={20} />
                      </>
                    )}
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
