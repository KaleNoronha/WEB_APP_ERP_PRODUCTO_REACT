import React, { useState, useEffect } from 'react';
import { 
    Sparkles, ThumbsUp, ThumbsDown, RefreshCw, 
    AlertTriangle, ArrowRight, X 
} from 'lucide-react';

const Icon = ({ icon: IconComponent, ...props }) => <IconComponent {...props} />;

const SuggestionButton = ({ text, onClick, isSelected }) => (
    <button
        onClick={() => onClick(text)}
        className={`text-xs flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-colors duration-200
            ${isSelected
                ? 'bg-steam-accent/20 text-steam-accent-dark border-steam-accent font-semibold'
                : 'bg-steam-blue-light text-steam-text-muted border-steam-blue-light hover:bg-steam-blue-light/80 hover:border-steam-accent/50'
            }`}
    >
        <Icon icon={Sparkles} className="text-steam-accent" size={14} />
        {text}
    </button>
);

const DiscardConfirmation = ({ onConfirm, onCancel }) => (
    <div className="flex justify-between items-center w-full h-full">
        <div className="flex items-center gap-2">
            <Icon icon={AlertTriangle} className="text-yellow-500" size={20} />
            <span className="text-sm text-steam-text font-medium">¿Quieres descartar la respuesta?</span>
        </div>
        <div className="flex gap-2">
            <button
                onClick={onCancel}
                className="text-sm bg-steam-blue-light text-steam-text px-4 py-1.5 rounded-md hover:bg-steam-blue-light/80 transition-colors">
                Atrás
            </button>
            <button
                onClick={onConfirm}
                className="text-sm bg-yellow-400 text-yellow-900 px-4 py-1.5 rounded-md hover:bg-yellow-500 transition-colors font-semibold">
                Descartar
            </button>
        </div>
    </div>
);

const LoadingBlock = () => (
    <div className="mt-4 bg-steam-blue-light p-4 rounded-md text-sm border border-steam-blue-light animate-pulse">
        <div className="font-semibold mb-2 text-steam-text">Analizando...</div>
        <div className="space-y-2">
            <div className="h-4 bg-steam-blue-dark rounded w-3/4"></div>
            <div className="h-4 bg-steam-blue-dark rounded w-full"></div>
            <div className="h-4 bg-steam-blue-dark rounded w-5/6"></div>
        </div>
    </div>
);

