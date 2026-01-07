
import React, { useEffect } from 'react';
import { NewsItem } from '../App';

interface ArticleDetailProps {
  article: NewsItem;
  onBack: () => void;
}

const ArticleDetail: React.FC<ArticleDetailProps> = ({ article, onBack }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [article]);

  return (
    <div className="py-12 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-[18px] font-black text-[#E78B48] mb-8 tracking-widest font-roboto stagger-item">
          <button 
            onClick={onBack} 
            className="hover:text-[#102E50] transition-colors flex items-center gap-1 group font-black"
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span> Trang chủ
          </button>
          <span className="text-gray-300 font-normal">/</span>
          <span className="text-[#102E50]/50 truncate font-black">Tin tức chi tiết</span>
        </nav>

        {/* Header Section */}
        <div className="mb-10 stagger-item" style={{ animationDelay: '0.5s' }}>
          <span className="inline-block bg-[#FCF9EA] text-[#E78B48] px-4 py-1 rounded-md text-[18px] font-bold mb-4 font-roboto">
            {article.date}
          </span>
          <h1 className="font-roboto text-4xl md:text-5xl lg:text-6xl font-black text-black leading-[1.3] mb-6">
            {article.title}
          </h1>
          <p className="text-2xl text-gray-700 italic border-l-4 border-[#E78B48] pl-6 py-2 font-normal font-roboto">
            {article.excerpt}
          </p>
        </div>

        {/* Main Image */}
        <div className="mb-12 rounded-3xl overflow-hidden shadow-2xl h-[300px] md:h-[550px] border-8 border-white stagger-item" style={{ animationDelay: '0.6s' }}>
          <img 
            src={article.image} 
            alt={article.title} 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Main Content Body - Changed font-thin to font-normal for better readability */}
        <div className="prose prose-xl max-w-none text-black leading-relaxed mb-16 font-normal font-roboto">
          <p className="text-[20px] mb-8 reveal font-normal text-black">
            {article.content}
          </p>
          <p className="text-[20px] mb-8 reveal font-normal text-black">
            Hành trình giáo dục tại Nguyễn Bỉnh Khiêm không chỉ dừng lại ở những con số, mà còn là sự trưởng thành trong nhận thức và tâm hồn của các em. Chúng tôi tin rằng mỗi bài viết, mỗi hoạt động đều mang lại những giá trị tích cực lan tỏa đến cộng đồng phụ huynh và học sinh.
          </p>
          
          <div className="bg-gray-50 p-10 rounded-3xl border-2 border-dashed border-[#102E50]/10 my-12 reveal">
            <h4 className="font-roboto text-3xl font-black mb-6 text-[#102E50]">Lưu ý dành cho phụ huynh:</h4>
            <ul className="space-y-4 text-[18px]">
              <li className="flex items-start gap-3">
                <span className="text-[#E78B48] text-[18px] font-bold">✔</span>
                <span className="text-black font-medium">Theo dõi thông báo mới nhất qua sổ liên lạc điện tử.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#E78B48] text-[18px] font-bold">✔</span>
                <span className="text-black font-medium">Các hoạt động ngoại khóa yêu cầu đăng ký trước ít nhất 3 ngày.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#E78B48] text-[18px] font-bold">✔</span>
                <span className="text-black font-medium">Liên hệ hotline hỗ trợ nếu cần cung cấp thêm tài liệu học tập.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Back button */}
        <div className="flex justify-center border-t border-gray-100 pt-16 mb-20 reveal">
          <button 
            onClick={onBack}
            className="group bg-[#102E50] text-white px-12 py-5 rounded-2xl font-black tracking-widest hover:bg-orange-600 transition-all shadow-2xl font-roboto text-[18px] active:scale-95 flex items-center gap-3"
          >
            <span className="text-3xl group-hover:-translate-x-2 transition-transform">←</span> Quay lại trang chủ
          </button>
        </div>
      </div>
    </div>
  );
};

export default ArticleDetail;
