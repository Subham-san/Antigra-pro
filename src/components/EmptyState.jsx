import React from 'react';
import { Inbox, ShieldAlert, FileSearch } from 'lucide-react';
import Button from './Button';

export const EmptyState = ({
  icon: Icon = Inbox,
  title = "No Data Found",
  description = "There are no records to display at the moment.",
  actionText,
  actionIcon,
  onAction,
  secondaryActionText,
  onSecondaryAction,
}) => {
  return (
    <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-8 sm:p-12 flex flex-col items-center justify-center text-center max-w-lg mx-auto">
      <div className="w-14 h-14 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-400 mb-4 shadow-inner">
        <Icon className="w-7 h-7 text-cyan-400" />
      </div>

      <h3 className="text-lg font-bold text-slate-100 mb-2">
        {title}
      </h3>

      <p className="text-sm text-slate-400 mb-6 max-w-sm leading-relaxed">
        {description}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        {actionText && (
          <Button
            size="md"
            variant="primary"
            icon={actionIcon}
            onClick={onAction}
          >
            {actionText}
          </Button>
        )}
        {secondaryActionText && (
          <Button
            size="md"
            variant="secondary"
            onClick={onSecondaryAction}
          >
            {secondaryActionText}
          </Button>
        )}
      </div>
    </div>
  );
};

export default EmptyState;

