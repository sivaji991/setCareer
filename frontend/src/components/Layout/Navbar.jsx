// import { useContext, useState, useEffect } from "react";
// import { Context } from "../../main";
// import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { GiHamburgerMenu } from "react-icons/gi";
// import { AiOutlineClose } from "react-icons/ai";

// const Navbar = () => {
//   const [show, setShow] = useState(false);
//   const { isAuthorized, setIsAuthorized, user } = useContext(Context);
//   const navigateTo = useNavigate();
//   const [logoText, setLogoText] = useState("");
//   const [showCursor, setShowCursor] = useState(true);

//   // Looping typing animation
//   useEffect(() => {
//     const text = "SetCareer";
//     let index = 0;
//     let isDeleting = false;
//     let typingSpeed = 150;
//     let pauseDuration = 2000;

//     const typeWriter = () => {
//       if (!isDeleting && index < text.length) {
//         setLogoText(text.substring(0, index + 1));
//         index++;
//         setTimeout(typeWriter, typingSpeed);
//       } else if (isDeleting && index > 0) {
//         setLogoText(text.substring(0, index - 1));
//         index--;
//         setTimeout(typeWriter, typingSpeed / 2);
//       } else {
//         isDeleting = !isDeleting;
//         setShowCursor(!isDeleting);
//         setTimeout(typeWriter, isDeleting ? pauseDuration / 2 : pauseDuration);
//       }
//     };

//     setTimeout(typeWriter, 500);
//   }, []);

//   const handleLogout = async () => {
//     try {
//       const response = await axios.get(
//         "http://localhost:4000/api/v1/user/logout",
//         { withCredentials: true }
//       );
//       toast.success(response.data.message);
//       setIsAuthorized(false);
//       navigateTo("/login");
//     } catch (error) {
//       toast.error(error.response.data.message);
//       setIsAuthorized(true);
//     }
//   };

//   return (
//     <nav className={isAuthorized ? "navbarShow" : "navbarHide"}>
//       <div className="container">
//         <div className="logo-container" style={{
//           display: 'flex',
//           alignItems: 'center',
//           gap: '10px'
//         }}>
//           {/* Animated HR GIF Logo */}
//           <img 
//             src="/human-resources.gif" 
//             alt="HR Logo" 
//             style={{
//               height: '70px',
//               width: 'auto',
//               objectFit: 'contain'
//             }} 
//           />
          
//           {/* Animated SetCareer Text */}
//           <div style={{
//             display: 'flex',
//             alignItems: 'center',
//             position: 'relative'
//           }}>
//             <span style={{
//               fontFamily: "'Lucida Handwriting', 'cursive' " ,
//               fontSize: "24px",
//               fontWeight: "500",
//               color: "white",
//               display: "flex",
//               alignItems: "center"
//             }}>
//               {logoText}
//               {showCursor && (
//                 <span style={{
//                   display: "inline-block",
//                   width: "2px",
//                   height: "25px",
//                   background: "white",
//                   marginLeft: "4px",
//                   animation: "blink 0.10s infinite"
//                 }}></span>
//               )}
//             </span>
//           </div>
//         </div>

//         <ul className={!show ? "menu" : "show-menu menu"}>
//           <li>
//             <Link to={"/"} onClick={() => setShow(false)}>
//               HOME
//             </Link>
//           </li>
//           <li>
//             <Link to={"/job/getall"} onClick={() => setShow(false)}>
//               ALL JOBS
//             </Link>
//           </li>
//           <li>
//             <Link to={"/applications/me"} onClick={() => setShow(false)}>
//               {user && user.role === "Employer"
//                 ? "APPLICANT'S APPLICATIONS"
//                 : "MY APPLICATIONS"}
//             </Link>
//           </li>
//           {user && user.role === "Employer" ? (
//             <>
//               <li>
//                 <Link to={"/job/post"} onClick={() => setShow(false)}>
//                   POST NEW JOB
//                 </Link>
//               </li>
//               <li>
//                 <Link to={"/job/me"} onClick={() => setShow(false)}>
//                   VIEW YOUR JOBS
//                 </Link>
//               </li>
//             </>
//           ) : null}
//           <button onClick={handleLogout}>LOGOUT</button>
//         </ul>
//         <div className="hamburger" onClick={() => setShow(!show)}>
//           {show ? <AiOutlineClose /> : <GiHamburgerMenu />}
//         </div>
//       </div>

      
     
