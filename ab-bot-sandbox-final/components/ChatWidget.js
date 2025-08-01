import { useState } from 'react';
export default function ChatWidget() {
  const [messages, setMessages] = useState([{ from: 'bot', text: 'Hi, I’m AB‑Bot 👋. What’s your fitness goal?' }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const sendMessage = async () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { from: 'user', text: input }]);
    setInput(''); setLoading(true);
    const res = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: input }) });
    const data = await res.json();
    setMessages(prev => [...prev, { from: 'bot', text: data.reply }]);
    setLoading(false);
  };
  return (
    <div style={{ position: 'fixed', bottom: '20px', right: '20px', width: '300px', border: '1px solid #ccc', borderRadius: '10px', background: '#fff', padding: '10px', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
        {messages.map((msg, i) => <div key={i} style={{ textAlign: msg.from==='bot'?'left':'right', margin: '5px 0' }}>
          <span style={{ background: msg.from==='bot'?'#e0f7e9':'#d1eaff', padding: '6px 10px', borderRadius: '8px' }}>{msg.text}</span></div>)}
        {loading && <div style={{ textAlign: 'left', fontStyle: 'italic' }}>Typing...</div>}
      </div>
      <input value={input} onChange={e=>setInput(e.target.value)} style={{ width:'70%', marginTop:'10px' }} placeholder="Type your goal..." />
      <button onClick={sendMessage} style={{ width:'25%', marginLeft:'5%' }}>Send</button>
    </div>
  );
}