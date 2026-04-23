import React from 'react'

function EmptyState() {
    return (
            <div className="empty-state">
            {/* Illustration */}
            <div className="empty-state__illustration" aria-hidden="true">
                <svg
                width="180"
                height="160"
                viewBox="0 0 180 160"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                >
                
                <rect x="30" y="70" width="120" height="80" rx="4" fill="#DFE3FA" />
                
                <path d="M30 70L90 115L150 70" stroke="#9277FF" strokeWidth="2" fill="none" />
        
                <line x1="30" y1="150" x2="75" y2="110" stroke="#9277FF" strokeWidth="1.5" />
                
                <line x1="150" y1="150" x2="105" y2="110" stroke="#9277FF" strokeWidth="1.5" />

                
                <path d="M115 130L140 118L128 145Z" fill="#7c5dfa" opacity="0.6"/>
                <path d="M140 118L128 145L134 130Z" fill="#9277ff" opacity="0.8"/>

                
                <ellipse cx="90" cy="68" rx="18" ry="12" fill="#7c5dfa" />
                
                <circle cx="90" cy="48" r="14" fill="#f9d8c4" />
                {/* Hair */}
                <path d="M76 44C76 36 84 30 90 30C96 30 104 36 104 44C104 38 98 34 90 34C82 34 76 38 76 44Z" fill="#2b2c37"/>
                
                <path d="M78 44C72 50 70 62 72 74" stroke="#2b2c37" strokeWidth="4" strokeLinecap="round"/>

                
                <path d="M100 56C108 50 116 44 118 40" stroke="#f9d8c4" strokeWidth="5" strokeLinecap="round"/>
                
                <path d="M112 36L126 28L130 42L116 46Z" fill="#7c5dfa"/>
                <path d="M126 28L134 24L138 38L130 42Z" fill="#9277ff"/>
                
                <path d="M136 26C140 24 144 26 144 30" stroke="#7c5dfa" strokeWidth="1.5" strokeLinecap="round" opacity="0.6"/>
                <path d="M136 30C142 27 148 30 147 36" stroke="#7c5dfa" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/>

                
                <circle cx="40" cy="50" r="8" fill="#DFE3FA" opacity="0.5"/>
                <circle cx="148" cy="60" r="5" fill="#DFE3FA" opacity="0.5"/>
                <circle cx="155" cy="90" r="3" fill="#9277ff" opacity="0.3"/>
                <circle cx="28" cy="100" r="4" fill="#9277ff" opacity="0.3"/>
                </svg>
            </div>

            
            <h2 className="empty-state__title">There is nothing here</h2>
            <p className="empty-state__desc">
                Create an invoice by clicking the{' '}
                <strong>New Invoice</strong> button and get started
            </p>
            </div>
        );
}

export default EmptyState