//     </nav>
//   );
// };

// export default Navbar;





//********** */

// import { useContext, useState, useEffect } from "react";
// import { Context } from "../../main";
// import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { GiHamburgerMenu } from "react-icons/gi";
// import { AiOutlineClose } from "react-icons/ai";
// import { FaUser, FaBriefcase, FaHome, FaFileAlt, FaPlus, FaList } from "react-icons/fa";

// const Navbar = () => {
//   const [show, setShow] = useState(false);
//   const { isAuthorized, setIsAuthorized, user } = useContext(Context);
//   const navigateTo = useNavigate();
//   const [logoText, setLogoText] = useState("");
//   const [showCursor, setShowCursor] = useState(true);
//   const [scrolled, setScrolled] = useState(false);

//   // Handle scroll effect
//   useEffect(() => {
//     const handleScroll = () => {
//       const isScrolled = window.scrollY > 10;
//       setScrolled(isScrolled);
//     };

//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   // Looping typing animation
//   useEffect(() => {
//     const text = "SetCareer";
//     let index = 0;
//     let isDeleting = false;
//     let typingSpeed = 150;
//     let pauseDuration = 2000;

//     const typeWriter = () => {
//       if (!isDeleting && index < text.length) {
//         setLogoText(text.substring(0, index + 1));
//         index++;
//         setTimeout(typeWriter, typingSpeed);
//       } else if (isDeleting && index > 0) {
//         setLogoText(text.substring(0, index - 1));
//         index--;
//         setTimeout(typeWriter, typingSpeed / 2);
//       } else {
//         isDeleting = !isDeleting;
//         setShowCursor(!isDeleting);
//         setTimeout(typeWriter, isDeleting ? pauseDuration / 2 : pauseDuration);
//       }
//     };

//     setTimeout(typeWriter, 500);
//   }, []);

//   const handleLogout = async () => {
//     try {
//       const response = await axios.get(
//         "http://localhost:4000/api/v1/user/logout",
//         { withCredentials: true }
//       );
//       toast.success(response.data.message);
//       setIsAuthorized(false);
//       navigateTo("/login");
//     } catch (error) {
//       toast.error(error.response.data.message);
//       setIsAuthorized(true);
//     }
//   };

//   if (!isAuthorized) return null;

//   return (
//     <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
//       scrolled 
//         ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200' 
//         : 'bg-gradient-to-r from-blue-600 to-indigo-700'
//     }`}>
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
//           {/* Logo Section */}
//           <div className="flex items-center space-x-3">
//             <div className="flex items-center space-x-2">
//               <img 
//                 src="/human-resources.gif" 
//                 alt="HR Logo" 
//                 className="h-10 w-10 object-contain rounded-lg"
//               />
//               <div className="flex items-center">
//                 <span className={`text-xl font-bold ${
//                   scrolled ? 'text-gray-800' : 'text-white'
//                 }`}>
//                   {logoText}
//                   {showCursor && (
//                     <span className={`inline-block w-0.5 h-6 ml-0.5 ${
//                       scrolled ? 'bg-blue-600' : 'bg-white'
//                     } animate-pulse`}></span>
//                   )}
//                 </span>
//               </div>
//             </div>
//           </div>

//           {/* Desktop Menu */}
//           <div className="hidden md:flex items-center space-x-1">
//             <Link 
//               to="/" 
//               className={`flex items-center space-x-1 px-4 py-2 rounded-lg transition-all duration-200 ${
//                 scrolled 
//                   ? 'text-gray-700 hover:text-blue-600 hover:bg-blue-50' 
//                   : 'text-white hover:bg-white/10'
//               }`}
//             >
//               <FaHome className="text-sm" />
//               <span>HOME</span>
//             </Link>
            
