'use client';

import React from 'react';

interface FlipCardProps {
  image: string;
  message: string;
  isFlipped: boolean;
  onFlip: () => void;
  index: number;
}

export default function FlipCard({ image, message, isFlipped, onFlip, index }: FlipCardProps): JSX.Element {
  return (
    <>
      <style jsx>{`
        .flip-card {
          perspective: 1000px;
          height: 400px;
          cursor: pointer;
          opacity: 0;
          animation: fadeInUp 0.8s ease forwards;
          animation-delay: ${0.5 + index * 0.2}s;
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

        .flip-card:hover .flip-card-inner {
          transform: scale(1.05);
        }

        .flip-card-inner {
          position: relative;
          width: 100%;
          height: 100%;
          transition: transform 0.6s;
          transform-style: preserve-3d;
        }

        .flip-card.flipped .flip-card-inner {
          transform: rotateY(180deg);
        }

        .flip-card.flipped:hover .flip-card-inner {
          transform: rotateY(180deg) scale(1.05);
        }

        .flip-card-front,
        .flip-card-back {
          position: absolute;
          width: 100%;
          height: 100%;
          backface-visibility: hidden;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
        }

        .flip-card-front img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          background-color: #f8f9fa;
        }

        .flip-card-back {
          background: linear-gradient(135deg, #b30000 0%, #ff1a4d 100%);
          transform: rotateY(180deg);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          position: relative;
        }

        .flip-card-back::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 20 L35 25 L30 30 L25 25 Z' fill='rgba(255,255,255,0.05)'/%3E%3C/svg%3E");
          opacity: 0.3;
        }

        .message-text {
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(0.75rem, 2.5vw, 1rem);
          line-height: 1.5;
          text-align: center;
          color: white;
          position: relative;
          z-index: 1;
          text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
          white-space: pre-line;
          overflow-y: auto;
          max-height: 100%;
          padding: 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .back-hearts {
          position: absolute;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
          pointer-events: none;
        }

        .back-heart {
          position: absolute;
          opacity: 0.2;
          animation: floatBackHeart 4s ease-in-out infinite;
        }

        @keyframes floatBackHeart {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(10deg); }
        }

        @media (max-width: 768px) {
          .flip-card {
            height: 380px;
          }
          
          .flip-card-back {
            padding: 1.2rem;
          }
          
          .message-text {
            font-size: clamp(0.7rem, 3vw, 0.85rem);
            line-height: 1.4;
            padding: 0.8rem;
            max-height: calc(100% - 1.6rem);
            overflow-y: auto;
          }
          
          .back-heart {
            display: none;
          }
        }

        @media (max-width: 480px) {
          .flip-card {
            height: 400px;
          }
          
          .flip-card-back {
            padding: 1rem;
          }
          
          .message-text {
            font-size: clamp(0.65rem, 3.5vw, 0.8rem);
            line-height: 1.3;
            padding: 0.6rem;
            text-align: left;
            max-height: calc(100% - 1.2rem);
            overflow-y: scroll;
            -webkit-overflow-scrolling: touch;
          }
        }
      `}</style>

      <div
        className={`flip-card ${isFlipped ? 'flipped' : ''}`}
        onClick={onFlip}
      >
        <div className="flip-card-inner">
          <div className="flip-card-front">
            <img src={image} alt={`Memory ${index + 1}`} />
          </div>
          <div className="flip-card-back">
            <div className="back-hearts">
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="back-heart"
                  style={{
                    left: `${20 + i * 30}%`,
                    top: `${20 + i * 20}%`,
                    fontSize: `${30 + i * 10}px`,
                    animationDelay: `${i * 0.5}s`
                  }}
                >
                  💖
                </div>
              ))}
            </div>
            <p className="message-text">{message}</p>
          </div>
        </div>
      </div>
    </>
  );
}