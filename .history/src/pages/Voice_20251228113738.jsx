import React, { useState, useEffect } from 'react';
import { Mic } from 'lucide-react';

const Voice = () => {
  const [isListening, setIsListening] = useState(false);
  const [text, setText] = useState("");

  // Function to speak in English (Female Voice)
  const speak = (message) => {
    const utterance = new SpeechSynthesisUtterance(message);
    const voices = window.speechSynthesis.getVoices();
    
    // Pick an English female voice
    const femaleVoice = voices.find(v => 
      v.lang.startsWith('en') && (v.name.includes('Female') || v.name.includes('Google US English') || v.name.includes('Zira'))
    );
    
    if (femaleVoice) utterance.voice = femaleVoice;
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  const handleListen = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Your browser does not support voice recognition.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US'; // Set to English
    
    recognition.onstart = () => {
      setIsListening(true);
      speak("I am listening, what task should I add?");
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setIsListening(false);
      setText(transcript);
      
      if (transcript.toLowerCase().includes("add") || transcript.toLowerCase().includes("task")) {
        speak(`Okay, I will add: ${transcript} to your list.`);
        // Logic to save task will go here
      } else {
        speak("I heard: " + transcript);
      }
    };

    recognition.start();
  };

  return (
    <div className="voice-page">
      <div className="voice-header">
        <h2>✨ AuraNode AI ✨</h2>
        <p>Your intelligent companion</p>
      </div>

      <div className={`mic-container ${isListening ? 'listening' : ''}`}>
        <button className="mic-button" onClick={handleListen}>
          <Mic size={40} color={isListening ? "#ef4444" : "#a855f7"} />
        </button>
      </div>

      <div className="voice-footer">
        <h3>{isListening ? "Listening..." : "Tap to speak"}</h3>
        {text && <p className="transcript-text">"{text}"</p>}
      </div>
    </div>
  );
};

export default Voice;