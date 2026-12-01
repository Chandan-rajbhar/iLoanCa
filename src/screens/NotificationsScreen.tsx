import React from 'react';
import { Bell, CheckCheck, FileUp, FolderOpen, TrendingUp } from 'lucide-react';
import { RouteId, useAppState } from '../hooks/useAppState';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Chip } from '../components/ui/Chip';

export const NotificationsScreen: React.FC = () => {
  const {
    notifications,
    unreadNotificationCount,
    markAllNotificationsRead,
    markNotificationRead,
    navigate,
  } = useAppState();

  return (
    <div className="px-4 pt-3 pb-6 space-y-4">
      <div className="flex items-end justify-between gap-2">
        <h1 className="font-serif text-[26px] font-bold text-primary leading-tight">
          Notifications
        </h1>
        {unreadNotificationCount > 0 && (
          <Button variant="outline" size="sm" onClick={markAllNotificationsRead}>
            <CheckCheck className="w-3.5 h-3.5" />
            <span>Mark all read</span>
          </Button>
        )}
      </div>

      {notifications.length === 0 ? (
        <Card className="p-6 text-center space-y-2">
          <Bell className="w-8 h-8 text-muted mx-auto" />
          <p className="text-sm font-bold text-primary">You&apos;re all caught up</p>
        </Card>
      ) : (
        <div className="space-y-2.5">
          {notifications.map((n) => {
            const Icon =
              n.category === 'document'
                ? FileUp
                : n.category === 'rate'
                  ? TrendingUp
                  : FolderOpen;
            return (
              <Card
                key={n.id}
                onClick={() => {
                  markNotificationRead(n.id);
                  if (n.targetRoute) navigate(n.targetRoute as RouteId);
                }}
                className={`p-3.5 flex items-start gap-3 ${
                  n.unread ? 'border-primary/40 bg-primarySoft/35' : ''
                }`}
              >
                <div className="w-9 h-9 rounded-xl bg-surface border border-border flex items-center justify-center text-primary shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-primary">{n.title}</span>
                    {n.unread && <Chip tone="government">New</Chip>}
                  </div>
                  <p className="text-xs text-muted leading-relaxed">{n.body}</p>
                  <span className="block text-[10px] font-semibold text-muted">
                    {n.timestamp}
                  </span>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};
