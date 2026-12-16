/* December 17 macro livestream. See NOTES-FOR-DAN.md for sources and dates. */
window.DECK_DATA = {
  policyRate: {
    labels: ["Jan 28", "Mar 18", "Apr 29", "Jun 10", "Jul 15", "Sep 2", "Oct 28", "Dec 9"],
    values: [2.25, 2.25, 2.25, 2.25, 2.25, 2.25, 2.50, 2.75]
  },
  canadaFiveYear: {
    labels: ["Nov 20", "Nov 23", "Nov 24", "Nov 25", "Nov 26", "Nov 27", "Nov 30", "Dec 1", "Dec 2", "Dec 3", "Dec 4", "Dec 7", "Dec 8", "Dec 9"],
    values: [3.41, 3.41, 3.42, 3.41, 3.40, 3.44, 3.46, 3.56, 3.61, 3.61, 3.53, 3.51, 3.48, 3.36]
  },
  rentalNational: {
    labels: ["Vacancy rate", "2-bedroom rent growth", "Tenant turnover"],
    y2025: [3.1, 5.1, 12.8],
    y2026: [4.2, 2.8, 16.5]
  },
  cityVacancy: {
    labels: ["Vancouver", "Edmonton", "Calgary", "Toronto", "Ottawa", "Montréal", "Halifax"],
    actual: [3.6, 5.1, 6.6, 3.6, 3.8, 5.0, 2.5],
    balanced: [[2.0, 3.0], [3.5, 6.0], [3.0, 5.5], [2.5, 4.0], [2.0, 4.0], [2.5, 4.0], [3.0, 4.5]]
  },
  turnoverRents: {
    labels: ["Vancouver · new", "Vancouver · sitting", "Toronto · new", "Toronto · sitting", "Montréal · new", "Montréal · sitting"],
    y2025: [2696, 2271, 2547, 1984, 1644, 1306],
    y2026: [2687, 2333, 2446, 1989, 1590, 1332]
  },
  gtaCondo: {
    labels: ["Newly completed condos rented", "Purpose-built vacancy", "Condo-rental vacancy"],
    y2025: [39.3, null, null],
    y2026: [46.0, 3.5, 1.1]
  },
  affordableVacancy: {
    labels: ["Lowest-rent quartile", "Overall", "Highest-rent quartile"],
    london: [2.1, 6.1, 9.8],
    gatineau: [0.8, 6.5, 13.0]
  },
  household: {
    dsrLabels: ["2025 Q2", "2025 Q3", "2025 Q4", "2026 Q1", "2026 Q2", "2026 Q3"],
    dsr: [14.74, 14.67, 14.59, 14.63, 14.44, 14.45],
    netWorthTrillion: 19.5,
    realEstateBillion: 8741.4,
    mortgageBorrowingBillion: 20.9,
    debtToIncome: 177.2
  },
  insolvencies: {
    labels: ["NL", "PEI", "NS", "NB", "QC", "ON", "MB", "SK", "AB", "BC", "Canada"],
    rollingChange: [2.6, 7.9, 2.4, 0.2, 0.8, 9.0, 6.5, 0.1, 0.1, 9.3, 5.0],
    october2026: 12545,
    september2026: 12836,
    october2025: 12662,
    rollingCount: 146186,
    priorRollingCount: 139274
  },
  fed: {
    labels: ["2026", "2027", "2028", "2029", "Longer run"],
    september: [4.1, 4.1, 3.9, 3.6, 3.2],
    december: [4.1, 4.6, 4.1, 3.6, 3.4],
    treasuryLabels: ["Dec 8", "Dec 9", "Dec 10"],
    treasury5y: [4.85, 4.78, 4.78],
    treasury10y: [5.01, 4.92, 4.93],
    treasury30y: [5.38, 5.31, 5.30]
  }
};

