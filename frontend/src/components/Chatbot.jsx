import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Send, Bot, MicOff } from 'lucide-react';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import { sendChatMessage } from '../services/api';
import useAuthStore from '../store/authStore';

const Chatbot = () => {
  const { language, userName } = useAuthStore();

  const WELCOME = {
    en: `Hello ${userName}! I'm your BharatLens assistant. Ask me about loans, credit scores, or transaction safety.`,
    hi: `नमस्ते ${userName}! मैं आपका BharatLens सहायक हूँ। लोन, क्रेडिट स्कोर, या लेन-देन के बारे में पूछें।`,
    ta: `வணக்கம் ${userName}! நான் உங்கள் BharatLens உதவியாளர். கடன், கடன் மதிப்பெண் பற்றி கேளுங்கள்.`,
    te: `నమస్కారం ${userName}! నేను మీ BharatLens సహాయకుడు. రుణాలు, క్రెడిట్ స్కోర్ గురించి అడగండి.`,
  };

  const PLACEHOLDER = {
    en: 'Ask about loans or credit score...',
    hi: 'लोन या क्रेडिट स्कोर के बारे में पूछें...',
    ta: 'கடன் அல்லது மதிப்பெண் பற்றி கேளுங்கள்...',
    te: 'రుణాలు లేదా క్రెడిట్ స్కోర్ గురించి అడగండి...',
  };

  const [messages, setMessages] = useState([
    { id: 1, text: WELCOME[language] || WELCOME.en, sender: 'bot' },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  const { transcript, listening, resetTranscript, browserSupportsSpeechRecognition } =
    useSpeechRecognition();

  useEffect(() => { if (transcript) setInput(transcript); }, [transcript]);
  useEffect(() => { scrollRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, isTyping]);

  const handleSend = async (text) => {
    const messageText = (text || input).trim();
    if (!messageText) return;

    const userMsg = { id: Date.now(), text: messageText, sender: 'user' };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    resetTranscript();
    setIsTyping(true);

    try {
      const data = await sendChatMessage({
        message: messageText,
        language: language || 'en',
      });
      setMessages((prev) => [...prev, { id: Date.now() + 1, text: data.response, sender: 'bot' }]);
    } catch {
      // Fallback if backend is down
      const fallbacks = {
        en: 'Your credit score determines your loan eligibility. Complete the Credit Score form to get your score.',
        hi: 'आपका क्रेडिट स्कोर आपकी लोन पात्रता निर्धारित करता है। स्कोर पाने के लिए फॉर्म भरें।',
        ta: 'உங்கள் கடன் மதிப்பெண் கடன் தகுதியை தீர்மானிக்கிறது. படிவத்தை நிரப்பவும்.',
        te: 'మీ క్రెడిట్ స్కోర్ రుణ అర్హతను నిర్ణయిస్తుంది. ఫారమ్ పూరించండి.',
      };
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, text: fallbacks[language] || fallbacks.en, sender: 'bot' },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const toggleListening = () => {
    if (listening) {
      SpeechRecognition.stopListening();
    } else {
      resetTranscript();
      SpeechRecognition.startListening({
        continuous: true,
        language: language === 'hi' ? 'hi-IN' : language === 'ta' ? 'ta-IN' : language === 'te' ? 'te-IN' : 'en-IN',
      });
    }
  };

  return (
    <div className="flex flex-col h-[500px] w-full bg-white dark:bg-surface rounded-card shadow-xl border border-neutral/10 overflow-hidden">

      {/* Header */}
      <div className="bg-primary p-4 text-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center">
            <Bot size={20} />
          </div>
          <div>
            <h3 className="font-bold text-sm leading-tight">BharatLens Sahayak</h3>
            <p className="text-[10px] opacity-70 uppercase tracking-widest">AI Financial Guide</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="text-[10px] opacity-80">Live</span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50/50">
        <AnimatePresence>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[82%] p-3 rounded-2xl text-sm font-medium leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-primary text-white rounded-tr-none'
                  : 'bg-white border border-neutral/10 text-text-primary rounded-tl-none shadow-sm'
              }`}>
                {msg.text}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isTyping && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
            <div className="bg-white border border-neutral/10 p-3 rounded-2xl rounded-tl-none flex gap-1 shadow-sm">
              <span className="w-1.5 h-1.5 bg-neutral/40 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-1.5 h-1.5 bg-neutral/40 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-1.5 h-1.5 bg-neutral/40 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </motion.div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* Input */}
      <div className="p-3 bg-white border-t border-neutral/10">
        <div className="flex items-center gap-2">
          {browserSupportsSpeechRecognition && (
            <button
              onClick={toggleListening}
              className={`p-2.5 rounded-full transition-all flex-shrink-0 ${
                listening
                  ? 'bg-danger text-white animate-pulse'
                  : 'bg-gray-100 text-neutral hover:bg-primary/10 hover:text-primary'
              }`}
            >
              {listening ? <MicOff size={18} /> : <Mic size={18} />}
            </button>
          )}
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={listening ? 'Listening...' : (PLACEHOLDER[language] || PLACEHOLDER.en)}
            className="flex-1 bg-gray-50 border border-neutral/20 p-2.5 rounded-full text-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          />
          <button
            onClick={() => handleSend()}
            disabled={!input.trim() && !isTyping}
            className="p-2.5 bg-primary text-white rounded-full disabled:opacity-40 hover:scale-105 transition-transform flex-shrink-0"
          >
            <Send size={18} />
          </button>
        </div>
        {listening && (
          <p className="text-[10px] text-danger font-bold text-center mt-2 tracking-widest uppercase animate-pulse">
            Recording... Speak Now
          </p>
        )}
      </div>
    </div>
  );
};

export default Chatbot;