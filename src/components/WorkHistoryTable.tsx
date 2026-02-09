import React, { useState } from 'react';
import { ExternalLink, Copy, Check } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface WorkRecord {
  id: string;
  date: string;
  tasksCompleted: string[];
  hours: number;
  value: number;
  status: 'verified' | 'pending' | 'incomplete';
  proofHash: string;
}

interface WorkHistoryTableProps {
  records?: WorkRecord[];
}

const WorkHistoryTable: React.FC<WorkHistoryTableProps> = ({ records }) => {
  const [copiedHash, setCopiedHash] = useState<string | null>(null);
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

  // Sample data if none provided
  const defaultRecords: WorkRecord[] = [
    {
      id: '1',
      date: 'Feb 9, 2026',
      tasksCompleted: ['Cleaning', 'Laundry'],
      hours: 8.5,
      value: 127.5,
      status: 'verified',
      proofHash: '7A3F2B8C9E1D4K6L9M0P2Q5R8T1U4V7W',
    },
    {
      id: '2',
      date: 'Feb 8, 2026',
      tasksCompleted: ['Cooking', 'Caregiving'],
      hours: 7.5,
      value: 112.5,
      status: 'verified',
      proofHash: '4K6L9M0P2Q5R8T1U4V7W7A3F2B8C9E1D',
    },
    {
      id: '3',
      date: 'Feb 7, 2026',
      tasksCompleted: ['Gardening', 'Cleaning'],
      hours: 6.0,
      value: 90.0,
      status: 'pending',
      proofHash: '8T1U4V7W7A3F2B8C9E1D4K6L9M0P2Q5R',
    },
    {
      id: '4',
      date: 'Feb 6, 2026',
      tasksCompleted: ['Cooking'],
      hours: 4.5,
      value: 67.5,
      status: 'pending',
      proofHash: '1U4V7W7A3F2B8C9E1D4K6L9M0P2Q5R8T',
    },
    {
      id: '5',
      date: 'Feb 5, 2026',
      tasksCompleted: ['Laundry', 'Cleaning', 'Cooking'],
      hours: 9.0,
      value: 135.0,
      status: 'verified',
      proofHash: '5R8T1U4V7W7A3F2B8C9E1D4K6L9M0P2Q',
    },
    {
      id: '6',
      date: 'Feb 4, 2026',
      tasksCompleted: ['Caregiving'],
      hours: 3.5,
      value: 52.5,
      status: 'incomplete',
      proofHash: '2Q5R8T1U4V7W7A3F2B8C9E1D4K6L9M0P',
    },
  ];

  const displayRecords = records || defaultRecords;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'incomplete':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-300';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'verified':
        return 'Verified';
      case 'pending':
        return 'Pending';
      case 'incomplete':
        return 'Incomplete';
      default:
        return status;
    }
  };

  const copyHashToClipboard = (hash: string) => {
    navigator.clipboard.writeText(hash);
    setCopiedHash(hash);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  const truncateHash = (hash: string, length: number = 16) => {
    return hash.substring(0, length) + '...';
  };

  const openStellarHash = (hash: string) => {
    // Open Stellar hash explorer (using testnet as example)
    const stellarUrl = `https://stellar.expert/explorer/testnet/tx/${hash}`;
    window.open(stellarUrl, '_blank');
  };

  return (
    <Card className="shadow-md hover:shadow-lg transition-shadow">
      <CardHeader className="bg-gradient-to-r from-slate-100 to-slate-50">
        <CardTitle>Work History</CardTitle>
        <CardDescription>Your past work records and verification status</CardDescription>
      </CardHeader>

      <CardContent className="pt-6">
        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-slate-100 border-b-2 border-slate-300">
                <th className="px-4 py-3 text-left font-semibold text-slate-700">Date</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">Tasks Completed</th>
                <th className="px-4 py-3 text-center font-semibold text-slate-700">Hours</th>
                <th className="px-4 py-3 text-center font-semibold text-slate-700">Value</th>
                <th className="px-4 py-3 text-center font-semibold text-slate-700">Status</th>
                <th className="px-4 py-3 text-center font-semibold text-slate-700">Proof Hash</th>
              </tr>
            </thead>
            <tbody>
              {displayRecords.map((record, index) => (
                <tr
                  key={record.id}
                  className={`border-b transition-colors ${
                    index % 2 === 0 ? 'bg-white' : 'bg-slate-50'
                  } hover:bg-blue-50`}
                >
                  {/* Date */}
                  <td className="px-4 py-3 font-medium text-slate-900">{record.date}</td>

                  {/* Tasks Completed */}
                  <td className="px-4 py-3 text-slate-700">
                    <div className="flex flex-wrap gap-1">
                      {record.tasksCompleted.map((task, idx) => (
                        <Badge key={idx} variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                          {task}
                        </Badge>
                      ))}
                    </div>
                  </td>

                  {/* Hours */}
                  <td className="px-4 py-3 text-center font-semibold text-slate-900">
                    {record.hours}h
                  </td>

                  {/* Value */}
                  <td className="px-4 py-3 text-center font-bold text-yellow-600">
                    ${record.value.toFixed(2)}
                  </td>

                  {/* Status */}
                  <td className="px-4 py-3 text-center">
                    <Badge className={`${getStatusColor(record.status)} border`}>
                      {getStatusLabel(record.status)}
                    </Badge>
                  </td>

                  {/* Proof Hash */}
                  <td className="px-4 py-3 text-center">
                    <div className="flex items-center justify-center space-x-2">
                      <span className="text-xs text-slate-600 font-mono">
                        {truncateHash(record.proofHash)}
                      </span>
                      <button
                        onClick={() => copyHashToClipboard(record.proofHash)}
                        className="p-1 hover:bg-slate-200 rounded transition-colors"
                        title="Copy hash"
                      >
                        {copiedHash === record.proofHash ? (
                          <Check size={16} className="text-green-600" />
                        ) : (
                          <Copy size={16} className="text-slate-600" />
                        )}
                      </button>
                      <button
                        onClick={() => openStellarHash(record.proofHash)}
                        className="p-1 hover:bg-slate-200 rounded transition-colors"
                        title="View on Stellar"
                      >
                        <ExternalLink size={16} className="text-blue-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden space-y-3">
          {displayRecords.map((record) => (
            <div
              key={record.id}
              className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm"
            >
              {/* Header Row */}
              <div className="flex items-center justify-between mb-3 pb-3 border-b">
                <div>
                  <p className="font-semibold text-slate-900">{record.date}</p>
                  <p className="text-xs text-slate-600">{record.hours}h • ${record.value.toFixed(2)}</p>
                </div>
                <Badge className={`${getStatusColor(record.status)} border`}>
                  {getStatusLabel(record.status)}
                </Badge>
              </div>

              {/* Tasks */}
              <div className="mb-3">
                <p className="text-xs text-slate-600 font-medium mb-2">Tasks</p>
                <div className="flex flex-wrap gap-1">
                  {record.tasksCompleted.map((task, idx) => (
                    <Badge key={idx} variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 text-xs">
                      {task}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Proof Hash */}
              <div className="bg-slate-50 p-2 rounded border border-slate-200">
                <p className="text-xs text-slate-600 font-medium mb-2">Proof Hash</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-700 font-mono break-all pr-2">
                    {truncateHash(record.proofHash, 20)}
                  </span>
                  <div className="flex space-x-1">
                    <button
                      onClick={() => copyHashToClipboard(record.proofHash)}
                      className="p-1 hover:bg-slate-300 rounded transition-colors flex-shrink-0"
                      title="Copy hash"
                    >
                      {copiedHash === record.proofHash ? (
                        <Check size={14} className="text-green-600" />
                      ) : (
                        <Copy size={14} className="text-slate-600" />
                      )}
                    </button>
                    <button
                      onClick={() => openStellarHash(record.proofHash)}
                      className="p-1 hover:bg-slate-300 rounded transition-colors flex-shrink-0"
                      title="View on Stellar"
                    >
                      <ExternalLink size={14} className="text-blue-600" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Stats */}
        <div className="mt-6 pt-6 border-t">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <p className="text-xs text-slate-600 font-medium">Total Hours</p>
              <p className="text-2xl font-bold text-blue-600">
                {displayRecords.reduce((sum, r) => sum + r.hours, 0).toFixed(1)}h
              </p>
            </div>
            <div className="text-center p-3 bg-yellow-50 rounded-lg">
              <p className="text-xs text-slate-600 font-medium">Total Earned</p>
              <p className="text-2xl font-bold text-yellow-600">
                ${displayRecords.reduce((sum, r) => sum + r.value, 0).toFixed(2)}
              </p>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <p className="text-xs text-slate-600 font-medium">Verified</p>
              <p className="text-2xl font-bold text-green-600">
                {displayRecords.filter((r) => r.status === 'verified').length}
              </p>
            </div>
            <div className="text-center p-3 bg-orange-50 rounded-lg">
              <p className="text-xs text-slate-600 font-medium">Pending</p>
              <p className="text-2xl font-bold text-orange-600">
                {displayRecords.filter((r) => r.status === 'pending').length}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default WorkHistoryTable;
