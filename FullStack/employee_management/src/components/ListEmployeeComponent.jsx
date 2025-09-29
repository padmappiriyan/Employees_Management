import React from 'react';
import { FaUser, FaEnvelope, FaIdBadge, FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import { useState, useEffect } from 'react';
import { listEmployees,deleteEmployee } from '../services/EmployeeService';
import { useNavigate } from 'react-router-dom';

const ListEmployeeComponent = () => {
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();

 const fetchEmployees = async () => {
      try {
        const response = await listEmployees();
        console.log(response.data);
        setEmployees(response.data);
      } catch (error) {
        console.log(error);
      }
    }

  useEffect(() => {
   fetchEmployees();
  }, [])

  const handleAddEmployee = () => {
    navigate("/add-employee")
    console.log('Add Employee clicked');
  }

  const handleUpdateEmployee = (id) => {
    navigate(`/update-employee/${id}`);
    console.log('Update employee with id:', id);
  }

  const handleDeleteEmployee = async(id) => {
    const response=await deleteEmployee(id);
    console.log(response);
    console.log('Delete employee with id:', id);
    fetchEmployees();
  }

  return (
    <div className="container mx-auto p-6">
      <div className="bg-white rounded-lg shadow-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center">
              <FaUser className="mr-3 text-blue-600" />
              Employee List
            </h2>
            <button
              onClick={handleAddEmployee}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center space-x-2 transition-colors duration-300 shadow-md hover:shadow-lg"
            >
              <FaPlus />
              <span>Add Employee</span>
            </button>
          </div>
        </div>
        
        <div className="p-6">
          <div className="grid gap-4">
            {employees.map((employee) => (
              <div
                key={employee.id}
                className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow duration-300"
              >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                  <div className="flex items-center">
                    <FaIdBadge className="text-blue-500 mr-2" />
                    <div>
                      <p className="text-sm text-gray-600">Employee ID</p>
                      <p className="font-semibold text-gray-800">{employee.id}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <FaUser className="text-green-500 mr-2" />
                    <div>
                      <p className="text-sm text-gray-600">Full Name</p>
                      <p className="font-semibold text-gray-800">
                        {employee.firstName} {employee.lastName}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <FaEnvelope className="text-purple-500 mr-2" />
                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <p className="font-semibold text-gray-800">{employee.email}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-end space-x-2">
                    <button
                      onClick={() => handleUpdateEmployee(employee.id)}
                      className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg flex items-center space-x-2 transition-colors duration-300 shadow-md hover:shadow-lg"
                    >
                      <FaEdit />
                      <span>Update</span>
                    </button>
                    <button
                      onClick={() => handleDeleteEmployee(employee.id)}
                      className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg flex items-center space-x-2 transition-colors duration-300 shadow-md hover:shadow-lg"
                    >
                      <FaTrash />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
          <p className="text-sm text-gray-600">
            Total Employees: <span className="font-semibold">{employees.length}</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ListEmployeeComponent;