import React, { useState, useRef, useMemo } from 'react';
import { XCircle } from 'lucide-react';

const ReviewerSelector = ({ 
    members, 
    selectedReviewers, 
    setSelectedReviewers, 
    loadingMembers,
    fetchUserRole 
}) => {
    const [localSearch, setLocalSearch] = useState('');
    const inputRef = useRef(null);
    
    const localFilteredMembers = useMemo(() => {
        if (!localSearch.trim()) return [];
        return members.filter(member => 
            member.displayName.toLowerCase().includes(localSearch.toLowerCase()) ||
            member.nickname.toLowerCase().includes(localSearch.toLowerCase())
        ).filter(member => !selectedReviewers.find(r => r.uuid === member.uuid));
    }, [localSearch, members, selectedReviewers]);
    
    const handleAddReviewer = async (member) => {
        console.log('Adding reviewer from local search:', member.displayName, 'with accountId:', member.accountId);
        const role = await fetchUserRole(member.accountId);
        setSelectedReviewers(prev => {
            if (!prev.find(r => r.uuid === member.uuid)) {
                return [...prev, { ...member, role }];
            }
            return prev;
        });
        setLocalSearch('');
    };

    const removeReviewer = (uuid) => {
        setSelectedReviewers(prev => prev.filter(r => r.uuid !== uuid));
    };
    
    return (
        <div>
            <label className="block text-xs font-semibold text-steam-text mb-1">Revisores</label>
            <div className="relative">
                <input
                    ref={inputRef}
                    type="text"
                    placeholder="Buscar revisores..."
                    value={localSearch}
                    onChange={(e) => setLocalSearch(e.target.value)}
                    className="block w-full rounded-md border-steam-blue-light bg-steam-blue text-steam-text shadow-sm focus:border-steam-accent focus:ring-1 focus:ring-steam-accent text-sm placeholder:text-steam-text-muted"
                />
                {localSearch.length > 0 && (
                    <div className="absolute z-10 w-full mt-1 bg-steam-blue-light border border-steam-blue rounded-md shadow-lg max-h-40 overflow-y-auto">
                        {loadingMembers ? (
                            <div className="p-2 text-sm text-steam-text-muted">Cargando...</div>
                        ) : localFilteredMembers.length > 0 ? (
                            localFilteredMembers.map(member => (
                                <div
                                    key={member.uuid}
                                    onClick={() => handleAddReviewer(member)}
                                    className="w-full text-left p-2 hover:bg-steam-blue flex items-center gap-2 cursor-pointer"
                                >
                                    <img 
                                        src={member.links.avatar || '/default-avatar.png'} 
                                        alt={member.displayName}
                                        className="w-6 h-6 rounded-full"
                                    />
                                    <div>
                                        <div className="text-sm font-medium text-steam-text">{member.displayName}</div>
                                        <div className="text-xs text-steam-text-muted">@{member.nickname}</div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="p-2 text-sm text-steam-text-muted">No se encontraron miembros</div>
                        )}
                    </div>
                )}
            </div>
            <div className="space-y-2 mt-2">
                {selectedReviewers.map(reviewer => (
                    <div key={reviewer.uuid} className="flex items-center justify-between p-2 bg-steam-blue rounded-lg">
                        <div className="flex items-center gap-2">
                            <img 
                                src={reviewer.links.avatar || '/default-avatar.png'} 
                                alt={reviewer.displayName}
                                className="w-6 h-6 rounded-full"
                            />
                            <div>
                                <p className="text-sm font-semibold text-steam-text">{reviewer.displayName}</p>
                                <p className="text-xs text-steam-text-muted">@{reviewer.nickname}</p>
                                {reviewer.role && (
                                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-steam-accent/20 text-steam-accent mt-1">
                                        {reviewer.role}
                                    </span>
                                )}
                            </div>
                        </div>
                        <button
                            onClick={() => removeReviewer(reviewer.uuid)}
                            className="text-red-400 hover:text-red-300"
                        >
                            <XCircle size={16} />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ReviewerSelector;
