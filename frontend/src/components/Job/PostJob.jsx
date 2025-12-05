// import  { useContext,  useState } from "react";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { useNavigate } from "react-router-dom";
// import { Context } from "../../main";
// const PostJob = () => {
//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [category, setCategory] = useState("");
//   const [country, setCountry] = useState("");
//   const [city, setCity] = useState("");
//   const [location, setLocation] = useState("");
//   const [salaryFrom, setSalaryFrom] = useState("");
//   const [salaryTo, setSalaryTo] = useState("");
//   const [fixedSalary, setFixedSalary] = useState("");
//   const [salaryType, setSalaryType] = useState("default");

//   const { isAuthorized, user } = useContext(Context);

//   const handleJobPost = async (e) => {
//     e.preventDefault();
//     if (salaryType === "Fixed Salary") {
//       setSalaryFrom("");
//       setSalaryFrom("");
//     } else if (salaryType === "Ranged Salary") {
//       setFixedSalary("");
//     } else {
//       setSalaryFrom("");
//       setSalaryTo("");
//       setFixedSalary("");
//     }
//     await axios
//       .post(
//         "http://localhost:4000/api/v1/job/post",
//         fixedSalary.length >= 4
//           ? {
//               title,
//               description,
//               category,
//               country,
//               city,
//               location,
//               fixedSalary,
//             }
//           : {
//               title,
//               description,
//               category,
//               country,
//               city,
//               location,
//               salaryFrom,
//               salaryTo,
//             },
//         {
//           withCredentials: true,
//           headers: {
//             "Content-Type": "application/json",
//           },
//         }
//       )
//       .then((res) => {
//         toast.success(res.data.message);
//       })
//       .catch((err) => {
//         toast.error(err.response.data.message);
//       });
//   };

//   const navigateTo = useNavigate();
//   if (!isAuthorized || (user && user.role !== "Employer")) {
//     navigateTo("/");
//   }

//   return (
//     <>
//       <div className="job_post page">
//         <div className="container">
//           <h3>POST NEW JOB</h3>
//           <form onSubmit={handleJobPost}>
//             <div className="wrapper">
//               <input
//                 type="text"
//                 value={title}
//                 onChange={(e) => setTitle(e.target.value)}
//                 placeholder="Job Title"
//               />
//               <select
//                 value={category}
//                 onChange={(e) => setCategory(e.target.value)}
//               >
//                 <option value="">Select Category</option>
//                 <option value="Graphics & Design">Graphics & Design</option>
//                 <option value="Mobile App Development">
//                   Mobile App Development
//                 </option>
//                 <option value="Frontend Web Development">
//                   Frontend Web Development
//                 </option>
//                 <option value="Business Development Executive">
//                 Business Development Executive
//                 </option>
//                 <option value="Account & Finance">Account & Finance</option>
//                 <option value="Artificial Intelligence">
//                   Artificial Intelligence
//                 </option>
//                 <option value="Video Animation">Video Animation</option>
//                 <option value="MEAN Stack Development">
//                   MEAN STACK Development
//                 </option>
//                 <option value="MERN Stack Development">
//                   MERN STACK Development
//                 </option>
//                 <option value="Data Entry Operator">Data Entry Operator</option>
//               </select>
//             </div>
//             <div className="wrapper">
//               <input
//                 type="text"
//                 value={country}
//                 onChange={(e) => setCountry(e.target.value)}
//                 placeholder="Country"
//               />
//               <input
//                 type="text"
//                 value={city}
//                 onChange={(e) => setCity(e.target.value)}
//                 placeholder="City"
//               />
//             </div>
//             <input
//               type="text"
//               value={location}
//               onChange={(e) => setLocation(e.target.value)}
//               placeholder="Location"
//               className="location"
//             />
//             <div className="salary_wrapper">
//               <select
//                 value={salaryType}
//                 onChange={(e) => setSalaryType(e.target.value)}
//               >
//                 <option value="default">Select Salary Type</option>
//                 <option value="Fixed Salary">Fixed Salary</option>
//                 <option value="Ranged Salary">Ranged Salary</option>
//               </select>
//               <div>
//                 {salaryType === "default" ? (
//                   <p>Please provide Salary Type *</p>
//                 ) : salaryType === "Fixed Salary" ? (
//                   <input
//                     type="number"
//                     placeholder="Enter Fixed Salary"
//                     value={fixedSalary}
//                     onChange={(e) => setFixedSalary(e.target.value)}
//                   />
//                 ) : (
//                   <div className="ranged_salary">
//                     <input
//                       type="number"
//                       placeholder="Salary From"
//                       value={salaryFrom}
//                       onChange={(e) => setSalaryFrom(e.target.value)}
//                     />
//                     <input
//                       type="number"
//                       placeholder="Salary To"
//                       value={salaryTo}
//                       onChange={(e) => setSalaryTo(e.target.value)}
//                     />
//                   </div>
//                 )}
//               </div>
//             </div>
//             <textarea
//               rows="10"
//               value={description}
//               onChange={(e) => setDescription(e.target.value)}
//               placeholder="Job Description"
//               className="description"
//             />
//             <button type="submit"
//             className="createJob-btn">Create Job</button>
//           </form>
//         </div>
//       </div>
//     </>
//   );
// };

// export default PostJob;


//------------

