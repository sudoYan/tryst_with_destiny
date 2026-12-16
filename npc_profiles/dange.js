window.TRYST_NPC_PROFILES = window.TRYST_NPC_PROFILES || {};
window.TRYST_NPC_PROFILES.dange = {
    historicalContext: "A founding CPI leader associated with the party's pro-Soviet, parliamentary line. He favored cooperation with Congress on selected issues over immediate armed insurrection.",
    desire: "Protect the legal Left, expand labor protections through institutions, and contain a split that would isolate the party.",
    openingHistory: "Dange sees Chatterjee as a promising Bengal organizer whose militancy could either strengthen or endanger the CPI's parliamentary position.",
    move: "parliamentary-left", focus: "east", activeFrom: 1964, activeUntil: 1977, cooldown: 3,
    trigger: { kind: "regional", key: "east", field: "leftF", direction: "low", threshold: 48, bonus: 12 }
};
