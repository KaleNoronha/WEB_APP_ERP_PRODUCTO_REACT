import React from 'react';
import { ChevronDown } from 'lucide-react';

// Sección de formulario con título
export const FormSection = ({ title, children }) => (
    <div className="bg-steam-blue-light p-6 rounded-xl shadow-sm border border-steam-blue">
        {title && <h3 className="text-lg font-bold text-steam-text mb-4">{title}</h3>}
        <div className="space-y-4">
            {children}
        </div>
    </div>
);

// Sección acordeón expandible
export const AccordionSection = ({ title, icon, id, isOpen, onClick, children }) => (
    <div className="border border-steam-blue rounded-lg overflow-hidden">
        <button
            onClick={() => onClick(id)}
            className="w-full flex items-center justify-between p-3 bg-steam-blue-light hover:bg-steam-blue focus:outline-none focus-visible:ring-2 focus-visible:ring-steam-accent"
        >
            <div className="flex items-center gap-2">
                {icon}
                <h4 className="text-sm font-semibold text-steam-text">{title}</h4>
            </div>
            <ChevronDown className={`h-5 w-5 text-steam-text-muted transform transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>
        {isOpen && (
            <div className="p-4 border-t border-steam-blue bg-steam-blue-dark">
                {children}
            </div>
        )}
    </div>
);

// Item de métrica individual
export const MetricItem = ({ label, value, icon }) => (
    <div className="flex items-start justify-between text-sm py-1.5">
        <div className="flex items-center gap-2 text-steam-text-muted">
            {icon}
            <span>{label}</span>
        </div>
        <span className="font-semibold text-steam-text">{value}</span>
    </div>
);

// Campo de información de solo lectura con icono
export const InfoField = ({ label, value, icon, isBranch = false }) => (
    <div>
        <label className="block text-xs font-semibold text-steam-text mb-1">{label}</label>
        <div className="flex items-center gap-2 p-2 bg-steam-blue rounded-lg">
            {icon}
            {isBranch ? (
                <span className="font-mono text-xs bg-steam-blue-light text-steam-text rounded px-2 py-0.5">{value}</span>
            ) : (
                <span className="text-sm text-steam-text">{value}</span>
            )}
        </div>
    </div>
);

// Campo de texto editable
export const EditableTextField = ({ label, value }) => (
    <div>
        <label htmlFor="pr_title" className="block text-xs font-semibold text-gray-700 mb-1">{label}</label>
        <input
            id="pr_title"
            type="text"
            defaultValue={value}
            className="block w-full rounded-md border-steam-blue shadow-sm focus:border-steam-accent focus:ring-1 focus:ring-steam-accent text-sm bg-steam-blue-dark text-steam-text"
        />
    </div>
);

// Campo de texto de solo lectura
export const ReadOnlyTextField = ({ label, value }) => (
    <div>
        <label className="block text-xs font-semibold text-steam-text mb-1">{label}</label>
        <div className="prose prose-sm max-w-none p-3 bg-steam-blue rounded-lg border border-steam-blue-light">
            <p className="text-steam-text">{value}</p>
        </div>
    </div>
);

// Campo checkbox
export const CheckboxField = ({ label, checked, onChange }) => (
    <label className="flex items-center space-x-3 cursor-pointer">
        <input
            type="checkbox"
            checked={checked}
            onChange={onChange}
            className="h-4 w-4 rounded border-steam-blue text-steam-accent focus:ring-steam-accent"
        />
        <span className="text-sm text-steam-text">{label}</span>
    </label>
);
