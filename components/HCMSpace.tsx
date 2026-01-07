
import React, { useState, useRef } from 'react';
import { NewsItem } from '../App';

interface HCMSpaceProps {
  onSelectArticle: (article: NewsItem) => void;
}

const HCMSpace: React.FC<HCMSpaceProps> = ({ onSelectArticle }) => {
  const [portraitImage, setPortraitImage] = useState('https://upload.wikimedia.org/wikipedia/commons/1/1c/H%E1%BB%93_Ch%C3%AD_Minh_1946.jpg');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const hcmContent: Record<string, NewsItem> = {
    'cuo-doi': {
      title: 'Cuộc đời và sự nghiệp Chủ tịch Hồ Chí Minh',
      date: 'Lịch sử dân tộc',
      excerpt: 'Tìm hiểu về hành trình vĩ đại của vị lãnh tụ kính yêu.',
      image: 'https://upload.wikimedia.org/wikipedia/commons/1/1c/H%E1%BB%93_Ch%C3%AD_Minh_1946.jpg',
      content: 'Chủ tịch Hồ Chí Minh, vị lãnh tụ thiên tài của Đảng và nhân dân ta, người thầy vĩ đại của cách mạng Việt Nam, Anh hùng giải phóng dân tộc, Danh nhân văn hóa thế giới. Người đã hiến dâng trọn đời mình cho độc lập của Tổ quốc, tự do của nhân dân.'
    },
    'nghien-cuu': {
      title: 'Nghiên cứu tư tưởng Hồ Chí Minh',
      date: 'Chuyên đề học thuật',
      excerpt: 'Khám phá giá trị tư tưởng Hồ Chí Minh trong thời đại mới.',
      image: 'https://i.imgur.com/O6a7Y5A.jpeg',
      content: 'Tư tưởng Hồ Chí Minh là một hệ thống quan điểm toàn diện và sâu sắc về những vấn đề cơ bản của cách mạng Việt Nam, kết quả của sự vận dụng và phát triển sáng tạo chủ nghĩa Mác-Lênin vào điều kiện cụ thể của nước ta.'
    },
    'loi-day': {
      title: 'Những lời dạy của Bác',
      date: 'Giáo dục thiếu nhi',
      excerpt: 'Năm điều Bác Hồ dạy và những lời dặn dò quý báu cho thế hệ trẻ.',
      image: 'https://i.imgur.com/O6a7Y5A.jpeg',
      content: '"Các vua Hùng đã có công dựng nước, Bác cháu ta phải cùng nhau giữ lấy nước". Những lời dạy của Bác luôn là kim chỉ nam, là động lực để các thế hệ học sinh không ngừng phấn đấu, rèn luyện.'
    },
    'tac-pham': {
      title: 'Tác phẩm của Chủ tịch Hồ Chí Minh',
      date: 'Văn hóa & Di sản',
      excerpt: 'Những tác phẩm bất hủ để lại kho tàng tri thức vô giá.',
      image: 'https://i.imgur.com/O6a7Y5A.jpeg',
      content: 'Từ "Bản án chế độ thực dân Pháp", "Đường Kách mệnh" đến "Tuyên ngôn Độc lập" và "Di chúc", các tác phẩm của Người không chỉ có giá trị lịch sử mà còn là những kiệt tác văn chương đồ sộ.'
    }
  };

  const menuItems = [
    { key: 'cuo-doi', label: 'Cuộc đời, sự nghiệp của Bác', icon: '👤' },
    { key: 'nghien-cuu', label: 'Nghiên cứu tư tưởng Hồ Chí Minh', icon: '📖' },
    { key: 'loi-day', label: 'Những lời dạy của Bác', icon: '✨' },
    { key: 'tac-pham', label: 'Tác phẩm của Chủ tịch Hồ Chí Minh', icon: '📝' },
    { key: '3d', label: 'Tham quan Bảo tàng 3D', icon: '🏛️', isExternal: true }
  ];

  const handleAction = (item: any) => {
    if (item.isExternal) {
      window.open('https://baotanghochiminh.vn/', '_blank');
    } else {
      onSelectArticle(hcmContent[item.key]);
    }
  };

  return (
    <section id="khong-gian-ho-chi-minh" className="py-[86px] bg-[#fdfaf5] relative overflow-hidden scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-roboto text-5xl md:text-6xl font-black text-[#102E50] mb-4 relative inline-block leading-[1.3]">
            Không gian văn hóa Hồ Chí Minh
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 bg-[#b91c1c] rounded-full" />
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Left Side: Portrait */}
          <div className="lg:w-5/12 flex justify-center">
            <div className="relative group max-w-sm">
              <div className="absolute -inset-4 border-2 border-[#b91c1c]/20 rounded-2xl pointer-events-none"></div>
              <div className="relative overflow-hidden rounded-xl shadow-2xl border-8 border-white">
                <img 
                  src={portraitImage} 
                  alt="Chủ tịch Hồ Chí Minh" 
                  className="w-full h-auto object-cover"
                />
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white font-bold font-roboto text-[18px]"
                >
                  Thay đổi hình ảnh
                </button>
              </div>
            </div>
          </div>

          {/* Right Side: Red Professional Buttons */}
          <div className="lg:w-7/12 flex flex-col gap-4 w-full">
            {menuItems.map((item) => (
              <button
                key={item.key}
                onClick={() => handleAction(item)}
                className="group flex items-center gap-5 bg-[#b91c1c] text-white p-5 rounded-xl shadow-lg hover:bg-[#991b1b] hover:translate-x-2 transition-all text-left border-b-4 border-black/20"
              >
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-3xl shrink-0 grayscale group-hover:grayscale-0 transition-all shadow-inner">
                  {item.icon}
                </div>
                <div className="flex-grow">
                  <h3 className="text-[18px] font-black leading-tight font-roboto">{item.label}</h3>
                </div>
                <div className="text-2xl opacity-0 group-hover:opacity-100 transition-opacity translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300">→</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <input 
        type="file" 
        ref={fileInputRef} 
        className="hidden" 
        accept="image/*" 
        onChange={(e) => {
          if (e.target.files?.[0]) {
            const reader = new FileReader();
            reader.onload = () => setPortraitImage(reader.result as string);
            reader.readAsDataURL(e.target.files[0]);
          }
        }} 
      />
    </section>
  );
};

export default HCMSpace;
