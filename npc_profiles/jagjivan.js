window.TRYST_NPC_PROFILES = window.TRYST_NPC_PROFILES || {};
window.TRYST_NPC_PROFILES.jagjivan = {
    historicalContext: "A senior Congress leader and national figure in Dalit politics. He held major cabinet portfolios and left Congress in 1977 to join the Janata coalition.",
    desire: "Convert representation into material protections and administrative power; resist being treated as a token ally.",
    openingHistory: "Jagjivan Ram starts cordial but transactional with Chatterjee. Respect for marginalized voters matters more than ideological flattery.",
    move: "social-justice", focus: "north", activeFrom: 1964, activeUntil: 1977, cooldown: 3,
    trigger: { kind: "metric", key: "welfare", direction: "low", threshold: 35, bonus: 15 }
};
