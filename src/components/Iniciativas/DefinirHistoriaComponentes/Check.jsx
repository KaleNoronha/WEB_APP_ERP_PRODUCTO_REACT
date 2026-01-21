import React, { useState, useRef, useEffect, useCallback, useReducer } from 'react';
import { CopyCheck, Sparkles, Trash2, Undo2, User, SquarePlus, X, GripVertical } from 'lucide-react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd'; 


const withAnimation = (dispatch, startAction, endAction, delay) => {
    dispatch(startAction);
    setTimeout(() => {
        dispatch(endAction);
        dispatch({ type: 'CLEAR_ANIMATING' }); // Limpia la animación general
    }, delay);
};

const initialState = {
    checklistItems: [
        { id: 'check-1', text: 'Verificar que todos los campos obligatorios del formulario de registro de usuario estén completos antes de permitir el envío.', completed: true },
        { id: 'check-2', text: 'Confirmar que el campo de correo electrónico utilice una expresión regular para validar un formato de email estándar (usuario@dominio.com).', completed: true },
        { id: 'check-3', text: 'Validar que la contraseña cumpla con los requisitos mínimos de seguridad: 8 caracteres, una mayúscula, una minúscula y un número.', completed: true },
    ],
    trashedItems: [
        { id: 'check-4', text: 'Revisar que la casilla de "Aceptar Térm-inos y Condiciones" deba ser marcada obligatoriamente para poder crear la cuenta.', completed: true }
    ],
    editingItem: null,
    isAnimating: null,
    deletingPermanentlyId: null,
    aiModal: { mode: 'closed', item: null },
};

function reducer(state, action) {
    switch (action.type) {
        case 'START_EDITING':
            return { ...state, editingItem: { id: action.payload.id, text: action.payload.text } };
        case 'END_EDITING':
            return { ...state, editingItem: null };
        case 'UPDATE_ITEM':
            return {
                ...state,
                checklistItems: state.checklistItems.map(item =>
                    item.id === action.payload.id ? { ...item, text: action.payload.newText } : item
                ),
            };
        case 'ADD_NEW_ITEM': {
            const newId = `check-${Date.now()}`;
            const newItem = { id: newId, text: '', completed: true };
            return {
                ...state,
                checklistItems: [...state.checklistItems, newItem],
                editingItem: { id: newId, text: '' },
            };
        }
        case 'DELETE_ITEM': {
            const itemToTrash = state.checklistItems.find(item => item.id === action.payload.id);
            if (!itemToTrash) return state;
            return {
                ...state,
                checklistItems: state.checklistItems.filter(item => item.id !== action.payload.id),
                trashedItems: [itemToTrash, ...state.trashedItems],
            };
        }
        case 'DELETE_IMMEDIATE':
            return { ...state, checklistItems: state.checklistItems.filter(item => item.id !== action.payload.id) };
        case 'RESTORE_ITEM': {
            const itemToRestore = state.trashedItems.find(item => item.id === action.payload.id);
            if (!itemToRestore) return state;
            return {
                ...state,
                trashedItems: state.trashedItems.filter(item => item.id !== action.payload.id),
                checklistItems: [...state.checklistItems, itemToRestore],
            };
        }
        case 'DELETE_PERMANENTLY':
            return { ...state, trashedItems: state.trashedItems.filter(item => item.id !== action.payload.id) };
        case 'REORDER_ITEMS':
            return { ...state, checklistItems: action.payload.newState };
        case 'OPEN_AI_MODAL':
            return { ...state, aiModal: { mode: action.payload.mode, item: action.payload.item || null } };
        case 'CLOSE_AI_MODAL':
            return { ...state, aiModal: { mode: 'closed', item: null } };
        case 'SET_ANIMATING':
            return { ...state, isAnimating: action.payload.id };
        case 'CLEAR_ANIMATING':
            return { ...state, isAnimating: null };
        case 'SET_DELETING_PERMANENTLY':
            return { ...state, deletingPermanentlyId: action.payload.id };
        case 'CLEAR_DELETING_PERMANENTLY':
            return { ...state, deletingPermanentlyId: null };
        default:
            return state;
    }
}

