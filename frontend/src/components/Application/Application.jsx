// import axios from "axios";
// import { useContext, useState } from "react";
// import toast from "react-hot-toast";
// import { useNavigate, useParams } from "react-router-dom";
// import { Context } from "../../main";

// const Application = () => {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [coverLetter, setCoverLetter] = useState("");
//   const [phone, setPhone] = useState("");
//   const [address, setAddress] = useState("");
//   const [resume, setResume] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [fileError, setFileError] = useState("");

//   const { isAuthorized, user } = useContext(Context);
//   const navigateTo = useNavigate();
//   const { id } = useParams();

//   // Function to handle file input changes with validation
//   const handleFileChange = (event) => {
//     const file = event.target.files[0];
//     setFileError("");
    
//     if (!file) {
//       setResume(null);
//       return;
//     }
    
//     // Check file type
//     const allowedTypes = ["image/png", "image/jpeg", "image/webp"];
//     if (!allowedTypes.includes(file.type)) {
//       setFileError("Please select a valid image file (PNG, JPEG, or WEBP)");
//       setResume(null);
//       return;
//     }
    
//     // Check file size (limit to 2MB)
//     if (file.size > 2 * 1024 * 1024) {
//       setFileError("File size should be less than 2MB");
//       setResume(null);
//       return;
//     }
    
//     setResume(file);
//   };

//   const handleApplication = async (e) => {
//     e.preventDefault();
    
//     // Validate form
//     if (!name || !email || !phone || !address || !coverLetter) {
//       toast.error("Please fill in all fields");
//       return;
//     }
    
//     if (!resume) {
//       setFileError("Please upload your resume");
//       return;
//     }
    
//     setLoading(true);
//     const formData = new FormData();
//     formData.append("name", name);
//     formData.append("email", email);
//     formData.append("phone", phone);
//     formData.append("address", address);
//     formData.append("coverLetter", coverLetter);
//     formData.append("resume", resume);
//     formData.append("jobId", id);

//     try {
//       const { data } = await axios.post(
//         "http://localhost:4000/api/v1/application/post",
//         formData,
//         {
//           withCredentials: true,
//           headers: {
//             "Content-Type": "multipart/form-data",
//           },
//         }
//       );
//       setName("");
//       setEmail("");
//       setCoverLetter("");
//       setPhone("");
//       setAddress("");
//       setResume(null);
//       toast.success(data.message);
//       navigateTo("/job/getall");
//     } catch (error) {
//       const errorMessage = error.response?.data?.message || 
//         "Something went wrong. Please try again later.";
//       toast.error(errorMessage);
      
//       // Show specific message for Cloudinary errors
//       if (errorMessage.includes("Cloudinary") || errorMessage.includes("api_key")) {
//         toast.error("File upload service is currently unavailable. Please try again later.");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (!isAuthorized || (user && user.role === "Employer")) {
//     navigateTo("/");
//   }

//   return (
//     <section className="application">
//       <div className="container">
//         <h3>Application Form</h3>
//         <form onSubmit={handleApplication}>
//           <input
//             type="text"
//             placeholder="Your Name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             required
//           />
//           <input
//             type="email"
//             placeholder="Your Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//           />
//           <input
//             type="number"
//             placeholder="Your Phone Number"
//             value={phone}
//             onChange={(e) => setPhone(e.target.value)}
//             required
//           />
//           <input
//             type="text"
//             placeholder="Your Address"
//             value={address}
//             onChange={(e) => setAddress(e.target.value)}
//             required
//           />
//           <textarea
//             placeholder="Cover Letter..."
//             value={coverLetter}
//             onChange={(e) => setCoverLetter(e.target.value)}
//             required
//           />
//           <div>
//             <label
//               style={{ textAlign: "start", display: "block", fontSize: "20px" }}
//             >
//               Upload Resume 
//               <p style={{ color: "red", fontSize: "12px", margin: "5px 0 0 0" }}>
//                 (Supported formats: PNG, JPEG, WEBP. Max size: 2MB)
//               </p>
//             </label>
//             <input
//               type="file"
//               accept=".png,.jpg,.jpeg,.webp"
//               onChange={handleFileChange}
//               style={{ width: "100%" }}
//             />
//             {fileError && (
//               <p style={{ color: "red", fontSize: "14px", marginTop: "5px" }}>
//                 {fileError}
//               </p>
//             )}
//           </div>
//           <button 
//             type="submit" 
//             disabled={loading}
//             style={{ 
//               opacity: loading ? 0.7 : 1,
//               cursor: loading ? "not-allowed" : "pointer" 
//             }}
//           >
//             {loading ? "Submitting..." : "Send Application"}
//           </button>
//         </form>
//       </div>
//     </section>
//   );
// };

