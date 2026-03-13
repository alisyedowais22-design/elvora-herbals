import { useState } from 'react';
import './AnnouncementBar.css';

const messages = [
  '🌿 10% off your first order — Use code ELVORA10 at checkout!',
  '🚚 Free delivery on orders above Rs. 2,500 — Shop now!',
  '🏆 Win Rs. 1,000 voucher on orders above Rs. 2,500!',
  '✅ 100% Organic Products — Pure • Natural • Cruelty Free',
  '📞 HOTLINE: +92 3000000000 — hello@elvoraherbals.com',
];

export default function AnnouncementBar() {
  const [closed, setClosed] = useState(false);
  if (closed) return null;

  return (
    <div className="ann-bar">
      <div className="ann-bar__track">
        <div className="ann-bar__inner">
          {[...messages, ...messages].map((msg, i) => (
            <span key={i} className="ann-bar__msg">{msg}</span>
          ))}
        </div>
      </div>
      <button className="ann-bar__close" onClick={() => setClosed(true)}>✕</button>
    </div>
  );
}
