import React from 'react';

export const TableSkeleton: React.FC<{ rows?: number }> = ({ rows = 5 }) => (
  <div className="space-y-3">
    {[...Array(rows)].map((_, i) => (
      <div key={i} className="animate-pulse">
        <div className="flex space-x-4">
          <div className="flex-1 h-12 bg-gray-200 rounded"></div>
          <div className="flex-1 h-12 bg-gray-200 rounded"></div>
          <div className="flex-1 h-12 bg-gray-200 rounded"></div>
          <div className="w-24 h-12 bg-gray-200 rounded"></div>
        </div>
      </div>
    ))}
  </div>
);

export const CardSkeleton: React.FC<{ count?: number }> = ({ count = 4 }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
    {[...Array(count)].map((_, i) => (
      <div key={i} className="animate-pulse">
        <div className="card">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-3"></div>
              <div className="h-8 bg-gray-200 rounded w-1/2 mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-5/6"></div>
            </div>
            <div className="w-12 h-12 bg-gray-200 rounded-lg ml-4"></div>
          </div>
        </div>
      </div>
    ))}
  </div>
);

export const FormSkeleton: React.FC = () => (
  <div className="animate-pulse">
    <div className="space-y-4">
      <div>
        <div className="h-4 bg-gray-200 rounded w-1/4 mb-2"></div>
        <div className="h-10 bg-gray-200 rounded"></div>
      </div>
      <div>
        <div className="h-4 bg-gray-200 rounded w-1/3 mb-2"></div>
        <div className="h-10 bg-gray-200 rounded"></div>
      </div>
      <div className="flex space-x-3">
        <div className="flex-1 h-10 bg-gray-200 rounded"></div>
        <div className="flex-1 h-10 bg-gray-200 rounded"></div>
      </div>
    </div>
  </div>
);
