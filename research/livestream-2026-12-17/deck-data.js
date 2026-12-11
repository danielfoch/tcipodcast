/* Verified official-source data for the December 17, 2026 livestream deck.
   Research window: December 5–11, 2026. Values are reproduced exactly from
   the cited Bank of Canada, CMHC, Statistics Canada, OSB, Federal Reserve,
   and U.S. Treasury releases. */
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
