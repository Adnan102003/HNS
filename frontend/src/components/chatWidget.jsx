import React, { useState } from 'react';
import '../styles/chatWidget.css';

const ChatWidget = () => {
  const [showChat, setShowChat] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  const [hasWelcomed, setHasWelcomed] = useState(false);


  const handleSend = async () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { sender: 'user', text: input }];
    setMessages(newMessages);
    setInput('');

    try {
      console.log('Sending request to chatbot...');
      const res = await fetch('http://localhost:5000/api/chatbot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input }),
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data = await res.json();
      console.log('Chatbot response:', data);
      setMessages([...newMessages, { sender: 'bot', text: data.response }]);
    } catch (error) {
      console.error('Chatbot error:', error);
      setMessages([...newMessages, { 
        sender: 'bot', 
        text: `Error: ${error.message}. Please make sure the backend server is running on port 5000.` 
      }]);
    }
  };

  return (
    <div className="chat-container">
      {/* <button className="chat-toggle" onClick={() => setShowChat(!showChat)}>💬</button> */}
      
      <button
  className="chat-toggle"
  onClick={() => {
    if (!showChat && !hasWelcomed) {
      setMessages(prev => [
        ...prev,
        { sender: 'bot', text: '👋 Welcome to MediNav! How can I assist you today?  You can ask about departments, appointments, parking, visiting hours, and more.' }
      ]);
      setHasWelcomed(true);
    }
    setShowChat(!showChat);
  }}
>
  💬
</button>

      {showChat && (
        <div className="chat-box">
          <div className="chat-header" style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '10px 16px',
            borderBottom: '1px solid #e0e0e0',
            background: '#2d8bca',
            color: 'white'
          }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <img
                src="/word.png"
                alt="Chatbot Logo"
                style={{ width:120, height:30, marginRight: 10, display: 'block' }}
              />
              {/* <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>MediNav</span> */}
            </div>
            <div>
              <button
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'white',
                  fontSize: '2rem',
                  cursor: 'pointer'
                }}
                title="Close"
                onClick={() => setShowChat(false)}
              >×</button>
            </div>
          </div>
          <div className="chat-messages">
            {messages.map((m, i) => (
              <div key={i} className={`chat-message ${m.sender}`}>{m.text}</div>
            ))}
          </div>
          <div className="chat-input">
            <input 
              value={input} 
              onChange={(e) => setInput(e.target.value)} 
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask me anything..." 
            />
            <button onClick={handleSend}>Send</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatWidget;
