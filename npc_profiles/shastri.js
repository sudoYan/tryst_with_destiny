window.TRYST_NPC_PROFILES = window.TRYST_NPC_PROFILES || {};
window.TRYST_NPC_PROFILES.shastri = {
    historicalContext: "Prime Minister from 1964 to 1966. His 'Jai Jawan, Jai Kisan' slogan tied national security to food production; the 1965 war and Tashkent defined his short tenure.",
    desire: "Keep the republic supplied and secure without letting military emergency become permanent politics.",
    openingHistory: "Chatterjee is a new backbencher, not Shastri's confidant. Their relationship begins with cautious parliamentary respect and disagreement over labor policy.",
    move: "food-stewardship", focus: "north", activeFrom: 1964, activeUntil: 1966, cooldown: 2,
    trigger: { kind: "metric", key: "food", direction: "low", threshold: 62, bonus: 18 }
};
