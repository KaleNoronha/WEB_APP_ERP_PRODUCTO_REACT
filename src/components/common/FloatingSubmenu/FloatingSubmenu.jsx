import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ChevronLeft, ListFilter } from 'lucide-react';
import SubmenuItem from './SubmenuItem';

export default function FloatingSubmenu({
    title,
    items,
    isOpen,
    isAnimatingOut,
    onClose,
    sections,
    itemType,
    basePath,
    // Props para flexibilidad en diferentes contextos
    position = { left: '230px', top: '130px' },
    width = '320px',
    showSearch = true,
    showFooter = true,
    renderItem, // render prop opcional para items personalizados
}) {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [favoriteItems, setFavoriteItems] = useState([]);

    const filteredItems = items.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.id.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const toggleFavorite = (id) => {
        setFavoriteItems(prev => prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]);
    };

    const handleItemClick = (item) => {
        navigate(`${basePath}/${item.id}`);
        onClose();
    };

    if (!isOpen) return null;

    let currentIndex = 0;

    return (
        <div
            className="fixed bg-white shadow-2xl border border-gray-200 rounded-lg z-30 flex flex-col"
            style={{
                width,
                left: position.left,
                top: position.top,
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2), 0 6px 10px rgba(0, 0, 0, 0.1)',
                animation: isAnimatingOut ? 'slideOutToLeft 0.5s ease-in forwards' : 'slideInFromLeft 0.5s ease-in forwards'
            }}
        >
            {/* Header */}
            <div className="flex items-center justify-between p-3 border-b border-gray-200 bg-gray-50 rounded-t-lg">
                <h3 className="font-semibold text-gray-800 text-sm">{title}</h3>
                <button onClick={onClose} className="p-1 hover:bg-gray-200 rounded-full transition-colors">
                    <ChevronLeft size={16} className="text-gray-600" />
                </button>
            </div>

            {/* Search */}
            {showSearch && (
                <div className="p-3 border-b border-gray-200">
                    <div className="relative">
                        <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder={`Buscar ${itemType}...`}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-9 pr-4 py-2 text-sm border border-[#2a475e] rounded-md focus:outline-none focus:ring-2 focus:ring-[#66c0f4] focus:border-transparent bg-[#1b2838] text-[#c7d5e0] placeholder-[#8f98a0]"
                        />
                        {searchTerm && (
                            <button onClick={() => setSearchTerm('')} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600">
                                <X size={14} />
                            </button>
                        )}
                    </div>
                </div>
            )}

            {/* Content */}
            <div className="rounded-b-lg max-h-80 overflow-y-auto">
                {filteredItems.length > 0 ? (
                    sections.map((section, index) => {
                        const sectionItems = filteredItems.slice(currentIndex, currentIndex + section.limit);
                        currentIndex += section.limit;
                        if (sectionItems.length === 0) return null;
                        return (
                            <div key={index}>
                                <div className={`px-3 py-2 bg-gray-50 border-b border-gray-200 ${index > 0 ? 'mt-1' : ''}`}>
                                    <h4 className="text-xs font-semibold text-gray-600 uppercase tracking-wide">{section.title}</h4>
                                </div>
                                {sectionItems.map((item) => (
                                    renderItem ? renderItem(item, favoriteItems.includes(item.id), handleItemClick, toggleFavorite, basePath) : (
                                        <SubmenuItem
                                            key={item.id}
                                            item={item}
                                            isFavorite={favoriteItems.includes(item.id)}
                                            onNavigate={handleItemClick}
                                            onToggleFavorite={toggleFavorite}
                                            basePath={basePath}
                                        />
                                    )
                                ))}
                            </div>
                        );
                    })
                ) : (
                    <div className="p-6 text-center text-gray-500">
                        <Search size={24} className="mx-auto mb-2 text-gray-300" />
                        <p className="font-medium text-sm">No se encontraron {itemType}</p>
                        <p className="text-xs mt-1">Intenta con otro término de búsqueda</p>
                    </div>
                )}
            </div>

            {/* Footer */}
            {showFooter && (
                <div className="px-3 py-2 border-t border-gray-200 bg-gray-50 rounded-b-lg flex items-center justify-between">
                    <span className="text-xs text-gray-500">{filteredItems.length} {itemType}</span>
                    <button className="flex items-center space-x-1 text-xs text-[#66c0f4] hover:text-[#a4d7f5] font-medium transition-colors duration-200 hover:scale-105">
                        <span>Ver todos</span>
                        <ListFilter size={12} />
                    </button>
                </div>
            )}
        </div>
    );
}
