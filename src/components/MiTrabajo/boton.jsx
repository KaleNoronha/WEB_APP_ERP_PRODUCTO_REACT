import React, { useState, useEffect, useRef } from 'react';
import { Plus, ClipboardList, Code, Rocket, AlertTriangle, ArrowRightLeft, Calendar, X, ChevronRight, FileSearch, DraftingCompass, Server, MonitorSmartphone, TestTube2, FileText, GitBranch, TrendingUp, CloudCog, PackageCheck, LifeBuoy, User, FolderGit2, Milestone, Book, Clock } from 'lucide-react';

// --- Configuración de Tipos de Tarea con Estructura Reorganizada ---
const taskTypes = {
  tarea: { label: 'Tarea', icon: <ClipboardList size={24} />, color: 'bg-gray-500', hover: 'hover:bg-gray-600' },
  planificacion: { 
    label: 'Planificación', 
    icon: <ClipboardList size={24} />, 
    color: 'bg-indigo-500', 
    hover: 'hover:bg-indigo-600',
    subOptions: [
        { label: 'Planificación y Gestión', icon: <ClipboardList size={22} /> },
        { label: 'Análisis de Requisitos', icon: <FileSearch size={22} /> },
        { label: 'Diseño Técnico (Anteproyecto)', icon: <DraftingCompass size={22} /> },
    ]
  },
  desarrollo: { 
    label: 'Desarrollo', 
    icon: <Code size={24} />, 
    color: 'bg-purple-500', 
    hover: 'hover:bg-purple-600',
    subOptions: [
        { label: 'Desarrollo BackEnd', icon: <Server size={22} /> },
        { label: 'Desarrollo FrontEnd', icon: <MonitorSmartphone size={22} /> },
        { label: 'Control de Versiones', icon: <GitBranch size={22} /> },
    ]
  },
  pruebas: {
      label: 'Pruebas y Calidad',
      icon: <TestTube2 size={24} />,
      color: 'bg-cyan-500',
      hover: 'hover:bg-cyan-600',
      subOptions: [
          { label: 'Pruebas y Calidad', icon: <TestTube2 size={22} /> },
          { label: 'Documentación Técnica', icon: <FileText size={22} /> },
          { label: 'Mejora Continua', icon: <TrendingUp size={22} /> },
      ]
  },
  despliegue: { 
    label: 'Despliegue', 
    icon: <Rocket size={24} />, 
    color: 'bg-pink-500', 
    hover: 'hover:bg-pink-600',
    subOptions: [
        { label: 'Infraestructura y Despliegue', icon: <CloudCog size={22} /> },
        { label: 'Gestión del Lanzamiento', icon: <PackageCheck size={22} /> },
        { label: 'Operaciones y Soporte', icon: <LifeBuoy size={22} /> },
    ]
  },
  dependencia: { label: 'Dependencia', icon: <AlertTriangle size={24} />, color: 'bg-red-500', hover: 'hover:bg-red-600' },
  cambio: { label: 'Cambio', icon: <ArrowRightLeft size={24} />, color: 'bg-yellow-500', hover: 'hover:bg-yellow-600' },
  reunion: { label: 'Reunión', icon: <Calendar size={24} />, color: 'bg-green-500', hover: 'hover:bg-green-600' },
};

