import { cn } from "@/lib/utils"
import { Pagination } from 'antd';
const PaginationV2 = ({ handlePageClick, perPage, totalItem, currentPage, className }) => {
    return (
        <div className={cn("flex justify-start items-center mt-8  w-full ", className)}>
            <Pagination  showSizeChanger={false} onChange={handlePageClick} showLessItems defaultCurrent={currentPage} pageSize={perPage} total={totalItem} />
        </div>
    )
}

export default PaginationV2
