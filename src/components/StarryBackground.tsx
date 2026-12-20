import { useEffect, useState } from "react";

const StarryBackground = () => {
    return (
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
            <div className="absolute inset-0 z-0 opacity-60"
                style={{
                    backgroundImage: `
                        linear-gradient(to right, rgba(197, 155, 87, 0.14) 1px, transparent 1px),
                        linear-gradient(to bottom, rgba(197, 155, 87, 0.14) 1px, transparent 1px),
                        radial-gradient(2px 2px at 15% 22%, rgba(37, 211, 102, 0.65) 2px, transparent 0),
                        radial-gradient(2.5px 2.5px at 78% 35%, rgba(197, 155, 87, 0.65) 2px, transparent 0)
                    `,
                    backgroundSize: '48px 48px, 48px 48px, 420px 420px, 420px 420px'
                }}
            />
        </div>
    );
};

export default StarryBackground;
