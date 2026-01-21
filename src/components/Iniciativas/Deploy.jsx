import React from "react";
export default function Deployment({ onVerticalTabChange }) {
    React.useEffect(() => {
        if (onVerticalTabChange) {
            onVerticalTabChange(null);
        }
    }, [onVerticalTabChange]);
    
    return <div className="p-4"><h3>Despliegue</h3></div>;
}