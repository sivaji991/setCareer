
// import { FaMicrosoft, FaApple } from "react-icons/fa";
// import { SiTesla } from "react-icons/si";

// const PopularCompanies = () => {
//   const companies = [
//     {
//       id: 1,
//       title: "Microsoft",
//       location: "Millennium City Centre, Gurugram",
//       openPositions: 10,
//       icon: <FaMicrosoft />,
//     },
//     {
//       id: 2,
//       title: "Tesla",
//       location: "Millennium City Centre, Gurugram",
//       openPositions: 5,
//       icon: <SiTesla />,
//     },
//     {
//       id: 3,
//       title: "Apple",
//       location: "Millennium City Centre, Gurugram",
//       openPositions: 20,
//       icon: <FaApple />,
//     },
//   ];
//   return (
//     <div className="companies">
//       <div className="container">
//         <h3>TOP COMPANIES</h3>
//         <div className="banner">
//           {companies.map((element) => {
//             return (
//               <div className="card" key={element.id}>
//                 <div className="content">
//                   <div className="icon">{element.icon}</div>
//                   <div className="text">
//                     <p>{element.title}</p>
//                     <p>{element.location}</p>
//                   </div>
//                 </div>
//                 <button>Open Positions {element.openPositions}</button>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PopularCompanies;


//---------

import { FaMicrosoft, FaApple } from "react-icons/fa";
import { SiTesla } from "react-icons/si";

const PopularCompanies = () => {
  const companies = [
    {
      id: 1,
      title: "Microsoft",
      location: "Millennium City Centre, Gurugram",
      openPositions: 10,
      icon: <FaMicrosoft className="text-3xl" />,
      color: "from-blue-500 to-blue-700",
      jobs: 10
    },
    {
      id: 2,
      title: "Tesla",
      location: "Millennium City Centre, Gurugram",
      openPositions: 5,
      icon: <SiTesla className="text-3xl" />,
      color: "from-red-500 to-red-700",
      jobs: 5
    },
    {
      id: 3,
      title: "Apple",
      location: "Millennium City Centre, Gurugram",
      openPositions: 20,
      icon: <FaApple className="text-3xl" />,
      color: "from-gray-600 to-gray-800",
      jobs: 20
    },
  ];

  return (
    <div className="bg-gradient-to-br from-blue-900 to-indigo-900 py-20 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Top <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Companies</span>
          </h2>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto">
            Join leading companies that are hiring talented professionals like you.
          </p>
        </div>

        {/* Companies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {companies.map((company) => (
            <div 
              key={company.id}
              className="group bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:border-white/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* Company Header */}
              <div className="flex items-center space-x-4 mb-6">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${company.color} text-white group-hover:scale-110 transition-transform duration-300`}>
                  {company.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">
                    {company.title}
                  </h3>
                  <p className="text-blue-200 text-sm">
                    {company.location}
                  </p>
                </div>
              </div>

              {/* Open Positions */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-blue-200">Open Positions</span>
                  <span className="text-white font-bold text-lg">
                    {company.jobs}
                  </span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-cyan-400 to-blue-400 h-2 rounded-full transition-all duration-1000 group-hover:bg-gradient-to-r group-hover:from-green-400 group-hover:to-cyan-400"
                    style={{ width: `${(company.jobs / 20) * 100}%` }}
                  ></div>
                </div>
              </div>

              {/* CTA Button */}
              <button className="w-full bg-white/20 hover:bg-white/30 text-white py-3 px-6 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 border border-white/30 hover:border-white/50 group-hover:bg-gradient-to-r group-hover:from-cyan-500 group-hover:to-blue-500 group-hover:border-transparent">
                View Open Positions
              </button>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-blue-200 mb-6">
            {"Don't see your dream company? Explore more opportunities"}
          </p>
          <button className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-12 py-4 rounded-xl font-semibold hov  er:from-cyan-600 hover:to-blue-600 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl">
            Browse All Companies
          </button>
        </div>
      </div>
    </div>
  );
};

export default PopularCompanies;

