import React, { useState } from 'react';
import './ImprovedButtons.css';

/**
 * OPTION 1: Grouped Layout with Clear Hierarchy (RECOMMENDED)
 *
 * Benefits:
 * - Clear visual hierarchy with primary action emphasized
 * - Logical grouping of related actions
 * - Responsive and mobile-friendly
 * - Accessible with proper ARIA labels
 */
export const ImprovedButtonsGrouped: React.FC = () => {
  const [isCalculating, setIsCalculating] = useState(false);

  const handleCalculate = () => {
    setIsCalculating(true);
    // Your calculation logic here
    setTimeout(() => setIsCalculating(false), 1000);
  };

  const handleLoadExample = () => {
    // Load example data logic
    console.log('Loading example...');
  };

  const handleResetSection = () => {
    // Reset section logic
    console.log('Resetting section...');
  };

  const handleResetAll = () => {
    if (confirm('Czy na pewno chcesz zresetować wszystkie dane?')) {
      // Reset all logic
      console.log('Resetting all...');
    }
  };

  return (
    <div className="button-container">
      {/* Secondary Actions Group - Left Side */}
      <div className="button-group button-group--secondary">
        <button
          className="btn btn--ghost"
          onClick={handleResetSection}
          aria-label="Resetuj bieżącą sekcję"
        >
          <svg className="btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Resetuj sekcję
        </button>

        <button
          className="btn btn--danger"
          onClick={handleResetAll}
          aria-label="Resetuj wszystkie dane"
        >
          <svg className="btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          Resetuj wszystko
        </button>
      </div>

      {/* Primary Actions Group - Right Side */}
      <div className="button-group button-group--primary">
        <button
          className="btn btn--secondary"
          onClick={handleLoadExample}
          aria-label="Wczytaj przykładowe dane"
        >
          <svg className="btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Wczytaj przykład
        </button>

        <button
          className="btn btn--primary"
          onClick={handleCalculate}
          disabled={isCalculating}
          aria-label="Wykonaj obliczenia"
        >
          <svg className="btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          {isCalculating ? 'Obliczanie...' : 'Oblicz'}
        </button>
      </div>
    </div>
  );
};

/**
 * OPTION 2: Compact Layout with Dropdown (For Space-Constrained UIs)
 */
export const ImprovedButtonsCompact: React.FC = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isCalculating, setIsCalculating] = useState(false);

  return (
    <div className="button-container button-container--compact">
      {/* Dropdown for Secondary Actions */}
      <div className="dropdown" onMouseLeave={() => setIsDropdownOpen(false)}>
        <button
          className="btn btn--ghost btn--icon-only"
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          aria-label="Więcej opcji"
          aria-expanded={isDropdownOpen}
        >
          <svg className="btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
          </svg>
          Więcej opcji
        </button>

        {isDropdownOpen && (
          <div className="dropdown__menu">
            <button className="dropdown__item" onClick={() => console.log('Load example')}>
              <svg className="dropdown__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Wczytaj przykład
            </button>
            <button className="dropdown__item" onClick={() => console.log('Reset section')}>
              <svg className="dropdown__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Resetuj sekcję
            </button>
            <div className="dropdown__divider" />
            <button className="dropdown__item dropdown__item--danger" onClick={() => console.log('Reset all')}>
              <svg className="dropdown__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Resetuj wszystko
            </button>
          </div>
        )}
      </div>

      {/* Primary Action */}
      <button
        className="btn btn--primary"
        onClick={() => setIsCalculating(true)}
        disabled={isCalculating}
      >
        <svg className="btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
        {isCalculating ? 'Obliczanie...' : 'Oblicz'}
      </button>
    </div>
  );
};

/**
 * OPTION 3: Floating Action Button (FAB) Pattern
 * Best for mobile-first applications
 */
export const ImprovedButtonsFAB: React.FC = () => {
  const [isFABOpen, setIsFABOpen] = useState(false);

  return (
    <>
      {/* Secondary actions as small floating buttons */}
      <div className={`fab-menu ${isFABOpen ? 'fab-menu--open' : ''}`}>
        <button className="fab-menu__item" title="Wczytaj przykład">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </button>
        <button className="fab-menu__item" title="Resetuj sekcję">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>
      </div>

      {/* Main FAB for primary action */}
      <button
        className="fab"
        onClick={() => console.log('Calculate')}
        aria-label="Oblicz"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      </button>

      {/* FAB toggle for secondary actions */}
      <button
        className="fab fab--secondary"
        onClick={() => setIsFABOpen(!isFABOpen)}
        aria-label="Więcej opcji"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
        </svg>
      </button>
    </>
  );
};

export default ImprovedButtonsGrouped;
