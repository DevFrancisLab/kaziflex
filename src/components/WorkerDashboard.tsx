import React, { useState } from 'react';
import { Menu, X, Home, Clock, BarChart3, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import TodaysWorkCard from './TodaysWorkCard';
import WorkHistoryTable from './WorkHistoryTable';
import SummaryStats from './SummaryStats';

// Sidebar Component
const Sidebar: React.FC<{
  activeNav: string;
  setActiveNav: (nav: string) => void;
  isMobileOpen: boolean;
  closeMobile: () => void;
}> = ({ activeNav, setActiveNav, isMobileOpen, closeMobile }) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'history', label: 'Work History', icon: Clock },
    { id: 'summary', label: 'Summary', icon: BarChart3 },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={closeMobile}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:relative w-64 h-screen bg-slate-900 text-white shadow-lg transition-transform duration-300 z-50 md:z-auto ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="flex flex-col h-full p-6">
          <h1 className="text-2xl font-bold mb-8">KaziFlex</h1>

          <nav className="flex-1">
            <ul className="space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => {
                        setActiveNav(item.id);
                        closeMobile();
                      }}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                        activeNav === item.id
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      <Icon size={20} />
                      <span>{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="border-t border-slate-700 pt-4">
            <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 transition-colors">
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

// Main WorkerDashboard Component
const WorkerDashboard: React.FC = () => {
  const [activeNav, setActiveNav] = useState('home');
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const toggleMobile = () => setIsMobileOpen(!isMobileOpen);
  const closeMobile = () => setIsMobileOpen(false);

  // Mock data for work history
  const mockWorkHistory = [
    {
      id: '1',
      date: 'Feb 9, 2026',
      tasksCompleted: ['Cleaning', 'Laundry'],
      hours: 8.5,
      value: 127.5,
      status: 'verified' as const,
      proofHash: '7A3F2B8C9E1D4K6L9M0P2Q5R8T1U4V7W',
    },
    {
      id: '2',
      date: 'Feb 8, 2026',
      tasksCompleted: ['Cooking', 'Caregiving'],
      hours: 7.5,
      value: 112.5,
      status: 'verified' as const,
      proofHash: '4K6L9M0P2Q5R8T1U4V7W7A3F2B8C9E1D',
    },
    {
      id: '3',
      date: 'Feb 7, 2026',
      tasksCompleted: ['Gardening', 'Cleaning'],
      hours: 6.0,
      value: 90.0,
      status: 'pending' as const,
      proofHash: '8T1U4V7W7A3F2B8C9E1D4K6L9M0P2Q5R',
    },
    {
      id: '4',
      date: 'Feb 6, 2026',
      tasksCompleted: ['Cooking'],
      hours: 4.5,
      value: 67.5,
      status: 'pending' as const,
      proofHash: '1U4V7W7A3F2B8C9E1D4K6L9M0P2Q5R8T',
    },
    {
      id: '5',
      date: 'Feb 5, 2026',
      tasksCompleted: ['Laundry', 'Cleaning', 'Cooking'],
      hours: 9.0,
      value: 135.0,
      status: 'verified' as const,
      proofHash: '5R8T1U4V7W7A3F2B8C9E1D4K6L9M0P2Q',
    },
  ];

  // Calculate summary stats from mock data
  const totalHours = mockWorkHistory.reduce((sum, record) => sum + record.hours, 0);
  const totalEarnings = mockWorkHistory.reduce((sum, record) => sum + record.value, 0);
  const verifiedCount = mockWorkHistory.filter((r) => r.status === 'verified').length;
  const pendingCount = mockWorkHistory.filter((r) => r.status === 'pending').length;

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar */}
      <Sidebar
        activeNav={activeNav}
        setActiveNav={setActiveNav}
        isMobileOpen={isMobileOpen}
        closeMobile={closeMobile}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b shadow-sm md:shadow-none">
          <div className="flex items-center justify-between px-4 md:px-6 py-4">
            <button
              onClick={toggleMobile}
              className="md:hidden p-2 hover:bg-slate-100 rounded-lg"
            >
              {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <h2 className="text-xl font-semibold text-slate-900 md:text-2xl">
              {activeNav === 'home' && 'Dashboard'}
              {activeNav === 'history' && 'Work History'}
              {activeNav === 'summary' && 'Summary'}
              {activeNav === 'profile' && 'Profile'}
            </h2>

            <div className="w-10 h-10 bg-blue-600 rounded-full" />
          </div>
        </header>

        {/* Scrollable Content Area */}
        <main className="flex-1 overflow-auto">
          <div className="p-4 md:p-6 max-w-7xl mx-auto">
            {activeNav === 'home' && (
              <div className="space-y-6">
                <TodaysWorkCard hourlyRate={15} />
                <WorkHistoryTable records={mockWorkHistory} />
                <SummaryStats
                  totalHours={totalHours}
                  totalEarnings={totalEarnings}
                  verifiedTasks={verifiedCount}
                  pendingTasks={pendingCount}
                />
              </div>
            )}

            {activeNav === 'history' && (
              <div className="space-y-6">
                <WorkHistoryTable records={mockWorkHistory} />
              </div>
            )}

            {activeNav === 'summary' && (
              <div className="space-y-6">
                <SummaryStats
                  totalHours={totalHours}
                  totalEarnings={totalEarnings}
                  verifiedTasks={verifiedCount}
                  pendingTasks={pendingCount}
                />
              </div>
            )}

            {activeNav === 'profile' && (
              <Card>
                <CardHeader>
                  <CardTitle>User Profile</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full" />
                      <div>
                        <h3 className="text-xl font-bold text-slate-900">John Doe</h3>
                        <p className="text-slate-600">Software Developer</p>
                      </div>
                    </div>
                    <div className="border-t pt-4 space-y-3">
                      <div>
                        <p className="text-sm text-slate-600">Email</p>
                        <p className="font-medium text-slate-900">john.doe@example.com</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-600">Department</p>
                        <p className="font-medium text-slate-900">Engineering</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-600">Joined</p>
                        <p className="font-medium text-slate-900">January 15, 2024</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default WorkerDashboard;
