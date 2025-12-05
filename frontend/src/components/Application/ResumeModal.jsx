// import React from "react";

// const ResumeModal = ({ imageUrl, onClose }) => {
//   return (
//     <div className="resume-modal">
//       <div className="modal-content">
//         <span className="close" onClick={onClose}>
//           &times;
//         </span>
//         <img src={imageUrl} alt="resume" />
//       </div>
//     </div>
//   );
// };

// export default ResumeModal;


//------------

import PropTypes from "prop-types";
import { FaTimes, FaDownload, FaExpand } from "react-icons/fa";

const ResumeModal = ({ imageUrl, onClose }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = 'resume.jpg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleFullscreen = () => {
    const image = document.querySelector('.resume-image');
    if (image.requestFullscreen) {
      image.requestFullscreen();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="relative max-w-4xl max-h-full w-full">
        {/* Modal Header */}
        <div className="absolute top-4 right-4 z-10 flex space-x-2">
          <button
            onClick={handleDownload}
            className="bg-blue-600 text-white p-3 rounded-full hover:bg-blue-700 transition-colors duration-200 shadow-lg"
            title="Download Resume"
          >
            <FaDownload className="text-lg" />
          </button>
          <button
            onClick={handleFullscreen}
            className="bg-green-600 text-white p-3 rounded-full hover:bg-green-700 transition-colors duration-200 shadow-lg"
            title="Fullscreen"
          >
            <FaExpand className="text-lg" />
          </button>
          <button
            onClick={onClose}
            className="bg-red-600 text-white p-3 rounded-full hover:bg-red-700 transition-colors duration-200 shadow-lg"
            title="Close"
          >
            <FaTimes className="text-lg" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="p-4 bg-gray-800 text-white text-center">
            <h3 className="text-lg font-semibold">Resume Preview</h3>
          </div>
          <div className="max-h-[80vh] overflow-auto p-4">
            <img
              src={imageUrl}
              alt="Resume"
              className="resume-image w-full h-auto rounded-lg shadow-lg max-w-full"
            />
          </div>
          
          {/* Modal Footer */}
          <div className="p-4 bg-gray-50 border-t border-gray-200">
            <div className="flex justify-between items-center text-sm text-gray-600">
              <span>Click the buttons above to download or view in fullscreen</span>
              <span>Use mouse wheel to zoom in/out</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// PropTypes validation
ResumeModal.propTypes = {
  imageUrl: PropTypes.string.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default ResumeModal;