import React, { useState, useEffect } from 'react';
import { useGameEngine } from './hooks/useGameEngine';
import SidebarLeft from './components/SidebarLeft';
import SidebarRight from './components/SidebarRight';
import MainArea from './components/MainArea';
import { ACHIEVEMENTS } from './data/gameData';
import './App.css';

function App() {
  const engine = useGameEngine();
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const newUnlocks = [];

    ACHIEVEMENTS.forEach(ach => {
      if (!engine.unlockedAchievements.includes(ach.id)) {
        if (ach.condition(engine.totalCookies)) {
          newUnlocks.push(ach);
        }
      }
    });

    if (newUnlocks.length > 0) {
      const newIds = newUnlocks.map(u => u.id);
      engine.setUnlockedAchievements(prev => [...prev, ...newIds]);

      newUnlocks.forEach(ach => {
        const id = Date.now() + Math.random();
        setToasts(prev => [...prev, { id, message: `🏆 Succès : ${ach.name}!` }]);

        setTimeout(() => {
          setToasts(prev => prev.filter(t => t.id !== id));
        }, 3000);
      });
    }
  }, [engine.totalCookies, engine.unlockedAchievements, engine.setUnlockedAchievements]);

  return (
    <div className="app-container">
      <MainArea
        cookies={engine.cookies}
        productionAuto={engine.productionAuto}
        multiplier={engine.multiplier}
        addCookie={engine.addCookie}
      />

      <SidebarLeft
        user={engine.user}
        setUser={engine.setUser}
        isAdmin={engine.isAdmin}
        setIsAdmin={engine.setIsAdmin}
        addBulkCookies={engine.addBulkCookies}
        cookies={engine.cookies}
        setCookies={engine.setCookies}
        productionAuto={engine.productionAuto}
        multiplier={engine.multiplier}
        totalCookies={engine.totalCookies}
        clicks={engine.clicks}
        startTime={engine.startTime}
        upgradeCounts={engine.upgradeCounts}
      />

      <SidebarRight
        cookies={engine.cookies}
        totalCookies={engine.totalCookies}
        upgradeCounts={engine.upgradeCounts}
        buyUpgrade={engine.buyUpgrade}
        buyMultiplier={engine.buyMultiplier}
        multiplier={engine.multiplier}
      />

      <div className="toast-container">
        {toasts.map(t => (
          <div key={t.id} className="toast">
            {t.message}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
