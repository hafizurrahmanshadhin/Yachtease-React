import cartIcon from '../../assets/cart.svg';
import deleteIcon from '../../assets/delete-icon.svg';

function Notification() {
    return (
        <div className='p-4 flex flex-col gap-5  w-full h-full'>
            <div className='flex items-center justify-between'>
                <h2 className='text-base font-medium leading-6'>Notification</h2>
                <p className='text-sm leading-5'>View All</p>
            </div>
            <div className='flex flex-col justify-between gap-2'>
                <h4 className='text-xs leading-4'>Today</h4>
                <div className='flex flex-col gap-2'>
                    <div className='p-[10px] flex justify-between gap-2 shrink-0'>
                        <div className='bg-[#3B82F6] h-max rounded-[3.14px] p-[6px]'>
                            <img src={cartIcon} alt="icon" className='w-3 h-4 ml-auto'/>
                        </div>
                        <div className='flex flex-col gap-0'>
                            <h2 className='text-base font-medium leading-6'>New Booking Request</h2>
                            <p className='text-xs leading-4'>John Doe requested to book 'Ocean Breeze'</p>
                        </div>
                        <div className='flex flex-col gap-2 shrink-0'>
                            <p className='text-xs leading-4'>20m ago</p>
                            <img src={deleteIcon} alt="icon" className='opacity-70 w-4 h-4 ml-auto' />
                        </div>
                    </div>
                    <div className='p-[10px] flex justify-between gap-2'>
                        <div className='bg-[#3B82F6] rounded-[3.14px] p-[6px] h-max'><img src={cartIcon} alt="icon" className='w-3 h-4'/></div>
                        <div className='flex flex-col gap-0'>
                            <h2 className='text-base font-medium leading-6'>New Booking Request</h2>
                            <p className='text-xs leading-4'>John Doe requested to book 'Ocean Breeze'</p>
                        </div>
                        <div className='flex flex-col gap-2 shrink-0'>
                            <p className='text-xs leading-4'>20m ago</p>
                            <img src={deleteIcon} alt="icon" className='opacity-70 w-4 h-4 ml-auto' />
                        </div>
                    </div>
                    <div className='p-[10px] flex justify-between gap-2'>
                        <div className='bg-[#3B82F6] rounded-[3.14px] p-[6px] h-max'><img src={cartIcon} alt="icon" className='w-3 h-4'/></div>
                        <div className='flex flex-col gap-0'>
                            <h2 className='text-base font-medium leading-6'>New Booking Request</h2>
                            <p className='text-xs leading-4'>John Doe requested to book 'Ocean Breeze'</p>
                        </div>
                        <div className='flex flex-col gap-2 shrink-0'>
                            <p className='text-xs leading-4'>20m ago</p>
                            <img src={deleteIcon} alt="icon" className='opacity-70 w-4 h-4 ml-auto' />
                        </div>
                    </div>
                    <div className='p-[10px] flex justify-between gap-2'>
                        <div className='bg-[#3B82F6] rounded-[3.14px] p-[6px] h-max'><img src={cartIcon} alt="icon" className='w-3 h-4'/></div>
                        <div className='flex flex-col gap-0'>
                            <h2 className='text-base font-medium leading-6'>New Booking Request</h2>
                            <p className='text-xs leading-4'>John Doe requested to book 'Ocean Breeze'</p>
                        </div>
                        <div className='flex flex-col gap-2 shrink-0'>
                            <p className='text-xs leading-4'>20m ago</p>
                            <img src={deleteIcon} alt="icon" className='opacity-70 w-4 h-4 ml-auto' />
                        </div>
                    </div>
                    <div className='p-[10px] flex justify-between gap-2'>
                        <div className='bg-[#3B82F6] rounded-[3.14px] p-[6px] h-max'><img src={cartIcon} alt="icon" className='w-3 h-4'/></div>
                        <div className='flex flex-col gap-0'>
                            <h2 className='text-base font-medium leading-6'>New Booking Request</h2>
                            <p className='text-xs leading-4'>John Doe requested to book 'Ocean Breeze'</p>
                        </div>
                        <div className='flex flex-col gap-2 shrink-0'>
                            <p className='text-xs leading-4'>20m ago</p>
                            <img src={deleteIcon} alt="icon" className='opacity-70 w-4 h-4 ml-auto' />
                        </div>
                    </div>
                </div>
            </div>
            <div className='flex flex-col justify-between gap-2'>
                <h4 className='text-xs leading-4'>Yesterday</h4>
                <div className='flex flex-col gap-2'>
                    <div className='p-[10px] flex justify-between gap-2'>
                        <div className='bg-[#3B82F6] rounded-[3.14px] p-[6px] h-max'><img src={cartIcon} alt="icon" className='w-3 h-4'/></div>
                        <div className='flex flex-col gap-0'>
                            <h2 className='text-base font-medium leading-6'>New Booking Request</h2>
                            <p className='text-xs leading-4'>John Doe requested to book 'Ocean Breeze'</p>
                        </div>
                        <div className='flex flex-col gap-2 shrink-0'>
                            <p className='text-xs leading-4'>20m ago</p>
                            <img src={deleteIcon} alt="icon" className='opacity-70 w-4 h-4 ml-auto' />
                        </div>
                    </div>
                    <div className='p-[10px] flex justify-between gap-2'>
                        <div className='bg-[#3B82F6] rounded-[3.14px] p-[6px] h-max'><img src={cartIcon} alt="icon" className='w-3 h-4'/></div>
                        <div className='flex flex-col gap-0'>
                            <h2 className='text-base font-medium leading-6'>New Booking Request</h2>
                            <p className='text-xs leading-4'>John Doe requested to book 'Ocean Breeze'</p>
                        </div>
                        <div className='flex flex-col gap-2 shrink-0'>
                            <p className='text-xs leading-4'>20m ago</p>
                            <img src={deleteIcon} alt="icon" className='opacity-70 w-4 h-4 ml-auto' />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Notification