
import React from 'react';

const Leadership: React.FC = () => {
  const leaders = [
    { initials: 'CTH', name: 'Cô Cần Thị Thúy Hưng', pos: 'Hiệu trưởng', period: '2003 - 2009' },
    { initials: 'LTH', name: 'Cô Lê Thu Hương', pos: 'Hiệu trưởng', period: '2009 - 2013' },
    { initials: 'TTT', name: 'Cô Trần Thị Thanh Thu', pos: 'Hiệu trưởng', period: '2013 - 2020' },
    { initials: 'TTH', name: 'Cô Trịnh Thị Thu Hiền', pos: 'Hiệu trưởng', period: 'Từ 2020 - nay' }
  ];

  return (
    <section className="py-[86px] bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-roboto text-5xl md:text-6xl font-black text-[#102E50] mb-4 relative inline-block leading-[1.35]">
            Ban Lãnh Đạo
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-1 bg-[#E78B48] rounded-full" />
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {leaders.map((l, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-[#102E50] hover:-translate-y-2 transition-transform text-center flex flex-col items-center">
              <div className="w-28 h-28 bg-[#102E50] rounded-xl flex items-center justify-center font-black text-white text-4xl shadow-xl mb-6 font-roboto">
                {l.initials}
              </div>
              <h4 className="font-roboto text-xl font-black text-[#102E50] mb-2 leading-tight">{l.name}</h4>
              <p className="font-roboto text-[18px] font-normal text-[#102E50] mb-1">{l.pos}</p>
              <p className="text-[18px] font-normal text-[#E78B48] mt-2 font-roboto">{l.period}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Leadership;
