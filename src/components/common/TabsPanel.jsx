export default function TabsPanel({ activeTab, componentMap, onVerticalTabChange, className = 'flex-1 overflow-auto bg-steam-blue-dark' }) {
    const Component = componentMap[activeTab] || componentMap.default;
    
    return (
        <main className={className}>
            {Component && <Component onVerticalTabChange={onVerticalTabChange} />}
        </main>
    );
}
