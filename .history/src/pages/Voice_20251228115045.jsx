import React, { useState, useEffect } from 'react';
import { Mic, Sparkles, Activity } from 'lucide-react';

const Voice = () => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");

  // دالة اختيار صوت امرأة إنجليزية
  const speak = (message) => {
    window.speechSynthesis.cancel(); // حبس أي صوت قديم
    const utterance = new SpeechSynthesisUtterance(message);
    
    // جلب كاع الأصوات المتاحة فالمتصفح
    const voices = window.speechSynthesis.getVoices();
    
    // البحث عن صوت امرأة إنجليزية (Google US English غالبا كيكون امرأة)
    const femaleVoice = voices.find(v => 
      (v.lang.startsWith('en')) && 
      (v.name.includes('Female') || v.name.includes('Google US English') || v.name.includes('Zira') || v.name.includes('Samantha'))
    );

    if (femaleVoice) {
      utterance.voice = femaleVoice;
    }
    
    utterance.lang = 'en-US';
    utterance.rate = 1.0; // سرعة الكلام
    window.speechSynthesis.speak(utterance);
  };

  const handleListen = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return alert("Browser not supported");

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
      // كتقول هاد الجملة مرة وحدة فالبدية بصوت امرأة
      speak("How can I help you?");
    };

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      setTranscript(text);
      setIsListening(false);
      
      // رد فعلي ذكي
      if (text.toLowerCase().includes("add")) {
        speak("Sure, adding that to your tasks.");
      } else {
        speak("I heard: " + text);
      }
    };

    recognition.onerror = () => setIsListening(false);
    recognition.start();
  };

  return (
    <div className="voice-page ai-container">
      {/* عناصر AI العشوائية فخلفية الشاشة */}
      <div className="ai-blobs">
        <div className="blob b1"></div>
        <div className="blob b2"></div>
      </div>

      <div className="voice-header">
        <Sparkles className="ai-icon-spark" />
        <h1 className="aura-gradient-text">AURA AI</h1>
        <p className="system-status"> <Activity size={12} /> System Ready</p>
      </div>

      <div className={`mic-section ${isListening ? 'is-active' : ''}`}>
        <div className="pulse-ring"></div>
        <button className="ai-mic-button" onClick={handleListen}>
          <Mic size={40} />
        </button>
      </div>

      <div className="transcript-display">
        {isListening ? (
          <p className="listening-text">Listening to your voice...</p>
        ) : (
          <p className="result-text">{transcript || "Tap the mic to start"}</p>
        )}
      </div>
    </div>
  );
};

export default Voice;