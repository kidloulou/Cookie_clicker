import { useState, useEffect, useMemo, useCallback } from 'react';
import { UPGRADES } from '../data/gameData';

const STORAGE_KEY_PREFIX = 'cookieClicker_save_';

export const useGameEngine = () => {
    const [user, setUser] = useState(() => localStorage.getItem('cookieClicker_lastUser') || 'Guest');
    const [isAdmin, setIsAdmin] = useState(false);

    const [cookies, setCookies] = useState(0);
    const [multiplier, setMultiplier] = useState(1);
    const [upgradeCounts, setUpgradeCounts] = useState({});
    const [totalCookies, setTotalCookies] = useState(0);
    const [unlockedAchievements, setUnlockedAchievements] = useState([]);
    const [clicks, setClicks] = useState(0);
    const [startTime, setStartTime] = useState(Date.now());
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem(`${STORAGE_KEY_PREFIX}${user}`);
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                setCookies(parsed.cookies || 0);
                setMultiplier(parsed.multiplier || 1);
                setUpgradeCounts(parsed.upgradeCounts || {});
                setTotalCookies(parsed.totalCookies || 0);
                setUnlockedAchievements(parsed.unlockedAchievements || []);
                setClicks(parsed.clicks || 0);
                setStartTime(parsed.startTime || Date.now());
            } catch (e) {
                console.error("Save load error", e);
            }
        } else {
            setCookies(0);
            setMultiplier(1);
            setUpgradeCounts({});
            setTotalCookies(0);
            setUnlockedAchievements([]);
            setClicks(0);
            setStartTime(Date.now());
        }
        localStorage.setItem('cookieClicker_lastUser', user);
        setIsLoaded(true);
    }, [user]);

    useEffect(() => {
        if (!isLoaded) return;

        const data = {
            cookies,
            multiplier,
            upgradeCounts,
            totalCookies,
            unlockedAchievements,
            clicks,
            startTime
        };
        localStorage.setItem(`${STORAGE_KEY_PREFIX}${user}`, JSON.stringify(data));
    }, [cookies, multiplier, upgradeCounts, totalCookies, unlockedAchievements, clicks, startTime, user, isLoaded]);

    const productionAuto = useMemo(() => {
        let total = 0;
        Object.entries(upgradeCounts).forEach(([id, count]) => {
            const upgrade = UPGRADES.find(u => u.id === parseInt(id));
            if (upgrade) {
                total += upgrade.productionConfig * count;
            }
        });
        return total;
    }, [upgradeCounts]);

    useEffect(() => {
        if (productionAuto === 0) return;

        const interval = setInterval(() => {
            const gained = productionAuto * multiplier;

            setCookies(prev => {
                const next = prev + gained;
                return Math.max(0, next);
            });

            if (gained > 0) {
                setTotalCookies(prev => prev + gained);
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [productionAuto, multiplier]);

    const addCookie = useCallback(() => {
        const gained = 1 * multiplier;
        setCookies(prev => prev + gained);
        setTotalCookies(prev => prev + gained);
        setClicks(prev => prev + 1);
    }, [multiplier]);

    const buyUpgrade = useCallback((upgradeId) => {
        const upgrade = UPGRADES.find(u => u.id === upgradeId);
        if (!upgrade) return;

        const count = upgradeCounts[upgradeId] || 0;
        const cost = Math.floor(upgrade.baseCost * Math.pow(1.15, count));

        if (cookies >= cost) {
            setCookies(prev => prev - cost);
            setUpgradeCounts(prev => ({
                ...prev,
                [upgradeId]: count + 1
            }));
        }
    }, [cookies, upgradeCounts]);

    const buyMultiplier = useCallback(() => {
        const cost = Math.floor(100 * Math.pow(2, multiplier - 1));

        if (cookies >= cost) {
            setCookies(prev => prev - cost);
            setMultiplier(prev => prev + 1);
        }
    }, [cookies, multiplier]);

    const addBulkCookies = useCallback((amount) => {
        setCookies(prev => prev + amount);
    }, []);

    const resetGame = useCallback(() => {
        setCookies(0);
        setMultiplier(1);
        setUpgradeCounts({});

        setClicks(0);
        setStartTime(Date.now());
    }, []);

    return {
        user, setUser,
        isAdmin, setIsAdmin,
        cookies, setCookies,
        addBulkCookies,
        productionAuto,
        multiplier,
        upgradeCounts,
        totalCookies,
        unlockedAchievements, setUnlockedAchievements,
        clicks,
        startTime,
        addCookie,
        buyUpgrade,
        buyMultiplier,
        resetGame
    };
};