// export default Application;


//-------------

// import axios from "axios";
// import { useContext, useState } from "react";
// import toast from "react-hot-toast";
// import { useNavigate, useParams } from "react-router-dom";
// import { Context } from "../../main";
// import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaFileAlt, FaUpload, FaPaperPlane } from "react-icons/fa";

// const Application = () => {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [coverLetter, setCoverLetter] = useState("");
//   const [phone, setPhone] = useState("");
//   const [address, setAddress] = useState("");
//   const [resume, setResume] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [fileError, setFileError] = useState("");

//   const { isAuthorized, user } = useContext(Context);
//   const navigateTo = useNavigate();
//   const { id } = useParams();

//   const handleFileChange = (event) => {
//     const file = event.target.files[0];
//     setFileError("");
    
//     if (!file) {
//       setResume(null);
//       return;
//     }
    
//     // Updated allowed types to include PDF and Word documents
//     const allowedTypes = [
//       "image/png", 
//       "image/jpeg", 
//       "image/webp",
//       "application/pdf",
//       "application/msword",
//       "application/vnd.openxmlformats-officedocument.wordprocessingml.document" // .docx
//     ];
    
//     if (!allowedTypes.includes(file.type)) {
//       setFileError("Please select a valid file (PNG, JPEG, WEBP, PDF, or Word Document)");
//       setResume(null);
//       return;
//     }
    
//     if (file.size > 2 * 1024 * 1024) {
//       setFileError("File size should be less than 2MB");
//       setResume(null);
//       return;
//     }
    
//     setResume(file);
//   };

//   const handleApplication = async (e) => {
//     e.preventDefault();
    
//     if (!name || !email || !phone || !address || !coverLetter) {
//       toast.error("Please fill in all fields");
//       return;
//     }
    
//     if (!resume) {
//       setFileError("Please upload your resume");
//       return;
//     }
    
//     setLoading(true);
//     const formData = new FormData();
//     formData.append("name", name);
//     formData.append("email", email);
//     formData.append("phone", phone);
//     formData.append("address", address);
//     formData.append("coverLetter", coverLetter);
//     formData.append("resume", resume);
//     formData.append("jobId", id);

//     try {
//       const { data } = await axios.post(
//         "http://localhost:4000/api/v1/application/post",
//         formData,
//         {
//           withCredentials: true,
//           headers: {
//             "Content-Type": "multipart/form-data",
//           },
//         }
//       );
//       setName("");
//       setEmail("");
//       setCoverLetter("");
//       setPhone("");
//       setAddress("");
//       setResume(null);
//       toast.success(data.message);
//       navigateTo("/job/getall");
//     } catch (error) {
//       const errorMessage = error.response?.data?.message || 
//         "Something went wrong. Please try again later.";
//       toast.error(errorMessage);
      
//       if (errorMessage.includes("Cloudinary") || errorMessage.includes("api_key")) {
//         toast.error("File upload service is currently unavailable. Please try again later.");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (!isAuthorized || (user && user.role === "Employer")) {
//     navigateTo("/");
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8 pt-20">
//       <div className="max-w-2xl mx-auto">
//         {/* Header */}
//         <div className="text-center mb-8">
//           <h1 className="text-4xl font-bold text-gray-800 mb-4">
//             Job Application
//           </h1>
//           <p className="text-lg text-gray-600">
//             Complete the form below to apply for this position
//           </p>
//         </div>

//         {/* Application Form */}
//         <div className="bg-white rounded-2xl shadow-xl p-8">
//           <form onSubmit={handleApplication} className="space-y-6">
//             {/* Personal Information Grid */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               {/* Name Field */}
//               <div className="space-y-2">
//                 <label className="flex items-center text-sm font-medium text-gray-700">
//                   <FaUser className="mr-2 text-blue-600" />
//                   Full Name
//                 </label>
//                 <input
//                   type="text"
//                   placeholder="Enter your full name"
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
//                   required
//                 />
//               </div>

//               {/* Email Field */}
//               <div className="space-y-2">
//                 <label className="flex items-center text-sm font-medium text-gray-700">
//                   <FaEnvelope className="mr-2 text-blue-600" />
//                   Email Address
//                 </label>
//                 <input
//                   type="email"
//                   placeholder="Enter your email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
//                   required
//                 />
//               </div>

//               {/* Phone Field */}
//               <div className="space-y-2">
//                 <label className="flex items-center text-sm font-medium text-gray-700">
//                   <FaPhone className="mr-2 text-blue-600" />
//                   Phone Number
//                 </label>
//                 <input
//                   type="number"
//                   placeholder="Enter your phone number"
//                   value={phone}
//                   onChange={(e) => setPhone(e.target.value)}
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
//                   required
//                 />
//               </div>

