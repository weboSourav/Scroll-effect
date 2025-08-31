import { useState, useEffect } from "react";

function App() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Define scroll phases
  const firstSectionHeight = window.innerHeight * 2; // 2 viewport heights for first section
  const phase1End = window.innerHeight * 0.5; // Text reveal phase
  const phase2End = window.innerHeight * 1.8; // Text zoom out phase

  // Calculate which phase we're in
  const rawProgress = Math.min(scrollY / firstSectionHeight, 1);

  // Phase 1: Text reveal and move up (0 to 0.25)
  const phase1Progress = Math.min(Math.max(scrollY / phase1End, 0), 1);

  // Phase 2: Text zoom out (0.25 to 0.75)
  const phase2Progress = Math.min(
    Math.max((scrollY - phase1End) / (phase2End - phase1End), 0),
    1
  );

  // Text properties based on phases
  let textOpacity, textScale, textY;

  if (scrollY <= phase1End) {
    // Phase 1: Text appears and moves up
    textOpacity = phase1Progress;
    textScale = 1;
    textY = 50 - phase1Progress * 50; // Move from bottom (50%) to center (0%)
  } else if (scrollY <= phase2End) {
    // Phase 2: Text zooms out and disappears
    textOpacity = 1 - phase2Progress;
    textScale = 1 + phase2Progress * 2; // Scale from 1 to 3
    textY = 0;
  } else {
    // Phase 3: Text completely hidden
    textOpacity = 0;
    textScale = 3;
    textY = 0;
  }

  return (
    <div className="w-full">
      {/* FIRST DIV - Extended height for scroll effect */}
      <div className="relative" style={{ height: `${firstSectionHeight}px` }}>
        {/* Fixed background image */}
        <div className="sticky top-0 h-screen w-full">
          <img
            className="h-full w-full object-cover transition-opacity duration-300"
            src="https://picsum.photos/1920/1080"
            alt="Background"
            style={{
              opacity: scrollY <= phase1End ? 1 : 1 - phase2Progress,
            }}
          />

          {/* Dark background overlay when image fades out */}
          <div
            className="absolute inset-0 bg-gray-900 transition-opacity duration-300"
            style={{
              opacity: scrollY <= phase1End ? 0 : phase2Progress,
            }}
          />

          {/* Animated text overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <h1
              className="font-bold text-6xl text-center whitespace-nowrap select-none"
              style={{
                opacity: textOpacity,
                transform: `translateY(${textY}%) scale(${textScale})`,
                transition: "none",
                // Show image inside text during zoom out phase, black text during reveal phase
                ...(scrollY > phase1End
                  ? {
                      // Phase 2: Image visible inside text
                      backgroundImage: "url('https://picsum.photos/1920/1080')",
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      backgroundAttachment: "fixed",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      color: "transparent",
                    }
                  : {
                      // Phase 1: Solid black text
                      color: "black",
                      textShadow: "2px 2px 4px rgba(255,255,255,0.8)",
                    }),
              }}
            >
              EXPERIENCE THE FUTURE
            </h1>
          </div>
        </div>
      </div>

      {/* SECOND DIV */}
      <div className="h-screen w-full relative">
        <img
          className="h-full w-full object-cover"
          src="https://picsum.photos/1920/1080?random=2"
          alt="Random"
        />
        <h1
          className="absolute font-bold text-6xl left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white"
          style={{ textShadow: "4px 4px 8px rgba(0,0,0,0.8)" }}
        >
          EXPERIENCE THE FUTURE 2
        </h1>
      </div>

      {/* THIRD DIV */}
      <div className="h-screen w-full relative">
        <img
          className="h-full w-full object-cover"
          src="https://picsum.photos/1920/1080?random=3"
          alt="Random"
        />
        <h1
          className="absolute font-bold text-6xl left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white"
          style={{ textShadow: "4px 4px 8px rgba(0,0,0,0.8)" }}
        >
          EXPERIENCE THE FUTURE 3
        </h1>
      </div>
    </div>
  );
}

export default App;
