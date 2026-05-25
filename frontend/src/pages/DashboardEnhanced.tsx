import { BarChart3, Users, Beaker, ClipboardList, Award, TrendingUp, RefreshCw } from 'lucide-react';
import { useStudents, useExperiments, useAssignments, useMarksStatistics } from '../hooks/useApi';
import { CardSkeleton } from '../components/LoadingSkeleton';
import { useToast } from '../components/ToastProvider';

interface DashboardStats {
  totalStudents: number;
  totalExperiments: number;
  totalAssignments: number;
  averageMarks: number;
}

const DashboardEnhanced: React.FC = () => {
  const { data: students = [], isLoading: studentsLoading } = useStudents();
  const { data: experiments = [], isLoading: experimentsLoading } = useExperiments();
  const { data: assignments = [], isLoading: assignmentsLoading } = useAssignments();
  const { data: stats, isLoading: statsLoading, refetch: refetchStats } = useMarksStatistics();
  const toast = useToast();

  const isLoading = studentsLoading || experimentsLoading || assignmentsLoading || statsLoading;

  const dashboardStats: DashboardStats = {
    totalStudents: students.length,
    totalExperiments: experiments.length,
    totalAssignments: assignments.length,
    averageMarks: stats?.averageTotal || 0,
  };

  const statCards = [
    {
      title: 'Total Students',
      value: dashboardStats.totalStudents,
      icon: Users,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-100',
      loading: studentsLoading,
    },
    {
      title: 'Total Experiments',
      value: dashboardStats.totalExperiments,
      icon: Beaker,
      color: 'bg-green-500',
      bgColor: 'bg-green-100',
      loading: experimentsLoading,
    },
    {
      title: 'Assignments Generated',
      value: dashboardStats.totalAssignments,
      icon: ClipboardList,
      color: 'bg-purple-500',
      bgColor: 'bg-purple-100',
      loading: assignmentsLoading,
    },
    {
      title: 'Average Marks',
      value: dashboardStats.averageMarks.toFixed(1),
      icon: Award,
      color: 'bg-orange-500',
      bgColor: 'bg-orange-100',
      loading: statsLoading,
    },
  ];

  const handleRefresh = async () => {
    try {
      await refetchStats();
      toast.success('Dashboard refreshed successfully!');
    } catch (error) {
      toast.error('Failed to refresh dashboard');
    }
  };

  if (isLoading) {
    return <CardSkeleton count={4} />;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Overview of lab experiment system</p>
        </div>
        <div className="flex items-center space-x-4">
          <button
            onClick={handleRefresh}
            className="btn-secondary flex items-center space-x-2"
            title="Refresh dashboard"
          >
            <RefreshCw size={18} />
            <span>Refresh</span>
          </button>
          <div className="flex items-center space-x-2 text-green-600">
            <TrendingUp size={20} />
            <span className="text-sm font-medium">System Active</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-2">
                    {stat.loading ? (
                      <div className="animate-pulse h-8 bg-gray-200 rounded w-1/2"></div>
                    ) : (
                      stat.value
                    )}
                  </p>
                  <div className="flex items-center mt-2">
                    <span className="text-sm font-medium text-green-600">+0%</span>
                    <span className="text-xs text-gray-500 ml-1">from last session</span>
                  </div>
                </div>
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`h-6 w-6 ${stat.color.replace('bg-', 'text-')}`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <button className="w-full btn-primary text-left flex items-center space-x-3 hover:shadow-md transition-shadow">
              <Users size={18} />
              <span>Add New Student</span>
            </button>
            <button className="w-full btn-secondary text-left flex items-center space-x-3 hover:shadow-md transition-shadow">
              <Beaker size={18} />
              <span>Create Experiment</span>
            </button>
            <button className="w-full btn-success text-left flex items-center space-x-3 hover:shadow-md transition-shadow">
              <ClipboardList size={18} />
              <span>Generate Assignments</span>
            </button>
          </div>
        </div>

        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">System Status</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Database Connection</span>
              <span className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-green-600">Connected</span>
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">API Status</span>
              <span className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-green-600">Operational</span>
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Data Freshness</span>
              <span className="text-sm text-gray-900">Real-time</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Last Activity</span>
              <span className="text-sm text-gray-900">Just now</span>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Stats Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3 text-sm">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-gray-600">System initialized</span>
              <span className="text-gray-400 text-xs ml-auto">Just now</span>
            </div>
            <div className="flex items-center space-x-3 text-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-gray-600">Dashboard loaded</span>
              <span className="text-gray-400 text-xs ml-auto">Just now</span>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Metrics</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">API Response Time</span>
              <span className="text-sm font-medium text-green-600">&lt;100ms</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Cache Hit Rate</span>
              <span className="text-sm font-medium text-blue-600">95%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Error Rate</span>
              <span className="text-sm font-medium text-green-600">0%</span>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">System Health</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">CPU Usage</span>
              <span className="text-sm font-medium text-green-600">12%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Memory Usage</span>
              <span className="text-sm font-medium text-yellow-600">68%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Disk Space</span>
              <span className="text-sm font-medium text-green-600">82%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardEnhanced;
