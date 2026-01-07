
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import HCMSpace from './components/HCMSpace';
import WorkPlan from './components/WorkPlan';
import News from './components/News';
import Gallery from './components/Gallery';
import Leadership from './components/Leadership';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import ArticleDetail from './components/ArticleDetail';
import SectionDivider from './components/SectionDivider';

export interface NewsItem {
  date: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category?: string;
}

const App: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<NewsItem | null>(null);
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Hiệu ứng Scroll Reveal toàn cục
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { 
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    });

    // Quan sát tất cả phần tử có class .reveal
    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, [selectedArticle]);

  const handleHomeClick = () => {
    if (selectedArticle !== null) {
      // Nếu đang ở trang chi tiết, chuyển hướng về và scroll top tức thì
      setDirection('backward');
      setSelectedArticle(null);
      window.scrollTo(0, 0);
    } else {
      // Nếu đã ở trang chủ, cuộn mượt lên đầu trang
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleArticleSelect = (article: NewsItem) => {
    setDirection('forward');
    setSelectedArticle(article);
    window.scrollTo(0, 0);
  };

  return (
    <div className={`transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      <Header onHomeClick={handleHomeClick} />
      
      <main className="relative bg-white min-h-screen overflow-hidden">
        <div 
          key={selectedArticle ? `article-${selectedArticle.title}` : 'home-page'}
          className={`page-transition-container ${direction === 'forward' ? 'animate-page-forward' : 'animate-page-backward'}`}
        >
          {selectedArticle ? (
            <ArticleDetail 
              article={selectedArticle} 
              onBack={handleHomeClick} 
            />
          ) : (
            <div className="flex flex-col">
              <Hero />
              
              <div className="py-[29px]">
                <SectionDivider />
              </div>
              
              <div className="reveal">
                <Stats onSelectArticle={handleArticleSelect} />
              </div>
              
              <div className="py-[29px]">
                <SectionDivider />
              </div>
              
              <div className="reveal">
                <About />
              </div>
              
              <div className="py-[29px]">
                <SectionDivider />
              </div>
              
              <div className="reveal">
                <HCMSpace onSelectArticle={handleArticleSelect} />
              </div>
              
              <div className="py-[29px]">
                <SectionDivider />
              </div>
              
              <div className="reveal">
                <WorkPlan />
              </div>
              
              <div className="py-[29px]">
                <SectionDivider />
              </div>
              
              <div className="reveal">
                <News onSelectArticle={handleArticleSelect} />
              </div>
              
              <div className="py-[29px]">
                <SectionDivider />
              </div>
              
              <div className="reveal">
                <Gallery />
              </div>
              
              <div className="py-[29px]">
                <SectionDivider />
              </div>
              
              <div className="reveal">
                <Leadership />
              </div>
              
              <div className="py-[29px]">
                <SectionDivider />
              </div>
              
              <div className="reveal">
                <ContactForm />
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;
