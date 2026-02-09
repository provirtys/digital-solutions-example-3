
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-900">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/id/192/1920/1080" 
          alt="Industrial Background" 
          className="w-full h-full object-cover opacity-30 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-7xl font-display text-white mb-6 leading-tight">
            Точность в каждой <span className="text-blue-500">детали</span>
          </h1>
          <p className="text-xl text-slate-300 mb-10 leading-relaxed">
            Комплексные поставки металлообрабатывающего оборудования, высокоточной оснастки и качественных расходных материалов для вашего производства.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-all transform hover:scale-105"
            >
              Перейти в каталог
            </button>
            <button 
              onClick={() => document.getElementById('consultant')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-lg border border-white/30 transition-all"
            >
              AI Консультант
            </button>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="border-l-2 border-blue-500 pl-4">
              <div className="text-2xl font-bold text-white">500+</div>
              <div className="text-sm text-slate-400">Станков поставлено</div>
            </div>
            <div className="border-l-2 border-blue-500 pl-4">
              <div className="text-2xl font-bold text-white">15к+</div>
              <div className="text-sm text-slate-400">Наименований инструмента</div>
            </div>
            <div className="border-l-2 border-blue-500 pl-4">
              <div className="text-2xl font-bold text-white">24/7</div>
              <div className="text-sm text-slate-400">Сервисная поддержка</div>
            </div>
            <div className="border-l-2 border-blue-500 pl-4">
              <div className="text-2xl font-bold text-white">10 лет</div>
              <div className="text-sm text-slate-400">На рынке</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
