import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="bg-gray-800 shadow-lg">
            <div className="container mx-auto px-4 py-6 text-center">
                <h1 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300">
                    Professional Letter of Recommendation Generator
                </h1>
                <p className="mt-2 text-md text-gray-400">
                    Create personalized, credible letters of recommendation for college admissions, jobs, and scholarships.
                </p>
            </div>
        </header>
    );
};

export default Header;
