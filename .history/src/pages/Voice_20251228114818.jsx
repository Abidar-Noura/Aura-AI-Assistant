import React, { useState } from 'react';
import { Mic, Sparkles } from 'lucide-react';

const Voice = () => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");

  const speak = (msg) => {
    window.speechSynthesis.cancel(); // كيحبس أي هضرة قديمة باش ما يتراكبوش
    const utterance = new SpeechSynthesisUtterance(msg);
    const voices = window.speechSynthesis.getVoices();
    const femaleVoice = voices.find(v => v.name.includes('Zira') || v.name.includes('Female'));
    if (femaleVoice) utterance.voice = femaleVoice;
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  const handleMicClick = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return alert("Not supported");

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      setTranscript(text);
      setIsListening(false);
      
      if (text.toLowerCase().includes("add")) {
        speak("Added to your tasks!");
      } else {
        speak("I heard you, you said " + text);
      }
    };

    recognition.onerror = () => setIsListening(false);
    
    // كتهضر هي الأولى عاد كيبدا السمع
    speak("I am listening");
    setTimeout(() => recognition.start(), 1000); 
  };

  return (
    <div className="voice-page ai-bg">
      {/* هادو هما الرموز العشوائية اللي طلبتي (AI Background Elements) */}
      <div className="ai-elements">
        <Sparkles className="ai-icon pos1" size={20} />
        <div className="ai-circle c1"></div>
        <div className="ai-circle c2"></div>
        <div className="ai-line l1"></div>
      </div>

      <div className="voice-header">
        <h2 className="aura-title">AURA AI</h2>
        <div className="status-pill">System Active</div>
      </div>

      <div className={`mic-glow-container ${isListening ? 'active' : ''}`}>
        <button className="main-mic-btn" onClick={handleMicClick}>
          <Mic size={45} />
        </button>
      </div>

      <div className="transcript-area">
        {transcript && <p className="typing-effect">{transcript}</p>}
      </div>
    </div>
  );
};

export default Voice;