//             <Link 
//               to="/job/getall" 
//               className={`flex items-center space-x-1 px-4 py-2 rounded-lg transition-all duration-200 ${
//                 scrolled 
//                   ? 'text-gray-700 hover:text-blue-600 hover:bg-blue-50' 
//                   : 'text-white hover:bg-white/10'
//               }`}
//             >
//               <FaList className="text-sm" />
//               <span>ALL JOBS</span>
//             </Link>
            
//             <Link 
//               to="/applications/me" 
//               className={`flex items-center space-x-1 px-4 py-2 rounded-lg transition-all duration-200 ${
//                 scrolled 
//                   ? 'text-gray-700 hover:text-blue-600 hover:bg-blue-50' 
//                   : 'text-white hover:bg-white/10'
//               }`}
//             >
//               <FaFileAlt className="text-sm" />
//               <span>
//                 {user && user.role === "Employer" 
//                   ? "APPLICANTS" 
//                   : "MY APPLICATIONS"}
//               </span>
//             </Link>

//             {user && user.role === "Employer" && (
//               <>
//                 <Link 
//                   to="/job/post" 
//                   className={`flex items-center space-x-1 px-4 py-2 rounded-lg transition-all duration-200 ${
//                     scrolled 
//                       ? 'text-gray-700 hover:text-blue-600 hover:bg-blue-50' 
//                       : 'text-white hover:bg-white/10'
//                   }`}
//                 >
//                   <FaPlus className="text-sm" />
//                   <span>POST JOB</span>
//                 </Link>
                
//                 <Link 
//                   to="/job/me" 
//                   className={`flex items-center space-x-1 px-4 py-2 rounded-lg transition-all duration-200 ${
//                     scrolled 
//                       ? 'text-gray-700 hover:text-blue-600 hover:bg-blue-50' 
//                       : 'text-white hover:bg-white/10'
//                   }`}
//                 >
//                   <FaBriefcase className="text-sm" />
//                   <span>MY JOBS</span>
//                 </Link>
//               </>
//             )}

//             {/* User Info & Logout */}
//             <div className="flex items-center space-x-3 ml-4 pl-4 border-l border-gray-300">
//               <div className={`flex items-center space-x-2 ${
//                 scrolled ? 'text-gray-600' : 'text-white'
//               }`}>
//                 <FaUser className="text-sm" />
//                 <span className="text-sm font-medium">
//                   {user?.name || user?.email}
//                 </span>
//                 <span className={`text-xs px-2 py-1 rounded-full ${
//                   scrolled 
//                     ? 'bg-blue-100 text-blue-700' 
//                     : 'bg-white/20 text-white'
//                 }`}>
//                   {user?.role}
//                 </span>
//               </div>
              
//               <button 
//                 onClick={handleLogout}
//                 className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
//                   scrolled
//                     ? 'bg-red-500 text-white hover:bg-red-600 shadow-sm'
//                     : 'bg-white text-blue-600 hover:bg-gray-100 shadow-sm'
//                 }`}
//               >
//                 LOGOUT
//               </button>
//             </div>
//           </div>

//           {/* Mobile Menu Button */}
//           <div className="md:hidden">
//             <button
//               onClick={() => setShow(!show)}
//               className={`p-2 rounded-lg transition-colors ${
//                 scrolled 
//                   ? 'text-gray-700 hover:bg-gray-100' 
//                   : 'text-white hover:bg-white/10'
//               }`}
//             >
//               {show ? <AiOutlineClose size={20} /> : <GiHamburgerMenu size={20} />}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         {show && (
//           <div className="md:hidden absolute top-16 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-lg rounded-b-2xl mx-4">
//             <div className="px-4 py-4 space-y-2">
//               <Link 
//                 to="/" 
//                 onClick={() => setShow(false)}
//                 className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
//               >
//                 <FaHome />
//                 <span>HOME</span>
//               </Link>
              
