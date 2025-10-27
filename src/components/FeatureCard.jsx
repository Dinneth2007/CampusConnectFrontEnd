/* eslint-disable no-unused-vars */
// components/FeatureCard.jsx
import React from 'react';

export const FeatureCard = ({ icon: Icon, title, description, gradient }) => {
  return (
    <div className="group relative bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      {/* Icon */}
      <div className={`inline-flex w-14 h-14 rounded-xl items-center justify-center mb-5 bg-gradient-to-br ${gradient}`}>
        <Icon className="w-7 h-7 text-white" />
      </div>

      {/* Title */}
      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
        {title}
      </h3>

      {/* Description */}
      <p className="text-gray-600 leading-relaxed">
        {description}
      </p>

      {/* Hover indicator */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </div>
  );
};