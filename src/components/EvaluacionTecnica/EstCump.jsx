import React from 'react';
import { BarChart3, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react';

const Dashboard = ({ onVerticalTabChange }) => {
    return (
        <div className="p-4 w-full min-h-screen bg-steam-blue-dark">
            <div className=" mx-auto">
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-steam-text">Dashboard de Evaluación Técnica</h1>
                    <p className="text-steam-text-muted">Resumen general del estado técnico del proyecto</p>
                </div>

                {/* Métricas principales */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="bg-steam-blue p-6 rounded-lg shadow-sm border border-steam-blue-light">
                        <div className="flex items-center">
                            <div className="p-2 bg-green-100 rounded-lg">
                                <CheckCircle className="h-6 w-6 text-green-600" />
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-steam-text-muted">Calidad General</p>
                                <p className="text-2xl font-semibold text-steam-text">85%</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-steam-blue p-6 rounded-lg shadow-sm border border-steam-blue-light">
                        <div className="flex items-center">
                            <div className="p-2 bg-blue-100 rounded-lg">
                                <TrendingUp className="h-6 w-6 text-blue-600" />
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-steam-text-muted">Rendimiento</p>
                                <p className="text-2xl font-semibold text-steam-text">92%</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-steam-blue p-6 rounded-lg shadow-sm border border-steam-blue-light">
                        <div className="flex items-center">
                            <div className="p-2 bg-yellow-100 rounded-lg">
                                <AlertTriangle className="h-6 w-6 text-yellow-600" />
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-steam-text-muted">Issues Críticos</p>
                                <p className="text-2xl font-semibold text-steam-text">3</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-steam-blue p-6 rounded-lg shadow-sm border border-steam-blue-light">
                        <div className="flex items-center">
                            <div className="p-2 bg-purple-100 rounded-lg">
                                <BarChart3 className="h-6 w-6 text-purple-600" />
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-steam-text-muted">Cobertura Tests</p>
                                <p className="text-2xl font-semibold text-steam-text">78%</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contenido principal */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-steam-blue p-6 rounded-lg shadow-sm border border-steam-blue-light">
                        <h3 className="text-lg font-semibold text-steam-text mb-4">Evaluaciones Recientes</h3>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between p-3 bg-steam-blue-light rounded-lg">
                                <span className="text-sm font-medium text-steam-text">Análisis de Arquitectura</span>
                                <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">Completado</span>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-steam-blue-light rounded-lg">
                                <span className="text-sm font-medium text-steam-text">Revisión de Seguridad</span>
                                <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">En Progreso</span>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-steam-blue-light rounded-lg">
                                <span className="text-sm font-medium text-steam-text">Test de Rendimiento</span>
                                <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">Pendiente</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-steam-blue p-6 rounded-lg shadow-sm border border-steam-blue-light">
                        <h3 className="text-lg font-semibold text-steam-text mb-4">Próximas Acciones</h3>
                        <div className="space-y-3">
                            <div className="flex items-start gap-3">
                                <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                                <div>
                                    <p className="text-sm font-medium text-steam-text">Resolver vulnerabilidades críticas</p>
                                    <p className="text-xs text-steam-text-muted">Vence en 2 días</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                                <div>
                                    <p className="text-sm font-medium text-steam-text">Optimizar consultas de base de datos</p>
                                    <p className="text-xs text-steam-text-muted">Vence en 1 semana</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                                <div>
                                    <p className="text-sm font-medium text-steam-text">Actualizar documentación técnica</p>
                                    <p className="text-xs text-steam-text-muted">Vence en 2 semanas</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;