// --- Componentes ---

const CriterioItem = React.memo(({ item, onUpdate, onDelete, provided, isDragging, isEditing, onStartEditing, onEndEditing, onOpenAiModal }) => {
    const [localEditingValue, setLocalEditingValue] = useState(item.text);
    const textareaRef = useRef(null);
    const itemRef = useRef(null);

    // CORRECCIÓN: Este useEffect sincroniza el estado local con el prop `item.text`
    // cada vez que el modo de edición se activa para este ítem.
    useEffect(() => {
        if (isEditing) {
            setLocalEditingValue(item.text);
        }
    }, [isEditing, item.text]);

    const handleSave = useCallback(() => {
        if (isEditing) {
            if (localEditingValue.trim() !== item.text) {
                onUpdate(item.id, localEditingValue.trim());
            }
            onEndEditing();
        }
    }, [isEditing, localEditingValue, item.id, item.text, onUpdate, onEndEditing]);

    useEffect(() => {
        if (isEditing) {
            const textarea = textareaRef.current;
            textarea.focus();
            textarea.setSelectionRange(textarea.value.length, textarea.value.length);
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
    }, [isEditing, handleSave]);

    const handleCancel = useCallback(() => {
        if (item.text === '') onDelete(item.id, true);
        onEndEditing();
    }, [item.text, item.id, onDelete, onEndEditing]);

    const handleItemKeyDown = useCallback((e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onStartEditing({ id: item.id, text: item.text });
        }
    }, [item.id, item.text, onStartEditing]);

    const handleKeyDown = useCallback((e) => {
        if (e.key === 'Escape') handleCancel();
        if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSave(); }
    }, [handleCancel, handleSave]);

    const handleTextChange = (e) => {
        setLocalEditingValue(e.target.value);
        const textarea = e.target;
        textarea.style.height = 'auto';
        textarea.style.height = `${textarea.scrollHeight}px`;
    };

    return (
        <div
            ref={provided.innerRef}
            {...provided.draggableProps}
            className={`transition-shadow duration-200 ${isDragging ? 'shadow-lg' : 'shadow-sm'}`}
            aria-roledescription="Criterio de aceptación. Presione espacio para editar."
        >
            {isEditing ? (
                <div ref={itemRef} className="bg-steam-blue-light p-3 rounded-lg ring-2 ring-steam-accent flex gap-3 items-start">
                    <CopyCheck size={20} className="shrink-0 mt-1 text-steam-accent" />
                    <textarea
                        ref={textareaRef}
                        value={localEditingValue}
                        onChange={handleTextChange}
                        onKeyDown={handleKeyDown}
                        className="w-full text-sm bg-transparent focus:outline-none resize-none overflow-hidden text-steam-text"
                        rows="1"
                        placeholder="Nuevo criterio de verificación..."
                        aria-label={`Editando criterio: ${item.text}`}
                    />
                </div>
            ) : (
                <div
                    ref={itemRef}
                    onClick={() => onStartEditing({ id: item.id, text: item.text })}
                    onKeyDown={handleItemKeyDown}
                    role="button"
                    tabIndex="0"
                    aria-label={`Criterio: ${item.text}. Presione Enter para editar.`}
                    className="group bg-steam-blue-light rounded-lg border flex gap-3 p-3 items-start justify-between transition-all duration-200 border-steam-blue cursor-pointer border-l-4 border-l-green-500 hover:bg-steam-blue-dark"
                >
                    <div className="flex gap-3 items-start flex-1">
                        <div {...provided.dragHandleProps} onClick={(e) => e.stopPropagation()} className="shrink-0 mt-1 text-green-600 cursor-grab" aria-label="Agarrar para reordenar criterio">
                            <span className="group-hover:hidden block"><CopyCheck size={20} /></span>
                            <span className="hidden group-hover:block"><GripVertical size={20} /></span>
                        </div>
                        <p className="text-sm text-steam-text flex-1">{item.text}</p>
                    </div>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <button aria-label={`Sugerencia de IA para el criterio: ${item.text}`} onClick={(e) => { e.stopPropagation(); onOpenAiModal('refine', item); }} className="p-1 text-steam-text-muted hover:text-steam-accent rounded-full hover:bg-steam-accent/10 transition-colors" title="Sugerencia IA"><Sparkles size={16} /></button>
                        <button aria-label={`Mover a la papelera el criterio: ${item.text}`} onClick={(e) => { e.stopPropagation(); onDelete(item.id); }} className="p-1 text-steam-text-muted hover:text-red-500 rounded-full hover:bg-red-100 transition-colors" title="Mover a la papelera"><Trash2 size={16} /></button>
                    </div>
                </div>
            )}
        </div>
    );
});

