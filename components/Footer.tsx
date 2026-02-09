
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center">
            <span className="font-display text-2xl font-bold tracking-tighter text-blue-700">METAL</span>
            <span className="font-display text-2xl font-bold tracking-tighter text-white">TECH</span>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8">
            <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">Оборудование</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">Инструмент</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">Сервис</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">Документация</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">Политика конфиденциальности</a>
          </div>

          <div className="text-slate-500 text-sm">
            © {new Date().getFullYear()} MetalTech Solutions. Все права защищены.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