// --- DATOS PARA EL CONTENIDO DEL MODAL (ESTRUCTURA ACTUALIZADA) ---
const taskDetailsData = {
  desarrollo: {
    'Desarrollo BackEnd': {
      genericDescription: 'Abarca la creación, configuración e implementación de la lógica del servidor, servicios y bases de datos que soportan la aplicación, asegurando un rendimiento óptimo y una correcta gestión de los datos.',
      details: {
        'Análisis y Plan de Acción': {
          description: 'Revisión detallada de los requerimientos y el diseño técnico para establecer una estrategia de implementación clara y un plan de acción personal.',
          subtasks: ['Revisar Requerimiento Funcional', 'Revisar Diseño Técnico Asignado', 'Definir Plan de Implementación Personal']
        },
        'Configuración Inicial': {
          description: 'Preparación del entorno de desarrollo, incluyendo la creación de repositorios, la definición de infraestructura y la instalación de dependencias.',
          subtasks: ['Crear Repositorio y Estructura de Carpetas', 'Definir Recurso en Plantilla IaC', 'Instalar Dependencias Iniciales']
        },
        'Implementación de Lógica': {
          description: 'Codificación del núcleo de la funcionalidad, incluyendo la lógica de negocio, validaciones y manejo de errores.',
          subtasks: ["Implementar el 'Handler' Principal", 'Añadir Validación de Esquema de Entrada', 'Codificar la Lógica de Negocio', 'Implementar Manejo de Errores']
        },
        'Integración de Datos': {
          description: 'Conexión, extracción y transformación de datos desde fuentes externas o bases de datos internas.',
          subtasks: ['Implementar Conexión a BD', 'Crear Modelo/DTO de Datos', 'Escribir Función CRUD en BD']
        }
      }
    },
    'Desarrollo FrontEnd': {
       genericDescription: 'Comprende la creación de la interfaz de usuario, la implementación de la interactividad y la conexión con los servicios de backend para ofrecer una experiencia de usuario fluida y atractiva.',
       details: {
        'Componente UI': {
          description: 'Creación de un componente de interfaz de usuario reutilizable y estilizado según el sistema de diseño.',
          subtasks: ['Maquetación (HTML/JSX)', 'Estilos (CSS/Tailwind)', 'Implementar variantes y props', 'Pruebas visuales y de interacción']
        },
        'Flujo de Usuario': {
          description: 'Implementación de una secuencia de vistas e interacciones que guían al usuario a través de una tarea.',
          subtasks: ['Diseño de rutas de navegación', 'Gestión de estado del flujo', 'Manejo de transiciones de vista', 'Validación de entrada de usuario']
        },
        'Integración con API': {
          description: 'Conectar la interfaz de usuario con endpoints de backend para obtener y enviar datos.',
          subtasks: ['Crear servicio de API (fetch/axios)', 'Manejo de estados (loading, success, error)', 'Transformar datos para visualización', 'Implementar caché de datos']
        }
      }
    }
  }
};

// --- DATOS PARA LOS SELECTS EDITABLES ---
const selectData = {
    projects: ['Phoenix Project', 'Titan Initiative'],
    epics: ['EP-123 - Módulo de Pagos', 'EP-456 - Sistema de Notificaciones', 'EP-789 - Dashboard de Analíticas'],
    hus: ['HU-452 - Gateway de Pagos V2', 'HU-453 - Integración con PayPal', 'HU-454 - Flujo de Reembolso', 'HU-455 - Notificaciones de Transacción']
};


