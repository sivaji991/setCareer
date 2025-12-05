// import axios from "axios";
// import  { useContext, useEffect, useState } from "react";
// import toast from "react-hot-toast";
// import { FaCheck } from "react-icons/fa6";
// import { RxCross2 } from "react-icons/rx";
// import { Context } from "../../main";
// import { useNavigate } from "react-router-dom";

// const MyJobs = () => {
//   const [myJobs, setMyJobs] = useState([]);
//   const [editingMode, setEditingMode] = useState(null);
//   const { isAuthorized, user } = useContext(Context);

//   const navigateTo = useNavigate();
//   //Fetching all jobs
//   useEffect(() => {
//     const fetchJobs = async () => {
//       try {
//         const { data } = await axios.get(
//           "http://localhost:4000/api/v1/job/getmyjobs",
//           { withCredentials: true }
//         );
//         setMyJobs(data.myJobs);
//       } catch (error) {
//         toast.error(error.response.data.message);
//         setMyJobs([]);
//       }
//     };
//     fetchJobs();
//   }, []);
//   if (!isAuthorized || (user && user.role !== "Employer")) {
//     navigateTo("/");
//   }

//   //Function For Enabling Editing Mode
//   const handleEnableEdit = (jobId) => {
//     //Here We Are Giving Id in setEditingMode because We want to enable only that job whose ID has been send.
//     setEditingMode(jobId);
//   };

//   //Function For Disabling Editing Mode
//   const handleDisableEdit = () => {
//     setEditingMode(null);
//   };

//   //Function For Updating The Job
//   const handleUpdateJob = async (jobId) => {
//     const updatedJob = myJobs.find((job) => job._id === jobId);
//     await axios
//       .put(`http://localhost:4000/api/v1/job/update/${jobId}`, updatedJob, {
//         withCredentials: true,
//       })
//       .then((res) => {
//         toast.success(res.data.message);
//         setEditingMode(null);
//       })
//       .catch((error) => {
//         toast.error(error.response.data.message);
//       });
//   };

//   //Function For Deleting Job
//   const handleDeleteJob = async (jobId) => {
//     await axios
//       .delete(`http://localhost:4000/api/v1/job/delete/${jobId}`, {
//         withCredentials: true,
//       })
//       .then((res) => {
//         toast.success(res.data.message);
//         setMyJobs((prevJobs) => prevJobs.filter((job) => job._id !== jobId));
//       })
//       .catch((error) => {
//         toast.error(error.response.data.message);
//       });
//   };

//   const handleInputChange = (jobId, field, value) => {
//     // Update the job object in the jobs state with the new value
//     setMyJobs((prevJobs) =>
//       prevJobs.map((job) =>
//         job._id === jobId ? { ...job, [field]: value } : job
//       )
//     );
//   };

