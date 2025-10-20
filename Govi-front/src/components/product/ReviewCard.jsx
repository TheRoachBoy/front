import React from "react";

const ReviewCard = ({ username, date, rating, comment }) => (
  <article className="group bg-white/95 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-200/50 hover:shadow-xl hover:border-emerald-200 transition-all duration-300 w-full max-w-md mb-6 hover:-translate-y-1">
    <header className="flex justify-between items-start mb-4">
      <div>
        <h4 className="font-bold text-gray-900 text-lg group-hover:text-emerald-700 transition-colors">
          {username}
        </h4>
        <time className="text-sm text-gray-500">{date}</time>
      </div>
      
      <div className="flex items-center gap-1 text-amber-400">
        {[...Array(5)].map((_, i) => (
          <svg key={i} className={`w-5 h-5 ${i < rating ? 'fill-current' : 'fill-gray-300'}`} viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    </header>
    
    <div className="bg-gray-50 p-4 rounded-xl border-l-4 border-emerald-500">
      <p className="text-gray-700 leading-relaxed">{comment}</p>
    </div>
  </article>
);

export default ReviewCard;