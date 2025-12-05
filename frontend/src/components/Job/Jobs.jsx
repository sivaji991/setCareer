// import  { useContext, useEffect, useState } from "react";
// import axios from "axios";
// import { Link, useNavigate } from "react-router-dom";
// import { Context } from "../../main";

// const Jobs = () => {
//   const [jobs, setJobs] = useState([]);
//   const { isAuthorized } = useContext(Context);
//   const navigateTo = useNavigate();
//   useEffect(() => {
//     try {
//       axios
//         .get("http://localhost:4000/api/v1/job/getall", {
//           withCredentials: true,
//         })
//         .then((res) => {
//           setJobs(res.data);
//         });
//     } catch (error) {
//       console.log(error);
//     }
//   }, []);
//   if (!isAuthorized) {
//     navigateTo("/");
//   }

//   return (
//     <section className="jobs page">
//       <div className="container">
//         <h1>ALL AVAILABLE JOBS</h1>
//         <div className="banner">
//           {jobs.jobs &&
//             jobs.jobs.map((element) => {
//               return (
//                 <div className="card" key={element._id}>
//                   <p>{element.title}</p>
//                   <p>{element.category}</p>
//                   <p>{element.country}</p>
//                   <Link to={`/job/${element._id}`}>Job Details</Link>
//                 </div>
//               );
//             })}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Jobs;


//---------

import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { Context } from "../../main";
import { FaMapMarkerAlt, FaBriefcase, FaTag, FaArrowRight } from "react-icons/fa";

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isAuthorized } = useContext(Context);
  const navigateTo = useNavigate();

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        const res = await axios.get("http://localhost:4000/api/v1/job/getall", {
          withCredentials: true,
        });
        setJobs(res.data.jobs || []);
      } catch (error) {
        console.log(error);
        setJobs([]);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  if (!isAuthorized) {
    navigateTo("/");
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading available jobs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 pt-25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 ">
            Available <span className="bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">Job Opportunities</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover your next career move from our curated list of job opportunities
          </p>
        </div>

        {/* Jobs Grid */}
        {jobs.length === 0 ? (
          <div className="text-center py-16">
            <div className="bg-white rounded-2xl shadow-lg p-12 max-w-md mx-auto">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaBriefcase className="text-3xl text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-700 mb-4">
                No Jobs Available
              </h3>
              <p className="text-gray-600">
                Check back later for new job opportunities
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job) => (
              <div 
                key={job._id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 overflow-hidden group hover:-translate-y-2"
              >
                <div className="p-6">
                  {/* Job Title */}
                  <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors">
                    {job.title}
                  </h3>

                  {/* Job Details */}
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center text-gray-600">
                      <FaTag className="mr-3 text-blue-600 w-4" />
                      <span className="text-sm">{job.category}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <FaMapMarkerAlt className="mr-3 text-green-600 w-4" />
                      <span className="text-sm">{job.country}</span>
                    </div>
                    {job.fixedSalary ? (
                      <div className="flex items-center text-gray-600">
                        <span className="text-sm font-semibold text-green-600">
                          ${job.fixedSalary.toLocaleString()}
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-center text-gray-600">
                        <span className="text-sm font-semibold text-green-600">
                          ${job.salaryFrom?.toLocaleString()} - ${job.salaryTo?.toLocaleString()}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Job Description Preview */}
                  <p className="text-gray-600 text-sm mb-6 line-clamp-3">
                    {job.description}
                  </p>

                  {/* CTA Button */}
                  <Link 
                    to={`/job/${job._id}`}
                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-3 px-4 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-800 transition-all duration-300 flex items-center justify-center space-x-2 group/btn"
                  >
                    <span>View Details</span>
                    <FaArrowRight className="group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Stats */}
        <div className="mt-12 text-center">
          <div className="bg-white rounded-2xl shadow-lg p-6 max-w-2xl mx-auto">
            <p className="text-gray-600">
              Showing <span className="font-bold text-blue-600">{jobs.length}</span> job opportunities
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Jobs;


