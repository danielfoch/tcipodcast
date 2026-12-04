/* Figures copied from the cited pages. Nothing here is estimated or scaled. */
window.DECK_DATA = {
  /* Equifax Canada, Q3 2026 Market Pulse, release Nov. 24, 2026.
     90+ day mortgage balance delinquency. */
  delinquency: { labels: ["90+ days late"], values: [0.32] },

  /* Same release. Mortgage holders: non-mortgage delinquency rose 9.8%.
     Consumers without a mortgage: a 3.4% improvement, plotted as -3.4. */
  otherCredit: {
    labels: ["Mortgage holders", "No mortgage"],
    values: [9.8, -3.4]
  },

  /* Same release. Share of that province's mortgages in negative equity.
     Ontario "five per cent". B.C. 1.85%. Quebec 1.10%. */
  underwaterProvince: {
    labels: ["Ontario", "British Columbia", "Quebec"],
    values: [5, 1.85, 1.1]
  },

  /* Same release. "Likely in negative equity." */
  condoFreehold: {
    labels: ["Condominiums", "Freehold houses"],
    values: [7.2, 2.7]
  },

  /* Same release. Million people. */
  exposed: {
    labels: ["Variable-rate mortgages", "HELOCs over $50,000"],
    values: [1.4, 1.3]
  },

  /* Same release. Extra interest per year, million dollars, per quarter point. */
  quarterPoint: {
    labels: ["Variable mortgages", "HELOCs"],
    values: [860, 419]
  },

  /* WOWA. Policy rate from the Bank of Canada interest rate page, current rate 2.5%,
     page last updated Oct. 28, 2026. Prime 4.70% from the mortgage rates page,
     "as of December 1, 2026". */
  rateStack: {
    labels: ["Policy rate", "Prime"],
    values: [2.5, 4.7]
  },

  /* WOWA, CORRA forwards as of Nov. 23, 2026. December 9, 2026. */
  dec9: {
    labels: ["Hike to 2.75%", "Hold at 2.50%"],
    values: [60, 40]
  },

  /* WOWA mortgage rates, Nov. 30, 2026, 11:24 a.m. ET. Lowest insured. */
  insuredRates: {
    labels: ["5-year fixed", "5-year variable"],
    values: [4.34, 3.59]
  },

  /* Bank of Canada, Sparks at Bank, Gaa and Terajima, Nov. 26, 2026.
     Surprise 1-point hike, within about six months. "About" 10 and "about" 15. */
  sparksVolume: {
    labels: ["Resales", "New mortgages"],
    values: [-10, -15]
  },

  /* Equifax province table, 90+ day non-mortgage balance delinquency,
     year-over-year change, Q3 2026 vs Q3 2025. The release text rounds
     Ontario's +2.66% to 2.7%. */
  provinceLate: {
    labels: ["Ontario", "British Columbia", "Alberta", "Manitoba", "Quebec", "Nova Scotia", "Saskatchewan", "PEI", "New Brunswick", "Newfoundland"],
    values: [2.66, -0.31, -3.15, -3.98, -4.64, -6.77, -7.24, -7.86, -10.07, -11.3]
  },

  /* Equifax. Used-vehicle loans at 84 months or longer. */
  usedTerms: {
    labels: ["Q3 2019", "Q3 2026"],
    values: [27, 49]
  }
};
