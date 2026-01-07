
import React, { useState } from 'react';
import { schoolGateImage, schoolYardImage, classroomImage, eventImage } from './ImageData';

interface GalleryItem {
  url: string;
  title: string;
  type?: 'image' | 'video';
}

const Gallery: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [showAll, setShowAll] = useState(false);

  const initialImages: GalleryItem[] = [
    { url: classroomImage, title: 'Học qua dự án thật (Project-based Learning)', type: 'image' },
    { url: schoolYardImage, title: 'Trải nghiệm học tập thực tế', type: 'image' },
    { url: eventImage, title: 'Chương trình học chuẩn quốc tế', type: 'image' },
    { url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80', title: 'CLB Vẽ sáng tạo & Nghệ thuật', type: 'image' },
    { url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80', title: 'Thư viện thân thiện & Hiện đại', type: 'image' },
    { url: schoolGateImage, title: 'Môi trường Sạch - Đẹp - An Toàn', type: 'image' }
  ];

  const moreImages: GalleryItem[] = [
    { url: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1200&q=80', title: 'Hoạt động đọc sách sáng sớm', type: 'image' },
    { url: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1200&q=80', title: 'Giờ học thể chất ngoài trời', type: 'image' },
    { url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=80', title: 'Giao lưu văn hóa thiếu nhi', type: 'image' }
  ];

  const initialVideos: GalleryItem[] = [
    { url: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=1200&q=80', title: 'Video: Hoạt động ngoại khóa', type: 'video' },
    { url: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1200&q=80', title: 'Video: Lễ khai giảng 2024', type: 'video' },
    { url: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1200&q=80', title: 'Video: Hội thao học đường', type: 'video' }
  ];

  const moreVideos: GalleryItem[] = [
    { url: 'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1200&q=80', title: 'Video: Cuộc thi hùng biện tiếng Anh', type: 'video' },
    { url: 'https://images.unsplash.com/photo-1534643960519-11ad79bc19df?auto=format&fit=crop&w=1200&q=80', title: 'Video: Gala văn nghệ cuối năm', type: 'video' },
    { url: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1200&q=80', title: 'Video: Một ngày của bé tại trường', type: 'video' }
  ];

  const imagesToDisplay = showAll ? [...initialImages, ...moreImages] : initialImages;
  const videosToDisplay = showAll ? [...initialVideos, ...moreVideos] : initialVideos;

  const handleItemClick = (item: GalleryItem) => {
    setSelectedItem(item);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedItem(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <section id="thu-vien" className="py-[86px] bg-white scroll-mt-28">
      <div className="max-w-[1400px] mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="font-roboto text-5xl md:text-6xl font-black text-[#102E50] mb-4 relative inline-block leading-[1.35]">
            Thư viện ảnh, video
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 bg-orange-600 rounded-full" />
          </h2>
        </div>

        <div className="mb-24">
          <div className="flex items-center gap-4 mb-10 border-b border-gray-100 pb-4">
            <h3 className="font-roboto text-2xl font-black text-[#102E50] tracking-wider uppercase">Hình ảnh</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12 transition-all duration-700">
            {imagesToDisplay.map((img, i) => (
              <div key={i} className="group flex flex-col cursor-pointer animate-fade-in" onClick={() => handleItemClick(img)}>
                <div className="relative w-full aspect-video overflow-hidden rounded-xl shadow-md mb-5 bg-gray-50 border border-transparent group-hover:border-orange-500/30 transition-all">
                  <img 
                    src={img.url} 
                    alt={img.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-white bg-orange-600 p-3 rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                      </svg>
                    </span>
                  </div>
                </div>

                <div className="px-2 w-full text-center">
                  <h4 className="font-roboto text-2xl font-bold text-[#102E50] leading-tight group-hover:text-orange-600 transition-colors duration-300">
                    {img.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-4 mb-10 border-b border-gray-100 pb-4">
            <h3 className="font-roboto text-2xl font-black text-[#102E50] tracking-wider uppercase">Video</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
            {videosToDisplay.map((vid, i) => (
              <div key={i} className="group flex flex-col cursor-pointer animate-fade-in" onClick={() => handleItemClick(vid)}>
                <div className="relative w-full aspect-video overflow-hidden rounded-xl shadow-md mb-5 bg-gray-900 border border-transparent group-hover:border-red-500/30 transition-all">
                  <img 
                    src={vid.url} 
                    alt={vid.title} 
                    className="w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 bg-red-600/90 rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:bg-red-600 transition-all duration-300">
                      <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[22px] border-l-white border-b-[12px] border-b-transparent ml-1"></div>
                    </div>
                  </div>
                  <div className="absolute top-4 left-4 bg-red-600 text-white text-xs font-black px-2 py-0.5 rounded uppercase tracking-widest shadow-lg">HD Video</div>
                </div>

                <div className="px-2 w-full text-center">
                  <h4 className="font-roboto text-2xl font-bold text-[#102E50] leading-tight group-hover:text-red-600 transition-colors duration-300">
                    {vid.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 flex justify-center">
            <button 
              onClick={() => setShowAll(!showAll)}
              className="bg-[#102E50] text-white px-12 py-4 rounded-xl font-black tracking-widest hover:bg-orange-600 transition-all shadow-xl font-roboto text-xl active:scale-95"
            >
              {showAll ? 'Thu gọn thư viện' : 'Xem toàn bộ thư viện'}
            </button>
        </div>
      </div>

      {selectedItem && (
        <div 
          className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/95 p-4 animate-fade-in"
          onClick={closeModal}
        >
          <button 
            className="absolute top-6 right-6 text-white text-5xl hover:text-orange-500 transition-colors z-[2001]"
            onClick={closeModal}
          >
            ✕
          </button>
          
          <div 
            className="relative max-w-5xl w-full max-h-[85vh] flex flex-col items-center"
            onClick={e => e.stopPropagation()}
          >
            {selectedItem.type === 'video' ? (
              <div className="w-full aspect-video bg-black rounded-lg overflow-hidden shadow-2xl relative">
                <img src={selectedItem.url} className="w-full h-full object-cover opacity-40" alt="Preview" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                  <div className="w-24 h-24 border-4 border-white rounded-full flex items-center justify-center mb-6">
                    <div className="w-0 h-0 border-t-[20px] border-t-transparent border-l-[35px] border-l-white border-b-[20px] border-b-transparent ml-2"></div>
                  </div>
                  <p className="text-3xl font-black uppercase tracking-widest font-roboto">Trình phát video</p>
                  <p className="mt-2 opacity-60 text-lg">Đang tải nội dung đa phương tiện...</p>
                </div>
              </div>
            ) : (
              <img 
                src={selectedItem.url} 
                className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl animate-scale-up" 
                alt={selectedItem.title} 
              />
            )}
            
            <div className="mt-6 text-center text-white w-full">
              <h3 className="text-3xl font-black font-roboto mb-2">{selectedItem.title}</h3>
              <p className="text-orange-500 font-bold uppercase tracking-[0.2em] text-base">Trường Tiểu học Nguyễn Bỉnh Khiêm</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
