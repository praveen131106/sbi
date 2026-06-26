import React, { useState, useRef, useEffect } from 'react';
import ScreenLayout from '../components/ScreenLayout';
import './AIChat.css';

const AIChat = ({ currentScreen, setCurrentScreen }) => {
  const [messages, setMessages] = useState([
    { id: 1, type: 'bot', text: 'Hello Alex! I am SmartAgent. How can I help you with your banking today?' }
  ]);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!inputText.trim()) return;
    
    setMessages(prev => [...prev, { id: Date.now(), type: 'user', text: inputText }]);
    setInputText('');
    
    // Mock bot response
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        id: Date.now(), 
        type: 'bot', 
        text: 'I understand. I can certainly help you with that. Would you like me to analyze your recent transactions first?' 
      }]);
    }, 1000);
  };

  const prompts = [
    "Analyze my spending",
    "Pay internet bill",
    "Lock my card",
    "Show my loans"
  ];

  return (
    <ScreenLayout 
      currentScreen={currentScreen} 
      setCurrentScreen={setCurrentScreen}
      title="SmartAgent"
      showBack={true}
      onBack={() => setCurrentScreen('Home')}
      hideNav={true}
      hideAssistant={true}
    >
      <div className="chat-container flex-col">
        <div className="chat-messages flex-1">
          {messages.map(msg => (
            <div key={msg.id} className={`chat-bubble-wrapper ${msg.type}`}>
              {msg.type === 'bot' && (
                <div className="chat-avatar bot-avatar">
                  <span className="material-symbols-rounded">smart_toy</span>
                </div>
              )}
              <div className={`chat-bubble ${msg.type}`}>
                {msg.text}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="suggested-prompts hide-scrollbar">
          {prompts.map((prompt, i) => (
            <button 
              key={i} 
              className="prompt-chip"
              onClick={() => setInputText(prompt)}
            >
              {prompt}
            </button>
          ))}
        </div>

        <div className="chat-input-area glass-panel">
          <button className="icon-btn text-primary">
            <span className="material-symbols-rounded">attach_file</span>
          </button>
          <input 
            type="text" 
            placeholder="Ask SmartAgent..." 
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            className="chat-input flex-1"
          />
          {inputText ? (
            <button className="icon-btn text-primary" onClick={handleSend}>
              <span className="material-symbols-rounded">send</span>
            </button>
          ) : (
            <button className="icon-btn text-accent animate-pulse" onClick={() => setCurrentScreen('VoiceBanking')}>
              <span className="material-symbols-rounded icon-filled">mic</span>
            </button>
          )}
        </div>
      </div>
    </ScreenLayout>
  );
};

export default AIChat;
