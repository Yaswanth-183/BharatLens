//Chatbot.jsx
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Send, User, Bot, Volume2, MicOff, Loader2 } from 'lucide-react';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';

const Chatbot = () => {
  const [messages, setMessages] = useState([
    { id: 1, text: "Namaste! I am your BharatLens assistant. How can I help you with your loan or safety today?", sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition
  } = useSpeechRecognition();

  // Update input field as user speaks
  useEffect(() => {
    if (transcript) {
      setInput(transcript);
    }
  }, [transcript]);

  // Auto-scroll to bottom
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = async (text) => {
    const messageText = text || input;
    if (!messageText.trim()) return;

    // Add User Message
    const userMsg = { id: Date.now(), text: messageText, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    resetTranscript();
    
    // Trigger Bot "Thinking"
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      const botReplies = [
        "Your recent UPI transaction of ₹500 to 'Kirana Store' looks 100% safe. ✅",
        "Based on your electricity bill history, your Credit Trust Score has increased by 15 points! 📈",
        "Warning: A login attempt was detected from a new device in another city. Was this you? ⚠️",
        "Good news! You are now eligible for a micro-loan of ₹25,000 for agricultural seeds. 🌾"
      ];
      const randomReply = botReplies[Math.floor(Math.random() * botReplies.length)];
      
      setMessages(prev => [...prev, { id: Date.now() + 1, text: randomReply, sender: 'bot' }]);
    }, 1500);
  };

  const toggleListening = () => {
    if (listening) {
      SpeechRecognition.stopListening();
    } else {
      resetTranscript();
      SpeechRecognition.startListening({ continuous: true, language: 'en-IN' });
    }
  };

  if (!browserSupportsSpeechRecognition) {
    return <div className="p-4 bg-red-50 text-red-500 rounded-lg">Browser does not support speech recognition.</div>;
  }

  return (
    <div className="flex flex-col h-[600px] w-full max-w-md mx-auto bg-white dark:bg-surface rounded-card shadow-2xl border border-neutral/10 overflow-hidden">
      
      {/* Chat Header */}
      <div className="bg-primary p-4 text-white flex items-center justify-between shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <Bot size={24} />
          </div>
          <div>
            <h3 className="font-bold leading-tight">BharatLens Sahayak</h3>
            <p className="text-[10px] opacity-80 uppercase tracking-widest">AI Financial Guide</p>
          </div>
        </div>
        <div className="flex gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
        <AnimatePresence>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[85%] p-4 rounded-2xl shadow-sm text-sm font-medium leading-relaxed ${
                msg.sender === 'user' 
                ? 'bg-primary text-white rounded-tr-none' 
                : 'bg-white border border-neutral/10 text-text-primary rounded-tl-none'
              }`}>
                {msg.text}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isTyping && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
            <div className="bg-white border border-neutral/10 p-3 rounded-2xl rounded-tl-none flex gap-1">
              <span className="w-1.5 h-1.5 bg-neutral/40 rounded-full animate-bounce" />
              <span className="w-1.5 h-1.5 bg-neutral/40 rounded-full animate-bounce [animation-delay:0.2s]" />
              <span className="w-1.5 h-1.5 bg-neutral/40 rounded-full animate-bounce [animation-delay:0.4s]" />
            </div>
          </motion.div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-neutral/10">
        <div className="relative flex items-center gap-2">
          
          {/* Voice Button */}
          <button 
            onClick={toggleListening}
            className={`p-3 rounded-full transition-all ${
              listening 
              ? 'bg-danger text-white animate-pulse' 
              : 'bg-gray-100 text-neutral hover:bg-primary/10 hover:text-primary'
            }`}
          >
            {listening ? <MicOff size={20} /> : <Mic size={20} />}
          </button>

          <input 
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={listening ? "Listening..." : "Ask about your credit score..."}
            className="flex-1 bg-gray-50 border border-neutral/20 p-3 rounded-full text-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          />

          <button 
            onClick={() => handleSend()}
            disabled={!input.trim()}
            className="p-3 bg-primary text-white rounded-full disabled:opacity-50 disabled:grayscale hover:scale-105 transition-transform"
          >
            <Send size={20} />
          </button>
        </div>
        
        {listening && (
          <motion.p 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="text-[10px] text-danger font-bold text-center mt-2 tracking-widest uppercase"
          >
            Recording Audio... Speak Now
          </motion.p>
        )}
      </div>
    </div>
  );
};

export default Chatbot;