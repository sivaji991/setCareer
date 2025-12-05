// import  { useContext, useEffect, useState } from "react";
// import { Link, useParams } from "react-router-dom";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import { Context } from "../../main";
// const JobDetails = () => {
//   const { id } = useParams();
//   const [job, setJob] = useState({});
//   const navigateTo = useNavigate();

//   const { isAuthorized, user } = useContext(Context);

//   useEffect(() => {
//     axios
//       .get(`http://localhost:4000/api/v1/job/${id}`, {
//         withCredentials: true,
//       })
//       .then((res) => {
//         setJob(res.data.job);
//       })
//       .catch((error) => {
//         navigateTo("/notfound",error);
//       });
//   }, []);

//   if (!isAuthorized) {
//     navigateTo("/login");
//   }

//   return (
//     <section className="jobDetail page">
//       <div className="container">
//         <h3>Job Details</h3>
//         <div className="banner">
//           <p>
//             Title: <span> {job.title}</span>
//           </p>
//           <p>
//             Category: <span>{job.category}</span>
//           </p>
//           <p>
//             Country: <span>{job.country}</span>
//           </p>
//           <p>
//             City: <span>{job.city}</span>
//           </p>
//           <p>
//             Location: <span>{job.location}</span>
//           </p>
//           <p>
//             Description: <span>{job.description}</span>
//           </p>
//           <p>
//             Job Posted On: <span>{job.jobPostedOn}</span>
//           </p>
//           <p>
//             Salary:{" "}
//             {job.fixedSalary ? (
//               <span>{job.fixedSalary}</span>
//             ) : (
//               <span>
//                 {job.salaryFrom} - {job.salaryTo}
//               </span>
//             )}
//           </p>
//           {user && user.role === "Employer" ? (
//             <></>
//           ) : (
//             <Link to={`/application/${job._id}`}>Apply Now</Link>
//           )}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default JobDetails;


// import { useContext, useEffect, useState } from "react";
// import { Link, useParams, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { Context } from "../../main";

// const JobDetails = () => {
//   const { id } = useParams();
//   const [job, setJob] = useState({});
//   const navigateTo = useNavigate();
//   const { isAuthorized, user } = useContext(Context);

//   useEffect(() => {
//     axios
//       .get(`http://localhost:4000/api/v1/job/${id}`, {
//         withCredentials: true,
//       })
//       .then((res) => {
//         setJob(res.data.job);
//       })
//       .catch(() => {
//         navigateTo("/notfound");
//       });
//   }, [id, navigateTo]);

//   if (!isAuthorized) {
//     navigateTo("/login");
//   }

//   return (
//     <section className="flex items-center justify-center min-h-screen bg-gray-50 py-10 px-4">
//       <div className="max-w-4xl w-full bg-white shadow-lg rounded-2xl p-8 md:p-12 flex flex-col md:flex-row gap-10">
//         {/* Left side - Job Info */}
//         <div className="flex-1">
//           <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
//             Job <span className="text-green-600">Details</span>
//           </h2>
//           <div className="space-y-4 text-gray-700">
//             <p>
//               <span className="font-semibold text-gray-900">Title:</span>{" "}
//               {job.title}
//             </p>
//             <p>
//               <span className="font-semibold text-gray-900">Category:</span>{" "}
//               {job.category}
//             </p>
//             <p>
//               <span className="font-semibold text-gray-900">Country:</span>{" "}
//               {job.country}
//             </p>
//             <p>
//               <span className="font-semibold text-gray-900">City:</span>{" "}
//               {job.city}
//             </p>
//             <p>
//               <span className="font-semibold text-gray-900">Location:</span>{" "}
//               {job.location}
//             </p>
//             <p>
//               <span className="font-semibold text-gray-900">Description:</span>{" "}
//               {job.description}
//             </p>
//             <p>
//               <span className="font-semibold text-gray-900">Posted On:</span>{" "}
//               {job.jobPostedOn}
//             </p>
//             <p>
//               <span className="font-semibold text-gray-900">Salary:</span>{" "}
//               {job.fixedSalary
//                 ? job.fixedSalary
//                 : `${job.salaryFrom} - ${job.salaryTo}`}
//             </p>
//           </div>

//           {/* Apply Button */}
//           {user && user.role !== "Employer" && (
//             <div className="mt-8">
//               <Link
//                 to={`/application/${job._id}`}
//                 className="inline-block bg-green-600 hover:bg-green-700 text-white font-medium px-6 py-3 rounded-lg shadow-md transition"
//               >
//                 Apply Now
//               </Link>
//             </div>
//           )}
//         </div>

