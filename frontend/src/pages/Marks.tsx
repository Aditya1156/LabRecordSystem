import React, { useState, useEffect } from 'react';
import { Marks, Student } from '../types';
import { marksAPI, studentsAPI } from '../services/api';
import { Award, Users, Save, Edit2, X } from 'lucide-react';

const MarksPage: React.FC = () => {
  const [marks, setMarks] = useState<Marks[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editFormData, setEditFormData] = useState<{ writeUp: number; execution: number; viva: number }>({
    writeUp: 0,
    execution: 0,
    viva: 0,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [statistics, setStatistics] = useState({ averageTotal: 0, totalMarksCount: 0 });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [marksData, studentsData, statsData] = await Promise.all([
        marksAPI.getAll(),
        studentsAPI.getAll(),
        marksAPI.getStatistics(),
      ]);
      setMarks(marksData);
      setStudents(studentsData);
      setStatistics(statsData);
    } catch (err: any) {
      console.error('Error fetching data:', err);
      setError('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  
  const handleEdit = (mark: Marks) => {
    setEditingId(mark.student.id);
    setEditFormData({
      writeUp: mark.writeUp,
      execution: mark.execution,
      viva: mark.viva,
    });
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditFormData({ writeUp: 0, execution: 0, viva: 0 });
  };

  const handleSave = async (studentId: number) => {
    setSaving(true);
    try {
      const updatedMarks = await marksAPI.createOrUpdate(studentId, editFormData);
      
      setMarks(prevMarks => 
        prevMarks.map(mark => 
          mark.student.id === studentId ? updatedMarks : mark
        )
      );
      
      setEditingId(null);
      setEditFormData({ writeUp: 0, execution: 0, viva: 0 });
    } catch (err: any) {
      console.error('Error saving marks:', err);
      setError(err.response?.data?.message || 'Failed to save marks');
    } finally {
      setSaving(false);
    }
  };

  const handleInputChange = (field: 'writeUp' | 'execution' | 'viva', value: string) => {
    const numValue = Math.max(0, Math.min(100, parseInt(value) || 0));
    setEditFormData(prev => ({
      ...prev,
      [field]: numValue,
    }));
  };

  const calculateTotal = () => {
    return editFormData.writeUp + editFormData.execution + editFormData.viva;
  };

  const getGradeColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-blue-600';
    if (score >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getGrade = (score: number) => {
    if (score >= 80) return 'A';
    if (score >= 60) return 'B';
    if (score >= 40) return 'C';
    return 'D';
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
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-green-100 rounded-lg">
              <Award className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Students with Marks</p>
              <p className="text-2xl font-bold text-gray-900">{marks.length}</p>
            </div>
          </div>
        </div>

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
            <div className="p-3 bg-purple-100 rounded-lg">
              <Award className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Average Total</p>
              <p className="text-2xl font-bold text-gray-900">
                {statistics.averageTotal.toFixed(1)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
          {error}
        </div>
      )}

      {/* Marks Table */}
      <div className="table-container">
        <table className="w-full">
          <thead className="table-header">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Student
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                Write-up
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                Execution
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                Viva
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                Total
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                Grade
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {students.map((student) => {
              const studentMarks = marks.find(m => m.student.id === student.id);
              const isEditing = editingId === student.id;
              
              return (
                <tr key={student.id} className="table-row">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div className="flex items-center space-x-2">
                      <Users size={16} className="text-gray-400" />
                      <span>{student.usn} - {student.name}</span>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-center">
                    {isEditing ? (
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={editFormData.writeUp}
                        onChange={(e) => handleInputChange('writeUp', e.target.value)}
                        className="w-20 px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    ) : (
                      <span className={studentMarks ? getGradeColor(studentMarks.writeUp) : 'text-gray-400'}>
                        {studentMarks?.writeUp || '-'}
                      </span>
                    )}
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-center">
                    {isEditing ? (
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={editFormData.execution}
                        onChange={(e) => handleInputChange('execution', e.target.value)}
                        className="w-20 px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    ) : (
                      <span className={studentMarks ? getGradeColor(studentMarks.execution) : 'text-gray-400'}>
                        {studentMarks?.execution || '-'}
                      </span>
                    )}
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-center">
                    {isEditing ? (
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={editFormData.viva}
                        onChange={(e) => handleInputChange('viva', e.target.value)}
                        className="w-20 px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    ) : (
                      <span className={studentMarks ? getGradeColor(studentMarks.viva) : 'text-gray-400'}>
                        {studentMarks?.viva || '-'}
                      </span>
                    )}
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-center font-medium">
                    {isEditing ? (
                      <span className={getGradeColor(calculateTotal())}>
                        {calculateTotal()}
                      </span>
                    ) : (
                      <span className={studentMarks ? getGradeColor(studentMarks.total) : 'text-gray-400'}>
                        {studentMarks?.total || '-'}
                      </span>
                    )}
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-center">
                    {isEditing ? (
                      <span className={`font-bold ${getGradeColor(calculateTotal())}`}>
                        {getGrade(calculateTotal())}
                      </span>
                    ) : (
                      <span className={`font-bold ${studentMarks ? getGradeColor(studentMarks.total) : 'text-gray-400'}`}>
                        {studentMarks ? getGrade(studentMarks.total) : '-'}
                      </span>
                    )}
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    {isEditing ? (
                      <div className="flex items-center justify-end space-x-2">
                        <button
                          onClick={() => handleSave(student.id)}
                          disabled={saving}
                          className="text-green-600 hover:text-green-900 disabled:opacity-50"
                        >
                          <Save size={16} />
                        </button>
                        <button
                          onClick={handleCancel}
                          className="text-red-600 hover:text-red-900"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => studentMarks && handleEdit(studentMarks)}
                        className="text-blue-600 hover:text-blue-900"
                      >
                        <Edit2 size={16} />
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {students.length === 0 && (
          <div className="text-center py-8">
            <Users className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No students found</h3>
            <p className="mt-1 text-sm text-gray-500">
              Add students first to manage their marks
            </p>
          </div>
        )}
      </div>

      {/* Grade Legend */}
      <div className="card bg-gray-50">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Grade System</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span className="text-sm text-gray-700">A: 80-100</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-blue-500 rounded"></div>
            <span className="text-sm text-gray-700">B: 60-79</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-yellow-500 rounded"></div>
            <span className="text-sm text-gray-700">C: 40-59</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-red-500 rounded"></div>
            <span className="text-sm text-gray-700">D: 0-39</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarksPage;
