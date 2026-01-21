// Datos y configuración para DesgEst

// Cache global para evitar múltiples llamadas API
export let workGroupsCache = null;

export const setWorkGroupsCache = (data) => {
    workGroupsCache = data;
};

// Colores para categorías
const colors = ['#2563EB', '#10B981', '#8B5CF6', '#F59E0B', '#F97316', '#06B6D4', '#22C55E', '#3B82F6', '#EC4899', '#EAB308', '#14B8A6', '#EF4444'];

export const getColorForCategory = (index) => colors[index % colors.length];

// Tareas disponibles para añadir
export const availableTasks = [
    { id: '4.1', title: 'Definir wireframes de componentes' },
    { id: '4.2', title: 'Crear prototipo interactivo' },
    { id: '4.3', title: 'Validar usabilidad con usuarios' },
    { id: '4.4', title: 'Documentar guía de estilo' }
];

// Datos iniciales del proyecto
export const initialProjectData = [
    {
        id: 'epic-1',
        type: 'epic',
        title: 'Desarrollo de APIs',
        stories: [
            {
                id: 'story-1',
                title: 'Documentación de APIs',
                tasks: [
                    { id: 'task-1', title: 'Definir endpoints', progress: 'jul', subtasks: [] },
                    { id: 'task-2', title: 'Documentar parámetros', progress: 'jul', subtasks: [] }
                ]
            },
            {
                id: 'story-2',
                title: 'Preparar Entorno',
                tasks: [
                    { id: 'task-3', title: 'Configurar servidor', progress: 'ago', subtasks: [] }
                ]
            },
            {
                id: 'story-3',
                title: 'Escribir Código Nuevo',
                tasks: []
            }
        ]
    },
    {
        id: 'epic-2',
        type: 'epic',
        title: 'Frontend Dashboard',
        stories: [
            {
                id: 'story-4',
                title: 'Crear componentes base',
                tasks: [
                    { id: 'task-4', title: 'Header component', progress: 'jul', subtasks: [] },
                    { id: 'task-5', title: 'Sidebar navigation', progress: 'ago', subtasks: [] }
                ]
            }
        ]
    },
    {
        id: 'epic-3',
        type: 'epic',
        title: 'Componentes UI',
        stories: [
            {
                id: 'story-5',
                title: 'Sistema de design',
                tasks: [
                    { id: 'task-6', title: 'Definir colores', progress: 'jul', subtasks: [] },
                    { id: 'task-7', title: 'Crear tipografía', progress: 'ago', subtasks: [] }
                ]
            }
        ]
    },
    {
        id: 'epic-4',
        type: 'epic',
        title: 'Infraestructura Cloud',
        stories: []
    }
];

export const months = ['Jul', 'Ago', 'Sep', 'Oct'];

// Categorías de fallback
export const fallbackCategories = [
    { id: 'planificacion-gestion', name: 'Planificación y Gestión del', icon: 'Calendar', color: '#2563EB' },
    { id: 'analisis-definicion', name: 'Análisis y Definición de', icon: 'Search', color: '#10B981' },
    { id: 'diseno-tecnico', name: 'Diseño Técnico y Arquitectura', icon: 'Layers', color: '#8B5CF6' }
];