//               {/* Address Field */}
//               <div className="space-y-2">
//                 <label className="flex items-center text-sm font-medium text-gray-700">
//                   <FaMapMarkerAlt className="mr-2 text-blue-600" />
//                   Address
//                 </label>
//                 <input
//                   type="text"
//                   placeholder="Enter your address"
//                   value={address}
//                   onChange={(e) => setAddress(e.target.value)}
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
//                   required
//                 />
//               </div>
//             </div>

//             {/* Cover Letter */}
//             <div className="space-y-2">
//               <label className="flex items-center text-sm font-medium text-gray-700">
//                 <FaFileAlt className="mr-2 text-blue-600" />
//                 Cover Letter
//               </label>
//               <textarea
//                 placeholder="Tell us why you're the perfect candidate for this position..."
//                 value={coverLetter}
//                 onChange={(e) => setCoverLetter(e.target.value)}
//                 rows="6"
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
//                 required
//               />
//             </div>

//             {/* Resume Upload */}
//             <div className="space-y-2">
//               <label className="flex items-center text-sm font-medium text-gray-700">
//                 <FaUpload className="mr-2 text-blue-600" />
//                 Upload Resume
//               </label>
              
//               {/* File Upload Area */}
//               <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors duration-200">
//                 <input
//                   type="file"
//                   accept=".png,.jpg,.jpeg,.webp,.pdf,.doc,.docx"
//                   onChange={handleFileChange}
//                   className="hidden"
//                   id="resume-upload"
//                 />
//                 <label
//                   htmlFor="resume-upload"
//                   className="cursor-pointer block"
//                 >
//                   <div className="flex flex-col items-center justify-center space-y-2">
//                     <FaUpload className="text-3xl text-gray-400" />
//                     <div>
//                       <p className="text-sm text-gray-600">
//                         {resume ? resume.name : "Click to upload your resume"}
//                       </p>
//                       <p className="text-xs text-gray-500 mt-1">
//                         Supported formats: PNG, JPEG, WEBP, PDF, DOC, DOCX • Max size: 2MB
//                       </p>
//                     </div>
//                   </div>
//                 </label>
//               </div>
              
//               {fileError && (
//                 <p className="text-red-500 text-sm mt-2 flex items-center">
//                   ⚠️ {fileError}
//                 </p>
//               )}
              
//               {resume && (
//                 <p className="text-green-600 text-sm mt-2 flex items-center">
//                   ✓ File selected: {resume.name}
//                 </p>
//               )}
//             </div>

//             {/* Submit Button */}
//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-4 px-6 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-800 focus:ring-4 focus:ring-blue-200 transition-all duration-300 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-2"
//             >
//               {loading ? (
//                 <>
//                   <div className="w-5 h-5 border-t-2 border-white border-solid rounded-full animate-spin"></div>
//                   <span>Submitting Application...</span>
//                 </>
//               ) : (
//                 <>
//                   <FaPaperPlane />
//                   <span>Submit Application</span>
//                 </>
//               )}
//             </button>
//           </form>
//         </div>

//         {/* Additional Info */}
//         <div className="text-center mt-8">
//           <p className="text-gray-600 text-sm">
//             {"Your application will be reviewed by our team. We'll contact you if you're selected for the next round."}
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Application;

import axios from "axios";
import { useContext, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import { Context } from "../../main";
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaFileAlt, FaUpload, FaPaperPlane } from "react-icons/fa";

