'use client';

import React from 'react';

interface FinalSectionProps {
  herName: string;
  message: string;
  footerText: string;
}

export default function FinalSection({ herName, message, footerText }: FinalSectionProps): JSX.Element {
  return (
    <>
      <style jsx>{`
        .final-section {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          position: relative;
          z-index: 2;
          text-align: center;
        }

        .final-message {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2rem, 6vw, 4rem);
          margin-bottom: 2rem;
          opacity: 0;
          animation: fadeInUp 1.5s ease forwards;
          animation-delay: 0.5s;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .final-name {
          font-family: 'Sacramento', cursive;
          color: #ff6699;
          font-size: clamp(3rem, 8vw, 6rem);
        }

        .rising-hearts {
          position: absolute;
          bottom: 0;
          width: 100%;
          height: 200px;
          pointer-events: none;
        }

        .rising-heart {
          position: absolute;
          bottom: -50px;
          font-size: 2rem;
          animation: riseUp 3s ease-in infinite;
          opacity: 0;
        }

        @keyframes riseUp {
          0% {
            transform: translateY(0);
            opacity: 0;
          }
          50% {
            opacity: 0.8;
          }
          100% {
            transform: translateY(-200px);
            opacity: 0;
          }
        }

        .footer {
          margin-top: 4rem;
          font-family: 'Montserrat', sans-serif;
          font-size: 1rem;
          opacity: 0;
          animation: fadeInUp 2s ease forwards;
          animation-delay: 1s;
        }
      `}</style>

      <section className="final-section">
        <div className="final-message">
          {message} <span className="final-name">{herName}</span> 💕
        </div>
        
        <div className="rising-hearts">
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className="rising-heart"
              style={{
                left: `${i * 10}%`,
                animationDelay: `${i * 0.3}s`
              }}
            >
              💖
            </div>
          ))}
        </div>

        <div className="footer">
          {footerText} {herName}
        </div>
      </section>
    </>
  );
}