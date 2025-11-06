
import React from 'react';
import { Kpi } from '../types';

interface KpiCardProps {
  kpi: Kpi;
  isPrimary?: boolean;
}

const KpiCard: React.FC<KpiCardProps> = ({ kpi, isPrimary = false }) => {
  const isIncrease = kpi.changeType === 'increase';
  const changeColor = isIncrease ? 'text-success' : 'text-danger';

  return (
    <div className={`flex min-w-[158px] flex-1 flex-col gap-2 rounded-xl p-6 border ${isPrimary ? 'bg-surface-dark border-border-color' : 'bg-white/5 border-white/10'}`}>
      <p className={isPrimary ? 'text-text-secondary' : 'text-white/70'}>{kpi.title}</p>
      <p className="text-white tracking-light text-3xl font-bold leading-tight">{kpi.value}</p>
      <div className={`flex items-center gap-1 ${changeColor}`}>
        <span className="material-symbols-outlined text-base">
          {isIncrease ? 'trending_up' : 'trending_down'}
        </span>
        <p className="text-sm font-medium leading-normal">
            {kpi.title === 'Win/Loss Record' ? `${kpi.change} last games` : `${isIncrease ? '+' : ''}${kpi.change}%`}
        </p>
      </div>
    </div>
  );
};

export default KpiCard;
