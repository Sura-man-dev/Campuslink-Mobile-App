import React, { useState } from 'react';
import { Bell, CheckCheck, Compass, Phone, ShoppingBag, Users, X } from 'lucide-react';
import { AppNotification } from '../types/campus';

interface NotificationsDrawerProps {
  open: boolean;
  notifications: AppNotification[];
  onMarkAllRead: () => void;
  onSelectNotification: (notification: AppNotification) => void;
  onClose: () => void;
}

export const NotificationsDrawer: React.FC<NotificationsDrawerProps> = ({
  open,
  notifications,
  onMarkAllRead,
  onSelectNotification,
  onClose,
}) => {
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  if (!open) return null;

  const visible =
    filter === 'unread' ? notifications.filter((n) => n.unread) : notifications;
  const unreadCount = notifications.filter((n) => n.unread).length;

  const getIcon = (category: AppNotification['category']) => {
    switch (category) {
      case 'marketplace':
        return ShoppingBag;
      case 'lostfound':
        return Compass;
      case 'call':
        return Phone;
      default:
        return Users;
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="CampusLink Notifications"
      className="fixed inset-0 z-50 bg-black/60 dark:bg-black/80 backdrop-blur-sm flex justify-end"
    >
      <div className="bg-white dark:bg-black w-full max-w-md h-full border-l border-zinc-200 dark:border-zinc-800 flex flex-col shadow-2xl text-zinc-950 dark:text-white">
        <div className="px-5 py-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <div>
            <h2 className="font-display font-bold text-lg text-zinc-950 dark:text-white flex items-center gap-2">
              <Bell className="w-4 h-4" aria-hidden="true" />
              <span>Notifications</span>
            </h2>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 font-mono tabular-nums mt-0.5">
              {unreadCount} unread alert{unreadCount === 1 ? '' : 's'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close notifications"
            className="p-2 rounded-xl text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 py-3 bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-2">
          <div className="inline-flex border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-3 py-1 text-xs font-bold cursor-pointer ${
                filter === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white dark:bg-black text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
              }`}
            >
              All ({notifications.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('unread')}
              className={`px-3 py-1 text-xs font-bold border-l border-zinc-200 dark:border-zinc-800 cursor-pointer ${
                filter === 'unread'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white dark:bg-black text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
              }`}
            >
              Unread ({unreadCount})
            </button>
          </div>

          <button
            type="button"
            onClick={onMarkAllRead}
            className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white inline-flex items-center gap-1 cursor-pointer"
          >
            <CheckCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Mark All Read</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-zinc-200 dark:divide-zinc-900">
          {visible.length === 0 ? (
            <div className="p-10 text-center text-sm text-zinc-500">
              All caught up across Social, Marketplace, and Lost &amp; Found.
            </div>
          ) : (
            visible.map((item) => {
              const Icon = getIcon(item.category);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectNotification(item)}
                  className={`w-full text-left p-4 flex items-start gap-3 transition-colors cursor-pointer ${
                    item.unread
                      ? 'bg-zinc-50 dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-900'
                      : 'bg-white dark:bg-black hover:bg-zinc-50 dark:hover:bg-zinc-950 opacity-80'
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${
                      item.unread
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800'
                    }`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                        {item.category}
                      </span>
                      <span className="text-[11px] font-mono text-zinc-500">
                        {item.timestamp}
                      </span>
                    </div>
                    <p className="text-sm font-bold text-zinc-950 dark:text-white mt-0.5 leading-snug">
                      {item.title}
                    </p>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