const ResponseBlock = ({ response, onAction }) => {
    const [isVisible, setIsVisible] = useState(false);
    const [isDiscarding, setIsDiscarding] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(true), 50);
        return () => clearTimeout(timer);
    }, []);

    const handleDiscardClick = () => setIsDiscarding(true);
    const handleCancelDiscard = () => setIsDiscarding(false);
    const handleConfirmDiscard = () => {
        onAction('descartar');
        setIsDiscarding(false);
    };

    return (
        <div className={`mt-4 bg-steam-blue-light p-4 rounded-md text-sm text-steam-text border border-steam-blue-light transition-opacity duration-1000 ease-out ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <div className="font-semibold mb-2 text-steam-text">Descripción General (Refinada)</div>
            <div className="space-y-2 text-steam-text-muted">
                <p>{response.content}</p>
            </div>
            <div className="mt-4 pt-3 border-t border-steam-blue-light">
                <div className="relative h-8">
                    {/* Action Buttons */}
                    <div className={`absolute inset-0 flex justify-between items-center transition-opacity duration-200 ${isDiscarding ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
                        <div className="flex gap-4 text-steam-text-muted">
                            <button className="hover:text-green-600 transition-colors"><Icon icon={ThumbsUp} size={16} /></button>
                            <button className="hover:text-red-500 transition-colors"><Icon icon={ThumbsDown} size={16} /></button>
                            <button className="hover:text-steam-accent transition-colors"><Icon icon={RefreshCw} size={16} /></button>
                        </div>
                        <div className="flex gap-2">
                            <button onClick={handleDiscardClick} className="text-sm bg-steam-blue-dark text-steam-text px-4 py-1.5 rounded-md hover:bg-steam-blue-dark/80 transition-colors">Descartar</button>
                            <button onClick={() => onAction('reemplazar')} className="text-sm bg-steam-blue-light text-steam-text border border-steam-blue-light px-4 py-1.5 rounded-md hover:bg-steam-blue-light/80 transition-colors">Reemplazar</button>
                            <button onClick={() => onAction('añadir')} className="text-sm bg-steam-accent text-white px-4 py-1.5 rounded-md hover:bg-steam-accent-dark transition-colors">Añadir</button>
                        </div>
                    </div>

                    {/* Discard Confirmation */}
                    <div className={`absolute inset-0 transition-transform duration-300 ease-out ${isDiscarding ? 'scale-x-100' : 'scale-x-0'}`} style={{ transformOrigin: 'center' }}>
                        {isDiscarding && (
                            <DiscardConfirmation onConfirm={handleConfirmDiscard} onCancel={handleCancelDiscard} />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export const AsistenteIaModal = ({ isOpen, onClose, context }) => {
    const { title, suggestions, onApply } = context;
    const [query, setQuery] = useState("");
    const [selectedSuggestion, setSelectedSuggestion] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [response, setResponse] = useState(null);

    const generatedText = `Respuesta de IA simulada para "${title}": La integración del nuevo procesador de pagos (PayPal) impacta tres áreas clave: la interfaz de usuario, la lógica de negocio y el esquema de la base de datos.`;

    const handleSuggestionClick = (suggestion) => {
        setSelectedSuggestion(suggestion);
        setQuery(suggestion);
    };

    const handleInputChange = (e) => {
        setQuery(e.target.value);
        if (selectedSuggestion) {
            setSelectedSuggestion(null);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSubmit(query);
        }
    };

    const handleSubmit = (prompt) => {
        if (!prompt.trim()) return;

        setIsLoading(true);
        setResponse(null);

        setTimeout(() => {
            setIsLoading(false);
            setResponse({ id: Date.now(), content: generatedText });
        }, 1500);
    };

    const handleResponseAction = (action) => {
        if (onApply) {
            onApply(action, response.content);
        }
        setResponse(null);
        setQuery("");
        setSelectedSuggestion(null);
        if (action !== 'descartar') {
            onClose();
        }
    };

    useEffect(() => {
        const handleEsc = (event) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        if (isOpen) {
            window.addEventListener('keydown', handleEsc);
        }
        return () => window.removeEventListener('keydown', handleEsc);
    }, [isOpen, onClose]);

    useEffect(() => {
        if (!isOpen) {
            setQuery("");
            setSelectedSuggestion(null);
            setResponse(null);
            setIsLoading(false);
        }
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-start p-4 pt-24">
            <div className="w-full max-w-4xl bg-steam-blue p-6 rounded-xl shadow-2xl border border-steam-blue-light">
                <header className="flex justify-between items-center pb-3 border-b border-steam-blue-light">
                    <h2 className="text-lg font-semibold text-steam-text">
                        {title}
                    </h2>
                    <div className="flex items-center gap-2">
                        <div className="flex items-center gap-2 text-sm text-steam-accent">
                            Asistente IA
                            <Icon icon={Sparkles} size={18} className="text-steam-accent" />
                        </div>
                        <button onClick={onClose} className="p-1 rounded-full hover:bg-steam-blue-light transition-colors">
                            <Icon icon={X} size={20} className="text-steam-text-muted" />
                        </button>
                    </div>
                </header>

                <main className="mt-4">
                    <div className="flex flex-wrap gap-2 mb-3">
                        {suggestions.map((s, i) => (
                            <SuggestionButton
                                key={i}
                                text={s}
                                onClick={handleSuggestionClick}
                                isSelected={s === selectedSuggestion}
                            />
                        ))}
                    </div>
                    <div className="relative">
                        <input 
                            type="text" 
                            value={query} 
                            onChange={handleInputChange} 
                            onKeyPress={handleKeyPress} 
                            placeholder="Pide a la IA que refine la descripción..." 
                            className="w-full border border-steam-blue-light rounded-md py-2 pl-3 pr-10 text-sm text-steam-text bg-steam-blue-dark placeholder-steam-text-muted focus:outline-none focus:ring-2 focus:ring-steam-accent" 
                        />
                        <button 
                            onClick={() => handleSubmit(query)} 
                            className="absolute right-1.5 top-1/2 -translate-y-1/2 text-steam-text-muted hover:text-white bg-transparent hover:bg-steam-accent p-1 rounded-md transition-colors duration-200" 
                            aria-label="Enviar consulta"
                        >
                            <Icon icon={ArrowRight} size={20} />
                        </button>
                    </div>
                    {isLoading && <LoadingBlock />}
                    {response && !isLoading && <ResponseBlock response={response} onAction={handleResponseAction} />}
                </main>
            </div>
        </div>
    );
};

export default AsistenteIaModal;
