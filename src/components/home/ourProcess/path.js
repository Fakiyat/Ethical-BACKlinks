import React from 'react';
import { Box } from '@mui/material';

const ProcessPathIllustration = () => {
  return (
    <Box className="w-full max-w-4xl mx-auto relative aspect-[4/5]">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[#D7FEC8]/20 rounded-3xl" />
      
      {/* Process Path SVG */}
      <svg 
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 800 1000"
        style={{ filter: 'drop-shadow(0 2px 4px rgba(0, 105, 67, 0.1))' }}
      >
        {/* Grid Lines for Reference */}
        <g opacity="0.1" stroke="#006943">
          <line x1="0" y1="200" x2="800" y2="200" strokeDasharray="4 4" />
          <line x1="0" y1="400" x2="800" y2="400" strokeDasharray="4 4" />
          <line x1="0" y1="600" x2="800" y2="600" strokeDasharray="4 4" />
          <line x1="0" y1="800" x2="800" y2="800" strokeDasharray="4 4" />
          <line x1="200" y1="0" x2="200" y2="1000" strokeDasharray="4 4" />
          <line x1="400" y1="0" x2="400" y2="1000" strokeDasharray="4 4" />
          <line x1="600" y1="0" x2="600" y2="1000" strokeDasharray="4 4" />
        </g>

        {/* Main Process Path */}
        <path
          d="M300,100 
             L300,140
             Q300,160 320,160
             L480,160
             Q500,160 500,180
             L500,280
             Q500,300 480,300
             L320,300
             Q300,300 300,320
             L300,440
             Q300,460 320,460
             L480,460
             Q500,460 500,480
             L500,580
             Q500,600 480,600
             L320,600
             Q300,600 300,620"
          fill="none"
          stroke="#006943"
          strokeWidth="2"
          strokeDasharray="6 6"
          className="opacity-60"
        />

        {/* Connection Points */}
        <g>
          <circle cx="300" cy="100" r="6" fill="#006943" className="opacity-50" />
          <circle cx="300" cy="160" r="6" fill="#006943" className="opacity-50" />
          <circle cx="500" cy="160" r="6" fill="#006943" className="opacity-50" />
          <circle cx="500" cy="300" r="6" fill="#006943" className="opacity-50" />
          <circle cx="300" cy="300" r="6" fill="#006943" className="opacity-50" />
          <circle cx="300" cy="460" r="6" fill="#006943" className="opacity-50" />
          <circle cx="500" cy="460" r="6" fill="#006943" className="opacity-50" />
          <circle cx="500" cy="600" r="6" fill="#006943" className="opacity-50" />
          <circle cx="300" cy="600" r="6" fill="#006943" className="opacity-50" />
        </g>

        {/* Card Placeholders */}
        <g>
          {/* Card 1 */}
          <rect 
            x="150" y="20" 
            width="300" height="120" 
            rx="16"
            fill="#FFFFFF"
            stroke="#006943"
            strokeWidth="2"
            className="opacity-30"
          />
          
          {/* Card 2 */}
          <rect 
            x="350" y="220" 
            width="300" height="120" 
            rx="16"
            fill="#FFFFFF"
            stroke="#006943"
            strokeWidth="2"
            className="opacity-30"
          />
          
          {/* Card 3 */}
          <rect 
            x="150" y="420" 
            width="300" height="120" 
            rx="16"
            fill="#FFFFFF"
            stroke="#006943"
            strokeWidth="2"
            className="opacity-30"
          />
          
          {/* Card 4 */}
          <rect 
            x="350" y="620" 
            width="300" height="120" 
            rx="16"
            fill="#FFFFFF"
            stroke="#006943"
            strokeWidth="2"
            className="opacity-30"
          />
        </g>

        {/* Direction Arrows */}
        <g>
          <path 
            d="M295,130 L305,140 L295,150" 
            stroke="#006943" 
            strokeWidth="2" 
            fill="none" 
            className="opacity-50"
          />
          <path 
            d="M470,155 L480,165 L470,175" 
            stroke="#006943" 
            strokeWidth="2" 
            fill="none" 
            className="opacity-50" 
            transform="rotate(90 475 165)"
          />
        </g>
      </svg>

      {/* Labels */}
      <div className="absolute left-4 top-4 text-[#006943] opacity-50 text-sm font-medium">
        Grid spacing: 100px
      </div>
      <div className="absolute right-4 top-4 text-[#006943] opacity-50 text-sm font-medium">
        Curve radius: 20px
      </div>
    </Box>
  );
};

export default ProcessPathIllustration;