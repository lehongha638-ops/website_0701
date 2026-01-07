import React, { useState } from 'react';

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Cảm ơn bạn! Tin nhắn đã được gửi đi. Chúng tôi sẽ phản hồi sớm nhất.');
    setFormData({ fullName: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <section id="lien-he" className="py-[86px] bg-[#f8fafc] scroll-mt-28">
      <div className="max-w-3xl mx-auto px-4">
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100">
          <div className="text-center mb-10">
            <h2 className="text-[#102E50] text-4xl md:text-5xl font-black font-roboto mb-3 leading-[1.35] relative inline-block">
              Liên hệ với chúng tôi
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-1 bg-orange-600 rounded-full" />
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="fullName" className="block text-[#102E50] font-bold mb-2 font-roboto text-[18px]">Họ và tên</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Nhập họ tên của bạn"
                  className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all font-roboto text-[18px]"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-[#102E50] font-bold mb-2 font-roboto text-[18px]">Số điện thoại</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Nhập số điện thoại"
                  className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all font-roboto text-[18px]"
                />
              </div>
            </div>
            <div>
              <label htmlFor="email" className="block text-[#102E50] font-bold mb-2 font-roboto text-[18px]">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="example@gmail.com"
                className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all font-roboto text-[18px]"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-[#102E50] font-bold mb-2 font-roboto text-[18px]">Tin nhắn</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Lời nhắn của bạn dành cho nhà trường..."
                className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all font-roboto text-[18px] resize-none"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-[#102E50] text-white py-5 rounded-xl font-black text-xl hover:bg-orange-600 transition-all shadow-xl active:scale-[0.98] font-roboto uppercase tracking-widest"
            >
              Gửi tin nhắn ngay
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;