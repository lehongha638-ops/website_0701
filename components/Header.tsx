
import React, { useState } from 'react';

interface HeaderProps {
  onHomeClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onHomeClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { name: 'TRANG CHỦ', id: 'trang-chu', action: onHomeClick },
    { name: 'GIỚI THIỆU', id: 'gioi-thieu' },
    { name: 'TIN TỨC', id: 'tin-tuc' },
    { name: 'KGVHHCM', id: 'khong-gian-ho-chi-minh' },
    { name: 'THƯ VIỆN', id: 'thu-vien' },
    { name: 'LIÊN HỆ', id: 'lien-he' }
  ];

  const handleNavClick = (id: string, action?: () => void) => {
    if (action) {
      action();
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-[1000] w-full">
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-[#0a1f36] to-[#102E50] text-white py-2">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center text-[18px]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-6 bg-[#DA251D] rounded-sm flex items-center justify-center text-[18px] text-[#FFCD00]">
              ★
            </div>
            <span className="font-normal tracking-wider font-roboto">Tiếng Việt | Vietnamese</span>
          </div>
          <div className="hidden md:block opacity-70 italic font-normal font-roboto">
            Chào mừng bạn đến với Trường Tiểu Học Nguyễn Bỉnh Khiêm
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-white shadow-lg border-b border-gray-100 font-roboto">
        <div className="max-w-7xl mx-auto px-4 h-24 flex justify-between items-center">
          <div className="flex items-center gap-4 cursor-pointer" onClick={onHomeClick}>
            <div className="w-14 h-14 md:w-16 md:h-16 bg-[#102E50] rounded-full flex items-center justify-center font-black text-white text-2xl shadow-lg hover:rotate-3 transition-transform font-roboto">
              NBK
            </div>
            <div className="font-roboto">
              <div className="flex flex-col text-[#102E50] leading-[1.1] tracking-tight">
                <span className="text-[13px] font-normal uppercase tracking-widest opacity-80">Trường Tiểu Học</span>
                <span className="text-sm md:text-base lg:text-lg font-black whitespace-nowrap">Nguyễn Bỉnh Khiêm</span>
              </div>
              <p className="text-base text-[#E78B48] uppercase tracking-[0.02em] font-normal mt-1">Sạch - Đẹp - An Toàn</p>
            </div>
          </div>

          {/* Desktop Menu - Buttons stay bold */}
          <ul className="hidden lg:flex items-center gap-8 font-bold text-[18px] tracking-tight font-roboto">
            {menuItems.map((item) => (
              <li key={item.id}>
                <button 
                  onClick={() => handleNavClick(item.id, item.action)}
                  className="hover:text-[#E78B48] relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-[#E78B48] after:transition-all hover:after:w-full transition-colors text-[#102E50] uppercase font-bold"
                >
                  {item.name}
                </button>
              </li>
            ))}
            <button className="p-2.5 bg-[#FCF9EA] rounded-xl text-[#102E50] hover:bg-[#102E50] hover:text-white transition-all shadow-sm font-bold">
              🔍
            </button>
          </ul>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden text-3xl text-[#102E50] font-bold" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 p-6 absolute w-full shadow-2xl animate-fade-in-down font-roboto">
            <ul className="flex flex-col gap-5 font-bold text-[18px]">
              {menuItems.map((item) => (
                <li key={item.id}>
                  <button 
                    onClick={() => handleNavClick(item.id, item.action)}
                    className="block w-full text-left hover:text-[#E78B48] py-2 border-b border-gray-50 last:border-0 uppercase font-bold"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
