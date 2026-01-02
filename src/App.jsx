import React, { useState } from 'react';
import { Heart } from 'lucide-react';

export default function App() {
  const [stage, setStage] = useState('name');
  const [name, setName] = useState('');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [currentMessage, setCurrentMessage] = useState(0);
  const [yesButtonPos, setYesButtonPos] = useState({ x: 0, y: 0 });
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [userMessage, setUserMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const questions = [
    "Do you know how beautiful you are?",
    "Do you believe in forever love?",
    "Will you be mine always?",
    "Can I make you smile every day?",
    "Do you feel how much I adore you?",
    "Am I boring to you?",
    "Do you need me?",
    "Am I becoming toxic?",
    "Do you miss me?",
    "Do you like me?",
    "Do you care about me?",
    "Do I matter to you?"
  ];

const messages = [
  "Every day feels incomplete without your message 💭",
  "Every second, I’m falling in love with you more and more ❤️",
  "Every day, every moment, I wait for your texts and messages 📱",
  "Your good morning message gives me the energy for the whole day ☀️",
  "You are my sunshine on the cloudiest days 🌤️",
  "Day by day, you’re becoming more and more beautiful to me ✨",
  "Thank you for being the most amazing person in my life 💝"
];


  const handleNameSubmit = (e) => {
    if (e) e.preventDefault();
    if (name.trim()) {
      setStage('greeting');
      setTimeout(() => setStage('questions'), 2500);
    }
  };

  const isSpecialQuestion = () => {
    const currentQ = questions[currentQuestion];
    return currentQ === "Am I boring to you?" || currentQ === "Am I becoming toxic?";
  };

  const moveToNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setYesButtonPos({ x: 0, y: 0 });
      setNoButtonPos({ x: 0, y: 0 });
    } else {
      setStage('messages');
    }
  };

  const handleYesClick = () => {
    // For special questions, Yes button doesn't work (it moves away)
    // For normal questions, Yes button advances
    if (!isSpecialQuestion()) {
      moveToNextQuestion();
    }
  };

  const handleYesHover = () => {
    // For special questions, hovering Yes makes it move away
    if (isSpecialQuestion()) {
      const maxX = window.innerWidth > 768 ? 300 : 150;
      const maxY = window.innerWidth > 768 ? 200 : 100;
      const newX = (Math.random() - 0.5) * maxX;
      const newY = (Math.random() - 0.5) * maxY;
      setYesButtonPos({ x: newX, y: newY });
    }
  };

  const handleNoClick = () => {
    // For special questions, No button advances (inverted behavior)
    // For normal questions, No button doesn't work (it moves away)
    if (isSpecialQuestion()) {
      moveToNextQuestion();
    }
  };

  const handleNoHover = () => {
    // For normal questions, hovering No makes it move away
    if (!isSpecialQuestion()) {
      const maxX = window.innerWidth > 768 ? 300 : 150;
      const maxY = window.innerWidth > 768 ? 200 : 100;
      const newX = (Math.random() - 0.5) * maxX;
      const newY = (Math.random() - 0.5) * maxY;
      setNoButtonPos({ x: newX, y: newY });
    }
  };

  const handleNextMessage = () => {
    if (currentMessage < messages.length - 1) {
      setCurrentMessage(currentMessage + 1);
    } else {
      setStage('final');
    }
  };

  const handleSubmit = async () => {
    const emailBody = `
Name: ${name}

Message from ${name}:
${userMessage || 'No message provided'}
    `;

    const mailtoLink = `mailto:nikhilpramod425@gmail.com?subject=Message from ${encodeURIComponent(name)}&body=${encodeURIComponent(emailBody)}`;
    window.location.href = mailtoLink;
    
    setSubmitted(true);
  };

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        html, body, #root {
          margin: 0;
          padding: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
          position: fixed;
        }

        .romantic-container {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          width: 100vw;
          height: 100vh;
          background: linear-gradient(135deg, #fce7f3 0%, #fdf2f8 50%, #ffe4e6 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
          overflow-y: auto;
          overflow-x: hidden;
          -webkit-overflow-scrolling: touch;
        }

        .romantic-content {
          width: 100%;
          max-width: 90%;
          margin: auto;
          will-change: transform;
        }

        .romantic-card {
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(10px);
          border-radius: 1.5rem;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          padding: 1.5rem;
          width: 100%;
          max-width: 100%;
          overflow: hidden;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .fade-in {
          animation: fadeIn 0.6s ease-out;
        }

        .pulse {
          animation: pulse 2s ease-in-out infinite;
        }

        .bounce {
          animation: bounce 1s ease-in-out infinite;
        }

        .heart-container {
          display: flex;
          justify-content: center;
          margin-bottom: 1.5rem;
        }

        .heart-icon {
          color: #ec4899;
        }

        .main-title {
          font-size: 1.5rem;
          font-weight: bold;
          color: #db2777;
          text-align: center;
          margin-bottom: 1.5rem;
        }

        .input-section {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .input-label {
          display: block;
          font-size: 1rem;
          color: #be185d;
          text-align: center;
          margin-bottom: 0.5rem;
        }

        .name-input,
        .text-area {
          width: 100%;
          max-width: 100%;
          border: 2px solid #f9a8d4;
          border-radius: 1rem;
          outline: none;
          transition: border-color 0.3s;
          background: white;
          color: #1f2937;
          font-family: inherit;
          touch-action: manipulation;
        }

        .name-input {
          padding: 0.875rem 1.25rem;
          font-size: 1rem;
          border-radius: 9999px;
          text-align: center;
        }

        .text-area {
          padding: 0.875rem 1.25rem;
          font-size: 0.95rem;
          resize: vertical;
          min-height: 80px;
        }

        .name-input:focus,
        .text-area:focus {
          border-color: #ec4899;
        }

        .name-input::placeholder,
        .text-area::placeholder {
          color: #d1d5db;
        }

        .primary-button {
          width: 100%;
          background: linear-gradient(to right, #ec4899, #f43f5e);
          color: white;
          padding: 1rem;
          border-radius: 9999px;
          font-size: 1.125rem;
          font-weight: 600;
          border: none;
          cursor: pointer;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
          transition: all 0.3s;
          display: block;
          margin-top: 0.5rem;
        }

        .primary-button:hover {
          background: linear-gradient(to right, #db2777, #e11d48);
          transform: scale(1.05);
        }

        .primary-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .greeting-text {
          text-align: center;
        }

        .greeting-line1 {
          font-size: 1.5rem;
          font-weight: bold;
          color: #db2777;
          margin-bottom: 1rem;
        }

        .greeting-line2 {
          font-size: 1.5rem;
          font-weight: bold;
          color: #f43f5e;
        }

        .question-counter {
          margin-bottom: 0.75rem;
          text-align: center;
          color: #ec4899;
          font-weight: 600;
          font-size: 0.875rem;
        }

        .question-text {
          font-size: 1.25rem;
          font-weight: bold;
          color: #db2777;
          text-align: center;
          margin-bottom: 2rem;
          line-height: 1.4;
          padding: 0 0.5rem;
        }

        .buttons-container {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          align-items: center;
          justify-content: center;
          position: relative;
          min-height: 180px;
        }

        .yes-button {
          width: 10rem;
          background: linear-gradient(to right, #ec4899, #f43f5e);
          color: white;
          padding: 0.875rem;
          border-radius: 9999px;
          font-size: 1rem;
          font-weight: 600;
          border: none;
          cursor: pointer;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s ease-out;
          z-index: 10;
          position: relative;
        }

        .yes-button:hover {
          transform: scale(1.1);
        }

        .no-button {
          width: 10rem;
          background: #d1d5db;
          color: #6b7280;
          padding: 0.875rem;
          border-radius: 9999px;
          font-size: 1rem;
          font-weight: 600;
          border: none;
          cursor: pointer;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s ease-out;
          position: relative;
        }

        .no-button.clickable {
          background: linear-gradient(to right, #6b7280, #4b5563);
          color: white;
          cursor: pointer;
        }

        .no-button.clickable:hover {
          transform: scale(1.05);
        }

        .message-content {
          text-align: center;
        }

        .message-emoji {
          font-size: 3rem;
          margin-bottom: 1.25rem;
        }

        .message-text {
          font-size: 1.125rem;
          color: #be185d;
          font-weight: 500;
          margin-bottom: 2rem;
          line-height: 1.75;
          padding: 0 0.5rem;
        }

        .next-button {
          background: linear-gradient(to right, #ec4899, #f43f5e);
          color: white;
          padding: 0.875rem 2.5rem;
          border-radius: 9999px;
          font-size: 1rem;
          font-weight: 600;
          border: none;
          cursor: pointer;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
          transition: all 0.3s;
        }

        .next-button:hover {
          background: linear-gradient(to right, #db2777, #e11d48);
          transform: scale(1.05);
        }

        .final-card {
          text-align: center;
        }

        .final-emoji {
          font-size: 4rem;
          margin-bottom: 1.5rem;
        }

        .final-title {
          font-size: 2rem;
          font-weight: bold;
          background: linear-gradient(to right, #ec4899, #f43f5e);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 1rem;
        }

        .final-heart {
          font-size: 3rem;
          margin-bottom: 2rem;
        }

        .final-input-section {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          margin-top: 2rem;
          text-align: left;
        }

        .final-label {
          font-size: 0.95rem;
          font-weight: 600;
          color: #be185d;
          margin-bottom: 0.5rem;
        }

        .thank-you-text {
          font-size: 1.25rem;
          color: #db2777;
          font-weight: 600;
          margin-top: 1rem;
        }

        @media (min-width: 640px) {
          .romantic-content {
            max-width: 85%;
          }

          .romantic-card {
            padding: 2rem;
          }

          .main-title {
            font-size: 2rem;
          }

          .greeting-line1,
          .greeting-line2 {
            font-size: 2rem;
          }

          .question-text {
            font-size: 1.5rem;
          }

          .message-text {
            font-size: 1.375rem;
          }

          .final-emoji {
            font-size: 5rem;
          }

          .final-title {
            font-size: 2.5rem;
          }

          .text-area {
            font-size: 1rem;
            min-height: 90px;
          }

          .final-label {
            font-size: 1rem;
          }
        }

        @media (min-width: 768px) {
          .romantic-content {
            max-width: 75%;
          }

          .romantic-card {
            padding: 3rem;
            border-radius: 2rem;
          }

          .main-title {
            font-size: 2.5rem;
          }

          .greeting-line1,
          .greeting-line2 {
            font-size: 2.75rem;
          }

          .question-counter {
            font-size: 1rem;
          }

          .question-text {
            font-size: 2rem;
            margin-bottom: 3rem;
          }

          .message-emoji {
            font-size: 4rem;
          }

          .message-text {
            font-size: 1.75rem;
            margin-bottom: 3rem;
          }

          .buttons-container {
            flex-direction: row;
            min-height: 200px;
          }

          .yes-button,
          .no-button {
            width: 12rem;
            padding: 1rem;
            font-size: 1.125rem;
          }

          .final-emoji {
            font-size: 7rem;
          }

          .final-title {
            font-size: 3.5rem;
          }

          .text-area {
            min-height: 100px;
          }

          .final-label {
            font-size: 1.1rem;
          }
        }

        @media (min-width: 1024px) {
          .romantic-content {
            max-width: 60%;
          }

          .romantic-card {
            padding: 4rem;
          }

          .main-title {
            font-size: 3rem;
          }

          .greeting-line1,
          .greeting-line2 {
            font-size: 3.5rem;
          }

          .question-text {
            font-size: 2.25rem;
          }

          .message-text {
            font-size: 2rem;
          }

          .final-emoji {
            font-size: 9rem;
          }

          .final-title {
            font-size: 4.5rem;
          }
        }

        @media (min-width: 1280px) {
          .romantic-content {
            max-width: 50%;
          }

          .greeting-line1,
          .greeting-line2 {
            font-size: 4rem;
          }

          .question-text {
            font-size: 2.5rem;
          }

          .message-text {
            font-size: 2.25rem;
          }

          .final-emoji {
            font-size: 10rem;
          }

          .final-title {
            font-size: 5rem;
          }

          .final-heart {
            font-size: 4rem;
          }
        }
      `}</style>
      
      <div className="romantic-container">
        <div className="romantic-content">
          {/* Name Input Stage */}
          {stage === 'name' && (
            <div className="romantic-card fade-in">
              <div className="heart-container">
                <Heart className="heart-icon pulse" size={64} />
              </div>
              <h1 className="main-title">Welcome, My Love 💖</h1>
              <div className="input-section">
                <label className="input-label" htmlFor="nameInput">
                  Please enter your name
                </label>
                <input
                  id="nameInput"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleNameSubmit()}
                  className="name-input"
                  placeholder="Your beautiful name..."
                  autoFocus
                />
                <button 
                  onClick={handleNameSubmit} 
                  className="primary-button"
                  disabled={!name.trim()}
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* Greeting Stage */}
          {stage === 'greeting' && (
            <div className="romantic-card fade-in">
              <div className="greeting-text">
                <h2 className="greeting-line1 bounce">Hello, my little princess,</h2>
                <h2 className="greeting-line2 pulse">{name} 💖</h2>
              </div>
            </div>
          )}

          {/* Questions Stage */}
          {stage === 'questions' && (
            <div className="romantic-card fade-in">
              <div className="question-counter">
                Question {currentQuestion + 1} of {questions.length}
              </div>
              <h2 className="question-text">{questions[currentQuestion]}</h2>
              <div className="buttons-container">
                <button 
                  onClick={handleYesClick} 
                  onMouseEnter={handleYesHover}
                  onTouchStart={handleYesHover}
                  style={{
                    transform: isSpecialQuestion() ? `translate(${yesButtonPos.x}px, ${yesButtonPos.y}px)` : 'none'
                  }}
                  className="yes-button"
                >
                  Yes! 💕
                </button>
                <button
                  onClick={handleNoClick}
                  onMouseEnter={handleNoHover}
                  onTouchStart={handleNoHover}
                  style={{
                    transform: !isSpecialQuestion() ? `translate(${noButtonPos.x}px, ${noButtonPos.y}px)` : 'none'
                  }}
                  className={`no-button ${isSpecialQuestion() ? 'clickable' : ''}`}
                >
                  No
                </button>
              </div>
            </div>
          )}

          {/* Messages Stage */}
          {stage === 'messages' && (
            <div className="romantic-card fade-in">
              <div className="message-content">
                <div className="message-emoji">💝</div>
                <p className="message-text">{messages[currentMessage]}</p>
                <button onClick={handleNextMessage} className="next-button">
                  Next
                </button>
              </div>
            </div>
          )}

          {/* Final Stage */}
          {stage === 'final' && (
            <div className="romantic-card fade-in final-card">
              <div className="final-emoji bounce">🥰</div>
              <h1 className="final-title">I love you so much</h1>
              <div className="final-heart pulse">❤️</div>

              {!submitted ? (
                <div className="final-input-section">
                  <div>
                    <label className="final-label">
                      Do you have any question to ask me or want to say something to me? 💭💌
                    </label>
                    <textarea
                      value={userMessage}
                      onChange={(e) => setUserMessage(e.target.value)}
                      className="text-area"
                      placeholder="Feel free to share anything with me..."
                    />
                  </div>
   {userMessage.trim() && (
                    <button 
                      onClick={handleSubmit} 
                      className="primary-button"
                    >
                      Send to Me 💕
                    </button>
                  )}
                </div>
              ) : (
                <div className="thank-you-text pulse">
                  Thank you for sharing with me! 💖
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}