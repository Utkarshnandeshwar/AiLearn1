import React, { useState, useEffect, useRef } from 'react';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bot,
  User,
  Send,
  Mic,
  MicOff,
  Search,
  Sparkles,
  Loader2,
  Copy,
  Check,
  RotateCcw,
  BookOpen
} from 'lucide-react';

const AiChat = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  const { showToast } = useToast();
  const messagesEndRef = useRef(null);

  useEffect(() => {
    fetchHistory();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const fetchHistory = async () => {
    try {
      const res = await api.get('/chat/history');
      if (res.data) {
        // Convert chat history into standard message flow
        const formatted = [];
        res.data.reverse().forEach((item) => {
          formatted.push({ id: item.id + '_q', sender: 'user', text: item.question, time: item.createdAt });
          formatted.push({ id: item.id + '_a', sender: 'ai', text: item.answer, time: item.createdAt });
        });
        setMessages(formatted);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSend = async (textToSend = input) => {
    if (!textToSend.trim()) return;

    const userMsg = { id: Date.now() + '_q', sender: 'user', text: textToSend };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await api.post('/chat', { question: textToSend });
      if (res.data) {
        const aiMsg = { id: res.data.id + '_a', sender: 'ai', text: res.data.answer };
        setMessages((prev) => [...prev, aiMsg]);
      }
    } catch (err) {
      showToast(err || 'Failed to get answer from AI', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Web Speech API Voice Recognition
  const toggleVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      showToast('Voice input is not supported in this browser.', 'error');
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
      showToast('Listening... Speak your question clearly', 'info');
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      setIsListening(false);
      showToast('Voice captured!', 'success');
    };

    recognition.onerror = () => {
      setIsListening(false);
      showToast('Voice input failed. Please try again.', 'error');
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    showToast('Answer copied to clipboard!', 'success');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const quickPrompts = [
    'Explain Newton\'s Laws of Motion with examples',
    'How does binary search tree balancing work?',
    'What are the key principles of microservice architecture?',
    'Summarize key themes in Hamlet',
  ];

  const filteredMessages = messages.filter((m) =>
    searchQuery ? m.text.toLowerCase().includes(searchQuery.toLowerCase()) : true
  );

  return (
    <div className="h-[calc(100vh-7rem)] flex flex-col glass-panel rounded-3xl border border-slate-800 overflow-hidden">
      {/* Chat Header */}
      <div className="p-4 md:p-6 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-600 to-purple-600 flex items-center justify-center shadow-lg shadow-brand-500/20">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="font-bold text-base text-white flex items-center gap-2">
              AI Chat Tutor
            </h2>
            <p className="text-xs text-slate-400">Ask any subject question for instant detailed guidance</p>
          </div>
        </div>

        {/* Search Chat History */}
        <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs w-48 md:w-64">
          <Search className="w-3.5 h-3.5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search chat history..."
            className="bg-transparent border-none outline-none text-white placeholder-slate-500 w-full"
          />
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 p-4 md:p-6 overflow-y-auto space-y-6">
        {filteredMessages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6">
            <div className="w-16 h-16 rounded-3xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center mb-4">
              <Sparkles className="w-8 h-8 text-brand-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">How can I help your learning today?</h3>
            <p className="text-xs text-slate-400 max-w-md mb-6">
              Ask any question, request complex concept breakdowns, or select a quick starter prompt below:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl w-full">
              {quickPrompts.map((prompt, index) => (
                <button
                  key={index}
                  onClick={() => handleSend(prompt)}
                  className="p-3 rounded-2xl glass-card hover:bg-slate-800 text-left text-xs text-slate-300 transition-all border border-slate-800 hover:border-brand-500/40"
                >
                  💡 "{prompt}"
                </button>
              ))}
            </div>
          </div>
        ) : (
          filteredMessages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.sender === 'ai' && (
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-brand-600 to-purple-600 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 text-white" />
                </div>
              )}

              <div className={`max-w-2xl rounded-2xl p-4 text-xs leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-brand-600 text-white rounded-tr-none'
                  : 'glass-card border border-slate-800 text-slate-200 rounded-tl-none'
              }`}>
                <div className="whitespace-pre-wrap font-sans">{msg.text}</div>

                {msg.sender === 'ai' && (
                  <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-400">
                    <span>Generated by Utkarsh Intelligence</span>
                    <button
                      onClick={() => copyToClipboard(msg.text, msg.id)}
                      className="flex items-center gap-1 hover:text-white transition-colors"
                    >
                      {copiedId === msg.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      {copiedId === msg.id ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                )}
              </div>

              {msg.sender === 'user' && (
                <div className="w-8 h-8 rounded-xl bg-slate-800 flex items-center justify-center shrink-0">
                  <User className="w-4 h-4 text-slate-300" />
                </div>
              )}
            </motion.div>
          ))
        )}

        {loading && (
          <div className="flex gap-3 items-center text-xs text-brand-300">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-brand-600 to-purple-600 flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div className="glass-card px-4 py-3 rounded-2xl border border-slate-800 flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-brand-400" /> Utkarsh Intelligence is formulating your answer...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Bar */}
      <div className="p-4 border-t border-slate-800 bg-slate-900/80">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          {/* Voice Input Button */}
          <button
            type="button"
            onClick={toggleVoiceInput}
            title="Voice Input (Web Speech API)"
            className={`p-3 rounded-xl transition-all ${
              isListening
                ? 'bg-rose-500 text-white animate-pulse'
                : 'glass-card text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your question or use voice input..."
            className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 transition-colors"
          />

          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="px-5 py-3 rounded-xl bg-gradient-to-r from-brand-600 to-purple-600 hover:from-brand-500 hover:to-purple-500 text-white font-bold text-xs shadow-lg shadow-brand-500/20 flex items-center gap-2 transition-all disabled:opacity-50"
          >
            <span>Send</span>
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default AiChat;
