import React, { useState, useEffect } from "react";
import { Award, Users, Save, RefreshCw } from "lucide-react";
import { marksAPI, studentsAPI, experimentsAPI } from "../services/api";

interface Student {
  id: number;
  usn: string;
  name: string;
}

interface Experiment {
  id: number;
  name: string;
}

interface Marks {
  id: number;
  student: Student;
  experiment: Experiment;
  writeUpMarks: number;
  executionMarks: number;
  vivaMarks: number;
  totalMarks: number;
  grade: string;
}

const Marks: React.FC = () => {
  const [marks, setMarks] = useState<Marks[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [experiments, setExperiments] = useState<Experiment[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statistics, setStatistics] = useState({ averageTotal: 0, totalMarksCount: 0 });
  const [error, setError] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");
      
      const [marksData, studentsData, experimentsData, statsData] = await Promise.all([
        marksAPI.getAll(),
        studentsAPI.getAll(),
        experimentsAPI.getAll(),
        marksAPI.getStatistics()
      ]);
      
      setMarks(marksData);
      setStudents(studentsData);
      setExperiments(experimentsData);
      setStatistics(statsData);
    } catch (error: any) {
      setError(error.response?.data?.message || "Failed to fetch marks data");
    } finally {
      setLoading(false);
    }
  };

  const handleMarksChange = async (marksId: number, field: 'writeUpMarks' | 'executionMarks' | 'vivaMarks', value: string) => {
    const numValue = parseInt(value) || 0;
    
    // Update local state immediately for UI responsiveness
    setMarks(prev => prev.map(m => 
      m.id === marksId 
        ? { ...m, [field]: numValue }
        : m
    ));

    // Calculate and update total and grade
    const updatedMarks = marks.map(m => {
      if (m.id === marksId) {
        const updated = { ...m, [field]: numValue };
        updated.totalMarks = updated.writeUpMarks + updated.executionMarks + updated.vivaMarks;
        // Simple grade calculation
        if (updated.totalMarks >= 90) updated.grade = 'S';
        else if (updated.totalMarks >= 80) updated.grade = 'A';
        else if (updated.totalMarks >= 70) updated.grade = 'B';
        else if (updated.totalMarks >= 60) updated.grade = 'C';
        else if (updated.totalMarks >= 50) updated.grade = 'D';
        else if (updated.totalMarks >= 40) updated.grade = 'E';
        else updated.grade = 'F';
        return updated;
      }
      return m;
    });
    
    // Save to backend
    try {
      setSaving(true);
      const marksToUpdate = updatedMarks.find(m => m.id === marksId);
      if (marksToUpdate) {
        await marksAPI.createOrUpdateMarksForStudent(
          marksToUpdate.student.id, 
          marksToUpdate
        );
        // Refresh statistics
        const statsData = await marksAPI.getStatistics();
        setStatistics(statsData);
      }
    } catch (error: any) {
      setError(error.response?.data?.message || "Failed to save marks");
      // Revert local changes on error
      fetchData();
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg text-gray-600">Loading marks...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Marks Management</h1>
          <p className="text-gray-600 mt-1">Record and manage student marks</p>
        </div>
        <button
          onClick={fetchData}
          className="btn-secondary flex items-center space-x-2"
          disabled={loading || saving}
        >
          <RefreshCw size={18} className={loading || saving ? "animate-spin" : ""} />
          <span>Refresh</span>
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Student Marks</h2>
        {marks.length === 0 ? (
          <div className="text-center py-8">
            <Award className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No marks found</h3>
            <p className="mt-1 text-sm text-gray-500">
              Generate assignments first, then add marks for students.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {marks.map((mark) => (
              <div key={mark.id} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <Users className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="font-medium">{mark.student.name} ({mark.student.usn})</p>
                      <p className="text-sm text-gray-600">{mark.experiment.name}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium">Total: {mark.totalMarks}/100</span>
                    <span className="text-sm text-green-600 font-medium">Grade: {mark.grade}</span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm text-gray-600">Write-up (30)</label>
                    <input
                      type="number"
                      min="0"
                      max="30"
                      className="w-full mt-1 px-3 py-2 border rounded"
                      value={mark.writeUpMarks}
                      onChange={(e) => handleMarksChange(mark.id, 'writeUpMarks', e.target.value)}
                      disabled={saving}
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Execution (50)</label>
                    <input
                      type="number"
                      min="0"
                      max="50"
                      className="w-full mt-1 px-3 py-2 border rounded"
                      value={mark.executionMarks}
                      onChange={(e) => handleMarksChange(mark.id, 'executionMarks', e.target.value)}
                      disabled={saving}
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Viva (20)</label>
                    <input
                      type="number"
                      min="0"
                      max="20"
                      className="w-full mt-1 px-3 py-2 border rounded"
                      value={mark.vivaMarks}
                      onChange={(e) => handleMarksChange(mark.id, 'vivaMarks', e.target.value)}
                      disabled={saving}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Statistics</h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">{statistics.averageTotal.toFixed(1)}</p>
            <p className="text-sm text-gray-600">Average Marks</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">{statistics.totalMarksCount}</p>
            <p className="text-sm text-gray-600">Students Graded</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-600">
              {marks.length > 0 ? Math.max(...marks.map(m => m.totalMarks)) : 0}
            </p>
            <p className="text-sm text-gray-600">Highest Total</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Marks;
