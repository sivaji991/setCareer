
// import { FaBuilding, FaSuitcase, FaUsers, FaUserPlus } from "react-icons/fa";


// const HeroSection = () => {
//   const details = [
//     {
//       id: 1,
//       title: "1,23,441",
//       subTitle: "Live Job",
//       icon: <FaSuitcase />,
//     },
//     {
//       id: 2,
//       title: "91220",
//       subTitle: "Companies",
//       icon: <FaBuilding />,
//     },
//     {
//       id: 3,
//       title: "2,34,200",
//       subTitle: "Job Seekers",
//       icon: <FaUsers />,
//     },
//     {
//       id: 4,
//       title: "1,03,761",
//       subTitle: "Employers",
//       icon: <FaUserPlus />,
//     },
//   ];
//   return (
//     <>
//       <div className="heroSection">
//         <div className="container">
//           <div className="title">
//             <h1 style={{ fontFamily: '"Lucida Handwriting", cursive' }}>Find a job that suits</h1>
//             <h1 style={{ fontFamily: '"Lucida Handwriting", cursive' }}>your interests and skills</h1>
//             <p style={{fontFamily: '"Playfair Display", serif'}}>
//               Discover job opportunities that match your skills and passions.
//               Connect with employers seeking talent like yours for rewarding
//               careers.
//             </p>
//           </div>
//           <div className="image">
//             <img src="/heroS.jpg" alt="hero" />
//           </div>
//         </div>
//         <div className="details">
//           {details.map((element) => {
//             return (
//               <div className="card" key={element.id}>
//                 <div className="icon">{element.icon}</div>
//                 <div className="content">
//                   <p>{element.title}</p>
//                   <p>{element.subTitle}</p>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </>
//   );
// };

// export default HeroSection;

//--------

import { FaBuilding, FaSuitcase, FaUsers, FaUserPlus } from "react-icons/fa";

const HeroSection = () => {
  const details = [
    {
      id: 1,
      title: "1,23,441",
      subTitle: "Live Jobs",
      icon: <FaSuitcase className="text-2xl" />,
      color: "from-blue-500 to-blue-600",
    },
    {
      id: 2,
      title: "91,220",
      subTitle: "Companies",
      icon: <FaBuilding className="text-2xl" />,
      color: "from-green-500 to-green-600",
    },
    {
      id: 3,
      title: "2,34,200",
      subTitle: "Job Seekers",
      icon: <FaUsers className="text-2xl" />,
      color: "from-purple-500 to-purple-600",
    },
    {
      id: 4,
      title: "1,03,761",
      subTitle: "Employers",
      icon: <FaUserPlus className="text-2xl" />,
      color: "from-orange-500 to-orange-600",
    },
  ];

  return (
    <div className="relative bg-gradient-to-br from-blue-50 to-indigo-100 pt-20 pb-16 overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 bg-white/50"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight">
                <span className="bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">
                  Find a job that suits
                </span>
                <br />
                <span className="bg-gradient-to-r from-indigo-600 to-purple-700 bg-clip-text text-transparent">
                  your interests and skills
                </span>
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl leading-relaxed">
                Discover job opportunities that match your skills and passions.
                Connect with employers seeking talent like yours for rewarding careers.
              </p>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-8 py-4 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-800 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl">
                Find Your Dream Job
              </button>
              <button className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-all duration-300 transform hover:-translate-y-1">
                Post a Job
              </button>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative z-10 transform hover:scale-105 transition-transform duration-300">
              <img 
                src="/heroS.jpg" 
                alt="Career Success" 
                className="rounded-2xl shadow-2xl w-full max-w-lg mx-auto"
              />
            </div>
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-yellow-400 rounded-full opacity-20 animate-pulse"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-400 rounded-full opacity-20 animate-pulse delay-1000"></div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {details.map((element) => (
            <div 
              key={element.id}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${element.color} text-white mb-4`}>
                {element.icon}
              </div>
              <div className="space-y-2">
                <p className="text-2xl md:text-3xl font-bold text-gray-800">
                  {element.title}
                </p>
                <p className="text-gray-600 font-medium">
                  {element.subTitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
