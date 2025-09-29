import React, { useState, useEffect } from "react";
import { FaUser, FaEnvelope, FaSave, FaTimes } from "react-icons/fa";
import { addEmployee,getEmployee,updateEmployee } from "../services/EmployeeService";
import { useNavigate, useParams } from "react-router-dom";

const Employee = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();
  const { id } = useParams();


  const isUpdate = Boolean(id);
  const headingText = isUpdate ? "Update Employee" : "Add Employee";

  
  useEffect(() => {
    if (isUpdate) {
       getElementById();
    }
  }, [id]);

  const validateForm = () => {
    let formErrors = {};
    let isValid = true;

    if (!firstName.trim()) {
      formErrors.firstName = "First name is required";
      isValid = false;
    }
    if (!lastName.trim()) {
      formErrors.lastName = "Last name is required";
      isValid = false;
    }
    if (!email.trim()) {
      formErrors.email = "Email is required";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      formErrors.email = "Invalid email format";
      isValid = false;
    }

    setErrors(formErrors);
    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const employee = { firstName, lastName, email };

    try {
      if (isUpdate) {
        const response= await updateEmployee(id,employee);
        console.log(response.data);
        console.log("Updated Employee:", employee);
        navigate('/employees');

      } else {
        const response = await addEmployee(employee);
        console.log("Saved Employee:", response.data);
      }

      navigate("/employees");
    } catch (error) {
      console.log(error);
    }

    setFirstName("");
    setLastName("");
    setEmail("");
    setErrors({});
  };

  const handleCancel = () => {
    setFirstName("");
    setLastName("");
    setEmail("");
    setErrors({});
    navigate("/employees");
  };

 
  const getElementById = async()=>{
      try{
            const response= await getEmployee(id);
            setFirstName(response.data.firstName);
            setLastName(response.data.lastName);
            setEmail(response.data.email);
      }
      catch(error){
        console.log(error);
      }
  }

  return (
    <div className="container mx-auto p-6">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg">
        <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-blue-800">
          <h2 className="text-2xl font-bold text-white flex items-center">
            <FaUser className="mr-3" />
            {headingText}
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="space-y-6">
           
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <FaUser className="inline mr-2 text-blue-600" />
                First Name
              </label>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Enter first name"
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 transition-all duration-300 outline-none ${
                  errors.firstName
                    ? "border-red-500 focus:ring-red-500"
                    : "border-gray-300 focus:ring-blue-500"
                }`}
              />
              {errors.firstName && (
                <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>
              )}
            </div>

           
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <FaUser className="inline mr-2 text-green-600" />
                Last Name
              </label>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Enter last name"
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 transition-all duration-300 outline-none ${
                  errors.lastName
                    ? "border-red-500 focus:ring-red-500"
                    : "border-gray-300 focus:ring-blue-500"
                }`}
              />
              {errors.lastName && (
                <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>
              )}
            </div>

           
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <FaEnvelope className="inline mr-2 text-purple-600" />
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email address"
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 transition-all duration-300 outline-none ${
                  errors.email
                    ? "border-red-500 focus:ring-red-500"
                    : "border-gray-300 focus:ring-blue-500"
                }`}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>
          </div>

         
          <div className="flex items-center justify-end space-x-4 mt-8">
            <button
              type="button"
              onClick={handleCancel}
              className="bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 px-6 rounded-lg flex items-center space-x-2 transition-colors duration-300 shadow-md hover:shadow-lg"
            >
              <FaTimes />
              <span>Cancel</span>
            </button>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg flex items-center space-x-2 transition-colors duration-300 shadow-md hover:shadow-lg"
            >
              <FaSave />
              <span>{isUpdate ? "Update Employee" : "Save Employee"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Employee;
