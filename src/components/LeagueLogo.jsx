import React, { useState } from 'react';
import { getLeagueLogo } from '../data/teamLogos';

export default function LeagueLogo({ leagueId, size = 18, style = {} }) {
  const logoUrl = getLeagueLogo(leagueId);
  const [hasError, setHasError] = useState(!logoUrl);

  if (hasError || !logoUrl) {
    // Beautiful clean initials badge
    return (
      <span 
        className="league-icon"
        style={{ 
          fontSize: `${Math.max(8, size * 0.55)}px`, 
          fontWeight: '700',
          color: 'rgba(255, 255, 255, 0.8)',
          background: 'rgba(255,255,255,0.08)',
          display: 'inline-flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          width: size, 
          height: size,
          borderRadius: '4px',
          lineHeight: 1,
          userSelect: 'none',
          ...style 
        }}
      >
        {leagueId?.toUpperCase().slice(0, 3)}
      </span>
    );
  }

  return (
    <img
      src={logoUrl}
      alt={leagueId}
      onError={() => setHasError(true)}
      style={{
        width: size,
        height: size,
        objectFit: 'contain',
        borderRadius: '4px',
        background: 'rgba(255,255,255,0.08)',
        padding: '2px',
        flexShrink: 0,
        ...style
      }}
      loading="eager"
    />
  );
}
