import React, { useState, useRef, useEffect } from 'react';
import { PanelLeft, Columns2, PanelRight, Sparkles, Plus, PenSquare, Trash2, User, Undo2, X, ReceiptText, CopyCheck } from 'lucide-react';
import BDD from './DefinirHistoriaComponentes/BDD'
import Check from './DefinirHistoriaComponentes/Check'

// --- CSS DE ANIMACIONES Y ESTILOS PERSONALIZADOS ---
const customStyles = `
@keyframes slide-down-fade-out { from { opacity: 1; transform: translateY(0); } to { opacity: 0; transform: translateY(20px); } }
@keyframes fade-out { from { opacity: 1; } to { opacity: 0; } }
@keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
@keyframes scale-in { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }

.animate-slide-down-fade-out { animation: slide-down-fade-out 0.5s ease-out forwards; }
.animate-fade-out { animation: fade-out 0.3s ease-out forwards; }
.animate-fade-in { animation: fade-in 0.3s ease-out forwards; }
.animate-scale-in { animation: scale-in 0.3s ease-out forwards; }

.custom-panel-style {
    box-shadow: 6px -6px 12px -4px rgba(0, 0, 0, 0.03), 4px -4px 8px -4px rgba(0, 0, 0, 0.02);
    border-left: 1px solid #e5e7eb; /* border-gray-200 */
    border-bottom: 1px solid #e5e7eb; /* border-gray-200 */
}
`;

// --- DATOS INICIALES (MOCK) ---
const initialStories = [
  { id: 'us001', title: 'US001: Optimización de Checkout', priority: 'Alta', points: 8, role: 'usuario', goal: 'que el proceso de checkout sea más rápido', benefit: 'completar mi compra sin frustraciones', epicId: 'epic-125', epicName: 'Mejora de la Experiencia de Compra' },
  { id: 'us002', title: 'US002: Integración con PayPal', priority: 'Media', points: 13, role: 'usuario', goal: 'poder pagar con PayPal', benefit: 'tener más opciones de pago', epicId: 'epic-125', epicName: 'Mejora de la Experiencia de Compra' },
  { id: 'us003', title: 'US003: Autenticación con Redes Sociales', priority: 'Baja', points: 5, role: 'usuario', goal: 'iniciar sesión con mis redes sociales', benefit: 'acceder a la plataforma más rápidamente', epicId: null, epicName: null },
];

// --- SUBCOMPONENTES ---

const Header = ({ layout, setLayout }) => {
  const layoutOptions = [{ id: 'w-1/3', icon: PanelLeft, title: 'Vista 33%' }, { id: 'w-1/2', icon: Columns2, title: 'Vista 50%' }, { id: 'w-2/3', icon: PanelRight, title: 'Vista 66%' },];
  return (<div className="flex items-center justify-between mb-6"> <h1 className="text-2xl font-bold text-steam-text">Definición de Historias de Usuario</h1> <div className="flex items-center bg-steam-blue-light rounded-lg p-1"> {layoutOptions.map(({ id, icon: Icon, title }) => (<button key={id} onClick={() => setLayout(id)} title={title} className={`p-2 rounded-md transition-colors duration-300 ${layout === id ? 'bg-steam-blue text-steam-accent shadow-sm' : 'text-steam-text-muted hover:text-steam-text'}`}><Icon size={20} /></button>))} </div> </div>);
};

