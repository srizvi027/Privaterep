'use client';

import React, { useState, useEffect } from 'react';

interface HeroSectionProps {
  herName: string;
  onHeartClick: () => void;
  heroClicked: boolean;
}

export default function HeroSection({ herName, onHeartClick, heroClicked }: HeroSectionProps): JSX.Element {
  const [typedName, setTypedName] = useState<string>('');
  const [showSparkles, setShowSparkles] = useState<boolean>(false);

  // Typing animation
  useEffect(() => {
    let index = 0;
    const typingInterval = setInterval(() => {
      if (index <= herName.length) {
        setTypedName(herName.slice(0, index));
        index++;
      } else {
        clearInterval(typingInterval);
      }
    }, 150);
    return () => clearInterval(typingInterval);
  }, [herName]);

  const handleClick = (): void => {
    setShowSparkles(true);
    setTimeout(() => {
      onHeartClick();
    }, 800);
  };

  return (
    <>
      <style jsx>{`
        .hero-section {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 2rem;
          position: relative;
          z-index: 2;
          transition: transform 0.8s ease, opacity 0.8s ease;
        }

        .hero-section.clicked {
          transform: scale(0.95);
          opacity: 0.7;
        }

        .hero-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2rem, 6vw, 4rem);
          margin-bottom: 1rem;
          font-weight: 700;
          text-shadow: 0 0 20px rgba(255, 255, 255, 0.5);
          animation: titleGlow 2s ease-in-out infinite;
        }

        @keyframes titleGlow {
          0%, 100% { text-shadow: 0 0 20px rgba(255, 255, 255, 0.5); }
          50% { text-shadow: 0 0 40px rgba(255, 102, 153, 0.8); }
        }

        .hero-name {
          font-family: 'Sacramento', cursive;
          font-size: clamp(3rem, 8vw, 6rem);
          color: #ff6699;
          display: inline-block;
          border-right: 3px solid #ff6699;
          padding-right: 5px;
          animation: blink 0.7s step-end infinite;
        }

        @keyframes blink {
          50% { border-color: transparent; }
        }

        .heart-button-container {
          margin-top: 4rem;
          position: relative;
        }

        .heart-button {
          font-size: 8rem;
          cursor: pointer;
          transition: all 0.3s ease;
          display: inline-block;
          animation: heartFloat 3s ease-in-out infinite;
          filter: drop-shadow(0 0 30px rgba(255, 102, 153, 0.8));
        }

        .heart-button:hover {
          transform: scale(1.2);
          filter: drop-shadow(0 0 50px rgba(255, 102, 153, 1));
        }

        .heart-button.splitting {
          animation: heartSplit 0.8s ease forwards;
        }

        @keyframes heartFloat {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-20px) scale(1.05); }
        }

        @keyframes heartSplit {
          0% { transform: scale(1); }
          50% { transform: scale(1.3); opacity: 1; }
          100% { transform: scale(0); opacity: 0; }
        }

        .sparkles {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none;
        }

        .sparkle {
          position: absolute;
          width: 10px;
          height: 10px;
          background: radial-gradient(circle, #fff, #ff6699);
          border-radius: 50%;
          animation: sparkleOut 0.8s ease-out forwards;
        }

        @keyframes sparkleOut {
          0% {
            transform: translate(0, 0) scale(0);
            opacity: 1;
          }
          100% {
            transform: translate(var(--tx), var(--ty)) scale(1);
            opacity: 0;
          }
        }
      `}</style>

      <section className={`hero-section ${heroClicked ? 'clicked' : ''}`}>
        <h1 className="hero-title">Happy Valentine&apos;s Day,</h1>
        <div className="hero-name">{typedName}</div>

        <div className="heart-button-container">
          <div
            className={`heart-button ${showSparkles ? 'splitting' : ''}`}
            onClick={handleClick}
          >
            ❤️
          </div>
          
          {showSparkles && (
            <div className="sparkles">
              {Array.from({ length: 12 }).map((_, i) => {
                const angle = (i / 12) * Math.PI * 2;
                const distance = 100;
                return (
                  <div
                    key={i}
                    className="sparkle"
                    style={{
                      ['--tx' as string]: `${Math.cos(angle) * distance}px`,
                      ['--ty' as string]: `${Math.sin(angle) * distance}px`,
                      animationDelay: `${i * 0.05}s`
                    } as React.CSSProperties}
                  />
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}