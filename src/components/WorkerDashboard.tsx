import React, { useState } from 'react';
import { Menu, X, Home, Clock, BarChart3, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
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
  const navigate = useNavigate();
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
            <button 
              onClick={() => navigate('/')}
              className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 transition-colors"
            >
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
  const navigate = useNavigate();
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
              <div className="space-y-6">
                {/* Profile Header Card */}
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
                      <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex-shrink-0" />
                      <div className="flex-1 text-center md:text-left">
                        <h2 className="text-3xl font-bold text-slate-900 mb-1">Grace Wanjiru</h2>
                        <p className="text-lg text-blue-600 font-semibold mb-2">Domestic Worker</p>
                        <div className="flex items-center justify-center md:justify-start space-x-2">
                          <Badge className="bg-green-100 text-green-800 border-green-300">Verified</Badge>
                          <Badge className="bg-yellow-100 text-yellow-800 border-yellow-300">4.9★ Rating</Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Contact Information */}
                <Card>
                  <CardHeader>
                    <CardTitle>Contact Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-slate-600 font-medium mb-1">Email</p>
                        <p className="text-slate-900">grace.wanjiru@example.com</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-600 font-medium mb-1">Phone</p>
                        <p className="text-slate-900">+254 712 345 678</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-600 font-medium mb-1">Location</p>
                        <p className="text-slate-900">Nairobi, Kenya</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-600 font-medium mb-1">Timezone</p>
                        <p className="text-slate-900">EAT (UTC+3)</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Professional Information */}
                <Card>
                  <CardHeader>
                    <CardTitle>Professional Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="text-sm text-slate-600 font-medium mb-1">Specializations</p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <Badge variant="outline">Cleaning</Badge>
                        <Badge variant="outline">Cooking</Badge>
                        <Badge variant="outline">Laundry</Badge>
                        <Badge variant="outline">Caregiving</Badge>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600 font-medium mb-1">Hourly Rate</p>
                      <p className="text-2xl font-bold text-yellow-600">$15/hour</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600 font-medium mb-1">Member Since</p>
                      <p className="text-slate-900">January 15, 2024</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Account Statistics */}
                <Card>
                  <CardHeader>
                    <CardTitle>Account Statistics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center p-3 bg-blue-50 rounded-lg">
                        <p className="text-sm text-slate-600 font-medium">Total Hours</p>
                        <p className="text-2xl font-bold text-blue-600">268.5</p>
                      </div>
                      <div className="text-center p-3 bg-yellow-50 rounded-lg">
                        <p className="text-sm text-slate-600 font-medium">Total Earned</p>
                        <p className="text-2xl font-bold text-yellow-600">$4,027</p>
                      </div>
                      <div className="text-center p-3 bg-green-50 rounded-lg">
                        <p className="text-sm text-slate-600 font-medium">Jobs Completed</p>
                        <p className="text-2xl font-bold text-green-600">47</p>
                      </div>
                      <div className="text-center p-3 bg-purple-50 rounded-lg">
                        <p className="text-sm text-slate-600 font-medium">Verified Jobs</p>
                        <p className="text-2xl font-bold text-purple-600">45</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Account Actions */}
                <div className="flex gap-3">
                  <Button className="flex-1 bg-blue-600 hover:bg-blue-700">Edit Profile</Button>
                  <Button variant="outline" className="flex-1">Change Password</Button>
                  <Button 
                    variant="outline" 
                    className="flex-1 text-red-600 hover:text-red-700"
                    onClick={() => navigate('/')}
                  >
                    Logout
                  </Button>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default WorkerDashboard;
