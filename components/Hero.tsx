
import React from 'react';
import { schoolGateImage } from './ImageData';

const Hero: React.FC = () => {
  return (
    <section id="trang-chu" className="relative h-screen min-h-[600px] flex items-center bg-gray-900 scroll-mt-24">
      <img 
        src={schoolGateImage} 
        alt="School Banner" 
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent opacity-40"></div>
      
      <div className="max-w-7xl mx-auto px-4 relative z-10 w-full">
        <div className="max-w-2xl animate-fade-in-up">
          <div className="flex items-center space-x-4 mb-4">
             <div className="h-1 w-12 bg-orange-500"></div>
             <span className="text-white font-normal tracking-widest uppercase text-[18px] font-roboto">Nguyễn Bỉnh Khiêm Primary School</span>
          </div>
          <h1 className="text-white font-black text-7xl md:text-9xl leading-[1.3] mb-4 font-roboto">
            ƯƠM MẦM<br />
            <span className="text-orange-500">TƯƠNG LAI</span>
          </h1>
          <p className="text-white text-2xl md:text-3xl font-normal opacity-90 mb-10 tracking-wide font-roboto">
            KHƠI DẬY TIỀM NĂNG - VỮNG BƯỚC VƯƠN XA
          </p>
        </div>
      </div>
      
      {/* Decorative slant */}
      <div className="absolute bottom-0 right-0 w-1/3 h-24 bg-white transform skew-y-6 translate-y-12 hidden lg:block"></div>
    </section>
  );
};

export default Hero;
