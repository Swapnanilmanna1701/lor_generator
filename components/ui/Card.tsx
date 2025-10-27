
import React from 'react';

interface CardProps {
    children: React.ReactNode;
    className?: string;
}

const Card: React.FC<CardProps> = ({ children, className = '' }) => {
    return (
        <div className={`bg-white border border-gray-200 shadow-lg rounded-lg p-6 md:p-8 ${className}`}>
            {children}
        </div>
    );
};

export default Card;