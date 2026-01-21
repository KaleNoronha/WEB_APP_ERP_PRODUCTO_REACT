import React from 'react';

const Dashboard = ({ onVerticalTabChange }) => {
    return (
        <div className="p-4 min-h-screen flex items-center justify-center bg-steam-blue-dark">
            <div className="text-center">
                <h1 className="text-4xl font-bold text-steam-text mb-4">Próximamente</h1>
                <p className="text-xl text-steam-text-muted mb-8">Estamos trabajando en algo increíble.</p>
                <div className="inline-block px-6 py-3 bg-steam-accent text-steam-blue-dark font-semibold rounded-lg shadow-md hover:bg-steam-accent-dark transition duration-300">
                    Mantente atento
                </div>
            </div>
        </div>);
};

export default Dashboard;