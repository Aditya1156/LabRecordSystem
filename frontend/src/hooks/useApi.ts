import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { studentsAPI, experimentsAPI, assignmentsAPI, marksAPI, authAPI } from '../services/api';
import { Student, Experiment } from '../types';
import { useToast } from '../components/ToastProvider';

// Auth hooks
export const useLogin = () => {
  const toast = useToast();
  
  return useMutation({
    mutationFn: authAPI.login,
    onSuccess: (data) => {
      localStorage.setItem('token', data.token);
      toast.success('Login successful!');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Login failed');
    },
  });
};

// Student hooks
export const useStudents = () => {
  return useQuery({
    queryKey: ['students'],
    queryFn: studentsAPI.getAll,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useCreateStudent = () => {
  const queryClient = useQueryClient();
  const toast = useToast();
  
  return useMutation({
    mutationFn: studentsAPI.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['students'] });
      toast.success('Student created successfully!');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to create student');
    },
  });
};

export const useUpdateStudent = () => {
  const queryClient = useQueryClient();
  const toast = useToast();
  
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Omit<Student, 'id' | 'createdAt' | 'updatedAt'> }) =>
      studentsAPI.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['students'] });
      toast.success('Student updated successfully!');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to update student');
    },
  });
};

export const useDeleteStudent = () => {
  const queryClient = useQueryClient();
  const toast = useToast();
  
  return useMutation({
    mutationFn: studentsAPI.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['students'] });
      queryClient.invalidateQueries({ queryKey: ['assignments'] });
      queryClient.invalidateQueries({ queryKey: ['marks'] });
      toast.success('Student deleted successfully!');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to delete student');
    },
  });
};

// Experiment hooks
export const useExperiments = () => {
  return useQuery({
    queryKey: ['experiments'],
    queryFn: experimentsAPI.getAll,
    staleTime: 5 * 60 * 1000,
  });
};

export const useCreateExperiment = () => {
  const queryClient = useQueryClient();
  const toast = useToast();
  
  return useMutation({
    mutationFn: experimentsAPI.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['experiments'] });
      toast.success('Experiment created successfully!');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to create experiment');
    },
  });
};

export const useUpdateExperiment = () => {
  const queryClient = useQueryClient();
  const toast = useToast();
  
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Omit<Experiment, 'id' | 'createdAt' | 'updatedAt'> }) =>
      experimentsAPI.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['experiments'] });
      toast.success('Experiment updated successfully!');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to update experiment');
    },
  });
};

export const useDeleteExperiment = () => {
  const queryClient = useQueryClient();
  const toast = useToast();
  
  return useMutation({
    mutationFn: experimentsAPI.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['experiments'] });
      queryClient.invalidateQueries({ queryKey: ['assignments'] });
      toast.success('Experiment deleted successfully!');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to delete experiment');
    },
  });
};

// Assignment hooks
export const useAssignments = () => {
  return useQuery({
    queryKey: ['assignments'],
    queryFn: assignmentsAPI.getAll,
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
};

export const useGenerateAssignments = () => {
  const queryClient = useQueryClient();
  const toast = useToast();
  
  return useMutation({
    mutationFn: assignmentsAPI.generate,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['assignments'] });
      queryClient.invalidateQueries({ queryKey: ['assignments', 'distribution'] });
      toast.success('Assignments generated successfully!');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to generate assignments');
    },
  });
};

export const useAssignmentDistribution = () => {
  return useQuery({
    queryKey: ['assignments', 'distribution'],
    queryFn: assignmentsAPI.getDistribution,
    staleTime: 2 * 60 * 1000,
  });
};

// Marks hooks
export const useMarks = () => {
  return useQuery({
    queryKey: ['marks'],
    queryFn: marksAPI.getAll,
    staleTime: 2 * 60 * 1000,
  });
};

export const useMarksStatistics = () => {
  return useQuery({
    queryKey: ['marks', 'statistics'],
    queryFn: marksAPI.getStatistics,
    staleTime: 1 * 60 * 1000, // 1 minute
  });
};

export const useCreateOrUpdateMarks = () => {
  const queryClient = useQueryClient();
  const toast = useToast();
  
  return useMutation({
    mutationFn: ({ studentId, data }: { studentId: number; data: any }) =>
      marksAPI.createOrUpdate(studentId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['marks'] });
      queryClient.invalidateQueries({ queryKey: ['marks', 'statistics'] });
      toast.success('Marks saved successfully!');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to save marks');
    },
  });
};
