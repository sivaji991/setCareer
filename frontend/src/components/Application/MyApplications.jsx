// import { useContext, useEffect, useState } from "react";
// import { Context } from "../../main";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { useNavigate } from "react-router-dom";
// import ResumeModal from "./ResumeModal";

// const MyApplications = () => {
//   const { user } = useContext(Context);
//   const [applications, setApplications] = useState([]);
//   const [modalOpen, setModalOpen] = useState(false);
//   const [resumeImageUrl, setResumeImageUrl] = useState("");

//   const { isAuthorized } = useContext(Context);
//   const navigateTo = useNavigate();

//   useEffect(() => {
//     try {
//       if (user && user.role === "Employer") {
//         axios
//           .get("http://localhost:4000/api/v1/application/employer/getall", {
//             withCredentials: true,
//           })
//           .then((res) => {
//             setApplications(res.data.applications);
//           });
//       } else {
//         axios
//           .get("http://localhost:4000/api/v1/application/jobseeker/getall", {
//             withCredentials: true,
//           })
//           .then((res) => {
//             setApplications(res.data.applications);
//           });
//       }
//     } catch (error) {
//       toast.error(error.response.data.message);
//     }
//   }, [isAuthorized]);

//   if (!isAuthorized) {
//     navigateTo("/");
//   }

//   const deleteApplication = (id) => {
//     try {
//       axios
//         .delete(`http://localhost:4000/api/v1/application/delete/${id}`, {
//           withCredentials: true,
//         })
//         .then((res) => {
//           toast.success(res.data.message);
//           setApplications((prevApplication) =>
//             prevApplication.filter((application) => application._id !== id)
//           );
//         });
//     } catch (error) {
//       toast.error(error.response.data.message);
//     }
//   };

//   const openModal = (imageUrl) => {
//     setResumeImageUrl(imageUrl);
//     setModalOpen(true);
//   };

//   const closeModal = () => {
//     setModalOpen(false);
//   };

//   return (
//     <section className="my_applications page">
//       {user && user.role === "Job Seeker" ? (
//         <div className="container">
//           <center>
//           <h1>My Applications</h1>
//           </center>
//           {applications.length <= 0 ? (
//             <>
//               {" "}
//               <center>
//               <h4>No Applications Found</h4></center>{" "}
//             </>
//           ) : (
//             applications.map((element) => {
//               return (
//                 <JobSeekerCard
//                   element={element}
//                   key={element._id}
//                   deleteApplication={deleteApplication}
//                   openModal={openModal}
//                 />
//               );
//             })
//           )}
//         </div>
//       ) : (
//         <div className="container">
//           <center>
//           <h1>Applications From Job Seekers</h1>
//           </center>
//           {applications.length <= 0 ? (
//             <>
//             <center>
//               <h4>No Applications Found</h4>
//               </center>
//             </>
//           ) : (
//             applications.map((element) => {
//               return (
//                 <EmployerCard
//                   element={element}
//                   key={element._id}
//                   openModal={openModal}
//                 />
//               );
//             })
//           )}
//         </div>
//       )}
//       {modalOpen && (
//         <ResumeModal imageUrl={resumeImageUrl} onClose={closeModal} />
//       )}
//     </section>
//   );
// };

// export default MyApplications;

// const JobSeekerCard = ({ element, deleteApplication, openModal }) => {
//   return (
//     <>
//       <div className="job_seeker_card">
//         <div className="detail">
//           <p>
//             <span>Name:</span> {element.name}
//           </p>
//           <p>
//             <span>Email:</span> {element.email}
//           </p>
//           <p>
//             <span>Phone:</span> {element.phone}
//           </p>
//           <p>
//             <span>Address:</span> {element.address}
//           </p>
//           <p>
//             <span>CoverLetter:</span> {element.coverLetter}
//           </p>
//         </div>
//         <div className="resume">
//           <img
//             src={element.resume.url}
//             alt="resume"
//             onClick={() => openModal(element.resume.url)}
//           />
//         </div>
//         <div className="btn_area">
//           <button onClick={() => deleteApplication(element._id)}>
//             Delete Application
//           </button>
//         </div>
//       </div>
//     </>
//   );
// };

