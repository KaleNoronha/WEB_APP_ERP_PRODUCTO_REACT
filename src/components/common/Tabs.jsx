import { ChevronLeft, ChevronRight } from 'lucide-react';
import useScrollNavigation from '../../Hooks/useScrollNavigation';

export default function Tabs({ tabs, activeTab, setActiveTab, className = '' }) {
    const { canScrollLeft, canScrollRight, scrollContainerRef, handleScroll } = useScrollNavigation([tabs]);

    return (
        <div className={`bg-steam-blue font-sans w-full ${className}`}>
            <div className="relative group">
                <button
                    onClick={() => handleScroll('left')}
                    className={`absolute left-0 top-0 bottom-0 z-10 flex items-center px-2 bg-linear-to-r from-steam-blue to-transparent transition-opacity duration-300
                        ${canScrollLeft ? 'opacity-0 group-hover:opacity-100' : 'opacity-0 pointer-events-none'}
                    `}
                >
                    <ChevronLeft className="h-6 w-6 text-steam-text bg-steam-blue-light rounded-full shadow-md" />
                </button>

                <div ref={scrollContainerRef} className="overflow-x-auto scrollbar-hide">
                    <style>{`
                        .scrollbar-hide::-webkit-scrollbar { display: none; }
                        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
                    `}</style>

                    <nav className="flex px-2 font-sans w-full" aria-label="Tabs">
                        {tabs.map((tab) => {
                            const Icon = tab.icon;
                            const isActive = activeTab === tab.id;

                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`
                                        flex items-center py-3 px-4 border-b-2 rounded-t-md shrink-0
                                        font-medium text-sm transition-colors duration-200 ease-in-out
                                        ${isActive
                                            ? 'border-steam-accent text-steam-accent'
                                            : 'border-transparent text-steam-text-muted hover:bg-steam-blue-light hover:text-steam-accent-light'
                                        }
                                    `}
                                    aria-current={isActive ? 'page' : undefined}
                                >
                                    <Icon className={`mr-2 h-5 w-5 ${isActive ? 'text-steam-accent' : 'text-steam-text-muted'}`} />
                                    {tab.label}
                                </button>
                            );
                        })}
                    </nav>
                </div>

                <button
                    onClick={() => handleScroll('right')}
                    className={`absolute right-0 top-0 bottom-0 z-10 flex items-center px-2 bg-linear-to-l from-steam-blue to-transparent transition-opacity duration-300
                        ${canScrollRight ? 'opacity-0 group-hover:opacity-100' : 'opacity-0 pointer-events-none'}
                    `}
                >
                    <ChevronRight className="h-6 w-6 text-steam-text bg-steam-blue-light rounded-full shadow-md" />
                </button>
            </div>
        </div>
    );
}
