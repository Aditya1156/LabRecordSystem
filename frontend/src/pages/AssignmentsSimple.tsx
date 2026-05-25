import React from "react";
import { ClipboardList, Users, Beaker } from "lucide-react";

const Assignments: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Assignments</h1>
        <p className="text-gray-600 mt-1">Manage student experiment assignments</p>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Current Assignments</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center space-x-4">
              <Users className="h-5 w-5 text-blue-600" />
              <div>
                <p className="font-medium">Alice Johnson (CS001)</p>
                <p className="text-sm text-gray-600">Data Structures Lab 1</p>
              </div>
            </div>
            <ClipboardList className="h-5 w-5 text-gray-400" />
          </div>
          
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center space-x-4">
              <Users className="h-5 w-5 text-blue-600" />
              <div>
                <p className="font-medium">Bob Smith (CS002)</p>
                <p className="text-sm text-gray-600">Algorithm Lab 1</p>
              </div>
            </div>
            <ClipboardList className="h-5 w-5 text-gray-400" />
          </div>
          
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center space-x-4">
              <Users className="h-5 w-5 text-blue-600" />
              <div>
                <p className="font-medium">Charlie Brown (CS003)</p>
                <p className="text-sm text-gray-600">Database Lab 1</p>
              </div>
            </div>
            <ClipboardList className="h-5 w-5 text-gray-400" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Generate New Assignments</h2>
        <p className="text-gray-600 mb-4">Randomly assign experiments to students</p>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          Generate Assignments
        </button>
      </div>
    </div>
  );
};

export default Assignments;
