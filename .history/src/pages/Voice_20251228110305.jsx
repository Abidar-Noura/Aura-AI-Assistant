import React from 'react';
import { Mic } from 'lucide-react';

const Voice = () => {
  const speak = () => {
    const utterance = new SpeechSynthesisUtterance("مرحباً، أنا نورسين. كيف أساعدك اليوم؟");
    utterance.lang = 'ar-SA';
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="voice-page">
      <div className="voice-header">
        <h2>✨ AuraNode AI ✨</h2>
        <p>Your intelligent companion</p>
      </div>

      <div className="mic-container">
        <button className="mic-button" onClick={speak}>
          <Mic size={40} strokeWidth={2.5} />
        </button>
        <div className="pulse-ring"></div>
      </div>

      <div className="voice-footer">
        <h3>Tap to speak</h3>
        <p>Activate voice assistant</p>
      </div>
    </div>
  );
};

export default Voice;