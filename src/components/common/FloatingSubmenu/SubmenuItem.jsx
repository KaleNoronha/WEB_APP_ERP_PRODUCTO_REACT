import { useLocation } from 'react-router-dom';
import { Star } from 'lucide-react';

const productTypeColors = {
    'Cambio': 'bg-purple-100 text-purple-800',
    'Mandato': 'bg-blue-100 text-blue-800',
    'Solicitud de Cliente': 'bg-green-100 text-green-800',
    'Mejora': 'bg-pink-100 text-pink-800',
};

const accountingTypeColors = {
    'Capex': 'bg-gray-600 text-white',
    'Opex': 'bg-gray-200 text-gray-800',
};

const importanceColors = {
    'Baja': 'bg-green-100 text-green-800',
    'Media': 'bg-yellow-100 text-yellow-800',
    'Alta': 'bg-red-100 text-red-800',
    'Urgente': 'bg-purple-200 text-purple-900',
};

export default function SubmenuItem({ item, isFavorite, onNavigate, onToggleFavorite, basePath }) {
    const location = useLocation();
    const isSelected = location.pathname === `${basePath}/${item.id}`;

    return (
        <div
            className={`flex items-start px-3 py-2 cursor-pointer transition-all duration-200 group relative last:border-b-0 ${isSelected ? 'bg-gray-100' : 'hover:bg-gray-100'}`}
            onClick={() => onNavigate(item)}
        >
            <div
                className="w-5 h-5 rounded flex items-center justify-center mr-3 shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-200"
                style={{ backgroundColor: item.color }}
            >
                <div className="w-2.5 h-2.5 bg-white bg-opacity-30 rounded-sm"></div>
            </div>
            <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                    <span className={`text-xs font-mono px-1.5 py-0.5 rounded text-[10px] transition-all duration-200 ${isSelected ? 'bg-gray-700 text-gray-200' : 'bg-gray-100 text-gray-500'}`}>
                        {item.id}
                    </span>
                    {onToggleFavorite && (
                        <button
                            onClick={(e) => { e.stopPropagation(); onToggleFavorite(item.id); }}
                            className={`p-0.5 rounded transition-all duration-200 hover:scale-125 ${isFavorite ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                        >
                            <Star size={12} className={`${isFavorite ? 'text-yellow-500 fill-yellow-500' : 'text-gray-400'} transition-colors duration-200`} />
                        </button>
                    )}
                </div>
                <p className={`text-sm font-medium truncate leading-tight transition-colors duration-200 ${isSelected ? 'text-gray-900' : 'text-gray-800'}`}>
                    {item.name}
                </p>
                <div className="transition-all duration-300 ease-in-out max-h-0 opacity-0 group-hover:max-h-8 group-hover:opacity-100 group-hover:mt-1 overflow-hidden">
                    <div className="flex items-center space-x-2">
                        {item.productType && (
                            <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${productTypeColors[item.productType]}`}>
                                {item.productType}
                            </span>
                        )}
                        {item.importance ? (
                            <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${importanceColors[item.importance]}`}>
                                {item.importance}
                            </span>
                        ) : item.accountingType && (
                            <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${accountingTypeColors[item.accountingType]}`}>
                                {item.accountingType}
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
