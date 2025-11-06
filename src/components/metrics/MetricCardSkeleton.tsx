/**
 * Skeleton loader for metric cards
 */

import Skeleton from '../ui/Skeleton';

export default function MetricCardSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center justify-between mb-4">
        <Skeleton variant="text" width="40%" height={16} />
        <Skeleton variant="circular" width={40} height={40} />
      </div>
      <div className="mb-2">
        <Skeleton variant="text" width="60%" height={32} className="mb-2" />
      </div>
      <div className="flex items-center gap-2">
        <Skeleton variant="text" width="20%" height={16} />
        <Skeleton variant="text" width="30%" height={16} />
      </div>
    </div>
  );
}