const PanelActivos = React.memo(({ items, dispatch, onDragEnd, editingItem }) => {
    
    const [addOptionsVisible, setAddOptionsVisible] = useState(false);

    const onUpdate = useCallback((id, newText) => dispatch({ type: 'UPDATE_ITEM', payload: { id, newText } }), [dispatch]);
    const onDelete = useCallback((id, immediate) => {
        if (immediate) {
            dispatch({ type: 'DELETE_IMMEDIATE', payload: { id } });
        } else {
            withAnimation(
                dispatch,
                { type: 'SET_ANIMATING', payload: { id } },
                { type: 'DELETE_ITEM', payload: { id } },
                600
            );
        }
    }, [dispatch]);
    const onStartEditing = useCallback((payload) => dispatch({ type: 'START_EDITING', payload }), [dispatch]);
    const onEndEditing = useCallback(() => dispatch({ type: 'END_EDITING' }), [dispatch]);
    const onAddNew = useCallback(() => dispatch({ type: 'ADD_NEW_ITEM' }), [dispatch]);
    const onOpenAiModal = useCallback((mode, item) => dispatch({ type: 'OPEN_AI_MODAL', payload: { mode, item } }), [dispatch]);

    return (
        <DragDropContext onDragEnd={onDragEnd}>
            <div className="bg-steam-blue p-4 sm:p-6 rounded-xl shadow-md border border-steam-blue-light">
                <Droppable droppableId="active-criteria">
                    {(provided) => (
                        <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-4">
                            {items.map((item, index) => (
                                <Draggable key={item.id} draggableId={item.id} index={index} isDragDisabled={!!editingItem}>
                                    {(provided, snapshot) => (
                                        <div className={item.isExiting ? 'item-exit-active' : ''}>
                                            <CriterioItem
                                                item={item}
                                                onUpdate={onUpdate}
                                                onDelete={onDelete}
                                                provided={provided}
                                                isDragging={snapshot.isDragging}
                                                isEditing={editingItem?.id === item.id}
                                                onStartEditing={onStartEditing}
                                                onEndEditing={onEndEditing}
                                                onOpenAiModal={onOpenAiModal}
                                            />
                                        </div>
                                    )}
                                </Draggable>
                            ))}
                            {provided.placeholder}
                        </div>
                    )}
                </Droppable>
                <div className="mt-4 h-14" onMouseLeave={() => setAddOptionsVisible(false)}>
                    <div className="relative h-full flex justify-center items-center">
                        <button onClick={() => setAddOptionsVisible(true)} className={`w-full h-full flex items-center justify-center gap-2 p-3 rounded-lg border-2 border-dashed border-steam-blue-light text-steam-text-muted hover:border-steam-accent hover:bg-steam-accent/10 group transition-all duration-300 absolute ${addOptionsVisible ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'}`}>
                            <SquarePlus size={16} className="group-hover:text-steam-accent" />
                            <span className="font-semibold text-sm group-hover:text-steam-accent">Agregar nuevo criterio de verificación</span>
                        </button>
                        <div className={`w-full h-full flex items-center gap-2 transition-opacity duration-300 ${addOptionsVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                            <button onClick={onAddNew} className={`h-full w-1/2 flex items-center justify-center gap-2 p-3 rounded-lg bg-steam-blue-light text-steam-text hover:bg-steam-blue-dark text-sm font-semibold transition-transform duration-300 ease-in-out origin-right ${addOptionsVisible ? 'scale-x-100' : 'scale-x-0'}`}>
                                <User size={16} /><span className={`transition-opacity duration-200 ${addOptionsVisible ? 'delay-200 opacity-100' : 'opacity-0'}`}>Agregar yo mismo</span>
                            </button>
                            <button onClick={() => { onOpenAiModal('create'); setAddOptionsVisible(false); }} className={`h-full w-1/2 flex items-center justify-center gap-2 p-3 rounded-lg bg-steam-accent/20 text-steam-accent-dark hover:bg-steam-accent/30 text-sm font-semibold transition-transform duration-300 ease-in-out origin-left ${addOptionsVisible ? 'scale-x-100' : 'scale-x-0'}`}>
                                <Sparkles size={16} /><span className={`transition-opacity duration-200 ${addOptionsVisible ? 'delay-200 opacity-100' : 'opacity-0'}`}>Agregar con IA</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </DragDropContext>
    );
});

const PanelPapelera = React.memo(({ items, onRestore, onDeletePermanently, deletingId, animatingId }) => {
    return (
        <div className="bg-steam-blue p-4 sm:p-6 rounded-xl shadow-md border border-steam-blue-light">
            <div className="space-y-2">
                {items.length > 0 ? (
                    items.map(item => (
                        <div key={item.id} className={`group bg-steam-blue-light rounded-lg flex gap-3 p-3 items-start justify-between transition-all duration-300 ${animatingId === item.id ? 'opacity-0' : 'opacity-80 hover:opacity-100'} ${deletingId === item.id ? 'item-fade-out' : ''}`}>
                            <div className="flex gap-3 items-start flex-1">
                                <CopyCheck size={20} className="shrink-0 mt-1 text-steam-text-muted" />
                                <p className="text-sm text-steam-text-muted flex-1 line-through">{item.text}</p>
                            </div>
                            <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <button onClick={() => onRestore(item.id)} className="p-1 text-steam-text-muted hover:text-steam-accent rounded-full hover:bg-steam-accent/10 transition-colors" title="Restaurar criterio" aria-label={`Restaurar criterio: ${item.text}`}><Undo2 size={16} /></button>
                                <button onClick={() => onDeletePermanently(item.id)} className="p-1 text-steam-text-muted hover:text-red-500 rounded-full hover:bg-red-100 transition-colors" title="Eliminar definitivamente" aria-label={`Eliminar definitivamente el criterio: ${item.text}`}><Trash2 size={16} /></button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center p-5 border-2 border-dashed border-steam-blue-light rounded-lg flex flex-col items-center justify-center text-steam-text-muted">
                        <Trash2 size={24} className="mb-2" />
                        <p className="text-sm font-semibold">La papelera está vacía</p>
                    </div>
                )}
            </div>
        </div>
    );
});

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
        <div className="fixed inset-0 bg-steam-blue-dark/90 flex items-center justify-center z-50 p-4">
            <div ref={modalRef} tabIndex="-1" role="dialog" aria-modal="true" aria-labelledby="ai-modal-title" className="bg-steam-blue rounded-xl shadow-2xl p-6 w-full max-w-lg relative transform transition-all duration-300 ease-out scale-95 opacity-0 animate-fade-in-scale outline-none border border-steam-blue-light">
                <button onClick={onClose} className="absolute top-3 right-3 text-steam-text-muted hover:text-steam-text transition-colors" aria-label="Cerrar modal de asistente de IA"><X size={24} /></button>
                <div className="flex items-center gap-3">
                    <div className="bg-steam-accent/20 p-2 rounded-full"><Sparkles className="text-steam-accent" size={24} /></div>
                    <h3 id="ai-modal-title" className="text-lg font-bold text-steam-text">{isRefining ? 'Refinar Criterio con IA' : 'Asistente de Creación'}</h3>
                </div>
                <p className="mt-4 text-sm text-steam-text-muted">{isRefining ? 'Puedes usar el asistente para mejorar la claridad y precisión del siguiente criterio:' : 'Usa el asistente para generar nuevos criterios de aceptación basados en tus requerimientos.'}</p>
                {isRefining && (<div className="mt-4 p-3 bg-steam-blue-light border-l-4 border-steam-blue rounded text-sm text-steam-text italic">"{item.text}"</div>)}
                <div className="mt-6 p-4 bg-steam-blue-light rounded-lg text-center text-steam-text-muted text-sm">(Controles de IA y área de texto irían aquí)</div>
            </div>
        </div>
    );
};

const CriteriosCheckListInteractivos = () => {
    const [state, dispatch] = useReducer(reducer, initialState);
    const { checklistItems, trashedItems, editingItem, isAnimating, deletingPermanentlyId, aiModal } = state;

    const onDragEnd = useCallback((result) => {
        const { source, destination } = result;
        if (!destination || (destination.droppableId === source.droppableId && destination.index === source.index)) return;
        const newItems = Array.from(checklistItems);
        const [reorderedItem] = newItems.splice(source.index, 1);
        newItems.splice(destination.index, 0, reorderedItem);
        dispatch({ type: 'REORDER_ITEMS', payload: { newState: newItems } });
    }, [checklistItems]);

    const onRestoreItem = useCallback((id) => {
        if (isAnimating) return;
        withAnimation(
            dispatch,
            { type: 'SET_ANIMATING', payload: { id } },
            { type: 'RESTORE_ITEM', payload: { id } },
            600
        );
    }, [isAnimating]);

    const onDeletePermanently = useCallback((id) => {
        if (isAnimating) return;
        withAnimation(
            dispatch,
            { type: 'SET_DELETING_PERMANENTLY', payload: { id } },
            { type: 'DELETE_PERMANENTLY', payload: { id } },
            300
        );
    }, [isAnimating]);

    return (
        <div className="w-full  flex flex-col gap-8">
            {aiModal.mode !== 'closed' && <AiModal mode={aiModal.mode} item={aiModal.item} onClose={() => dispatch({ type: 'CLOSE_AI_MODAL' })} />}
            <div className={`${isAnimating || aiModal.mode !== 'closed' ? 'pointer-events-none' : ''}`}>
                <PanelActivos
                    items={checklistItems.map(item => ({ ...item, isExiting: isAnimating === item.id }))}
                    dispatch={dispatch}
                    onDragEnd={onDragEnd}
                    editingItem={editingItem}
                />
            </div>

            <div className={`${isAnimating ? 'pointer-events-none' : ''}`}>
                <PanelPapelera
                    items={trashedItems}
                    onRestore={onRestoreItem}
                    onDeletePermanently={onDeletePermanently}
                    deletingId={deletingPermanentlyId}
                    animatingId={isAnimating}
                />
            </div>
        </div>
    );
};

function CheckList() {
    useEffect(() => {
        const css = `
        .item-exit-active { animation: slide-down-fade-out 0.6s ease-out forwards; }
        @keyframes slide-down-fade-out {
          from { opacity: 1; transform: translateY(0); max-height: 100px; }
          to { opacity: 0; transform: translateY(20px); max-height: 0; padding: 0; margin: 0; border: 0; }
        }
        .item-enter-active { animation: slide-up-fade-in 0.6s ease-out forwards; }
        @keyframes slide-up-fade-in { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .item-fade-out { animation: fade-out 0.3s ease-out forwards; }
        @keyframes fade-out { from { opacity: 1; } to { opacity: 0; } }
        .animate-fade-in-scale { animation: fade-in-scale 0.3s ease-out forwards; }
        @keyframes fade-in-scale { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
    `;
        const styleId = 'criterios-animations';
        if (!document.getElementById(styleId)) {
            const styleElement = document.createElement('style');
            styleElement.id = styleId;
            styleElement.innerHTML = css;
            document.head.appendChild(styleElement);
        }
    }, []);

    return (
        <div className="bg-steam-blue flex justify-center p-4 sm:p-1 min-h-screen font-sans items-start pt-16">
            <CriteriosCheckListInteractivos />
        </div>
    );
}

export default CheckList;
