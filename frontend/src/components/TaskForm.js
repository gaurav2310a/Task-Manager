import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import axios from 'axios';
import { X, Calendar, CheckCircle, AlertCircle } from 'lucide-react';

const TaskForm = ({ task, onSubmit, onClose }) => {
  const [isLoading, setIsLoading] = useState(false);
  const isEditing = !!task;

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    reset
  } = useForm({
    defaultValues: {
      title: task?.title || '',
      description: task?.description || '',
      status: task?.status || 'Pending',
      dueDate: task?.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : ''
    }
  });

  // Set form values when editing
  useEffect(() => {
    if (task) {
      setValue('title', task.title);
      setValue('description', task.description);
      setValue('status', task.status);
      setValue('dueDate', new Date(task.dueDate).toISOString().split('T')[0]);
    }
  }, [task, setValue]);

  const onFormSubmit = async (data) => {
    setIsLoading(true);
    try {
      const url = isEditing ? `/api/tasks/${task._id}` : '/api/tasks';
      const method = isEditing ? 'put' : 'post';

      const response = await axios[method](url, {
        ...data,
        dueDate: new Date(data.dueDate).toISOString()
      });

      const result = response.data;

      if (result.success) {
        toast.success(`Task ${isEditing ? 'updated' : 'created'} successfully!`, {
          icon: <CheckCircle className="h-5 w-5" />
        });
        reset();
        onSubmit(result.data.task);
      } else {
        toast.error(result.message || `Failed to ${isEditing ? 'update' : 'create'} task`, {
          icon: <AlertCircle className="h-5 w-5" />
        });
      }
    } catch (error) {
      console.error('Error saving task:', error);
      toast.error(`Failed to ${isEditing ? 'update' : 'create'} task. Please try again.`, {
        icon: <AlertCircle className="h-5 w-5" />
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Get minimum date for due date (today)
  const getMinDate = () => {
    const today = new Date();
    today.setDate(today.getDate() + 1);
    return today.toISOString().split('T')[0];
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content fade-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            {isEditing ? 'Edit Task' : 'Create New Task'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-md hover:bg-gray-100 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onFormSubmit)} className="p-6 space-y-4">
          {/* Title */}
          <div>
            <label htmlFor="title" className="form-label">
              Task Title *
            </label>
            <input
              {...register('title', {
                required: 'Title is required',
                maxLength: {
                  value: 100,
                  message: 'Title cannot exceed 100 characters'
                }
              })}
              type="text"
              className="form-input"
              placeholder="Enter task title"
            />
            {errors.title && (
              <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
            )}
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="form-label">
              Description *
            </label>
            <textarea
              {...register('description', {
                required: 'Description is required',
                maxLength: {
                  value: 500,
                  message: 'Description cannot exceed 500 characters'
                }
              })}
              rows={4}
              className="form-input"
              placeholder="Enter task description"
            />
            {errors.description && (
              <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
            )}
          </div>

          {/* Status */}
          <div>
            <label htmlFor="status" className="form-label">
              Status
            </label>
            <select
              {...register('status')}
              className="form-input"
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          {/* Due Date */}
          <div>
            <label htmlFor="dueDate" className="form-label">
              Due Date *
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Calendar className="h-5 w-5 text-gray-400" />
              </div>
              <input
                {...register('dueDate', {
                  required: 'Due date is required',
                  validate: (value) => {
                    const selectedDate = new Date(value);
                    const minDate = new Date(getMinDate());
                    return selectedDate >= minDate || 'Due date must be in the future';
                  }
                })}
                type="date"
                min={getMinDate()}
                className="form-input pl-10"
              />
            </div>
            {errors.dueDate && (
              <p className="mt-1 text-sm text-red-600">{errors.dueDate.message}</p>
            )}
          </div>

          {/* Actions */}
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary"
              disabled={isLoading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="flex items-center">
                  <div className="loading-spinner mr-2 h-4 w-4 border-current border-t-transparent rounded-full" />
                  {isEditing ? 'Updating...' : 'Creating...'}
                </span>
              ) : (
                <span>{isEditing ? 'Update Task' : 'Create Task'}</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;
