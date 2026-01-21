import React from "react";

export default function Planning({ onVerticalTabChange }) {
    React.useEffect(() => {
        if (onVerticalTabChange) {
            onVerticalTabChange(null);
        }
    }, [onVerticalTabChange]);
    
    return <div className="p-4"><h3>Planificación</h3></div>;
}