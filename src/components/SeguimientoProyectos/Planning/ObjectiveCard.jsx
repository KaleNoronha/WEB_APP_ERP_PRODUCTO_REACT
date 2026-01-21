import React from 'react';
import { Sparkles, Zap, CheckCircle2, Target } from 'lucide-react';
import { StatusTag, QualificationRow } from './shared';

const ObjectiveCard = ({ title, description, epic, po, value, status, qualifications }) => (
    <div className="bg-steam-blue-light rounded-xl shadow-sm border border-l-4 border-l-steam-accent p-4 flex flex-col gap-4">
        <div className="flex justify-between items-start">
            <h3 className="font-bold text-steam-text pr-4">{title}</h3>
            <div className="flex items-center gap-2">
                {status.name === 'Propuesto' && <Sparkles className="w-4 h-4 text-steam-accent" />}
                {status.name === 'Propuesto' && <StatusTag text={status.name} color="blue" icon={<Target className="w-3 h-3" />} />}
                {status.name === 'Comprometido' && <StatusTag text={status.name} color="green" icon={<CheckCircle2 className="w-3 h-3" />} />}
            </div>
        </div>
        <p className="text-sm text-steam-text-muted">{description}</p>

        {/* Calificación del Objetivo */}
        <div>
            <h4 className="text-xs font-semibold text-steam-text-muted mb-1">CALIFICACIÓN DEL OBJETIVO</h4>
            <div className="flex flex-col">
                <QualificationRow criterion="Específico (S)" explanation="El objetivo está claramente definido." status={qualifications.specific} />
                <QualificationRow criterion="Medible (M)" explanation={qualifications.measurable} status={null} />
                <QualificationRow criterion="Alcanzable (A)" explanation="El equipo confirma que es posible dentro del Sprint." status={qualifications.achievable} />
                <QualificationRow criterion="Relevante (R)" explanation={qualifications.relevant} status={null} />
                <QualificationRow criterion="A Tiempo (T)" explanation={qualifications.timeBound} status={null} />
            </div>
        </div>

        {/* Footer con Valor y Épica */}
        <div className="border-t border-steam-blue pt-3 flex justify-between items-center text-sm">
            <div className="flex items-center gap-2">
                <span className="bg-steam-accent text-white text-xs font-bold px-3 py-1 rounded-full">{value}</span>
            </div>
            <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 text-steam-accent bg-steam-accent/20 px-2 py-1 rounded">
                    <Zap className="w-4 h-4" />
                    <span className="font-medium text-xs">{epic}</span>
                </div>
                <div className="w-7 h-7 bg-steam-blue rounded-full flex items-center justify-center text-xs font-bold text-steam-text" title={`Product Owner: ${po.name}`}>
                    {po.initials}
                </div>
            </div>
        </div>
    </div>
);

export default ObjectiveCard;
