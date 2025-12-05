// import {
//   MdOutlineDesignServices,
//   MdOutlineWebhook,
//   MdAccountBalance,
//   MdOutlineAnimation,
// } from "react-icons/md";
// import { TbAppsFilled } from "react-icons/tb";
// import { FaReact } from "react-icons/fa";
// import { GiArtificialIntelligence } from "react-icons/gi";
// import { IoGameController } from "react-icons/io5";

// const PopularCategories = () => {
//   const categories = [
//     {
//       id: 1,
//       title: "Graphics & Design",
//       subTitle: "305 Open Positions",
//       icon: <MdOutlineDesignServices />,
//     },
//     {
//       id: 2,
//       title: "Mobile App Development",
//       subTitle: "500 Open Positions",
//       icon: <TbAppsFilled />,
//     },
//     {
//       id: 3,
//       title: "Frontend Web Development",
//       subTitle: "200 Open Positions",
//       icon: <MdOutlineWebhook />,
//     },
//     {
//       id: 4,
//       title: "MERN STACK Development",
//       subTitle: "1000+ Open Postions",
//       icon: <FaReact />,
//     },
//     {
//       id: 5,
//       title: "Account & Finance",
//       subTitle: "150 Open Positions",
//       icon: <MdAccountBalance />,
//     },
//     {
//       id: 6,
//       title: "Artificial Intelligence",
//       subTitle: "867 Open Positions",
//       icon: <GiArtificialIntelligence />,
//     },
//     {
//       id: 7,
//       title: "Video Animation",
//       subTitle: "50 Open Positions",
//       icon: <MdOutlineAnimation />,
//     },
//     {
//       id: 8,
//       title: "Game Development",
//       subTitle: "80 Open Positions",
//       icon: <IoGameController />,
//     },
//   ];
//   return (
//     <div className="categories">
//       <h3>POPULAR CATEGORIES</h3>
//       <div className="banner">
//         {categories.map((element) => {
//           return (
//             <div className="card" key={element.id}>
//               <div className="icon">{element.icon}</div>
//               <div className="text">
//                 <p>{element.title}</p>
//                 <p>{element.subTitle}</p>
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default PopularCategories;


import {
  MdOutlineDesignServices,
  MdOutlineWebhook,
  MdAccountBalance,
  MdOutlineAnimation,
} from "react-icons/md";
import { TbAppsFilled } from "react-icons/tb";
import { FaReact } from "react-icons/fa";
import { GiArtificialIntelligence } from "react-icons/gi";
import { IoGameController } from "react-icons/io5";

const PopularCategories = () => {
  const categories = [
    {
      id: 1,
      title: "Graphics & Design",
      subTitle: "305 Open Positions",
      icon: <MdOutlineDesignServices />,
      color: "from-pink-500 to-rose-500",
      jobs: 305
    },
    {
      id: 2,
      title: "Mobile App Development",
      subTitle: "500 Open Positions",
      icon: <TbAppsFilled />,
      color: "from-blue-500 to-cyan-500",
      jobs: 500
    },
    {
      id: 3,
      title: "Frontend Web Development",
      subTitle: "200 Open Positions",
      icon: <MdOutlineWebhook />,
      color: "from-green-500 to-emerald-500",
      jobs: 200
    },
    {
      id: 4,
      title: "MERN STACK Development",
      subTitle: "1000+ Open Positions",
      icon: <FaReact />,
      color: "from-cyan-500 to-blue-500",
      jobs: 1000
    },
    {
      id: 5,
      title: "Account & Finance",
      subTitle: "150 Open Positions",
      icon: <MdAccountBalance />,
      color: "from-purple-500 to-indigo-500",
      jobs: 150
    },
    {
      id: 6,
      title: "Artificial Intelligence",
      subTitle: "867 Open Positions",
      icon: <GiArtificialIntelligence />,
      color: "from-orange-500 to-red-500",
      jobs: 867
    },
    {
      id: 7,
      title: "Video Animation",
      subTitle: "50 Open Positions",
      icon: <MdOutlineAnimation />,
      color: "from-yellow-500 to-amber-500",
      jobs: 50
    },
    {
      id: 8,
      title: "Game Development",
      subTitle: "80 Open Positions",
      icon: <IoGameController />,
      color: "from-indigo-500 to-purple-500",
      jobs: 80
    },
  ];

  return (
    <div className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Popular <span className="bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">Categories</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore jobs across various domains and find the perfect match for your skills and interests.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <div 
              key={category.id}
              className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 cursor-pointer"
            >
              {/* Icon */}
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${category.color} text-white mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <span className="text-2xl">{category.icon}</span>
              </div>
              
              {/* Content */}
              <div className="space-y-3">
                <h3 className="text-xl font-bold text-gray-800 group-hover:text-gray-900 transition-colors">
                  {category.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {category.subTitle}
                </p>
                <div className="flex items-center justify-between pt-4">
                  <span className="text-sm text-gray-500">
                    {category.jobs}+ jobs
                  </span>
                  <button className="text-blue-600 hover:text-blue-700 font-medium text-sm group-hover:translate-x-1 transition-transform duration-300">
                    Explore →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="bg-white text-blue-600 border-2 border-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-blue-600 hover:text-white transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl">
            View All Categories
          </button>
        </div>
      </div>
    </div>
  );
};

export default PopularCategories;

