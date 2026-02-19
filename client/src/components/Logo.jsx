import React from 'react';

const Logo = () => (
    <div className="logo-container">
        <svg viewBox="0 0 200 60" className="youtube-logo">
            <g transform="scale(0.8)">
                {/* Play Button Icon */}
                <path fill="#FF0000" d="M63,14.87c-0.72-2.7-2.85-4.82-5.56-5.55C52.54,8,32.88,8,32.88,8S13.23,8,8.32,9.32c-2.7,0.73-4.83,2.85-5.56,5.55 C1.44,19.78,1.44,30,1.44,30s0,10.22,1.32,15.13c0.73,2.7,2.86,4.82,5.56,5.55C13.23,52,32.88,52,32.88,52s19.66,0,24.56-1.32 c2.71-0.73,4.84-2.85,5.56-5.55C64.32,40.22,64.32,30,64.32,30S64.32,19.78,63,14.87z" />
                <polygon fill="#FFFFFF" points="26.6,39.43 42.93,30 26.6,20.57" />
                {/* Text */}
                <text x="75" y="42" fill="#282828" style={{ fontWeight: 'bold', fontSize: '32px', fontFamily: '"Arial", sans-serif', letterSpacing: '-2px' }}>YouTube</text>
            </g>
        </svg>
    </div>
);

export default Logo;