//   return (
//     <>
//       <div className="myJobs page">
//         <div className="container">
//           <h1>Your Posted Jobs</h1>
//           {myJobs.length > 0 ? (
//             <>
//               <div className="banner">
//                 {myJobs.map((element) => (
//                   <div className="card" key={element._id}>
//                     <div className="content">
//                       <div className="short_fields">
//                         <div>
//                           <span>Title:</span>
//                           <input
//                             type="text"
//                             disabled={
//                               editingMode !== element._id ? true : false
//                             }
//                             value={element.title}
//                             onChange={(e) =>
//                               handleInputChange(
//                                 element._id,
//                                 "title",
//                                 e.target.value
//                               )
//                             }
//                           />
//                         </div>
//                         <div>
//                           {" "}
//                           <span>Country:</span>
//                           <input
//                             type="text"
//                             disabled={
//                               editingMode !== element._id ? true : false
//                             }
//                             value={element.country}
//                             onChange={(e) =>
//                               handleInputChange(
//                                 element._id,
//                                 "country",
//                                 e.target.value
//                               )
//                             }
//                           />
//                         </div>
//                         <div>
//                           <span>City:</span>
//                           <input
//                             type="text"
//                             disabled={
//                               editingMode !== element._id ? true : false
//                             }
//                             value={element.city}
//                             onChange={(e) =>
//                               handleInputChange(
//                                 element._id,
//                                 "city",
//                                 e.target.value
//                               )
//                             }
//                           />
//                         </div>
//                         <div>
//                           <span>Category:</span>
//                           <select
//                             value={element.category}
//                             onChange={(e) =>
//                               handleInputChange(
//                                 element._id,
//                                 "category",
//                                 e.target.value
//                               )
//                             }
//                             disabled={
//                               editingMode !== element._id ? true : false
//                             }
//                           >
//                             <option value="Graphics & Design">
//                               Graphics & Design
//                             </option>
//                             <option value="Mobile App Development">
//                               Mobile App Development
//                             </option>
//                             <option value="Frontend Web Development">
//                               Frontend Web Development
//                             </option>
//                             <option value="MERN Stack Development">
//                               MERN STACK Development
//                             </option>
//                             <option value="Account & Finance">
//                               Account & Finance
//                             </option>
//                             <option value="Artificial Intelligence">
//                               Artificial Intelligence
//                             </option>
//                             <option value="Video Animation">
//                               Video Animation
//                             </option>
//                             <option value="MEAN Stack Development">
//                               MEAN STACK Development
//                             </option>
//                             <option value="MEVN Stack Development">
//                               MEVN STACK Development
//                             </option>
//                             <option value="Data Entry Operator">
//                               Data Entry Operator
//                             </option>
//                           </select>
//                         </div>
//                         <div>
//                           <span>
//                             Salary:{" "}
//                             {element.fixedSalary ? (
//                               <input
//                                 type="number"
//                                 disabled={
//                                   editingMode !== element._id ? true : false
//                                 }
//                                 value={element.fixedSalary}
//                                 onChange={(e) =>
//                                   handleInputChange(
//                                     element._id,
//                                     "fixedSalary",
//                                     e.target.value
//                                   )
//                                 }
//                               />
//                             ) : (
//                               <div>
//                                 <input
//                                   type="number"
//                                   disabled={
//                                     editingMode !== element._id ? true : false
//                                   }
//                                   value={element.salaryFrom}
//                                   onChange={(e) =>
//                                     handleInputChange(
//                                       element._id,
//                                       "salaryFrom",
//                                       e.target.value
//                                     )
//                                   }
//                                 />
//                                 <input
//                                   type="number"
//                                   disabled={
//                                     editingMode !== element._id ? true : false
//                                   }
//                                   value={element.salaryTo}
//                                   onChange={(e) =>
//                                     handleInputChange(
//                                       element._id,
//                                       "salaryTo",
//                                       e.target.value
//                                     )
//                                   }
//                                 />
//                               </div>
//                             )}
//                           </span>
//                         </div>
//                         <div>
//                           {" "}
//                           <span>Expired:</span>
//                           <select
//                             value={element.expired}
//                             onChange={(e) =>
//                               handleInputChange(
//                                 element._id,
//                                 "expired",
//                                 e.target.value
//                               )
//                             }
//                             disabled={
//                               editingMode !== element._id ? true : false
//                             }
//                           >
//                             <option value={true}>TRUE</option>
//                             <option value={false}>FALSE</option>
//                           </select>
//                         </div>
//                       </div>
//                       <div className="long_field">
//                         <div>
//                           <span>Description:</span>{" "}
//                           <textarea
//                             rows={5}
//                             value={element.description}
//                             disabled={
//                               editingMode !== element._id ? true : false
//                             }
//                             onChange={(e) =>
//                               handleInputChange(
//                                 element._id,
//                                 "description",
//                                 e.target.value
//                               )
//                             }
//                           />
//                         </div>
//                         <div>
//                           <span>Location: </span>
//                           <textarea
//                             value={element.location}
//                             rows={5}
//                             disabled={
//                               editingMode !== element._id ? true : false
//                             }
//                             onChange={(e) =>
//                               handleInputChange(
//                                 element._id,
//                                 "location",
//                                 e.target.value
//                               )
//                             }
//                           />
//                         </div>
//                       </div>
//                     </div>
//                     {/* Out Of Content Class */}
//                     <div className="button_wrapper">
//                       <div className="edit_btn_wrapper">
//                         {editingMode === element._id ? (
//                           <>
//                             <button
//                               onClick={() => handleUpdateJob(element._id)}
//                               className="check_btn"
//                             >
//                               <FaCheck />
//                             </button>
//                             <button
//                               onClick={() => handleDisableEdit()}
//                               className="cross_btn"
//                             >
//                               <RxCross2 />
//                             </button>
//                           </>
//                         ) : (
//                           <button
//                             onClick={() => handleEnableEdit(element._id)}
//                             className="edit_btn"
//                           >
//                             Edit
//                           </button>
//                         )}
//                       </div>
//                       <button
//                         onClick={() => handleDeleteJob(element._id)}
//                         className="delete_btn"
//                       >
//                         Delete
//                       </button>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </>
//           ) : (
//             <p>
//               {"You've not posted any job or may be you deleted all of your jobs!"}
//             </p>
//           )}
//         </div>
//       </div>
//     </>
//   );
// };

