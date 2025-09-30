import React from 'react';

export const ImagePlaceholder: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center text-gray-500 w-full h-full">
      <svg xmlns="http://www.w3.org/2000/svg" className="w-20 h-20 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
      <h3 className="text-xl font-semibold text-gray-400">تصاویر شما اینجا نمایش داده می‌شوند</h3>
      <p className="mt-1">
        یک توضیح در کادر بالا بنویسید و دکمه "تولید تصویر" را بزنید.
      </p>
    </div>
  );
};