//               <Link 
//                 to="/job/getall" 
//                 onClick={() => setShow(false)}
//                 className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
//               >
//                 <FaList />
//                 <span>ALL JOBS</span>
//               </Link>
              
//               <Link 
//                 to="/applications/me" 
//                 onClick={() => setShow(false)}
//                 className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
//               >
//                 <FaFileAlt />
//                 <span>
//                   {user && user.role === "Employer" 
//                     ? "APPLICANTS" 
//                     : "MY APPLICATIONS"}
//                 </span>
//               </Link>

//               {user && user.role === "Employer" && (
//                 <>
//                   <Link 
//                     to="/job/post" 
//                     onClick={() => setShow(false)}
//                     className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
//                   >
//                     <FaPlus />
//                     <span>POST JOB</span>
//                   </Link>
                  
//                   <Link 
//                     to="/job/me" 
//                     onClick={() => setShow(false)}
//                     className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
//                   >
//                     <FaBriefcase />
//                     <span>MY JOBS</span>
//                   </Link>
//                 </>
//               )}

//               {/* Mobile User Info */}
//               <div className="px-4 py-3 border-t border-gray-200 mt-2">
//                 <div className="flex items-center space-x-3 text-gray-600 mb-3">
//                   <FaUser />
//                   <div>
//                     <div className="font-medium">{user?.name || user?.email}</div>
//                     <div className="text-sm bg-blue-100 text-blue-700 px-2 py-1 rounded-full inline-block">
//                       {user?.role}
//                     </div>
//                   </div>
//                 </div>
                
//                 <button 
//                   onClick={() => {
//                     handleLogout();
//                     setShow(false);
//                   }}
//                   className="w-full bg-red-500 text-white py-2 px-4 rounded-lg font-medium hover:bg-red-600 transition-colors duration-200 shadow-sm"
//                 >
//                   LOGOUT
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default Navbar;



//****************** */


// import { useContext, useState, useEffect } from "react";
// import { Context } from "../../main";
// import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { GiHamburgerMenu } from "react-icons/gi";
// import { AiOutlineClose } from "react-icons/ai";
// import { FaUser, FaBriefcase, FaHome, FaFileAlt, FaPlus, FaList } from "react-icons/fa";

// const Navbar = () => {
//   const [show, setShow] = useState(false);
//   const { isAuthorized, setIsAuthorized, user } = useContext(Context);
//   const navigateTo = useNavigate();
//   const [logoText, setLogoText] = useState("");
//   const [showCursor, setShowCursor] = useState(true);
//   const [scrolled, setScrolled] = useState(false);

//   console.log("Navbar rendered - isAuthorized:", isAuthorized);
//   console.log("Navbar rendered - user:", user);

//   // Handle scroll effect
//   useEffect(() => {
//     const handleScroll = () => {
//       const isScrolled = window.scrollY > 10;
//       setScrolled(isScrolled);
//     };

//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   // Looping typing animation
//   useEffect(() => {
//     const text = "SetCareer";
//     let index = 0;
//     let isDeleting = false;
//     let typingSpeed = 150;
//     let pauseDuration = 2000;

//     const typeWriter = () => {
//       if (!isDeleting && index < text.length) {
//         setLogoText(text.substring(0, index + 1));
//         index++;
//         setTimeout(typeWriter, typingSpeed);
//       } else if (isDeleting && index > 0) {
//         setLogoText(text.substring(0, index - 1));
//         index--;
//         setTimeout(typeWriter, typingSpeed / 2);
//       } else {
//         isDeleting = !isDeleting;
//         setShowCursor(!isDeleting);
//         setTimeout(typeWriter, isDeleting ? pauseDuration / 2 : pauseDuration);
//       }
//     };

//     setTimeout(typeWriter, 500);
//   }, []);

//   const handleLogout = async () => {
//     try {
//       const response = await axios.get(
//         "http://localhost:4000/api/v1/user/logout",
//         { withCredentials: true }
//       );
//       toast.success(response.data.message);
//       setIsAuthorized(false);
//       navigateTo("/login");
//     } catch (error) {
//       toast.error(error.response.data.message);
//       setIsAuthorized(true);
//     }
//   };

