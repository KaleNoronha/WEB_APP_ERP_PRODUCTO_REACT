import React, { useState, useEffect, useRef, useReducer, useCallback } from 'react';
import { 
    SquarePlus, Trash2, ThumbsUp, ThumbsDown, Undo2, 
    Sparkles, User, X 
} from 'lucide-react';
import { initialScopeState } from './data';

// Reducer para el estado del alcance
function scopeReducer(state, action) {
    switch (action.type) {
        case 'ADD_ITEM': {
            const { scope } = action.payload;
            const newItem = { id: crypto.randomUUID(), text: '' };
            return {
                ...state,
                editingItem: { scope, id: newItem.id, text: '' },
                [scope]: { ...state[scope], active: [...state[scope].active, newItem] }
            };
        }
        case 'DELETE_IMMEDIATE_IF_EMPTY': {
            const { scope, id } = action.payload;
            return {
                ...state,
                [scope]: { ...state[scope], active: state[scope].active.filter(item => item.id !== id) }
            };
        }
        case 'MOVE_TO_TRASH': {
            const { scope, id } = action.payload;
            const itemToMove = state[scope].active.find(item => item.id === id);
            if (!itemToMove) return state;
            return {
                ...state,
                editingItem: state.editingItem?.id === id ? null : state.editingItem,
                [scope]: {
                    active: state[scope].active.filter(item => item.id !== id),
                    trash: [itemToMove, ...state[scope].trash]
                }
            };
        }
        case 'RESTORE_FROM_TRASH': {
            const { scope, id } = action.payload;
            const itemToRestore = state[scope].trash.find(item => item.id === id);
            if (!itemToRestore) return state;
            return {
                ...state,
                animating: { ...state.animating, restoring: id },
                [scope]: {
                    trash: state[scope].trash.filter(item => item.id !== id),
                    active: [...state[scope].active, itemToRestore]
                }
            };
        }
        case 'PURGE_ITEM': {
            const { scope, id } = action.payload;
            return {
                ...state,
                [scope]: { ...state[scope], trash: state[scope].trash.filter(item => item.id !== id) }
            };
        }
        case 'START_EDITING':
            return { ...state, editingItem: action.payload };
        case 'END_EDITING':
            return { ...state, editingItem: null };
        case 'UPDATE_ITEM_TEXT': {
            const { scope, id, newText } = action.payload;
            return {
                ...state,
                [scope]: {
                    ...state[scope],
                    active: state[scope].active.map(item =>
                        item.id === id ? { ...item, text: newText } : item
                    )
                }
            };
        }
        case 'OPEN_AI_MODAL':
            return { ...state, aiModal: { isOpen: true, ...action.payload } };
        case 'CLOSE_AI_MODAL':
            return { ...state, aiModal: { isOpen: false, mode: null, item: null } };
        case 'START_TRASH_ANIMATION':
            return { ...state, animating: { ...state.animating, toTrash: action.payload.id, enteringTrash: action.payload.id } };
        case 'SET_ANIMATING_PURGE':
            return { ...state, animating: { ...state.animating, purging: action.payload.id } };
        case 'CLEAR_ANIMATION':
            return { ...state, animating: { toTrash: null, purging: null, restoring: null, enteringTrash: null } };
        default:
            return state;
    }
}

// Helper para animaciones
const withAnimation = (dispatch, startAction, endAction, delay) => {
    dispatch(startAction);
    setTimeout(() => {
        dispatch(endAction);
        dispatch({ type: 'CLEAR_ANIMATION' });
    }, delay);
};

