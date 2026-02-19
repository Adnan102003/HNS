import { useRef } from "react";

export default function useSpeech(language, voiceEnabled) {
  const synthRef = useRef(window.speechSynthesis);

  const speak = (text) => {
    if (!voiceEnabled || !synthRef.current) return;

    synthRef.current.cancel();  // clear any previous speech

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === "hi" ? "hi-IN" : "en-IN";
    utterance.rate = 0.9;
    utterance.volume = 1;

    // Optional: select correct voice
    const voices = synthRef.current.getVoices();
    const matchedVoice = voices.find(v => v.lang === utterance.lang);
    if (matchedVoice) utterance.voice = matchedVoice;

    synthRef.current.speak(utterance);
  };

  return { speak }; // Return as object
}
