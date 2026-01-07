
import React, { useState } from 'react';

const WorkPlan: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const allPlans = [
    { title: 'Thi đua tuần 11 (15-21/11/24)', date: '25/11/2024', fileName: 't11_2511202415.xlsx' },
    { title: 'Thi đua tuần 9 (1-7/11/24)', date: '14/11/2024', fileName: 't11_141120248.xlsx' },
    { title: 'Thi đua tháng 10 (4-31/10/24)', date: '04/11/2024', fileName: 't10_41120249.xlsx' },
    { title: 'Kết quả thi đua tháng 4 ( 5/4 - 7/5/24 )', date: '15/05/2024', fileName: null },
    // Dữ liệu bổ sung khi nhấn Xem tất cả
    { title: 'Kế hoạch công tác tháng 12/2024', date: '01/12/2024', fileName: 'kh_thang12.pdf' },
    { title: 'Thi đua tuần 8 (25-31/10/24)', date: '02/11/2024', fileName: 't8_2024.xlsx' },
    { title: 'Thông báo về việc nghỉ lễ học kỳ 1', date: '20/10/2024', fileName: 'tb_nghile.pdf' },
    { title: 'Kết quả thi đua học kỳ 2 năm học 2023-2024', date: '30/05/2024', fileName: 'kq_hk2_2324.xlsx' }
  ];

  const displayedPlans = isExpanded ? allPlans : allPlans.slice(0, 4);

  const handlePlanClick = (title: string) => {
    alert(`Đang mở chi tiết: ${title}`);
  };

  const handleDownload = (e: React.MouseEvent, fileName: string) => {
    e.stopPropagation();
    alert(`Đang tải tệp: ${fileName}`);
  };

  return (
    <section id="su-kien" className="py-[86px] bg-gray-50 scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4">
        
        <div className="text-center mb-16 relative reveal">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#102E50] font-roboto leading-[1.35] inline-block tracking-tight">
            Văn bản thi đua / kế hoạch
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 bg-orange-600 rounded-full" />
          </h2>
        </div>
        
        <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 p-8 md:p-14 relative overflow-hidden reveal">
          
          <div className="flex justify-end mb-8">
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="group text-[18px] font-bold text-[#102E50] tracking-wider flex items-center gap-2 hover:text-orange-600 transition-all font-roboto active:scale-95"
            >
              {isExpanded ? 'Thu gọn danh mục' : 'Xem tất cả danh mục'} 
              <span className={`text-xl transition-transform ${isExpanded ? 'rotate-180' : 'group-hover:translate-x-1'}`}>
                {isExpanded ? '↑' : '→'}
              </span>
            </button>
          </div>

          <div className="flex flex-col transition-all duration-500">
            {displayedPlans.map((item, index) => (
              <div 
                key={index} 
                className="group border-b border-gray-100 last:border-0 py-4 first:pt-0 transition-all animate-fade-in-down"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-grow">
                    <h4 
                      onClick={() => handlePlanClick(item.title)}
                      className="font-roboto text-xl font-bold text-[#102E50] cursor-pointer hover:text-orange-600 transition-colors leading-tight mb-3"
                    >
                      {item.title}
                    </h4>

                    {item.fileName && (
                      <div 
                        onClick={(e) => handleDownload(e, item.fileName!)}
                        className="inline-flex items-center gap-3 bg-[#f8fafc] hover:bg-gray-100 px-4 py-2 rounded-xl border border-gray-100 cursor-pointer transition-all active:scale-95"
                      >
                        <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M13 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V9L13 2Z" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M13 2V9H20" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <span className="text-[18px] font-normal text-gray-400 font-roboto uppercase tracking-tighter">TỆP:</span>
                          <span className="text-[18px] font-normal text-[#102E50] font-roboto truncate max-w-[120px] md:max-w-none">
                            {item.fileName}
                          </span>
                        </div>

                        <div className="w-7 h-7 bg-[#102E50] text-white rounded-full flex items-center justify-center ml-1 group-hover:bg-orange-600 transition-colors">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M7 10l5 5 5-5M12 15V3" />
                          </svg>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="shrink-0 ml-4">
                    <span className="bg-[#FCF9EA] text-[#E78B48] text-[18px] font-normal px-3 py-1 rounded-full font-roboto whitespace-nowrap">
                      {item.date}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkPlan;
