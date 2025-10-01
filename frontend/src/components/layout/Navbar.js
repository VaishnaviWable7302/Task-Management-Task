import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';

const Navbar = () => {
  const { isAuthenticated, logout } = useContext(AuthContext);

  const onLogout = () => {
    logout();
  };

  const authLinks = (
    <div className="flex items-center">
      <button
        onClick={onLogout}
        className="text-white hover:text-gray-200"
      >
        Logout
      </button>
    </div>
  );

  const guestLinks = (
    <div className="flex items-center space-x-4">
      <Link to="/register" className="text-white hover:text-gray-200">
        Register
      </Link>
      <Link to="/login" className="bg-white text-primary-600 hover:bg-gray-100 px-3 py-1 rounded">
        Login
      </Link>
    </div>
  );

  return (
    <nav className="bg-primary-600 text-white shadow-md">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-xl font-bold">
            TaskMaster
          </Link>
          {isAuthenticated ? authLinks : guestLinks}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;