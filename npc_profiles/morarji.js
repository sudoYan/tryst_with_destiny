window.TRYST_NPC_PROFILES = window.TRYST_NPC_PROFILES || {};
window.TRYST_NPC_PROFILES.morarji = {
    historicalContext: "A senior Congress conservative who challenged Indira Gandhi in the 1960s and later became the first Janata Party prime minister in 1977. He favored fiscal restraint and a less state-directed economy.",
    desire: "Defeat Congress centralization, restore fiscal discipline, and protect private enterprise from the Left.",
    openingHistory: "Chatterjee's labor politics put him at odds with Desai's economic outlook before they have any personal history.",
    move: "market-opposition", focus: "west", activeFrom: 1964, activeUntil: 1977, cooldown: 3,
    trigger: { kind: "metric", key: "economy", direction: "low", threshold: 45, bonus: 12 }
};
