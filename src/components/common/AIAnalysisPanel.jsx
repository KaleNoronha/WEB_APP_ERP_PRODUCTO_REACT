import React from 'react';
import { Sparkles, CheckCircle2, Zap, AlertCircle } from 'lucide-react';

/**
 * Panel genérico de análisis de IA
 * Muestra métricas, recomendaciones e insights generados por IA
 * 
 * @param {Object} props
 * @param {string} props.title - Título del panel (default: "Análisis de Impactos")
 * @param {Object} props.metrics - Métricas a mostrar { label: value }
 * @param {string} props.recommendation - Texto de recomendación de IA
 * @param {Array} props.insights - Array de insights [{ icon, color, text }]
 * @param {number} props.currentPhase - Fase actual (para lógica condicional)
 */
const AIAnalysisPanel = ({ 
    title = "Análisis de Impactos",
    metrics,
    recommendation,
    insights,
    currentPhase 
}) => {
    // Métricas por defecto si no se proporcionan
    const defaultMetrics = {
        "Complejidad Estimada": currentPhase === 1 ? "Alta" : "Media",
        "Tiempo Estimado": "3-4 sprints",
        "Módulos Únicos Impactados": "6",
        "Dependencias Externas": "3",
    };

    // Insights por defecto si no se proporcionan
    const defaultInsights = [
        { icon: CheckCircle2, color: 'text-green-300', text: 'Arquitectura compatible con cambios' },
        { icon: Zap, color: 'text-yellow-300', text: 'Optimización de rendimiento factible' },
        { icon: AlertCircle, color: 'text-yellow-300', text: 'Requiere testing de integración' }
    ];

    const displayMetrics = metrics || defaultMetrics;
    const displayInsights = insights || defaultInsights;
    const displayRecommendation = recommendation || 
        "Considerar dividir US003 (PayPal) en historias más pequeñas para reducir riesgo.";

    return (
        <div className="ai-panel">
            <div className="ai-header">
                <div className="ai-icon">
                    <Sparkles className="w-6 h-6" />
                </div>
                <div className="ai-title">
                    <h3 className="ai-panel-title text-lg font-semibold">{title}</h3>
                </div>
            </div>

            <div className="ai-content">
                <div className="ai-metrics">
                    {Object.entries(displayMetrics).map(([label, value]) => (
                        <div key={label} className="metric-item">
                            <span className="metric-label">{label}:</span>
                            <span className="metric-value font-semibold">{value}</span>
                        </div>
                    ))}
                </div>

                <div className="ai-recommendation">
                    <div className="recommendation-header">
                        <Sparkles className="w-4 h-4" />
                        <span className="recommendation-title font-semibold">Recomendaciones IA</span>
                    </div>
                    <div className="recommendation-text-static">
                        <span className="recommendation-text">{displayRecommendation}</span>
                    </div>
                </div>

                <div className="ai-insights">
                    {displayInsights.map((insight, index) => {
                        const Icon = insight.icon;
                        return (
                            <div key={index} className="insight-item">
                                <Icon className={`w-4 h-4 ${insight.color}`} />
                                <span className="insight-text">{insight.text}</span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default AIAnalysisPanel;
