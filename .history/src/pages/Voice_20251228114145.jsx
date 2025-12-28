import React, { useState, useEffect } from 'react';
import { Mic } from 'lucide-react';

const Voice = () => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");

  const speak = (message) => {
    const utterance = new SpeechSynthesisUtterance(message);
    const voices = window.speechSynthesis.getVoices();
    // اختيار صوت امرأة (Female Voice)
    const femaleVoice = voices.find(v => v.name.includes('Female') || v.name.includes('Zira') || v.name.includes('Google US English'));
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
      speak("I'm listening, tell me your task.");
    };

    recognition.onresult = (event) => {
      const currentTranscript = event.results[0][0].transcript;
      setTranscript(currentTranscript);
      setIsListening(false);

      // الرد الذكي
      if (currentTranscript.toLowerCase().includes("add")) {
        speak("Sure! I've added that to your list.");
      } else {
        speak("Got it, you said " + currentTranscript);
      }
    };

    recognition.onerror = () => setIsListening(false);
    recognition.start();
  };

  return (
    <div className="voice-page">
      <div className="voice-header">
        <h2>✨ AuraNode AI ✨</h2>
        <p>Your intelligent companion</p>
      </div>
      <div className={`mic-container ${isListening ? 'listening' : ''}`}>
        <button className="mic-button" onClick={startListening}>
          <Mic size={40} color={isListening ? "#ef4444" : "#a855f7"} />
        </button>
      </div>
      <div className="voice-footer">
        <h3>{isListening ? "Listening..." : "Tap to speak"}</h3>
        {transcript && <p className="transcript-box">"{transcript}"</p>}
      </div>
    </div>
  );
};

export default Voice;