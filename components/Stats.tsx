
import React from 'react';
import { NewsItem } from '../App';

interface StatsProps {
  onSelectArticle: (article: NewsItem) => void;
}

const Stats: React.FC<StatsProps> = ({ onSelectArticle }) => {
  const stats = [
    { label: 'Năm thành lập', value: '20', sub: 'Hơn 2 thập kỷ phát triển' },
    { label: 'Học sinh giỏi', value: '98', sub: 'Tỷ lệ đạt chuẩn mỗi năm %' },
    { label: 'Cơ sở vật chất', value: 'Chuẩn', sub: 'Quốc gia Mức độ 2' },
  ];

  const handleEnvironmentClick = () => {
    onSelectArticle({
      title: 'Môi trường Sạch - Đẹp - An Toàn tại Nguyễn Bỉnh Khiêm',
      date: 'Tiêu chuẩn trường học',
      excerpt: 'Môi trường học tập lý tưởng là nền tảng cho sự phát triển toàn diện của trẻ.',
      image: 'https://i.imgur.com/O6a7Y5A.jpeg',
      content: 'Trường Tiểu học Nguyễn Bỉnh Khiêm tự hào xây dựng hệ thống cơ sở vật chất đạt chuẩn quốc gia. "Sạch" trong vệ sinh học đường, "Đẹp" trong cảnh quan sư phạm và "An Toàn" trong mọi hoạt động vui chơi, học tập. Chúng tôi tin rằng một không gian xanh - sạch - đẹp sẽ khơi gợi cảm hứng sáng tạo và giúp các em học sinh có tâm thế tốt nhất mỗi khi tới trường.'
    });
  };

  return (
    <section className="py-[72px] bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-black mb-12 flex items-center font-roboto leading-[1.3] reveal">
          Thành tích <span className="text-orange-600 ml-2">nổi bật</span>
          <div className="h-0.5 flex-grow bg-gray-100 ml-6 hidden md:block"></div>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {stats.map((s, i) => (
            <div key={i} className="flex flex-col border-l-4 border-orange-500 pl-6 py-2 hover:bg-gray-50 transition-colors reveal">
              <span className="text-7xl font-black text-orange-600 mb-2 leading-none font-roboto">{s.value}</span>
              <span className="text-[18px] font-normal text-[#102E50] font-roboto">{s.label}</span>
              <span className="text-[18px] text-gray-500 font-normal">{s.sub}</span>
            </div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-gray-50 p-8 rounded-sm reveal">
           <img src="https://i.imgur.com/O6a7Y5A.jpeg" className="rounded shadow-lg h-64 object-cover w-full" alt="School life" />
           <div className="space-y-4">
              <h3 className="text-3xl font-black text-[#102E50] font-roboto leading-[1.3]">Về chúng tôi</h3>
              <p className="text-[18px] text-gray-600 leading-relaxed font-normal">
                Trường Tiểu học Nguyễn Bỉnh Khiêm luôn nằm trong top các trường tiểu học có thành tích xuất sắc nhất thành phố với đội ngũ giáo viên tận tâm và chương trình học hiện đại.
              </p>
              <button 
                onClick={handleEnvironmentClick}
                className="flex items-center text-orange-600 font-bold hover:text-orange-700 transition-colors group font-roboto text-[18px]"
              >
                Môi trường Sạch - Đẹp - An Toàn 
                <span className="ml-2 text-3xl group-hover:translate-x-2 transition-transform">→</span>
              </button>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
