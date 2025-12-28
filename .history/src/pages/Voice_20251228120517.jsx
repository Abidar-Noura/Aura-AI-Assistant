import React, { useState, useEffect } from 'react';
import { Mic, List, Settings } from 'lucide-react';

const Voice = () => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");

  // دالة النطق بصوت امرأة
  const speak = (msg) => {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(msg);
    utter.lang = 'en-US';
    const voices = window.speechSynthesis.getVoices();
    // اختيار صوت امرأة
    const femaleVoice = voices.find(v => v.name.includes('Google US English') || v.name.includes('Zira'));
    if (femaleVoice) utter.voice = femaleVoice;
    window.speechSynthesis.speak(utter);
  };

  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return alert("Browser not supported");

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
      speak("How can I help you?");
    };

    recognition.onresult = (event) => {
      const result = event.results[0][0].transcript;
      setTranscript(result);
      setIsListening(false);
      speak("I heard: " + result);
    };

    recognition.onerror = () => setIsListening(false);
    recognition.start();
  };

  return (
    <div className="voice-page">
      <div className="ai-blobs">
        <div className="blob b1"></div>
        <div className="blob b2"></div>
      </div>

      <div className="header-section">
        <h1 className="aura-title">AURA AI</h1>
        <p className="system-status">● SYSTEM ACTIVE</p>
      </div>

      <div className={`mic-section ${isListening ? 'is-listening' : ''}`}>
        <div className="pulse"></div>
        <button className="mic-btn" onClick={startListening}>
          <Mic size={38} />
        </button>
      </div>

      <div className="transcript-area">
        <p>{transcript || "Tap the microphone to speak"}</p>
      </div>

      <nav className="bottom-nav">
        <div className="nav-item active">
          <Mic size={22} />
          <span>Voice</span>
        </div>
        <div className="nav-item">
          <List size={22} />
          <span>Tasks</span>
        </div>
        <div className="nav-item">
          <Settings size={22} />
          <span>Settings</span>
        </div>
      </nav>
    </div>
  );
};

export default Voice;