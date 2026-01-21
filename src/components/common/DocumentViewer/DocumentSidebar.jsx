/**
 * DocumentSidebar - Panel lateral de documentos reutilizable
 */
import { useState, useMemo, useCallback } from 'react';
import { ChevronLeft, ChevronRight, FileText } from 'lucide-react';

const defaultDocuments = [
  { id: 1, title: "Guía de Seguridad de Datos", format: "pdf", category: "visa", pages: 25 },
  { id: 2, title: "Manual de Reglas de Mastercard", format: "pdf", category: "mastercard", pages: 42 },
  { id: 3, title: "Protocolo 3-D Secure 2.0", format: "doc", category: "emvco", pages: 15 },
  { id: 4, title: "Directiva PSD2 Europa", format: "pdf", category: "visa", pages: 89 },
  { id: 5, title: "Estándares ISO 27001", format: "doc", category: "emvco", pages: 156 },
  { id: 6, title: "Compliance AML/KYC", format: "xls", category: "visa", pages: 34 }
];

const defaultCategories = [
  { id: 'todos', label: 'Todos' },
  { id: 'visa', label: 'Visa' },
  { id: 'mastercard', label: 'MasterCard' },
  { id: 'emvco', label: 'EMVCo' }
];

const formatColors = {
  pdf: 'bg-red-100 text-red-700',
  doc: 'bg-blue-100 text-blue-700',
  xls: 'bg-green-100 text-green-700',
};

const categoryColors = {
  visa: 'border-l-blue-500',
  mastercard: 'border-l-red-500',
  emvco: 'border-l-purple-500',
};

export default function DocumentSidebar({
  documents = defaultDocuments,
  categories = defaultCategories,
  collapsed,
  onToggle,
  onSelectDocument,
}) {
  const [activeCategory, setActiveCategory] = useState('todos');
  const [selectedDocId, setSelectedDocId] = useState(null);
  const [expandedDocId, setExpandedDocId] = useState(null);

  const filteredDocuments = useMemo(() => {
    if (activeCategory === 'todos') return documents;
    return documents.filter(doc => doc.category === activeCategory);
  }, [activeCategory, documents]);

  const handleDocumentClick = useCallback((doc) => {
    setExpandedDocId(prevId => (prevId === doc.id ? null : doc.id));
    setSelectedDocId(doc.id);
    onSelectDocument?.(doc);
  }, [onSelectDocument]);

  return (
    <div className="border border-steam-blue-light rounded-xl shadow-lg transition-all duration-300 h-full flex flex-col shrink-0 bg-steam-blue">
      {/* Header */}
      <div className="p-4 border-b border-steam-blue-light flex items-center justify-between">
        {!collapsed && (
          <h2 className="text-lg font-semibold text-steam-text">Documentos</h2>
        )}
        <button
          onClick={onToggle}
          className="w-8 h-8 flex items-center justify-center rounded hover:bg-steam-blue-light text-steam-text-muted hover:text-steam-accent transition-colors"
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {!collapsed && (
        <>
          {/* Category Tabs */}
          <div className="flex border-b border-steam-blue-light bg-steam-blue-dark">
            {categories.map(category => (
              <button
                key={category.id}
                className={`px-4 py-2 text-[12px] font-medium transition-colors border-b-2 ${
                  activeCategory === category.id
                    ? 'text-steam-accent border-steam-accent'
                    : 'text-steam-text-muted border-transparent hover:text-steam-accent'
                }`}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.label}
              </button>
            ))}
          </div>

          {/* Document List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {filteredDocuments.map((doc) => (
              <div
                key={doc.id}
                className={`bg-steam-blue-light rounded-lg border-l-4 shadow-sm hover:shadow-md transition-all cursor-pointer ${
                  categoryColors[doc.category] || 'border-l-steam-text-muted'
                } ${selectedDocId === doc.id ? 'bg-steam-accent/10 shadow-md' : ''} ${
                  expandedDocId === doc.id ? 'transform -translate-y-1' : ''
                }`}
                onClick={() => handleDocumentClick(doc)}
              >
                <div className="p-3 pr-16 relative">
                  <h3 className="text-sm font-semibold text-steam-text truncate">
                    {doc.title}
                  </h3>
                  <p className="text-xs text-steam-text-muted mt-1">
                    {doc.pages} páginas
                  </p>
                  <span className={`absolute top-2 right-2 px-2 py-1 text-xs font-semibold rounded ${formatColors[doc.format] || 'bg-steam-blue-dark text-steam-text'}`}>
                    {doc.format.toUpperCase()}
                  </span>
                  {expandedDocId === doc.id && (
                    <div className="mt-3 pt-3 border-t border-steam-blue-light">
                      <p className="text-xs text-steam-text-muted">
                        Documento de referencia para análisis de seguridad y cumplimiento normativo.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Collapsed State */}
      {collapsed && (
        <div className="flex-1 p-2 space-y-2">
          {filteredDocuments.slice(0, 6).map((doc) => (
            <div
              key={doc.id}
              className="w-8 h-8 flex items-center justify-center rounded bg-steam-blue-light hover:bg-steam-accent/10 cursor-pointer transition-colors"
              title={doc.title}
              onClick={() => handleDocumentClick(doc)}
            >
              <FileText size={16} className="text-steam-text-muted" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
