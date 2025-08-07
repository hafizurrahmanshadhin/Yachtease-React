import { useGetMySubscriptions } from '@/hook/payment.hook';
import boat from '../../assets/boat.svg';
import breeze from '../../assets/breeze.svg';
import calender from '../../assets/calender.svg';
import language from '../../assets/language.svg';
import location from '../../assets/location.svg';
import message from '../../assets/message.svg';
import motor from '../../assets/motor.svg';
import phone from '../../assets/phone.svg';
import placeholderImage from '../../assets/placeholder.jpg';
import avatar from '../../assets/profile.svg';
import ProfileUpdate from '../../components/ProfileUpdate';
import YachtInfoUpdate from '../../components/YachtInfoUpdate';
import { useAuth } from '../../hook/auth.hook';

function AccountOverview() {
  const { user } = useAuth();
  const { data: mySubscription, isLoading: isMySubscriptionLoading } =
    useGetMySubscriptions();

  return (
    <div className="w-full h-full text-light grid grid-cols-1 xl:grid-cols-[28%_68%] justify-center gap-0 md:gap-6">
      <div className="h-max flex flex-col gap-6 bg-[#071218] p-6 rounded-[4px]  shadow-[0px_0px_12px_4px_rgba(252,254,232,0.1)]">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold leading-6">Your Profile</h2>
          <ProfileUpdate />
        </div>
        <div className="flex flex-col items-center gap-2">
          <img
            src={user?.avatar || avatar}
            alt=""
            className="w-20 h-20 shrink-0 rounded-full"
          />
          <h2 className="text-base font-semibold leading-6 capitalize">{`${user?.first_name} ${user?.last_name}`}</h2>
          {isMySubscriptionLoading ? (
            <div className="animate-pulse">
              <div className="h-4 w-24 bg-gray-700 rounded"></div>
            </div>
          ) : user?.isSubscribed ? (
            <p className="text-xs font-normal leading-4">
              {mySubscription?.plan_feature?.plan?.slug === 'monthly'
                ? 'Monthly Member'
                : mySubscription?.plan_feature?.plan?.slug === 'yearly'
                ? 'Yearly Member'
                : 'Lifetime Member'}
            </p>
          ) : (
            <p className="text-xs font-normal leading-4">Not a member</p>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 sm:gap-4">
            <img src={location} alt="icon" />
            <p className="text-light text-opacity-90 text-sm leading-5">
              {user?.location || 'Not specified'}
            </p>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <img src={phone} alt="icon" />
            <p className="text-light text-opacity-90 text-sm leading-5">
              {user?.phone_number || 'Not specified'}
            </p>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <img src={message} alt="icon" />
            <p className="text-light text-opacity-90 text-sm leading-5">
              {user?.email || 'Not specified'}
            </p>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <img src={language} alt="icon" />
            <p className="text-light text-opacity-90 text-sm leading-5">
              {user?.languages?.length
                ? user.languages?.map?.((lang) => lang?.name)?.join?.(', ')
                : 'Not specified'}
            </p>
          </div>
        </div>
      </div>

      <div className="h-max flex flex-col gap-4 bg-[#071218] p-4 sm:p-6 rounded-[4px] shadow-[0px_0px_12px_4px_rgba(252,254,232,0.1)]">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold leading-6">Yacht Information</h2>
          <YachtInfoUpdate />
        </div>
        <div className="w-full rounded-md overflow-hidden">
          <img
            src={
              user?.profile?.images?.[user?.profile?.images?.length - 1]?.url ||
              placeholderImage
            }
            alt=""
            className="w-full h-full"
          />
        </div>
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <img src={breeze} alt="icon" />
            <p className="text-light text-opacity-80 text-sm leading-5">
              {user?.yacht_name || 'Not specified'}
            </p>
          </div>
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <img src={motor} alt="icon" />
            <p className="text-light text-opacity-80 text-sm leading-5">
              {user?.yacht_type || 'Not specified'}
            </p>
          </div>
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <img src={location} alt="icon" />
            <p className="text-light text-opacity-80 text-sm leading-5">
              {user?.profile?.yacht_location || 'Not specified'}
            </p>
          </div>
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <img src={boat} alt="icon" />
            <p className="text-light text-opacity-80 text-sm leading-5">
              {user?.profile?.yacht_length
                ? `${user?.profile?.yacht_length} feet`
                : 'Not specified'}
            </p>
          </div>
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <img src={calender} alt="icon" />
            <p className="text-light text-opacity-80 text-sm leading-5">
              {user?.profile?.yacht_year_build || 'Not specified'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AccountOverview;
