import React, { useState } from 'react';
import { Sparkles, ThumbsUp, ThumbsDown, RefreshCw, ArrowRight, Trash2 } from 'lucide-react';

// Modal de asistente IA para Análisis Detallado
export const AssistantModal = ({ isOpen, onClose, context, onAction }) => {
    const [query, setQuery] = useState("");
    const [selectedSuggestion, setSelectedSuggestion] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [response, setResponse] = useState(null);
    const [isDiscarding, setIsDiscarding] = useState(false);

    if (!isOpen) return null;

    const suggestionMap = {
        'Microservicio': ["¿Cuál es el contrato de API sugerido?", "¿Qué patrón de resiliencia debería aplicar?", "Genera un resumen de dependencias críticas."],
        'Lambda': ["Sugiere un handler en Node.js para esta función.", "¿Cuál es la política de IAM recomendada?", "Estima el costo mensual de ejecución."],
        'Frontend': ["Genera el scaffolding del componente en React.", "¿Qué pruebas unitarias son esenciales?", "Sugiere un esquema de estado con `useState`."],
        'Asistente IA': ["Sugiere un nombre para un microservicio que gestione inventario.", "Dame una descripción para una API de notificaciones.", "Propón una Lambda para procesar imágenes."],
        'default': ["Resume el impacto en menos de 50 palabras.", "Explica el impacto en un tono más técnico.", "¿Cuál es el riesgo principal asociado?"]
    };

    const suggestions = suggestionMap[context.type] || suggestionMap['default'];

    const handleSuggestionClick = (suggestion) => {
        setSelectedSuggestion(suggestion);
        setQuery(suggestion);
    };

    const handleInputChange = (e) => {
        setQuery(e.target.value);
        if (selectedSuggestion) setSelectedSuggestion(null);
    };

    const handleSubmit = (prompt) => {
        if (!prompt.trim()) return;
        setIsLoading(true);
        setResponse(null);
        setTimeout(() => {
            setIsLoading(false);
            setResponse({ id: Date.now(), content: `Respuesta refinada para '${context.name}': ${prompt}` });
        }, 1000);
    };

    const handleResponseAction = (actionType) => {
        if (response) {
            onAction(actionType, response.content);
        }
        setResponse(null);
        setQuery("");
        setSelectedSuggestion(null);
        if (actionType !== 'descartar') onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 animate-fade-in-fast">
            <div className="w-full max-w-4xl bg-steam-blue p-6 rounded-xl shadow-2xl border border-steam-blue-light">
                <header className="flex justify-between items-center pb-3 border-b border-steam-blue-light">
                    <h2 className="text-lg font-semibold text-steam-text">
                        Análisis de Impacto: <span className="text-steam-text-muted">{context.name}</span>
                    </h2>
                    <div className="flex items-center gap-2 text-sm text-steam-accent">
                        Asistente IA
                        <Sparkles size={18} className="text-steam-accent" />
                    </div>
                </header>
                <main className="mt-4">
                    <div className="flex flex-wrap gap-2 mb-3">
                        {suggestions.map((s, i) => (
                            <button 
                                key={i} 
                                onClick={() => handleSuggestionClick(s)} 
                                className={`text-xs flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-colors duration-200 ${
                                    s === selectedSuggestion 
                                        ? 'bg-steam-accent/20 text-steam-accent-dark border-steam-accent font-semibold' 
                                        : 'bg-steam-blue-light text-steam-text-muted border-steam-blue-light hover:bg-steam-blue-light/80 hover:border-steam-accent/50'
                                }`}
                            >
                                <Sparkles className="text-steam-accent" size={14} />{s}
                            </button>
                        ))}
                    </div>
                    <div className="relative">
                        <input 
                            type="text" 
                            value={query} 
                            onChange={handleInputChange} 
                            onKeyPress={(e) => e.key === 'Enter' && handleSubmit(query)} 
                            placeholder="Pide a la IA que refine la descripción..." 
                            className="w-full border border-steam-blue-light rounded-md py-2 pl-3 pr-10 text-sm text-steam-text bg-steam-blue-dark placeholder-steam-text-muted focus:outline-none focus:ring-2 focus:ring-steam-accent" 
                        />
                        <button 
                            onClick={() => handleSubmit(query)} 
                            className="absolute right-1.5 top-1/2 -translate-y-1/2 text-steam-text-muted hover:text-white bg-transparent hover:bg-steam-accent p-1 rounded-md transition-colors duration-200" 
                            aria-label="Enviar consulta"
                        >
                            <ArrowRight size={20} />
                        </button>
                    </div>
                    {isLoading && (
                        <div className="mt-4 bg-steam-blue-light p-4 rounded-md text-sm border border-steam-blue-light animate-pulse">
                            <div className="font-semibold mb-2 text-steam-text">Analizando...</div>
                            <div className="space-y-2">
                                <div className="h-4 bg-steam-blue-dark rounded w-3/4"></div>
                                <div className="h-4 bg-steam-blue-dark rounded w-full"></div>
                            </div>
                        </div>
                    )}
                    {response && !isLoading && (
                        <div className="mt-4 bg-steam-blue-light p-4 rounded-md text-sm text-steam-text border border-steam-blue-light animate-fade-in">
                            <div className="font-semibold mb-2 text-steam-text">Descripción General (Refinada)</div>
                            <div className="space-y-2 text-steam-text-muted"><p>{response.content}</p></div>
                            <div className="mt-4 pt-3 border-t border-steam-blue-light">
                                <div className="relative h-8">
                                    <div className={`absolute inset-0 flex justify-between items-center transition-opacity duration-200 ${isDiscarding ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
                                        <div className="flex gap-4 text-steam-text-muted">
                                            <button className="hover:text-green-600 transition-colors"><ThumbsUp size={16} /></button>
                                            <button className="hover:text-red-500 transition-colors"><ThumbsDown size={16} /></button>
                                            <button className="hover:text-steam-accent transition-colors"><RefreshCw size={16} /></button>
                                        </div>
                                        <div className="flex gap-2">
                                            <button onClick={() => setIsDiscarding(true)} className="text-sm bg-steam-blue-dark text-steam-text px-4 py-1.5 rounded-md hover:bg-steam-blue-dark/80 transition-colors">Descartar</button>
                                            <button onClick={() => handleResponseAction('reemplazar')} className="text-sm bg-steam-blue-light text-steam-text border border-steam-blue-light px-4 py-1.5 rounded-md hover:bg-steam-blue-light/80 transition-colors">Reemplazar</button>
                                            <button onClick={() => handleResponseAction('añadir')} className="text-sm bg-steam-accent text-white px-4 py-1.5 rounded-md hover:bg-steam-accent-dark transition-colors">Añadir a Resultado</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

// Modal de confirmación
export const ConfirmationModal = ({ isOpen, onCancel, onConfirm, title, message }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50 animate-fade-in-fast">
            <div className="w-full max-w-md bg-steam-blue p-6 rounded-xl shadow-2xl border border-steam-blue-light">
                <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center shrink-0">
                        <Trash2 className="text-red-500" size={20} />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-steam-text">{title}</h3>
                        <p className="text-sm text-steam-text-muted mt-1">{message}</p>
                    </div>
                </div>
                <div className="flex justify-end gap-3 mt-6">
                    <button onClick={onCancel} className="px-4 py-2 text-sm font-semibold text-steam-text bg-steam-blue-light hover:bg-steam-blue-light/80 rounded-lg transition-colors">Cancelar</button>
                    <button onClick={onConfirm} className="px-4 py-2 text-sm font-semibold text-white bg-red-500 hover:bg-red-600 rounded-lg transition-colors">Confirmar Borrado</button>
                </div>
            </div>
        </div>
    );
};

export default AssistantModal;
