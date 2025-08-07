import actionIcon from '@/assets/action-icon.svg';
import serviceImage from '@/assets/serviceCardImage.svg';
import { useEffect, useRef, useState } from 'react';
import DeleteServiceModal from './DeleteServiceModal';
import EditServiceModal from './EditServiceModal';

function ServiceCard({ service }) {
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
      <div className="w-full aspect-video overflow-hidden">
        <img
          src={service?.latest_image?.url || serviceImage}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between relative">
          <h3 className="text-lg font-medium leading-[26px]">
            {service?.service_name}
          </h3>
          <img
            src={actionIcon}
            alt="icon"
            className="ml-auto cursor-pointer"
            onClick={handleOpenAction}
          />
          {openAction && (
            <div
              ref={actionRef}
              className="xl:w-max w-full absolute top-[20px] lg:top-[22px] right-[18px] p-2 lg:p-4 xl:p-6 bg-[#091820] text-light border-[0.75px] border-light border-opacity-10 rounded flex flex-col gap-3"
            >
              <EditServiceModal service={service} />
              <DeleteServiceModal service={service} />
            </div>
          )}
        </div>
        <p className="text-base leading-6 font-normal">
          {service?.description}
        </p>
      </div>
    </div>
  );
}

export default ServiceCard;
