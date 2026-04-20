import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { MessageSquare, X, Send, Bot, User } from 'lucide-react';

// Securely loaded via environment variable (.env)
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "YOUR_GEMINI_API_KEY_HERE";
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Stadium Operations Node active. How can I assist you with facility flow or emergency protocols?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setInput('');
    setIsTyping(true);

    try {
      if (GEMINI_API_KEY === "YOUR_GEMINI_API_KEY_HERE") {
         setTimeout(() => {
            setMessages(prev => [...prev, { role: 'assistant', text: '[SIMULATED OFFLINE MODE]: I am the Gemini Operations node. Please inject your API key into Chatbot.jsx to establish an active neural link.' }]);
            setIsTyping(false);
         }, 1000);
         return;
      }

      // Live Gemini connection
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash", systemInstruction: "You are the smart facility AI assistant for Stadium Flow. Answer queries about crowd density, gates, queues, and emergency routes concisely." });
      const chatHistory = messages.map(m => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.text }]
      }));
      
      const chat = model.startChat({ history: chatHistory });
      const result = await chat.sendMessage(userMessage);
      
      setMessages(prev => [...prev, { role: 'assistant', text: result.response.text() }]);
    } catch (error) {
      console.error("Gemini Error:", error);
      setMessages(prev => [...prev, { role: 'assistant', text: 'Error establishing connection with Gemini Orbital servers. Check API constraints or console logs.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 1000 }}>
      {isOpen ? (
        <div className="glass glass-3d" style={{
          width: '350px', height: '500px', display: 'flex', flexDirection: 'column',
          borderRadius: '16px', overflow: 'hidden', boxShadow: 'var(--shadow-electric)'
        }}>
          {/* Header */}
          <div style={{
            padding: '16px', background: 'var(--surface-light)', display: 'flex',
            justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--electric-border)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Bot size={20} style={{ color: 'var(--electric-bright)' }} />
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '14px', letterSpacing: '1px', color: 'var(--text-heading)' }}>
                GEMINI NODE
              </span>
            </div>
            <button onClick={() => setIsOpen(false)} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
              <X size={20} />
            </button>
          </div>

          {/* Chat Body */}
          <div style={{ flex: 1, padding: '16px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {messages.map((msg, idx) => (
              <div key={idx} style={{
                display: 'flex', gap: '8px',
                alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '85%'
              }}>
                {msg.role === 'assistant' && (
                  <div style={{ padding: '6px', borderRadius: '50%', background: 'var(--electric-dim)', height: 'fit-content' }}>
                    <Bot size={14} style={{ color: 'var(--electric-main)' }} />
                  </div>
                )}
                <div style={{
                  background: msg.role === 'user' ? 'var(--electric-main)' : 'var(--surface-light)',
                  color: msg.role === 'user' ? '#fff' : 'var(--text-body)',
                  padding: '10px 14px',
                  borderRadius: msg.role === 'user' ? '12px 12px 0 12px' : '12px 12px 12px 0',
                  fontSize: '13px', lineHeight: '1.4'
                }}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div style={{ fontSize: '12px', color: 'var(--electric-bright)' }}>Gemini is synthesizing...</div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div style={{
            padding: '16px', background: 'var(--surface-light)', borderTop: '1px solid var(--border-light)',
            display: 'flex', gap: '8px'
          }}>
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask the facility AI..."
              style={{
                flex: 1, background: 'var(--bg-black)', border: '1px solid var(--border-light)',
                borderRadius: '8px', padding: '10px', color: 'var(--text-heading)',
                outline: 'none', fontSize: '13px'
              }}
            />
            <button onClick={handleSend} disabled={isTyping} style={{
              background: 'var(--electric-main)', border: 'none', borderRadius: '8px',
              padding: '10px', color: 'white', cursor: isTyping ? 'not-allowed' : 'pointer',
              display: 'flex', justifyContent: 'center', alignItems: 'center'
            }}>
              <Send size={16} />
            </button>
          </div>
        </div>
      ) : (
        <button onClick={() => setIsOpen(true)} className="glass glass-3d" style={{
          width: '56px', height: '56px', borderRadius: '50%',
          display: 'flex', justifyContent: 'center', alignItems: 'center',
          border: '1px solid var(--electric-border)', cursor: 'pointer',
          background: 'var(--bg-black)'
        }}>
          <Bot size={28} style={{ color: 'var(--electric-bright)' }} />
        </button>
      )}
    </div>
  );
}
