// components/breadcrumb.jsx
import { Link, useNavigate, useLocation } from "react-router-dom";
import { IoChevronBack } from "react-icons/io5";
import { FaHome } from "react-icons/fa";

export default function Breadcrumb({ currentPage, parentPage, parentLink }) {
  const navigate = useNavigate();
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <div className="w-full bg-gray-100 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <nav className="flex items-center space-x-2 text-sm">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center text-[#1C2B46] hover:text-[#C4A35A] transition-colors"
          >
            <IoChevronBack className="mr-1" />
            Back
          </button>
          
          {!isHomePage && (
            <>
              <span className="text-gray-400">|</span>
              <Link 
                to="/" 
                className="flex items-center text-[#1C2B46] hover:text-[#C4A35A] transition-colors"
              >
                <FaHome className="mr-1" />
                Home
              </Link>
            </>
          )}
          
          {parentPage && (
            <>
              <span className="text-gray-400">/</span>
              <Link 
                to={parentLink} 
                className="text-[#1C2B46] hover:text-[#C4A35A] transition-colors"
              >
                {parentPage}
              </Link>
            </>
          )}
          
          {currentPage && (
            <>
              <span className="text-gray-400">/</span>
              <span className="text-gray-600">{currentPage}</span>
            </>
          )}
        </nav>
      </div>
    </div>
  );
}