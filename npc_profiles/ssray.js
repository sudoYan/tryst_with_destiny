window.TRYST_NPC_PROFILES = window.TRYST_NPC_PROFILES || {};
window.TRYST_NPC_PROFILES.ssray = {
    historicalContext: "Siddhartha Shankar Ray became West Bengal chief minister in 1972 and later served as a close adviser to Indira Gandhi during the Emergency. His government used severe policing against Naxalite groups.",
    desire: "Reassert state control in Bengal and prevent revolutionary violence from becoming a rival authority.",
    openingHistory: "Ray views Chatterjee through the security lens of Bengal's unrest. Any association with armed groups sharply narrows the space for compromise.",
    move: "state-enforcement", focus: "east", activeFrom: 1972, activeUntil: 1977, cooldown: 2,
    trigger: { kind: "regional", key: "east", field: "leftF", direction: "high", threshold: 52, bonus: 18 }
};
