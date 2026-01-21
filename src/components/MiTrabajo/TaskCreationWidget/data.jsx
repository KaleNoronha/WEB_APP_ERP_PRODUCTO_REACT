import React from 'react';
import { 
    ClipboardList, Code, Rocket, AlertTriangle, ArrowRightLeft, Calendar,
    FileSearch, DraftingCompass, Server, MonitorSmartphone, TestTube2, 
    FileText, GitBranch, TrendingUp, CloudCog, PackageCheck, LifeBuoy
} from 'lucide-react';

// Configuración de Tipos de Tarea
export const taskTypes = {
    tarea: { 
        label: 'Tarea', 
        icon: <ClipboardList size={24} />, 
        color: 'bg-gray-500', 
        hover: 'hover:bg-gray-600' 
    },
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
    dependencia: { 
        label: 'Dependencia', 
        icon: <AlertTriangle size={24} />, 
        color: 'bg-red-500', 
        hover: 'hover:bg-red-600' 
    },
    cambio: { 
        label: 'Cambio', 
        icon: <ArrowRightLeft size={24} />, 
        color: 'bg-yellow-500', 
        hover: 'hover:bg-yellow-600' 
    },
    reunion: { 
        label: 'Reunión', 
        icon: <Calendar size={24} />, 
        color: 'bg-green-500', 
        hover: 'hover:bg-green-600' 
    },
};

// Datos para el contenido del modal
export const taskDetailsData = {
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

// Datos para los selects editables
export const selectData = {
    projects: ['Phoenix Project', 'Titan Initiative'],
    epics: ['EP-123 - Módulo de Pagos', 'EP-456 - Sistema de Notificaciones', 'EP-789 - Dashboard de Analíticas'],
    hus: ['HU-452 - Gateway de Pagos V2', 'HU-453 - Integración con PayPal', 'HU-454 - Flujo de Reembolso', 'HU-455 - Notificaciones de Transacción']
};
