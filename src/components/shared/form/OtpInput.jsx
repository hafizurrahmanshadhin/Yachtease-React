/* eslint-disable react/prop-types */
import { useRef } from "react";

export default function OtpInput({ name, className, label, length = 6 }) {
    // Create an array of refs based on the OTP length
    const otpRefs = Array.from({ length }, () => useRef(null));

    const handleChange = (e, index) => {
        const value = e.target.value;

        // Allow only numeric input
        if (!/^\d*$/.test(value)) {
            e.target.value = ""; // Clear non-numeric input
            return;
        }

        // If a value is entered and it's not the last input, move focus to the next input
        if (value && index < length - 1) {
            otpRefs[index + 1].current.focus();
        }

        // If the value is deleted and it's not the first input, move focus to the previous input
        if (!value && index > 0) {
            otpRefs[index - 1].current.focus();
        }
    };

    const handleKeyDown = (e, index) => {
        // Prevent up and down arrow keys
        if (e.keyCode === 38 || e.keyCode === 40) {
            e.preventDefault();
            return false;
        }

        // Allow only numeric keys (0-9), backspace, and arrow keys
        if (
            !((e.key >= "0" && e.key <= "9") || // Numeric keys
              e.key === "Backspace" || // Backspace key
              e.key === "ArrowLeft" || // Left arrow key
              e.key === "ArrowRight") // Right arrow key
        ) {
            e.preventDefault();
            return false;
        }

        // Handle backspace key
        if (e.key === "Backspace" && !e.target.value && index > 0) {
            otpRefs[index - 1].current.focus();
        }
    };

    return (
        <div className="space-y-[10px] font-normal">
            <label htmlFor={name} className="text-lg md:text-xl lg:text-2xl leading-6 font-Inter">
                {label}
            </label>
            <div className="grid grid-cols-6 gap-2">
                {otpRefs.map((ref, index) => (
                    <input
                        key={index}
                        ref={ref}
                        onChange={(e) => handleChange(e, index)}
                        onKeyDown={(e) => handleKeyDown(e, index)}
                        type="number" // Enforce numeric input
                        inputMode="numeric" // Show numeric keyboard on mobile devices
                        maxLength="1"
                        className={`block size-12 sm:size-14 md:size-16 bg-dark border border-white/20 rounded-lg px-4 sm:px-5 md:px-6 lg:px-[30px] py-3.5 md:py-4 lg:py-[20px] outline-none text-primary text-center focus:border-primary text-2xl sm:text-3xl md:text-4xl ${className}`} // Increased font size
                    />
                ))}
            </div>
        </div>
    );
}