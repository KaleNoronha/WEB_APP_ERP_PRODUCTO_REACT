/**
 * DocumentViewer - Visor de documentos reutilizable
 * Usado en DocReview (Iniciativas) y RevDocs (EvaluacionTecnica)
 */
import { useState, useRef } from 'react';
import {
  ZoomIn, ZoomOut, ThumbsUp, ThumbsDown, Pin,
  ArrowRight, PanelRight, PanelLeft, ChevronLeft, ChevronRight, Sparkles
} from 'lucide-react';
import { IconButton } from '../../ui';

// Datos por defecto
const defaultSections = [
  { id: 0, content: `El cumplimiento de estas normativas es mandatorio para todas las entidades que procesan, almacenan o transmiten datos de tarjetas.\n\nEl propósito fundamental es establecer una línea base de protección, creando un entorno seguro y reduciendo el riesgo de fraude.` },
  { id: 1, content: `El requisito 1.1 se enfoca en la instalación y mantenimiento de una configuración de firewall para proteger los datos. Es fundamental restringir el tráfico entre redes no confiables.` },
  { id: 2, content: `El cifrado es un componente crítico. El requisito 2.3 especifica que se debe proteger los datos del titular de la tarjeta almacenados mediante cifrado fuerte.` },
];

const defaultQuestions = [
  "¿Qué sección es la más crítica?",
  "Resume el requisito 2.3",
  "¿Hay conflictos entre secciones?",
  "¿Cuál es el principal riesgo?",
  "Sugerir un plan de acción"
];

// Componente de texto con resaltado
const HighlightedText = ({ text, highlights = [] }) => {
  const paragraphs = text.split('\n\n');

  return (
    <div>
      {paragraphs.map((paragraph, pIndex) => (
        <p key={pIndex} className="mb-4 leading-relaxed text-steam-text-muted">
          {paragraph}
        </p>
      ))}
    </div>
  );
};

// Carrusel de preguntas sugeridas
const QuestionsCarousel = ({ questions, onSelect, selected }) => {
  const scrollRef = useRef(null);
  
  const scroll = (direction) => {
    const amount = direction === 'left' ? -250 : 250;
    scrollRef.current?.scrollBy({ left: amount, behavior: 'smooth' });
  };

  return (
    <div className="flex items-center gap-2 mt-3">
      <button onClick={() => scroll('left')} className="p-1 rounded-full hover:bg-steam-blue-light transition-colors shrink-0">
        <ChevronLeft size={18} className="text-steam-text-muted" />
      </button>
      <div ref={scrollRef} className="grow flex items-center gap-2 overflow-x-auto scrollbar-hide">
        {questions.map((question, index) => (
          <button
            key={index}
            onClick={() => onSelect(question)}
            className={`shrink-0 text-xs flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-colors duration-200 ${
              selected === question
                ? 'bg-steam-accent/20 text-steam-accent-dark border-steam-accent font-semibold'
                : 'bg-steam-blue-light text-steam-text-muted border-steam-blue-light hover:bg-steam-blue-light/80 hover:border-steam-accent/50'
            }`}
          >
            <Sparkles size={14} className="text-steam-accent" />
            {question}
          </button>
        ))}
      </div>
      <button onClick={() => scroll('right')} className="p-1 rounded-full hover:bg-steam-blue-light transition-colors shrink-0">
        <ChevronRight size={18} className="text-steam-text-muted" />
      </button>
    </div>
  );
};

