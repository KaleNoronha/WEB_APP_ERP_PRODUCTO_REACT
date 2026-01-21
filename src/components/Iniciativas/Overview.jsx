import React, { useState, useMemo } from 'react';
import { Zap, FileText, GitBranch, Clock } from 'lucide-react';

// --- Helper Data & Components ---

const initiativesData = [
  { id: 'init-1', title: 'Nuevo motor de búsqueda para e-commerce', stationId: 's1-3', epicCount: 5, storyCount: 23, stateStartDate: '2025-08-01T10:00:00Z' },
  { id: 'init-2', title: 'Implementación de pasarela de pagos internacional', stationId: 's1-1', epicCount: 3, storyCount: 15, stateStartDate: '2025-08-03T11:30:00Z' },
  { id: 'init-3', title: 'Refactorización del módulo de autenticación', stationId: 's2-4', epicCount: 8, storyCount: 41, stateStartDate: '2025-07-28T15:00:00Z' },
  { id: 'init-4', title: 'Migración de la base de datos de usuarios a la nube', stationId: 's2-2', epicCount: 12, storyCount: 89, stateStartDate: '2025-07-30T09:15:00Z' },
  { id: 'init-5', title: 'Creación de API pública para partners', stationId: 's2-4', epicCount: 7, storyCount: 33, stateStartDate: '2025-08-02T14:00:00Z' },
  { id: 'init-6', title: 'Desarrollo de App Móvil para iOS y Android', stationId: 's3-2', epicCount: 21, storyCount: 150, stateStartDate: '2025-07-25T18:00:00Z' },
  { id: 'init-7', title: 'Optimización de performance del Dashboard principal', stationId: 's1-6', epicCount: 2, storyCount: 10, stateStartDate: '2025-08-04T08:00:00Z' },
  { id: 'init-8', title: 'Integración con sistema de facturación externa', stationId: 's3-1', epicCount: 4, storyCount: 28, stateStartDate: '2025-08-01T12:45:00Z' },
  { id: 'init-9', title: 'Documentar endpoints de la nueva API', stationId: 's2-4', epicCount: 1, storyCount: 5, stateStartDate: '2025-08-04T11:00:00Z' },
];

// Updated phase data with cleaner titles
const phasesData = [
  {
    id: 'phase-1',
    title: 'Iniciativas',
    responsible: 'Product Owner',
    stations: [
      { id: 's1-1', title: 'Análisis de Impacto' }, { id: 's1-2', title: 'Revisión de Documentación' }, { id: 's1-3', title: 'Definir Historias' }, { id: 's1-4', title: 'Organizar Épicas' }, { id: 's1-5', title: 'Refinar Consultas' }, { id: 's1-6', title: 'Solicitud de Evaluación' },
    ],
  },
  {
    id: 'phase-2',
    title: 'Evaluación Técnica Detallada',
    responsible: 'Líder Técnico',
    stations: [
      { id: 's2-1', title: 'Contexto y Preparación' }, { id: 's2-2', title: 'Análisis Técnico' }, { id: 's2-3', title: 'Revisión de Documentación' }, { id: 's2-4', title: 'Diseño Técnico' }, { id: 's2-5', title: 'Estándares y Cumplimiento' }, { id: 's2-6', title: 'Riesgos y Dependencias' }, { id: 's2-7', title: 'Desglose y Estimación' }, { id: 's2-8', title: 'Revisión' }, { id: 's2-9', title: 'Documentación Final' },
    ],
  },
  {
    id: 'phase-3',
    title: 'Definición Técnica Detallada',
    responsible: 'Analista Funcional',
    stations: [
        { id: 's3-1', title: 'Contexto y Preparación' }, { id: 's3-2', title: 'Detalle de Componentes' }, { id: 's3-3', title: 'Casos de Prueba' }, { id: 's3-4', title: 'Documentación' }, { id: 's3-5', title: 'Kickoff' },
    ],
  },
];

// --- Sub-Components adhering to Pilar 1 & 2 ---

const InitiativeCard = ({ initiative, borderColor, isExpanded, onClick, style }) => {
  const formattedDate = new Date(initiative.stateStartDate).toLocaleDateString('es-PE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

  return (
    <div 
      className={`bg-steam-blue-light rounded-lg shadow-sm border-l-4 ${borderColor} transition-all duration-300 ease-in-out cursor-pointer absolute w-full ${isExpanded ? 'p-3' : 'p-2'}`}
      onClick={onClick}
      style={style}
    >
      <h4 className={`text-sm font-bold text-steam-text truncate ${isExpanded ? 'mb-2' : 'mb-0'}`}>{initiative.title}</h4>
      {isExpanded && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-steam-text-muted">
            <span className="flex items-center">
              <GitBranch className="w-3 h-3 mr-1" /> {initiative.epicCount} Épicas
            </span>
            <span className="flex items-center">
              <FileText className="w-3 h-3 mr-1" /> {initiative.storyCount} HUs
            </span>
          </div>
          <div className="pt-2 border-t border-steam-blue flex items-center text-xs text-steam-text-muted">
            <Clock className="w-3 h-3 mr-1.5" />
            <span>{formattedDate}</span>
          </div>
        </div>
      )}
    </div>
  );
};

