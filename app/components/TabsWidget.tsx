'use client'
import { useState } from 'react';

export default function TabsWidget() {
  const [activeTab, setActiveTab] = useState('about');

  return (
    <div className="bg-white shadow-xl rounded-xl p-6">
      
      <div className="flex gap-4 mb-4">
        {['about', 'experiences', 'recommended'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg font-medium ${
              activeTab === tab ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'
            }`}
          >
            {tab === 'about'
              ? 'About Me'
              : tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      
      <div className="text-gray-800">
        {activeTab === 'about' && (
          <p>Hi! I am Kishan, a passionate developer building web apps.</p>
        )}
        {activeTab === 'experiences' && (
          <p>
            Worked on projects including shopping websites, login pages, and
            games using C++, HTML, CSS, JavaScript, and Node.js.
          </p>
        )}
        {activeTab === 'recommended' && (
          <p>
            Recommended by mentors for dedication, fast learning, and creating
            polished, responsive applications.
          </p>
        )}
      </div>
    </div>
  );
}