//   // TEMPORARY: Always show navbar for debugging
//   // if (!isAuthorized) return null;

//   return (
//     <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
//       scrolled 
//         ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200' 
//         : 'bg-gradient-to-r from-blue-600 to-indigo-700'
//     }`}>
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
//           {/* Logo Section */}
//           <div className="flex items-center space-x-3">
//             <div className="flex items-center space-x-2">
//               <img 
//                 src="/human-resources.gif" 
//                 alt="HR Logo" 
//                 className="h-10 w-10 object-contain rounded-lg"
//               />
//               <div className="flex items-center">
//                 <span className={`text-xl font-bold ${
//                   scrolled ? 'text-gray-800' : 'text-white'
//                 }`}>
//                   {logoText}
//                   {showCursor && (
//                     <span className={`inline-block w-0.5 h-6 ml-0.5 ${
//                       scrolled ? 'bg-blue-600' : 'bg-white'
//                     } animate-pulse`}></span>
//                   )}
//                 </span>
//               </div>
//             </div>
//           </div>

//           {/* Desktop Menu */}
//           <div className="hidden md:flex items-center space-x-1">
//             <Link 
//               to="/" 
//               className={`flex items-center space-x-1 px-4 py-2 rounded-lg transition-all duration-200 ${
//                 scrolled 
//                   ? 'text-gray-700 hover:text-blue-600 hover:bg-blue-50' 
//                   : 'text-white hover:bg-white/10'
//               }`}
//             >
//               <FaHome className="text-sm" />
//               <span>HOME</span>
//             </Link>
            
//             <Link 
//               to="/job/getall" 
//               className={`flex items-center space-x-1 px-4 py-2 rounded-lg transition-all duration-200 ${
//                 scrolled 
//                   ? 'text-gray-700 hover:text-blue-600 hover:bg-blue-50' 
//                   : 'text-white hover:bg-white/10'
//               }`}
//             >
//               <FaList className="text-sm" />
//               <span>ALL JOBS</span>
//             </Link>
            
//             <Link 
//               to="/applications/me" 
//               className={`flex items-center space-x-1 px-4 py-2 rounded-lg transition-all duration-200 ${
//                 scrolled 
//                   ? 'text-gray-700 hover:text-blue-600 hover:bg-blue-50' 
//                   : 'text-white hover:bg-white/10'
//               }`}
//             >
//               <FaFileAlt className="text-sm" />
//               <span>
//                 {user && user.role === "Employer" 
//                   ? "APPLICANTS" 
//                   : "MY APPLICATIONS"}
//               </span>
//             </Link>

//             {user && user.role === "Employer" && (
//               <>
//                 <Link 
//                   to="/job/post" 
//                   className={`flex items-center space-x-1 px-4 py-2 rounded-lg transition-all duration-200 ${
//                     scrolled 
//                       ? 'text-gray-700 hover:text-blue-600 hover:bg-blue-50' 
//                       : 'text-white hover:bg-white/10'
//                   }`}
//                 >
//                   <FaPlus className="text-sm" />
//                   <span>POST JOB</span>
//                 </Link>
                
//                 <Link 
//                   to="/job/me" 
//                   className={`flex items-center space-x-1 px-4 py-2 rounded-lg transition-all duration-200 ${
//                     scrolled 
//                       ? 'text-gray-700 hover:text-blue-600 hover:bg-blue-50' 
//                       : 'text-white hover:bg-white/10'
//                   }`}
//                 >
//                   <FaBriefcase className="text-sm" />
//                   <span>MY JOBS</span>
//                 </Link>
//               </>
//             )}