import { useContext, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { Context } from "../../main";
import { 
  FaBriefcase, 
  FaTag, 
  FaMapMarkerAlt, 
  FaMoneyBillWave, 
  FaFileAlt,
  FaPlus 
} from "react-icons/fa";

const PostJob = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [location, setLocation] = useState("");
  const [salaryFrom, setSalaryFrom] = useState("");
  const [salaryTo, setSalaryTo] = useState("");
  const [fixedSalary, setFixedSalary] = useState("");
  const [salaryType, setSalaryType] = useState("default");
  const [loading, setLoading] = useState(false);

  const { isAuthorized, user } = useContext(Context);
  const navigateTo = useNavigate();

  const handleJobPost = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Validate required fields
    if (!title || !description || !category || !country || !city || !location) {
      toast.error("Please fill in all required fields");
      setLoading(false);
      return;
    }

    if (salaryType === "default") {
      toast.error("Please select a salary type");
      setLoading(false);
      return;
    }

    if (salaryType === "Fixed Salary" && !fixedSalary) {
      toast.error("Please enter fixed salary amount");
      setLoading(false);
      return;
    }

    if (salaryType === "Ranged Salary" && (!salaryFrom || !salaryTo)) {
      toast.error("Please enter both salary range values");
      setLoading(false);
      return;
    }

    // Clear unused salary fields
    const jobData = {
      title,
      description,
      category,
      country,
      city,
      location,
    };

    if (salaryType === "Fixed Salary") {
      jobData.fixedSalary = fixedSalary;
    } else {
      jobData.salaryFrom = salaryFrom;
      jobData.salaryTo = salaryTo;
    }

    try {
      const res = await axios.post(
        "http://localhost:4000/api/v1/job/post",
        jobData,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      toast.success(res.data.message);
      // Reset form
      setTitle("");
      setDescription("");
      setCategory("");
      setCountry("");
      setCity("");
      setLocation("");
      setSalaryFrom("");
      setSalaryTo("");
      setFixedSalary("");
      setSalaryType("default");
    } catch (err) {
      toast.error(err.response.data.message);
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthorized || (user && user.role !== "Employer")) {
    navigateTo("/");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4 sm:px-6 lg:px-8 pt-25">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Post a <span className="bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">New Job</span>
          </h1>
          <p className="text-lg text-gray-600">
            Fill in the details below to create a new job listing
          </p>
        </div>

        {/* Job Post Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form onSubmit={handleJobPost} className="space-y-6">
            {/* Job Title */}
            <div>
              <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                <FaBriefcase className="mr-2 text-blue-600" />
                Job Title *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Senior Frontend Developer"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                required
              />
            </div>

            {/* Category and Location Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Category */}
              <div>
                <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                  <FaTag className="mr-2 text-blue-600" />
                  Category *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  required
                >
                  <option value="">Select Category</option>
                  <option value="Graphics & Design">Graphics & Design</option>
                  <option value="Mobile App Development">Mobile App Development</option>
                  <option value="Frontend Web Development">Frontend Web Development</option>
                  <option value="Business Development Executive">Business Development Executive</option>
                  <option value="Account & Finance">Account & Finance</option>
                  <option value="Artificial Intelligence">Artificial Intelligence</option>
                  <option value="Video Animation">Video Animation</option>
                  <option value="MEAN Stack Development">MEAN STACK Development</option>
                  <option value="MERN Stack Development">MERN STACK Development</option>
                  <option value="Data Entry Operator">Data Entry Operator</option>
                </select>
              </div>

              {/* Country */}
              <div>
                <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                  <FaMapMarkerAlt className="mr-2 text-blue-600" />
                  Country *
                </label>
                <input
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder="e.g. United States"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  required
                />
              </div>
            </div>

            {/* City and Location Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* City */}
              <div>
                <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                  <FaMapMarkerAlt className="mr-2 text-blue-600" />
                  City *
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. New York"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  required
                />
              </div>

              {/* Location */}
              <div>
                <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                  <FaMapMarkerAlt className="mr-2 text-blue-600" />
                  Location *
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Manhattan, NY"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  required
                />
              </div>
            </div>

            {/* Salary Type */}
            <div>
              <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                <FaMoneyBillWave className="mr-2 text-blue-600" />
                Salary Type *
              </label>
              <select
                value={salaryType}
                onChange={(e) => setSalaryType(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                required
              >
                <option value="default">Select Salary Type</option>
                <option value="Fixed Salary">Fixed Salary</option>
                <option value="Ranged Salary">Ranged Salary</option>
              </select>
            </div>

            {/* Salary Input */}
            {salaryType !== "default" && (
              <div>
                <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                  <FaMoneyBillWave className="mr-2 text-blue-600" />
                  {salaryType === "Fixed Salary" ? "Fixed Salary *" : "Salary Range *"}
                </label>
                {salaryType === "Fixed Salary" ? (
                  <input
                    type="number"
                    placeholder="Enter fixed salary amount"
                    value={fixedSalary}
                    onChange={(e) => setFixedSalary(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    required
                  />
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="number"
                      placeholder="Salary from"
                      value={salaryFrom}
                      onChange={(e) => setSalaryFrom(e.target.value)}
                      className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                      required
                    />
                    <input
                      type="number"
                      placeholder="Salary to"
                      value={salaryTo}
                      onChange={(e) => setSalaryTo(e.target.value)}
                      className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                      required
                    />
                  </div>
                )}
              </div>
            )}

            {/* Description */}
            <div>
              <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                <FaFileAlt className="mr-2 text-blue-600" />
                Job Description *
              </label>
              <textarea
                rows="6"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the job responsibilities, requirements, and what you're looking for in a candidate..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
                required
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-4 px-6 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-800 focus:ring-4 focus:ring-blue-200 transition-all duration-300 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-2"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-t-2 border-white border-solid rounded-full animate-spin"></div>
                  <span>Creating Job...</span>
                </>
              ) : (
                <>
                  <FaPlus />
                  <span>Create Job Listing</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Additional Info */}
        <div className="text-center mt-8">
          <p className="text-gray-600 text-sm">
            Your job will be reviewed and visible to job seekers shortly after submission.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PostJob;