// Item activo de alcance
const ActiveScopeItem = ({ item, scope, dispatch, isExiting, isEntering, isEditing, inlinePlaceholder }) => {
    const [localText, setLocalText] = useState(item.text);
    const textareaRef = useRef(null);
    const itemRef = useRef(null);

    const handleStartEditing = useCallback(() => {
        if (isEditing) return;
        dispatch({ type: 'START_EDITING', payload: { scope, id: item.id, text: item.text } });
    }, [dispatch, scope, item.id, item.text, isEditing]);

    const handleEndEditing = useCallback(() => {
        dispatch({ type: 'END_EDITING' });
    }, [dispatch]);

    const handleSave = useCallback(() => {
        if (isEditing) {
            const newTrimmedText = localText.trim();
            const originalTrimmedText = item.text.trim();

            if (!newTrimmedText) {
                dispatch({ type: 'DELETE_IMMEDIATE_IF_EMPTY', payload: { scope, id: item.id } });
            } else if (newTrimmedText !== originalTrimmedText) {
                dispatch({ type: 'UPDATE_ITEM_TEXT', payload: { scope, id: item.id, newText: newTrimmedText } });
            }
        }
        handleEndEditing();
    }, [isEditing, localText, item.text, scope, item.id, dispatch, handleEndEditing]);

    const handleRemove = useCallback(() => {
        withAnimation(dispatch, { type: 'START_TRASH_ANIMATION', payload: { id: item.id } }, { type: 'MOVE_TO_TRASH', payload: { scope, id: item.id } }, 600);
    }, [dispatch, scope, item.id]);

    const handleOpenAiModal = useCallback(() => {
        dispatch({ type: 'OPEN_AI_MODAL', payload: { mode: 'refine', item } });
    }, [dispatch, item]);

    useEffect(() => {
        if (isEditing) {
            let initialText = item.text;
            const trimmedText = initialText.trim();
            const lastChar = trimmedText.slice(-1);
            if ((lastChar === '.' || lastChar === ',') && initialText.length === trimmedText.length) {
                initialText += ' ';
            }
            setLocalText(initialText);
        }
    }, [isEditing, item.text]);

    useEffect(() => {
        if (isEditing) {
            const textarea = textareaRef.current;
            textarea.focus();
            const textLength = textarea.value.length;
            textarea.setSelectionRange(textLength, textLength);
            textarea.style.height = 'auto';
            textarea.style.height = `${textarea.scrollHeight}px`;

            const handleClickOutside = (event) => {
                if (itemRef.current && !itemRef.current.contains(event.target)) {
                    handleSave();
                }
            };
            document.addEventListener("mousedown", handleClickOutside);
            return () => document.removeEventListener("mousedown", handleClickOutside);
        }
    }, [isEditing, localText, handleSave]);

    const handleKeyDown = useCallback((e) => {
        if (e.key === 'Escape') {
            if (!item.text) dispatch({ type: 'DELETE_IMMEDIATE_IF_EMPTY', payload: { scope, id: item.id } });
            handleEndEditing();
        }
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSave();
        }
    }, [handleEndEditing, handleSave, item.text, item.id, scope, dispatch]);

    const handleTextChange = (e) => {
        setLocalText(e.target.value);
        const textarea = e.target;
        textarea.style.height = 'auto';
        textarea.style.height = `${textarea.scrollHeight}px`;
    };

    const animationClasses = `${isExiting ? 'item-exit-active' : ''} ${isEntering ? 'item-enter-active' : ''}`;

    if (isEditing) {
        return (
            <div ref={itemRef} className={`p-3 rounded-lg ring-2 ring-steam-accent flex gap-3 items-start mb-3 bg-steam-blue-light ${animationClasses}`}>
                <textarea
                    ref={textareaRef}
                    value={localText}
                    onChange={handleTextChange}
                    onKeyDown={handleKeyDown}
                    className="w-full text-sm bg-transparent text-steam-text focus:outline-none resize-none overflow-hidden"
                    rows="1"
                    placeholder={inlinePlaceholder}
                />
            </div>
        );
    }

    return (
        <div ref={itemRef} onClick={handleStartEditing} className={`group flex items-center justify-between bg-steam-blue-light p-3 rounded-lg border border-steam-blue shadow-sm mb-3 transition-all duration-300 hover:shadow-md hover:border-steam-accent cursor-pointer ${animationClasses}`}>
            <p className="text-sm text-steam-text grow">{item.text}</p>
            <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button onClick={(e) => { e.stopPropagation(); handleOpenAiModal(); }} aria-label="Refinar con IA" className="text-steam-text-muted hover:text-steam-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-steam-accent rounded-full p-1 transition-colors duration-300">
                    <Sparkles size={18} />
                </button>
                <button onClick={(e) => { e.stopPropagation(); handleRemove(); }} aria-label="Mover a la papelera" className="text-steam-text-muted hover:text-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-red-500 rounded-full p-1 transition-colors duration-300">
                    <Trash2 size={18} />
                </button>
            </div>
        </div>
    );
};

