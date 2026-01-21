/**
 * RevDocs - Revisión de Documentos (Evaluación Técnica)
 * Usa componentes compartidos de DocumentViewer
 */
import { useState } from 'react';
import { DocumentViewer, DocumentSidebar, NotesPanel } from '../common/DocumentViewer';

// Datos específicos de este módulo
const documentSections = [
  { id: 0, content: `El cumplimiento de estas normativas es mandatorio para todas las entidades que procesan, almacenan o transmiten datos de tarjetas.\n\nEl propósito fundamental es establecer una línea base de protección, creando un entorno seguro y reduciendo el riesgo de fraude.` },
  { id: 1, content: `El requisito 1.1 se enfoca en la instalación y mantenimiento de una configuración de firewall para proteger los datos.\n\nLa configuración del firewall debe ser revisada al menos semestralmente.` },
  { id: 2, content: `El cifrado es un componente crítico. El requisito 2.3 especifica que se debe proteger los datos del titular de la tarjeta almacenados mediante cifrado fuerte.` },
  { id: 3, content: `Las conexiones directas entre internet y el entorno de datos del titular de la tarjeta están prohibidas.\n\nSe deben desarrollar y mantener sistemas y aplicaciones seguras.` },
  { id: 4, content: `Implementar Medidas Sólidas de Control de Acceso. El acceso a los datos del titular de la tarjeta debe basarse en la necesidad de saber del individuo.` },
  { id: 5, content: `Se deben realizar pruebas de seguridad de red y de aplicaciones al menos una vez al año.` },
];

const notes = [
  { id: 1, title: "Nota de la Sección 2", summary: "El cifrado es un componente crítico...", fullContent: "<div><b>El cifrado es crítico.</b></div>" },
  { id: 2, title: "Nota de la Sección 4", summary: "Control de Acceso...", fullContent: "<div>Control de Acceso.</div>" },
];

export default function RevDocs() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [notesCollapsed, setNotesCollapsed] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="flex h-full gap-4 p-4 bg-steam-blue-dark">
      <div className={`transition-all duration-300 ${sidebarCollapsed ? 'w-12' : 'w-64'}`}>
        <DocumentSidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      </div>
      <div className="flex-1">
        <DocumentViewer title="Manual de Reglas" sections={documentSections} isExpanded={isExpanded} onToggleExpand={setIsExpanded} />
      </div>
      {!isExpanded && (
        <div className={`transition-all duration-300 ${notesCollapsed ? 'w-12' : 'w-72'}`}>
          <NotesPanel notes={notes} collapsed={notesCollapsed} onToggle={() => setNotesCollapsed(!notesCollapsed)} />
        </div>
      )}
    </div>
  );
}
