import { useEffect, useState } from 'react';
import './ContactMessages.css';

function ContactMessages() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('contactMessages')) || [];
    setMessages(saved);
  }, []);

  return (
    <div className="messages-page">
      <h1>Contact Messages</h1>
      {messages.length === 0 ? (
        <p>No messages submitted yet.</p>
      ) : (
        <ul className="messages-list">
          {messages.map((msg, index) => (
            <li key={index} className="message-item">
              <h3>{msg.name} ({msg.email})</h3>
              <p>{msg.message}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ContactMessages;
