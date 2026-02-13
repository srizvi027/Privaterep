'use client';

import React, { useState, useEffect } from 'react';
import { config } from '../config/content';
import FloatingHearts from '../components/FloatingHearts';
import HeroSection from '../components/HeroSection';
import GallerySection from '../components/GallerySection';
import FinalSection from '../components/FinalSection';
import GlobalStyles from '../components/GlobalStyles';
import { triggerConfetti } from '../utils/confetti';

export default function Home(): JSX.Element {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [password, setPassword] = useState<string>('');
  const [showError, setShowError] = useState<boolean>(false);
  const [heroClicked, setHeroClicked] = useState<boolean>(false);
  const [flippedCards, setFlippedCards] = useState<boolean[]>(
    new Array(config.images.length).fill(false)
  );
  const [allFlipped, setAllFlipped] = useState<boolean>(false);

  const correctPassword = 'admin';

  const handlePasswordSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    if (password === correctPassword) {
      setIsAuthenticated(true);
      setShowError(false);
    } else {
      setShowError(true);
      setPassword('');
      setTimeout(() => setShowError(false), 3000);
    }
  };

  // Check if all cards have been flipped
  useEffect(() => {
    if (flippedCards.every(card => card) && !allFlipped) {
      setAllFlipped(true);
      triggerConfetti();
    }
  }, [flippedCards, allFlipped]);

  const handleHeartClick = (): void => {
    setHeroClicked(true);
    const gallerySection = document.getElementById('gallery');
    if (gallerySection) {
      gallerySection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCardFlip = (index: number): void => {
    const newFlipped = [...flippedCards];
    newFlipped[index] = !newFlipped[index];
    setFlippedCards(newFlipped);
  };

  return (
    <>
      {!isAuthenticated ? (
        <div className="password-container">
          <style jsx>{`
            .password-container {
              min-height: 100vh;
              display: flex;
              align-items: center;
              justify-content: center;
              background: linear-gradient(45deg, #0a0a0a 0%, #1a0a1a 25%, #2a0a2a 50%, #1a0a1a 75%, #0a0a0a 100%);
              font-family: 'Montserrat', sans-serif;
              position: relative;
              overflow: hidden;
              animation: backgroundPulse 8s ease-in-out infinite;
            }

            @keyframes backgroundPulse {
              0%, 100% { background: linear-gradient(45deg, #0a0a0a 0%, #1a0a1a 25%, #2a0a2a 50%, #1a0a1a 75%, #0a0a0a 100%); }
              50% { background: linear-gradient(45deg, #1a0a1a 0%, #2a0a2a 25%, #3a0a3a 50%, #2a0a2a 75%, #1a0a1a 100%); }
            }

            .stars-layer {
              position: absolute;
              width: 100%;
              height: 100%;
              top: 0;
              left: 0;
              z-index: 1;
            }

            .star {
              position: absolute;
              width: 2px;
              height: 2px;
              background: white;
              border-radius: 50%;
              animation: twinkle 3s ease-in-out infinite;
            }

            @keyframes twinkle {
              0%, 100% { opacity: 0.3; transform: scale(1); }
              50% { opacity: 1; transform: scale(1.5); }
            }

            .particle-hearts {
              position: absolute;
              width: 100%;
              height: 100%;
              top: 0;
              left: 0;
              pointer-events: none;
              z-index: 2;
            }

            .particle-heart {
              position: absolute;
              color: #ff6699;
              opacity: 0.6;
              animation: floatParticle 12s linear infinite;
              font-size: 20px;
            }

            @keyframes floatParticle {
              0% {
                transform: translateY(100vh) rotate(0deg);
                opacity: 0;
              }
              10% {
                opacity: 0.6;
              }
              90% {
                opacity: 0.6;
              }
              100% {
                transform: translateY(-20vh) rotate(360deg);
                opacity: 0;
              }
            }

            .password-box {
              background: rgba(20, 20, 40, 0.95);
              padding: 3rem;
              border-radius: 25px;
              box-shadow: 
                0 0 50px rgba(255, 102, 153, 0.3),
                inset 0 0 50px rgba(255, 102, 153, 0.1),
                0 20px 60px rgba(0, 0, 0, 0.5);
              text-align: center;
              max-width: 450px;
              width: 90%;
              position: relative;
              z-index: 3;
              backdrop-filter: blur(20px);
              border: 2px solid rgba(255, 102, 153, 0.2);
              animation: boxGlow 4s ease-in-out infinite;
            }

            @keyframes boxGlow {
              0%, 100% { 
                box-shadow: 
                  0 0 50px rgba(255, 102, 153, 0.3),
                  inset 0 0 50px rgba(255, 102, 153, 0.1),
                  0 20px 60px rgba(0, 0, 0, 0.5);
              }
              50% { 
                box-shadow: 
                  0 0 80px rgba(255, 102, 153, 0.5),
                  inset 0 0 80px rgba(255, 102, 153, 0.2),
                  0 30px 80px rgba(0, 0, 0, 0.6);
              }
            }

            .password-box::before {
              content: '';
              position: absolute;
              top: -2px;
              left: -2px;
              right: -2px;
              bottom: -2px;
              background: linear-gradient(45deg, #ff6699, #b30000, #ff1a4d, #ff6699);
              border-radius: 25px;
              z-index: -1;
              animation: borderRotate 3s linear infinite;
              opacity: 0.7;
            }

            @keyframes borderRotate {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }

            .lock-icon {
              font-size: 4rem;
              color: #ff6699;
              margin-bottom: 1rem;
              display: inline-block;
              animation: lockPulse 2s ease-in-out infinite;
            }

            @keyframes lockPulse {
              0%, 100% { transform: scale(1); filter: drop-shadow(0 0 20px rgba(255, 102, 153, 0.5)); }
              50% { transform: scale(1.1); filter: drop-shadow(0 0 40px rgba(255, 102, 153, 0.8)); }
            }

            .password-title {
              font-family: 'Playfair Display', serif;
              font-size: 2.8rem;
              background: linear-gradient(45deg, #ff6699, #ffffff, #ff1a4d);
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
              background-clip: text;
              margin-bottom: 0.5rem;
              animation: titleShine 3s ease-in-out infinite;
            }

            @keyframes titleShine {
              0%, 100% { filter: brightness(1); }
              50% { filter: brightness(1.3); }
            }

            .password-subtitle {
              color: rgba(255, 255, 255, 0.8);
              margin-bottom: 2.5rem;
              font-size: 1.1rem;
              font-style: italic;
              animation: subtitleGlow 4s ease-in-out infinite;
            }

            @keyframes subtitleGlow {
              0%, 100% { text-shadow: 0 0 10px rgba(255, 102, 153, 0.3); }
              50% { text-shadow: 0 0 20px rgba(255, 102, 153, 0.6); }
            }

            .password-form {
              display: flex;
              flex-direction: column;
              gap: 2rem;
            }

            .input-container {
              position: relative;
            }

            .password-input {
              width: 100%;
              padding: 1.2rem;
              border: 2px solid rgba(255, 102, 153, 0.3);
              border-radius: 15px;
              font-size: 1.2rem;
              text-align: center;
              outline: none;
              transition: all 0.4s ease;
              background: rgba(0, 0, 0, 0.3);
              color: white;
              backdrop-filter: blur(10px);
              box-sizing: border-box;
            }

            .password-input::placeholder {
              color: rgba(255, 255, 255, 0.5);
            }

            .password-input:focus {
              border-color: #ff6699;
              box-shadow: 
                0 0 30px rgba(255, 102, 153, 0.4),
                inset 0 0 20px rgba(255, 102, 153, 0.1);
              transform: scale(1.02);
              background: rgba(0, 0, 0, 0.5);
            }

            .input-glow {
              position: absolute;
              top: 0;
              left: 0;
              right: 0;
              bottom: 0;
              border-radius: 15px;
              background: linear-gradient(45deg, transparent, rgba(255, 102, 153, 0.1), transparent);
              opacity: 0;
              transition: opacity 0.4s ease;
              pointer-events: none;
            }

            .password-input:focus + .input-glow {
              opacity: 1;
              animation: inputShine 2s ease-in-out infinite;
            }

            @keyframes inputShine {
              0%, 100% { transform: translateX(-100%); }
              50% { transform: translateX(100%); }
            }

            .password-button {
              padding: 1.2rem 2.5rem;
              background: linear-gradient(45deg, #b30000, #ff1a4d, #ff6699);
              color: white;
              border: none;
              border-radius: 15px;
              font-size: 1.2rem;
              font-weight: 700;
              cursor: pointer;
              transition: all 0.4s ease;
              text-transform: uppercase;
              letter-spacing: 2px;
              position: relative;
              overflow: hidden;
            }

            .password-button::before {
              content: '';
              position: absolute;
              top: 0;
              left: -100%;
              width: 100%;
              height: 100%;
              background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
              transition: left 0.6s ease;
            }

            .password-button:hover::before {
              left: 100%;
            }

            .password-button:hover {
              background: linear-gradient(45deg, #ff1a4d, #ff6699, #ffb3cc);
              transform: translateY(-3px) scale(1.05);
              box-shadow: 
                0 15px 40px rgba(255, 102, 153, 0.5),
                0 0 50px rgba(255, 102, 153, 0.3);
            }

            .error-message {
              color: #ff4444;
              font-weight: 600;
              margin-top: 1rem;
              animation: errorPulse 0.5s ease-in-out, errorShake 0.6s ease-in-out;
              background: rgba(255, 68, 68, 0.1);
              padding: 1rem;
              border-radius: 10px;
              border: 1px solid rgba(255, 68, 68, 0.3);
            }

            @keyframes errorPulse {
              0%, 100% { background: rgba(255, 68, 68, 0.1); }
              50% { background: rgba(255, 68, 68, 0.3); }
            }

            @keyframes errorShake {
              0%, 100% { transform: translateX(0); }
              10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
              20%, 40%, 60%, 80% { transform: translateX(5px); }
            }

            .magic-circles {
              position: absolute;
              width: 100%;
              height: 100%;
              top: 0;
              left: 0;
              pointer-events: none;
              z-index: 1;
            }

            .magic-circle {
              position: absolute;
              border: 2px solid rgba(255, 102, 153, 0.2);
              border-radius: 50%;
              animation: expandCircle 6s ease-in-out infinite;
            }

            @keyframes expandCircle {
              0% {
                width: 20px;
                height: 20px;
                opacity: 0.8;
              }
              100% {
                width: 400px;
                height: 400px;
                opacity: 0;
              }
            }
          `}</style>

          {/* Animated stars background */}
          <div className="stars-layer">
            {Array.from({ length: 50 }).map((_, i) => (
              <div
                key={`star-${i}`}
                className="star"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${2 + Math.random() * 2}s`
                }}
              />
            ))}
          </div>

          {/* Floating particle hearts */}
          <div className="particle-hearts">
            {Array.from({ length: 15 }).map((_, i) => (
              <div
                key={`particle-${i}`}
                className="particle-heart"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 12}s`,
                  animationDuration: `${8 + Math.random() * 8}s`
                }}
              >
                ❤️
              </div>
            ))}
          </div>

          {/* Magic expanding circles */}
          <div className="magic-circles">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={`circle-${i}`}
                className="magic-circle"
                style={{
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  animationDelay: `${i * 2}s`
                }}
              />
            ))}
          </div>

          <div className="password-box">
            <div className="lock-icon">🔐</div>
            <h1 className="password-title">Secret Love Vault</h1>
            <p className="password-subtitle">✨ Only true lovers may enter this enchanted realm ✨</p>
            
            <form onSubmit={handlePasswordSubmit} className="password-form">
              <div className="input-container">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="🔑 Enter the magic word"
                  className="password-input"
                  autoFocus
                />
                <div className="input-glow"></div>
              </div>
              <button type="submit" className="password-button">
                💖 Unlock My Heart 💖
              </button>
              {showError && (
                <p className="error-message">🚫 Wrong spell! The heart remains locked. Try again, my love!</p>
              )}
            </form>
          </div>
        </div>
      ) : (
        <div className="valentine-container">
          <GlobalStyles />
          <FloatingHearts />
          
          <HeroSection
            herName={config.herName}
            onHeartClick={handleHeartClick}
            heroClicked={heroClicked}
          />

          <GallerySection
            title={config.galleryTitle}
            images={config.images}
            messages={config.messages}
            flippedCards={flippedCards}
            onCardFlip={handleCardFlip}
          />

          <FinalSection
            herName={config.herName}
            message={config.finalMessage}
            footerText={config.footerText}
          />
        </div>
      )}
    </>
  );
}