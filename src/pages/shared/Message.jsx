import checkIcon from '@/assets/double-check.svg';
import emojiIcon from '@/assets/emoji.svg';
import fileIcon from '@/assets/file-icon.svg';
import searchIcon from '@/assets/search.svg';
import sendIcon from '@/assets/send.svg';
import threeDotIcon from '@/assets/three-dot.svg';
import { useAuth } from '@/hook/auth.hook';
import {
  useGetChatList,
  useGetConversation,
  useSendMessage,
} from '@/hook/message.hook';
import useAvailableHeight from '@/hook/useAvailableHeight';
import { useQueryClient } from '@tanstack/react-query';
import { format } from 'date-fns';
import { useEffect, useRef, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router';

const Message = () => {
  const { user } = useAuth();
  const { data: chatList } = useGetChatList();
  const { data: conversation } = useGetConversation();
  const { mutate: sendMessage, form } = useSendMessage();
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const queryClient = useQueryClient();
  const activeChatHandle = searchParams.get('user');
  const activeChatUser = chatList?.find?.(
    (chat) => chat?.sender?.handle == activeChatHandle
  );
  const scrollRef = useRef(null);

  // Handle new user from navigation state
  useEffect(() => {
    if (location.state?.newUser && activeChatHandle) {
      const newUser = location.state.newUser;
      const userExists = chatList?.some(
        (chat) => chat?.sender?.handle === activeChatHandle
      );

      if (!userExists && newUser) {
        // Add the new user to the chat list cache
        queryClient.setQueryData(['chat-list'], (old) => {
          if (!old?.data) return old;

          const newChatEntry = {
            id: Date.now(), // temporary ID
            sender: {
              id: newUser.id,
              handle: newUser.handle,
              first_name: newUser.first_name,
              last_name: newUser.last_name,
              avatar: newUser.avatar,
            },
            sender_id: newUser.id,
            receiver_id: user?.id,
            text: null, // No last message yet
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          };

          return {
            ...old,
            data: [newChatEntry, ...old.data],
          };
        });

        // Clear the state to prevent re-adding
        window.history.replaceState({}, document.title);
      }
    }
  }, [location.state, activeChatHandle, chatList, queryClient, user?.id]);

  // Scroll to bottom when messages change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [conversation]); // runs every time new message comes

  useEffect(() => {
    if (chatList?.length > 0 && !activeChatHandle) {
      const params = new URLSearchParams();
      params.set('user', chatList?.[0]?.sender?.handle);
      setSearchParams(params, {
        preventScrollReset: true,
      });
    }
  }, [chatList, activeChatHandle]);

  const [searchQuery, setSearchQuery] = useState('');
  const [chatScreen, setChatScreen] = useState(false);

  const contactListHeight = useAvailableHeight(
    ['contact-search', 'dashboard-page-title', 'header'],
    ['root', 'message-container']
  );

  const chatAreaHeight = useAvailableHeight(
    ['dashboard-page-title', 'header'],
    ['root', 'message-container']
  );

  //   // for small screen chatbox
  //   const handleChatBoxOpen = () => {
  //     setChatScreen(true);
  //   };

  return (
    <div className="overflow-hidden">
      <h2 className="dashboard-page-title">Messages</h2>

      <div className="flex items-start xl:flex-row flex-col gap-6 mt-6 message-container">
        {/* Sidebar */}
        <div
          className={`xl:w-96 bg-[#091820] border border-light border-opacity-10 rounded-lg p-4 ${
            chatScreen && 'hidden lg:block'
          }`}
        >
          {/* Search Input */}
          <label className="flex items-center rounded bg-[#091820] mb-6 border-[0.75px] border-light border-opacity-50 overflow-hidden px-5 py-2.5 contact-search">
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full focus:outline-none bg-inherit placeholder:text-base placeholder:text-light placeholder:opacity-50 text-light font-light text-base"
            />
            <img
              src={searchIcon}
              className="flex-shrink-0 w-[18px] h-[18px]"
              alt="icon"
            />
          </label>

          {/* Chat List */}
          <div
            className="overflow-y-auto overflow-x-hidden scrollbar-hide w-full"
            style={{ height: `${contactListHeight}px` }}
          >
            <div className="h-full space-y-4">
              {chatList?.map((chat) => {
                return (
                  <div
                    key={chat.id}
                    onClick={() => {
                      const params = new URLSearchParams();
                      params.set('user', chat?.sender?.handle);
                      setSearchParams(params, {
                        preventScrollReset: true,
                      });
                    }}
                    className={`flex items-center p-3 rounded cursor-pointer transition-colors ${
                      activeChatHandle === chat?.sender?.handle
                        ? 'bg-[#0f283680]'
                        : 'hover:bg-[#0f283680]'
                    }`}
                  >
                    <div className="flex-1 flex items-start justify-between gap-6">
                      <div className="flex items-start gap-3">
                        <img
                          src={chat?.sender?.avatar}
                          alt={`${chat?.sender?.first_name} ${chat?.sender?.last_name}`}
                          className="w-10 h-10 rounded-full"
                        />
                        <div className="space-y-1">
                          <p className="text-base font-medium text-light capitalize">
                            {`${chat?.sender?.first_name} ${chat?.sender?.last_name}`}
                          </p>
                          {chat.text && (
                            <p className="text-light text-sm font-light">
                              {chat?.sender_id == chat?.receiver_id
                                ? 'You: '
                                : ''}
                              {chat.text}
                            </p>
                          )}
                        </div>
                      </div>

                      {chat.text && (
                        <div className="flex flex-col gap-1 items-end flex-1">
                          <p className="text-light opacity-70 text-xs font-light shrink-0">
                            {''}
                          </p>
                          {/* Unread messages */}
                          {/* <p className="w-[18px] h-[18px] rounded-full bg-primary flex items-center justify-center text-[#050E13] text-[10px]">
                            1
                          </p> */}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Chat Area */}
        {activeChatHandle ? (
          <div
            className={`${
              chatScreen ? 'flex' : 'hidden'
            } lg:flex flex-1 w-full flex-col bg-[#091820] border border-light border-opacity-10 rounded-lg overflow-y-auto`}
            style={{ height: `${chatAreaHeight + 16}px` }}
          >
            {/* Chat Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-800">
              <div className="flex items-center">
                <div className="relative">
                  <img
                    src={activeChatUser?.sender?.avatar}
                    alt={`${activeChatUser?.sender?.first_name} ${activeChatUser?.sender?.last_name}`}
                    className="w-12 h-12 rounded-full"
                  />
                  {activeChatUser?.status === 'active' && (
                    <div className="w-3 h-3 rounded-full bg-[#2AB52A] border-2 border-light absolute bottom-0 right-1"></div>
                  )}
                </div>

                <div className="ml-3">
                  <h2 className="text-xl text-light font-medium capitalize">
                    {`${activeChatUser?.sender?.first_name} ${activeChatUser?.sender?.last_name}`}
                  </h2>
                  <p className="text-light text-sm opacity-70 font-light">
                    {activeChatUser?.status === 'active'
                      ? 'Active now'
                      : 'Offline'}
                  </p>
                </div>
              </div>
              <button className="">
                <img src={threeDotIcon} alt="icon" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 pt-3 space-y-4 scrollbar-hide">
              {/* <p className="text-sm font-light text-light opacity-30 text-center">
                Today, 10:00 PM
              </p> */}

              {conversation?.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${
                    user?.id === message?.sender_id && 'flex-row-reverse'
                  }`}
                >
                  <img
                    src={message?.sender?.avatar}
                    alt={message?.sender?.first_name}
                    className="w-8 h-8 rounded-full"
                  />
                  <div
                    className={`max-w-[70%] text-light flex flex-col gap-2 ${
                      user?.id === message?.sender_id ? 'items-start' : ''
                    }`}
                  >
                    <p
                      className={`p-4 ${
                        user?.id === message?.sender_id
                          ? 'bg-primary text-base text-[#0B1E29] leading-6 rounded-l-lg rounded-br-lg'
                          : 'bg-[#0B202B] text-base text-light leading-6 font-light rounded-r-lg rounded-bl-lg mt-2'
                      }`}
                    >
                      {message.text}
                    </p>
                    <div className="flex items-center justify-end mt-1 space-x-1">
                      <span className="text-xs opacity-75">
                        {format(message.created_at, 'hh:mm a')}
                      </span>

                      <img src={checkIcon} alt="icon" />
                    </div>
                  </div>
                </div>
              ))}

              {/* This dummy div is used for scroll target */}
              <div ref={scrollRef} />
            </div>

            {/* Message Input */}
            <form
              onSubmit={form.handleSubmit(sendMessage)}
              className="p-2 sm:p-4 lg:p-6 flex items-start w-full gap-1 sm:gap-3"
            >
              <label className="flex items-center bg-[#071218] rounded-lg px-3 sm:px-5 py-4 sm:py-[18px] border-[0.75px] border-light border-opacity-30 flex-1">
                <input
                  {...form.register('message')}
                  placeholder="Type your message here..."
                  className="flex-1 bg-transparent pr-4 focus:outline-none text-base font-light text-light opacity-70"
                />

                <div className="flex items-center gap-4">
                  <label htmlFor="file">
                    <input type="file" id="file" className="hidden" />
                    <img src={fileIcon} alt="icon" />
                  </label>

                  <button type="button">
                    <img src={emojiIcon} alt="icon" />
                  </button>
                </div>
              </label>

              <button className="px-3 sm:px-5 py-4 sm:py-[18px] rounded-lg border-[0.75px] border-light border-opacity-30 flex items-center justify-center btn shrink-0">
                <img src={sendIcon} alt="icon" className="shrink-0" />
              </button>
            </form>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-gray-400">Select a contact to start messaging</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Message;
