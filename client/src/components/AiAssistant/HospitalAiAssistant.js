import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../../Context/LanguageContext';
import { API_BASE_URL } from '../../config/api';
import styles from './HospitalAiAssistant.module.css';

export default function HospitalAiAssistant() {
  const { language, setLanguage } = useLanguage();

  const [isOpen, setIsOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: language === 'kn'
        ? 'ನಮಸ್ಕಾರ! ನಾನು **SPARSHA HOSPITALS AI** - ಸ್ಪರ್ಶ ಹಾಸ್ಪಿಟಲ್ಸ್‌ನ ಡಿಜಿಟಲ್ ಆರೋಗ್ಯ ಸಹಾಯಕ (Google Gemini ಚಾಲಿತ). ನೀವು ರೋಗದ ಕಾರಣಗಳು, ವಿಧಗಳು, ಪತ್ತೆ ಹಚ್ಚುವ ಪರೀಕ್ಷೆಗಳು (ಕಾಮಾಲೆ, ಅಸ್ತಮಾ, ಮಧುಮೇಹ), ವೈದ್ಯರ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಅಥವಾ ತುರ್ತು 108 ಆಂಬ್ಯುಲೆನ್ಸ್ ಬಗ್ಗೆ ಕೇಳಬಹುದು. ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?'
        : language === 'hi'
        ? 'नमस्ते! मैं **SPARSHA HOSPITALS AI** हूँ - स्पर्श हॉस्पिटल्स का डिजिटल स्वास्थ्य सहायक (Google Gemini द्वारा संचालित)। आप मुझसे किसी भी बीमारी के कारण, प्रकार, जांच (डायग्नोसिस), डॉक्टर अपॉइंटमेंट या 108 एम्बुलेंस के बारे में पूछ सकते हैं। मैं आपकी क्या मदद कर सकता हूँ?'
        : 'Hello! I am **SPARSHA HOSPITALS AI**, your interactive one-stop clinical health companion powered by Google Gemini. You can ask me about any disease cause, type, diagnostic tests (e.g., Jaundice, Asthma, Diabetes), doctor appointments, or 24/7 emergency services.',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      source: 'gemini'
    }
  ]);

  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [speechEnabled, setSpeechEnabled] = useState(false);
  const [speakingMsgId, setSpeakingMsgId] = useState(null);
  const [isListeningMic, setIsListeningMic] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [customApiKey, setCustomApiKey] = useState(() => localStorage.getItem('gemini_api_key') || '');
  const [keySaveSuccess, setKeySaveSuccess] = useState(false);
  const [serverHasKey, setServerHasKey] = useState(false);

  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);

  // Check server Gemini status on mount
  useEffect(() => {
    fetch(`${API_BASE_URL}/api/ai/status`)
      .then((res) => res.json())
      .then((data) => {
        if (data && data.hasServerKey) {
          setServerHasKey(true);
        }
      })
      .catch(() => {});
  }, []);

  // Auto-scroll messages
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, loading]);

  // Setup Web Speech Recognition if available
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = language === 'kn' ? 'kn-IN' : language === 'hi' ? 'hi-IN' : 'en-US';

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setInputText(transcript);
          handleSendQuery(transcript);
        }
        setIsListeningMic(false);
      };

      recognition.onerror = () => {
        setIsListeningMic(false);
      };

      recognition.onend = () => {
        setIsListeningMic(false);
      };

      recognitionRef.current = recognition;
    }
  }, [language]);

  const toggleMic = () => {
    if (!recognitionRef.current) {
      alert('Speech-to-text is not supported by your current browser.');
      return;
    }

    if (isListeningMic) {
      recognitionRef.current.stop();
      setIsListeningMic(false);
    } else {
      try {
        recognitionRef.current.lang = language === 'kn' ? 'kn-IN' : language === 'hi' ? 'hi-IN' : 'en-US';
        recognitionRef.current.start();
        setIsListeningMic(true);
      } catch (err) {
        setIsListeningMic(false);
      }
    }
  };

  const handleSpeak = (text, id) => {
    if (!window.speechSynthesis) return;

    if (speakingMsgId === id) {
      window.speechSynthesis.cancel();
      setSpeakingMsgId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const cleanText = text.replace(/[*_#`~]/g, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);

    if (language === 'kn') {
      utterance.lang = 'kn-IN';
    } else if (language === 'hi') {
      utterance.lang = 'hi-IN';
    } else {
      utterance.lang = 'en-US';
    }

    utterance.rate = 0.95;
    utterance.onend = () => setSpeakingMsgId(null);
    utterance.onerror = () => setSpeakingMsgId(null);

    setSpeakingMsgId(id);
    window.speechSynthesis.speak(utterance);
  };

  const handleSaveApiKey = (e) => {
    e.preventDefault();
    localStorage.setItem('gemini_api_key', customApiKey.trim());
    setKeySaveSuccess(true);
    setTimeout(() => {
      setKeySaveSuccess(false);
      setShowSettings(false);
    }, 1200);
  };

  const handleSendQuery = async (queryToSend) => {
    const text = (queryToSend || inputText).trim();
    if (!text) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setLoading(true);

    const activeKey = customApiKey || localStorage.getItem('gemini_api_key') || '';

    try {
      const response = await fetch(`${API_BASE_URL}/api/ai/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: messages.slice(-6),
          language: language,
          apiKey: activeKey
        })
      });

      const data = await response.json();
      const botReply = data.reply || "I am currently unable to process your request. Please call our reception at +91 80 2345 6700.";

      const botMsg = {
        id: Date.now() + 1,
        sender: 'bot',
        text: botReply,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        source: data.source || 'gemini',
        model: data.model
      };

      setMessages((prev) => [...prev, botMsg]);

      if (speechEnabled) {
        handleSpeak(botReply, botMsg.id);
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'bot',
          text: "⚠️ Connection to AI health service was interrupted. For immediate help, please call our 24/7 hospital reception at **+91 80 2345 6700** or emergency **108**.",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const quickChips = [
    { label: '🟡 Jaundice Causes & Tests', query: 'What are the causes, types, and diagnostic tests for Jaundice?' },
    { label: '🫁 Asthma Causes & Triggers', query: 'Can you explain the causes, triggers, types, and diagnosis of Asthma?' },
    { label: '🩸 Diabetes & Blood Sugar', query: 'What causes Diabetes, what are the types, and what tests diagnose it?' },
    { label: '🩺 Explain Prescription', query: 'Can you explain prescription dosage terms like OD, BD, TDS, AC, PC, SOS?' },
    { label: '📅 Book an Appointment', query: 'How do I book an appointment with a doctor at SPARSHA HOSPITALS?' },
    { label: '🚨 24/7 Ambulance & 108', query: 'What is the hospital emergency ambulance helpline number?' },
    { label: '👨‍⚕️ Specialist Doctors', query: 'Which specialist doctors and departments are available at SPARSHA HOSPITALS?' }
  ];

  // Simple Markdown formatter for bold & lists
  const renderFormattedText = (content) => {
    if (!content) return null;
    const lines = content.split('\n');
    return lines.map((line, i) => {
      let textToParse = line;
      let isBullet = false;
      if (line.startsWith('- ') || line.startsWith('* ')) {
        textToParse = line.substring(2);
        isBullet = true;
      }

      // Bold replacement
      const parts = textToParse.split(/(\*\*.*?\*\*)/g);
      const formattedLine = parts.map((part, pIdx) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={pIdx}>{part.slice(2, -2)}</strong>;
        }
        return part;
      });

      if (isBullet) {
        return (
          <div key={i} style={{ display: 'flex', gap: '6px', marginLeft: '6px', marginBottom: '3px' }}>
            <span style={{ color: '#0d9488' }}>•</span>
            <div>{formattedLine}</div>
          </div>
        );
      }

      return (
        <div key={i} style={{ minHeight: line.trim() ? 'auto' : '6px', marginBottom: '3px' }}>
          {formattedLine}
        </div>
      );
    });
  };

  return (
    <div className={styles.floatingWidgetContainer}>
      {/* 1. Initial Greeting Tooltip (auto-displayed on first visit) */}
      {!isOpen && showTooltip && (
        <div className={styles.greetingTooltip} onClick={() => { setIsOpen(true); setShowTooltip(false); }}>
          <div style={{ flex: 1 }}>
            <div className="fw-bold" style={{ color: '#0f766e', fontSize: '0.825rem' }}>SPARSHA HOSPITALS</div>
            <div>Hi! Need medical assistance, doctor booking, or emergency help?</div>
          </div>
          <button 
            type="button" 
            className={styles.tooltipCloseBtn}
            onClick={(e) => { e.stopPropagation(); setShowTooltip(false); }}
            title="Dismiss"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
      )}

      {/* 2. Floating Circular Trigger Button */}
      <button
        type="button"
        className={styles.triggerButton}
        onClick={() => {
          setIsOpen(!isOpen);
          if (showTooltip) setShowTooltip(false);
        }}
        title="Open SPARSHA HOSPITALS AI Assistant"
        aria-label="Toggle AI Assistant Chat"
      >
        <span className={styles.pulseRing}></span>
        <span className={styles.statusDot}></span>
        <i className={`fa-solid ${isOpen ? 'fa-xmark' : 'fa-robot'}`}></i>
      </button>

      {/* 3. Floating Chat Window */}
      {isOpen && (
        <div className={styles.chatWindow}>
          {/* Header: ONLY AI Name and Minimize button */}
          <div className={styles.chatHeader}>
            <div className={styles.botTitle}>SPARSHA HOSPITALS</div>

            <div className={styles.headerActions}>
              <button
                type="button"
                className={styles.headerActionBtn}
                onClick={() => setIsOpen(false)}
                title="Minimize Chat"
                aria-label="Minimize Chat"
              >
                <i className="fa-solid fa-minus"></i>
              </button>
            </div>
          </div>

          {/* Quick Action Chips */}
          <div className={styles.quickActionsContainer}>
            {quickChips.map((chip, idx) => (
              <button
                key={idx}
                type="button"
                className={styles.quickChip}
                onClick={() => handleSendQuery(chip.query)}
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Messages Stream */}
          <div className={styles.messagesArea}>
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`${styles.messageRow} ${msg.sender === 'user' ? styles.userMessageRow : ''}`}
              >
                {msg.sender === 'bot' && (
                  <div className={styles.botMsgAvatar}>
                    <i className="fa-solid fa-heart-pulse"></i>
                  </div>
                )}
                
                <div className={`${styles.messageBubble} ${msg.sender === 'user' ? styles.userBubble : styles.botBubble}`}>
                  <div>{renderFormattedText(msg.text)}</div>

                  <div className={styles.messageFooter}>
                    <span>{msg.time}</span>
                    {msg.sender === 'bot' && (
                      <button
                        type="button"
                        className={styles.speakBtn}
                        onClick={() => handleSpeak(msg.text, msg.id)}
                        title="Read this message aloud"
                      >
                        <i className={`fa-solid ${speakingMsgId === msg.id ? 'fa-square text-danger' : 'fa-volume-high'}`}></i>
                        <span>{speakingMsgId === msg.id ? 'Stop' : 'Listen'}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {loading && (
              <div className={styles.messageRow}>
                <div className={styles.botMsgAvatar}>
                  <i className="fa-solid fa-heart-pulse"></i>
                </div>
                <div className={styles.typingIndicator}>
                  <span className={styles.typingDot}></span>
                  <span className={styles.typingDot}></span>
                  <span className={styles.typingDot}></span>
                  <span className="small text-muted ms-2" style={{ fontSize: '0.75rem' }}>AI thinking...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Interactive Input Bar */}
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSendQuery(); }} 
            className={styles.chatInputArea}
          >
            <button
              type="button"
              className={`${styles.micBtn} ${isListeningMic ? styles.micBtnActive : ''}`}
              onClick={toggleMic}
              title={isListeningMic ? "Listening... Speak now" : "Voice input (Dictate question)"}
            >
              <i className={`fa-solid ${isListeningMic ? 'fa-microphone-lines' : 'fa-microphone'}`}></i>
            </button>

            <input
              type="text"
              className={styles.inputField}
              placeholder={
                language === 'kn' ? 'ಪ್ರಶ್ನೆಯನ್ನು ಇಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ...' :
                language === 'hi' ? 'अपना प्रश्न यहाँ लिखें...' :
                'Ask SPARSHA HOSPITALS...'
              }
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              disabled={loading}
            />

            <button
              type="submit"
              className={styles.sendBtn}
              disabled={loading || !inputText.trim()}
              title="Send Message"
            >
              <i className="fa-solid fa-paper-plane"></i>
            </button>
          </form>

          {/* Gemini API Key Configuration Modal Overlay */}
          {showSettings && (
            <div className={styles.settingsOverlay}>
              <div className={styles.settingsCard}>
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <div className={styles.settingsTitle}>
                    <i className="fa-solid fa-key text-teal-600" style={{ color: '#0d9488' }}></i>
                    <span>Gemini API Key</span>
                  </div>
                  <button 
                    type="button" 
                    className="btn btn-sm btn-close"
                    onClick={() => setShowSettings(false)}
                  ></button>
                </div>

                <p className={styles.settingsDesc}>
                  Connect directly to Google Gemini 1.5 Flash. If you do not have a key, our built-in clinical engine automatically answers questions.
                </p>

                <form onSubmit={handleSaveApiKey}>
                  <div className="mb-3">
                    <label className="form-label small fw-bold text-secondary">Your Google Gemini Key:</label>
                    <input
                      type="password"
                      className="form-control form-control-sm"
                      placeholder="AIzaSy..."
                      value={customApiKey}
                      onChange={(e) => setCustomApiKey(e.target.value)}
                    />
                    <div className="form-text small mt-1" style={{ fontSize: '0.72rem' }}>
                      Get a free key from <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer" className="text-teal-600 fw-bold">Google AI Studio &rarr;</a>
                    </div>
                  </div>

                  {keySaveSuccess && (
                    <div className="alert alert-success py-1.5 px-2.5 small mb-3" style={{ fontSize: '0.78rem' }}>
                      <i className="fa-solid fa-circle-check me-1"></i> Key saved successfully!
                    </div>
                  )}

                  <div className="d-flex justify-content-between align-items-center pt-2 border-top">
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => {
                        setCustomApiKey('');
                        localStorage.removeItem('gemini_api_key');
                        setShowSettings(false);
                      }}
                    >
                      Clear Key
                    </button>
                    <button
                      type="submit"
                      className="btn btn-sm text-white fw-bold px-3"
                      style={{ background: '#0d9488' }}
                    >
                      Save Key
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
