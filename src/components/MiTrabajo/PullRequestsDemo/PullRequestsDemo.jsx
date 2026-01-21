import React, { useState, useEffect } from 'react';
import { 
    GitMerge, Link, User, Clock, CheckCircle2, XCircle, UploadCloud, 
    Calendar, GitCommit, FileText, MessageSquare, RefreshCw, ListTodo 
} from 'lucide-react';

import { prData, checkLabels } from './data';
import { 
    FormSection, AccordionSection, MetricItem, InfoField, 
    EditableTextField, ReadOnlyTextField, CheckboxField 
} from './shared';
import ReviewerSelector from './ReviewerSelector';

const PullRequestsDemo = () => {
    const [checklist, setChecklist] = useState({
        unit: false,
        integration: false,
        manual: false,
    });
    const [solutionProposal, setSolutionProposal] = useState('');
    const [repoSlug, setRepoSlug] = useState('');
    const [branches, setBranches] = useState([]);
    const [sourceBranch, setSourceBranch] = useState('');
    const [targetBranch, setTargetBranch] = useState('');
    const [loadingBranches, setLoadingBranches] = useState(false);
    const [members, setMembers] = useState([]);
    const [selectedReviewers, setSelectedReviewers] = useState([]);
    const [loadingMembers, setLoadingMembers] = useState(false);
    const [openMetric, setOpenMetric] = useState('time');

    const handleChecklistChange = (key) => {
        setChecklist(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const fetchBranches = async (repositoryName) => {
        if (!repositoryName.trim()) {
            setBranches([]);
            return;
        }
        setLoadingBranches(true);
        try {
            // const result = await invoke('getBranches', { repositoryName });
            // if (result.success && result.branches) {
            //     setBranches(result.branches);
            // } else {
            //     setBranches([]);
            // }
            setBranches([]);
        } catch (error) {
            console.error('Error fetching branches:', error);
            setBranches([]);
        } finally {
            setLoadingBranches(false);
        }
    };

    const fetchMembers = async () => {
        setLoadingMembers(true);
        try {
            // const result = await invoke('getWorkspaceMembers', { workspace: 'paymex', pageSize: 100 });
            // if (result.success && result.members) {
            //     setMembers(result.members);
            // } else {
            //     setMembers([]);
            // }
            setMembers([]);
        } catch (error) {
            console.error('Error fetching members:', error);
            setMembers([]);
        } finally {
            setLoadingMembers(false);
        }
    };

    const fetchUserRole = async (accountId) => {
        if (!accountId) return null;
        try {
            // const result = await invoke('getUserRole', { accountId });
            // return result.success ? result.role : null;
            return null;
        } catch (error) {
            console.error('Error fetching user role:', error);
            return null;
        }
    };

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            fetchBranches(repoSlug);
        }, 500);
        return () => clearTimeout(timeoutId);
    }, [repoSlug]);

    useEffect(() => {
        fetchMembers();
    }, []);

    const isCreateButtonEnabled = checklist.unit && checklist.integration && checklist.manual && solutionProposal.trim() !== '';
    const allChecksCompleted = checklist.unit && checklist.integration && checklist.manual;
    const pendingChecks = Object.keys(checklist).filter(key => !checklist[key]);

    return (
        <div className="bg-steam-blue-dark min-h-screen p-4 sm:p-6 lg:p-8" style={{ fontFamily: 'sans-serif' }}>
            <div className="mx-auto">
                <div className="mb-6">
                    <div className="flex items-center gap-3">
                        <GitMerge className="h-8 w-8 text-steam-accent"/>
                        <h1 className="text-2xl font-bold text-steam-text">Crear Pull Request</h1>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* --- COLUMNA IZQUIERDA (66%) --- */}
                    <div className="lg:col-span-2 space-y-6">
                        <FormSection title="1. Encabezado y Contexto">
                            <div>
                                <label htmlFor="repo_slug" className="block text-xs font-semibold text-steam-text mb-1">Slug del Repositorio</label>
                                <input
                                    id="repo_slug"
                                    type="text"
                                    placeholder="ej: q-delivery-webfront-mvp"
                                    className="block w-full rounded-md border-steam-blue-light bg-steam-blue text-steam-text shadow-sm focus:border-steam-accent focus:ring-1 focus:ring-steam-accent text-sm placeholder:text-steam-text-muted"
                                    value={repoSlug}
                                    onChange={(e) => setRepoSlug(e.target.value)}
                                />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="md:col-span-1 space-y-4">
                                    <EditableTextField label="Título del Pull Request" value={prData.title} />
                                    <InfoField label="Autor" value={prData.author} icon={<User className="h-4 w-4 text-gray-500"/>} />
                                </div>
                                <div className="md:col-span-1 space-y-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-steam-text mb-1">Estado</label>
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
                                            {prData.status}
                                        </span>
                                    </div>
                                    <div className="flex flex-col gap-2 bg-steam-blue-light p-3 rounded-lg border border-steam-blue">
                                        <div>
                                            <label className="block text-xs font-semibold text-steam-text mb-1">Desde Rama (Source)</label>
                                            <select
                                                value={sourceBranch}
                                                onChange={(e) => setSourceBranch(e.target.value)}
                                                disabled={loadingBranches || branches.length === 0}
                                                className="block w-full rounded-md border-steam-blue-light bg-steam-blue text-steam-text shadow-sm focus:border-steam-accent focus:ring-1 focus:ring-steam-accent text-sm disabled:bg-steam-blue-dark disabled:cursor-not-allowed"
                                            >
                                                <option value="">{loadingBranches ? 'Cargando...' : branches.length === 0 ? 'Ingresa un repositorio' : 'Selecciona una rama'}</option>
                                                {branches.map(branch => (
                                                    <option key={branch.name} value={branch.name}>{branch.name}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-semibold text-steam-text mb-1">Hacia Rama (Target)</label>
                                            <select
                                                value={targetBranch}
                                                onChange={(e) => setTargetBranch(e.target.value)}
                                                disabled={loadingBranches || branches.length === 0}
                                                className="block w-full rounded-md border-steam-blue-light bg-steam-blue text-steam-text shadow-sm focus:border-steam-accent focus:ring-1 focus:ring-steam-accent text-sm disabled:bg-steam-blue-dark disabled:cursor-not-allowed"
                                            >
                                                <option value="">{loadingBranches ? 'Cargando...' : branches.length === 0 ? 'Ingresa un repositorio' : 'Selecciona una rama'}</option>
                                                {branches.map(branch => (
                                                    <option key={branch.name} value={branch.name}>{branch.name}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                </div>
                                <div className="md:col-span-1">
                                    <ReviewerSelector 
                                        members={members}
                                        selectedReviewers={selectedReviewers}
                                        setSelectedReviewers={setSelectedReviewers}
                                        loadingMembers={loadingMembers}
                                        fetchUserRole={fetchUserRole}
                                    />
                                </div>
                            </div>
                        </FormSection>

                        <FormSection title="2. Información del Trabajo">
                            <div>
                                <label className="block text-xs font-semibold text-steam-text mb-1">Enlace al Ticket de Jira</label>
                                <a href={prData.jiraLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-steam-accent hover:text-steam-accent-light hover:underline">
                                    <Link className="h-4 w-4"/>
                                    {prData.jiraTicket}
                                </a>
                            </div>
                            <ReadOnlyTextField label="Descripción del Problema" value={prData.problemDescription} />
                            <div>
                                <label htmlFor="solution_proposal" className="block text-xs font-semibold text-steam-text mb-1">Solución Propuesta</label>
                                <textarea
                                    id="solution_proposal"
                                    rows="5"
                                    placeholder="Explica aquí los cambios técnicos realizados..."
                                    className="block w-full rounded-md border-steam-blue-light bg-steam-blue text-steam-text shadow-sm focus:border-steam-accent focus:ring-1 focus:ring-steam-accent text-sm placeholder:text-steam-text-muted"
                                    value={solutionProposal}
                                    onChange={(e) => setSolutionProposal(e.target.value)}
                                ></textarea>
                            </div>
                            <div>
                                <h4 className="text-sm font-semibold text-steam-text mb-2">Checklist de Pruebas del Autor</h4>
                                <div className="space-y-2">
                                    <CheckboxField label={checkLabels.unit} checked={checklist.unit} onChange={() => handleChecklistChange('unit')} />
                                    <CheckboxField label={checkLabels.integration} checked={checklist.integration} onChange={() => handleChecklistChange('integration')} />
                                    <CheckboxField label={checkLabels.manual} checked={checklist.manual} onChange={() => handleChecklistChange('manual')} />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-steam-text mb-1">Evidencia Visual (si aplica)</label>
                                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-steam-blue-light border-dashed rounded-md bg-steam-blue">
                                    <div className="space-y-1 text-center">
                                        <UploadCloud className="mx-auto h-12 w-12 text-steam-text-muted" />
                                        <div className="flex text-sm text-steam-text">
                                            <label htmlFor="file-upload" className="relative cursor-pointer bg-steam-blue-light rounded-md font-medium text-steam-accent hover:text-steam-accent-light focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-steam-accent px-2">
                                                <span>Sube un archivo</span>
                                                <input id="file-upload" name="file-upload" type="file" className="sr-only" multiple />
                                            </label>
                                            <p className="pl-1">o arrastra y suelta</p>
                                        </div>
                                        <p className="text-xs text-steam-text-muted">PNG, JPG, GIF hasta 10MB</p>
                                    </div>
                                </div>
                            </div>
                        </FormSection>
                    </div>

                    {/* --- COLUMNA DERECHA (33%) --- */}
                    <div className="space-y-6">
                        <div className="bg-steam-blue-light p-6 rounded-xl shadow-sm border border-steam-blue">
                            <h3 className="text-lg font-bold text-steam-text mb-4">4. Métricas Detalladas</h3>
                            <div className="space-y-2">
                                <AccordionSection title="Métricas de Tiempo" id="time" isOpen={openMetric === 'time'} onClick={setOpenMetric} icon={<Clock className="h-4 w-4 text-gray-500"/>}>
                                    <MetricItem label="Creación de Rama" value={prData.metrics.time.branchCreation} icon={<Calendar className="h-4 w-4 text-gray-400"/>} />
                                    <MetricItem label="Creación de PR" value={prData.metrics.time.prCreation} icon={<Calendar className="h-4 w-4 text-gray-400"/>} />
                                    <MetricItem label="Primera Revisión" value={prData.metrics.time.firstReview} icon={<Calendar className="h-4 w-4 text-gray-400"/>} />
                                    <MetricItem label="Fusión (Merge)" value={prData.metrics.time.merge || 'N/A'} icon={<Calendar className="h-4 w-4 text-gray-400"/>} />
                                    <div className="my-2 border-t border-dashed"></div>
                                    <MetricItem label="Tiempo de Desarrollo" value={prData.metrics.time.timeToOpen} icon={<Clock className="h-4 w-4 text-gray-400"/>} />
                                    <MetricItem label="Tiempo de Revisión" value={prData.metrics.time.reviewLag} icon={<Clock className="h-4 w-4 text-gray-400"/>} />
                                    <MetricItem label="Tiempo Total del PR" value={prData.metrics.time.leadTime} icon={<Clock className="h-4 w-4 text-gray-400"/>} />
                                </AccordionSection>
                                <AccordionSection title="Métricas de Volumen" id="volume" isOpen={openMetric === 'volume'} onClick={setOpenMetric} icon={<FileText className="h-4 w-4 text-gray-500"/>}>
                                    <MetricItem label="Cantidad de Commits" value={prData.metrics.volume.commits} icon={<GitCommit className="h-4 w-4 text-gray-400"/>} />
                                    <MetricItem label="Archivos Modificados" value={prData.metrics.volume.filesChanged} icon={<FileText className="h-4 w-4 text-gray-400"/>} />
                                    <div className="flex items-start justify-between text-sm py-1.5">
                                        <div className="flex items-center gap-2 text-gray-600">
                                            <FileText className="h-4 w-4 text-gray-400"/>
                                            <span>Líneas Modificadas</span>
                                        </div>
                                        <div className="font-semibold text-right">
                                            <span className="text-green-600">+{prData.metrics.volume.linesAdded}</span> / <span className="text-red-600">-{prData.metrics.volume.linesDeleted}</span>
                                        </div>
                                    </div>
                                </AccordionSection>
                                <AccordionSection title="Métricas de Calidad" id="quality" isOpen={openMetric === 'quality'} onClick={setOpenMetric} icon={<CheckCircle2 className="h-4 w-4 text-gray-500"/>}>
                                    <MetricItem label="Comentarios" value={prData.metrics.quality.comments} icon={<MessageSquare className="h-4 w-4 text-gray-400"/>} />
                                    <MetricItem label="Ciclos de Revisión" value={prData.metrics.quality.reviewCycles} icon={<RefreshCw className="h-4 w-4 text-gray-400"/>} />
                                    <MetricItem label="Solicitudes de Cambio" value={prData.metrics.quality.changeRequests} icon={<XCircle className="h-4 w-4 text-gray-400"/>} />
                                </AccordionSection>
                            </div>
                        </div>
                        
                        <FormSection title="Estado de Checks Automáticos">
                            {allChecksCompleted ? (
                                <div className={`flex items-center gap-3 p-3 rounded-lg ${
                                    prData.ciStatus === 'SUCCESS' ? 'bg-green-100' :
                                    prData.ciStatus === 'PENDING' ? 'bg-yellow-100' : 'bg-red-100'
                                }`}>
                                    {prData.ciStatus === 'SUCCESS' && <CheckCircle2 className="h-5 w-5 text-green-800"/>}
                                    {prData.ciStatus === 'PENDING' && <Clock className="h-5 w-5 text-yellow-800"/>}
                                    {prData.ciStatus === 'FAILED' && <XCircle className="h-5 w-5 text-red-600"/>}
                                    <span className={`text-sm font-semibold ${
                                        prData.ciStatus === 'SUCCESS' ? 'text-green-800' :
                                        prData.ciStatus === 'PENDING' ? 'text-yellow-800' : 'text-red-600'
                                    }`}>
                                        {
                                            prData.ciStatus === 'SUCCESS' ? '¡Checks superados con éxito!' :
                                            prData.ciStatus === 'PENDING' ? 'Build y Pruebas en progreso...' :
                                            'Fallaron las pruebas unitarias.'
                                        }
                                    </span>
                                </div>
                            ) : (
                                <div>
                                    <div className="flex items-center gap-2 text-sm text-steam-text font-semibold mb-2">
                                        <ListTodo className="h-5 w-5"/>
                                        <span>Pendiente de completar el checklist:</span>
                                    </div>
                                    <ul className="list-disc list-inside text-sm text-steam-text-muted space-y-1">
                                        {pendingChecks.map(key => (
                                            <li key={key}>{checkLabels[key]}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </FormSection>

                        <div className="pt-2">
                            <button
                                type="button"
                                disabled={!isCreateButtonEnabled}
                                className="w-full inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-semibold rounded-lg shadow-sm text-white bg-steam-accent hover:bg-steam-accent-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-steam-accent disabled:bg-steam-blue disabled:cursor-not-allowed disabled:text-steam-text-muted transition-colors"
                            >
                                Crear Pull Request
                            </button>
                            {!isCreateButtonEnabled && (
                                <p className="text-xs text-center text-steam-text-muted mt-2">
                                    Completa la "Solución Propuesta" y marca el checklist para continuar.
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PullRequestsDemo;
