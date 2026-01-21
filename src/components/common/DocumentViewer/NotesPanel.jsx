/**
 * NotesPanel - Panel de notas reutilizable
 */
import { useState, useRef, useEffect } from 'react';
import {
  Pin, MoreVertical, Edit, Trash2, PlusCircle, Sparkles,
  ChevronLeft, ChevronRight
} from 'lucide-react';

const defaultNotes = [
  {
    id: 1,
    title: "Nota de la Sección 2",
    summary: "El cifrado es un componente crítico. El requisito 2.3 especifica que se debe proteger los datos...",
    fullContent: "<div><b>El cifrado es un componente crítico.</b> El requisito 2.3 especifica que se debe proteger los datos del titular de la tarjeta almacenados mediante cifrado fuerte.</div>"
  },
  {
    id: 2,
    title: "Nota de la Sección 4",
    summary: "Implementar Medidas Sólidas de Control de Acceso. El acceso a los datos del titular de la tarjeta...",
    fullContent: "<div>Implementar Medidas Sólidas de Control de Acceso. El acceso a los datos del titular de la tarjeta debe basarse en la necesidad de saber del individuo.</div>"
  },
];

// Item de nota individual
const NoteItem = ({ note, isActive, onActivate, onEdit, onDelete }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      className={`m-2 p-3 rounded-lg group transition-colors duration-200 cursor-pointer relative ${
        isActive ? 'bg-steam-blue-light' : 'hover:bg-steam-blue-light'
      }`}
      onClick={() => onActivate(note.id)}
    >
      <div className="flex gap-3">
        <div className="text-steam-accent pt-1">
          {isActive ? (
            <button onClick={(e) => { e.stopPropagation(); setIsMenuOpen(prev => !prev); }}>
              <MoreVertical size={16} />
            </button>
          ) : (
            <Pin size={16} />
          )}
        </div>
        <div className="grow">
          <h4 className="font-bold text-sm text-steam-text">{note.title}</h4>
          <p className="text-xs text-steam-text-muted leading-relaxed mt-1">{note.summary}</p>
        </div>
      </div>
      
      {isMenuOpen && isActive && (
        <div ref={menuRef} className="absolute top-8 left-4 bg-steam-blue rounded-md shadow-lg border border-steam-blue-light z-10 w-36">
          <ul>
            <li
              className="flex items-center gap-2 px-3 py-2 text-sm text-steam-text hover:bg-steam-blue-light cursor-pointer"
              onClick={(e) => { e.stopPropagation(); onEdit(note.id); setIsMenuOpen(false); }}
            >
              <Edit size={14} /><span>Editar Nota</span>
            </li>
            <li
              className="flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 cursor-pointer"
              onClick={(e) => { e.stopPropagation(); onDelete(note.id); setIsMenuOpen(false); }}
            >
              <Trash2 size={14} /><span>Borrar Nota</span>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

// Botones de acción
const ActionButtons = ({ onAdd, onSummarize }) => (
  <div className="flex justify-center items-center gap-2 p-2">
    <button
      onClick={onAdd}
      className="flex-1 flex items-center justify-center gap-2 text-sm font-medium bg-steam-blue-light border border-steam-blue-light text-steam-text px-3 py-2 rounded-lg hover:bg-steam-blue-light/80 transition-colors"
    >
      <PlusCircle size={20} />Agregar
    </button>
    <button
      onClick={onSummarize}
      className="flex-1 flex items-center justify-center gap-2 text-sm bg-steam-blue-light border border-steam-blue-light text-steam-text px-3 py-1.5 rounded-lg hover:bg-steam-blue-light/80 transition-colors"
    >
      <Sparkles size={16} />Resumen
    </button>
  </div>
);

export default function NotesPanel({
  notes = defaultNotes,
  collapsed,
  onToggle,
  onAddNote,
  onEditNote,
  onDeleteNote,
}) {
  const [activeNoteId, setActiveNoteId] = useState(null);

  const handleEdit = (noteId) => {
    onEditNote?.(noteId);
  };

  const handleDelete = (noteId) => {
    onDeleteNote?.(noteId);
  };

  return (
    <div className="font-sans h-full w-full">
      <div className="bg-steam-blue rounded-xl shadow-md border border-steam-blue-light flex flex-col overflow-hidden w-full h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-steam-blue-light shrink-0">
          {!collapsed && <h2 className="text-lg font-bold text-steam-text">Mis Notas</h2>}
          <button
            onClick={onToggle}
            className="w-8 h-8 flex items-center justify-center rounded hover:bg-steam-blue-light text-steam-text-muted hover:text-steam-accent transition-colors"
          >
            {collapsed ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
          </button>
        </div>

        {/* Content */}
        <div className="grow overflow-y-auto scrollbar-custom">
          {collapsed ? (
            <div className="flex flex-col items-center py-4 gap-4">
              {notes.slice(0, 5).map(note => (
                <div
                  key={note.id}
                  className="w-8 h-8 flex items-center justify-center rounded bg-steam-blue-light hover:bg-steam-accent/10 cursor-pointer transition-colors"
                  title={note.title}
                >
                  <Pin size={16} className="text-steam-text-muted" />
                </div>
              ))}
            </div>
          ) : (
            notes.map(note => (
              <NoteItem
                key={note.id}
                note={note}
                isActive={activeNoteId === note.id}
                onActivate={setActiveNoteId}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))
          )}
        </div>

        {/* Actions */}
        {!collapsed && (
          <div className="border-t border-steam-blue-light shrink-0">
            <ActionButtons onAdd={onAddNote} onSummarize={() => {}} />
          </div>
        )}
      </div>
    </div>
  );
}
