window.TRYST_NPC_PROFILES = window.TRYST_NPC_PROFILES || {};
window.TRYST_NPC_PROFILES.charan = {
    historicalContext: "Uttar Pradesh agrarian leader who championed cultivator interests and opposed policies favoring large industry. He became a key figure in anti-Congress coalition politics.",
    desire: "Secure credit, prices, and political voice for peasant proprietors; distrust urban movements that ignore the countryside.",
    openingHistory: "Chatterjee's urban labor base has not earned Charan Singh's trust. A credible food and farm policy can change that calculation.",
    move: "agrarian-patronage", focus: "north", activeFrom: 1964, activeUntil: 1977, cooldown: 3,
    trigger: { kind: "metric", key: "food", direction: "low", threshold: 58, bonus: 12 }
};
