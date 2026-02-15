import React from 'react';
import { UPGRADES } from '../data/gameData';

const SidebarRight = ({ cookies, totalCookies, upgradeCounts, buyUpgrade, buyMultiplier, multiplier }) => {
    const multiplierCost = Math.floor(100 * Math.pow(2, multiplier - 1));

    return (
        <div className="right-column">
            <div className="store-header">
                Bureau de Tabac
            </div>

            <div className="store-content">
                <div className="store-section-title">Matos</div>

                <div
                    className={`product-item ${cookies < multiplierCost ? 'disabled' : ''}`}
                    onClick={buyMultiplier}
                >
                    <div className="product-icon">💨</div>
                    <div className="product-info">
                        <div className="product-name">Boost Fumée</div>
                        <div className={`product-price ${cookies < multiplierCost ? 'disabled' : ''}`}>
                            {multiplierCost}
                        </div>
                    </div>
                    <div className="product-owned">
                        <span>x{multiplier.toFixed(1)}</span>
                    </div>
                </div>

                <div className="store-section-title">Fournisseurs</div>

                {UPGRADES.map((upgrade, index) => {
                    const count = upgradeCounts[upgrade.id] || 0;
                    const cost = Math.floor(upgrade.baseCost * Math.pow(1.15, count));
                    const canAfford = cookies >= cost;

                    const prevOwned = index > 0 ? (upgradeCounts[UPGRADES[index - 1].id] > 0) : true;
                    const isRichEnoughToKnow = totalCookies >= (upgrade.baseCost * 0.1);

                    const isVisible = index < 2 || prevOwned || isRichEnoughToKnow;
                    if (!isVisible) return null;

                    const isRevealed = count > 0 || totalCookies >= (upgrade.baseCost * 0.25);

                    if (!isRevealed) {
                        return (
                            <div key={upgrade.id} className="product-item mystery">
                                <div className="product-icon">❓</div>
                                <div className="product-info">
                                    <div className="product-name">???</div>
                                    <div className="product-price">Coût : {cost}</div>
                                </div>
                            </div>
                        );
                    }

                    return (
                        <div
                            key={upgrade.id}
                            className={`product-item ${canAfford ? '' : 'disabled'}`}
                            onClick={() => buyUpgrade(upgrade.id)}
                            title={`${upgrade.name} : ${upgrade.description} (+${upgrade.productionConfig}/s)`}
                        >
                            <div className="product-icon">{upgrade.icon}</div>
                            <div className="product-info">
                                <div className="product-name">{upgrade.name}</div>
                                <div className={`product-price ${canAfford ? '' : 'disabled'}`}>
                                    {cost}
                                </div>
                            </div>
                            <div className="product-owned">{count}</div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default SidebarRight;
