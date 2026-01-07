
import React from 'react';

const About: React.FC = () => {
  const handleScrollToGallery = () => {
    const gallerySection = document.getElementById('thu-vien');
    if (gallerySection) {
      gallerySection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="gioi-thieu" className="py-[86px] bg-white scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4">
        <div className="max-w-4xl">
          <h2 className="text-5xl md:text-6xl font-black text-[#102E50] mb-8 font-roboto leading-[1.4]">
            Ngôi trường hạnh phúc <br />
            <span className="text-orange-600">Nơi chắp cánh những ước mơ</span>
          </h2>
          
          <div className="space-y-6 text-gray-600 text-xl font-normal leading-relaxed font-roboto">
            <p className="font-normal">
              Tại Trường Tiểu học Nguyễn Bỉnh Khiêm, mỗi ngày đến trường đều là một hành trình khám phá đầy thú vị. Trường xây dựng một không gian nơi các em không chỉ học kiến thức mà còn được nuôi dưỡng tâm hồn, rèn luyện nhân cách trong sự yêu thương của thầy cô.
            </p>
            <p className="font-normal">
              Với tiêu chí <span className="text-[#102E50] font-normal">"Sạch - Đẹp - An Toàn"</span>, nhà trường cam kết mang đến một môi trường giáo dục thân thiện nhất. Tại đây, mỗi bạn nhỏ đều là một cá thể duy nhất, được khuyến khích phát triển tài năng và tự tin thể hiện bản sắc cá nhân của mình.
            </p>
          </div>
          
          <button 
            onClick={handleScrollToGallery}
            className="mt-10 bg-orange-600 text-white font-bold px-10 py-5 rounded shadow-lg hover:bg-orange-700 transition-all flex items-center group font-roboto text-xl active:scale-95"
          >
            Khám phá ngôi trường của bé 
            <span className="ml-3 transform group-hover:translate-x-2 transition-transform text-2xl">↗</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
