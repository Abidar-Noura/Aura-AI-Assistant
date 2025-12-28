import React, { useState } from 'react';
import { Mic } from 'lucide-react';

const Voice = () => {
  const [isListening, setIsListening] = useState(false);

  // وظيفة الكلام (نورسين كتهضر بصوت مروة/ليلى)
  const speak = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    
    // محاولة اختيار صوت امرأة عربية
    const femaleVoice = voices.find(v => v.lang.includes('ar') && (v.name.includes('Mageda') || v.name.includes('Zira') || v.name.includes('Female')));
    if (femaleVoice) utterance.voice = femaleVoice;
    
    utterance.lang = 'ar-SA';
    window.speechSynthesis.speak(utterance);
  };

  // وظيفة السمع (نورسين كتسمع ليك)
  const handleListen = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("متصفحك لا يدعم التعرف على الصوت");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'ar-SA';
    
    recognition.onstart = () => {
      setIsListening(true);
      speak("أنا كنسمع ليك، شنو بغيتي تزيدي؟");
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setIsListening(false);
      
      if (transcript.includes("زيد") || transcript.includes("task")) {
        speak(`واخا، غادي نزيد: ${transcript} ف لائحة المهام ديالك.`);
        // هنا غانزيدو الكود اللي كيسيفط هاد الكلام لصفحة Tasks من بعد
      } else {
        speak("سمعتك قلتي: " + transcript);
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
          <Mic size={40} color={isListening ? "red" : "purple"} />
        </button>
      </div>

      <div className="voice-footer">
        <h3>{isListening ? "جاري الاستماع..." : "اضغطي وتكلمي"}</h3>
      </div>
    </div>
  );
};

export default Voice;