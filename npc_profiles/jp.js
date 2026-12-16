window.TRYST_NPC_PROFILES = window.TRYST_NPC_PROFILES || {};
window.TRYST_NPC_PROFILES.jp = {
    historicalContext: "A Gandhian socialist who returned to public politics in the 1970s. His call for 'Total Revolution' helped unify opposition to corruption and the Emergency.",
    desire: "Restore civil liberties and rally a morally broad opposition that can outlast personal rivalries.",
    openingHistory: "JP has no prior personal history with the fictional MP. He judges Chatterjee by conduct: principled dissent earns trust, coercive tactics lose it.",
    move: "moral-opposition", focus: "north", activeFrom: 1974, activeUntil: 1977, activation: "year", cooldown: 2,
    trigger: { kind: "crisis", key: "coercion", direction: "high", threshold: 45, bonus: 20 }
};
