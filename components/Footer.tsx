
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1a1a1a] text-white pt-20 pb-8 px-4 border-t-8 border-orange-600 font-roboto">
      <div className="max-w-7xl mx-auto">
        {/* Sử dụng grid với tỷ lệ cột 2:1:1 để đẩy thông tin sang phải */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr] gap-12 mb-16">
          
          <div className="col-span-1">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center font-black text-[#102E50] text-3xl shadow-xl">NBK</div>
              <div>
                <p className="text-[14px] font-normal opacity-60 uppercase tracking-widest">Trường Tiểu Học</p>
                <p className="text-xl font-black text-white">Nguyễn Bỉnh Khiêm</p>
              </div>
            </div>
            <p className="text-gray-400 font-normal text-[18px] leading-relaxed mb-8 max-w-md">
              Môi trường giáo dục hiện đại, thân thiện, lấy học sinh làm trung tâm của mọi hoạt động.
            </p>
          </div>

          {/* Mục Liên hệ nằm ở giữa phần giới thiệu và kết nối, căn sang phải cột */}
          <div className="lg:justify-self-end">
             <h4 className="text-orange-600 font-black text-xl mb-8 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-1 after:bg-orange-600">LIÊN HỆ</h4>
             <ul className="space-y-4 font-normal text-[18px] text-gray-400">
                <li className="flex items-start gap-3">
                   <span className="text-orange-600 mt-1">📍</span>
                   <span>Quốc lộ 1K, khu phố Tân Hòa, Phường Đông Hòa, TP. Hồ Chí Minh</span>
                </li>
                <li className="flex items-start gap-3">
                   <span className="text-orange-600 mt-1">📞</span>
                   <span>028.xxxx.xxxx</span>
                </li>
                <li className="flex items-start gap-3">
                   <span className="text-orange-600 mt-1">📧</span>
                   <span>contact@nbk.edu.vn</span>
                </li>
             </ul>
          </div>

          {/* Mục Kết nối nằm ở ngoài cùng bên phải */}
          <div className="lg:justify-self-end">
             <h4 className="text-orange-600 font-black text-xl mb-8 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-1 after:bg-orange-600">KẾT NỐI</h4>
             <div className="flex gap-4 mb-8">
                <a href="#" className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors shadow font-bold">f</a>
                <a href="#" className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors shadow font-bold">y</a>
                <a href="#" className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors shadow font-bold">t</a>
             </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-[18px] text-gray-500 font-normal">
          <p>© 2025 Bản quyền thuộc về Trường Tiểu học Nguyễn Bỉnh Khiêm.</p>
          <div className="flex gap-6 mt-4 md:mt-0 font-normal">
             <a href="#" className="hover:text-white">Điều khoản</a>
             <a href="#" className="hover:text-white">Bảo mật</a>
             <a href="#" className="hover:text-white">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
