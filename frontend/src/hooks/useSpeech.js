import { useRef } from "react";

export default function useSpeech(language, voiceEnabled) {
  const synthRef = useRef(window.speechSynthesis);

  const speak = (text) => {
    if (!voiceEnabled || !synthRef.current) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === "hi" ? "hi-IN" : "en-IN";
    utterance.rate = 0.9;
    utterance.volume = 1;
    synthRef.current.speak(utterance);
  };

  return speak;
}
// useSpeech.js --- Custom hook for speech synthesis
// This hook manages speech synthesis functionality based on the selected language and voice settings.