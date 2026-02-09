import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Calendar,
  User,
  ChevronLeft,
  ChevronRight,
  Check,
  Clock,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import TaskForm from './TaskForm';
import TaskStats from './TaskStats';

const Dashboard = () => {
  const { isAuthenticated, user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState(null);

  // Fetch tasks
  const fetchTasks = async () => {
    if (!isAuthenticated) return;
    
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: currentPage,
        limit: 10,
        ...(searchTerm && { search: searchTerm }),
        ...(statusFilter && { status: statusFilter })
      });

      const response = await axios.get(`/api/tasks?${params}`);
      const data = response.data;

      if (data.success) {
        setTasks(data.data.tasks);
        setPagination(data.data.pagination);
      } else {
        toast.error(data.message || 'Failed to fetch tasks', {
          icon: <AlertCircle className="h-5 w-5" />
        });
      }
    } catch (error) {
      console.error('Error fetching tasks:', error);
      // Don't show toast for authentication errors (401)
      if (error.response?.status !== 401) {
        toast.error('Failed to fetch tasks. Please try again.', {
          icon: <AlertCircle className="h-5 w-5" />
        });
      }
    } finally {
      setLoading(false);
    }
  };

  // Fetch stats
  const fetchStats = async () => {
    if (!isAuthenticated) return;
    
    try {
      const response = await axios.get('/api/tasks/stats');
      const data = response.data;

      if (data.success) {
        setStats(data.data.stats);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
      // Don't show toast for authentication errors (401)
      if (error.response?.status !== 401) {
        toast.error('Failed to fetch statistics. Please try again.', {
          icon: <AlertCircle className="h-5 w-5" />
        });
      }
    }
  };

  // Delete task
  const deleteTask = async (taskId) => {
    if (!isAuthenticated) return;
    
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }

    try {
      const response = await axios.delete(`/api/tasks/${taskId}`);
      const data = response.data;

      if (data.success) {
        toast.success('Task deleted successfully', {
          icon: <CheckCircle className="h-5 w-5" />
        });
        fetchTasks();
        fetchStats();
      } else {
        toast.error(data.message || 'Failed to delete task', {
          icon: <AlertCircle className="h-5 w-5" />
        });
      }
    } catch (error) {
      console.error('Error deleting task:', error);
      // Don't show toast for authentication errors (401)
      if (error.response?.status !== 401) {
        toast.error('Failed to delete task. Please try again.', {
          icon: <AlertCircle className="h-5 w-5" />
        });
      }
    }
  };

  // Handle task form submission
  const handleTaskSubmit = (taskData) => {
    setShowTaskForm(false);
    setEditingTask(null);
    fetchTasks();
    fetchStats();
  };

  // Edit task
  const editTask = (task) => {
    setEditingTask(task);
    setShowTaskForm(true);
  };

  // Reset filters
  const resetFilters = () => {
    setSearchTerm('');
    setStatusFilter('');
    setCurrentPage(1);
  };

  // Handle search
  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchTasks();
  };

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Get status badge class
  const getStatusClass = (status) => {
    switch (status) {
      case 'Pending':
        return 'status-pending';
      case 'In Progress':
        return 'status-in-progress';
      case 'Completed':
        return 'status-completed';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // Get status icon
  const getStatusIcon = (status) => {
    switch (status) {
      case 'Pending':
        return <Clock className="h-3 w-3" />;
      case 'In Progress':
        return <Edit2 className="h-3 w-3" />;
      case 'Completed':
        return <Check className="h-3 w-3" />;
      default:
        return null;
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchTasks();
      fetchStats();
    }
  }, [currentPage, isAuthenticated]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (isAuthenticated) {
      const timer = setTimeout(() => {
        if (currentPage === 1) {
          fetchTasks();
        } else {
          setCurrentPage(1);
        }
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [searchTerm, statusFilter, isAuthenticated]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Manage your tasks efficiently</p>
        </div>
        <button
          onClick={() => setShowTaskForm(true)}
          className="btn btn-primary btn-lg flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>New Task</span>
        </button>
      </div>

      {/* Stats */}
      {stats && <TaskStats stats={stats} />}

      {/* Filters and Search */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search tasks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="form-input pl-10"
              />
            </div>
          </div>
          
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="form-input sm:w-40"
          >
            <option value="">All Status</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          <button
            type="button"
            onClick={resetFilters}
            className="btn btn-secondary"
          >
            Reset
          </button>
        </form>
      </div>

      {/* Tasks List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        {loading ? (
          <div className="p-8 text-center">
            <div className="loading-spinner mx-auto h-8 w-8 text-blue-600 mb-4" />
            <p className="text-gray-600">Loading tasks...</p>
          </div>
        ) : tasks.length === 0 ? (
          <div className="card fade-in">
            <div className="p-8 text-center">
              <div className="mx-auto h-12 w-12 flex items-center justify-center rounded-full bg-gray-100 mb-4">
                <Calendar className="h-6 w-6 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No tasks found</h3>
              <p className="text-gray-600 mb-4">
                {searchTerm || statusFilter
                  ? 'Try adjusting your filters'
                  : 'Get started by creating your first task'}
              </p>
              {!searchTerm && !statusFilter && (
                <button
                  onClick={() => setShowTaskForm(true)}
                  className="btn btn-primary btn-lg"
                >
                  Create Task
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {tasks.map((task) => (
              <div key={task._id} className="task-card fade-in">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-medium text-gray-900">
                        {task.title}
                      </h3>
                      <span className={`status-badge ${getStatusClass(task.status)} flex items-center space-x-1`}>
                        {getStatusIcon(task.status)}
                        <span>{task.status}</span>
                      </span>
                    </div>
                    <p className="text-gray-600 mb-3">{task.description}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>Due: {formatDate(task.dueDate)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <User className="h-4 w-4" />
                        <span>{task.userId.name}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 ml-4">
                    <button
                      onClick={() => editTask(task)}
                      className="btn btn-icon btn-sm text-blue-600 hover:bg-blue-50"
                      title="Edit task"
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => deleteTask(task._id)}
                      className="btn btn-icon btn-sm text-red-600 hover:bg-red-50"
                      title="Delete task"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-700">
            Showing {((pagination.currentPage - 1) * pagination.limit) + 1} to{' '}
            {Math.min(pagination.currentPage * pagination.limit, pagination.totalTasks)} of{' '}
            {pagination.totalTasks} tasks
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage(pagination.currentPage - 1)}
              disabled={!pagination.hasPrevPage}
              className="p-2 text-gray-600 hover:text-primary-600 disabled:opacity-50 disabled:cursor-not-allowed rounded-md transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="text-sm text-gray-700">
              Page {pagination.currentPage} of {pagination.totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(pagination.currentPage + 1)}
              disabled={!pagination.hasNextPage}
              className="p-2 text-gray-600 hover:text-primary-600 disabled:opacity-50 disabled:cursor-not-allowed rounded-md transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Task Form Modal */}
      {showTaskForm && (
        <TaskForm
          task={editingTask}
          onSubmit={handleTaskSubmit}
          onClose={() => {
            setShowTaskForm(false);
            setEditingTask(null);
          }}
        />
      )}
    </div>
  );
};

export default Dashboard;
