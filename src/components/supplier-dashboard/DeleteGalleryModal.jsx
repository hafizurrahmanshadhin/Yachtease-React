import deleteIcon from '@/assets/red-delete-icon.svg';
import PostSuccessfulModal from '@/components/PostSuccessfulModal';
import { useDeleteGallery } from '@/hook/supplier-gallery.hook';

function DeleteGalleryModal({ gallery }) {
  const {
    mutate: deleteGalleryImage,
    isPending,
    open,
    setOpen,
  } = useDeleteGallery();

  return (
    <>
      <div
        onClick={() => setOpen(true)}
        className="cursor-pointer flex items-center gap-2 py-2 "
      >
        <img src={deleteIcon} alt="icon" />
        <p className="text-sm sm:text-base font-medium leading-6">
          Delete Image
        </p>
      </div>
      {open && (
        <div className="fixed inset-0 flex items-center justify-center bg-[#050E13] bg-opacity-50 z-60 transform transition-all ease-out duration-300 text-light z-[15]">
          <PostSuccessfulModal>
            <div className="flex flex-col items-center gap-4">
              <img src={deleteIcon} alt="icon" />
              <p className="text-2xl font-medium leading-[30px]">
                Are you sure you want to delete this image?
              </p>
              <div className="flex flex-wrap items-center justify-end gap-6">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="btn w-full border border-[#0F283666] border-opacity-40 sm:w-max px-8 py-2 lg:py-3 gap-2 lg:gap-3 rounded-[4px] flex items-center justify-center text-base bg-[#071218] shadow-[0px_0px_12px_4px_rgba(252,254,232,0.1)]"
                >
                  <p className="text-xs sm:text-sm lg:text-base font-poppins leading-6 text-[#B5BCC1]">
                    Cancel
                  </p>
                </button>
                <button
                  type="submit"
                  onClick={() => deleteGalleryImage(gallery?.id)}
                  className="btn w-full border border-[#0F283666] border-opacity-40 sm:w-max px-8 py-2 lg:py-3 gap-2 lg:gap-3 rounded-[4px] flex items-center justify-center text-base bg-[#CD0000]"
                >
                  <p className="text-xs sm:text-sm lg:text-base font-poppins leading-6 text-[#FFF]">
                    {isPending ? 'Deleting...' : 'Yes, Delete'}
                  </p>
                </button>
              </div>
            </div>
          </PostSuccessfulModal>
        </div>
      )}
    </>
  );
}

export default DeleteGalleryModal;
