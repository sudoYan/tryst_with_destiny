window.TRYST_NPC_PROFILES = window.TRYST_NPC_PROFILES || {};
window.TRYST_NPC_PROFILES.chavan = {
    historicalContext: "A Congress administrator and Maharashtra leader whose influence rested on cooperative institutions and state-level networks. He often balanced party loyalty with regional interests.",
    desire: "Keep Maharashtra's cooperative economy funded and preserve room to maneuver inside Congress.",
    openingHistory: "Chavan sees Chatterjee as a capable but unpredictable outsider. Reliable negotiation earns more than public ideological tests.",
    move: "cooperative-network", focus: "west", activeFrom: 1964, activeUntil: 1977, cooldown: 3,
    trigger: { kind: "metric", key: "economy", direction: "low", threshold: 45, bonus: 12 }
};