//         {/* Right side - Illustration */}
//         <div className="hidden md:flex items-center justify-center flex-1">
//           <img
//             src="https://undraw.co/illustrations/job-hunt.svg"
//             alt="Job illustration"
//             className="w-80 h-auto"
//           />
//         </div>
//       </div>
//     </section>
//   );
// };

// export default JobDetails;


//-----------

import { useContext, useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Context } from "../../main";
import { 
  FaMapMarkerAlt, 
  FaBriefcase, 
  FaTag, 
  FaCalendar, 
  FaMoneyBillWave,
  FaBuilding,
  FaArrowLeft
} from "react-icons/fa";

const JobDetails = () => {
  const { id } = useParams();
  const [job, setJob] = useState({});
  const [loading, setLoading] = useState(true);
  const navigateTo = useNavigate();
  const { isAuthorized, user } = useContext(Context);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`http://localhost:4000/api/v1/job/${id}`, {
          withCredentials: true,
        });
        setJob(res.data.job);
      } catch (error) {
        navigateTo("/notfound");
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id, navigateTo]);

  if (!isAuthorized) {
    navigateTo("/login");
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading job details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4 sm:px-6 lg:px-8 pt-22">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigateTo(-1)}
          className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 mb-6 transition-colors"
        >
          <FaArrowLeft />
          <span>Back to Jobs</span>
        </button>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-3">
            {/* Main Content */}
            <div className="lg:col-span-2 p-8">
              {/* Header */}
              <div className="mb-8">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                  {job.title}
                </h1>
                <div className="flex flex-wrap gap-3">
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium flex items-center">
                    <FaTag className="mr-1" />
                    {job.category}
                  </span>
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium flex items-center">
                    <FaBuilding className="mr-1" />
                    {job.company || "Company"}
                  </span>
                </div>
              </div>

              {/* Job Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="space-y-4">
                  <div className="flex items-center text-gray-700">
                    <FaMapMarkerAlt className="mr-4 text-blue-600 w-5" />
                    <div>
                      <p className="font-semibold">Location</p>
                      <p>{job.city}, {job.country}</p>
                    </div>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <FaBriefcase className="mr-4 text-green-600 w-5" />
                    <div>
                      <p className="font-semibold">Category</p>
                      <p>{job.category}</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center text-gray-700">
                    <FaMoneyBillWave className="mr-4 text-purple-600 w-5" />
                    <div>
                      <p className="font-semibold">Salary</p>
                      <p className="text-green-600 font-bold">
                        {job.fixedSalary 
                          ? `$${job.fixedSalary.toLocaleString()}`
                          : `$${job.salaryFrom?.toLocaleString()} - $${job.salaryTo?.toLocaleString()}`
                        }
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <FaCalendar className="mr-4 text-orange-600 w-5" />
                    <div>
                      <p className="font-semibold">Posted On</p>
                      <p>{new Date(job.jobPostedOn).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Job Description</h3>
                <div className="bg-gray-50 rounded-lg p-6">
                  <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                    {job.description}
                  </p>
                </div>
              </div>

              {/* Location */}
              {job.location && (
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Location Details</h3>
                  <div className="bg-gray-50 rounded-lg p-6">
                    <p className="text-gray-700">{job.location}</p>
                  </div>
                </div>
              )}

              {/* Apply Button */}
              {user && user.role !== "Employer" && (
                <div className="mt-8">
                  <Link
                    to={`/application/${job._id}`}
                    className="inline-flex items-center justify-center bg-gradient-to-r from-green-600 to-blue-700 text-white px-8 py-4 rounded-lg font-semibold hover:from-green-700 hover:to-blue-800 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl"
                  >
                    Apply For This Position
                  </Link>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="bg-gray-50 p-8 border-l border-gray-200">
              <div className="sticky top-8">
                <h3 className="text-xl font-bold text-gray-800 mb-6">Job Overview</h3>
                
                {/* Quick Stats */}
                <div className="space-y-4 mb-8">
                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <p className="text-sm text-gray-600">Job Type</p>
                    <p className="font-semibold text-gray-800">Full Time</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <p className="text-sm text-gray-600">Experience Level</p>
                    <p className="font-semibold text-gray-800">Mid Level</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <p className="text-sm text-gray-600">Application Deadline</p>
                    <p className="font-semibold text-gray-800">Open until filled</p>
                  </div>
                </div>

                {/* Share Job */}
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <h4 className="font-semibold text-gray-800 mb-4">Share This Job</h4>
                  <div className="flex space-x-3">
                    <button className="flex-1 bg-blue-600 text-white py-2 px-3 rounded text-sm hover:bg-blue-700 transition-colors">
                      LinkedIn
                    </button>
                    <button className="flex-1 bg-gray-800 text-white py-2 px-3 rounded text-sm hover:bg-gray-900 transition-colors">
                      Copy Link
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;

