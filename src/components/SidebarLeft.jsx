import React, { useState, useEffect } from 'react';

const SidebarLeft = ({
    user, setUser, isAdmin, setIsAdmin,
    addBulkCookies,
    cookies, setCookies, productionAuto, multiplier,
    totalCookies, clicks, startTime,
    upgradeCounts
}) => {
    const [leaderboard, setLeaderboard] = useState([]);
    const [potentialUser, setPotentialUser] = useState(user);
    const [showMenu, setShowMenu] = useState(false);

    useEffect(() => {
        const keys = Object.keys(localStorage);
        const scores = keys
            .filter(k => k.startsWith('cookieClicker_save_'))
            .map(k => {
                try {
                    const data = JSON.parse(localStorage.getItem(k));
                    const name = k.replace('cookieClicker_save_', '');
                    return { name, cookies: data.totalCookies || 0 };
                } catch (e) {
                    return null;
                }
            })
            .filter(Boolean)
            .sort((a, b) => b.cookies - a.cookies)
            .slice(0, 5);

        setLeaderboard(scores);
    }, [totalCookies]);

    const handleUserChange = () => {
        if (potentialUser.trim()) {
            setUser(potentialUser);
        }
    };

    const handleReset = () => {
        if (window.confirm("Voulez-vous vraiment jeter toutes vos clopes ? (RESET)")) {
            localStorage.removeItem(`cookieClicker_save_${user}`);
            window.location.reload();
        }
    };

    const handleCheat = () => {
        addBulkCookies(1000);
    };

    return (
        <div className="middle-column">
            <div className="top-bar-menu">
                <span className="menu-link" onClick={() => setShowMenu(!showMenu)}>Options</span>
                <span className="menu-link" onClick={() => setShowMenu(!showMenu)}>Stats</span>
                <span className="menu-link" onClick={() => setShowMenu(!showMenu)}>Infos</span>
            </div>

            <div className="header-stats">
                <div className="cookies-count-display">
                    {Math.floor(cookies)} <span className="cookies-unit">clopes</span>
                </div>
                <div className="cookies-per-second">
                    par seconde : {(productionAuto * multiplier).toFixed(1)}
                </div>
            </div>

            <div className="buildings-display-area">
                {showMenu ? (
                    <div className="admin-panel-container">
                        <h3 className="menu-title">Menu Fumeur</h3>
                        <div className="user-panel">
                            <label>Fumeur : </label>
                            <input
                                className="user-input"
                                value={potentialUser}
                                onChange={(e) => setPotentialUser(e.target.value)}
                            />
                            <button onClick={handleUserChange} className="btn-standard">OK</button>

                            <div style={{ marginTop: 10 }}>
                                <label>
                                    <input type="checkbox" checked={isAdmin} onChange={(e) => setIsAdmin(e.target.checked)} />
                                    Mode Dealer (Admin)
                                </label>
                            </div>
                            {isAdmin && (
                                <div style={{ marginTop: 5 }}>
                                    <button onClick={handleReset} className="btn-admin-red">Arrêter de fumer</button>
                                    <button onClick={handleCheat} className="btn-admin-green">+1 cartouche</button>
                                </div>
                            )}
                        </div>

                        <div className="stats-list">
                            <p>Total Fumé : {Math.floor(totalCookies)}</p>
                            <p>Taffes tirées : {clicks}</p>
                            <p>Nicotine Multiplier : x{multiplier.toFixed(1)}</p>
                        </div>

                        <h4 style={{ marginTop: 15, borderBottom: '1px solid #666' }}>Gros Fumeurs</h4>
                        <ul className="leaderboard-list">
                            {leaderboard.map((p, i) => (
                                <li key={i}>#{i + 1} {p.name}: {Math.floor(p.cookies)} 🚬</li>
                            ))}
                        </ul>
                    </div>
                ) : (
                    <div className="empty-state">
                        {Object.keys(upgradeCounts).length === 0 && <p>Achetez des trucs pour fumer plus...</p>}

                        <div className="buildings-grid">
                            {Object.entries(upgradeCounts).map(([id, count]) => {
                                if (count === 0) return null;
                                return (
                                    <div key={id} className="building-card">
                                        Item #{id} <br />
                                        <span className="building-count">x{count}</span>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                )}
            </div>

        </div>
    );
};

export default SidebarLeft;