// const EmployerCard = ({ element, openModal }) => {
//   return (
//     <>
//       <div className="job_seeker_card">
//         <div className="detail">
//           <p>
//             <span>Name:</span> {element.name}
//           </p>
//           <p>
//             <span>Email:</span> {element.email}
//           </p>
//           <p>
//             <span>Phone:</span> {element.phone}
//           </p>
//           <p>
//             <span>Address:</span> {element.address}
//           </p>
//           <p>
//             <span>CoverLetter:</span> {element.coverLetter}
//           </p>
//         </div>
//         <div className="resume">
//           <img
//             src={element.resume.url}
//             alt="resume"
//             onClick={() => openModal(element.resume.url)}
//           />
//         </div>
//       </div>
//     </>
//   );
// };


// import { useContext, useEffect, useState } from "react";
// import { Context } from "../../main";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { useNavigate } from "react-router-dom";
// import ResumeModal from "./ResumeModal";
// import PropTypes from "prop-types";

// const MyApplications = () => {
//   const { user, isAuthorized } = useContext(Context);
//   const [applications, setApplications] = useState([]);
//   const [modalOpen, setModalOpen] = useState(false);
//   const [resumeImageUrl, setResumeImageUrl] = useState("");
//   const navigateTo = useNavigate();

//   useEffect(() => {
//     try {
//       if (user && user.role === "Employer") {
//         axios
//           .get("http://localhost:4000/api/v1/application/employer/getall", {
//             withCredentials: true,
//           })
//           .then((res) => setApplications(res.data.applications));
//       } else if (user) {
//         axios
//           .get("http://localhost:4000/api/v1/application/jobseeker/getall", {
//             withCredentials: true,
//           })
//           .then((res) => setApplications(res.data.applications));
//       }
//     } catch (error) {
//       toast.error(error.response?.data?.message || "Something went wrong");
//     }
//   }, [user, isAuthorized]); // ✅ include user as dependency

//   if (!isAuthorized) {
//     navigateTo("/");
//   }

//   const deleteApplication = (id) => {
//     try {
//       axios
//         .delete(`http://localhost:4000/api/v1/application/delete/${id}`, {
//           withCredentials: true,
//         })
//         .then((res) => {
//           toast.success(res.data.message);
//           setApplications((prev) =>
//             prev.filter((application) => application._id !== id)
//           );
//         });
//     } catch (error) {
//       toast.error(error.response?.data?.message || "Delete failed");
//     }
//   };

//   const openModal = (imageUrl) => {
//     setResumeImageUrl(imageUrl);
//     setModalOpen(true);
//   };

//   const closeModal = () => setModalOpen(false);

//   return (
//     <section className="my_applications page">
//       {user && user.role === "Job Seeker" ? (
//         <div className="container">
//           <center>
//             <h1>My Applications</h1>
//           </center>
//           {applications.length <= 0 ? (
//             <center>
//               <h4>No Applications Found</h4>
//             </center>
//           ) : (
//             applications.map((element) => (
//               <JobSeekerCard
//                 element={element}
//                 key={element._id}
//                 deleteApplication={deleteApplication}
//                 openModal={openModal}
//               />
//             ))
//           )}
//         </div>
//       ) : (
//         <div className="container">
//           <center>
//             <h1>Applications From Job Seekers</h1>
//           </center>
//           {applications.length <= 0 ? (
//             <center>
//               <h4>No Applications Found</h4>
//             </center>
//           ) : (
//             applications.map((element) => (
//               <EmployerCard
//                 element={element}
//                 key={element._id}
//                 openModal={openModal}
//               />
//             ))
//           )}
//         </div>
//       )}
//       {modalOpen && (
//         <ResumeModal imageUrl={resumeImageUrl} onClose={closeModal} />
//       )}
//     </section>
//   );
// };

// export default MyApplications;

