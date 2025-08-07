import React from 'react'
import PostSuccessfulModal from './PostSuccessfulModal'
import { useLocation, useNavigate } from 'react-router';
import deleteIcon from "../assets/red-delete-icon.svg"

function DeleteProduct({onClose, title}) {
    const navigate = useNavigate();
    const location = useLocation()

    const handleClose = () => {
        navigate(location.state?.previousPath)
    }
    return (
        <div className="fixed inset-0 flex items-center justify-center bg-[#050E13] bg-opacity-50 z-60 transform transition-all ease-out duration-300 text-light z-[15]">
            <PostSuccessfulModal>
                <div className='flex flex-col items-center gap-4'>
                    <img src={deleteIcon} alt="icon" />
                    <p className='text-2xl font-medium leading-[30px]'>{title}</p>
                    <div className='flex flex-wrap items-center justify-end gap-6'>
                        <button type="button" onClick={onClose} className="btn w-full border border-[#0F283666] border-opacity-40 sm:w-max px-8 py-2 lg:py-3 gap-2 lg:gap-3 rounded-[4px] flex items-center justify-center text-base bg-[#071218] shadow-[0px_0px_12px_4px_rgba(252,254,232,0.1)]">
                            <p className="text-xs sm:text-sm lg:text-base font-poppins leading-6 text-[#B5BCC1]">Cancel</p>
                        </button>
                        <button type="submit" onClick={onClose} className="btn w-full border border-[#0F283666] border-opacity-40 sm:w-max px-8 py-2 lg:py-3 gap-2 lg:gap-3 rounded-[4px] flex items-center justify-center text-base bg-[#CD0000]">
                            <p className="text-xs sm:text-sm lg:text-base font-poppins leading-6 text-[#FFF]">Yes, Delete</p>
                        </button>
                    </div>
                </div>
            </PostSuccessfulModal>
        </div>
    )
}

export default DeleteProduct