import React, { useState } from 'react'
import deleteButton from "../../assets/delete.svg";
import imageIcon from "../../assets/image-icon.svg";
import downArrow from "../../assets/downArrow.svg";
import profile from "../../assets/account-profile.svg"
import { useForm, Controller } from "react-hook-form";
import PostSuccessfulModal from "../PostSuccessfulModal";

function UpdateCrewProfile({ onClose }) {
    const {
        register,
        handleSubmit,
        control,
        watch,
        formState: { errors },
    } = useForm();
    const [isOpen, setIsOpen] = useState(false);
    const languages = ["English", "Spanish", "French"];
    const selectedLanguage = watch("language");

    const onSubmit = (data) => {
        console.log("Form Data:", data);
    };
    return (
        <div className="fixed inset-0 flex items-center justify-center bg-[#071218] bg-opacity-50 z-[200] transform transition-all ease-out duration-300 text-light ">
            <PostSuccessfulModal>
                <div>
                    <div className="flex items-center justify-between py-4 mb-6">
                        <h1 className="text-xl sm:text-2xl font-semibold leading-9">Edit Profile</h1>
                        <img src={deleteButton} alt="Close" className="cursor-pointer w-4 sm:w-5 lg:w-6 h-4 sm:h-5 lg:h-6" onClick={onClose} />
                    </div>
                    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6 text-center mb-4 w-full">
                        <div className="cursor-pointer border rounded-full border-light w-20 h-20 flex items-center justify-center relative mx-auto">
                            <img src={profile} alt="icon" className="opacity-40 w-full h-full rounded-full absolute" />
                            <img src={imageIcon} alt="icon" className="flex items-center justify-center" />
                        </div>

                        <div className='flex items-center justify-between sm:flex-row flex-col gap-4'>
                            {/* Name Input */}
                            <div className="flex flex-col gap-2 w-full">
                                <label htmlFor="name" className="text-left text-base leading-6">Name</label>
                                <input {...register("name")} type="text" id="name" placeholder="Enter your name"
                                    className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px]" />
                            </div>
                            {/* Location */}
                            <div className="flex flex-col gap-2 w-full">
                                <label htmlFor="location" className="text-left text-base leading-6">Location</label>
                                <input {...register("location")} type="text" id="location" placeholder="Enter your location"
                                    className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px]" />
                            </div>
                        </div>

                        <div className='flex items-center justify-between sm:flex-row flex-col gap-4'>
                            {/* Number */}
                            <div className="flex flex-col gap-2 w-full">
                                <label htmlFor="number" className="text-left text-base leading-6">Number</label>
                                <input {...register("number")} type="text" id="number" placeholder="Enter your number"
                                    className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px]" />
                            </div>
                            {/* Email */}
                            <div className="flex flex-col gap-2 w-full">
                                <label htmlFor="email" className="text-left text-base leading-6">Email</label>
                                <input {...register("email")} type="text" id="email" placeholder="Enter your email"
                                    className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px]" />
                            </div>
                        </div>
                        {/* About */}
                        <div className="flex flex-col gap-2 w-full">
                            <label htmlFor="about" className="text-left text-base leading-6">About</label>
                            <textarea {...register("about")} rows={3} type="text" id="about" placeholder="Experienced  Captain with over 10 years of experience navigating yachts in the Mediterranean and Caribbean. Skilled in navigation, safety procedures, and yacht maintenance."
                                className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px] placeholder:opacity-70" />
                        </div>
                         {/* Experience */}
                        <div className="flex flex-col gap-2 w-full">
                            <label htmlFor="experience" className="text-left text-base leading-6">Experience</label>
                            <textarea {...register("experience")} rows={3} type="text" id="experience" placeholder="Experienced  Captain with over 10 years of experience navigating yachts in the Mediterranean and Caribbean. Skilled in navigation, safety procedures, and yacht maintenance."
                                className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px] placeholder:opacity-70" />
                        </div>
                        {/* Skill */}
                        <div className="flex flex-col gap-2 w-full">
                            <label htmlFor="skill" className="text-left text-base leading-6">Skill</label>
                            <textarea {...register("experience")} rows={3} type="text" id="experience" 
                                className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px] placeholder:opacity-70" />
                        </div>
                        {/* Certification */}
                        <div className="flex flex-col gap-2 w-full">
                            <label htmlFor="certification" className="text-left text-base leading-6">Certification</label>
                            <textarea {...register("experience")} rows={3} type="text" id="experience" 
                                className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px] placeholder:opacity-70" />
                        </div>
                        <div className='flex items-center justify-between sm:flex-row flex-col gap-4'>
                            {/* Facebook Input */}
                            <div className="flex flex-col gap-2 w-full">
                                <label htmlFor="name" className="text-left text-base leading-6">Facebook</label>
                                <input {...register("name")} type="text" id="name" placeholder="Enter your Facebook profile URL"
                                    className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px]" />
                            </div>
                            {/* Instagram */}
                            <div className="flex flex-col gap-2 w-full">
                                <label htmlFor="location" className="text-left text-base leading-6">Instagram</label>
                                <input {...register("location")} type="text" id="location" placeholder="Enter your Instagram profile URL"
                                    className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px]" />
                            </div>
                        </div>

                        <div className='flex items-center justify-between sm:flex-row flex-col gap-4'>
                            {/* Youtube */}
                            <div className="flex flex-col gap-2 w-full">
                                <label htmlFor="number" className="text-left text-base leading-6">Youtube</label>
                                <input {...register("number")} type="text" id="number" placeholder="Enter your Youtube profile URL"
                                    className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px]" />
                            </div>
                            {/* Linkedin */}
                            <div className="flex flex-col gap-2 w-full">
                                <label htmlFor="email" className="text-left text-base leading-6">Linkedin</label>
                                <input {...register("email")} type="text" id="email" placeholder="Enter your Linkedin profile URL"
                                    className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px]" />
                            </div>
                        </div>
                        {/* Buttons */}
                        <div className="flex justify-end gap-3 w-full">
                            <button type="button" className="btn border border-[#B5BCC1] border-opacity-35 w-full sm:w-max px-8 py-2 lg:py-3 gap-2 lg:gap-3 rounded flex items-center justify-center text-white text-base">
                                <p className="text-xs sm:text-sm lg:text-base font-poppins leading-6">Cancel</p>
                            </button>
                            <button type="submit" className="btn bg-[#F9FD9E] w-full sm:w-max px-8 py-2 lg:py-3 gap-2 lg:gap-3 rounded flex items-center justify-center text-[#0F2836] text-base">
                                <p className="text-xs sm:text-sm lg:text-base font-poppins leading-6">Update</p>
                            </button>
                        </div>
                    </form>
                </div>
            </PostSuccessfulModal>
        </div>
    )
}

export default UpdateCrewProfile