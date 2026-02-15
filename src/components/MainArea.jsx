import React, { useState, useRef } from 'react';

const MainArea = ({ cookies, productionAuto, multiplier, addCookie }) => {
    const [particles, setParticles] = useState([]);
    const particleIdCounter = useRef(0);

    const handleClick = (e) => {
        addCookie();

        const id = particleIdCounter.current++;
        const x = e.clientX;
        const y = e.clientY;
        const value = (1 * multiplier).toFixed(1);

        const newParticle = { id, x, y, value };

        setParticles(prev => [...prev, newParticle]);

        setTimeout(() => {
            setParticles(prev => prev.filter(p => p.id !== id));
        }, 1000);
    };

    return (
        <div className="left-column">
            <div className="bakery-name-container">
                <div className="bakery-name">Le Tabac de Louis</div>
            </div>

            <div className="big-cookie-container">
                <button
                    className="big-cookie"
                    onClick={handleClick}
                    title="Cliquez pour fumer une clope !"
                    style={{
                        backgroundImage: "url('/clope.png')",
                        transform: 'rotate(-45deg)',
                    }}
                ></button>
            </div>

            <div className="smoke-effect"></div>

            {particles.map(p => (
                <div
                    key={p.id}
                    className="click-effect"
                    style={{
                        left: p.x,
                        top: p.y,
                        color: '#ddd',
                        textShadow: '0 0 5px #555'
                    }}
                >
                    +{p.value} 🚬
                </div>
            ))}

        </div>
    );
};

export default MainArea;
