import React, { useState } from 'react';
import { getLogoUrl } from '../data/teamLogos';

const TeamLogo = ({
  short,        // team short code e.g. "MI", "CSK", "IND"
  size = 46,
  className = 'team-logo',
  style = {},
}) => {
  const logoUrl = getLogoUrl(short);
  const [hasError, setHasError] = useState(!logoUrl);

  const containerStyle = {
    width: size,
    height: size,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    position: 'relative',
    flexShrink: 0,
    background: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    ...style,
  };

  if (hasError || !logoUrl) {
    // Elegant, clean text-initials fallback in stadium style (e.g. "MI", "CSK", "IND")
    // Absolutely NO random emojis or symbols!
    return (
      <div className={className} style={containerStyle}>
        <span
          style={{
            fontSize: Math.max(10, size * 0.38),
            fontWeight: '700',
            letterSpacing: '0.05em',
            color: 'rgba(255, 255, 255, 0.85)',
            userSelect: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {short?.toUpperCase().slice(0, 3) || 'CRT'}
        </span>
      </div>
    );
  }

  return (
    <div className={className} style={containerStyle}>
      <img
        src={logoUrl}
        alt={short}
        onError={() => setHasError(true)}
        style={{
          width: '90%',
          height: '90%',
          objectFit: 'contain',
          display: 'block',
        }}
        loading="eager"
      />
    </div>
  );
};

export default TeamLogo;
