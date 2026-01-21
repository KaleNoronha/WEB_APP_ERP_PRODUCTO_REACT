import React, { useState, useEffect } from 'react';
import { TriangleAlert, ChevronDown, ChevronUp } from 'lucide-react';
// import { invoke, router } from '@forge/bridge';

const PriorityAlertBanner = ({ title }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [pendingCount, setPendingCount] = useState(3);
    const [alerts, setAlerts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [userClosed, setUserClosed] = useState(false);

    const fetchPriorityTickets = async () => {
        try {
            setLoading(true);
            const result = await invoke('getMyWorkTasks', {
                jql: 'issuekey IN (GRQ-22125, GRQ-22124, GRQ-22047)',
                fields: ['summary', 'key']
            });
            
            if (result.success && result.tasks) {
                const formattedAlerts = result.tasks.map(task => ({
                    id: task.id,
                    text: task.title
                }));
                setAlerts(formattedAlerts);
                setPendingCount(Math.min(formattedAlerts.length, 8));
            } else {
                const fallbackAlerts = [
                    { id: 'GRQ-22125', text: 'Ticket prioritario de soporte crítico 1' },
                    { id: 'GRQ-22124', text: 'Ticket prioritario de soporte crítico 2' },
                    { id: 'GRQ-22047', text: 'Ticket prioritario de soporte crítico 3' }
                ];
                setAlerts(fallbackAlerts);
                setPendingCount(3);
            }
        } catch (error) {
            console.error('Error fetching priority tickets:', error);
            const fallbackAlerts = [
                { id: 'GRQ-22125', text: 'Ticket prioritario de prueba 1' },
                { id: 'GRQ-22124', text: 'Ticket prioritario de prueba 2' },
                { id: 'GRQ-22047', text: 'Ticket prioritario de prueba 3' }
            ];
            setAlerts(fallbackAlerts);
            setPendingCount(3);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPriorityTickets();
    }, []);

    useEffect(() => {
        const autoOpenTimer = setTimeout(() => {
            if (!isOpen && !loading && !userClosed) setIsOpen(true);
        }, 3000);
        return () => clearTimeout(autoOpenTimer);
    }, [isOpen, loading, userClosed]);

    const toggle = () => {
        setIsOpen(prev => {
            const newState = !prev;
            if (!newState) setUserClosed(true); // Si se cierra, marcar como cerrado por usuario
            return newState;
        });
    };
    const handleIncrease = () => setPendingCount(prev => Math.min(prev + 1, alerts.length));
    const handleDecrease = () => setPendingCount(prev => Math.max(prev - 1, 1));

    return (
        <div className="fixed top-2 left-0 right-0 w-full flex justify-center z-40">
            <div className="w-11/12 max-w-7xl">
                <div className={`
                    relative text-white rounded-lg shadow-lg
                    ${isOpen ? "bg-red-600 pb-2 animate-double-bounce-in" : "bg-transparent pb-0"}
                `}>
                    <div className={`
                        transition-all duration-700 ease-in-out
                        ${isOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"}
                        overflow-hidden
                    `}>
                        <div className="p-3">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <TriangleAlert className="h-5 w-5" />
                                    <h3 className="font-semibold text-base">{title}</h3>
                                </div>
                                <div className="flex items-center gap-2">
                                    <button onClick={handleDecrease} className="p-1 text-white/70 hover:text-white">
                                        <ChevronDown size={14} />
                                    </button>
                                    <span className="bg-white/20 px-2 py-0.5 rounded text-sm font-medium">
                                        {loading ? 'Cargando...' : `${pendingCount} Pendientes`}
                                    </span>
                                    <button onClick={handleIncrease} className="p-1 text-white/70 hover:text-white">
                                        <ChevronUp size={14} />
                                    </button>
                                </div>
                            </div>
                            <div className="flex justify-center flex-wrap gap-2 mt-2">
                                {loading ? (
                                    <div className="bg-white/90 text-red-900 p-2 rounded text-xs font-medium">
                                        Cargando tickets prioritarios...
                                    </div>
                                ) : (
                                    alerts.slice(0, pendingCount).map(alert => (
                                        <div 
                                            key={alert.id} 
                                            className="bg-white/90 text-red-900 p-2 rounded text-xs font-medium truncate max-w-xs cursor-pointer hover:bg-white transition-colors relative group"
                                            onClick={() => router.open(`https://alignet.atlassian.net/browse/${alert.id}`)}
                                            title={alert.text}
                                        >
                                            <span className="font-bold">{alert.id}:</span> {alert.text}
                                        </div>
                                    ))
                                )}
                            </div>
                            <div className="h-3" />
                        </div>
                    </div>

                    <button
                        onClick={toggle}
                        aria-label="Toggle banner"
                        className={`
                            absolute left-1/2 -translate-x-1/2 bottom-0 w-40 h-7 group
                            transition-transform duration-700 ease-in-out
                            ${isOpen ? "translate-y-2" : "translate-y-7"}
                        `}
                    >
                        <div className="w-full h-full bg-red-600 rounded-b-lg flex justify-center items-center transition-colors duration-300 group-hover:bg-red-700">
                            <ChevronUp className={`w-5 h-5 text-white transition-transform duration-300 ${isOpen ? "" : "rotate-180"}`} />
                        </div>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PriorityAlertBanner;