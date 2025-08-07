import React, { useState } from "react";
import PostSuccessfulModal from "./PostSuccessfulModal";
import { useForm } from "react-hook-form";
import deleteButton from "../assets/delete.svg";
import { BsCloudUpload } from "react-icons/bs";

function ApplyJob({ onClose }) {
    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm();

    const [dragActive, setDragActive] = useState(false);
    const file = watch("cv");

    const handleFileChange = (event) => {
        const uploadedFile = event.target.files[0];
        if (uploadedFile) {
            setValue("cv", uploadedFile);
        }
    };

    const handleDrop = (event) => {
        event.preventDefault();
        setDragActive(false);
        const droppedFile = event.dataTransfer.files[0];
        if (droppedFile) {
            setValue("cv", droppedFile);
        }
    };

    const onSubmit = (data) => {
        console.log("Form Data:", data);
        alert("Application Submitted Successfully!");
    };

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-opacity-50 transform transition-all ease-out duration-300 text-light z-[200]">
            <PostSuccessfulModal>
                <>
                    <div className="flex items-center justify-between py-4 mb-6 p-4 sm:p-6">
                        <h1 className="text-xl sm:text-2xl font-semibold leading-[30px]">Apply Job</h1>
                        <img
                            src={deleteButton}
                            alt="Close"
                            className="cursor-pointer w-5 sm:w-6 h-5 sm:h-6"
                            onClick={onClose}
                        />
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6 text-center mb-4 w-full p-4 sm:p-6">
                        <h1 className="text-lg sm:text-xl font-medium text-left leading-6">Personal Information</h1>

                        {/* Name Input */}
                        <div className="flex flex-col gap-2 w-full">
                            <label htmlFor="name" className="text-left text-sm sm:text-base">Name</label>
                            <input
                                {...register("name", { required: "Name is required" })}
                                type="text"
                                id="name"
                                placeholder="Enter your name"
                                className="px-3 py-4 bg-[#071218] border border-white border-opacity-40 rounded-[4px] text-light outline-none"
                            />
                            {errors.name && <p className="text-red-400 text-sm text-left">{errors.name.message}</p>}
                        </div>

                        {/* Number & Email */}
                        <div className="flex items-center gap-2 w-full">
                            <div className="flex flex-col gap-2 w-full">
                                <label htmlFor="number" className="text-left text-sm sm:text-base">Number</label>
                                <input
                                    {...register("number", { required: "Phone number is required" })}
                                    type="text"
                                    id="number"
                                    placeholder="Enter your number"
                                    className="px-3 py-4 bg-[#071218] border border-white border-opacity-40 rounded-[4px] text-light outline-none"
                                />
                                {errors.number && <p className="text-red-400 text-sm text-left">{errors.number.message}</p>}
                            </div>
                            <div className="flex flex-col gap-2 w-full">
                                <label htmlFor="email" className="text-left text-sm sm:text-base">Email</label>
                                <input
                                    {...register("email", {
                                        required: "Email is required",
                                        pattern: { value: /^\S+@\S+$/i, message: "Invalid email format" },
                                    })}
                                    type="email"
                                    id="email"
                                    placeholder="Enter your email"
                                    className="px-3 py-4 bg-[#071218] border border-white border-opacity-40 rounded-[4px] text-light outline-none"
                                />
                                {errors.email && <p className="text-red-400 text-sm text-left">{errors.email.message}</p>}
                            </div>
                        </div>

                        {/* CV Upload */}
                        <div className="flex flex-col gap-2 w-full">
                            <label htmlFor="cv" className="text-left text-sm sm:text-base">CV</label>
                            <label
                                className={`w-full border rounded-[4px] p-6 text-center flex flex-col items-center cursor-pointer border-white border-opacity-40 outline-none 
                                ${dragActive ? "bg-opacity-10" : "border-dashed"} bg-opacity-5 bg-white hover:border-gray-300`}
                                onDragOver={(e) => {
                                    e.preventDefault();
                                    setDragActive(true);
                                }}
                                onDragLeave={() => setDragActive(false)}
                                onDrop={handleDrop}
                            >
                                <input
                                    type="file"
                                    accept=".pdf,.doc,.docx"
                                    className="hidden"
                                    {...register("cv", {
                                        required: "CV is required",
                                        validate: {
                                            validFileType: (file) =>
                                                ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"].includes(file?.type) ||
                                                "Only PDF, DOC, and DOCX files are allowed",
                                        },
                                    })}
                                    onChange={handleFileChange}
                                />
                                <BsCloudUpload className="text-gray-400 text-3xl mb-2" />
                                {file ? <p className="text-white">{file.name}</p> : <p className="text-gray-400">Upload CV</p>}
                            </label>
                            {errors.cv && <p className="text-red-400 text-sm text-left">{errors.cv.message}</p>}
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className={`mt-4 py-3 px-6 rounded-lg w-full font-medium 
                            ${file ? "bg-[#4BB543] text-white hover:bg-green-600" : "bg-gray-500 text-gray-300 cursor-not-allowed"}`}
                            disabled={!file}
                        >
                            Submit Application
                        </button>
                    </form>
                </>
            </PostSuccessfulModal>
        </div>
    );
}

export default ApplyJob;