// --- Componente: Menú Circular Secundario (Tooltip a la derecha) ---
const CircularSubMenu = ({ subOptions, color, onSelect, isVisible }) => {
  return (
    <div className="absolute bottom-full mb-4 flex flex-col items-center space-y-3">
      {subOptions.map((option, index) => (
        <div key={option.label} className="relative group flex items-center">
          <button
            onClick={() => onSelect(option.label)}
            className={`w-12 h-12 flex items-center justify-center rounded-full text-white shadow-lg transition-all duration-300 ease-in-out ${color}`}
            style={{
              transform: isVisible ? 'scale(1)' : 'scale(0)',
              opacity: isVisible ? 1 : 0,
              transitionDelay: isVisible ? `${index * 60}ms` : '0ms'
            }}
          >
            {option.icon}
          </button>
          <div className="absolute left-full ml-3 w-max p-2 bg-gray-800 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
            {option.label}
            <div className="absolute right-full top-1/2 -translate-y-1/2 w-0 h-0 border-y-4 border-y-transparent border-r-4 border-r-gray-800"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

// --- Componente: Botón Flotante de Creación con Menú Secundario ---
const FloatingCreateButton = ({ onSelectTaskType }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const [activeSubMenuKey, setActiveSubMenuKey] = useState(null);
  const timerRef = useRef(null);
  const containerRef = useRef(null);

  const taskEntries = Object.entries(taskTypes);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        resetState();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleMouseEnter = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsExpanded(true);
  };

  const handleMouseLeave = () => {
    if (!isPinned && !activeSubMenuKey) {
      setIsExpanded(false);
    } else if (isPinned) {
      timerRef.current = setTimeout(resetState, 3000);
    }
  };

  const handlePinClick = (e) => {
    e.stopPropagation();
    if (activeSubMenuKey) {
      setActiveSubMenuKey(null);
      setIsPinned(false);
    } else {
      setIsPinned(prev => !prev);
    }
  };

  const handleOptionClick = (key, subOptions) => {
    if (!subOptions) {
      onSelectTaskType(key);
      resetState();
    } else {
      setActiveSubMenuKey(activeSubMenuKey === key ? null : key);
      setIsPinned(true);
    }
  };
  
  const handleSubOptionSelect = (subOptionLabel) => {
    onSelectTaskType(activeSubMenuKey, subOptionLabel);
    resetState();
  }
  
  const resetState = () => {
    setIsExpanded(false);
    setIsPinned(false);
    setActiveSubMenuKey(null);
    if (timerRef.current) clearTimeout(timerRef.current);
  }

  const showPrimaryMenu = isExpanded || isPinned || activeSubMenuKey;

  return (
    <div
      ref={containerRef}
      className="fixed bottom-10 right-10 flex items-center justify-end"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="relative flex items-center justify-end h-16"
        style={{ marginRight: showPrimaryMenu ? '16px' : '0px' }}
      >
        {showPrimaryMenu && (
          <div className="absolute top-0 bottom-0 right-0 w-full bg-white rounded-full shadow-lg p-2 transition-all duration-500 ease-in-out"></div>
        )}
        <div className="relative flex items-center h-full">
          {taskEntries.map(([key, { label, icon, color, hover, subOptions }], index) => (
            <div key={key} className="relative flex items-center h-full">
              {activeSubMenuKey === key && (
                <CircularSubMenu 
                  subOptions={subOptions}
                  color={color}
                  onSelect={handleSubOptionSelect}
                  isVisible={true}
                />
              )}
              <div className="relative group">
                <button
                  onClick={() => handleOptionClick(key, subOptions)}
                  className={`w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-full text-white mx-1.5 transition-all duration-300 ${color} ${hover} ${activeSubMenuKey === key ? 'ring-2 ring-offset-2 ring-white' : ''}`}
                  style={{
                    opacity: showPrimaryMenu ? 1 : 0,
                    transitionDelay: showPrimaryMenu ? `${index * 50}ms` : `${(taskEntries.length - 1 - index) * 50}ms`
                  }}
                >
                  {icon}
                </button>
                <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 w-max p-2 bg-gray-800 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
                  {label}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 w-0 h-0 border-x-4 border-x-transparent border-b-4 border-b-gray-800"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <button
        onClick={handlePinClick}
        className={`flex items-center justify-center w-16 h-16 text-white rounded-full shadow-2xl transform transition-all duration-300 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-steam-accent z-10 ${
          isPinned || activeSubMenuKey ? 'bg-steam-accent-dark' : 'bg-steam-accent hover:bg-steam-accent-dark'
        }`}
        aria-label="Crear nueva tarea"
      >
        <Plus size={32} className={`transition-transform duration-300 ${showPrimaryMenu ? 'rotate-45' : ''}`} />
      </button>
    </div>
  );
};

// --- Componente: Campo de Formulario Editable ---
const EditableSelectField = ({ icon, label, value, options, onChange }) => {
    const [isEditing, setIsEditing] = useState(false);
    const selectRef = useRef(null);

    useEffect(() => {
        if (isEditing) {
            selectRef.current?.focus();
        }
    }, [isEditing]);

    const handleSelectChange = (e) => {
        onChange(e.target.value);
        setIsEditing(false);
    };

    if (isEditing) {
        return (
            <div className="flex items-center gap-2 text-sm w-full">
                <div className="text-steam-text-muted">{icon}</div>
                <span className="font-semibold text-steam-text-muted w-24 flex-shrink-0">{label}:</span>
                <select
                    ref={selectRef}
                    value={value}
                    onChange={handleSelectChange}
                    onBlur={() => setIsEditing(false)}
                    className="w-full text-sm border-steam-blue-light rounded-md focus:ring-steam-accent focus:border-steam-accent bg-steam-blue text-steam-text"
                >
                    {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
            </div>
        );
    }

    return (
        <div onClick={() => setIsEditing(true)} className="flex items-center gap-2 text-sm cursor-pointer p-1 rounded-md hover:bg-steam-blue-light">
            <div className="text-steam-text-muted">{icon}</div>
            <span className="font-semibold text-steam-text-muted w-24 flex-shrink-0">{label}:</span>
            <span className="text-steam-text truncate">{value}</span>
        </div>
    );
};


// --- Componente: Modal de Creación de Tarea (Estilo Refinado) ---
const TaskCreationModal = ({ taskType, subTaskLabel, onClose }) => {
  const [selectedLabel, setSelectedLabel] = useState(null);
  const [selectedSubtasks, setSelectedSubtasks] = useState([]);
  const [customSubtasks, setCustomSubtasks] = useState([]);
  const [newSubtaskText, setNewSubtaskText] = useState('');
  const [description, setDescription] = useState('');
  const [project, setProject] = useState(selectData.projects[0]);
  const [epic, setEpic] = useState(selectData.epics[0]);
  const [hu, setHu] = useState(selectData.hus[0]);

  const taskData = taskType && subTaskLabel && taskDetailsData[taskType]?.[subTaskLabel];
  const primaryTaskLabels = taskData ? Object.keys(taskData.details) : [];

  useEffect(() => {
    setSelectedLabel(null);
    setSelectedSubtasks([]);
    setCustomSubtasks([]);
    setNewSubtaskText('');
    setDescription(taskData?.genericDescription || '');
  }, [taskData]);

  const handleLabelClick = (label) => {
      setSelectedLabel(label);
      setDescription(taskData.details[label].description);
      setSelectedSubtasks([]); // Reset subtasks on new selection
      setCustomSubtasks([]);
  }

  if (!taskType) return null;

  const { label, icon, color } = taskTypes[taskType];
  const modalTitle = subTaskLabel ? `${label}: ${subTaskLabel}` : `Crear ${label}`;

  const handleSubtaskChange = (subtask) => {
    setSelectedSubtasks(prev => 
      prev.includes(subtask) ? prev.filter(s => s !== subtask) : [...prev, subtask]
    );
  };
  
  const handleAddCustomSubtask = () => {
      if (newSubtaskText.trim() && !customSubtasks.includes(newSubtaskText.trim())) {
          setCustomSubtasks(prev => [...prev, newSubtaskText.trim()]);
          setNewSubtaskText('');
      }
  }

  const FormField = ({ icon, label, value }) => (
    <div className="flex items-center gap-2 text-sm p-1">
      <div className="text-steam-text-muted">{icon}</div>
      <span className="font-semibold text-steam-text-muted w-24 flex-shrink-0">{label}:</span>
      <span className="text-steam-text truncate">{value}</span>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-steam-blue-dark bg-opacity-75 flex items-center justify-center z-50 transition-opacity duration-300">
      <div className="bg-steam-blue-light rounded-xl shadow-2xl w-3/4 h-auto max-h-[85vh] flex flex-col transform transition-transform duration-300 scale-100">
        <header className={`p-6 ${color.replace('bg-', 'bg-opacity-10')}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-full text-white ${color}`}>{React.cloneElement(icon, { size: 20 })}</div>
              <h2 className="text-xl font-bold text-steam-text">{modalTitle}</h2>
            </div>
            <button onClick={onClose} className="p-2 text-steam-text-muted rounded-full hover:bg-steam-blue hover:text-steam-text transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-steam-accent"><X size={24} /></button>
          </div>
        </header>
        <main className="flex-grow p-6 overflow-y-auto bg-steam-blue/50">
          <div className="flex flex-wrap gap-2 mb-4">
            {primaryTaskLabels.map(l => (
              <div key={l} onClick={() => handleLabelClick(l)} className={`py-0.5 px-2 border-2 rounded-lg cursor-pointer transition-all duration-200 ${selectedLabel === l ? `${color.replace('bg-','border-')} bg-steam-blue` : 'border-transparent bg-steam-blue hover:bg-steam-blue-dark'}`}>
                <span className={`font-semibold text-sm ${selectedLabel === l ? color.replace('bg-','text-') : 'text-steam-text'}`}>{l}</span>
              </div>
            ))}
          </div>
          
          <label className="block text-sm font-semibold text-steam-text mb-2">Descripción</label>
          <textarea 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-2 text-sm text-steam-text border border-steam-blue rounded-md bg-steam-blue focus:ring-steam-accent focus:border-steam-accent mb-6"
              rows="2"
          ></textarea>
          
          <div className="grid grid-cols-5 gap-x-6 mb-6">
            <div className="col-span-3 space-y-1">
                <EditableSelectField icon={<FolderGit2 size={16}/>} label="Proyecto" value={project} options={selectData.projects} onChange={setProject} />
                <EditableSelectField icon={<Milestone size={16}/>} label="Épica" value={epic} options={selectData.epics} onChange={setEpic} />
                <EditableSelectField icon={<Book size={16}/>} label="HU" value={hu} options={selectData.hus} onChange={setHu} />
            </div>
            <div className="col-span-2 space-y-1">
                <FormField icon={<User size={16}/>} label="Responsable" value="Edisson Jefferson" />
                <FormField icon={<Clock size={16}/>} label="Tiempo Estimado" value="-" />
                <FormField icon={<Calendar size={16}/>} label="F. Vencimiento" value="-" />
            </div>
          </div>
          
          <div className="bg-steam-blue p-4 rounded-lg border border-steam-blue-light">
            <h4 className="text-sm font-semibold text-steam-text mb-2">Actividades Sugeridas</h4>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {selectedLabel && taskData.details[selectedLabel].subtasks.map(subtask => (
                <label key={subtask} className="flex items-center gap-3 text-sm text-steam-text cursor-pointer p-1 rounded hover:bg-steam-blue-light">
                  <input type="checkbox" checked={selectedSubtasks.includes(subtask)} onChange={() => handleSubtaskChange(subtask)} className="h-4 w-4 rounded border-steam-blue-light text-steam-accent focus:ring-steam-accent"/>
                  <span>{subtask}</span>
                </label>
              ))}
               {customSubtasks.map(subtask => (
                <label key={subtask} className="flex items-center gap-3 text-sm text-steam-text cursor-pointer p-1 rounded hover:bg-steam-blue-light">
                  <input type="checkbox" checked={true} readOnly className="h-4 w-4 rounded border-steam-blue-light text-steam-accent focus:ring-steam-accent"/>
                  <span className='italic'>{subtask}</span>
                </label>
              ))}
            </div>
            {selectedLabel && (
              <div className="flex gap-2 mt-3">
                  <input type="text" value={newSubtaskText} onChange={(e) => setNewSubtaskText(e.target.value)} placeholder="Añadir otra actividad..." className="w-full text-sm border-steam-blue-light rounded-md focus:ring-steam-accent focus:border-steam-accent bg-steam-blue-light text-steam-text placeholder:text-steam-text-muted"/>
                  <button onClick={handleAddCustomSubtask} className="p-2 bg-steam-blue-light rounded-md hover:bg-steam-blue"><Plus size={16} className="text-steam-text"/></button>
              </div>
            )}
          </div>
        </main>
        <footer className="flex justify-between items-center p-4 border-t border-steam-blue bg-steam-blue rounded-b-xl">
          <div className="text-xs text-steam-text-muted">Se crearán {selectedLabel ? 1 + selectedSubtasks.length + customSubtasks.length : 0} tareas en total.</div>
          <div>
            <button onClick={onClose} className="bg-steam-blue-light text-steam-text hover:bg-steam-blue rounded-lg px-4 py-2 text-sm font-semibold mr-2 transition-colors">Cancelar</button>
            <button disabled={!selectedLabel} className="bg-steam-accent text-steam-blue-dark hover:bg-steam-accent-light rounded-lg px-4 py-2 text-sm font-semibold transition-colors disabled:bg-steam-blue-light disabled:text-steam-text-muted disabled:cursor-not-allowed">Crear Tareas</button>
          </div>
        </footer>
      </div>
    </div>
  );
};

// --- Componente Principal de la Aplicación ---
export default function App() {
  const [modalTaskInfo, setModalTaskInfo] = useState({ type: null, subLabel: null });

  const handleSelectTaskType = (taskType, subTaskLabel = null) => {
    setModalTaskInfo({ type: taskType, subLabel: subTaskLabel });
  };

  const handleCloseModal = () => {
    setModalTaskInfo({ type: null, subLabel: null });
  };

  return (
    <div className="bg-steam-blue w-full min-h-screen" style={{ height: '200vh' }}>
      <div className="p-8">
        <h1 className="text-2xl font-bold text-steam-text">Workspace</h1>
        <p className="text-steam-text-muted">Pase el cursor sobre el botón '+' para ver las opciones. Haga clic para explorar los menús.</p>
        <p className="mt-4 text-sm text-steam-text-muted">(La página tiene scroll para demostrar que el botón permanece fijo).</p>
      </div>
      
      <FloatingCreateButton onSelectTaskType={handleSelectTaskType} />
      
      <TaskCreationModal taskType={modalTaskInfo.type} subTaskLabel={modalTaskInfo.subLabel} onClose={handleCloseModal} />
    </div>
  );
}
