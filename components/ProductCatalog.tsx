
import React, { useState } from 'react';
import { Product, Category } from '../types';

const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Токарный ОЦ с ЧПУ HL-2',
    category: 'Machinery',
    description: 'Высокопроизводительный токарный центр для серийного производства.',
    image: 'https://picsum.photos/id/201/600/400',
    specs: { 'Диаметр обработки': '350 мм', 'Длина': '500 мм' }
  },
  {
    id: '2',
    name: 'Фреза Твердосплавная 10мм',
    category: 'Tooling',
    description: '4-х зубая концевая фреза для обработки закаленных сталей.',
    image: 'https://picsum.photos/id/175/600/400',
    specs: { 'Материал': 'Карбид вольфрама', 'Покрытие': 'AlTiN' }
  },
  {
    id: '3',
    name: 'Тиски Станочные 160мм',
    category: 'Accessories',
    description: 'Прецизионные тиски с гидравлическим усилением.',
    image: 'https://picsum.photos/id/180/600/400',
    specs: { 'Усилие зажима': '40 кН', 'Ширина губок': '160 мм' }
  },
  {
    id: '4',
    name: 'СОЖ Blaser Vascomill',
    category: 'Consumables',
    description: 'Экологичная смазочно-охлаждающая жидкость на основе растительного масла.',
    image: 'https://picsum.photos/id/20/600/400',
    specs: { 'Объем': '20 л', 'Тип': 'Масляная' }
  },
  {
    id: '5',
    name: 'Пятиосевой Фрезерный ОЦ G5',
    category: 'Machinery',
    description: 'Центр для сложной пространственной обработки деталей.',
    image: 'https://picsum.photos/id/101/600/400',
    specs: { 'Обороты': '15000 об/мин', 'Оси': 'X, Y, Z, A, C' }
  },
  {
    id: '6',
    name: 'Сверло со сменными пластинами',
    category: 'Tooling',
    description: 'Корпусное сверло для высокоскоростного сверления.',
    image: 'https://picsum.photos/id/102/600/400',
    specs: { 'Диаметр': '25 мм', 'Глубина': '3xD' }
  }
];

const ProductCatalog: React.FC = () => {
  const [filter, setFilter] = useState<Category>('All');

  const filteredProducts = filter === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === filter);

  const categories: {id: Category, label: string}[] = [
    { id: 'All', label: 'Все товары' },
    { id: 'Machinery', label: 'Оборудование' },
    { id: 'Tooling', label: 'Инструмент' },
    { id: 'Accessories', label: 'Оснастка' },
    { id: 'Consumables', label: 'Расходные материалы' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">Наш Каталог</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Широкий выбор оборудования и комплектующих от ведущих мировых производителей.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setFilter(cat.id)}
            className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
              filter === cat.id 
                ? 'bg-blue-600 text-white shadow-lg' 
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map(product => (
          <div key={product.id} className="group bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300">
            <div className="relative h-64 overflow-hidden">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded text-xs font-bold text-blue-600 uppercase tracking-wider">
                {product.category}
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-slate-900 mb-2">{product.name}</h3>
              <p className="text-slate-600 text-sm mb-4 line-clamp-2">{product.description}</p>
              
              <div className="space-y-2 mb-6">
                {Object.entries(product.specs).map(([key, val]) => (
                  <div key={key} className="flex justify-between text-xs border-b border-slate-50 pb-1">
                    <span className="text-slate-400">{key}</span>
                    <span className="font-semibold text-slate-700">{val}</span>
                  </div>
                ))}
              </div>

              <button className="w-full py-3 bg-slate-900 text-white font-semibold rounded-lg hover:bg-blue-600 transition-colors">
                Запросить КП
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductCatalog;
