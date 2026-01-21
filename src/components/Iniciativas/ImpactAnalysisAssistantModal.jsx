import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, ThumbsUp, ThumbsDown, RefreshCw } from 'lucide-react';

// COMPONENTES MODULARES

const Icon = ({ icon: IconComponent, ...props }) => <IconComponent {...props} />;

const SuggestionButton = ({ text, onClick, isSelected }) => (
    <button
        onClick={() => onClick(text)}
        className={`text-xs flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-colors duration-200
            ${isSelected
                ? 'bg-steam-accent/20 text-steam-accent-dark border-steam-accent font-semibold'
                : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-100 hover:border-gray-300'
            }`}
    >
        <Icon icon={Sparkles} className="text-steam-accent" size={14} />
        {text}
    </button>
);

const ResponseBlock = ({ onAction }) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Pequeño retraso para asegurar que la transición de opacidad se active correctamente al montar el componente.
        const timer = setTimeout(() => {
            setIsVisible(true);
        }, 50);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className={`mt-4 bg-gray-100 p-4 rounded-md text-sm text-neutral-800 border border-gray-200 transition-opacity duration-1000 ease-out ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <div className="font-semibold mb-2 text-gray-800">Descripción General (Refinada)</div>
            <div className="space-y-2 text-gray-700">
                <p>En resumen, la integración del nuevo procesador de pagos (PayPal) impacta tres áreas clave: la interfaz de usuario del checkout, la lógica de negocio para el manejo de transacciones y el esquema de la base de datos para registrar los pagos. El riesgo principal es la dependencia de un servicio externo.</p>
            </div>
            <div className="flex justify-between items-center mt-4 pt-3 border-t border-gray-300">
                <div className="flex gap-4 text-gray-500">
                    <button className="hover:text-steam-green"><Icon icon={ThumbsUp} size={16} /></button>
                    <button className="hover:text-red-500"><Icon icon={ThumbsDown} size={16} /></button>
                    <button className="hover:text-steam-accent"><Icon icon={RefreshCw} size={16} /></button>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => onAction('descartar')}
                        className="text-sm bg-gray-200 text-gray-700 px-4 py-1.5 rounded-md hover:bg-gray-300 transition-colors">
                        Descartar
                    </button>
                    <button
                        onClick={() => onAction('reemplazar')}
                        className="text-sm bg-white text-gray-800 border border-gray-300 px-4 py-1.5 rounded-md hover:bg-gray-100 transition-colors">
                        Reemplazar
                    </button>
                    <button
                        onClick={() => onAction('añadir')}
                        className="text-sm bg-steam-accent text-white px-4 py-1.5 rounded-md hover:bg-steam-accent-dark transition-colors">
                        Añadir a Resultado
                    </button>
                </div>
            </div>
        </div>
    );
};

const LoadingBlock = () => (
    <div className="mt-4 bg-gray-100 p-4 rounded-md text-sm border border-gray-200 animate-pulse">
        <div className="font-semibold mb-2 text-gray-800">Analizando...</div>
        <div className="space-y-2">
            <div className="h-4 bg-gray-300 rounded w-3/4"></div>
            <div className="h-4 bg-gray-300 rounded w-full"></div>
            <div className="h-4 bg-gray-300 rounded w-5/6"></div>
        </div>
    </div>
);


// COMPONENTE PRINCIPAL
export default function App({ onClose }) {
    const suggestions = [
        "¿Puedes resumir el impacto en menos de 50 palabras?",
        "Explica el impacto en un tono más técnico.",
        "¿Cuál es el riesgo principal asociado a esta descripción?",
    ];

    const [query, setQuery] = useState("");
    const [selectedSuggestion, setSelectedSuggestion] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [response, setResponse] = useState(null);

    const handleSuggestionClick = (suggestion) => {
        setSelectedSuggestion(suggestion);
        setQuery(suggestion);
        handleSubmit(suggestion);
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

        // Simula la llamada a la API con un mayor retraso
        setTimeout(() => {
            setIsLoading(false);
            setResponse({ id: Date.now(), content: "Respuesta simulada." });
        }, 3500);
    };

    const handleResponseAction = (action) => {
        console.log(`Acción seleccionada: ${action}`, response);
        // Aquí iría la lógica para manejar la acción
        setResponse(null); // Oculta la respuesta después de una acción
        setQuery("");
        setSelectedSuggestion(null);
        if (onClose) onClose();
    };

    return (
        <div className="w-full max-w-4xl bg-white p-6 rounded-xl shadow-md border border-gray-200">
            {/* Cabecera */}
            <header className="flex justify-between items-center pb-3 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-800">
                    Análisis de Impacto: <span className="text-gray-600">Descripción General</span>
                </h2>
                <div className="flex items-center gap-2 text-sm text-steam-accent-dark">
                    Asistente IA
                    <Icon icon={Sparkles} size={18} className="text-steam-accent" />
                </div>
            </header>

            {/* Cuerpo del Asistente */}
            <main className="mt-4">
                {/* Sugerencias */}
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

                {/* Input */}
                <div className="relative">
                    <input
                        type="text"
                        value={query}
                        onChange={handleInputChange}
                        onKeyPress={handleKeyPress}
                        placeholder="Pide a la IA que refine la descripción..."
                        className="w-full border border-gray-300 rounded-md py-2 pl-3 pr-10 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-steam-accent"
                    />
                    <button
                        onClick={() => handleSubmit(query)}
                        className="absolute right-1.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white bg-white hover:bg-steam-accent p-1 rounded-md transition-colors duration-200"
                        aria-label="Enviar consulta"
                    >
                        <Icon icon={ArrowRight} size={20} />
                    </button>
                </div>

                {/* Bloque de Respuesta o Carga */}
                {isLoading && <LoadingBlock />}
                {response && !isLoading && <ResponseBlock onAction={handleResponseAction} />}
            </main>
        </div>
    );
}