// // =======================
// // JobSeekerCard Component
// // =======================
// const JobSeekerCard = ({ element, deleteApplication, openModal }) => (
//   <div className="job_seeker_card">
//     <div className="detail">
//       <p>
//         <span>Name:</span> {element.name}
//       </p>
//       <p>
//         <span>Email:</span> {element.email}
//       </p>
//       <p>
//         <span>Phone:</span> {element.phone}
//       </p>
//       <p>
//         <span>Address:</span> {element.address}
//       </p>
//       <p>
//         <span>CoverLetter:</span> {element.coverLetter}
//       </p>
//     </div>
//     <div className="resume">
//       <img
//         src={element.resume?.url}
//         alt="resume"
//         onClick={() => openModal(element.resume?.url)}
//       />
//     </div>
//     <div className="btn_area">
//       <button onClick={() => deleteApplication(element._id)}>
//         Delete Application
//       </button>
//     </div>
//   </div>
// );

// JobSeekerCard.propTypes = {
//   element: PropTypes.shape({
//     _id: PropTypes.string.isRequired,
//     name: PropTypes.string.isRequired,
//     email: PropTypes.string.isRequired,
//     phone: PropTypes.string,
//     address: PropTypes.string,
//     coverLetter: PropTypes.string,
//     resume: PropTypes.shape({
//       url: PropTypes.string,
//     }),
//   }).isRequired,
//   deleteApplication: PropTypes.func.isRequired,
//   openModal: PropTypes.func.isRequired,
// };

// // =======================
// // EmployerCard Component
// // =======================
// const EmployerCard = ({ element, openModal }) => (
//   <div className="job_seeker_card">
//     <div className="detail">
//       <p>
//         <span>Name:</span> {element.name}
//       </p>
//       <p>
//         <span>Email:</span> {element.email}
//       </p>
//       <p>
//         <span>Phone:</span> {element.phone}
//       </p>
//       <p>
//         <span>Address:</span> {element.address}
//       </p>
//       <p>
//         <span>CoverLetter:</span> {element.coverLetter}
//       </p>
//     </div>
//     <div className="resume">
//       <img
//         src={element.resume?.url}
//         alt="resume"
//         onClick={() => openModal(element.resume?.url)}
//       />
//     </div>
//   </div>
// );

// EmployerCard.propTypes = {
//   element: PropTypes.shape({
//     _id: PropTypes.string.isRequired,
//     name: PropTypes.string.isRequired,
//     email: PropTypes.string.isRequired,
//     phone: PropTypes.string,
//     address: PropTypes.string,
//     coverLetter: PropTypes.string,
//     resume: PropTypes.shape({
//       url: PropTypes.string,
//     }),
//   }).isRequired,
//   openModal: PropTypes.func.isRequired,
// };


//-----------------


//-------------
import { useContext, useEffect, useState } from "react";
import { Context } from "../../main";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import ResumeModal from "./ResumeModal";
import PropTypes from "prop-types";
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaFileAlt, FaTrash, FaEye, FaBriefcase, FaCalendar } from "react-icons/fa";

