import {
  useCancelSubscription,
  useGetMySubscriptions,
} from '@/hook/payment.hook';
import crossIcon from '../assets/cross-icon.svg';
import cancelButton from '../assets/danger.svg';
import deleteButton from '../assets/delete.svg';
import PostSuccessfulModal from './PostSuccessfulModal';

function CancelSubscription() {
  const {
    open,
    setOpen,
    mutate: cancelSubscription,
    isPending,
  } = useCancelSubscription();
  const { data: mySubscription } = useGetMySubscriptions();

  // Helper function to format plan name
  const formatPlanName = () => {
    const planPeriod = mySubscription?.plan_feature?.plan?.slug;
    const planName = mySubscription?.plan_feature?.feature?.plan_name;

    if (!planPeriod || !planName) return 'Plan';

    const planNameFormatted =
      planName[0].toUpperCase() + planName.slice(1).toLowerCase();
    const periodFormatted =
      planPeriod[0].toUpperCase() + planPeriod.slice(1).toLowerCase();

    return `${periodFormatted} ${planNameFormatted} Plan`;
  };

  const getNextBillingDate = (startedAt, planSlug) => {
    if (!startedAt) return 'N/A';

    if (planSlug === 'monthly') {
      const nextMonth = new Date(startedAt);
      nextMonth.setMonth(nextMonth.getMonth() + 1);
      return nextMonth.toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } else if (planSlug === 'yearly') {
      const nextYear = new Date(startedAt);
      nextYear.setFullYear(nextYear.getFullYear() + 1);
      return nextYear.toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    }
    return 'N/A';
  };

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <>
      <button
        onClick={handleOpen}
        type="button"
        className="btn border border-[#0F283666] border-opacity-40 w-full sm:w-max px-8 py-2 lg:py-3 gap-2 lg:gap-3 rounded flex items-center justify-center text-white text-base shadow-[0px_0px_12px_4px_rgba(252,254,232,0.1)]"
      >
        <p className="text-xs sm:text-sm lg:text-base font-poppins leading-6 shrink-0">
          Cancel Subscription
        </p>
      </button>
      {open && (
        <div className="fixed inset-0 flex items-center justify-center bg-[#071218] bg-opacity-50 z-[200] transform transition-all ease-out duration-300 text-light ">
          <PostSuccessfulModal>
            <div className="mx-auto flex flex-col gap-6">
              <div className="flex items-center justify-between py-4 mb-6">
                <h1 className="text-2xl font-semibold leading-9">
                  Cancel Subscription
                </h1>
                <img
                  src={deleteButton}
                  alt="Close"
                  className="cursor-pointer"
                  onClick={handleClose}
                />
              </div>
              <div className="bg-[#FCFEE833] my-4 h-[0.75px]"></div>
              <div>
                <img src={cancelButton} alt="icon" className="mx-auto mb-4" />
                <p className="text-base font-light text-center mx-auto w-[80%]">
                  Are you sure you want to cancel your subscription? This action
                  cannot be undone.
                </p>
              </div>
              <div className="flex flex-col gap-4 p-4 shadow-[0px_0px_12px_4px_rgba(252,254,232,0.1)]">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-light leading-6">
                    Current Plan
                  </h3>
                  <p className="text-base font-normal leading-6 text-light text-opacity-80">
                    {formatPlanName()}
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-light leading-6">
                    Billing Cycle
                  </h3>
                  <p className="text-base font-normal leading-6 text-light text-opacity-80">
                    Ends on{' '}
                    {getNextBillingDate(
                      mySubscription?.started_at,
                      mySubscription?.plan_feature?.plan?.slug
                    )}
                  </p>
                </div>
              </div>
              <div className="p-8 shadow-[0px_0px_12px_4px_rgba(252,254,232,0.1)]">
                <p className="text-base font-light leading-6 mb-4">
                  You will lose access to:
                </p>
                <div className="flex items-center gap-2">
                  <img src={crossIcon} alt="icon" className="w-4 h-4" />
                  <p className="font-poppins text-sm font-normal leading-5">
                    Premium features and functionality
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <img src={crossIcon} alt="icon" className="w-4 h-4" />
                  <p className="font-poppins text-sm font-normal leading-5">
                    Advanced analytics dashboard
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <img src={crossIcon} alt="icon" className="w-4 h-4" />
                  <p className="font-poppins text-sm font-normal leading-5">
                    Priority customer support
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <img src={crossIcon} alt="icon" className="w-4 h-4" />
                  <p className="font-poppins text-sm font-normal leading-5">
                    Unlimited storage space
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <img src={crossIcon} alt="icon" className="w-4 h-4" />
                  <p className="font-poppins text-sm font-normal leading-5">
                    Team collaboration tools
                  </p>
                </div>
              </div>
              <div className="bg-[#FCFEE833] my-4 h-[0.75px]"></div>
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                <button
                  type="button"
                  className="btn w-full border border-[#0F283666] border-opacity-40 sm:w-max px-8 py-2 lg:py-3 gap-2 lg:gap-3 rounded-md flex items-center justify-center text-base bg-[#050E13] shadow-[0px_0px_12px_4px_rgba(252,254,232,0.1)]"
                >
                  <p
                    className="text-xs sm:text-sm lg:text-base font-poppins leading-6 text-[#B5BCC1]"
                    onClick={handleClose}
                  >
                    Keep Subscription
                  </p>
                </button>
                <button
                  type="button"
                  className="btn w-full border border-[#0F283666] border-opacity-40 sm:w-max px-8 py-2 lg:py-3 gap-2 lg:gap-3 rounded-md flex items-center justify-center text-base bg-[#DC2626]"
                  onClick={() => cancelSubscription(mySubscription?.id)}
                  disabled={isPending}
                >
                  <p
                    className={`text-xs sm:text-sm lg:text-base font-poppins leading-6 text-light ${
                      isPending ? 'text-[#B5BCC1]' : 'text-light'
                    }`}
                  >
                    {isPending ? 'Cancelling...' : 'Cancel Subscription'}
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

export default CancelSubscription;
