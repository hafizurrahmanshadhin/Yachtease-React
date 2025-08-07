import React from "react";

const CustomRadio = ({ label, value, selectedValue, onChange, color = "#F9FD9E" }) => {
    return (
        <label className="flex items-center space-x-3 cursor-pointer">
            <div
                className="w-3 lg:w-4 h-3 lg:h-4 flex shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300 border-white"
            >
                {/* Inner Circle when selected */}
                {selectedValue === value && (
                    <div className="w-2 h-2 rounded-full transition-all duration-300" 
                         style={{ backgroundColor: color }}></div>
                )}
            </div>
            <input
                type="radio"
                value={value}
                checked={selectedValue === value}
                onChange={() => onChange(value)}
                className="hidden"
            />
            <span className="text-white text-sm leading-[21px] tracking-[-0.14px] ml-0 md:ml-2 lg:ml-3">{label}</span>
        </label>
    );
};

export default CustomRadio;
