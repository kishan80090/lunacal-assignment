'use client';
import { useState } from 'react';

export default function GalleryWidget() {
  
  const [images, setImages] = useState<string[]>([
    'https://via.placeholder.com/150/0000FF/FFFFFF?text=1',
    'https://via.placeholder.com/150/FF0000/FFFFFF?text=2',
    'https://via.placeholder.com/150/00FF00/FFFFFF?text=3',
  ]);

  
  const addImage = () => {
    const randomColor = Math.floor(Math.random() * 16777215).toString(16);
    const newImage = `https://via.placeholder.com/150/${randomColor}/FFFFFF?text=New`;
    setImages([...images, newImage]);
  };

  return (
    <div className="bg-white shadow-xl rounded-xl p-6">
      <h2 className="text-lg font-semibold mb-4">Gallery</h2>

      <div className="grid grid-cols-3 gap-4">
        {images.map((imgUrl, idx) => (
          <img
            key={idx}
            src={imgUrl}
            alt={`Gallery ${idx}`}
            className="w-full h-24 object-cover rounded-lg"
          />
        ))}
      </div>
      
      <button
        onClick={addImage}
        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
      >
        Add Image
      </button>
    </div>
  );
}
