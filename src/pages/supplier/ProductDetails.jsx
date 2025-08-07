import backIcon from '@/assets/back.svg';
import Product from '@/components/Product';
import { useGetYachtSingleSupplierProduct } from '@/hook/yacht-suppliers.hook';
import { Link, useParams } from 'react-router';

function ProductDetails() {
  const { id: slug } = useParams();

  const { data: product, isLoading } = useGetYachtSingleSupplierProduct(slug);

  return (
    <section className="h-max">
      <div className="flex items-center gap-8">
        <Link
          to="/dashboard/yacht/suppliers/supplier-details/all-products/"
          className="flex items-center gap-2 text-primary font-medium text-sm sm:text-base"
        >
          <img src={backIcon} alt="icon" />
          Back
        </Link>

        <p className="text-light">Supplies</p>
      </div>
      <div className="pt-6">
        <h1 className="text-[32px] text-light font-medium font-Inter mb-4">
          Product Details
        </h1>
        <div className="flex flex-col gap-6">
          <div className="w-full flex gap-2 md:gap-4 xl:gap-6">
            {isLoading ? (
              <div className="flex items-center justify-center">
                <p className="text-white">Loading...</p>
              </div>
            ) : (
              <Product product={product} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
