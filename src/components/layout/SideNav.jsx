import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
    Package, ChevronLeft, ChevronRight, ChevronDown, Target,
    Lightbulb, Users, Briefcase, FlaskConical, FileText, GanttChartSquare,
    ClipboardCheck, Rocket, BookOpen
} from 'lucide-react';
import { FloatingSubmenu } from '../common';

// --- DATOS Y CONFIGURACIÓN ---
const itemColors = [
    '#3B82F6', '#10B981', '#8B5CF6', '#F59E0B', '#EF4444',
    '#06B6D4', '#84CC16', '#F97316', '#EC4899', '#6366F1',
];

const initiativesData = [
    { id: 'INIT-001', name: 'Automatización de Procesos de Venta', type: 'Proceso', color: itemColors[0], productType: 'Mejora', accountingType: 'Capex' },
    { id: 'INIT-002', name: 'Migración a Arquitectura Cloud', type: 'Infraestructura', color: itemColors[1], productType: 'Mandato', accountingType: 'Capex' },
    { id: 'INIT-003', name: 'Portal de Self-Service para Clientes', type: 'Digital', color: itemColors[2], productType: 'Solicitud de Cliente', accountingType: 'Opex' },
    { id: 'INIT-004', name: 'Implementación de BI y Analytics', type: 'Data', color: itemColors[3], productType: 'Cambio', accountingType: 'Capex' },
    { id: 'INIT-005', name: 'Modernización de API Gateway', type: 'API', color: itemColors[4], productType: 'Mejora', accountingType: 'Opex' },
    { id: 'INIT-006', name: 'Sistema de Gestión de Inventarios', type: 'ERP', color: itemColors[5], productType: 'Mandato', accountingType: 'Capex' },
    { id: 'INIT-007', name: 'Plataforma de E-learning Corporativo', type: 'Learning', color: itemColors[6], productType: 'Cambio', accountingType: 'Opex' },
    { id: 'INIT-008', name: 'Optimización de Base de Datos', type: 'Database', color: itemColors[7], productType: 'Mejora', accountingType: 'Opex' },
    { id: 'INIT-009', name: 'Automatización de Testing', type: 'QA', color: itemColors[8], productType: 'Mandato', accountingType: 'Capex' },
    { id: 'INIT-010', name: 'Implementación de DevOps', type: 'DevOps', color: itemColors[9], productType: 'Solicitud de Cliente', accountingType: 'Opex' }
];

const projectsData = [
    { id: 'PROY-001', name: 'Despliegue de CRM v2.0', type: 'CRM', color: itemColors[3], productType: 'Cambio', accountingType: 'Capex' },
    { id: 'PROY-002', name: 'Factoría de Microservicios', type: 'Backend', color: itemColors[4], productType: 'Mejora', accountingType: 'Opex' },
    { id: 'PROY-003', name: 'Rediseño del Portal de Empleados', type: 'UX/UI', color: itemColors[5], productType: 'Solicitud de Cliente', accountingType: 'Opex' },
    { id: 'PROY-004', name: 'Actualización de Servidores', type: 'Infraestructura', color: itemColors[1], productType: 'Mandato', accountingType: 'Capex' },
    { id: 'PROY-005', name: 'Integración con SAP', type: 'ERP', color: itemColors[0], productType: 'Cambio', accountingType: 'Capex' },
    { id: 'PROY-006', name: 'Lanzamiento App Móvil', type: 'Mobile', color: itemColors[8], productType: 'Mejora', accountingType: 'Capex' },
    { id: 'PROY-007', name: 'Creación de Data Lake', type: 'Data', color: itemColors[6], productType: 'Mandato', accountingType: 'Capex' },
    { id: 'PROY-008', name: 'Implantación de Firma Digital', type: 'Seguridad', color: itemColors[7], productType: 'Solicitud de Cliente', accountingType: 'Opex' },
    { id: 'PROY-009', name: 'Plataforma de Pagos Online', type: 'Fintech', color: itemColors[2], productType: 'Mejora', accountingType: 'Capex' },
    { id: 'PROY-010', name: 'Soporte a Producción Q3', type: 'Soporte', color: itemColors[9], productType: 'Mandato', accountingType: 'Opex' },
];

