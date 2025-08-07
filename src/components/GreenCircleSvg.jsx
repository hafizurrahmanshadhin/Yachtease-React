import React from 'react'

function GreenCircleSvg({selected, setSelected}) {
    return (
        <div
            className={`w-5 h-5 flex items-center justify-center cursor-pointer transition-all rounded-full duration-300 border border-[#1A932E] ${selected ? "bg-[#1A932E]" : "bg-transparent"
                }`}
            onClick={() => setSelected(!selected)}
        >
            {selected ? (
                // ✅ Only checkmark appears in the middle when selected
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <polyline points="20 6 9 17 4 12" />
                </svg>
            ) : (
                // ◻️ Empty box when unselected
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#1A932E"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                </svg>
            )}
        </div>
    )
}

export default GreenCircleSvg