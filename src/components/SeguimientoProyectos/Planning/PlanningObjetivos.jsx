import React from 'react';
import { Target, CheckCircle2, Plus, PanelLeftClose } from 'lucide-react';
import ObjectiveCard from './ObjectiveCard';
import { proposedObjectives, committedObjectives } from './data';

const PlanningObjetivos = () => {
    return (
        <div className="p-8 font-sans w-full min-h-screen bg-steam-blue-dark">
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-steam-text">Definición de Objetivos del Sprint</h2>
            </div>
            <div className="flex gap-8 items-start">
                <div className="w-[70%] bg-steam-blue-light p-6 rounded-xl shadow-lg border border-steam-blue flex flex-col gap-4 relative">
                    <button className="absolute top-4 right-4 text-steam-text-muted hover:text-steam-text">
                        <PanelLeftClose className="w-6 h-6" />
                    </button>
                    <div className="flex items-center gap-3">
                        <div className="bg-steam-accent/20 p-2 rounded-lg">
                            <Target className="w-6 h-6 text-steam-accent" />
                        </div>
                        <h3 className="text-xl font-bold text-steam-text">Objetivos Propuestos por PO</h3>
                    </div>
                    <div className="flex flex-col gap-4">
                        {proposedObjectives.map(obj => <ObjectiveCard key={obj.id} {...obj} />)}
                    </div>
                    <button className="mt-2 flex items-center justify-center w-full h-12 bg-steam-accent/10 hover:bg-steam-accent/20 text-steam-accent border-2 border-dashed border-steam-accent/30 rounded-lg transition-colors">
                        <Plus className="w-6 h-6" />
                    </button>
                </div>
                <div className="w-[30%] bg-steam-blue-light p-6 rounded-xl shadow-lg border border-steam-blue flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                        <div className="bg-steam-green/20 p-2 rounded-lg">
                            <CheckCircle2 className="w-6 h-6 text-steam-green-light" />
                        </div>
                        <h3 className="text-xl font-bold text-steam-text">Comprometidos</h3>
                    </div>
                    <div className="flex flex-col gap-2">
                        <div className="bg-steam-blue p-3 rounded-lg shadow-sm text-sm text-steam-text">
                            {committedObjectives[0].title}
                        </div>
                        <div className="bg-steam-blue/50 p-3 rounded-lg text-sm text-steam-text-muted text-center">
                            + {committedObjectives.length} objetivo comprometido
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlanningObjetivos;
