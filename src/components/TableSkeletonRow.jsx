
const TableSkeletonRow = () => {
    return (
        <tr>
            <td className=" px-2 py-4 sm:p-4 lg:p-6 ">
                <span className='animate-pulse rounded-sm h-4 bg-slate-200/50 flex'></span>
            </td>
            <td className=" px-2 py-4 sm:p-4 lg:p-6 ">
                <span className='animate-pulse rounded-sm h-4 bg-slate-200/50 flex'></span>
            </td>
            <td className="flex items-center gap-3 px-2 py-4 sm:p-4 lg:p-6">
                <div className="px-[10px] animate-pulse py-[12px] size-16 shrink-0 rounded-[4px] bg-[rgba(15,40,54,0.40)]">
                </div>
                <span className='animate-pulse w-10 rounded-sm h-4 bg-slate-200/50 flex'></span>
            </td>
            <td className=" px-2 py-4 sm:p-4 lg:p-6 ">
                <span className='animate-pulse rounded-sm h-4 bg-slate-200/50 flex'></span>
            </td>
            <td className=" px-2 py-4 sm:p-4 lg:p-6 ">
                <span className='animate-pulse rounded-sm h-4 bg-slate-200/50 flex'></span>
            </td>
            <td className=" px-2 py-4 sm:p-4 lg:p-6 ">
                <span className='animate-pulse rounded-sm h-4 bg-slate-200/50 flex'></span>
            </td>
            <td className=" px-2 py-4 sm:p-4 lg:p-6 ">
                <span className='animate-pulse rounded-sm h-4 bg-slate-200/50 flex'></span>
            </td>
        </tr>
    )
}

export default TableSkeletonRow