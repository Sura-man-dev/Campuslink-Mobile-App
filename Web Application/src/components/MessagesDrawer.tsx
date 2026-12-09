import React, { useEffect, useState } from 'react';
import { Phone, Send, Video, X } from 'lucide-react';
import { ChatConversation } from '../types/campus';
import { UserAvatar } from './UserAvatar';

interface MessagesDrawerProps {
  open: boolean;
  conversations: ChatConversation[];
  activeConversationId: string | null;
  onSelectConversation: (id: string) => void;
  onSendMessage: (conversationId: string, text: string) => void;
  onStartCall: (chat: ChatConversation, callType: 'audio' | 'video') => void;
  onClose: () => void;
}

export const MessagesDrawer: React.FC<MessagesDrawerProps> = ({
  open,
  conversations,
  activeConversationId,
  onSelectConversation,
  onSendMessage,
  onStartCall,
  onClose,
}) => {
  const [draft, setDraft] = useState('');

  useEffect(() => {
    setDraft('');
  }, [activeConversationId]);

  if (!open) return null;

  const activeChat =
    conversations.find((c) => c.id === activeConversationId) ?? conversations[0] ?? null;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeChat || !draft.trim()) return;
    onSendMessage(activeChat.id, draft.trim());
    setDraft('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Campus Messages"
      className="fixed inset-0 z-50 bg-black/60 dark:bg-black/80 backdrop-blur-sm flex justify-end"
    >
      <div className="bg-white dark:bg-black w-full max-w-2xl h-full border-l border-zinc-200 dark:border-zinc-800 flex flex-col shadow-2xl text-zinc-950 dark:text-white">
        <div className="px-5 py-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <div>
            <h2 className="font-display font-bold text-lg text-zinc-950 dark:text-white">
              Campus Messages
            </h2>
            <p className="text-xs text-zinc-500">
              Direct peer chat, voice &amp; video calls, storefront, and lost-item coordination
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close messages"
            className="p-2 rounded-xl text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 min-h-0 grid grid-cols-1 sm:grid-cols-12">
          <div className="sm:col-span-5 border-b sm:border-b-0 sm:border-r border-zinc-200 dark:border-zinc-800 overflow-y-auto max-h-48 sm:max-h-none divide-y divide-zinc-200 dark:divide-zinc-900">
            {conversations.map((chat) => {
              const isSelected = activeChat?.id === chat.id;
              const lastMsg = chat.messages[chat.messages.length - 1];
              return (
                <button
                  key={chat.id}
                  type="button"
                  onClick={() => onSelectConversation(chat.id)}
                  className={`w-full text-left p-4 flex items-start gap-2.5 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-zinc-100 dark:bg-zinc-900'
                      : 'hover:bg-zinc-50 dark:hover:bg-zinc-950'
                  }`}
                >
                  <UserAvatar
                    src={chat.participantAvatarUrl}
                    name={chat.participantName}
                    size="sm"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-sm text-zinc-950 dark:text-white truncate">
                        {chat.participantName}
                      </span>
                      {chat.unreadCount > 0 && (
                        <span className="font-mono text-xs font-bold text-blue-600 dark:text-blue-400">
                          {chat.unreadCount} new
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-medium truncate mt-0.5">
                      {chat.contextTag}
                    </p>
                    {lastMsg && (
                      <p className="text-xs text-zinc-500 truncate mt-1">{lastMsg.text}</p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="sm:col-span-7 flex flex-col min-h-0 bg-zinc-50 dark:bg-zinc-900">
            {activeChat ? (
              <>
                <div className="px-4 py-3 bg-white dark:bg-black border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-display font-bold text-sm text-zinc-950 dark:text-white truncate">
                      {activeChat.participantName}
                    </p>
                    <p className="text-xs text-zinc-500 truncate">
                      {activeChat.participantUniversity} · {activeChat.contextTag}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onStartCall(activeChat, 'audio')}
                      aria-label={`Voice call ${activeChat.participantName}`}
                      className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 text-zinc-950 dark:text-white border border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500 cursor-pointer"
                    >
                      <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onStartCall(activeChat, 'video')}
                      aria-label={`Video call ${activeChat.participantName}`}
                      className="p-2 rounded-xl bg-blue-600 text-white border border-blue-600 hover:bg-blue-700 cursor-pointer"
                    >
                      <Video className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {activeChat.messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${msg.isMine ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                          msg.isMine
                            ? 'bg-blue-600 text-white font-medium'
                            : 'bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200'
                        }`}
                      >
                        {msg.text}
                      </div>
                      <span className="text-[10px] text-zinc-500 mt-1 px-1">{msg.sentAt}</span>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={handleSend}
                  className="p-3 bg-white dark:bg-black border-t border-zinc-200 dark:border-zinc-800 flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder={`Message ${activeChat.participantName.split(' ')[0]}...`}
                    aria-label="Message input"
                    className="flex-1 px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-zinc-900 text-zinc-950 dark:text-white placeholder:text-zinc-500 border border-zinc-300 dark:border-zinc-800 rounded-xl focus:outline-none focus:border-zinc-950 dark:focus:border-zinc-500"
                  />
                  <button
                    type="submit"
                    aria-label="Send message"
                    className="px-3 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center p-8 text-sm text-zinc-500">
                Select a conversation to begin chatting.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
