import React, { useState, useRef, useEffect } from 'react';
import './App.css';

function App() {
  const [isAccepted, setIsAccepted] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState(null);
  const noBtnRef = useRef(null);

  // Playful "No" button logic
  const moveButton = (e) => {
    // Prevent default to stop mobile scrolling/clicking while the button moves
    if (e.type === 'touchstart') e.preventDefault();
    
    const btnWidth = noBtnRef.current?.offsetWidth || 100;
    const btnHeight = noBtnRef.current?.offsetHeight || 40;
    
    // Safety margin so it doesn't touch the very edge
    const margin = 30;
    const maxWidth = window.innerWidth - btnWidth - margin;
    const maxHeight = window.innerHeight - btnHeight - margin;

    const randomX = Math.max(margin, Math.floor(Math.random() * maxWidth));
    const randomY = Math.max(margin, Math.floor(Math.random() * maxHeight));

    setNoButtonPos({
      position: 'fixed',
      top: `${randomY}px`,
      left: `${randomX}px`,
      zIndex: 1000,
    });
  };

  return (
    <div className="app-viewport">
      {/* Moving Hearts Background */}
      <div className="floating-background">
        {[...Array(15)].map((_, i) => (
          <div 
            key={i} 
            className="heart-particle" 
            style={{ 
              left: `${Math.random() * 100}%`, 
              animationDelay: `${Math.random() * 5}s`,
              fontSize: `${Math.random() * 20 + 10}px` 
            }}
          >
            ❤️
          </div>
        ))}
      </div>

      {!isAccepted ? (
        <div className="main-card animate-pop">
          <div className="medical-header">
            <span className="pulse-dot"></span>
            <span className="live-status">LIVE HEART MONITOR: STABLE</span>
          </div>

          <div className="image-wrapper">
            <img 
              src="photo.jpg" 
              alt="Anatomy of love" 
              className="main-photo" 
            />
          </div>

          <h1 className="main-title">Be My Valentine, Dr. Gorgeous? 👩‍⚕️</h1>

          <div className="doctor-notes">
            <div className="note-row"><strong>Symptom:</strong> Rapid heart rate (when i think about you)</div>
            <div className="note-row"><strong>Diagnosis:</strong>Severe crush syndrome (triggered by your smile).</div>
            <div className="note-row"><strong>Prescription:</strong> YOU!!!😍😍😍</div>
            <div className="note-row"><strong>Note:</strong> Your handwriting is bad, but your Smile is 100/10.</div>
          </div>



          <div className="interaction-area">
            <button 
              className="btn btn-yes pulse-animation" 
              onClick={() => setIsAccepted(true)}
            >
              Give Treatment ❤️
            </button>
            
            <button 
              ref={noBtnRef}
              className="btn btn-no"
              style={noButtonPos || { position: 'relative' }}
              onMouseEnter={moveButton}
              onTouchStart={moveButton}
            >
              Second Opinion 😅,
            </button>
          </div>
        </div>
      ) : (
        <div className="rx-card animate-slide-up">
          <div className="rx-paper">
            <div className="rx-top">
              <span className="rx-large-symbol">℞</span>
              <div className="rx-info">
                <strong>DR. Rachel's Love Clinic</strong>
                <p>Patient: ያንቺው ተመላላሽ ታካሚ</p>
                <p>Date: Feb 14th</p>
              </div>
            </div>
            
            <div className="rx-line"></div>
            
            <div className="rx-content">
              <h2>Prescription: SUCCESS! 🥂</h2>
              <p><strong>Sig:</strong> Dress up👗, and be ready for tomorrow</p>
              <p><strong>Dispense:</strong> 1x Romantic life & Infinite Love🥰.</p>
              <p><strong>Refill:</strong> Lifetime.</p>
            </div>

            <div className="rx-footer">
              <p>Signed: ✍️ <em>Your Favorite Patient</em></p>
            </div>
          </div>
          <p className="final-message">Can't wait to see you! 💕</p>
        </div>
      )}
    </div>
  );
}

export default App;