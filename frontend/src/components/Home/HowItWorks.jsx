
// import { FaUserPlus } from "react-icons/fa";
// import { MdFindInPage } from "react-icons/md";
// import { IoMdSend } from "react-icons/io";

// const HowItWorks = () => {
//   return (
//     <>
//       <div className="howitworks">
//         <div className="container">
//           <h3>How Career Connect Works !</h3>
//           <div className="banner">
//             <div className="card">
//               <FaUserPlus />
//               <p>Create Account</p>
//               <p>
//                Create an account for free to Explore the jobs
//               </p>
//             </div>
//             <div className="card">
//               <MdFindInPage />
//               <p>Find a Job/Post a Job</p>
//               <p>
//                You can Find a job as a Seeker and You can Post a Job as a Employer
//               </p>
//             </div>
//             <div className="card">
//               <IoMdSend />
//               <p>Apply For Job/Recruit Suitable Candidates</p>
//               <p>
//                As a Seeker you can apply for the job you want or as a Employer you can Recruit suitable Candidates as you need
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default HowItWorks;


//----------

import { FaUserPlus } from "react-icons/fa";
import { MdFindInPage } from "react-icons/md";
import { IoMdSend } from "react-icons/io";

const HowItWorks = () => {
  const steps = [
    {
      icon: <FaUserPlus className="text-3xl" />,
      title: "Create Account",
      description: "Create an account for free to explore thousands of job opportunities tailored to your skills.",
      color: "from-blue-500 to-cyan-500",
      step: "01"
    },
    {
      icon: <MdFindInPage className="text-3xl" />,
      title: "Find a Job/Post a Job",
      description: "Find your dream job as a seeker or post job opportunities as an employer looking for talent.",
      color: "from-green-500 to-emerald-500",
      step: "02"
    },
    {
      icon: <IoMdSend className="text-3xl" />,
      title: "Apply For Job/Recruit Candidates",
      description: "Apply for jobs that match your skills or recruit suitable candidates for your organization's needs.",
      color: "from-purple-500 to-pink-500",
      step: "03"
    },
  ];

  return (
    <div className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            How <span className="bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">SetCareer</span> Works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your journey to career success starts here. Follow these simple steps to find your perfect match.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="relative group"
            >
              {/* Step Number */}
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-r from-gray-800 to-gray-900 rounded-full flex items-center justify-center text-white font-bold text-lg z-10 shadow-lg">
                {step.step}
              </div>
              
              {/* Card */}
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 h-full border border-gray-200 shadow-lg hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2">
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-r ${step.color} text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {step.icon}
                </div>
                
                {/* Content */}
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
                
                {/* Connecting Line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-gray-300 to-gray-400 transform translate-x-full"></div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <button className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-12 py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-800 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl">
            Get Started Today
          </button>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;


