import React from "react";

const FarmerDealerHandshakeLoader = () => {
  return (
    <>
      <style>{`
        .loader-container {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background: #f0faf4;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          user-select: none;
          z-index: 9999;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          color: #2e7d32;
        }

        svg {
          width: 200px;
          height: 150px;
          overflow: visible;
        }

        /* Farmer and dealer containers */
        .character {
          cursor: default;
        }

        /* Farmer enters from left */
        .farmer {
          animation: slideInLeft 1.5s forwards;
          transform-origin: center;
        }

        /* Dealer enters from right */
        .dealer {
          animation: slideInRight 1.5s forwards;
          transform-origin: center;
        }

        /* Hands group shakes */
        .hands {
          transform-origin: center center;
          animation: handShake 2s infinite ease-in-out;
          animation-delay: 1.7s;
        }

        @keyframes slideInLeft {
          0% { transform: translateX(-150px) scale(0.8); opacity: 0; }
          100% { transform: translateX(0) scale(1); opacity: 1; }
        }

        @keyframes slideInRight {
          0% { transform: translateX(150px) scale(0.8); opacity: 0; }
          100% { transform: translateX(0) scale(1); opacity: 1; }
        }

        @keyframes handShake {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(15deg); }
          50% { transform: rotate(0deg); }
          75% { transform: rotate(-15deg); }
        }

        .loader-text {
          margin-top: 30px;
          font-size: 22px;
          font-weight: 700;
          color: #2e7d32;
          letter-spacing: 0.05em;
          user-select: none;
          text-shadow: 0 1px 3px #a5d6a7;
          animation: textPulse 2.4s infinite ease-in-out;
        }

        @keyframes textPulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.6; }
        }
      `}</style>

      <div className="loader-container" aria-label="Loading Krishi Udyog with handshake animation">
        <svg viewBox="0 0 200 150" aria-hidden="true" focusable="false">

          {/* Farmer (left) */}
          <g className="character farmer" transform="translate(40, 50)">
            {/* Head */}
            <circle cx="0" cy="0" r="18" fill="#a67c52" />
            {/* Hat */}
            <path d="M -22 0 Q 0 -35 22 0 Z" fill="#6b4f2b" />
            {/* Body */}
            <rect x="-15" y="18" width="30" height="45" rx="10" ry="10" fill="#4caf50" />
            {/* Left arm */}
            <rect x="-40" y="25" width="12" height="12" rx="6" ry="6" fill="#a67c52" />
            {/* Right arm (hand) */}
            <rect x="15" y="25" width="12" height="12" rx="6" ry="6" fill="#a67c52" />
          </g>

          {/* Dealer (right) */}
          <g className="character dealer" transform="translate(160, 50)">
            {/* Head */}
            <circle cx="0" cy="0" r="18" fill="#f1c27d" />
            {/* Hair */}
            <path d="M -18 0 Q 0 -32 18 0 Z" fill="#3e2723" />
            {/* Body */}
            <rect x="-15" y="18" width="30" height="45" rx="10" ry="10" fill="#1976d2" />
            {/* Left arm (hand) */}
            <rect x="-27" y="25" width="12" height="12" rx="6" ry="6" fill="#f1c27d" />
            {/* Right arm */}
            <rect x="15" y="25" width="12" height="12" rx="6" ry="6" fill="#f1c27d" />
          </g>

          {/* Hands shaking (overlapping) */}
          <g className="hands" transform="translate(100, 80)">
            {/* Farmer hand */}
            <rect x="-18" y="-10" width="18" height="18" rx="6" ry="6" fill="#a67c52" />
            {/* Dealer hand */}
            <rect x="0" y="-10" width="18" height="18" rx="6" ry="6" fill="#f1c27d" />
          </g>
        </svg>

        <div className="loader-text">Connecting Farmers & Dealers...</div>
      </div>
    </>
  );
};

export default FarmerDealerHandshakeLoader;
