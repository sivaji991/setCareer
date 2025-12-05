// import  { useContext } from 'react'
// import {Context} from "../../main"
// import {Link} from "react-router-dom"
// import { FaGithub , FaLinkedin} from "react-icons/fa"
// import { SiLeetcode } from "react-icons/si";
// import { RiInstagramFill} from "react-icons/ri"
// function Footer() {
//   const {isAuthorized}  = useContext(Context)
//   return (
//     <footer className= {isAuthorized ? "footerShow" : "footerHide"}>
// <div>&copy; All Rights Reserved by Sivaji.</div>
// <div>
//   <Link to={'https://github.com/sivaji991'} target='github'><FaGithub></FaGithub></Link>
//   <Link to={'https://leetcode.com/u/sivaji_avulamanda/'} target='leetcode'><SiLeetcode></SiLeetcode></Link>
//   <Link to={'https://www.linkedin.com/in/sivaji-avulamanda-533523255/'} target='linkedin'><FaLinkedin></FaLinkedin></Link>
//   <Link to={'https://www.instagram.com/sivaji___a/'} target='instagram'><RiInstagramFill></RiInstagramFill></Link>
// </div>
      
//     </footer>
//   )
// }

// export default Footer



//-----------


import { useContext } from 'react'
import { Context } from "../../main"
import { Link } from "react-router-dom"
import { FaGithub, FaLinkedin, FaHeart, FaCode } from "react-icons/fa"
import { SiLeetcode } from "react-icons/si";
import { RiInstagramFill } from "react-icons/ri"

function Footer() {
  const { isAuthorized } = useContext(Context)
  
  if (!isAuthorized) return null;

  return (
    <footer className="bg-gradient-to-r from-gray-900 to-blue-900 text-white py-8 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Copyright Section */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
              <FaCode className="text-blue-400 text-lg" />
              <span className="text-lg font-semibold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                SetCareer
              </span>
            </div>
            <p className="text-gray-300 text-sm flex items-center justify-center md:justify-start">
              Made with <FaHeart className="text-red-500 mx-1" /> by Sivaji
            </p>
            <p className="text-gray-400 text-xs mt-1">
              &copy; {new Date().getFullYear()} All Rights Reserved
            </p>
          </div>

          {/* Social Links */}
          <div className="text-center">
            <p className="text-gray-300 mb-4 text-sm">Connect with me</p>
            <div className="flex justify-center space-x-6">
              <Link 
                to="https://github.com/sivaji991" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group p-3 bg-gray-800 rounded-full hover:bg-blue-600 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg"
              >
                <FaGithub className="text-xl text-white group-hover:text-white transition-colors" />
              </Link>
              
              <Link 
                to="https://leetcode.com/u/sivaji_avulamanda/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group p-3 bg-gray-800 rounded-full hover:bg-orange-500 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg"
              >
                <SiLeetcode className="text-xl text-white group-hover:text-white transition-colors" />
              </Link>
              
              <Link 
                to="https://www.linkedin.com/in/sivaji-avulamanda-533523255/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group p-3 bg-gray-800 rounded-full hover:bg-blue-500 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg"
              >
                <FaLinkedin className="text-xl text-white group-hover:text-white transition-colors" />
              </Link>
              
              <Link 
                to="https://www.instagram.com/sivaji___a/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group p-3 bg-gray-800 rounded-full hover:bg-pink-600 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg"
              >
                <RiInstagramFill className="text-xl text-white group-hover:text-white transition-colors" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center md:text-right">
            <p className="text-gray-300 mb-3 text-sm">Quick Links</p>
            <div className="flex flex-col space-y-2">
              <Link 
                to="/" 
                className="text-gray-400 hover:text-blue-400 transition-colors duration-200 text-sm"
              >
                Home
              </Link>
              <Link 
                to="/job/getall" 
                className="text-gray-400 hover:text-blue-400 transition-colors duration-200 text-sm"
              >
                Browse Jobs
              </Link>
              <Link 
                to="/applications/me" 
                className="text-gray-400 hover:text-blue-400 transition-colors duration-200 text-sm"
              >
                My Applications
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Border */}
        <div className="border-t border-gray-700 mt-8 pt-6 text-center">
          <p className="text-gray-400 text-xs">
            Building the future of career opportunities, one connection at a time.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
