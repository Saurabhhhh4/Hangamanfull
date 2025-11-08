import React from 'react'

function Figure({wrongLetters}) {
    const errors = wrongLetters.length;

    return (
    
    <svg height="350" width="233" className="figure-container">
        
        {/* Hangman Pole */}
        <line  x1="50" y1="20" x2="50" y2="280" stroke="#9E0068" strokeWidth="6" />
        <line x1="20" y1="20" x2="100" y2="20" stroke="#9E0068" strokeWidth="6" />
        <line x1="50" y1="20" x2="50" y2="50" stroke="#9E0068" strokeWidth="6" />
        
        {/* Hangman Rope */}
        <line x1="100" y1="20" x2="100" y2="100" stroke="#9E0068" strokeWidth="2" />
        
        {/* Hangman */}
        {/* Head */}
        {errors > 0 && (
            <circle cx="100" cy="80" r="20" fill="#ffe0bd" stroke="#e6b08e" strokeWidth="2" />
        )}
        
        {/* Body */}
        {errors > 1 && (
            <rect x="90" y="100" width="20" height="80" fill="#b4d1ff" stroke="#7da1cc" strokeWidth="2" />
        )}
        
        {/* Arms */}
        {/* Left Arm */}
        {errors > 2 && 
        <rect x="70" y="100" width="20" height="10" fill="#b4d1ff" stroke="#7da1cc" strokeWidth="2" />
        }
        {/* Right Arm */}
        { errors > 3 && 
        <rect x="110" y="100" width="20" height="10" fill="#b4d1ff" stroke="#7da1cc" strokeWidth="2" />
        }
            
        
        {/* Legs */}
        {/* Left Leg */}
        {errors > 4 && 
        <rect x="90" y="180" width="8" height="60" fill="#b4d1ff" stroke="#7da1cc" strokeWidth="2" />
        }
        {/* Right Leg */}
        {errors > 5 &&  
        <rect x="102" y="180" width="8" height="60" fill="#b4d1ff" stroke="#7da1cc" strokeWidth="2" />
        }
       
    </svg>  
    )
}

export default Figure
