import { useState, useEffect } from 'react';

export default function App() {
  const quotes = [
    { text: "Connection creates communities. Communities end hunger.", author: "FoodLink Philosophy" },
    { text: "Every meal shared is a bond created, every bond is hope restored.", author: "Unknown" },
    { text: "We don't just deliver food, we link hearts.", author: "FoodLink Mission" },
    { text: "Hunger knows no boundaries. Neither should compassion.", author: "Unknown" },
    { text: "Together, we are the chain that breaks the cycle of hunger.", author: "FoodLink Vision" },
    { text: "Small links make strong chains. Small acts make big changes.", author: "Unknown" },
    { text: "In the network of humanity, food is the strongest connection.", author: "Unknown" },
    { text: "Link by link, meal by meal, we build a better world.", author: "FoodLink Promise" }
  ];

  const [currentQuote, setCurrentQuote] = useState(quotes[0]);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    setCurrentQuote(randomQuote);
    setTimeout(() => setShowContent(true), 300);
  }, []);

  return (
    <>
      <div className="min-h-screen bg-black relative overflow-hidden text-white">
        {/* Animated handshake background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[1,2,3,4].map(i => (
            <div key={i} className={`absolute text-6xl md:text-8xl opacity-20 animate-float${i}`}>
              Handshake
            </div>
          ))}
        </div>

        {/* Particles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-yellow-400 rounded-full animate-ping"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: '6s'
              }}
            />
          ))}
        </div>

        {/* Main Content */}
        <div className={`relative z-10 min-h-screen flex flex-col items-center justify-center px-6 transition-opacity duration-1000 ${showContent ? 'opacity-100' : 'opacity-0'}`}>
          
          {/* Logo */}
          <div className="mb-12">
            <div className="text-8xl md:text-9xl animate-pulse">Handshake</div>
          </div>

          {/* Brand Name */}
          <h1 className="text-6xl md:text-8xl font-black flex items-center gap-4 mb-8">
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent animate-shimmer">Food</span>
            <span className="text-yellow-400 text-5xl md:text-7xl animate-bounce">Lightning</span>
            <span className="bg-gradient-to-r from-orange-500 to-yellow-400 bg-clip-text text-transparent animate-shimmer animation-delay-1500">Link</span>
          </h1>

          <div className="flex items-center gap-8 mb-12">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-yellow-400"></div>
            <p className="text-yellow-400 uppercase tracking-widest text-sm md:text-lg">Connecting Generosity to Necessity</p>
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-yellow-400"></div>
          </div>

          {/* Quote Card */}
          <div className="max-w-2xl mx-auto bg-black/40 backdrop-blur-md border border-yellow-400/30 rounded-3xl p-8 md:p-12 shadow-2xl shadow-yellow-400/20">
            <p className="text-3xl md:text-4xl text-yellow-300 italic text-center leading-relaxed mb-6">
              "{currentQuote.text}"
            </p>
            <p className="text-orange-400 text-right text-lg">— {currentQuote.author}</p>
          </div>

          {/* CTA Button */}
          <div className="mt-12 text-center">
            <button className="relative px-12 py-6 text-black text-xl md:text-2xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full hover:scale-110 transition-transform duration-300 shadow-2xl shadow-yellow-400/50">
              Join The Network
              <span className="absolute inset-0 rounded-full animate-ping bg-yellow-400 opacity-75"></span>
            </button>
            <p className="mt-6 text-yellow-400 text-lg">Be the link that changes lives</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float1 { 0%,100% { transform: translate(0,0) rotate(0); } 50% { transform: translate(100px, -100px) rotate(20deg); } }
        @keyframes float2 { 0%,100% { transform: translate(0,0) rotate(0); } 50% { transform: translate(-80px, -120px) rotate(-15deg); } }
        @keyframes float3 { 0%,100% { transform: translate(0,0) rotate(0); } 50% { transform: translate(120px, 80px) rotate(25deg); } }
        @keyframes float4 { 0%,100% { transform: translate(0,0) rotate(0); } 50% { transform: translate(-100px, 100px) rotate(-20deg); } }
        .animate-float1 { animation: float1 12s infinite ease-in-out; top: 10%; left: 10%; }
        .animate-float2 { animation: float2 15s infinite ease-in-out; top: 20%; right: 10%; }
        .animate-float3 { animation: float3 13s infinite ease-in-out; bottom: 20%; left: 15%; }
        .animate-float4 { animation: float4 14s infinite ease-in-out; bottom: 15%; right: 15%; }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .animate-shimmer {
          background-size: 200% auto;
          animation: shimmer 4s linear infinite;
        }
        .animation-delay-1500 {
          animation-delay: 1.5s;
        }
      `}</style>
    </>
  );
}