const CardStack = ({ initiatives, borderColor }) => {
  const [orderedIds, setOrderedIds] = useState(() => initiatives.map(i => i.id));
  const [expandedId, setExpandedId] = useState(null);

  const handleClick = (clickedId) => {
    const isAlreadyOnTop = orderedIds[0] === clickedId;
    
    setOrderedIds(prev => [clickedId, ...prev.filter(id => id !== clickedId)]);

    if (isAlreadyOnTop && expandedId === clickedId) {
      setExpandedId(null);
    } else {
      setExpandedId(clickedId);
    }
  };

  const orderedInitiatives = useMemo(() => 
    orderedIds.map(id => initiatives.find(init => init.id === id)),
    [orderedIds, initiatives]
  );

  if (initiatives.length === 0) return <div className="h-28"></div>;

  return (
    <div className="relative h-28">
      {orderedInitiatives.map((initiative, index) => {
        const isTopCard = index === 0;
        const isExpanded = initiative.id === expandedId;
        const style = {
          zIndex: initiatives.length - index,
          transform: `scale(${1 - (index * 0.04)}) translateY(${index * 8}px)`,
          filter: isTopCard ? 'brightness(1)' : 'brightness(0.95)',
          height: isExpanded ? 'auto' : '44px',
        };

        return (
          <InitiativeCard 
            key={initiative.id} 
            initiative={initiative} 
            borderColor={borderColor}
            isExpanded={isExpanded}
            onClick={() => handleClick(initiative.id)}
            style={style}
          />
        );
      })}
    </div>
  );
};


const StationColumn = ({ station, initiatives, borderColor }) => (
  <div className="flex flex-col flex-1 min-w-0 px-2">
    <div className="flex items-center mb-2">
      <h3 className="text-xs font-semibold text-steam-text-muted truncate">{station.title}</h3>
      <span className="ml-2 text-xs font-mono bg-steam-blue text-steam-text rounded-full px-2 py-0.5 shrink-0">
        {initiatives.length}
      </span>
    </div>
    <div className="h-full">
      <CardStack initiatives={initiatives} borderColor={borderColor} />
    </div>
  </div>
);

const PhaseLane = ({ phase, initiatives }) => (
  <div className="bg-steam-blue rounded-xl mb-4 shadow-md border border-steam-blue-light flex flex-col overflow-hidden">
    <div className="flex items-center justify-between p-3 shrink-0 bg-steam-accent/20 border-b border-steam-accent/30">
      <h2 className="text-lg font-bold text-steam-text">{phase.title}</h2>
      <p className="text-xs text-steam-accent-dark font-semibold">Responsable: {phase.responsible}</p>
    </div>
    <div className="grid gap-2 p-4" style={{ gridTemplateColumns: `repeat(${phase.stations.length}, minmax(0, 1fr))` }}>
      {phase.stations.map((station, index) => {
        const stationInitiatives = initiatives.filter(init => init.stationId === station.id);
        let borderColor = 'border-blue-500'; // In Progress (default)
        if (index === 0) borderColor = 'border-gray-400'; // To Do
        else if (index === phase.stations.length - 1) borderColor = 'border-green-500'; // Done
        
        return (
          <StationColumn
            key={station.id}
            station={station}
            initiatives={stationInitiatives}
            borderColor={borderColor}
          />
        );
      })}
    </div>
  </div>
);


// --- Main Component ---

export default function InitiativesDashboard({ onVerticalTabChange }) {
  // Este componente no tiene navegación vertical interna
  React.useEffect(() => {
    if (onVerticalTabChange) {
      onVerticalTabChange(null);
    }
  }, [onVerticalTabChange]);
  return (
    <div className="bg-steam-blue-dark h-screen p-4 font-sans flex flex-col">
      <header className="flex items-center justify-between mb-4 shrink-0">
        <h1 className="text-2xl font-bold text-steam-text">Mis Iniciativas</h1>
        <button className="flex items-center bg-steam-accent text-white hover:bg-steam-accent-dark rounded-lg px-4 py-2 text-sm font-semibold shadow-sm transition-all">
          <Zap className="w-4 h-4 mr-2" />
          Crear Iniciativa
        </button>
      </header>

      <main className="grow flex flex-col">
        {phasesData.map(phase => (
          <PhaseLane key={phase.id} phase={phase} initiatives={initiativesData} />
        ))}
      </main>
    </div>
  );
}
