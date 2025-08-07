import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import productImage from "../assets/productImage.svg"
import cartIcon from "../assets/cart.svg";
import profileIcon from "../assets/profile.svg";
import mailIcon from "../assets/message.svg";
import phoneIcon from "../assets/phone.svg";
import { useForm } from 'react-hook-form';
import downArrow from "../assets/downArrow.svg";
import { useAxios } from '@/hook/axios.hook';
import { useMutation, useQuery } from '@tanstack/react-query';
import OrderDetailsPageSkeleton from './supplier-dashboard/OrderDetailsPageSkeleton';
import OrderDetailsPageError from './supplier-dashboard/OrderDetailsPageError';
import leftArrow from "@/assets/left-arrow.svg"
import { formatDateTime } from '@/lib/utils';
import toast from 'react-hot-toast';


const orderedProduct = [
    {
        id: 1,
        productImage: productImage,
        productName: 'Yacht Wash',
        quantity: 2,
        price: "12.00",
    },
    {
        id: 2,
        productImage: productImage,
        productName: 'Yacht Wash',
        quantity: 4,
        price: "14.00",
    },
    {
        id: 3,
        productImage: productImage,
        productName: 'Yacht Wash',
        quantity: 3,
        price: "13.00",
    },
    {
        id: 4,
        productImage: productImage,
        productName: 'Yacht Wash',
        quantity: 4,
        price: "10.00",
    },
    {
        id: 5,
        productImage: productImage,
        productName: 'Yacht Wash',
        quantity: 2,
        price: "16.00",
    },
    {
        id: 6,
        productImage: productImage,
        productName: 'Yacht Wash',
        quantity: 4,
        price: "20.00",
    },
]

function ManageOrderDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { register, handleSubmit } = useForm();
    const { axiosPrivate } = useAxios();
    // toggle select 
    const [isOpen, setIsOpen] = useState({
        status: false,
        transection: false,
    });
    const handleClickDropdown = (dropdownName) => {
        setIsOpen((prev) => ({
            ...prev,
            [dropdownName]: !prev[dropdownName],
        }))
    }
    // get order details
    const { data: orderDetails, isError, isLoading, refetch } = useQuery({
        queryKey: ['orderDetails', id],
        queryFn: async () => {
            const res = await axiosPrivate.get(`/supplier/order/${id}`);
            return res?.data?.data || {};
        },
        enabled: !!id
    });
    console.log(orderDetails);

    // update this order
    const updateOrder = useMutation({
        mutationKey: ['update-order', id],
        mutationFn: async (data) => {
            const res = await axiosPrivate.put(`/supplier/update-order/${id}`, {
                status: data.status
            });
            return res?.data;
        },
        onSuccess: (response) => {
            console.log(response);
            toast.success(response?.message || 'Order status updated successfully');
            refetch();
        },
        onError: (error) => {
            console.log(error);
            toast.error(error?.response?.data?.message || 'Order status update failed');
        },
    })
    const onSubmit = (data) => {
        console.log("Form Data:", data);
        updateOrder.mutate(data);
    };

    // main render
    return (
        <div className="text-light bg-[#050E13] flex flex-col gap-6 w-full">
            <div className='flex gap-4 items-center'>
                <img onClick={() => navigate(-1)} src={leftArrow} alt="icon" className='cursor-pointer' />
                <p className='text-sm sm:text-base leading-6 font-normal'>Back to Manage Order</p>
            </div>
            {
                isLoading ? (
                    <OrderDetailsPageSkeleton />
                ) : isError ? (
                    <OrderDetailsPageError refetch={refetch} />
                ) : (
                    <>
                        <div className='grid sm:grid-cols-2 xl:grid-cols-4 text-light mt-6 gap-2 sm:gap-5 lg:gap-7 2xl:gap-9'>
                            {/* manage product card section start */}
                            <div className='p-4 flex items-center gap-3 rounded-[8px] border border-[#27A64E] bg-[#27A64E1A] bg-opacity-10'>
                                <div className='p-3 bg-[#27A64E] rounded'><img src={cartIcon} alt="icon" className='shrink--0' /></div>
                                <div className='flex flex-col'>
                                    <p className='text-lg sm:text-xl lg:text-2xl font-semibold leading-9'>Order Create at</p>
                                    <p className='text-xs sm:text-sm leading-5'>{formatDateTime(orderDetails?.created_at)}</p>
                                </div>
                            </div>
                            <div className='p-4 flex items-center gap-3 rounded-[8px] border border-[#DC3545] bg-[#DC35451A] bg-opacity-10'>
                                <div className='p-3 bg-[#DC3545] rounded'><img src={profileIcon} alt="icon" className='shrink--0' /></div>
                                <div className='flex flex-col'>
                                    <p className='text-lg sm:text-xl lg:text-2xl font-semibold leading-9'>Name</p>
                                    <p className='text-xs sm:text-sm leading-5'>{orderDetails?.user?.first_name + " " + orderDetails?.user?.last_name}</p>
                                </div>
                            </div>
                            <div className='p-4 flex items-center gap-3 rounded-[8px] border border-[#FFC107] bg-[#FFC1071A] bg-opacity-10'>
                                <div className='p-3 bg-[#FFC107] rounded'><img src={mailIcon} alt="icon" className='shrink--0' /></div>
                                <div className='flex flex-col gap-1'>
                                    <p className='text-lg sm:text-xl lg:text-2xl font-semibold leading-9'>Email</p>
                                    <p className='text-xs sm:text-sm leading-5'>{orderDetails?.user?.email || "N/A"}</p>
                                </div>
                            </div>
                            <div className='p-4 flex items-center gap-3 rounded-[8px] border border-[#0DCAF0] bg-[#0DCAF01A] bg-opacity-10'>
                                <div className='p-3 bg-[#0DCAF0] rounded'><img src={phoneIcon} alt="icon" className='shrink--0' /></div>
                                <div className='flex flex-col gap-1'>
                                    <p className='text-lg sm:text-xl lg:text-2xl font-semibold leading-9'>Phone</p>
                                    <p className='text-xs sm:text-sm leading-5'>{orderDetails?.user?.phone_number || "N/A"}</p>
                                </div>
                            </div>
                            {/* manage order card section end */}
                        </div>
                        <div className='flex flex-col xl:flex-row gap-6'>
                            <div className='basis-[65%] flex flex-col gap-8'>
                                <div className=' bg-[#071218] p-8 border-[0.75px] border-white border-opacity-10 flex flex-col gap-8 rounded-[4px] w-full'>
                                    <h1 className='text-xl sm:text-2xl lg:text-3xl font-medium leading-9 flex items-center justify-between' >
                                        Orders Details : #{orderDetails?.id || "N/A"}
                                    </h1>
                                    <div className='w-full overflow-x-auto scrollbar-custom'>
                                        <table className='min-w-full'>
                                            <thead className=' border-t-[0.75px] border-b-[0.75px] border-[#FCFEE833]'>
                                                <td className='text-white font-poppins text-sm sm:text-base lg:text-lg xl:text-xl shrink-0 font-normal px-2 py-4 sm:p-4 lg:p-6'>PRODUCT</td>
                                                <td className='text-white font-poppins text-sm sm:text-base lg:text-lg xl:text-xl shrink-0 font-normal px-2 py-4 sm:p-4 lg:p-6'>QUANTITY</td>
                                                <td className='text-white font-poppins text-sm sm:text-base lg:text-lg xl:text-xl shrink-0 font-normal px-2 py-4 sm:p-4 lg:p-6 whitespace-nowrap'>PRICE</td>
                                                <td className='text-white font-poppins text-sm sm:text-base lg:text-lg xl:text-xl shrink-0 font-normal px-2 py-4 sm:p-4 lg:p-6 whitespace-nowrap text-right'>TOTAL</td>
                                            </thead>
                                            <tbody>
                                                {
                                                    orderDetails?.items?.length === 0 ? (
                                                        <tr>
                                                            <td colSpan="4" className="text-center py-10 text-xl">
                                                                No items found
                                                            </td>
                                                        </tr>
                                                    ) : (
                                                        orderDetails?.items?.map((data, idx) => (
                                                            <tr key={idx}>
                                                                <td className='flex items-center gap-3 px-2 py-4 sm:p-4 lg:p-6'>
                                                                    <div className='px-[10px] py-[12px] w-16 h-16 shrink-0 rounded-[4px] bg-[rgba(15,40,54,0.40)]'>
                                                                        <img src={data?.product?.images[0]?.url} alt={data?.product?.product_name} className='w-full h-full' />
                                                                    </div>
                                                                    <p className='text-sm sm:text-base font-normal leading-6 decoration-solid decoration-auto'>{data?.product?.product_name || "N/A"}</p>
                                                                </td>
                                                                <td className='text-sm sm:text-base font-normal leading-6 decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6 whitespace-nowrap shrink-0'>{data.quantity || "N/A"}</td>
                                                                <td className='text-sm sm:text-base font-normal leading-6 decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6 whitespace-nowrap'>$ {data.product_price || "N/A"}</td>
                                                                <td className='text-sm sm:text-base font-normal leading-6 decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6 text-right'>$ {data?.subtotal || data.quantity * data.product_price || "N/A"}</td>
                                                            </tr>
                                                        ))
                                                    )
                                                }
                                                <tr colSpan={4} className='border-t border-dashed border-[#FCFEE8] border-opacity-80 my-4'></tr>
                                                <tr>
                                                    <td colSpan={2} className='text-sm sm:text-base font-normal leading-6 decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6 '>Subtotal</td>
                                                    <td colSpan={2} className='text-sm sm:text-base font-normal leading-6 decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6 text-right' >$ {orderDetails?.subtotal || 0}</td>
                                                </tr>
                                                <tr>
                                                    <td colSpan={2} className='text-sm sm:text-base font-normal leading-6 decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6'>Shipping</td>
                                                    <td colSpan={2} className='text-sm sm:text-base font-normal leading-6 decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6 text-right' >$ {orderDetails?.shipping || 0}</td>
                                                </tr>
                                                <tr colSpan={4} className='border-t border-dashed border-[#FCFEE8] border-opacity-80 my-4'></tr>
                                                <tr>
                                                    <td colSpan={2} className='text-base font-normal leading-6 decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6'>Total</td>
                                                    <td colSpan={2} className='text-sm sm:text-base font-normal leading-6 decoration-solid decoration-auto underline-offset-auto px-2 py-4 sm:p-4 lg:p-6 text-right' >$ {orderDetails?.total || 0}</td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                                <div className='flex flex-col gap-6'>
                                    <div className='bg-[#071218] p-4 border-[0.75px] border-white border-opacity-10 flex flex-col gap-4 rounded-[4px] w-full'>
                                        <h1 className='text-xl sm:text-2xl lg:text-3xl font-medium leading-9 flex items-center justify-between' >
                                            Billing Address
                                        </h1>
                                        <div className='flex flex-col gap-4'>
                                            <div className='flex items-center justify-between gap-2 shrink-0'>
                                                <h4 className='text-base leading-6'>Address</h4>
                                                <p className='text-sm leading-5 text-light opacity-80'>{orderDetails?.user?.location || "N/A"}</p>
                                            </div>
                                            <div className='hidden items-center justify-between gap-2 shrink-0'>
                                                <h4 className='text-base leading-6'>Country</h4>
                                                <p className='text-sm leading-5 text-light opacity-80'>United States</p>
                                            </div>
                                            <div className='hidden items-center justify-between gap-2 shrink-0'>
                                                <h4 className='text-base leading-6'>State</h4>
                                                <p className='text-sm leading-5 text-light opacity-80'>California</p>
                                            </div>
                                            <div className='hidden items-center justify-between gap-2 shrink-0'>
                                                <h4 className='text-base leading-6'>City</h4>
                                                <p className='text-sm leading-5 text-light opacity-80'>Los Angeles</p>
                                            </div>
                                            <div className='hidden items-center justify-between gap-2 shrink-0'>
                                                <h4 className='text-base leading-6'>Zip Code</h4>
                                                <p className='text-sm leading-5 text-light opacity-80'>90001</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='basis-[35%] flex flex-col gap-6 bg-[#071218] p-4 border-[0.75px] border-white border-opacity-10 rounded-[4px] h-max'>
                                <h1 className='text-lg sm:text-xl lg:text-2xl xl:text-3xl font-medium leading-9'>Status Order</h1>
                                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6 text-center mb-4 w-full">
                                    {/* order id */}
                                    <div className="flex flex-col gap-2 w-full">
                                        <label htmlFor="id" className="text-left text-sm sm:text-base leading-6">Order ID</label>
                                        <input readOnly {...register("id")} type="text" id="id" placeholder="" value={'#100021'}
                                            className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px]" />
                                    </div>
                                    {/* Order Status */}
                                    <div className="flex flex-col gap-2 w-full">
                                        <label htmlFor="status" className="text-left text-sm sm:text-base leading-6">Order Status</label>
                                        <div onClick={() => handleClickDropdown('status')} className="w-full relative cursor-pointer">
                                            <select {...register("status")} defaultValue={"delivered"} id="status"
                                                className="px-3 py-4 bg-[#091820] text-light text-xs sm:text-sm leading-[21px] w-full appearance-none border border-white border-opacity-40 outline-none rounded-[4px]">
                                                <option value="delivered">Delivered</option>
                                                <option value="canceled">Pending</option>
                                                <option value="canceled">Canceled</option>
                                            </select>
                                            <img src={downArrow} alt="Dropdown Arrow"
                                                className={`absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none transition-all duration-300 ${isOpen.status ? "rotate-180" : "rotate-0"}`} />
                                        </div>
                                    </div>
                                    {/* item */}
                                    <div className="flex flex-col gap-2 w-full">
                                        <label htmlFor="item" className="text-left text-sm sm:text-base leading-6">Item</label>
                                        <input readOnly {...register("item")} type="number" id="item" placeholder="" value={4}
                                            className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px]" />
                                    </div>
                                    <button
                                        type="submit"
                                        className={`btn mt-4 py-3 px-6 rounded w-full font-medium bg-[#F9FD9E] flex items-center justify-center`}
                                    >
                                        <p className="text-[#0F2836] text-xs sm:text-sm leading-5">{updateOrder.isPending ? "Updating..." : "Update Order"}</p>
                                    </button>
                                </form>
                            </div>
                        </div>
                    </>
                )
            }
        </div>
    )
}

export default ManageOrderDetails