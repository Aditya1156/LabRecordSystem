import React, { useState, useEffect } from "react";
import { RefreshCw, Users, Beaker, ArrowRight } from "lucide-react";
import { assignmentsAPI, studentsAPI, experimentsAPI } from "../services/api";

interface Assignment {
  id: number;
  student: { id: number; name: string; usn: string };
  experiment: { id: number; name: string };
  createdAt: string;
}

interface Student {
  id: number;
  usn: string;
  name: string;
}

interface Experiment {
  id: number;
  name: string;
  description?: string;
}

const Assignments: React.FC = () => {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [experiments, setExperiments] = useState<Experiment[]>([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");
      
      const [assignmentsData, studentsData, experimentsData] = await Promise.all([
        assignmentsAPI.getAll(),
        studentsAPI.getAll(),
        experimentsAPI.getAll()
      ]);
      
      setAssignments(assignmentsData);
      setStudents(studentsData);
      setExperiments(experimentsData);
    } catch (error: any) {
      setError(error.response?.data?.message || "Failed to fetch assignments");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateAssignments = async () => {
    if (students.length === 0) {
      alert('Please add students first before generating assignments.');
      return;
    }
    
    if (experiments.length === 0) {
      alert('Please add experiments first before generating assignments.');
      return;
    }

    if (!window.confirm('This will clear all existing assignments and generate new random ones. Continue?')) {
      return;
    }

    setGenerating(true);
    try {
      const response = await assignmentsAPI.generate();
      setAssignments(response.assignments || []);
      alert(`Successfully generated ${response.count || 0} assignments!`);
    } catch (error: any) {
      console.error('Error generating assignments:', error);
      alert(error.response?.data?.message || 'Failed to generate assignments. Please try again.');
    } finally {
      setGenerating(false);
    }
  };

  const getStudentName = (studentId: number) => {
    const student = students.find(s => s.id === studentId);
    return student ? `${student.usn} - ${student.name}` : 'Unknown Student';
  };

  const getExperimentName = (experimentId: number) => {
    const experiment = experiments.find(e => e.id === experimentId);
    return experiment ? experiment.name : 'Unknown Experiment';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg text-gray-600">Loading assignments...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Assignments</h1>
          <p className="text-gray-600 mt-1">Manage student experiment assignments</p>
        </div>
        <button
          onClick={handleGenerateAssignments}
          disabled={generating}
          className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <RefreshCw size={18} className={generating ? 'animate-spin' : ''} />
          <span>{generating ? 'Generating...' : 'Generate Assignments'}</span>
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Total Students</p>
              <p className="text-2xl font-bold text-gray-900">{students.length}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-green-100 rounded-lg">
              <Flask className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Total Experiments</p>
              <p className="text-2xl font-bold text-gray-900">{experiments.length}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-purple-100 rounded-lg">
              <ArrowRight className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Total Assignments</p>
              <p className="text-2xl font-bold text-gray-900">{assignments.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Assignment Rules */}
      <div className="card bg-blue-50 border-blue-200">
        <h3 className="text-lg font-semibold text-blue-900 mb-2">Assignment Rules</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Experiments are randomly assigned to students</li>
          <li>• If more students than experiments: experiments are distributed evenly</li>
          <li>• If more experiments than students: some students get multiple experiments</li>
          <li>• Each generation clears all previous assignments</li>
        </ul>
      </div>

      {/* Assignments Table */}
      <div className="table-container">
        <table className="w-full">
          <thead className="table-header">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Student
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Experiment
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Assigned At
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {assignments.map((assignment) => (
              <tr key={assignment.id} className="table-row">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <div className="flex items-center space-x-2">
                    <Users size={16} className="text-gray-400" />
                    <span>{getStudentName(assignment.student.id)}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <div className="flex items-center space-x-2">
                    <Flask size={16} className="text-gray-400" />
                    <span>{getExperimentName(assignment.experiment.id)}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {new Date(assignment.createdAt).toLocaleDateString()} at{' '}
                  {new Date(assignment.createdAt).toLocaleTimeString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {assignments.length === 0 && (
          <div className="text-center py-8">
            <ArrowRight className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No assignments found</h3>
            <p className="mt-1 text-sm text-gray-500">
              Generate assignments to randomly assign experiments to students
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Assignments;
