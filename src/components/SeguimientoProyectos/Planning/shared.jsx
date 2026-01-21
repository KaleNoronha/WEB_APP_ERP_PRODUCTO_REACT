import React, { useState } from 'react';
import { 
    CheckCircle2, XCircle, Target, Bookmark, BookmarkCheck, 
    BookmarkMinus, BookmarkPlus, BookmarkX, AlertCircle 
} from 'lucide-react';

// Tag de estado con color
export const StatusTag = ({ text, color, icon }) => {
    const colors = {
        blue: 'bg-blue-100 text-blue-800',
        green: 'bg-green-100 text-green-800',
    };
    return (
        <div className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${colors[color]}`}>
            {icon}
            <span>{text}</span>
        </div>
    );
};

// Fila de Calificación de Objetivo
export const QualificationRow = ({ criterion, explanation, status }) => {
    const renderIcon = () => {
        switch (status) {
            case 'met': return <CheckCircle2 className="w-5 h-5 text-steam-green-light" />;
            case 'not-met': return <XCircle className="w-5 h-5 text-red-500" />;
            case 'unclear': return <XCircle className="w-5 h-5 text-steam-text-muted" />;
            default: return null;
        }
    };
    return (
        <div className="flex items-start justify-between gap-4 py-2 border-b border-steam-blue last:border-b-0">
            <div className="flex flex-col">
                <span className="font-semibold text-sm text-steam-text">{criterion}</span>
                <p className="text-sm text-steam-text-muted">{explanation}</p>
            </div>
            <div className="shrink-0">{renderIcon()}</div>
        </div>
    );
};

// Avatar de Product Owner
export const POAvatar = ({ initials, name }) => (
    <div 
        className="w-7 h-7 text-xs bg-steam-blue rounded-full flex items-center justify-center font-bold text-steam-text shrink-0" 
        title={`Product Owner: ${name}`}
    >
        {initials}
    </div>
);

// Tag de Prioridad
export const PriorityTag = ({ level }) => {
    const styles = {
        Alta: 'bg-red-100 text-red-800',
        Media: 'bg-amber-100 text-amber-800',
        Baja: 'bg-steam-accent/20 text-steam-accent'
    };
    return <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${styles[level]}`}>{level}</span>;
};

// Tag de Story Points
export const StoryPointsTag = ({ points }) => (
    <div className="bg-steam-blue text-steam-text font-bold text-xs rounded-md px-2.5 py-1">
        {`${points} pts.`}
    </div>
);

// Icono de Bookmark según estado
export const BookmarkIcon = ({ status, className = '' }) => {
    const iconMap = {
        'Lista': <BookmarkCheck className={`w-5 h-5 text-green-600 ${className}`} />,
        'Draft': <BookmarkX className={`w-5 h-5 text-red-600 ${className}`} />,
        'En elaboración': <BookmarkPlus className={`w-5 h-5 text-blue-600 ${className}`} />,
        'Desestimada': <BookmarkMinus className={`w-5 h-5 text-gray-500 ${className}`} />
    };
    return iconMap[status] || <Bookmark className={`w-5 h-5 text-gray-400 ${className}`} />;
};

// Icono de Bookmark con Tooltip
export const TooltipBookmarkIcon = ({ status }) => {
    const [tooltipVisible, setTooltipVisible] = useState(false);
    return (
        <div 
            className="relative" 
            onMouseEnter={() => setTooltipVisible(true)} 
            onMouseLeave={() => setTooltipVisible(false)}
        >
            <BookmarkIcon status={status} />
            {tooltipVisible && (
                <div className="absolute bottom-full mb-2 w-max bg-gray-800 text-white text-xs px-3 py-1.5 rounded-md z-10">
                    Estado: {status}
                </div>
            )}
        </div>
    );
};

// Popup de Alerta
export const AlertPopup = ({ message, onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-steam-blue-light rounded-lg shadow-xl p-6 w-full max-w-md text-center">
            <div className="flex justify-center mb-4">
                <AlertCircle className="w-12 h-12 text-red-500" />
            </div>
            <h3 className="text-lg font-bold text-steam-text mb-2">Acción no permitida</h3>
            <p className="text-steam-text-muted mb-6">{message}</p>
            <button 
                onClick={onClose} 
                className="bg-steam-accent text-white font-semibold px-6 py-2 rounded-lg hover:bg-steam-accent-dark transition-colors"
            >
                Entendido
            </button>
        </div>
    </div>
);

// Obtener icono de estado para objetivos
export const getStatusIcon = (statusName) => {
    if (statusName === 'Propuesto') {
        return <StatusTag text={statusName} color="blue" icon={<Target className="w-3 h-3" />} />;
    }
    if (statusName === 'Comprometido') {
        return <StatusTag text={statusName} color="green" icon={<CheckCircle2 className="w-3 h-3" />} />;
    }
    return null;
};
