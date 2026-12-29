import React from 'react';

const loading = () => {
    return (
        <div>
             <div className="min-h-screen flex flex-col items-center justify-center bg-white">

      {/* Spinner */}
      <div className="w-12 h-12 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>

      {/* Loading Text */}
      <h2 className="text-2xl font-bold text-gray-800 mt-5">
        Loading...
      </h2>

      <p className="text-gray-500 mt-2 text-sm">
        Please wait while we get things ready for you.
      </p>

      <p className="text-blue-600 text-sm font-medium mt-5">
        FIT-LOG
      </p>

    </div>
        </div>
    );
};

export default loading;