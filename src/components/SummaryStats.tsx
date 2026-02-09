import React from 'react';
import { Clock, DollarSign, CheckCircle2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface SummaryStatsProps {
  totalHours?: number;
  totalEarnings?: number;
  verifiedTasks?: number;
  pendingTasks?: number;
}

const SummaryStats: React.FC<SummaryStatsProps> = ({
  totalHours = 43.5,
  totalEarnings = 652.5,
  verifiedTasks = 12,
  pendingTasks = 3,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
      {/* Total Hours Card */}
      <Card className="shadow-md hover:shadow-lg transition-all duration-200">
        <CardContent className="pt-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-sm text-slate-600 font-medium mb-2">Total Hours Worked</p>
              <p className="text-3xl md:text-4xl font-bold text-blue-600">{totalHours.toFixed(1)}</p>
              <p className="text-xs text-slate-500 mt-2">This week</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <Clock size={24} className="text-blue-600" />
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4 bg-slate-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${Math.min((totalHours / 50) * 100, 100)}%` }}
            />
          </div>
          <p className="text-xs text-slate-600 mt-2">
            {Math.round((totalHours / 50) * 100)}% of weekly target
          </p>
        </CardContent>
      </Card>

      {/* Total Earnings Card */}
      <Card className="shadow-md hover:shadow-lg transition-all duration-200">
        <CardContent className="pt-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-sm text-slate-600 font-medium mb-2">Total Earnings</p>
              <p className="text-3xl md:text-4xl font-bold text-yellow-600">
                ${totalEarnings.toFixed(2)}
              </p>
              <p className="text-xs text-slate-500 mt-2">This week</p>
            </div>
            <div className="bg-yellow-100 p-3 rounded-lg">
              <DollarSign size={24} className="text-yellow-600" />
            </div>
          </div>

          {/* Breakdown */}
          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-slate-600">Hourly Rate:</span>
              <span className="font-semibold text-slate-900">
                ${(totalEarnings / totalHours).toFixed(2)}/h
              </span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-600">Avg Daily:</span>
              <span className="font-semibold text-slate-900">
                ${(totalEarnings / 5).toFixed(2)}/day
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Verified vs Pending Tasks Card */}
      <Card className="shadow-md hover:shadow-lg transition-all duration-200">
        <CardContent className="pt-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-sm text-slate-600 font-medium mb-2">Task Verification</p>
              <div className="flex items-baseline space-x-2">
                <span className="text-3xl md:text-4xl font-bold text-green-600">
                  {verifiedTasks}
                </span>
                <span className="text-sm text-slate-600">verified</span>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                {pendingTasks} pending
              </p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <CheckCircle2 size={24} className="text-green-600" />
            </div>
          </div>

          {/* Status Breakdown */}
          <div className="mt-4 space-y-3">
            {/* Verified Bar */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-medium text-slate-700">Verified</span>
                <span className="text-xs font-semibold text-green-600">
                  {Math.round((verifiedTasks / (verifiedTasks + pendingTasks)) * 100)}%
                </span>
              </div>
              <div className="bg-slate-200 rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full transition-all duration-300"
                  style={{
                    width: `${(verifiedTasks / (verifiedTasks + pendingTasks)) * 100}%`,
                  }}
                />
              </div>
            </div>

            {/* Pending Bar */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-medium text-slate-700">Pending</span>
                <span className="text-xs font-semibold text-yellow-600">
                  {Math.round((pendingTasks / (verifiedTasks + pendingTasks)) * 100)}%
                </span>
              </div>
              <div className="bg-slate-200 rounded-full h-2">
                <div
                  className="bg-yellow-500 h-2 rounded-full transition-all duration-300"
                  style={{
                    width: `${(pendingTasks / (verifiedTasks + pendingTasks)) * 100}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SummaryStats;
