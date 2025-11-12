"use client";
import Spline from "@splinetool/react-spline";
import { useEffect, useState } from "react";

export default function Home() {
  const line1 = "WWanna explore your college in a";
  const line2 = "Fuun wayy ??";
  const [displayedText1, setDisplayedText1] = useState("");
  const [displayedText2, setDisplayedText2] = useState("");
  const [splineLoaded, setSplineLoaded] = useState(false);
  const [showLoader, setShowLoader] = useState(true);

  // First line typing
  useEffect(() => {
    if (splineLoaded) {
      let i = 0;
      const interval = setInterval(() => {
        if (i < line1.length) {
          setDisplayedText1((prev) => prev + line1.charAt(i));
          i++;
        } else {
          clearInterval(interval);
          // Start typing the second line
          setTimeout(() => typeSecondLine(), 600);
        }
      }, 100);
      return () => clearInterval(interval);
    }
  }, [splineLoaded]);

  // Second line typing
  const typeSecondLine = () => {
    let j = 0;
    const interval2 = setInterval(() => {
      if (j < line2.length) {
        setDisplayedText2((prev) => prev + line2.charAt(j));
        j++;
      } else {
        clearInterval(interval2);
      }
    }, 130);
  };

  // Loader fade-out once Spline is ready
  useEffect(() => {
    if (splineLoaded) {
      const timer = setTimeout(() => setShowLoader(false), 1000);
      return () => clearTimeout(timer);
    }
  }, [splineLoaded]);

  return (
    <main
      style={{
        width: "100vw",
        height: "100vh",
        position: "relative",
        overflow: "hidden",
        backgroundColor: "white",
      }}
    >
      {/* Spline 3D background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: splineLoaded ? 1 : 0,
          transition: "opacity 1s ease-in-out",
          zIndex: 1,
        }}
      >
        <Spline scene="/3d.spline" onLoad={() => setSplineLoaded(true)} />
      </div>

      {/* Typewriter text overlay */}
      {splineLoaded && (
        <div style={overlayStyle}>
          <h1 className="typewriter">
            {displayedText1}
            <br />
            {displayedText2}
            <span className="cursor">|</span>
          </h1>
        </div>
      )}

      {/* Initial white loader screen */}
      {showLoader && (
        <div className="loader">
          <div className="loader-text">Loading...</div>
        </div>
      )}

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Podkova:wght@700&display=swap');

        .loader {
          position: absolute;
          inset: 0;
          background: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Podkova', serif;
          font-size: 2rem;
          color: black;
          z-index: 3;
        }

        .typewriter {
          font-family: 'Podkova', serif;
          font-weight: 700;
          color: black;
          font-size: 3.2rem;
          letter-spacing: 1px;
          transform: perspective(900px) rotateX(8deg) rotateY(18deg) rotateZ(-3deg);
          transform-origin: left center;
          text-shadow: 1px 3px 6px rgba(0, 0, 0, 0.25);
          white-space: pre-wrap;
          position: relative;
          max-width: 80vw;
          overflow: hidden;
          line-height: 1.2;
        }

        .cursor {
          display: inline-block;
          animation: blink 0.7s step-end infinite;
        }

        @keyframes blink {
          50% { opacity: 0; }
        }

        @media (max-width: 768px) {
          .typewriter { font-size: 2rem; }
        }
      `}</style>
    </main>
  );
}

const overlayStyle = {
  position: "absolute",
  left: "33%", // more horizontal spacing from left
  top: "38%",
  width: "84%",
  display: "flex",
  justifyContent: "flex-start",
  alignItems: "flex-start",
  pointerEvents: "none",
  zIndex: 2,
};