export default function DocumentViewer({
  title = "Manual de Reglas de Mastercard",
  sections = defaultSections,
  questions = defaultQuestions,
  isExpanded,
  onToggleExpand,
}) {
  const [fontSize, setFontSize] = useState(16);
  const [activeSection, setActiveSection] = useState(1);
  const [comment, setComment] = useState("");
  const [selectedQuestion, setSelectedQuestion] = useState("");
  const [textVisible, setTextVisible] = useState(true);

  const handleNavClick = (index) => {
    if (index === activeSection) return;
    setTextVisible(false);
    setTimeout(() => {
      setActiveSection(index);
      setTextVisible(true);
    }, 300);
  };

  const handleQuestionSelect = (question) => {
    setComment(question);
    setSelectedQuestion(question);
  };

  const currentSection = sections.find(s => s.id === activeSection);

  return (
    <div className="font-sans h-full w-full">
      <div className="bg-steam-blue rounded-xl shadow-md border border-steam-blue-light flex flex-col overflow-hidden transition-all duration-500 ease-in-out w-full h-full">
        {/* Header */}
        <div className="flex justify-between items-center p-4 pb-3 border-b border-steam-blue-light shrink-0">
          <h2 className="text-xl font-bold text-steam-text">{title}</h2>
          <div className="flex items-center gap-1">
            <IconButton
              icon={isExpanded ? PanelLeft : PanelRight}
              onClick={() => onToggleExpand?.(!isExpanded)}
              title={isExpanded ? "Colapsar" : "Expandir"}
              variant="primary"
              shape="rounded"
            />
            <IconButton
              icon={ZoomOut}
              onClick={() => setFontSize(prev => Math.max(prev - 2, 12))}
              title="Reducir texto"
              variant="primary"
              shape="rounded"
            />
            <IconButton
              icon={ZoomIn}
              onClick={() => setFontSize(prev => Math.min(prev + 2, 24))}
              title="Aumentar texto"
              variant="primary"
              shape="rounded"
            />
          </div>
        </div>

        {/* Content */}
        <div className="grow flex overflow-hidden">
          <div className="grow flex flex-col">
            <div
              className="grow p-6 overflow-y-auto scrollbar-custom"
              style={{ fontSize: `${fontSize}px`, transition: 'font-size 0.2s ease' }}
            >
              <div className={`transition-opacity duration-300 ${textVisible ? 'opacity-100' : 'opacity-0'}`}>
                {currentSection && (
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 bg-steam-blue-light text-steam-text rounded-full flex items-center justify-center font-bold text-sm shrink-0">
                      {currentSection.id}
                    </div>
                    <HighlightedText text={currentSection.content} />
                  </div>
                )}
              </div>
            </div>

            {/* Feedback buttons */}
            <div className="px-4 pb-3 pt-2 flex justify-between items-center gap-2">
              <div className="flex items-center gap-2">
                <IconButton icon={ThumbsUp} title="Análisis útil" variant="default" />
                <IconButton icon={ThumbsDown} title="Análisis no útil" variant="default" />
              </div>
              <button className="flex items-center gap-2 text-sm font-semibold bg-steam-blue-light text-steam-text px-4 py-1.5 rounded-md hover:bg-steam-blue-light/80 transition-colors duration-200">
                <Pin size={16} />Guardar Nota
              </button>
            </div>
          </div>

          {/* Section navigation */}
          <div className="w-20 shrink-0 flex justify-center py-4 border-l border-steam-blue-light">
            <div className="flex flex-col gap-2">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => handleNavClick(section.id)}
                  className={`w-9 h-9 rounded-full flex items-center justify-center font-semibold text-sm transition-all duration-300 ease-in-out transform ${
                    activeSection === section.id
                      ? 'bg-steam-accent text-white scale-110 shadow-lg'
                      : 'bg-steam-blue-light text-steam-text-muted hover:bg-steam-blue-light/80'
                  }`}
                >
                  {section.id}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Comment input */}
        <div className="p-4 bg-steam-blue-dark border-t-2 border-steam-blue-light shrink-0">
          <div className="relative flex items-center">
            <textarea
              value={comment}
              onChange={(e) => {
                setComment(e.target.value);
                if (selectedQuestion) setSelectedQuestion("");
              }}
              className="w-full h-16 p-2 pr-10 text-sm text-steam-text bg-steam-blue-light border border-steam-blue-light rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-steam-accent transition placeholder-steam-text-muted"
              placeholder="Añade tus comentarios o elige una sugerencia..."
            />
            <button
              title="Enviar"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 text-steam-text-muted hover:text-white bg-transparent hover:bg-steam-accent p-1 rounded-md transition-colors duration-200"
            >
              <ArrowRight size={20} />
            </button>
          </div>
          <QuestionsCarousel
            questions={questions}
            onSelect={handleQuestionSelect}
            selected={selectedQuestion}
          />
        </div>
      </div>
    </div>
  );
}
