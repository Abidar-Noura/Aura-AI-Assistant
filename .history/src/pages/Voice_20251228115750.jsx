import React, { useState } from 'react';
import { Mic, Activity } from 'lucide-react';

const Voice = () => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");

  const speak = (msg) => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(msg);
    const voices = window.speechSynthesis.getVoices();
    // كنحاولو نلقاو صوت أنثوي Google US English
    const femaleVoice = voices.find(v => v.name.includes('Google US English') || v.name.includes('Zira'));
    if (femaleVoice) utterance.voice = femaleVoice;
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
      speak("How can I help you?");
    };

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      setTranscript(text);
      setIsListening(false);
      speak("I heard " + text);
    };

    recognition.onerror = () => setIsListening(false);
    recognition.start();
  };

  return (
    <div className="voice-page">
      {/* هادو هما الدوائر اللي فـ CSS ديالك (Aura Blobs) */}
      <div className="ai-blobs">
        <div className="blob b1"></div>
        <div className="blob b2"></div>
      </div>

      <div style={{ zIndex: 2, textAlign: 'center' }}>
        <h1 className="aura-gradient-text">AURA AI</h1>
        <p style={{ color: '#888', fontSize: '14px' }}> <Activity size={12} /> Listening System</p>
      </div>

      <div className={`mic-section ${isListening ? 'is-active' : ''}`}>
        <div className="pulse-ring"></div>
        <button className="ai-mic-button" onClick={startListening}>
          <Mic size={35} />
        </button>
      </div>

      <div style={{ zIndex: 2, padding: '20px', minHeight: '100px' }}>
        {transcript && (
          <p style={{ color: '#581c87', fontStyle: 'italic', animation: 'fadeIn 0.5s' }}>
            "{transcript}"
          </p>
        )}
      </div>
    </div>
  );
};

export default Voice;