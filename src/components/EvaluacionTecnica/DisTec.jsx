import React, { useState, useEffect, useReducer } from 'react';
import {
    TableProperties,
    Layers,
    Server,
    Blocks,
    GitCommitVertical,
    LockKeyhole,
    Component,
    Database,
    Activity,
    Sparkles,
    Wallpaper,
    PcCase,
    PanelLeftClose,
    Columns2,
    PanelLeftOpen,
    SquareX,
    Expand,
    X,
    ThumbsUp,
    ThumbsDown,
    RefreshCw,
    AlertTriangle,
} from 'lucide-react';

/**
 * ImpactAnalysisViewMenu: Un menú de navegación vertical con iconos para seleccionar
 * diferentes vistas dentro de la pantalla de Análisis de Impacto.
 * Adhiere a los estándares de estilo y accesibilidad del Pilar 1.
 * @param {object} props - Propiedades del componente.
 * @param {function} props.onSelect - Callback que se ejecuta al seleccionar una opción.
 * @param {string} props.activeOption - La opción activa actual (controlado).
 */
const ImpactAnalysisViewMenu = ({ onSelect, activeOption: controlledOption }) => {
    const [internalOption, setInternalOption] = useState(controlledOption || "matriz");
    const [hoveredOption, setHoveredOption] = useState(null);

    const isControlled = controlledOption !== undefined;
    const currentOption = isControlled ? controlledOption : internalOption;

    const options = [
        { label: "Matriz de Cambios", value: "matriz", icon: TableProperties },
        { label: "Capas Lógicas", value: "logicas", icon: Layers },
        { label: "Infraestructura", value: "infraestructura", icon: Server },
        { label: "Contenedores", value: "contenedores", icon: Blocks },
        { label: "Secuencia", value: "secuencia", icon: GitCommitVertical },
        { label: "Seguridad", value: "seguridad", icon: LockKeyhole },
        { label: "Módulos", value: "modulos", icon: Component },
        { label: "Datos", value: "datos", icon: Database }
    ];

    const handleClick = (value) => {
        if (!isControlled) {
            setInternalOption(value);
        }
        if (typeof onSelect === "function") {
            onSelect(value);
        }
    };

    return (
        <div className="flex flex-col items-end gap-3">
            {options.map((option) => {
                const IconComponent = option.icon;
                const isActive = currentOption === option.value;
                const isHovered = hoveredOption === option.value;

                return (
                    <div
                        key={option.value}
                        className="relative flex items-center justify-end"
                        onMouseEnter={() => setHoveredOption(option.value)}
                        onMouseLeave={() => setHoveredOption(null)}
                    >
                        {isHovered && (
                            <div className="absolute right-14 bg-steam-blue-dark text-steam-text text-xs px-3 py-2 rounded-md whitespace-nowrap z-30 shadow-lg">
                                {option.label}
                                <div className="absolute top-1/2 -right-1 transform -translate-y-1/2 w-2 h-2 bg-steam-blue-dark rotate-45" />
                            </div>
                        )}
                        <button
                            onClick={() => handleClick(option.value)}
                            aria-label={option.label}
                            className={`
                relative flex items-center justify-center rounded-lg transition-all
                duration-300 ease-in-out
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-steam-accent
                ${isActive
                                    ? 'w-12 h-12 bg-steam-accent text-white shadow-xl transform scale-110'
                                    : 'w-11 h-11 bg-steam-blue-light text-steam-text-muted hover:bg-steam-blue-light/80'
                                }
              `}
                        >
                            <IconComponent
                                size={isActive ? 22 : 20}
                                className="transition-all duration-300 ease-in-out"
                            />
                        </button>
                    </div>
                );
            })}
        </div>
    );
};

const aiModalInitialState = {
    query: "",
    selectedSuggestion: null,
    isLoading: false,
    response: null,
    isDiscarding: false,
};

