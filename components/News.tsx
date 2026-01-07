
import React from 'react';
import { NewsItem } from '../App';

interface NewsProps {
  onSelectArticle: (article: NewsItem) => void;
}

const News: React.FC<NewsProps> = ({ onSelectArticle }) => {
  const newsItems: NewsItem[] = [
    { 
      date: '15/12/2025', 
      title: 'Hội nghị Giáo dục nghề nghiệp năm 2025', 
      excerpt: 'Bộ Giáo dục và Đào tạo tổ chức hội nghị về định hướng...',
      image: 'https://picsum.photos/id/1040/800/600',
      content: 'Nội dung chi tiết hội nghị giáo dục nghề nghiệp.'
    },
    { 
      date: '10/12/2025', 
      title: 'Triển khai Nghị quyết số 71 của Đảng', 
      excerpt: 'Đảng ủy Bộ GDĐT chuẩn bị triển khai hội nghị học tập...',
      image: 'https://picsum.photos/id/1041/800/600',
      content: 'Nội dung chi tiết nghị quyết 71.'
    },
    { 
      date: '05/12/2025', 
      title: 'Lễ khai giảng năm học mới tưng bừng', 
      excerpt: 'Trường Tiểu Học Nguyễn Bỉnh Khiêm long trọng tổ chức...',
      image: 'https://picsum.photos/id/1042/800/600',
      content: 'Nội dung chi tiết lễ khai giảng.'
    }
  ];

  const handleViewAllNews = () => {
    alert('Đang tải danh sách tin tức cũ hơn...');
  };

  return (
    <section id="tin-tuc" className="py-[86px] bg-gray-50 scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16 relative">
           <h2 className="text-5xl md:text-6xl font-black text-[#102E50] font-roboto leading-[1.35] inline-block tracking-tight">
             Tin tức mới nhất
             <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 bg-orange-600 rounded-full" />
           </h2>
           
           <div className="absolute right-0 bottom-0 hidden md:flex space-x-2">
              <button className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-[#102E50] hover:text-white transition-all shadow active:scale-90 font-bold font-roboto">❮</button>
              <button className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-[#102E50] hover:text-white transition-all shadow active:scale-90 font-bold font-roboto">❯</button>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {newsItems.map((news, i) => (
            <div 
              key={i} 
              className="relative rounded-2xl overflow-hidden group cursor-pointer h-[480px] shadow-xl border border-gray-100"
              onClick={() => onSelectArticle(news)}
            >
              <img src={news.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={news.title} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent"></div>
              <div className="absolute bottom-0 p-8 w-full">
                 <span className="text-orange-400 text-[18px] font-normal mb-2 block font-roboto tracking-widest">{news.date}</span>
                 <h4 className="text-white text-2xl font-black mb-4 leading-tight group-hover:text-orange-400 transition-colors font-roboto">
                   {news.title}
                 </h4>
                 <div className="flex items-center gap-3">
                   <button className="bg-orange-600 text-white px-8 py-3 rounded-xl font-black text-[18px] shadow-lg transform group-hover:-translate-y-1 transition-all font-roboto active:bg-orange-700 active:scale-95">
                     Xem thêm
                   </button>
                 </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
           <button 
            onClick={handleViewAllNews}
            className="bg-[#102E50] text-white px-12 py-4 font-black rounded-xl shadow-xl hover:bg-orange-600 transition-all font-roboto text-[18px] active:scale-95 hover:-translate-y-1"
           >
             Xem tất cả tin tức
           </button>
        </div>
      </div>
    </section>
  );
};

export default News;
