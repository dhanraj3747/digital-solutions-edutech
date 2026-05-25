'use client';

export function MinimalBackground3D() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Geometric shapes using CSS */}
      <div className="absolute -top-40 -left-40 w-80 h-80 bg-accent/5 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-accent/3 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      
      {/* Diagonal line accent */}
      <div className="absolute top-0 right-0 w-full h-full">
        <svg
          className="absolute inset-0 w-full h-full"
          preserveAspectRatio="none"
          viewBox="0 0 1200 600"
        >
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B56168" stopOpacity="0" />
              <stop offset="50%" stopColor="#B56168" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#B56168" stopOpacity="0" />
            </linearGradient>
          </defs>
          <line
            x1="1200"
            y1="0"
            x2="0"
            y2="600"
            stroke="url(#lineGradient)"
            strokeWidth="2"
          />
          <line
            x1="1200"
            y1="40"
            x2="40"
            y2="600"
            stroke="url(#lineGradient)"
            strokeWidth="1"
            opacity="0.5"
          />
        </svg>
      </div>

      {/* Floating geometric elements */}
      <div className="absolute top-20 right-20 w-40 h-40 border border-accent/20 rounded-lg transform rotate-45 animate-float"></div>
      <div className="absolute bottom-40 left-20 w-32 h-32 border border-accent/10 rounded-lg transform -rotate-12 animate-float" style={{ animationDelay: '2s' }}></div>
    </div>
  );
}
