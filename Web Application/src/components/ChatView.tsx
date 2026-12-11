import React, { useState } from 'react';
import { Phone, Send, Video } from 'lucide-react';
import { t } from '../i18n/translations';
import { AppLanguage, ChatConversation } from '../types/campus';
import { UserAvatar } from './UserAvatar';

interface ChatViewProps {
  language: AppLanguage;
  conversations: ChatConversation[];
  activeConversationId: string | null;
  onSelectConversation: (id: string) => void;
  onSendMessage: (conversationId: string, text: string) => void;
  onStartCall: (chat: ChatConversation, callType: 'audio' | 'video') => void;
}

export const ChatView: React.FC<ChatViewProps> = ({
  language,
  conversations,
  activeConversationId,
  onSelectConversation,
  onSendMessage,
  onStartCall,
}) => {
  const [draft, setDraft] = useState('');

  const activeChat =
    conversations.find((c) => c.id === activeConversationId) ?? conversations[0] ?? null;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeChat || !draft.trim()) return;
    onSendMessage(activeChat.id, draft.trim());
    setDraft('');
  };

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[560px]">
      <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-zinc-200 dark:border-zinc-800 flex flex-col">
        <div className="px-4 py-3.5 bg-zinc-50 dark:bg-black border-b border-zinc-200 dark:border-zinc-800">
          <h1 className="font-display font-bold text-base text-zinc-950 dark:text-white">
            {t(language, 'navChat')}
          </h1>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
            Direct messages, voice &amp; video calls with peers and shops
          </p>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-zinc-200 dark:divide-zinc-800 max-h-56 md:max-h-none">
          {conversations.map((chat) => {
            const isSelected = activeChat?.id === chat.id;
            const lastMsg = chat.messages[chat.messages.length - 1];
            return (
              <button
                key={chat.id}
                type="button"
                onClick={() => onSelectConversation(chat.id)}
                className={`w-full text-left p-3.5 flex items-start gap-2.5 transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-zinc-100 dark:bg-zinc-900'
                    : 'hover:bg-zinc-50 dark:hover:bg-black'
                }`}
              >
                <UserAvatar
                  src={chat.participantAvatarUrl}
                  name={chat.participantName}
                  size="sm"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-xs text-zinc-950 dark:text-white truncate">
                      {chat.participantName}
                    </span>
                    {chat.unreadCount > 0 && (
                      <span className="font-mono text-[11px] font-bold text-blue-600 dark:text-blue-400">
                        {chat.unreadCount} new
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-zinc-600 dark:text-zinc-400 font-medium truncate mt-0.5">
                    {chat.contextTag}
                  </p>
                  {lastMsg && (
                    <p className="text-xs text-zinc-500 truncate mt-0.5">{lastMsg.text}</p>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="md:col-span-8 flex flex-col bg-zinc-50 dark:bg-black min-h-[380px]">
        {activeChat ? (
          <>
            <div className="px-5 py-3 bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <UserAvatar
                  src={activeChat.participantAvatarUrl}
                  name={activeChat.participantName}
                  size="sm"
                />
                <div className="min-w-0">
                  <p className="font-display font-bold text-sm text-zinc-950 dark:text-white truncate">
                    {activeChat.participantName}
                  </p>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 truncate">
                    {activeChat.participantUniversity} · {activeChat.contextTag}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onStartCall(activeChat, 'audio')}
                  aria-label={`Voice call ${activeChat.participantName}`}
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-zinc-100 dark:bg-black text-zinc-950 dark:text-white border border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Call</span>
                </button>
                <button
                  type="button"
                  onClick={() => onStartCall(activeChat, 'video')}
                  aria-label={`Video call ${activeChat.participantName}`}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 border border-blue-600 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Video className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Video</span>
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {activeChat.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.isMine ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[82%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed border ${
                      msg.isMine
                        ? 'bg-blue-600 text-white border-blue-600 font-medium'
                        : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200'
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
              className="p-3.5 bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 flex items-center gap-2"
            >
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={`Write a message to ${activeChat.participantName.split(' ')[0]}...`}
                aria-label="Full chat message input"
                className="flex-1 px-3 py-2 text-sm bg-zinc-50 dark:bg-black text-zinc-950 dark:text-white placeholder:text-zinc-500 border border-zinc-300 dark:border-zinc-800 rounded-xl focus:outline-none focus:border-zinc-950 dark:focus:border-white"
              />
              <button
                type="submit"
                aria-label="Send chat message"
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white border border-blue-600 rounded-xl inline-flex items-center gap-1.5 text-xs font-bold cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Send</span>
              </button>
            </form>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center p-10 text-sm text-zinc-500">
            Select a thread to begin chatting.
          </div>
        )}
      </div>
    </div>
  );
};
