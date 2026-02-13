'use client';

import React from 'react';
import FlipCard from './FlipCard';

interface GallerySectionProps {
  title: string;
  images: string[];
  messages: string[];
  flippedCards: boolean[];
  onCardFlip: (index: number) => void;
}

export default function GallerySection({ 
  title, 
  images, 
  messages, 
  flippedCards, 
  onCardFlip 
}: GallerySectionProps): JSX.Element {
  return (
    <>
      <style jsx>{`
        .gallery-section {
          min-height: 100vh;
          padding: 4rem 2rem;
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .gallery-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2rem, 5vw, 3.5rem);
          margin-bottom: 3rem;
          text-align: center;
          opacity: 0;
          animation: fadeInUp 1s ease forwards;
          animation-delay: 0.3s;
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

        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
          max-width: 1200px;
          width: 100%;
        }

        @media (min-width: 768px) {
          .gallery-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>

      <section id="gallery" className="gallery-section">
        <h2 className="gallery-title">{title}</h2>
        
        <div className="gallery-grid">
          {images.map((image, index) => (
            <FlipCard
              key={index}
              image={image}
              message={messages[index]}
              isFlipped={flippedCards[index]}
              onFlip={() => onCardFlip(index)}
              index={index}
            />
          ))}
        </div>
      </section>
    </>
  );
}