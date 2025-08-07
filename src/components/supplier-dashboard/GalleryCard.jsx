import actionIcon from '@/assets/action-icon.svg';
import serviceImage from '@/assets/serviceCardImage.svg';
import { useEffect, useRef, useState } from 'react';
import DeleteGalleryModal from './DeleteGalleryModal';

function GalleryCard({ gallery }) {
  const [openAction, setOpenAction] = useState(false);
  const actionRef = useRef(null);

  // for multiple action state
  const handleOpenAction = () => {
    setOpenAction((prev) => !prev);
  };

  // Handle Click Outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (actionRef.current && !actionRef.current.contains(event.target)) {
        setOpenAction(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="p-4 sm:p-6 rounded border-[0.75px] border-light border-opacity-30 text-white flex flex-col gap-2 sm:gap-4">
      <div className="w-full aspect-[333/393] rounded overflow-hidden relative">
        <img
          src={gallery?.gallery_image || serviceImage}
          alt=""
          className="w-full h-full object-cover"
        />
        <img
          src={actionIcon}
          alt="icon"
          className="ml-auto cursor-pointer absolute right-3 bottom-5"
          onClick={handleOpenAction}
        />
      </div>

      <div className="flex items-center justify-between relative">
        {openAction && (
          <div
            ref={actionRef}
            className="xl:w-max w-full absolute top-[5px] right-[18px] p-2 lg:p-2 xl:p-3 bg-[#091820] text-light border-[0.75px] border-light border-opacity-10 rounded flex flex-col gap-3"
          >
            <DeleteGalleryModal gallery={gallery} />
          </div>
        )}
      </div>
    </div>
  );
}

export default GalleryCard;