function aiModalReducer(state, action) {
    switch (action.type) {
        case 'SET_QUERY':
            return { ...state, query: action.payload, selectedSuggestion: null };
        case 'SELECT_SUGGESTION':
            return { ...state, query: action.payload, selectedSuggestion: action.payload };
        case 'START_LOADING':
            return { ...state, isLoading: true, response: null };
        case 'SET_RESPONSE':
            return { ...state, isLoading: false, response: action.payload };
        case 'CLEAR_RESPONSE':
            return { ...state, response: null, isDiscarding: false };
        case 'TOGGLE_DISCARDING':
            return { ...state, isDiscarding: action.payload };
        case 'RESET':
            return { ...aiModalInitialState };
        default:
            throw new Error(`Unhandled action type: ${action.type}`);
    }
}

function AIAssistantModal({ isOpen, onClose, context = {} }) {
    const { title = "Asistente IA", suggestions = [], onApply } = context;
    const [state, dispatch] = useReducer(aiModalReducer, aiModalInitialState);
    const { query, selectedSuggestion, isLoading, response, isDiscarding } = state;

    const generatedText = `Respuesta simulada para "${query}": Para optimizar la comunicación, se recomienda implementar un 'API Gateway' que centralice las peticiones y un 'Service Mesh' para gestionar el tráfico entre contenedores, mejorando la resiliencia y observabilidad.`;

    useEffect(() => {
        const handleEsc = (event) => {
            if (event.key === 'Escape') onClose();
        };
        if (isOpen) {
            window.addEventListener('keydown', handleEsc);
        } else {
            dispatch({ type: 'RESET' });
        }
        return () => window.removeEventListener('keydown', handleEsc);
    }, [isOpen, onClose]);

    const handleSubmit = () => {
        if (!query.trim()) return;
        dispatch({ type: 'START_LOADING' });
        setTimeout(() => {
            dispatch({ type: 'SET_RESPONSE', payload: { content: generatedText } });
        }, 1500);
    };

    const handleResponseAction = (action) => {
        if (onApply && action !== 'descartar') {
            onApply(action, response.content);
        }
        dispatch({ type: 'CLEAR_RESPONSE' });
        if (action !== 'descartar') {
            onClose();
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-start p-4 pt-24 transition-opacity duration-300" onClick={onClose}>
            <div className="w-full max-w-4xl bg-steam-blue p-6 rounded-xl shadow-2xl border border-steam-blue-light transition-transform transform duration-300 scale-95" onClick={(e) => e.stopPropagation()}>
                <header className="flex justify-between items-center pb-3 border-b border-steam-blue-light">
                    <h2 className="text-lg font-semibold text-steam-text flex items-center gap-2">
                        <Sparkles size={20} className="text-steam-accent" />
                        {title}
                    </h2>
                    <button onClick={onClose} className="p-1 rounded-full text-steam-text-muted hover:bg-steam-blue-light transition-colors">
                        <X size={20} />
                    </button>
                </header>
                <main className="mt-4">
                    <div className="flex flex-wrap gap-2 mb-3">
                        {suggestions.map((s, i) => (
                            <button key={i} onClick={() => dispatch({ type: 'SELECT_SUGGESTION', payload: s })} className={`text-xs flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-colors duration-200 ${selectedSuggestion === s ? 'bg-steam-accent/20 text-steam-accent-dark border-steam-accent font-semibold' : 'bg-steam-blue-light text-steam-text-muted border-steam-blue-light hover:bg-steam-blue-light/80'}`}>
                                <Sparkles className="text-steam-accent" size={14} />{s}
                            </button>
                        ))}
                    </div>
                    <div className="relative">
                        <input type="text" value={query} onChange={(e) => dispatch({ type: 'SET_QUERY', payload: e.target.value })} onKeyPress={(e) => e.key === 'Enter' && handleSubmit()} placeholder="Pide a la IA que refine, analice o sugiera cambios..." className="w-full border border-steam-blue-light rounded-md py-2 pl-3 pr-10 text-sm text-steam-text bg-steam-blue-dark placeholder-steam-text-muted focus:outline-none focus:ring-2 focus:ring-steam-accent" />
                        <button onClick={handleSubmit} className="absolute right-1.5 top-1/2 -translate-y-1/2 text-steam-text-muted hover:text-white bg-transparent hover:bg-steam-accent p-1 rounded-md transition-colors duration-200" aria-label="Enviar consulta">
                            <ArrowRight size={20} />
                        </button>
                    </div>
                    {isLoading && <div className="mt-4 bg-steam-blue-light p-4 rounded-md text-sm border border-steam-blue-light animate-pulse"><div className="h-4 bg-steam-blue-dark rounded w-3/4 mb-2"></div><div className="h-4 bg-steam-blue-dark rounded w-full"></div></div>}
                    {response && !isLoading && (
                        <div className="mt-4 bg-steam-blue-light p-4 rounded-md text-sm text-steam-text border border-steam-blue-light">
                            <p className="text-steam-text-muted">{response.content}</p>
                            <div className="mt-4 pt-3 border-t border-steam-blue-light">
                                {!isDiscarding ? (
                                    <div className="flex justify-between items-center">
                                        <div className="flex gap-4 text-steam-text-muted">
                                            <button className="hover:text-green-600 transition-colors"><ThumbsUp size={16} /></button>
                                            <button className="hover:text-red-600 transition-colors"><ThumbsDown size={16} /></button>
                                            <button className="hover:text-steam-accent transition-colors"><RefreshCw size={16} /></button>
                                        </div>
                                        <div className="flex gap-2">
                                            <button onClick={() => dispatch({ type: 'TOGGLE_DISCARDING', payload: true })} className="text-sm bg-steam-blue-dark text-steam-text px-4 py-1.5 rounded-lg hover:bg-steam-blue-dark/80 transition-colors">Descartar</button>
                                            <button onClick={() => handleResponseAction('reemplazar')} className="text-sm bg-steam-blue-light text-steam-text border border-steam-blue-light px-4 py-1.5 rounded-lg hover:bg-steam-blue-light/80 transition-colors">Reemplazar</button>
                                            <button onClick={() => handleResponseAction('añadir')} className="text-sm bg-steam-accent text-white px-4 py-1.5 rounded-lg hover:bg-steam-accent-dark transition-colors">Añadir</button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex justify-between items-center">
                                        <div className="flex items-center gap-2"><AlertTriangle className="text-yellow-500" size={20} /><span className="text-sm text-steam-text font-medium">¿Quieres descartar la respuesta?</span></div>
                                        <div className="flex gap-2">
                                            <button onClick={() => dispatch({ type: 'TOGGLE_DISCARDING', payload: false })} className="text-sm bg-steam-blue-dark text-steam-text px-4 py-1.5 rounded-lg hover:bg-steam-blue-dark/80 transition-colors">Atrás</button>
                                            <button onClick={() => handleResponseAction('descartar')} className="text-sm bg-yellow-400 text-yellow-900 px-4 py-1.5 rounded-lg hover:bg-yellow-500 transition-colors font-semibold">Descartar</button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}

function ImageModal({ image, onClose }) {
    useEffect(() => {
        const handleEsc = (event) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    if (!image) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 transition-opacity duration-300" onClick={onClose}>
            <div className="bg-steam-blue rounded-xl shadow-2xl p-6 relative max-w-4xl w-full transition-transform transform duration-300 scale-95" onClick={(e) => e.stopPropagation()}>
                <button aria-label="Close image view" onClick={onClose} className="absolute -top-4 -right-4 bg-steam-blue rounded-full p-1 shadow-lg text-steam-text-muted hover:text-steam-accent transition-colors">
                    <X size={24} />
                </button>
                <div className="w-full h-96 flex items-center justify-center bg-steam-blue-dark rounded-md">
                    <span className="text-4xl font-bold text-steam-text-muted">{image}</span>
                </div>
            </div>
        </div>
    );
}

function ImageCarousel({ images, onExpand }) {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <div className="flex flex-col items-center h-full">
            <div className="relative grow flex items-center justify-center w-full bg-steam-blue-dark border border-steam-blue-light rounded-md">
                <button aria-label="Expand image" onClick={() => onExpand(images[activeIndex])} className="absolute top-2 right-2 p-1.5 bg-steam-blue-dark bg-opacity-20 rounded-md text-steam-text hover:bg-opacity-40 transition-all duration-300">
                    <Expand size={16} />
                </button>
                <span className="text-2xl font-semibold text-steam-text-muted transition-opacity duration-300">{images[activeIndex]}</span>
            </div>
            <div className="flex justify-center gap-3 mt-4">
                {images.map((_, index) => (
                    <button key={index} aria-label={`Go to image ${index + 1}`} onClick={() => setActiveIndex(index)} className={`w-3 h-3 rounded-full transition-colors duration-300 ${activeIndex === index ? 'bg-steam-accent' : 'bg-steam-text-muted/30 hover:bg-steam-text-muted/50'}`} />
                ))}
            </div>
        </div>
    );
}

function LayoutControls({ currentLayout, onLayoutChange }) {
    const iconSize = 18;
    const baseStyle = "hover:text-steam-accent transition-colors duration-300";
    const getIconStyle = (layout) => currentLayout === layout ? "text-steam-accent" : `text-steam-text-muted ${baseStyle}`;

    return (
        <div className="flex items-center gap-2">
            <button aria-label="Set layout to 33/66" onClick={() => onLayoutChange('33-66')}><PanelLeftClose size={iconSize} className={getIconStyle('33-66')} /></button>
            <button aria-label="Set layout to 50/50" onClick={() => onLayoutChange('50-50')}><Columns2 size={iconSize} className={getIconStyle('50-50')} /></button>
            <button aria-label="Set layout to 66/33" onClick={() => onLayoutChange('66-33')}><PanelLeftOpen size={iconSize} className={getIconStyle('66-33')} /></button>
        </div>
    );
}

function ArchitecturePanel({
    title,
    icon,
    widthClass,
    images,
    onImageExpand,
    onTitleIconClick,
    showLayoutControls = false,
    showCloseButton = false,
    onClose,
    currentLayout,
    onLayoutChange
}) {
    const legendItems = [
        { icon: <Wallpaper size={16} className="text-steam-text-muted" />, text: "Frontend" },
        { icon: <PcCase size={16} className="text-steam-text-muted" />, text: "Backend" },
        { icon: <Database size={16} className="text-steam-text-muted" />, text: "Base de Datos" },
    ];

    const IconComponent = onTitleIconClick ? 'button' : 'div';

    return (
        <div className={`${widthClass} bg-steam-blue rounded-xl shadow-md p-6 border-t border-l border-steam-blue-light transition-all duration-500 ease-in-out flex flex-col overflow-hidden`} style={{ minHeight: "520px" }}>
            <div className="grow flex flex-col">
                <header className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-2">
                        {icon && (
                            <IconComponent onClick={onTitleIconClick} className="text-steam-accent transition-transform duration-300 hover:scale-110">
                                {icon}
                            </IconComponent>
                        )}
                        <h2 className="text-xl font-bold text-steam-text">{title}</h2>
                    </div>
                    <div className="flex items-center gap-4">
                        {showLayoutControls && <LayoutControls currentLayout={currentLayout} onLayoutChange={onLayoutChange} />}
                        {showCloseButton && (
                            <button aria-label="Hide As-Is Panel" onClick={onClose}>
                                <SquareX size={18} className="text-steam-text-muted hover:text-steam-accent transition-colors duration-300" />
                            </button>
                        )}
                    </div>
                </header>
                <main className="grow">
                    <ImageCarousel images={images} onExpand={onImageExpand} />
                </main>
            </div>
            <footer className="mt-6 pt-4 border-t border-steam-blue-light">
                <h3 className="text-sm text-steam-text-muted font-semibold mb-2">Leyenda</h3>
                <div className="flex flex-wrap gap-4">
                    {legendItems.map((item, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm text-steam-text-muted">
                            {item.icon}<span>{item.text}</span>
                        </div>
                    ))}
                </div>
            </footer>
        </div>
    );
}

function ArchitectureDashboard() {
    const [layout, setLayout] = useState("50-50");
    const [isPanelVisible, setIsPanelVisible] = useState(true);
    const [modalImage, setModalImage] = useState(null);
    const [isAIAssistantOpen, setIsAIAssistantOpen] = useState(false);
    const [modalContext, setModalContext] = useState({});

    const handleLayoutChange = (newLayout) => {
        setLayout(newLayout);
        if (!isPanelVisible) setIsPanelVisible(true);
    };

    const handleOpenAIAssistant = () => {
        setModalContext({
            title: "Asistente IA: Arquitectura Propuesta (To-Be)",
            suggestions: [
                "¿Qué impacto tiene añadir un nuevo microservicio?",
                "Optimiza la comunicación entre contenedores.",
                "Sugiere mejoras de seguridad para la base de datos.",
            ],
            onApply: (action, text) => {
                console.log(`Acción de IA: ${action}`, text);
                // Lógica futura para actualizar el diagrama o descripción
            }
        });
        setIsAIAssistantOpen(true);
    };

    const getWidthClasses = () => {
        if (!isPanelVisible) return ["w-0 opacity-0 p-0 border-0 -ml-6", "w-full"];
        switch (layout) {
            case "33-66": return ["w-1/3", "w-2/3"];
            case "66-33": return ["w-2/3", "w-1/3"];
            default: return ["w-1/2", "w-1/2"];
        }
    };

    const [leftWidth, rightWidth] = getWidthClasses();

    const asIsImages = ["Diagrama As-Is 1", "Diagrama As-Is 2", "Diagrama As-Is 3", "Diagrama As-Is 4"];
    const toBeImages = ["Diagrama To-Be 1", "Diagrama To-Be 2", "Diagrama To-Be 3", "Diagrama To-Be 4"];

    return (
        <>
            <ImageModal image={modalImage} onClose={() => setModalImage(null)} />
            <AIAssistantModal isOpen={isAIAssistantOpen} onClose={() => setIsAIAssistantOpen(false)} context={modalContext} />
            <div className="bg-steam-blue-dark p-2 font-sans flex  w-full h-full">
                <div className="w-full ">
                    <header className="mb-8">
                        <h1 className="text-2xl font-bold text-steam-text">Diagrama de Contenedores</h1>
                    </header>
                    <main className="flex gap-3">
                        <ArchitecturePanel
                            title="Arquitectura Actual (As-Is)"
                            icon={<Activity size={20} />}
                            widthClass={leftWidth}
                            images={asIsImages}
                            onImageExpand={setModalImage}
                            showCloseButton={true}
                            onClose={() => setIsPanelVisible(false)}
                        />
                        <ArchitecturePanel
                            title="Arquitectura Propuesta (To-Be)"
                            icon={<Sparkles size={20} />}
                            widthClass={rightWidth}
                            images={toBeImages}
                            onImageExpand={setModalImage}
                            onTitleIconClick={handleOpenAIAssistant}
                            showLayoutControls={true}
                            currentLayout={layout}
                            onLayoutChange={handleLayoutChange}
                        />
                    </main>
                </div>
            </div>
        </>
    );
}

export default function DT({ onVerticalTabChange }) {
    const [activeView, setActiveView] = useState('matriz');

    const viewLabelMap = {
        matriz: 'Matriz de Cambios',
        logicas: 'Capas Lógicas',
        infraestructura: 'Infraestructura',
        contenedores: 'Contenedores',
        secuencia: 'Secuencia',
        seguridad: 'Seguridad',
        modulos: 'Módulos',
        datos: 'Datos'
    };

    const handleViewChange = (newView) => {
        setActiveView(newView);
        if (onVerticalTabChange) {
            onVerticalTabChange(viewLabelMap[newView]);
        }
    };

    useEffect(() => {
        if (onVerticalTabChange) {
            onVerticalTabChange(viewLabelMap[activeView]);
        }
    }, [onVerticalTabChange]);

    const viewLabels = {
        matriz: "",
        logicas: "",
        infraestructura: "",
        contenedores: <ArchitectureDashboard />,
        secuencia: "",
        seguridad: "",
        modulos: "",
        datos: ""
    };

    return (
        <div className="w-full h-full flex  p-2 sm:p-2 lg:p-4 font-sans">
            <div className="flex w-full h-full ">
                <div className='w-full'>
                    {viewLabels[activeView]}
                </div>
                <div className="p-4 flex items-center">
                    <ImpactAnalysisViewMenu
                        activeOption={activeView}
                        onSelect={handleViewChange}
                    />
                </div>
            </div>
        </div>
    );
}
