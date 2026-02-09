import React, { useState, useEffect } from 'react';
import { Clock, CheckCircle2, Circle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';

interface Task {
  id: string;
  name: string;
  completed: boolean;
}

interface TodaysWorkCardProps {
  hourlyRate?: number;
}

const TodaysWorkCard: React.FC<TodaysWorkCardProps> = ({ hourlyRate = 15 }) => {
  const [checkInTime, setCheckInTime] = useState<Date | null>(null);
  const [checkOutTime, setCheckOutTime] = useState<Date | null>(null);
  const [hoursWorked, setHoursWorked] = useState<number>(0);
  const [tasks, setTasks] = useState<Task[]>([
    { id: 'cleaning', name: 'Cleaning', completed: false },
    { id: 'cooking', name: 'Cooking', completed: false },
    { id: 'laundry', name: 'Laundry', completed: false },
    { id: 'caregiving', name: 'Caregiving', completed: false },
    { id: 'gardening', name: 'Gardening', completed: false },
  ]);

  // Calculate hours worked whenever check-in or check-out time changes
  useEffect(() => {
    if (checkInTime && checkOutTime) {
      const diffMs = checkOutTime.getTime() - checkInTime.getTime();
      const hours = diffMs / (1000 * 60 * 60);
      setHoursWorked(Math.max(0, parseFloat(hours.toFixed(2))));
    }
  }, [checkInTime, checkOutTime]);

  const handleCheckIn = () => {
    const now = new Date();
    setCheckInTime(now);
    if (checkOutTime && checkOutTime < now) {
      setCheckOutTime(null);
    }
  };

  const handleCheckOut = () => {
    if (!checkInTime) {
      alert('Please check in first');
      return;
    }
    setCheckOutTime(new Date());
  };

  const handleTaskToggle = (taskId: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const completedTasksCount = tasks.filter((t) => t.completed).length;
  const valueEarned = hoursWorked * hourlyRate;
  const isCheckedIn = checkInTime && !checkOutTime;

  const formatTime = (date: Date | null) => {
    if (!date) return '--:--';
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };

  return (
    <Card className="shadow-md hover:shadow-lg transition-shadow">
      {/* Header */}
      <CardHeader className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-t-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Clock size={24} />
            <CardTitle className="text-xl">Today's Work</CardTitle>
          </div>
          <div className="text-sm font-medium opacity-90">
            {new Date().toLocaleDateString('en-US', {
              weekday: 'short',
              month: 'short',
              day: 'numeric',
            })}
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-6 space-y-6">
        {/* Check-In/Check-Out Section */}
        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
          <h3 className="font-semibold text-slate-900 mb-4">Time Tracking</h3>

          <div className="grid grid-cols-2 gap-4 mb-4">
            {/* Check-In Time */}
            <div className="bg-white p-3 rounded-lg border border-slate-200">
              <p className="text-xs text-slate-600 font-medium mb-1">Check-In</p>
              <p className="text-2xl font-bold text-slate-900">{formatTime(checkInTime)}</p>
            </div>

            {/* Check-Out Time */}
            <div className="bg-white p-3 rounded-lg border border-slate-200">
              <p className="text-xs text-slate-600 font-medium mb-1">Check-Out</p>
              <p className="text-2xl font-bold text-slate-900">{formatTime(checkOutTime)}</p>
            </div>
          </div>

          {/* Hours Worked Display */}
          <div className="bg-blue-50 p-3 rounded-lg border border-blue-200 mb-4">
            <p className="text-xs text-slate-600 font-medium mb-1">Hours Worked</p>
            <p className="text-3xl font-bold text-blue-600">{hoursWorked.toFixed(2)}h</p>
          </div>

          {/* Status */}
          {isCheckedIn && (
            <div className="bg-green-50 p-2 rounded-lg border border-green-200 mb-4">
              <p className="text-sm font-medium text-green-700 flex items-center space-x-2">
                <span className="inline-block w-2 h-2 bg-green-600 rounded-full animate-pulse" />
                <span>You are currently checked in</span>
              </p>
            </div>
          )}

          {/* Check-In/Check-Out Buttons */}
          <div className="flex gap-3">
            <Button
              onClick={handleCheckIn}
              disabled={isCheckedIn}
              className="flex-1 bg-green-600 hover:bg-green-700 disabled:opacity-50"
            >
              {checkInTime ? 'Checked In' : 'Check In'}
            </Button>
            <Button
              onClick={handleCheckOut}
              disabled={!checkInTime || checkOutTime !== null}
              variant="outline"
              className="flex-1"
            >
              {checkOutTime ? 'Checked Out' : 'Check Out'}
            </Button>
          </div>
        </div>

        {/* Tasks Section */}
        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
          <h3 className="font-semibold text-slate-900 mb-3">
            Tasks ({completedTasksCount}/{tasks.length} completed)
          </h3>

          <div className="space-y-2">
            {tasks.map((task) => (
              <label
                key={task.id}
                className="flex items-center space-x-3 p-2 rounded-lg hover:bg-white transition-colors cursor-pointer"
              >
                <Checkbox
                  checked={task.completed}
                  onCheckedChange={() => handleTaskToggle(task.id)}
                  className="w-5 h-5"
                />
                <span
                  className={`text-sm font-medium ${
                    task.completed
                      ? 'line-through text-slate-500'
                      : 'text-slate-900'
                  }`}
                >
                  {task.name}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Value Earned Section */}
        <div className="bg-gradient-to-r from-yellow-50 to-amber-50 p-4 rounded-lg border border-yellow-200">
          <p className="text-sm text-slate-600 font-medium mb-2">Value Earned Today</p>
          <div className="flex items-baseline space-x-2">
            <span className="text-4xl font-bold text-yellow-600">
              ${valueEarned.toFixed(2)}
            </span>
            <span className="text-sm text-slate-600">
              ({hoursWorked.toFixed(2)}h × ${hourlyRate}/h)
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default TodaysWorkCard;
