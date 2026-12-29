window.DECK_DATA = {
  gdp: {
    labels: ["Real GDP", "Goods", "Services", "Mining, oil & gas", "Manufacturing", "Wholesale", "Retail", "Construction", "Residential construction"],
    values: [0.2, 1.2, -0.2, 3.2, 1.3, -1.9, -1.3, -0.4, -1.3]
  },
  fiveYearYield: {
    labels: ["Dec 1", "Dec 2", "Dec 3", "Dec 4", "Dec 7", "Dec 8", "Dec 9", "Dec 10", "Dec 11", "Dec 14", "Dec 15", "Dec 16", "Dec 17", "Dec 18", "Dec 21", "Dec 22", "Dec 23"],
    values: [3.56, 3.61, 3.61, 3.53, 3.51, 3.48, 3.36, 3.33, 3.29, 3.26, 3.25, 3.27, 3.36, 3.39, 3.44, 3.43, 3.43]
  },
  construction: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"],
    total: [15.809, 15.677, 15.847, 16.390, 16.296, 16.131, 16.071, 15.988, 15.858, 15.514],
    single: [6.943, 7.216, 7.449, 7.654, 7.464, 7.434, 7.633, 7.498, 7.227, 7.054],
    multiple: [8.866, 8.461, 8.398, 8.737, 8.833, 8.696, 8.438, 8.490, 8.631, 8.460]
  },
  newHomePrices: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
    national: [121.5, 121.9, 121.6, 121.1, 120.7, 120.6, 120.5, 120.4, 120.2, 119.9, 119.7],
    provinces: ["NL", "PEI", "NS", "NB", "QC", "ON", "MB", "SK", "AB", "BC"],
    provinceChanges: [0, 0, -0.2, 0, 0.1, -0.4, 0.3, -0.3, 0.2, -0.4]
  },
  forecasts: {
    labels: ["Royal LePage\nnational price", "Re/Max\nnational price", "Re/Max\nnational sales", "Re/Max\nGTA price", "Re/Max\nSt. John's price"],
    values: [2.0, 1.1, 1.0, -4.6, 5.4]
  },
  retail: {
    labels: ["Total", "Core", "Motor vehicles & parts", "General merchandise", "Food & beverage", "Gasoline & fuel", "E-commerce"],
    values: [-1.0, -0.7, -2.5, -0.8, -0.6, 1.1, -2.0]
  },
  householdCredit: {
    labels: ["Oct 25", "Nov 25", "Dec 25", "Jan 26", "Feb 26", "Mar 26", "Apr 26", "May 26", "Jun 26", "Jul 26", "Aug 26", "Sep 26", "Oct 26"],
    mortgagesMillions: [2392286, 2400979, 2406504, 2414713, 2422677, 2429866, 2437059, 2443394, 2451912, 2459381, 2466726, 2474026, 2483975]
  },
  usNewHomes: {
    labels: ["Nov 2025", "Oct 2026", "Nov 2026"],
    salesThousands: [757, 632, 562],
    monthsSupply: [7.7, 8.9, 10.1]
  },
  cfoPrices: {
    labels: [["2026 plan,", "Q1 2026"], ["2026 plan,", "Nov 2026"], ["2027", "plan"]],
    values: [3.6, 6.0, 4.4]
  },
  lennar: {
    labels: ["New orders (homes)", "Deliveries (homes)"],
    prior: [20018, 23034],
    current: [15954, 19448]
  },
  equity: {
    labels: ["Baby Boomers", "Gen X", "Millennials (incl. Gen Z)"],
    q2019: [9.3, 4.4, 0.9],
    q2026: [17.9, 9.4, 4.9]
  },
  natgas: {
    labels: ["Dec 10", "Dec 11", "Dec 14", "Dec 15", "Dec 16", "Dec 17", "Dec 18", "Dec 21", "Dec 22", "Dec 23", "Dec 24", "Dec 28", "Dec 29"],
    january: [3.974, 3.971, 3.939, 3.852, 3.897, 3.607, 3.571, 3.499, 3.579, 3.543, 3.444, 2.987, 3.012],
    february: [3.389, 3.418, 3.369, 3.337, 3.311, 3.145, 3.114, 3.145, 3.181, 3.181, 3.125, 2.771, 2.778]
  },
  sp500: {
    labels: ["2001", "2002", "2003", "2004", "2005", "2006", "2007", "2008", "2009", "2010", "2011", "2012", "2013", "2014", "2015", "2016", "2017", "2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025", "2026"],
    price: [-13.04, -23.37, 26.38, 8.99, 3, 13.62, 3.53, -38.49, 23.45, 12.78, 0, 13.41, 29.6, 11.39, -0.73, 9.54, 19.42, -6.24, 28.88, 16.26, 26.89, -19.44, 24.23, 23.31, 16.39, 8],
    totalReturn: [-11.89, -22.1, 28.68, 10.88, 4.91, 15.79, 5.49, -37, 26.46, 15.06, 2.11, 16, 32.39, 13.69, 1.38, 11.96, 21.83, -4.38, 31.49, 18.4, 28.71, -18.11, 26.29, 25.02, 17.88, 9.25]
  },
  cubaMarkets: {
    labels: ["S&P 500", "Brent crude", "WTI crude", "Gold futures", "VIX", "Norwegian Cruise", "Carnival", "Royal Caribbean", "ITA defense ETF"],
    change: [-0.51, -1.57, -2.47, -2.48, 4.93, -4.55, -2.16, -1.96, -1.07]
  }
};