// Inflation data in year-over-year percent, December 2025 to November 2026.
// Sources and vintages in NOTES-FOR-DAN.md. A null is a genuine publication gap.
window.DECK_DATA.prices = {
  months: ["Dec ’25","Jan ’26","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov"],
  canada: {
    headline: [2.4,2.3,1.8,2.4,2.8,3.2,2.8,3.0,3.0,3.1,3.1,2.4],
    trim:     [2.7,2.4,2.3,2.2,2.0,2.0,1.9,1.9,1.9,1.9,1.8,1.7],
    median:   [2.6,2.5,2.3,2.3,2.1,2.1,1.9,2.0,2.0,2.0,2.0,2.0],
    food:     [6.2,7.3,5.4,4.0,3.5,3.8,3.5,3.0,2.8,2.2,2.4,2.0]
  },
  us: {
    headline: [2.7,2.4,2.4,3.3,3.8,4.2,3.5,3.4,3.4,3.7,null,3.7],
    corePce:  [2.9,2.9,3.0,3.1,3.1,3.2,3.0,3.0,3.0,3.1,3.3,null],
    ppi:      [3.1,3.1,3.4,4.3,5.7,5.9,5.6,4.9,5.5,6.3,6.3,5.7]
  }
};

// Polymarket, Jan 27, 2027 decisions. Four YES tokens in this order:
// BoC +25, BoC +50 or more, Fed +25, Fed +50 or more (basis points).
// Each row is [Unix time, four quoted prices]. 4 pm Eastern, last point intraday.
window.DECK_DATA.january = {
  tokens: [
    "92805880922576929587421034285547882082053726335915255451766957954370177269775",
    "60780349835659494529168939852657905782841423069744545576835616935613824267022",
    "58421987972100586826330616250690474504359298033602990223828098109695719571344",
    "42452047366442275682382090045397807109079755041679563479952649068752467853296"
  ],
  rows: [
    [1794949200, 0.41, 0.0465, 0.605, 0.0095],
    [1795035600, 0.41, 0.0465, 0.625, 0.011],
    [1795122000, 0.42, 0.0275, 0.615, 0.0135],
    [1795208400, 0.42, 0.03, 0.525, 0.0115],
    [1795294800, 0.41, 0.0275, 0.455, 0.0105],
    [1795381200, 0.41, 0.0265, 0.495, 0.0105],
    [1795467600, 0.44, 0.038, 0.545, 0.0105],
    [1795554000, 0.425, 0.037, 0.535, 0.009],
    [1795640400, 0.435, 0.031, 0.535, 0.0115],
    [1795726800, 0.385, 0.035, 0.535, 0.0125],
    [1795813200, 0.4, 0.039, 0.535, 0.0115],
    [1795899600, 0.445, 0.0345, 0.535, 0.014],
    [1795986000, 0.365, 0.042, 0.535, 0.0125],
    [1796072400, 0.43, 0.027, 0.535, 0.015],
    [1796158800, 0.425, 0.0345, 0.53, 0.0155],
    [1796245200, 0.255, 0.018, 0.615, 0.0115],
    [1796331600, 0.25, 0.038, 0.595, 0.0145],
    [1796418000, 0.325, 0.0235, 0.545, 0.015],
    [1796504400, 0.295, 0.035, 0.535, 0.0145],
    [1796590800, 0.395, 0.0085, 0.535, 0.015],
    [1796677200, 0.325, 0.0085, 0.535, 0.015],
    [1796763600, 0.365, 0.0085, 0.525, 0.0115],
    [1796850000, 0.295, 0.009, 0.655, 0.0135],
    [1796936400, 0.245, 0.012, 0.685, 0.0115],
    [1797022800, 0.225, 0.012, 0.745, 0.0145],
    [1797109200, 0.185, 0.0125, 0.745, 0.0125],
    [1797195600, 0.17, 0.0035, 0.775, 0.0105],
    [1797282000, 0.085, 0.0035, 0.785, 0.0135],
    [1797368400, 0.11, 0.0035, 0.795, 0.015],
    [1797431590, 0.16, 0.0035, 0.775, 0.0135]
  ]
};
