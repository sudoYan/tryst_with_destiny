window.TRYST_NPC_PROFILES = window.TRYST_NPC_PROFILES || {};
window.TRYST_NPC_PROFILES.rajaji = {
    historicalContext: "Former Governor-General and founder of the Swatantra Party in 1959. He argued against the Licence Raj and centralized planning; he died in 1972.",
    desire: "Make economic liberty a respectable alternative to Congress planning and communist nationalization.",
    openingHistory: "There is no personal history with Chatterjee at the outset. Rajaji treats him as an articulate opponent whose arguments deserve public rebuttal.",
    move: "market-critique", focus: "south", activeFrom: 1964, activeUntil: 1972, cooldown: 4,
    trigger: { kind: "metric", key: "economy", direction: "low", threshold: 45, bonus: 14 }
};
