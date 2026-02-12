import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Heart, Check, Sparkles } from 'lucide-react';
import { RomanticSecret } from '../lib/types';
import { encodeSecret } from '../utils/base64';

const LANGUAGES = [
  'English',
  'Spanish',
  'French',
  'German',
  'Italian',
  'Portuguese',
  'Japanese',
  'Korean',
  'Chinese',
  'Russian',
  'Hindi',
  'Arabic',
  'Vietnamese',
  'Thai',
  'Indonesian',
  'Turkish',
  'Filipino',
  'Polish',
  'Dutch',
  'Swedish',
  'Other'
];

export function CodeGenerator() {
  const [formData, setFormData] = useState<RomanticSecret>({
    senderName: '',
    senderGender: 'Male',
    receiverName: '',
    language: 'English',
    senderOpinion: '',
    message: '',
    finalQuestion: 'Do you love me?'
  });
  const [customLanguage, setCustomLanguage] = useState('');
  const [generatedCode, setGeneratedCode] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    if (!formData.senderName || !formData.receiverName || !formData.message) {
      alert('Please fill in all required fields');
      return;
    }

    const dataToEncode = {
      ...formData,
      language: formData.language === 'Other' ? customLanguage : formData.language
    };

    const jsonString = JSON.stringify(dataToEncode);
    const base64 = encodeSecret(jsonString);
    setGeneratedCode(base64);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full bg-white/10 backdrop-blur-2xl rounded-3xl border border-white/20 shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 p-6 border-b border-white/10">
        <div className="flex items-center justify-center gap-3 mb-2">
          <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-600 rounded-xl flex items-center justify-center">
            <Heart className="w-5 h-5 text-white fill-white" />
          </div>
          <h2 className="text-2xl font-bold text-white">Create Secret Message</h2>
        </div>
        <p className="text-white/50 text-center text-sm">Fill in the details to generate a secret code</p>
      </div>

      {/* Form */}
      <div className="p-6 space-y-5 max-h-[55vh] overflow-y-auto custom-scrollbar">
        {/* Row: Sender Name & Gender */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-white/70 mb-2">Your Name *</label>
            <input
              type="text"
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/30 focus:ring-2 focus:ring-pink-500/50 focus:border-pink-500/50 outline-none transition-all"
              placeholder="Romeo"
              value={formData.senderName}
              onChange={(e) => setFormData({ ...formData, senderName: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-white/70 mb-2">Your Gender</label>
            <select
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:ring-2 focus:ring-pink-500/50 focus:border-pink-500/50 outline-none transition-all appearance-none cursor-pointer"
              value={formData.senderGender}
              onChange={(e) => setFormData({ ...formData, senderGender: e.target.value })}
            >
              <option value="Male" className="bg-gray-900">Male</option>
              <option value="Female" className="bg-gray-900">Female</option>
              <option value="Non-binary" className="bg-gray-900">Non-binary</option>
              <option value="Other" className="bg-gray-900">Other</option>
            </select>
          </div>
        </div>

        {/* Receiver Name */}
        <div>
          <label className="block text-sm font-medium text-white/70 mb-2">Their Name *</label>
          <input
            type="text"
            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/30 focus:ring-2 focus:ring-pink-500/50 focus:border-pink-500/50 outline-none transition-all"
            placeholder="Juliet"
            value={formData.receiverName}
            onChange={(e) => setFormData({ ...formData, receiverName: e.target.value })}
          />
        </div>

        {/* Language */}
        <div>
          <label className="block text-sm font-medium text-white/70 mb-2">Letter Language</label>
          <select
            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:ring-2 focus:ring-pink-500/50 focus:border-pink-500/50 outline-none transition-all appearance-none cursor-pointer"
            value={LANGUAGES.includes(formData.language) ? formData.language : 'Other'}
            onChange={(e) => {
              const val = e.target.value;
              if (val === 'Other') {
                setFormData({ ...formData, language: 'Other' });
              } else {
                setFormData({ ...formData, language: val });
                setCustomLanguage('');
              }
            }}
          >
            {LANGUAGES.map(lang => (
              <option key={lang} value={lang} className="bg-gray-900">{lang}</option>
            ))}
          </select>
          
          {/* Custom Language Input */}
          {formData.language === 'Other' && (
            <input
              type="text"
              className="w-full mt-3 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/30 focus:ring-2 focus:ring-pink-500/50 focus:border-pink-500/50 outline-none transition-all"
              placeholder="Type your language (e.g., Tagalog, Swahili)"
              value={customLanguage}
              onChange={(e) => setCustomLanguage(e.target.value)}
            />
          )}
        </div>

        {/* Final Question */}
        <div>
          <label className="block text-sm font-medium text-white/70 mb-2">Final Question</label>
          <input
            type="text"
            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/30 focus:ring-2 focus:ring-pink-500/50 focus:border-pink-500/50 outline-none transition-all"
            placeholder="Do you love me?"
            value={formData.finalQuestion || ''}
            onChange={(e) => setFormData({ ...formData, finalQuestion: e.target.value })}
          />
          <p className="text-white/30 text-xs mt-1">This question will appear after they read your letter</p>
        </div>
        
        {/* Opinion */}
        <div>
          <label className="block text-sm font-medium text-white/70 mb-2">What You Think of Them</label>
          <textarea
            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/30 focus:ring-2 focus:ring-pink-500/50 focus:border-pink-500/50 outline-none transition-all resize-none"
            placeholder="She has the kindest heart, her smile lights up my world..."
            rows={2}
            value={formData.senderOpinion}
            onChange={(e) => setFormData({ ...formData, senderOpinion: e.target.value })}
          />
        </div>

        {/* Main Message */}
        <div>
          <label className="block text-sm font-medium text-white/70 mb-2">Your Message *</label>
          <textarea
            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/30 focus:ring-2 focus:ring-pink-500/50 focus:border-pink-500/50 outline-none transition-all resize-none"
            placeholder="I want to tell her that she means everything to me and I can't imagine life without her..."
            rows={3}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          />
        </div>
      </div>

      {/* Actions */}
      <div className="p-6 bg-white/5 border-t border-white/10">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleGenerate}
          className="w-full py-4 bg-gradient-to-r from-pink-500 via-rose-500 to-red-500 text-white rounded-xl font-semibold text-lg shadow-lg shadow-pink-500/30 hover:shadow-pink-500/50 transition-all flex items-center justify-center gap-2"
        >
          <Sparkles className="w-5 h-5" />
          Generate Secret Code
        </motion.button>

        {generatedCode && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-5 p-4 bg-green-500/10 border border-green-500/30 rounded-xl"
          >
            <p className="text-xs text-green-400 font-semibold mb-2 uppercase tracking-wider flex items-center gap-2">
              <Check className="w-4 h-4" />
              Your Secret Code
            </p>
            <div className="flex items-center gap-2">
              <code className="flex-1 block p-3 bg-black/30 rounded-lg text-xs break-all text-white/80 font-mono max-h-20 overflow-y-auto">
                {generatedCode}
              </code>
              <button 
                onClick={copyToClipboard}
                className={`p-3 rounded-lg transition-all ${copied ? 'bg-green-500 text-white' : 'bg-white/10 text-white/70 hover:bg-white/20'}`}
              >
                {copied ? <Check size={18} /> : <Copy size={18} />}
              </button>
            </div>
            <p className="mt-3 text-xs text-white/40 text-center flex items-center justify-center gap-1">
              Send this code and website URL to your special someone
              <Heart className="w-3 h-3 fill-white/40" />
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