const EditableField = ({ initialValue, onSave, viewClassName, inputClassName, label }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [draftValue, setDraftValue] = useState(initialValue);
  const textareaRef = useRef(null);
  const handleSave = () => { if (draftValue.trim() !== initialValue.trim()) { onSave(draftValue.trim()); } setIsEditing(false); };
  const handleCancel = () => { setDraftValue(initialValue); setIsEditing(false); };
  const handleKeyDown = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSave(); } else if (e.key === 'Escape') { handleCancel(); } };
  useEffect(() => { if (isEditing && textareaRef.current) { const textarea = textareaRef.current; textarea.style.height = 'auto'; textarea.style.height = `${textarea.scrollHeight}px`; textarea.focus(); textarea.setSelectionRange(textarea.value.length, textarea.value.length); } }, [isEditing, draftValue]);

  if (isEditing) {
    return (<div className="flex items-start gap-2 w-full"> {label && <span className="font-semibold text-steam-green mt-1">{label}</span>} <textarea ref={textareaRef} value={draftValue} onChange={(e) => setDraftValue(e.target.value)} onBlur={handleSave} onKeyDown={handleKeyDown} className={`w-full p-1 border-none rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-steam-accent text-steam-text bg-steam-blue-light ${inputClassName}`} rows={1} /> </div>);
  }

  return (<div className="flex items-start gap-2 w-full" onClick={() => setIsEditing(true)}> {label && <span className="font-semibold text-steam-green">{label}</span>} <p className={`w-full p-1 rounded-md cursor-pointer hover:bg-steam-blue-light hover:ring-1 hover:ring-steam-accent transition-all duration-200 ${viewClassName}`}>{initialValue || <span className="text-steam-text-muted">Vacío</span>}</p> </div>);
};

const StoryCard = ({ story, isSelected, onSelect, onUpdate, onDelete, isAnimatingOut }) => {
  const handleFieldUpdate = (fieldName, value) => { onUpdate(story.id, { [fieldName]: value }); };
  const titleParts = story.title.split(/:(.*)/s);
  const storyId = titleParts[0] + ':';
  const storyDescription = titleParts[1] ? titleParts[1].trim() : '';

  return (
    <div
      onClick={() => onSelect(story.id)}
      className={`
                group relative border rounded-lg p-4 mb-4 shadow-sm transition-all duration-300 ease-in-out
                border-l-4 border-steam-accent
                ${isAnimatingOut ? 'animate-slide-down-fade-out' : ''}
                ${isSelected ? 'bg-steam-accent/10 ring-2 ring-steam-accent' : 'bg-steam-blue hover:bg-steam-blue-light hover:shadow-md cursor-pointer'}
            `}
    >
      <div className="flex justify-between items-start mb-1">
        <div className="w-full mr-4 flex items-start" onClick={(e) => isSelected && e.stopPropagation()}>
          <span className="font-bold text-steam-text text-base p-1 shrink-0">{storyId}</span>
          <div className="flex-1">
            <EditableField initialValue={storyDescription} onSave={(value) => handleFieldUpdate('title', `${storyId.slice(0, -1)}: ${value}`)} viewClassName="font-bold text-steam-text text-base" inputClassName="font-bold text-steam-text text-base" />
          </div>
        </div>
        <div className="flex items-center shrink-0 pt-1">
          {isSelected ? (
            <div className="flex items-center gap-2 text-steam-text-muted">
              <button onClick={(e) => { e.stopPropagation(); alert('Asistente IA'); }} className="transition-colors group-hover:text-steam-accent"><Sparkles size={18} /></button>
              <button onClick={(e) => { e.stopPropagation(); onDelete(story.id); }} className="transition-colors group-hover:text-red-500"><Trash2 size={18} /></button>
            </div>
          ) : (
            <>
              <span className="text-xs font-semibold text-steam-text-muted mr-2">{story.priority}</span>
              <div className="shrink-0 bg-steam-blue-light text-steam-text text-sm font-bold rounded-full px-3 py-1">
                {story.points} pts
              </div>
            </>
          )}
        </div>
      </div>
      {story.epicId && (
        <div className="flex items-center gap-2 text-xs text-steam-text-muted mb-3 ml-1">
          <span className="font-mono bg-steam-blue-light text-steam-text rounded px-2 py-0.5">{story.epicId}</span>
          <span>{story.epicName}</span>
        </div>
      )}
      <div className="space-y-1" onClick={(e) => isSelected && e.stopPropagation()}>
        <EditableField label="Como" initialValue={story.role} onSave={(value) => handleFieldUpdate('role', value)} viewClassName="text-sm text-steam-text" inputClassName="text-sm" />
        <EditableField label="Quiero" initialValue={story.goal} onSave={(value) => handleFieldUpdate('goal', value)} viewClassName="text-sm text-steam-text" inputClassName="text-sm" />
        <EditableField label="Para" initialValue={story.benefit} onSave={(value) => handleFieldUpdate('benefit', value)} viewClassName="text-sm text-steam-text" inputClassName="text-sm" />
      </div>
    </div>
  );
};