const MyApplications = () => {
  const { user, isAuthorized } = useContext(Context);
  const [applications, setApplications] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [resumeImageUrl, setResumeImageUrl] = useState("");
  const [loading, setLoading] = useState(true);
  const navigateTo = useNavigate();

  // Fix: Move navigation to useEffect
  useEffect(() => {
    if (!isAuthorized) {
      navigateTo("/");
      return;
    }
  }, [isAuthorized, navigateTo]);

  useEffect(() => {
    const fetchApplications = async () => {
      // Don't fetch if not authorized
      if (!isAuthorized) return;
      
      try {
        setLoading(true);
        if (user && user.role === "Employer") {
          const res = await axios.get(
            "http://localhost:4000/api/v1/application/employer/getall",
            { withCredentials: true }
          );
          setApplications(res.data.applications);
        } else if (user) {
          const res = await axios.get(
            "http://localhost:4000/api/v1/application/jobseeker/getall",
            { withCredentials: true }
          );
          setApplications(res.data.applications);
        }
      } catch (error) {
        toast.error(error.response?.data?.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, [user, isAuthorized]);

  // Remove the direct navigation call from here
  // if (!isAuthorized) {
  //   navigateTo("/");
  // }

  const deleteApplication = async (id) => {
    try {
      const res = await axios.delete(
        `http://localhost:4000/api/v1/application/delete/${id}`,
        { withCredentials: true }
      );
      toast.success(res.data.message);
      setApplications((prev) =>
        prev.filter((application) => application._id !== id)
      );
    } catch (error) {
      toast.error(error.response?.data?.message || "Delete failed");
    }
  };

  const openModal = (imageUrl) => {
    setResumeImageUrl(imageUrl);
    setModalOpen(true);
  };

  const closeModal = () => setModalOpen(false);

  // Return null if not authorized (will redirect via useEffect)
  if (!isAuthorized) {
    return null;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading applications...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 pt-25">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            {user?.role === "Job Seeker" ? "My Applications" : "Applications From Job Seekers"}
          </h1>
          <p className="text-lg text-gray-600">
            {user?.role === "Job Seeker" 
              ? "Track all your job applications in one place" 
              : "Review applications from talented candidates"
            }
          </p>
        </div>

        {/* Applications List */}
        {applications.length <= 0 ? (
          <div className="text-center py-16">
            <div className="bg-white rounded-2xl shadow-lg p-12 max-w-md mx-auto">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaFileAlt className="text-3xl text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-700 mb-4">
                No Applications Found
              </h3>
              <p className="text-gray-600 mb-6">
                {user?.role === "Job Seeker" 
                  ? "You haven't applied to any jobs yet. Start exploring opportunities!" 
                  : "No job applications have been submitted yet."
                }
              </p>
              {user?.role === "Job Seeker" && (
                <button 
                  onClick={() => navigateTo("/job/getall")}
                  className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-800 transition-all duration-300"
                >
                  Browse Jobs
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {applications.map((element) => (
              user?.role === "Job Seeker" ? (
                <JobSeekerCard
                  element={element}
                  key={element._id}
                  deleteApplication={deleteApplication}
                  openModal={openModal}
                />
              ) : (
                <EmployerCard
                  element={element}
                  key={element._id}
                  openModal={openModal}
                />
              )
            ))}
          </div>
        )}

        {modalOpen && (
          <ResumeModal imageUrl={resumeImageUrl} onClose={closeModal} />
        )}
      </div>
    </div>
  );
};

export default MyApplications;

// =======================
// JobSeekerCard Component
// =======================
const JobSeekerCard = ({ element, deleteApplication, openModal }) => (
  <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 overflow-hidden">
    <div className="p-6">
      {/* Application Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">
            {element.jobId?.title || "Job Application"}
          </h3>
          {element.jobId?.company && (
            <p className="text-gray-600 flex items-center">
              <FaBriefcase className="mr-2 text-blue-600" />
              {element.jobId.company}
            </p>
          )}
        </div>
        {element.createdAt && (
          <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full flex items-center">
            <FaCalendar className="mr-1" />
            {new Date(element.createdAt).toLocaleDateString()}
          </span>
        )}
      </div>

      {/* Applicant Details */}
      <div className="space-y-3 mb-4">
        <div className="flex items-center text-gray-700">
          <FaUser className="mr-3 text-blue-600 w-4" />
          <span className="font-medium">Name:</span>
          <span className="ml-2">{element.name}</span>
        </div>
        <div className="flex items-center text-gray-700">
          <FaEnvelope className="mr-3 text-blue-600 w-4" />
          <span className="font-medium">Email:</span>
          <span className="ml-2">{element.email}</span>
        </div>
        <div className="flex items-center text-gray-700">
          <FaPhone className="mr-3 text-blue-600 w-4" />
          <span className="font-medium">Phone:</span>
          <span className="ml-2">{element.phone}</span>
        </div>
        <div className="flex items-start text-gray-700">
          <FaMapMarkerAlt className="mr-3 text-blue-600 w-4 mt-1" />
          <div>
            <span className="font-medium">Address:</span>
            <p className="ml-2">{element.address}</p>
          </div>
        </div>
      </div>

      {/* Cover Letter */}
      <div className="mb-4">
        <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
          <FaFileAlt className="mr-2 text-blue-600" />
          Cover Letter
        </h4>
        <p className="text-gray-600 text-sm bg-gray-50 p-3 rounded-lg max-h-24 overflow-y-auto">
          {element.coverLetter}
        </p>
      </div>

      {/* Resume Preview */}
      <div className="mb-4">
        <h4 className="font-semibold text-gray-800 mb-2">Resume</h4>
        <div 
          className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center cursor-pointer hover:border-blue-400 transition-colors"
          onClick={() => openModal(element.resume?.url)}
        >
          <FaEye className="text-2xl text-gray-400 mx-auto mb-2" />
          <p className="text-sm text-gray-600">Click to view resume</p>
        </div>
      </div>

      {/* Action Button */}
      <button 
        onClick={() => deleteApplication(element._id)}
        className="w-full bg-red-500 text-white py-2 px-4 rounded-lg font-semibold hover:bg-red-600 transition-all duration-300 flex items-center justify-center space-x-2"
      >
        <FaTrash />
        <span>Delete Application</span>
      </button>
    </div>
  </div>
);

JobSeekerCard.propTypes = {
  element: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    email: PropTypes.string.isRequired,
    phone: PropTypes.string,
    address: PropTypes.string,
    coverLetter: PropTypes.string,
    resume: PropTypes.shape({
      url: PropTypes.string,
    }),
    jobId: PropTypes.shape({
      title: PropTypes.string,
      company: PropTypes.string,
    }),
    createdAt: PropTypes.string,
  }).isRequired,
  deleteApplication: PropTypes.func.isRequired,
  openModal: PropTypes.func.isRequired,
};

// =======================
// EmployerCard Component
// =======================
const EmployerCard = ({ element, openModal }) => (
  <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 overflow-hidden">
    <div className="p-6">
      {/* Application Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-800">Application Details</h3>
        {element.createdAt && (
          <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
            {new Date(element.createdAt).toLocaleDateString()}
          </span>
        )}
      </div>

      {/* Applicant Details */}
      <div className="space-y-3 mb-4">
        <div className="flex items-center text-gray-700">
          <FaUser className="mr-3 text-green-600 w-4" />
          <span className="font-medium">Name:</span>
          <span className="ml-2">{element.name}</span>
        </div>
        <div className="flex items-center text-gray-700">
          <FaEnvelope className="mr-3 text-green-600 w-4" />
          <span className="font-medium">Email:</span>
          <span className="ml-2">{element.email}</span>
        </div>
        <div className="flex items-center text-gray-700">
          <FaPhone className="mr-3 text-green-600 w-4" />
          <span className="font-medium">Phone:</span>
          <span className="ml-2">{element.phone}</span>
        </div>
        <div className="flex items-start text-gray-700">
          <FaMapMarkerAlt className="mr-3 text-green-600 w-4 mt-1" />
          <div>
            <span className="font-medium">Address:</span>
            <p className="ml-2">{element.address}</p>
          </div>
        </div>
      </div>

      {/* Cover Letter */}
      <div className="mb-4">
        <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
          <FaFileAlt className="mr-2 text-green-600" />
          Cover Letter
        </h4>
        <p className="text-gray-600 text-sm bg-gray-50 p-3 rounded-lg max-h-24 overflow-y-auto">
          {element.coverLetter}
        </p>
      </div>

      {/* Resume Preview */}
      <div className="mb-4">
        <h4 className="font-semibold text-gray-800 mb-2">Resume</h4>
        <div 
          className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center cursor-pointer hover:border-green-400 transition-colors"
          onClick={() => openModal(element.resume?.url)}
        >
          <FaEye className="text-2xl text-gray-400 mx-auto mb-2" />
          <p className="text-sm text-gray-600">Click to view resume</p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3">
        <button className="bg-green-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-green-700 transition-all duration-300">
          Contact
        </button>
        <button className="bg-blue-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-300">
          Schedule Interview
        </button>
      </div>
    </div>
  </div>
);

EmployerCard.propTypes = {
  element: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    email: PropTypes.string.isRequired,
    phone: PropTypes.string,
    address: PropTypes.string,
    coverLetter: PropTypes.string,
    resume: PropTypes.shape({
      url: PropTypes.string,
    }),
    createdAt: PropTypes.string,
  }).isRequired,
  openModal: PropTypes.func.isRequired,
};