// Item eliminado
const DeletedScopeItem = ({ item, onRestore, onPurge, isPurging, isEntering }) => (
    <div className={`flex items-center justify-between bg-steam-blue-light p-3 rounded-lg border border-dashed border-steam-blue mb-3 transition-opacity duration-300 ${isPurging ? 'item-fade-out' : 'opacity-100'} ${isEntering ? 'item-enter-trash-active' : ''}`}>
        <p className="text-sm text-steam-text-muted grow italic">{item.text}</p>
        <div className="flex items-center space-x-2">
            <button onClick={() => onRestore(item.id)} aria-label="Restaurar ítem" className="text-steam-text-muted hover:text-steam-green-light focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-green-500 rounded-full p-1 transition-colors duration-300">
                <Undo2 size={18} />
            </button>
            <button onClick={() => onPurge(item.id)} aria-label="Eliminar ítem permanentemente" className="text-steam-text-muted hover:text-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-red-500 rounded-full p-1 transition-colors duration-300">
                <Trash2 size={18} />
            </button>
        </div>
    </div>
);

// Controles de adición
const AddItemControls = ({ onAddNew, onOpenAiModal }) => {
    const [optionsVisible, setOptionsVisible] = useState(false);
    return (
        <div className="mt-4 h-14" onMouseLeave={() => setOptionsVisible(false)}>
            <div className="relative h-full flex justify-center items-center">
                <button onClick={() => setOptionsVisible(true)} className={`w-full h-full flex items-center justify-center gap-2 p-3 rounded-lg border-2 border-dashed border-steam-blue text-steam-text-muted hover:border-steam-accent hover:bg-steam-accent/10 group transition-all duration-300 absolute ${optionsVisible ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'}`}>
                    <SquarePlus size={20} className="group-hover:text-steam-accent" />
                    <span className="font-semibold text-sm group-hover:text-steam-accent">Agregar elemento</span>
                </button>
                <div className={`w-full h-full flex items-center gap-2 transition-opacity duration-300 ${optionsVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                    <button onClick={onAddNew} className={`h-full w-1/2 flex items-center justify-center gap-2 p-3 rounded-lg bg-steam-blue-light text-steam-text hover:bg-steam-blue-dark text-sm font-semibold transition-transform duration-300 ease-in-out origin-right ${optionsVisible ? 'scale-x-100' : 'scale-x-0'}`}>
                        <User size={16} /><span className={`transition-opacity duration-200 ${optionsVisible ? 'delay-200 opacity-100' : 'opacity-0'}`}>Manualmente</span>
                    </button>
                    <button onClick={onOpenAiModal} className={`h-full w-1/2 flex items-center justify-center gap-2 p-3 rounded-lg bg-steam-accent/20 text-steam-accent hover:bg-steam-accent/30 text-sm font-semibold transition-transform duration-300 ease-in-out origin-left ${optionsVisible ? 'scale-x-100' : 'scale-x-0'}`}>
                        <Sparkles size={16} /><span className={`transition-opacity duration-200 ${optionsVisible ? 'delay-200 opacity-100' : 'opacity-0'}`}>Con IA</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

// Columna de alcance
const ScopeColumn = ({ scope, title, icon, data, dispatch, animating, editingItem, accentColor, inlinePlaceholder }) => {
    const handleAddNew = useCallback(() => {
        dispatch({ type: 'ADD_ITEM', payload: { scope } });
    }, [dispatch, scope]);

    const handleOpenAiModal = useCallback(() => {
        dispatch({ type: 'OPEN_AI_MODAL', payload: { mode: 'create', item: null } });
    }, [dispatch]);

    const borderStyle = `border-l-4 ${accentColor}`;

    return (
        <div className={`bg-steam-blue rounded-lg p-4 flex flex-col h-full ${borderStyle} shadow-sm border border-steam-blue-light`}>
            <div className="flex items-center mb-4">
                {icon}
                <h3 className="text-lg font-bold text-steam-text ml-2">{title}</h3>
            </div>
            <div className="grow overflow-y-auto p-1 min-h-[150px]">
                {data.active.length > 0 ? (
                    data.active.map(item => (
                        <ActiveScopeItem key={item.id} item={item} scope={scope} dispatch={dispatch} isExiting={animating.toTrash === item.id} isEntering={animating.restoring === item.id} isEditing={editingItem?.id === item.id} inlinePlaceholder={inlinePlaceholder} />
                    ))
                ) : (
                    <div className="text-center text-sm text-steam-text-muted py-8">No hay elementos activos.</div>
                )}
            </div>
            <div className="border-t border-steam-blue-light pt-1">
                <AddItemControls onAddNew={handleAddNew} onOpenAiModal={handleOpenAiModal} />
            </div>
        </div>
    );
};

// Panel de papelera
const TrashPanel = ({ includedTrash, excludedTrash, dispatch, animating }) => {
    const handleRestoreItem = (scope, id) => dispatch({ type: 'RESTORE_FROM_TRASH', payload: { scope, id } });
    const handlePurgeItem = (scope, id) => withAnimation(dispatch, { type: 'SET_ANIMATING_PURGE', payload: { id } }, { type: 'PURGE_ITEM', payload: { scope, id } }, 300);
    const hasContent = includedTrash.length > 0 || excludedTrash.length > 0;
    if (!hasContent) return null;

    return (
        <div className="col-span-1 md:col-span-2 bg-steam-blue-light p-6 rounded-xl shadow-md border border-steam-blue">
            <div className="flex items-center mb-4">
                <Trash2 className="text-steam-text-muted" size={20} />
                <h2 className="text-xl font-bold text-steam-text ml-3">Papelera</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
                <div>
                    <h4 className="text-sm font-semibold text-steam-text-muted mb-3 ml-1">Requisitos incluidos</h4>
                    {includedTrash.length > 0 ? (
                        includedTrash.map(item => (
                            <DeletedScopeItem key={item.id} item={item} onRestore={() => handleRestoreItem('included', item.id)} onPurge={() => handlePurgeItem('included', item.id)} isPurging={animating.purging === item.id} isEntering={animating.enteringTrash === item.id} />
                        ))
                    ) : (
                        <p className="text-sm text-steam-text-muted italic mt-4">Vacía</p>
                    )}
                </div>
                <div>
                    <h4 className="text-sm font-semibold text-steam-text-muted mb-3 ml-1">Requisitos no incluidos</h4>
                    {excludedTrash.length > 0 ? (
                        excludedTrash.map(item => (
                            <DeletedScopeItem key={item.id} item={item} onRestore={() => handleRestoreItem('excluded', item.id)} onPurge={() => handlePurgeItem('excluded', item.id)} isPurging={animating.purging === item.id} isEntering={animating.enteringTrash === item.id} />
                        ))
                    ) : (
                        <p className="text-sm text-steam-text-muted italic mt-4">Vacía</p>
                    )}
                </div>
            </div>
        </div>
    );
};

// Modal de IA
const AiModal = ({ mode, item, onClose }) => {
    const modalRef = useRef(null);
    const isRefining = mode === 'refine';
    
    useEffect(() => {
        const handleKeyDown = (event) => { if (event.key === 'Escape') onClose(); };
        modalRef.current?.focus();
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onClose]);
    
    return (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-60 flex items-center justify-center z-50 p-4 animate-fade-in">
            <div ref={modalRef} tabIndex="-1" role="dialog" aria-modal="true" aria-labelledby="ai-modal-title" className="bg-steam-blue rounded-xl shadow-2xl p-6 w-full max-w-lg relative transform transition-all duration-300 ease-out scale-95 opacity-0 animate-fade-in-scale outline-none border border-steam-blue-light">
                <button onClick={onClose} className="absolute top-3 right-3 text-steam-text-muted hover:text-steam-text transition-colors" aria-label="Cerrar modal">
                    <X size={24} />
                </button>
                <div className="flex items-center gap-3">
                    <div className="bg-steam-accent/20 p-2 rounded-full">
                        <Sparkles className="text-steam-accent" size={24} />
                    </div>
                    <h3 id="ai-modal-title" className="text-lg font-bold text-steam-text">
                        {isRefining ? 'Refinar Elemento con IA' : 'Asistente de Creación'}
                    </h3>
                </div>
                <p className="mt-4 text-sm text-steam-text-muted">
                    {isRefining 
                        ? 'Puedes usar el asistente para mejorar la claridad y precisión del siguiente elemento:' 
                        : 'Usa el asistente para generar nuevos elementos de alcance basados en tus requerimientos.'}
                </p>
                {isRefining && (
                    <div className="mt-4 p-3 bg-steam-blue-light border-l-4 border-steam-blue rounded text-sm text-steam-text italic">
                        "{item.text}"
                    </div>
                )}
                <div className="mt-6 p-4 bg-steam-blue-light rounded-lg text-center text-steam-text-muted text-sm">
                    (Controles de IA y área de texto irían aquí)
                </div>
            </div>
        </div>
    );
};

// Componente principal
function ScopeDefinitionForm() {
    const [state, dispatch] = useReducer(scopeReducer, initialScopeState);

    // Inyectar estilos de animación
    useEffect(() => {
        const css = `
            .item-exit-active { animation: slide-down-fade-out 0.6s ease-out forwards; }
            @keyframes slide-down-fade-out { from { opacity: 1; transform: translateY(0); max-height: 100px; } to { opacity: 0; transform: translateY(20px); max-height: 0; padding-top: 0; padding-bottom: 0; margin-bottom: 0; border-width: 0; } }
            
            .item-enter-active { animation: slide-up-fade-in 0.6s ease-out forwards; }
            @keyframes slide-up-fade-in { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }

            .item-enter-trash-active { animation: slide-in-from-top 0.6s ease-out forwards; }
            @keyframes slide-in-from-top { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }

            .item-fade-out { animation: fade-out 0.3s ease-out forwards; }
            @keyframes fade-out { from { opacity: 1; } to { opacity: 0; } }
            
            .animate-fade-in { animation: fade-in 0.3s ease-out forwards; }
            @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
            
            .animate-fade-in-scale { animation: fade-in-scale 0.3s ease-out forwards; }
            @keyframes fade-in-scale { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
        `;
        const styleId = 'scope-form-animations';
        if (!document.getElementById(styleId)) {
            const styleElement = document.createElement('style');
            styleElement.id = styleId;
            styleElement.innerHTML = css;
            document.head.appendChild(styleElement);
        }
    }, []);

    useEffect(() => {
        if (state.animating.restoring || state.animating.enteringTrash) {
            const timer = setTimeout(() => {
                dispatch({ type: 'CLEAR_ANIMATION' });
            }, 600);
            return () => clearTimeout(timer);
        }
    }, [state.animating.restoring, state.animating.enteringTrash]);

    const handleCloseModal = useCallback(() => dispatch({ type: 'CLOSE_AI_MODAL' }), []);
    const handleOpenAiModal = useCallback(() => dispatch({ type: 'OPEN_AI_MODAL', payload: { mode: 'create' } }), []);

    return (
        <div className="w-full flex items-center justify-center sm:p-2 font-sans max-h-screen bg-steam-blue-dark">
            {state.aiModal.isOpen && <AiModal mode={state.aiModal.mode} item={state.aiModal.item} onClose={handleCloseModal} />}
            <div className={`w-full bg-steam-blue-dark p-1 sm:p-4 relative ${state.aiModal.isOpen ? 'pointer-events-none' : ''}`}>
                <header className="mb-8">
                    <h1 className="text-2xl font-bold text-steam-text">Definición de Alcance de la Idea</h1>
                    <p className="text-sm text-steam-text-muted mt-1">Añade elementos para detallar qué está dentro y fuera del alcance de esta iniciativa.</p>
                </header>
                <div className="absolute top-4 right-4">
                    <button onClick={handleOpenAiModal} className="p-2 text-steam-text-muted hover:text-steam-accent rounded-full hover:bg-steam-accent/10 transition-colors" title="Asistente de IA General">
                        <Sparkles size={24} />
                    </button>
                </div>
                <main className="grid grid-cols-1 md:col-span-1 gap-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                        <ScopeColumn
                            scope="included"
                            title="Qué Incluye"
                            icon={<ThumbsUp className="text-green-600" size={24} />}
                            data={state.included}
                            dispatch={dispatch}
                            animating={state.animating}
                            editingItem={state.editingItem}
                            accentColor="border-l-green-500"
                            inlinePlaceholder="Describa requisito que se debe incluir"
                        />
                        <ScopeColumn
                            scope="excluded"
                            title="Qué No Incluye"
                            icon={<ThumbsDown className="text-red-600" size={24} />}
                            data={state.excluded}
                            dispatch={dispatch}
                            animating={state.animating}
                            editingItem={state.editingItem}
                            accentColor="border-l-red-500"
                            inlinePlaceholder="Describa qué otro punto no se incluye"
                        />
                    </div>
                    <TrashPanel includedTrash={state.included.trash} excludedTrash={state.excluded.trash} dispatch={dispatch} animating={state.animating} />
                </main>
            </div>
        </div>
    );
}

export default ScopeDefinitionForm;