//             {/* User Info & Logout */}
//             <div className="flex items-center space-x-3 ml-4 pl-4 border-l border-gray-300">
//               <div className={`flex items-center space-x-2 ${
//                 scrolled ? 'text-gray-600' : 'text-white'
//               }`}>
//                 <FaUser className="text-sm" />
//                 <span className="text-sm font-medium">
//                   {user?.name || user?.email || "Guest"}
//                 </span>
//                 <span className={`text-xs px-2 py-1 rounded-full ${
//                   scrolled 
//                     ? 'bg-blue-100 text-blue-700' 
//                     : 'bg-white/20 text-white'
//                 }`}>
//                   {user?.role || "Guest"}
//                 </span>
//               </div>
              
//               <button 
//                 onClick={handleLogout}
//                 className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
//                   scrolled
//                     ? 'bg-red-500 text-white hover:bg-red-600 shadow-sm'
//                     : 'bg-white text-blue-600 hover:bg-gray-100 shadow-sm'
//                 }`}
//               >
//                 {isAuthorized ? "LOGOUT" : "LOGIN"}
//               </button>
//             </div>
//           </div>

//           {/* Mobile Menu Button */}
//           <div className="md:hidden">
//             <button
//               onClick={() => setShow(!show)}
//               className={`p-2 rounded-lg transition-colors ${
//                 scrolled 
//                   ? 'text-gray-700 hover:bg-gray-100' 
//                   : 'text-white hover:bg-white/10'
//               }`}
//             >
//               {show ? <AiOutlineClose size={20} /> : <GiHamburgerMenu size={20} />}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         {show && (
//           <div className="md:hidden absolute top-16 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-lg rounded-b-2xl mx-4">
//             <div className="px-4 py-4 space-y-2">
//               <Link 
//                 to="/" 
//                 onClick={() => setShow(false)}
//                 className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
//               >
//                 <FaHome />
//                 <span>HOME</span>
//               </Link>
              
//               <Link 
//                 to="/job/getall" 
//                 onClick={() => setShow(false)}
//                 className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
//               >
//                 <FaList />
//                 <span>ALL JOBS</span>
//               </Link>
              
//               <Link 
//                 to="/applications/me" 
//                 onClick={() => setShow(false)}
//                 className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
//               >
//                 <FaFileAlt />
//                 <span>
//                   {user && user.role === "Employer" 
//                     ? "APPLICANTS" 
//                     : "MY APPLICATIONS"}
//                 </span>
//               </Link>

//               {user && user.role === "Employer" && (
//                 <>
//                   <Link 
//                     to="/job/post" 
//                     onClick={() => setShow(false)}
//                     className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
//                   >
//                     <FaPlus />
//                     <span>POST JOB</span>
//                   </Link>
                  
//                   <Link 
//                     to="/job/me" 
//                     onClick={() => setShow(false)}
//                     className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
//                   >
//                     <FaBriefcase />
//                     <span>MY JOBS</span>
//                   </Link>
//                 </>
//               )}

//               {/* Mobile User Info */}
//               <div className="px-4 py-3 border-t border-gray-200 mt-2">
//                 <div className="flex items-center space-x-3 text-gray-600 mb-3">
//                   <FaUser />
//                   <div>
//                     <div className="font-medium">{user?.name || user?.email || "Guest"}</div>
//                     <div className="text-sm bg-blue-100 text-blue-700 px-2 py-1 rounded-full inline-block">
//                       {user?.role || "Guest"}
//                     </div>
//                   </div>
//                 </div>
                
//                 <button 
//                   onClick={() => {
//                     if (isAuthorized) {
//                       handleLogout();
//                     } else {
//                       navigateTo("/login");
//                     }
//                     setShow(false);
//                   }}
//                   className="w-full bg-red-500 text-white py-2 px-4 rounded-lg font-medium hover:bg-red-600 transition-colors duration-200 shadow-sm"
//                 >
//                   {isAuthorized ? "LOGOUT" : "LOGIN"}
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default Navbar;