const AddStoryButton = ({ onAddNew }) => {
  const [addOptionsVisible, setAddOptionsVisible] = useState(false);
  const handleOptionClick = (type) => { onAddNew(type); setAddOptionsVisible(false); };
  return (<div className="h-14 mt-4" onMouseLeave={() => setAddOptionsVisible(false)}> <div className="relative h-full flex justify-center items-center"> <div className={`absolute inset-0 transition-all duration-300 ${addOptionsVisible ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}> <button onClick={() => setAddOptionsVisible(true)} className="w-full h-full flex items-center justify-center gap-2 border-2 border-dashed border-steam-blue-light rounded-lg text-steam-text-muted hover:border-steam-accent hover:bg-steam-accent/10 hover:text-steam-accent transition-all duration-300"><Plus size={16} /><span className="font-semibold text-sm">Añadir nueva historia</span></button> </div> <div className={`absolute inset-0 flex gap-2 transition-opacity duration-300 ${addOptionsVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}> <button onClick={() => handleOptionClick('manual')} className={`w-1/2 h-full flex items-center justify-center gap-2 rounded-lg text-sm font-semibold bg-steam-blue-light text-steam-text hover:bg-steam-blue-dark transition-all duration-300 origin-right ${addOptionsVisible ? 'scale-x-100' : 'scale-x-0'}`}><span className={`transition-opacity duration-200 ${addOptionsVisible ? 'delay-200 opacity-100' : 'opacity-0'}`}><User size={16} /></span><span className={`transition-opacity duration-200 ${addOptionsVisible ? 'delay-200 opacity-100' : 'opacity-0'}`}>Añadir yo mismo</span></button> <button onClick={() => handleOptionClick('ai')} className={`w-1/2 h-full flex items-center justify-center gap-2 rounded-lg text-sm font-semibold bg-steam-accent/20 text-steam-accent-dark hover:bg-steam-accent/30 transition-all duration-300 origin-left ${addOptionsVisible ? 'scale-x-100' : 'scale-x-0'}`}><span className={`transition-opacity duration-200 ${addOptionsVisible ? 'delay-200 opacity-100' : 'opacity-0'}`}><Sparkles size={16} /></span><span className={`transition-opacity duration-200 ${addOptionsVisible ? 'delay-200 opacity-100' : 'opacity-0'}`}>Añadir con IA</span></button> </div> </div> </div>);
};

const TrashSection = ({ trashedStories, onRestore, onPurge, animatingOutId }) => {
  if (trashedStories.length === 0) {
    return (
      <div className="mt-8 border-t border-steam-blue-light pt-8 text-center text-steam-text-muted">
        <Trash2 className="mx-auto h-6 w-6 text-steam-text-muted" />
        <p className="mt-2 text-sm font-semibold">La papelera está vacía</p>
      </div>
    );
  }

  return (
    <div className="mt-8 border-t border-steam-blue-light pt-6">
      <h2 className="text-lg font-bold text-steam-text mb-4">Papelera</h2>
      <div>
        {trashedStories.map(story => (
          <div key={story.id} className={`group relative flex justify-between items-center p-3 rounded-lg bg-steam-blue-light opacity-80 hover:opacity-100 mb-2 transition-all duration-300 ${animatingOutId === story.id ? 'animate-fade-out' : ''}`}>
            <p className="text-sm text-steam-text-muted line-through">{story.title}</p>
            <div className="flex items-center gap-2 text-steam-text-muted opacity-0 group-hover:opacity-100 transition-opacity">
              <button onClick={() => onRestore(story.id)} title="Restaurar" className="hover:text-steam-accent"><Undo2 size={16} /></button>
              <button onClick={() => onPurge(story.id)} title="Eliminar permanentemente" className="hover:text-red-600"><Trash2 size={16} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const AiAssistantModal = ({ isOpen, onClose, onGenerate }) => {
  const [prompt, setPrompt] = useState('');
  useEffect(() => { const handleEsc = (event) => { if (event.key === 'Escape') { onClose(); } }; window.addEventListener('keydown', handleEsc); return () => window.removeEventListener('keydown', handleEsc); }, [onClose]);
  const handleGenerateClick = () => { if (prompt.trim()) { onGenerate(prompt); setPrompt(''); } };
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-steam-blue-dark bg-opacity-90 flex items-center justify-center z-50 animate-fade-in" onClick={onClose}>
      <div className="bg-steam-blue rounded-xl shadow-2xl w-full max-w-lg p-6 border border-steam-blue-light animate-scale-in" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="text-steam-accent" />
            <h2 className="text-xl font-bold text-steam-text">Asistente de Historias de Usuario</h2>
          </div>
          <button onClick={onClose} className="text-steam-text-muted hover:text-steam-text transition-colors"><X size={24} /></button>
        </div>
        <p className="text-sm text-steam-text-muted mb-4">Describe la funcionalidad que necesitas. El asistente generará una historia de usuario en formato BDD (Como, Quiero, Para).</p>
        <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Ej: 'Un botón para exportar la lista de usuarios a un archivo CSV'" className="w-full h-28 p-2 text-sm border border-steam-blue-light rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-steam-accent text-steam-text bg-steam-blue-light" />
        <div className="flex justify-end gap-3 mt-6">
          <button onClick={onClose} className="px-4 py-2 text-sm font-semibold text-steam-text bg-steam-blue-light rounded-lg hover:bg-steam-blue-dark transition-colors">Cancelar</button>
          <button onClick={handleGenerateClick} className="px-4 py-2 text-sm font-semibold text-white bg-steam-accent rounded-lg hover:bg-steam-accent-dark transition-colors">Generar Historia</button>
        </div>
      </div>
    </div>
  );
};

const CriteriaPanel = ({ onVerticalTabChange }) => {
  const [activeTab, setActiveTab] = useState('bdd');
  
  const tabLabelMap = {
    bdd: 'Criterios BDD',
    checklist: 'CheckList Verificable'
  };
  
  const handleTabChange = (newTab) => {
    setActiveTab(newTab);
    if (onVerticalTabChange) {
      onVerticalTabChange(tabLabelMap[newTab]);
    }
  };
  
  useEffect(() => {
    if (onVerticalTabChange) {
      onVerticalTabChange(tabLabelMap[activeTab]);
    }
  }, [onVerticalTabChange]);
  
  const TabButton = ({ id, label, icon: Icon }) => (
    <button onClick={() => handleTabChange(id)} className={`flex-1 flex items-center justify-center gap-2 pb-2 text-sm font-semibold transition-all duration-300 ${activeTab === id ? 'text-steam-accent border-b-2 border-steam-accent' : 'text-steam-text-muted hover:text-steam-text border-b-2 border-transparent'}`} >
      <Icon size={16} />
      {label}
    </button>
  );

  return (
    <div className="bg-steam-blue rounded-lg p-4 h-full flex flex-col border border-steam-blue-light">
      <h2 className="text-xl font-bold text-steam-text mb-4">Criterios de Aceptación</h2>
      <div className="flex border-b border-steam-blue-light mb-4">
        <TabButton id="bdd" label="Criterios BDD" icon={ReceiptText} />
        <TabButton id="checklist" label="CheckList Verificable" icon={CopyCheck} />
      </div>
      <div className="flex-1 bg-steam-blue w-full ">
        {activeTab === 'bdd' && (<BDD />)}
        {activeTab === 'checklist' && (<Check />)}
      </div>
    </div>
  );
};


// --- COMPONENTE PRINCIPAL ---
export default function App({ onVerticalTabChange }) {
  const [layout, setLayout] = useState('w-1/2');
  const [stories, setStories] = useState(initialStories);
  const [trashedStories, setTrashedStories] = useState([]);
  const [selectedStoryId, setSelectedStoryId] = useState(null);
  const [animatingOutId, setAnimatingOutId] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSelectStory = (id) => { if (selectedStoryId !== id) { setSelectedStoryId(id); } };
  const handleUpdateStory = (storyId, updatedFields) => { setStories(prev => prev.map(s => s.id === storyId ? { ...s, ...updatedFields } : s)); };
  const handleMoveToTrash = (storyId) => {
    const storyToTrash = stories.find(s => s.id === storyId); if (!storyToTrash) return;
    setIsAnimating(true); setAnimatingOutId(storyId); if (selectedStoryId === storyId) setSelectedStoryId(null);
    setTimeout(() => { setStories(prev => prev.filter(s => s.id !== storyId)); setTrashedStories(prev => [storyToTrash, ...prev]); setAnimatingOutId(null); setIsAnimating(false); }, 500);
  };
  const handleRestoreFromTrash = (storyId) => {
    const storyToRestore = trashedStories.find(s => s.id === storyId); if (!storyToRestore) return;
    setIsAnimating(true); setAnimatingOutId(storyId);
    setTimeout(() => { setTrashedStories(prev => prev.filter(s => s.id !== storyId)); setStories(prev => [...prev, storyToRestore]); setAnimatingOutId(null); setIsAnimating(false); }, 300);
  };
  const handlePurgeFromTrash = (storyId) => {
    if (window.confirm('Esta acción es irreversible. ¿Estás seguro?')) {
      setIsAnimating(true); setAnimatingOutId(storyId);
      setTimeout(() => { setTrashedStories(prev => prev.filter(s => s.id !== storyId)); setAnimatingOutId(null); setIsAnimating(false); }, 300);
    }
  };
  const handleAddNewStory = (type) => {
    if (type === 'ai') {
      setIsModalOpen(true);
    } else {
      const nextIdNumber = (stories.length + trashedStories.length + 1);
      const nextId = 'us' + String(nextIdNumber).padStart(3, '0');
      const newStory = { id: nextId, title: `${nextId.toUpperCase()}: `, priority: 'Media', points: 5, role: '', goal: '', benefit: '', epicId: null, epicName: null };
      setStories(prev => [...prev, newStory]);
      setSelectedStoryId(newStory.id);
    }
  };
  const handleGenerateFromAI = (prompt) => {
    const nextIdNumber = (stories.length + trashedStories.length + 1);
    const nextId = 'us' + String(nextIdNumber).padStart(3, '0');
    const newStory = { id: nextId, title: `${nextId.toUpperCase()}: ${prompt.substring(0, 30)}...`, priority: 'Media', points: 5, role: 'usuario', goal: `implementar: ${prompt}`, benefit: 'mejorar la eficiencia', epicId: 'epic-126', epicName: 'Generado por IA' };
    setStories(prev => [...prev, newStory]);
    setSelectedStoryId(newStory.id);
    setIsModalOpen(false);
  };

  return (
    <>
      <style>{customStyles}</style>
      <div className="bg-steam-blue-dark w-full font-sans p-4" onClick={() => setSelectedStoryId(null)}>
        <div className={`w-full bg-steam-blue-dark transition-all duration-300  ${isAnimating ? 'pointer-events-none' : ''}`} onClick={(e) => e.stopPropagation()}>
          <Header layout={layout} setLayout={setLayout} />

          <div className="flex gap-6">
            {/* Columna Izquierda (Historias y Papelera) */}
            <div className={`transition-all duration-500 ease-in-out ${layout}`}>
              <div>
                {stories.map(story => (
                  <StoryCard
                    key={story.id}
                    story={story}
                    isSelected={story.id === selectedStoryId}
                    onSelect={handleSelectStory}
                    onUpdate={handleUpdateStory}
                    onDelete={handleMoveToTrash}
                    isAnimatingOut={animatingOutId === story.id}
                  />
                ))}
                <AddStoryButton onAddNew={handleAddNewStory} />
              </div>

              <TrashSection
                trashedStories={trashedStories}
                onRestore={handleRestoreFromTrash}
                onPurge={handlePurgeFromTrash}
                animatingOutId={animatingOutId}
              />
            </div>

            {/* Columna Derecha (Criterios) */}
            <div className="flex-1">
              <CriteriaPanel onVerticalTabChange={onVerticalTabChange} />
            </div>
          </div>
        </div>
      </div>
      <AiAssistantModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onGenerate={handleGenerateFromAI}
      />
    </>
  );
}
