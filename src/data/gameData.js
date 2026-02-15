export const UPGRADES = [
    {
        id: 1,
        name: "Rouleuse",
        baseCost: 15,
        productionConfig: 0.1,
        description: "Une petite machine pour rouler ses clopes soi-même.",
        icon: "⚙️"
    },
    {
        id: 2,
        name: "Pote Généreux",
        baseCost: 100,
        productionConfig: 1,
        description: "Ce pote qui te dépanne toujours une garrot.",
        icon: "🤜🤛"
    },
    {
        id: 3,
        name: "Bureau de Tabac",
        baseCost: 1100,
        productionConfig: 8,
        description: "Votre propre débit de tabac.",
        icon: "🏪"
    },
    {
        id: 4,
        name: "Plantation",
        baseCost: 12000,
        productionConfig: 47,
        description: "Des champs pleins de tabac frais.",
        icon: "🌱"
    },
    {
        id: 5,
        name: "Usine à Clope",
        baseCost: 130000,
        productionConfig: 260,
        description: "Production industrielle de nicotine.",
        icon: "🏭"
    },
    {
        id: 6,
        name: "Lobby du Tabac",
        baseCost: 1400000,
        productionConfig: 1400,
        description: "Corruption politique pour fumer partout.",
        icon: "💼"
    },
    {
        id: 7,
        name: "Réserve Stratégique",
        baseCost: 20000000,
        productionConfig: 7800,
        description: "Un bunker rempli de cartouches pour l'apocalypse.",
        icon: "📦"
    },
    {
        id: 8,
        name: "Cargo de Contrebande",
        baseCost: 330000000,
        productionConfig: 44000,
        description: "Des millions de clopes importées illégalement.",
        icon: "🚢"
    },
    {
        id: 9,
        name: "Imprimante 3D Bio",
        baseCost: 5100000000,
        productionConfig: 260000,
        description: "Imprime des cigarettes moléculaires parfaites.",
        icon: "🖨️"
    },
    {
        id: 10,
        name: "Voyageur Duty-Free",
        baseCost: 75000000000,
        productionConfig: 1600000,
        description: "Ramène des cartouches pas chères du passé.",
        icon: "⏳"
    },
    {
        id: 11,
        name: "Fusion Tabagique",
        baseCost: 1000000000000,
        productionConfig: 10000000,
        description: "Convertit la matière en pure nicotine.",
        icon: "⚛️"
    },
    {
        id: 12,
        name: "Synthétiseur de Goudron",
        baseCost: 14000000000000,
        productionConfig: 65000000,
        description: "Transforme la lumière en goudron (beurk mais efficace).",
        icon: "🌈"
    },
    {
        id: 13,
        name: "Trèfle en Tabac",
        baseCost: 170000000000000,
        productionConfig: 430000000,
        description: "La chance pure du fumeur invétéré.",
        icon: "🍀"
    },
    {
        id: 14,
        name: "Champs Quantiques",
        baseCost: 2100000000000000,
        productionConfig: 2900000000,
        description: "Des clopes qui existent et n'existent pas à la fois.",
        icon: "💠"
    },
    {
        id: 15,
        name: "Matrice de Fumée",
        baseCost: 26000000000000000,
        productionConfig: 21000000000,
        description: "Nous vivons tous dans une simulation de fumée.",
        icon: "👾"
    },
    {
        id: 16,
        name: "Empire Galactique",
        baseCost: 310000000000000000,
        productionConfig: 150000000000,
        description: "La galaxie entière est devenue un cendrier.",
        icon: "🌌"
    }
];

export const ACHIEVEMENTS = [
    { id: 1, name: "Fumeur du Dimanche", condition: (cookies) => cookies >= 100, description: "Fumer 100 clopes." },
    { id: 2, name: "Pompier", condition: (cookies) => cookies >= 1000, description: "Fumer 1 000 clopes." },
    { id: 3, name: "Cheminée", condition: (cookies) => cookies >= 10000, description: "Fumer 10 000 clopes." },
    { id: 4, name: "Poumon d'Acier", condition: (cookies) => cookies >= 1000000, description: "Fumer 1 000 000 clopes." },
    { id: 5, name: "Nuage Toxique", condition: (cookies) => cookies >= 1000000000, description: "Fumer 1 milliard de clopes." },
    { id: 6, name: "Fumeur Galactique", condition: (cookies) => cookies >= 1000000000000, description: "Fumer 1 trillion de clopes." },
    { id: 7, name: "Transcendance", condition: (cookies) => cookies >= 1000000000000000, description: "Devenir pure fumée." }
];

export const MULTIPLIERS = [
    { id: 1, name: "Filtre Activé", multiplier: 2, baseCost: 1000, description: "Double la production de fumée !" },
    { id: 2, name: "Tabac à Rouler", multiplier: 3, baseCost: 50000, description: "Triple la production !" },
    { id: 3, name: "Vape_Nation", multiplier: 5, baseCost: 1000000, description: "Production x5 (C'est de la vapeur bro) !" },
    { id: 4, name: "Rituel Chamanique", multiplier: 10, baseCost: 100000000, description: "Production x10 !" },
    { id: 5, name: "Singularité Nicotinique", multiplier: 100, baseCost: 50000000000, description: "Production x100 !" }
];
