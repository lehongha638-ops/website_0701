
import React from 'react';

const VideoSection: React.FC = () => {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <div className="relative group overflow-hidden rounded-xl shadow-2xl max-w-5xl mx-auto aspect-video cursor-pointer">
           <img 
            src="https://i.imgur.com/O6a7Y5A.jpeg" 
            className="w-full h-full object-cover brightness-75 group-hover:scale-105 transition-transform duration-700" 
            alt="Video Preview"
          />
           <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 bg-red-600 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                <div className="w-0 h-0 border-t-[15px] border-t-transparent border-l-[25px] border-l-white border-b-[15px] border-b-transparent ml-2"></div>
              </div>
           </div>
           <div className="absolute bottom-0 left-0 right-0 p-12 text-left bg-gradient-to-t from-black/80 to-transparent">
              <h3 className="text-white text-4xl font-black mb-2">BẬT NĂNG LƯỢNG - VƯƠN TẦM CAO</h3>
              <p className="text-white/80 text-lg font-medium">Hành trình trải nghiệm thực tế tại Trường Nguyễn Bỉnh Khiêm</p>
           </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
