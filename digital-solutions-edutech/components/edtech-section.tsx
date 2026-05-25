'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';

const educationPoints = [
  {
    title: 'Comprehensive training for engineering students',
    image: '/edutech-1.jpg',
    description: 'We provide in-depth technical training covering all essential engineering concepts.',
  },
  {
    title: 'Competitive exam preparation',
    image: '/edutech-2.jpg',
    description: 'Master competitive exams with our structured coaching and practice materials.',
  },
  {
    title: 'Placement assistance and job readiness',
    image: '/edutech-3.jpg',
    description: 'Get interview prep, resume building, and direct placement opportunities.',
  },
  {
    title: 'Industry-standard curriculum',
    image: '/edutech-4.jpg',
    description: 'Learn skills aligned with current industry requirements and best practices.',
  },
  {
    title: 'Expert mentorship and guidance',
    image: '/edutech-5.jpg',
    description: 'Benefit from personalized guidance from experienced industry professionals.',
  },
  {
    title: '24/7 access to learning materials',
    image: '/edutech-6.jpg',
    description: 'Learn at your own pace with unlimited access to all course materials.',
  },
];

export function EdTechSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [imageError, setImageError] = useState(false);
  const selectedPoint = educationPoints[selectedIndex];

  // Reset image error state whenever the user switches between tabs
  useEffect(() => {
    setImageError(false);
  }, [selectedIndex]);

  return (
    <section className="max-w-7xl mx-auto px-6 py-20 md:py-32 border-t border-border">
      <style>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        .animate-in {
          animation: slideInUp 0.5s ease-out;
        }
        
        .animate-image {
          animation: fadeInScale 0.6s ease-out;
        }
      `}</style>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-stretch">
        {/* Left Side - Clickable Points */}
        <div>
          <span className="text-accent font-bold text-sm tracking-widest uppercase">Education</span>
          <h2 className="text-5xl md:text-6xl font-bold text-foreground mt-2 mb-8">
            EdTech Training & Platform
          </h2>
          <ul className="space-y-3 mb-8">
            {educationPoints.map((point, index) => (
              <li
                key={index}
                onClick={() => setSelectedIndex(index)}
                className={`flex items-start gap-3 cursor-pointer p-4 rounded-lg transition-all duration-300 ${
                  selectedIndex === index
                    ? 'bg-accent/20 border-2 border-accent'
                    : 'border-2 border-transparent hover:bg-foreground/5'
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold transition-all ${
                    selectedIndex === index
                      ? 'bg-accent text-accent-foreground'
                      : 'bg-accent/30 text-accent'
                  }`}
                >
                  ✓
                </div>
                <span
                  className={`font-medium transition-colors ${
                    selectedIndex === index
                      ? 'text-foreground'
                      : 'text-foreground/70'
                  }`}
                >
                  {point.title}
                </span>
              </li>
            ))}
          </ul>
          <Link
            href="/edutech"
            className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-accent-foreground font-bold rounded-lg hover-lift shadow-lg"
          >
            Learn More About EdTech
            <ArrowRight size={20} />
          </Link>
        </div>

        {/* Right Side - Image and Content Slider */}
        <div className="flex flex-col rounded-xl border-2 border-accent/20 overflow-hidden h-full min-h-96 bg-background shadow-lg">
          {/* Image Section */}
          <div key={`image-${selectedIndex}`} className="relative w-full h-64 md:h-72 overflow-hidden bg-secondary/20 animate-image flex items-center justify-center">
            
            {!imageError ? (
              <Image
                src={selectedPoint.image}
                alt={selectedPoint.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                priority
                onError={() => setImageError(true)}
              />
            ) : (
              /* Beautiful Fallback Gradient if image file is missing in public folder */
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-accent/10 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-7xl font-bold text-foreground/20 mb-2">✨</div>
                  <p className="text-foreground/40 text-sm">Image Asset Not Found</p>
                </div>
              </div>
            )}
          </div>

          {/* Content Section */}
          <div key={`content-${selectedIndex}`} className="flex-1 p-6 md:p-8 flex flex-col justify-between animate-in">
            <div>
              <h3 className="text-lg md:text-xl font-bold mb-3 text-accent">
                {selectedPoint.title}
              </h3>
              <p className="text-foreground/70 leading-relaxed text-sm md:text-base">
                {selectedPoint.description}
              </p>
            </div>

            {/* Indicator Dots */}
            <div className="flex items-center justify-center gap-2 mt-6">
              {educationPoints.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedIndex(index)}
                  className={`transition-all duration-300 rounded-full ${
                    selectedIndex === index
                      ? 'w-3 h-3 bg-accent'
                      : 'w-2 h-2 bg-foreground/30 hover:bg-foreground/50'
                  }`}
                  aria-label={`Go to point ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}