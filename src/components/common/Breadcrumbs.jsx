import { ChevronRight } from 'lucide-react';

export default function Breadcrumbs({ mainTitle, subTitle, verticalTab }) {
    return (
        <>
            <style>{`
                @keyframes slide-in-x {
                    from { opacity: 0; transform: translateX(-5px); }
                    to { opacity: 1; transform: translateX(0); }
                }
                .animate-slide-x { animation: slide-in-x 0.4s ease-out; }
            `}</style>
            <header className="bg-steam-blue-dark p-4 h-10 mt-2 flex items-center">
                <nav className="flex items-center text-sm">
                    <span className="text-lg font-semibold text-steam-text">{mainTitle}</span>
                    {subTitle && (
                        <>
                            <ChevronRight className="h-5 w-5 text-steam-text-muted mx-2" />
                            <span className="text-steam-text-muted font-medium">{subTitle}</span>
                        </>
                    )}
                    {verticalTab && (
                        <>
                            <ChevronRight className="h-5 w-5 text-steam-text-muted mx-2" />
                            <span className="text-steam-accent font-medium animate-slide-x">{verticalTab}</span>
                        </>
                    )}
                </nav>
            </header>
        </>
    );
}