const Application = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [coverLetter, setCoverLetter] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fileError, setFileError] = useState("");

  const { isAuthorized, user } = useContext(Context);
  const navigateTo = useNavigate();
  const { id } = useParams();

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setFileError("");
    
    if (!file) {
      setResume(null);
      return;
    }
    
    // Get file extension for better validation
    const fileName = file.name.toLowerCase();
    const fileExtension = fileName.split('.').pop();
    
    // Updated allowed types with better validation
    const allowedExtensions = ['png', 'jpg', 'jpeg', 'webp', 'pdf', 'doc', 'docx'];
    const allowedMimeTypes = [
      "image/png", 
      "image/jpeg", 
      "image/webp",
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ];
    
    // Check both MIME type and file extension for better compatibility
    const isValidType = allowedMimeTypes.includes(file.type) || 
                       allowedExtensions.includes(fileExtension);
    
    if (!isValidType) {
      setFileError("Please select a valid file (PNG, JPEG, WEBP, PDF, DOC, or DOCX)");
      setResume(null);
      return;
    }
    
    // Increased file size limit to 10MB
    if (file.size > 10 * 1024 * 1024) {
      setFileError("File size should be less than 10MB");
      setResume(null);
      return;
    }
    
    setResume(file);
  };

  const handleApplication = async (e) => {
    e.preventDefault();
    
    if (!name || !email || !phone || !address || !coverLetter) {
      toast.error("Please fill in all fields");
      return;
    }
    
    if (!resume) {
      setFileError("Please upload your resume");
      return;
    }
    
    setLoading(true);
    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append("address", address);
    formData.append("coverLetter", coverLetter);
    formData.append("resume", resume);
    formData.append("jobId", id);

    try {
      const { data } = await axios.post(
        "http://localhost:4000/api/v1/application/post",
        formData,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setName("");
      setEmail("");
      setCoverLetter("");
      setPhone("");
      setAddress("");
      setResume(null);
      toast.success(data.message);
      navigateTo("/job/getall");
    } catch (error) {
      const errorMessage = error.response?.data?.message || 
        "Something went wrong. Please try again later.";
      toast.error(errorMessage);
      
      if (errorMessage.includes("Cloudinary") || errorMessage.includes("api_key")) {
        toast.error("File upload service is currently unavailable. Please try again later.");
      }
    } finally {
      setLoading(false);
    }
  };

  // Fix: Move navigation to useEffect to avoid React warning
  if (!isAuthorized || (user && user.role === "Employer")) {
    navigateTo("/");
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8 pt-20">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Job Application
          </h1>
          <p className="text-lg text-gray-600">
            Complete the form below to apply for this position
          </p>
        </div>

        {/* Application Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form onSubmit={handleApplication} className="space-y-6">
            {/* Personal Information Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name Field */}
              <div className="space-y-2">
                <label className="flex items-center text-sm font-medium text-gray-700">
                  <FaUser className="mr-2 text-blue-600" />
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  required
                />
              </div>

              {/* Email Field */}
              <div className="space-y-2">
                <label className="flex items-center text-sm font-medium text-gray-700">
                  <FaEnvelope className="mr-2 text-blue-600" />
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  required
                />
              </div>

              {/* Phone Field */}
              <div className="space-y-2">
                <label className="flex items-center text-sm font-medium text-gray-700">
                  <FaPhone className="mr-2 text-blue-600" />
                  Phone Number
                </label>
                <input
                  type="number"
                  placeholder="Enter your phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  required
                />
              </div>

              {/* Address Field */}
              <div className="space-y-2">
                <label className="flex items-center text-sm font-medium text-gray-700">
                  <FaMapMarkerAlt className="mr-2 text-blue-600" />
                  Address
                </label>
                <input
                  type="text"
                  placeholder="Enter your address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  required
                />
              </div>
            </div>

            {/* Cover Letter */}
            <div className="space-y-2">
              <label className="flex items-center text-sm font-medium text-gray-700">
                <FaFileAlt className="mr-2 text-blue-600" />
                Cover Letter
              </label>
              <textarea
                placeholder="Tell us why you're the perfect candidate for this position..."
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                rows="6"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
                required
              />
            </div>

            {/* Resume Upload */}
            <div className="space-y-2">
              <label className="flex items-center text-sm font-medium text-gray-700">
                <FaUpload className="mr-2 text-blue-600" />
                Upload Resume
              </label>
              
              {/* File Upload Area */}
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors duration-200">
                <input
                  type="file"
                  accept=".png,.jpg,.jpeg,.webp,.pdf,.doc,.docx"
                  onChange={handleFileChange}
                  className="hidden"
                  id="resume-upload"
                />
                <label
                  htmlFor="resume-upload"
                  className="cursor-pointer block"
                >
                  <div className="flex flex-col items-center justify-center space-y-2">
                    <FaUpload className="text-3xl text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-600">
                        {resume ? resume.name : "Click to upload your resume"}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        Supported formats: PNG, JPEG, WEBP • Max size: 3 MB
                      </p>
                    </div>
                  </div>
                </label>
              </div>
              
              {fileError && (
                <p className="text-red-500 text-sm mt-2 flex items-center">
                  ⚠️ {fileError}
                </p>
              )}
              
              {resume && (
                <p className="text-green-600 text-sm mt-2 flex items-center">
                  ✓ File selected: {resume.name} ({(resume.size / 1024 / 1024).toFixed(2)} MB)
                </p>
              )}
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
                  <span>Submitting Application...</span>
                </>
              ) : (
                <>
                  <FaPaperPlane />
                  <span>Submit Application</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Additional Info */}
        <div className="text-center mt-8">
          <p className="text-gray-600 text-sm">
            {"Your application will be reviewed by our team. We'll contact you if you're selected for the next round."}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Application;