//----------------------
import { useContext, useState, useEffect } from "react";
import { Context } from "../../main";
import { Link, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { GiHamburgerMenu } from "react-icons/gi";
import { AiOutlineClose } from "react-icons/ai";
import { FaUser, FaBriefcase, FaHome, FaFileAlt, FaPlus, FaList } from "react-icons/fa";

const Navbar = () => {
  const [show, setShow] = useState(false);
  const { isAuthorized, setIsAuthorized, user, setUser } = useContext(Context);
  const navigateTo = useNavigate();
  const location = useLocation();
  const [logoText, setLogoText] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  // Check if current page is register page
  const isRegisterPage = location.pathname === '/register';

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Looping typing animation
  useEffect(() => {
    const text = "SetCareer";
    let index = 0;
    let isDeleting = false;
    let typingSpeed = 150;
    let pauseDuration = 2000;

    const typeWriter = () => {
      if (!isDeleting && index < text.length) {
        setLogoText(text.substring(0, index + 1));
        index++;
        setTimeout(typeWriter, typingSpeed);
      } else if (isDeleting && index > 0) {
        setLogoText(text.substring(0, index - 1));
        index--;
        setTimeout(typeWriter, typingSpeed / 2);
      } else {
        isDeleting = !isDeleting;
        setShowCursor(!isDeleting);
        setTimeout(typeWriter, isDeleting ? pauseDuration / 2 : pauseDuration);
      }
    };

    setTimeout(typeWriter, 500);
  }, []);

  const handleLogout = async () => {
    try {
      const response = await axios.get(
        "http://localhost:4000/api/v1/user/logout",
        { withCredentials: true }
      );
      toast.success(response.data.message);
      setIsAuthorized(false);
      setUser(null); // Clear user data on logout
      navigateTo("/login");
    } catch (error) {
      toast.error(error.response.data.message);
      setIsAuthorized(true);
    }
  };

  // Dynamic background color based on page
  const getNavbarBackground = () => {
    if (scrolled) {
      return 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200';
    }
    return isRegisterPage 
      ? 'bg-gradient-to-r from-green-600 to-blue-700' 
      : 'bg-gradient-to-r from-blue-600 to-indigo-700';
  };

  // TEMPORARY: Always show navbar for debugging
  // if (!isAuthorized) return null;

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${getNavbarBackground()}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <img 
                src="/human-resources.gif" 
                alt="HR Logo" 
                className="h-10 w-10 object-contain rounded-lg"
              />
              <div className="flex items-center">
                <span className={`text-xl font-bold ${
                  scrolled ? 'text-gray-800' : 'text-white'
                }`}>
                  {logoText}
                  {showCursor && (
                    <span className={`inline-block w-0.5 h-6 ml-0.5 ${
                      scrolled ? (isRegisterPage ? 'bg-green-600' : 'bg-blue-600') : 'bg-white'
                    } animate-pulse`}></span>
                  )}
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            <Link 
              to="/" 
              className={`flex items-center space-x-1 px-4 py-2 rounded-lg transition-all duration-200 ${
                scrolled 
                  ? 'text-gray-700 hover:text-blue-600 hover:bg-blue-50' 
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <FaHome className="text-sm" />
              <span>HOME</span>
            </Link>
            
            <Link 
              to="/job/getall" 
              className={`flex items-center space-x-1 px-4 py-2 rounded-lg transition-all duration-200 ${
                scrolled 
                  ? 'text-gray-700 hover:text-blue-600 hover:bg-blue-50' 
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <FaList className="text-sm" />
              <span>ALL JOBS</span>
            </Link>
            
            <Link 
              to="/applications/me" 
              className={`flex items-center space-x-1 px-4 py-2 rounded-lg transition-all duration-200 ${
                scrolled 
                  ? 'text-gray-700 hover:text-blue-600 hover:bg-blue-50' 
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <FaFileAlt className="text-sm" />
              <span>
                {user && user.role === "Employer" 
                  ? "APPLICANTS" 
                  : "MY APPLICATIONS"}
              </span>
            </Link>

            {user && user.role === "Employer" && (
              <>
                <Link 
                  to="/job/post" 
                  className={`flex items-center space-x-1 px-4 py-2 rounded-lg transition-all duration-200 ${
                    scrolled 
                      ? 'text-gray-700 hover:text-blue-600 hover:bg-blue-50' 
                      : 'text-white hover:bg-white/10'
                  }`}
                >
                  <FaPlus className="text-sm" />
                  <span>POST JOB</span>
                </Link>
                
                <Link 
                  to="/job/me" 
                  className={`flex items-center space-x-1 px-4 py-2 rounded-lg transition-all duration-200 ${
                    scrolled 
                      ? 'text-gray-700 hover:text-blue-600 hover:bg-blue-50' 
                      : 'text-white hover:bg-white/10'
                  }`}
                >
                  <FaBriefcase className="text-sm" />
                  <span>MY JOBS</span>
                </Link>
              </>
            )}

            {/* User Info & Logout */}
            <div className="flex items-center space-x-3 ml-4 pl-4 border-l border-gray-300">
              <div className={`flex items-center space-x-2 ${
                scrolled ? 'text-gray-600' : 'text-white'
              }`}>
                <FaUser className="text-sm" />
                <span className="text-sm font-medium">
                  {user?.name || user?.email || "Guest"}
                </span>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  scrolled 
                    ? (isRegisterPage ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700')
                    : 'bg-white/20 text-white'
                }`}>
                  {user?.role || "Guest"}
                </span>
              </div>
              
              <button 
                onClick={handleLogout}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  scrolled
                    ? 'bg-red-500 text-white hover:bg-red-600 shadow-sm'
                    : 'bg-white text-blue-600 hover:bg-gray-100 shadow-sm'
                }`}
              >
                {isAuthorized ? "LOGOUT" : "LOGIN"}
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setShow(!show)}
              className={`p-2 rounded-lg transition-colors ${
                scrolled 
                  ? 'text-gray-700 hover:bg-gray-100' 
                  : 'text-white hover:bg-white/10'
              }`}
            >
              {show ? <AiOutlineClose size={20} /> : <GiHamburgerMenu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {show && (
          <div className="md:hidden absolute top-16 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-lg rounded-b-2xl mx-4">
            <div className="px-4 py-4 space-y-2">
              <Link 
                to="/" 
                onClick={() => setShow(false)}
                className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
              >
                <FaHome />
                <span>HOME</span>
              </Link>
              
              <Link 
                to="/job/getall" 
                onClick={() => setShow(false)}
                className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
              >
                <FaList />
                <span>ALL JOBS</span>
              </Link>
              
              <Link 
                to="/applications/me" 
                onClick={() => setShow(false)}
                className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
              >
                <FaFileAlt />
                <span>
                  {user && user.role === "Employer" 
                    ? "APPLICANTS" 
                    : "MY APPLICATIONS"}
                </span>
              </Link>

              {user && user.role === "Employer" && (
                <>
                  <Link 
                    to="/job/post" 
                    onClick={() => setShow(false)}
                    className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
                  >
                    <FaPlus />
                    <span>POST JOB</span>
                  </Link>
                  
                  <Link 
                    to="/job/me" 
                    onClick={() => setShow(false)}
                    className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
                  >
                    <FaBriefcase />
                    <span>MY JOBS</span>
                  </Link>
                </>
              )}

              {/* Mobile User Info */}
              <div className="px-4 py-3 border-t border-gray-200 mt-2">
                <div className="flex items-center space-x-3 text-gray-600 mb-3">
                  <FaUser />
                  <div>
                    <div className="font-medium">{user?.name || user?.email || "Guest"}</div>
                    <div className={`text-sm px-2 py-1 rounded-full inline-block ${
                      isRegisterPage ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {user?.role || "Guest"}
                    </div>
                  </div>
                </div>
                
                <button 
                  onClick={() => {
                    if (isAuthorized) {
                      handleLogout();
                    } else {
                      navigateTo("/login");
                    }
                    setShow(false);
                  }}
                  className="w-full bg-red-500 text-white py-2 px-4 rounded-lg font-medium hover:bg-red-600 transition-colors duration-200 shadow-sm"
                >
                  {isAuthorized ? "LOGOUT" : "LOGIN"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