const evaluationsData = [
    { id: 'EVAL-001', name: 'Análisis de Viabilidad: Nuevo Módulo', type: 'Viabilidad', color: itemColors[0], productType: 'Cambio', accountingType: 'Opex' },
    { id: 'EVAL-002', name: 'Prueba de Concepto: Blockchain', type: 'PoC', color: itemColors[1], productType: 'Mejora', accountingType: 'Opex' },
    { id: 'EVAL-003', name: 'Evaluación de Proveedor de Cloud', type: 'Proveedor', color: itemColors[2], productType: 'Mandato', accountingType: 'Capex' },
    { id: 'EVAL-004', name: 'Análisis de Seguridad de API', type: 'Seguridad', color: itemColors[4], productType: 'Mandato', accountingType: 'Opex' },
    { id: 'EVAL-005', name: 'Revisión de Arquitectura de Frontend', type: 'Arquitectura', color: itemColors[5], productType: 'Mejora', accountingType: 'Capex' },
    { id: 'EVAL-006', name: 'Estudio de Rendimiento de Base de Datos', type: 'Rendimiento', color: itemColors[7], productType: 'Mejora', accountingType: 'Opex' },
];

const rfcData = [
    { id: 'RFC-001', name: 'Cambio en Proceso de Facturación', type: 'Proceso', color: itemColors[0], productType: 'Cambio', importance: 'Alta' },
    { id: 'RFC-002', name: 'Ajuste de Endpoint de Clientes', type: 'API', color: itemColors[4], productType: 'Mejora', importance: 'Media' },
    { id: 'RFC-003', name: 'Nueva Política de Contraseñas', type: 'Seguridad', color: itemColors[7], productType: 'Mandato', importance: 'Urgente' },
    { id: 'RFC-004', name: 'Optimización de Query de Ventas', type: 'Database', color: itemColors[7], productType: 'Mejora', importance: 'Baja' },
    { id: 'RFC-005', name: 'Implementar Notificaciones Push', type: 'Mobile', color: itemColors[8], productType: 'Solicitud de Cliente', importance: 'Media' },
    { id: 'RFC-006', name: 'Corrección de Bug en Login', type: 'Backend', color: itemColors[4], productType: 'Mejora', importance: 'Alta' },
    { id: 'RFC-007', name: 'Añadir Campo "Descuento" a Producto', type: 'ERP', color: itemColors[5], productType: 'Cambio', importance: 'Baja' },
    { id: 'RFC-008', name: 'Actualizar Librería de Gráficos', type: 'Frontend', color: itemColors[2], productType: 'Mejora', importance: 'Media' },
    { id: 'RFC-009', name: 'Migración de Certificado SSL', type: 'Infraestructura', color: itemColors[1], productType: 'Mandato', importance: 'Urgente' },
    { id: 'RFC-010', name: 'Refactorización del Módulo de Pagos', type: 'Fintech', color: itemColors[2], productType: 'Mejora', importance: 'Alta' },
];