// export default MyJobs;



//--------------

import axios from "axios";
import { useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FaCheck, FaEdit, FaTrash, FaTimes, FaBriefcase } from "react-icons/fa";
import { Context } from "../../main";
import { useNavigate } from "react-router-dom";

const MyJobs = () => {
  const [myJobs, setMyJobs] = useState([]);
  const [editingMode, setEditingMode] = useState(null);
  const [loading, setLoading] = useState(true);
  const { isAuthorized, user } = useContext(Context);
  const navigateTo = useNavigate();

  // Fetching all jobs
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:4000/api/v1/job/getmyjobs",
          { withCredentials: true }
        );
        setMyJobs(data.myJobs || []);
      } catch (error) {
        toast.error(error.response.data.message);
        setMyJobs([]);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  if (!isAuthorized || (user && user.role !== "Employer")) {
    navigateTo("/");
  }

  // Function For Enabling Editing Mode
  const handleEnableEdit = (jobId) => {
    setEditingMode(jobId);
  };

  // Function For Disabling Editing Mode
  const handleDisableEdit = () => {
    setEditingMode(null);
  };

  // Function For Updating The Job
  const handleUpdateJob = async (jobId) => {
    const updatedJob = myJobs.find((job) => job._id === jobId);
    try {
      const res = await axios.put(
        `http://localhost:4000/api/v1/job/update/${jobId}`,
        updatedJob,
        { withCredentials: true }
      );
      toast.success(res.data.message);
      setEditingMode(null);
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  // Function For Deleting Job
  const handleDeleteJob = async (jobId) => {
    try {
      const res = await axios.delete(
        `http://localhost:4000/api/v1/job/delete/${jobId}`,
        { withCredentials: true }
      );
      toast.success(res.data.message);
      setMyJobs((prevJobs) => prevJobs.filter((job) => job._id !== jobId));
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  const handleInputChange = (jobId, field, value) => {
    setMyJobs((prevJobs) =>
      prevJobs.map((job) =>
        job._id === jobId ? { ...job, [field]: value } : job
      )
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your jobs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 pt-22">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Your <span className="bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">Posted Jobs</span>
          </h1>
          <p className="text-lg text-gray-600">
            Manage and update your job listings
          </p>
        </div>

        {myJobs.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {myJobs.map((element) => (
              <div 
                key={element._id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 overflow-hidden"
              >
                <div className="p-6">
                  {/* Job Header */}
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-800">
                      {element.title}
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      element.expired 
                        ? 'bg-red-100 text-red-700' 
                        : 'bg-green-100 text-green-700'
                    }`}>
                      {element.expired ? 'Expired' : 'Active'}
                    </span>
                  </div>

                  {/* Quick Info */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                      <p className="text-sm text-gray-600">Category</p>
                      <p className="font-semibold text-gray-800">{element.category}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Location</p>
                      <p className="font-semibold text-gray-800">{element.city}, {element.country}</p>
                    </div>
                  </div>

                  {/* Editable Fields */}
                  <div className="space-y-4">
                    {/* Title */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Job Title
                      </label>
                      <input
                        type="text"
                        disabled={editingMode !== element._id}
                        value={element.title}
                        onChange={(e) => handleInputChange(element._id, "title", e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                      />
                    </div>

                    {/* Category */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Category
                      </label>
                      <select
                        value={element.category}
                        onChange={(e) => handleInputChange(element._id, "category", e.target.value)}
                        disabled={editingMode !== element._id}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                      >
                        <option value="Graphics & Design">Graphics & Design</option>
                        <option value="Mobile App Development">Mobile App Development</option>
                        <option value="Frontend Web Development">Frontend Web Development</option>
                        <option value="MERN Stack Development">MERN STACK Development</option>
                        <option value="Account & Finance">Account & Finance</option>
                        <option value="Artificial Intelligence">Artificial Intelligence</option>
                        <option value="Video Animation">Video Animation</option>
                        <option value="MEAN Stack Development">MEAN STACK Development</option>
                        <option value="MEVN Stack Development">MEVN STACK Development</option>
                        <option value="Data Entry Operator">Data Entry Operator</option>
                      </select>
                    </div>

                    {/* Location Fields */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Country
                        </label>
                        <input
                          type="text"
                          disabled={editingMode !== element._id}
                          value={element.country}
                          onChange={(e) => handleInputChange(element._id, "country", e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          City
                        </label>
                        <input
                          type="text"
                          disabled={editingMode !== element._id}
                          value={element.city}
                          onChange={(e) => handleInputChange(element._id, "city", e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                        />
                      </div>
                    </div>

                    {/* Salary */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Salary
                      </label>
                      {element.fixedSalary ? (
                        <input
                          type="number"
                          disabled={editingMode !== element._id}
                          value={element.fixedSalary}
                          onChange={(e) => handleInputChange(element._id, "fixedSalary", e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                          placeholder="Fixed Salary"
                        />
                      ) : (
                        <div className="grid grid-cols-2 gap-4">
                          <input
                            type="number"
                            disabled={editingMode !== element._id}
                            value={element.salaryFrom}
                            onChange={(e) => handleInputChange(element._id, "salaryFrom", e.target.value)}
                            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                            placeholder="From"
                          />
                          <input
                            type="number"
                            disabled={editingMode !== element._id}
                            value={element.salaryTo}
                            onChange={(e) => handleInputChange(element._id, "salaryTo", e.target.value)}
                            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                            placeholder="To"
                          />
                        </div>
                      )}
                    </div>

                    {/* Status */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Job Status
                      </label>
                      <select
                        value={element.expired}
                        onChange={(e) => handleInputChange(element._id, "expired", e.target.value === "true")}
                        disabled={editingMode !== element._id}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                      >
                        <option value={false}>Active</option>
                        <option value={true}>Expired</option>
                      </select>
                    </div>

                    {/* Description */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Description
                      </label>
                      <textarea
                        rows={3}
                        value={element.description}
                        disabled={editingMode !== element._id}
                        onChange={(e) => handleInputChange(element._id, "description", e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed resize-none"
                      />
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex justify-between items-center mt-6 pt-6 border-t border-gray-200">
                    {editingMode === element._id ? (
                      <div className="flex space-x-3">
                        <button
                          onClick={() => handleUpdateJob(element._id)}
                          className="bg-green-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center space-x-2"
                        >
                          <FaCheck />
                          <span>Save</span>
                        </button>
                        <button
                          onClick={handleDisableEdit}
                          className="bg-gray-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-gray-700 transition-colors flex items-center space-x-2"
                        >
                          <FaTimes />
                          <span>Cancel</span>
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleEnableEdit(element._id)}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center space-x-2"
                      >
                        <FaEdit />
                        <span>Edit</span>
                      </button>
                    )}
                    <button
                      onClick={() => handleDeleteJob(element._id)}
                      className="bg-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-700 transition-colors flex items-center space-x-2"
                    >
                      <FaTrash />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="bg-white rounded-2xl shadow-lg p-12 max-w-md mx-auto">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaBriefcase className="text-3xl text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-700 mb-4">
                No Jobs Posted
              </h3>
              <p className="text-gray-600 mb-6">
                {"You haven't posted any jobs yet. Start creating job listings to find talented candidates."}
              </p>
              <button 
                onClick={() => navigateTo("/job/post")}
                className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-800 transition-all duration-300"
              >
                Post Your First Job
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyJobs;