// --- COMPONENTE PRINCIPAL DE LA APLICACIÓN ---
export default function SideNav() {
    const location = useLocation();
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    const [showWorkspaceModal, setShowWorkspaceModal] = useState(false);

    const workspaceOptions = [
        { id: 'producto', label: 'Producto', url: '#' },
        { id: 'workspace-1', label: 'Activos', url: '/jira/apps/a6198e6a-de79-49d1-a490-46ad245ba894/34e1429b-2702-49c7-b98f-019de00b4169' },
        { id: 'workspace-2', label: 'Items Asignados', projectKey: 'IA' },
        { id: 'workspace-3', label: 'ProductGo', projectKey: 'PG' },
        { id: 'workspace-4', label: 'Recurring Tasks', projectKey: 'RT' },
    ];

    const [initiativesSubmenu, setInitiativesSubmenu] = useState({ isOpen: false, isAnimatingOut: false });
    const [projectsSubmenu, setProjectsSubmenu] = useState({ isOpen: false, isAnimatingOut: false });
    const [evaluationsSubmenu, setEvaluationsSubmenu] = useState({ isOpen: false, isAnimatingOut: false });
    const [rfcSubmenu, setRfcSubmenu] = useState({ isOpen: false, isAnimatingOut: false });

    const mainMenuItems = [
        { id: 'mi-trabajo', label: 'Mi Trabajo', icon: Briefcase, path: '/mi-trabajo' },
        { id: 'estrategia', label: 'Estrategia y Descubrimiento', icon: Target, path: '/estrategia' },
        { id: 'ideas', label: 'Gestionar Ideas', icon: Lightbulb, path: '/ideas' },
        { id: 'gestionar-iniciativas', label: 'Gestionar Iniciativas', icon: Users, path: '/iniciativas' },
        { id: 'evaluacion-tecnica', label: 'Evaluación Técnica', icon: FlaskConical, path: '/evaluacion-tecnica' },
        { id: 'dtd', label: 'Definición Técnica Detallada', icon: FileText, path: '/def-tecnica' },
        { id: 'seguimiento-proyectos', label: 'Seguimiento de Proyectos', icon: GanttChartSquare, path: '/seguimiento' },
        { id: 'pruebas', label: 'Gestionar Pruebas', icon: ClipboardCheck, path: '/pruebas' },
        { id: 'despliegue', label: 'Despliegue', icon: Rocket, path: '/despliegue' },
        { id: 'documentacion', label: 'Documentación', icon: BookOpen, path: '/documentacion' },
    ];


    const handleCloseSubmenu = (setter) => {
        setter({ isOpen: true, isAnimatingOut: true });
        setTimeout(() => {
            setter({ isOpen: false, isAnimatingOut: false });
        }, 500);
    };

    const handleMenuItemDoubleClick = (id) => {
        const closeAllSubmenus = () => {
            if (initiativesSubmenu.isOpen) handleCloseSubmenu(setInitiativesSubmenu);
            if (projectsSubmenu.isOpen) handleCloseSubmenu(setProjectsSubmenu);
            if (evaluationsSubmenu.isOpen) handleCloseSubmenu(setEvaluationsSubmenu);
            if (rfcSubmenu.isOpen) handleCloseSubmenu(setRfcSubmenu);
        };

        if (id === 'gestionar-iniciativas') {
            if (initiativesSubmenu.isOpen) handleCloseSubmenu(setInitiativesSubmenu);
            else { closeAllSubmenus(); setInitiativesSubmenu({ isOpen: true, isAnimatingOut: false }); }
        }
        else if (id === 'seguimiento-proyectos') {
            if (projectsSubmenu.isOpen) handleCloseSubmenu(setProjectsSubmenu);
            else { closeAllSubmenus(); setProjectsSubmenu({ isOpen: true, isAnimatingOut: false }); }
        }
        else if (id === 'evaluacion-tecnica') {
            if (evaluationsSubmenu.isOpen) handleCloseSubmenu(setEvaluationsSubmenu);
            else { closeAllSubmenus(); setEvaluationsSubmenu({ isOpen: true, isAnimatingOut: false }); }
        }
        else if (id === 'dtd') {
            if (rfcSubmenu.isOpen) handleCloseSubmenu(setRfcSubmenu);
            else { closeAllSubmenus(); setRfcSubmenu({ isOpen: true, isAnimatingOut: false }); }
        }
    };

    const handleWorkspaceSelect = (workspace) => {
        console.log('Cambiar a workspace:', workspace.label);
        setShowWorkspaceModal(false);
    };
    return (
        <div className="flex h-screen relative">
            <style>
                {`@keyframes slideInFromLeft { from { transform: translateX(-100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } } @keyframes slideOutToLeft { from { transform: translateX(0); opacity: 1; } to { transform: translateX(-100%); opacity: 0; } }`}
            </style>

            <div className={`text-white transition-all duration-300 ease-in-out flex flex-col ${isSidebarCollapsed ? 'w-16' : 'w-64'}`} style={{ backgroundColor: '#1b2838' }}>
                <div className="flex items-center justify-between p-4 border-b border-[#2a475e] relative">
                    <div className="flex items-center cursor-pointer hover:bg-[#2a475e] rounded-md px-2 py-1 transition-colors" onClick={() => setShowWorkspaceModal(!showWorkspaceModal)}>
                        <Package size={24} className="text-[#66c0f4]" />
                        {!isSidebarCollapsed && (
                            <>
                                <span className="ml-3 text-lg font-semibold text-[#c7d5e0]">Producto</span>
                                <ChevronDown size={16} className="ml-2 text-[#8f98a0]" />
                            </>
                        )}
                    </div>
                    {showWorkspaceModal && !isSidebarCollapsed && (
                        <div className="absolute top-full left-0 mt-1 w-64 bg-[#2a475e] rounded-lg shadow-xl z-50 py-2">
                            <div className="px-4 py-2 text-xs font-semibold text-[#8f98a0] uppercase tracking-wider border-b border-[#1b2838]">
                                Cambiar Workspace
                            </div>
                            {workspaceOptions.map((workspace) => (
                                <div
                                    key={workspace.id}
                                    className="px-4 py-2.5 hover:bg-[#171a21] cursor-pointer transition-colors duration-150 flex items-center"
                                    onClick={() => handleWorkspaceSelect(workspace)}
                                >
                                    <Package size={16} className="text-[#66c0f4] mr-3" />
                                    <span className="text-sm text-[#c7d5e0]">{workspace.label}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                
                <div    
                    onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                    className={`absolute top-5 bg-[#2a475e] text-[#8f98a0] hover:bg-[#66c0f4] hover:text-white cursor-pointer p-1 rounded-full transition-all duration-300 ease-in-out
                    ${isSidebarCollapsed ? 'right-[-14px] rotate-180' : 'right-4'}`}
                    title={isSidebarCollapsed ? 'Expandir menú' : 'Colapsar menú'}
                >
                    <ChevronLeft size={20} />
                </div>
                <div className="flex-1 overflow-y-auto">
                    <nav className="py-2">
                        {mainMenuItems.map(item => {
                            const Icon = item.icon;
                            const isSubmenuParent = ['gestionar-iniciativas', 'seguimiento-proyectos', 'evaluacion-tecnica', 'dtd'].includes(item.id);

                            let isSubmenuForThisItemOpen = false;
                            if (item.id === 'gestionar-iniciativas') isSubmenuForThisItemOpen = initiativesSubmenu.isOpen;
                            if (item.id === 'seguimiento-proyectos') isSubmenuForThisItemOpen = projectsSubmenu.isOpen;
                            if (item.id === 'evaluacion-tecnica') isSubmenuForThisItemOpen = evaluationsSubmenu.isOpen;
                            if (item.id === 'dtd') isSubmenuForThisItemOpen = rfcSubmenu.isOpen;

                            return (
                                <NavLink
                                    key={item.id}
                                    to={item.path}
                                    className={({ isActive }) =>
                                        `flex items-center px-3 py-2.5 cursor-pointer relative transition-colors duration-200 ${
                                            isActive
                                                ? 'text-white bg-[#66c0f4] border-r-4 border-[#a4d7f5]'
                                                : 'text-[#c7d5e0] hover:bg-[#2a475e] hover:text-[#66c0f4]'
                                        }`
                                    }
                                    onDoubleClick={() => handleMenuItemDoubleClick(item.id)}
                                >
                                    <div className="flex-1 flex items-center">
                                        <Icon size={20} />
                                        {!isSidebarCollapsed && <span className="ml-3 text-sm">{item.label}</span>}
                                    </div>
                                    {isSubmenuParent && !isSidebarCollapsed &&
                                        <div className="ml-auto">
                                            <ChevronRight
                                                size={16}
                                                className={`transition-transform duration-300 ${isSubmenuForThisItemOpen ? 'rotate-90' : ''}`}
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    e.stopPropagation();
                                                    handleMenuItemDoubleClick(item.id);
                                                }}
                                            />
                                        </div>
                                    }
                                </NavLink>
                            );
                        })}
                    </nav>
                </div>
            </div>

            <FloatingSubmenu
                title="Iniciativas"
                items={initiativesData}
                isOpen={initiativesSubmenu.isOpen}
                isAnimatingOut={initiativesSubmenu.isAnimatingOut}
                onClose={() => handleCloseSubmenu(setInitiativesSubmenu)}
                position={{ left: '230px', top: '130px' }}
                sections={[{ title: "Recientes", limit: 3 }, { title: "Último Mes", limit: 7 }]}
                itemType="iniciativas"
                basePath="/iniciativas"
            />

            <FloatingSubmenu
                title="Proyectos en Curso"
                items={projectsData}
                isOpen={projectsSubmenu.isOpen}
                isAnimatingOut={projectsSubmenu.isAnimatingOut}
                onClose={() => handleCloseSubmenu(setProjectsSubmenu)}
                position={{ left: '230px', top: '258px' }}
                sections={[{ title: "Mis Proyectos", limit: 3 }, { title: "Todos los Proyectos", limit: 7 }]}
                itemType="proyectos"
                basePath="/seguimiento"
            />

            <FloatingSubmenu
                title="Solicitudes de Evaluación"
                items={evaluationsData}
                isOpen={evaluationsSubmenu.isOpen}
                isAnimatingOut={evaluationsSubmenu.isAnimatingOut}
                onClose={() => handleCloseSubmenu(setEvaluationsSubmenu)}
                position={{ left: '230px', top: '174px' }}
                sections={[{ title: "Evaluaciones Nuevas", limit: 2 }, { title: "Evaluaciones Pendientes", limit: 4 }]}
                itemType="evaluaciones"
                basePath="/evaluacion-tecnica"
            />

            <FloatingSubmenu
                title="Documentar RFC"
                items={rfcData}
                isOpen={rfcSubmenu.isOpen}
                isAnimatingOut={rfcSubmenu.isAnimatingOut}
                onClose={() => handleCloseSubmenu(setRfcSubmenu)}
                position={{ left: '230px', top: '216px' }}
                sections={[{ title: "Documentar RFC", limit: 1 }, { title: "RFC por Aprobar", limit: 3 }, { title: "Todos los RFC", limit: 6 }]}
                itemType="RFCs"
                basePath="/def-tecnica"
            />

            {(initiativesSubmenu.isOpen || projectsSubmenu.isOpen || evaluationsSubmenu.isOpen || rfcSubmenu.isOpen) && !isSidebarCollapsed && (
                <div className="fixed inset-0 bg-transparent z-20" onClick={() => {
                    if (initiativesSubmenu.isOpen) handleCloseSubmenu(setInitiativesSubmenu);
                    if (projectsSubmenu.isOpen) handleCloseSubmenu(setProjectsSubmenu);
                    if (evaluationsSubmenu.isOpen) handleCloseSubmenu(setEvaluationsSubmenu);
                    if (rfcSubmenu.isOpen) handleCloseSubmenu(setRfcSubmenu);
                }} />
            )}
        </div>
    );
};