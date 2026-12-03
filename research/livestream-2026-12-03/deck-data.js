/* Dec 3, 2026 deck. Figures below are copied from the Dallas Fed chart workbook.
   Do not invent values. Annual totals are the sum of Chart 2 monthly par amounts. */
window.DECK_DATA = {
  aiDollarBonds: {
    /* Federal Reserve Bank of Dallas, De Vere, Ramaswamy and Searls, Feb. 10, 2026.
       Workbook: https://www.dallasfed.org/-/media/documents/research/economics/2026/0210data.xlsx
       Sheet Data2, column C "Amount", USD billions, U.S. dollar par amount by month.
       Annual figures are the exact sums of those monthly cells. */
    /* 2020 covers July and August only. Later years sum every month the workbook lists. */
    years: [2020, 2021, 2022, 2023, 2024, 2025],
    billions: [23.661638, 85.163885, 46.829713, 24.403306, 48.119268, 189.751404]
  }
};

/* Variable-rate share of outstanding residential mortgages, chartered banks.
   Bank of Canada, Banking and Financial Statistics, "Funds advanced and outstanding balances for new
   and existing lending by chartered banks", published as Statistics Canada Table 10-10-0006-01
   (CSV dated Nov 19, 2026; latest month Sept 2026). Month-end outstanding balances, CAD millions.
   Share = (variable insured + variable uninsured) / (total insured + total uninsured). Computed in the deck. */
window.DECK_DATA.variableShare = {
  months: ["2017-01","2017-02","2017-03","2017-04","2017-05","2017-06","2017-07","2017-08","2017-09","2017-10","2017-11","2017-12","2018-01","2018-02","2018-03","2018-04","2018-05","2018-06","2018-07","2018-08","2018-09","2018-10","2018-11","2018-12","2019-01","2019-02","2019-03","2019-04","2019-05","2019-06","2019-07","2019-08","2019-09","2019-10","2019-11","2019-12","2020-01","2020-02","2020-03","2020-04","2020-05","2020-06","2020-07","2020-08","2020-09","2020-10","2020-11","2020-12","2021-01","2021-02","2021-03","2021-04","2021-05","2021-06","2021-07","2021-08","2021-09","2021-10","2021-11","2021-12","2022-01","2022-02","2022-03","2022-04","2022-05","2022-06","2022-07","2022-08","2022-09","2022-10","2022-11","2022-12","2023-01","2023-02","2023-03","2023-04","2023-05","2023-06","2023-07","2023-08","2023-09","2023-10","2023-11","2023-12","2024-01","2024-02","2024-03","2024-04","2024-05","2024-06","2024-07","2024-08","2024-09","2024-10","2024-11","2024-12","2025-01","2025-02","2025-03","2025-04","2025-05","2025-06","2025-07","2025-08","2025-09","2025-10","2025-11","2025-12","2026-01","2026-02","2026-03","2026-04","2026-05","2026-06","2026-07","2026-08","2026-09"],
  varInsured: [98635,98295,100109,100367,100200,100440,98896,96777,95220,93863,93017,92432,92055,90930,90386,90235,90730,93319,94463,94950,94591,93952,92678,91520,90319,89364,89531,88433,87094,84699,81761,79062,76542,74005,71464,69475,67824,65731,64308,64568,64566,64727,64812,64134,63275,62194,61249,60438,59787,59111,58750,59622,59086,62710,64531,66666,68126,70239,71722,73374,74390,75366,76486,77621,79070,80707,83397,84568,85368,78486,77945,77461,76798,75973,74963,74129,72664,70069,67069,65053,63640,62666,62091,61798,61576,61307,61145,60503,60284,60807,60197,59660,60147,60653,61447,62308,64581,66181,67869,69262,70219,70915,71307,71804,72389,74318,76610,78915,80422,81935,83630,84076,84941,86353,87676,89063,89867],      /* v122667737 */
  varUninsured: [123622,123863,123406,125456,129617,133503,133112,133118,133098,132530,133558,134729,135164,135505,136270,138447,142835,153022,161469,168775,173075,176229,177013,177286,173424,174608,181055,180515,178947,175994,171175,167252,162500,156929,151885,148202,145837,141944,141011,143557,146958,150321,154102,158292,161561,164997,168576,172694,176767,180516,186390,197103,210887,228604,245661,262953,277366,291912,307520,321313,334473,347068,362850,377756,392721,406740,416304,424719,429891,429351,428621,427810,425568,422637,418096,415186,409123,398172,385839,375355,370116,367160,365703,365665,365056,364325,363034,361319,358145,358526,356275,355391,356106,359248,362872,371818,382007,393038,404874,414732,420942,425122,428668,431621,436421,445846,457156,468192,476589,485025,490783,490280,490534,492624,495481,497550,498306],    /* v122667743 */
  totalInsured: [539870,538343,539901,538021,531862,529107,524675,519202,514413,512733,509111,505259,502720,498922,495558,490240,485443,481070,476123,472014,468371,464930,461999,459997,456199,453021,453687,453243,452009,450418,447720,445514,443744,442484,440356,437837,435267,433552,432669,444341,443647,447491,451488,451737,450455,453188,452206,448616,446290,442172,438668,437186,434220,432466,429054,426767,423813,424127,420891,418298,415466,412952,409322,405885,403423,403430,404041,401902,399928,401322,400172,398674,397155,396397,395772,394792,393900,393303,390495,391335,389429,388737,388978,388111,386495,385953,385019,383965,384521,383486,382342,380667,381390,381104,380756,379904,382841,382009,380695,379886,380254,379708,375775,377228,376488,377591,377370,376167,375675,375787,374783,374973,376246,378160,378001,378658,377510],    /* v122667736 */
  totalUninsured: [471379,474542,475798,481446,493207,504018,516608,529570,538710,545747,553513,559123,562894,568041,572331,578390,585519,595001,602606,610708,616053,622408,627937,632699,626380,629634,648976,652858,660862,669863,678772,691908,699726,707101,712580,719346,725049,730585,736516,732860,739537,743282,746848,757425,767661,778351,790683,803088,811878,820500,834669,851471,868335,890096,907175,922733,935837,945221,960833,972410,982471,992137,1004879,1017893,1032840,1045321,1052857,1061781,1068466,1070364,1075795,1079615,1081453,1083014,1085305,1089281,1095052,1103475,1109793,1115464,1120152,1124085,1126511,1128330,1129301,1131933,1135370,1140388,1146306,1148472,1155167,1162287,1167234,1172692,1179025,1183801,1202168,1204639,1210715,1214191,1217424,1220036,1224849,1229082,1233045,1237030,1240431,1247184,1247412,1248213,1247985,1249393,1250406,1252761,1254149,1254963,1255300]   /* v122667742 */
};

/* Q2 2026 real GDP, quarterly percent change, not annualized.
   Statistics Canada, The Daily, Nov. 30, 2026 revised the second quarter from 0.8% to 1.0%.
   https://www150.statcan.gc.ca/n1/daily-quotidien/261130/dq261130a-eng.htm
   The Aug. 28, 2026 Daily had printed 0.8%. */
window.DECK_DATA.q2Gdp = {
  labels: ["Q2 2026"],
  values: [1.0]
};

/* Q3 2026 real GDP, quarterly percent change, not annualized.
   Statistics Canada, The Daily, Nov. 30, 2026: real GDP rose 0.5% in the third quarter.
   https://www150.statcan.gc.ca/n1/daily-quotidien/261130/dq261130a-eng.htm */
window.DECK_DATA.q3Gdp = {
  labels: ["Q3 2026"],
  values: [0.5]
};

/* Q3 2026 residential investment, quarterly percent change, not annualized.
   Statistics Canada, The Daily, Nov. 30, 2026, "Investment in residential structures bolstered by increase in renovations."
   https://www150.statcan.gc.ca/n1/daily-quotidien/261130/dq261130a-eng.htm
   Residential structures +2.5, renovations +4.5, new construction +1.4, ownership transfer costs +1.2
   (ownership transfer costs rose 6.6 in Q2). */
window.DECK_DATA.housingQ3 = {
  labels: ["Renovations", "New construction", ["Resale", "costs"], "All residential"],
  values: [4.5, 1.4, 1.2, 2.5]
};

/* Monthly percent change in real GDP by industry, all industries, Canada.
   Levels: Statistics Canada Table 36-10-0434-01, chained (2017) dollars, seasonally adjusted at annual rates.
   CSV https://www150.statcan.gc.ca/n1/tbl/csv/36100434-eng.zip dated Nov. 30, 2026.
   Each printed month is (level / previous level - 1) * 100, rounded half up to 1 decimal.
   September 2026 level 2,383,264 vs August 2,390,036 = -0.283, which rounds to -0.3, matching The Daily.
   October 2026 is NOT in the table. It is the advance estimate +0.2 from The Daily, Nov. 30, 2026,
   https://www150.statcan.gc.ca/n1/daily-quotidien/261130/dq261130b-eng.htm and is flagged advance: true. */
window.DECK_DATA.monthlyGdp = {
  months: ["2025-05","2025-06","2025-07","2025-08","2025-09","2025-10","2025-11","2025-12","2026-01","2026-02","2026-03","2026-04","2026-05","2026-06","2026-07","2026-08","2026-09","2026-10"],
  changes: [-0.2,-0.1,0.5,-0.1,0.3,-0.2,0.1,0.1,0.0,0.2,-0.1,0.6,0.4,0.5,0.0,0.0,-0.3,0.2],
  advance: [false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,true]
};

/* United Fidelity Bank, fsb, Evansville, Indiana. Closed Nov 27, 2026. FDIC press release, Nov 27, 2026.
   As of Sept 30, 2026: about $5.9B total assets, $5.4B total deposits. Estimated cost to the DIF: $1.83B. USD billions.
   The third label is wrapped so it stays inside the axis at 390px wide. */
window.DECK_DATA.unitedFidelity = {
  labels: ["Total assets", "Total deposits", ["Est. cost to", "FDIC fund"]],
  values: [5.9, 5.4, 1.83]
};

/* Share of unemployed people aged 15 to 24 who had been unemployed 27 weeks or more.
   Statistics Canada Table 14-10-0342-01, Duration of unemployment, monthly, seasonally adjusted.
   Full CSV: https://www150.statcan.gc.ca/n1/tbl/csv/14100342-eng.zip (release dated Nov. 6, 2026).
   Canada, age group "15 to 24 years" (this table has no 20 to 24 group), Men+ and Women+,
   Estimate, Seasonally adjusted, series "Percentage unemployed 27 weeks or more"
   (27 weeks or more as a percentage of the unemployed). Months run 1976-01 through 2026-10.
   Each value is the arithmetic mean of that year's monthly percentages, rounded half up to 1 decimal.
   1976 through 2025 use all 12 months. 2026 uses January through October.
   These are not the Globe and Mail or C.D. Howe 20-to-24 microdata figures. */
window.DECK_DATA.youthDuration = {
  startYear: 1976,
  women: [10.7,13.1,12.7,12.3,11.5,11.8,14.8,19.9,17.8,15.4,14.0,14.2,10.0,10.0,9.7,13.2,14.1,15.8,15.3,13.7,13.1,11.7,10.2,7.6,6.2,5.4,6.4,5.4,5.4,5.2,4.7,3.9,3.7,5.5,7.2,8.2,8.5,9.3,9.7,7.9,7.8,8.0,5.7,5.7,7.3,11.4,6.8,7.9,11.9,14.4,17.5],
  men: [10.5,11.8,12.0,10.9,10.7,12.8,17.1,23.5,19.0,17.1,15.7,14.4,10.8,10.5,11.5,15.4,18.6,20.3,18.9,15.2,14.8,12.8,11.4,10.0,8.3,6.6,6.1,7.2,6.5,6.5,4.7,4.2,4.6,7.6,8.7,9.2,8.7,9.3,9.9,10.4,9.5,9.8,7.3,7.6,9.7,16.1,7.3,9.0,12.5,17.2,17.9]
};

/* Official New York Fed SOFR, selected prints only. Not the daily path.
   Dec. 2, 2025: 4.01, the last print at or above 4% before Nov. 30, 2026.
   May 20, 2026: 3.50, the 2026 low.
   Nov. 27, 2026: 3.98. Nov. 30, 2026: 4.03, the only 2026 print at or above 4.00%.
   https://www.newyorkfed.org/markets/reference-rates/sofr
   https://fred.stlouisfed.org/series/sofr */
window.DECK_DATA.sofrPrints = {
  labels: [["Dec. 2", "2025"], ["May 20", "2026 low"], ["Nov. 27", "2026"], ["Nov. 30", "2026"]],
  values: [4.01, 3.50, 3.98, 4.03],
  line: 4.00
};

/* New York Fed standing repo, temporary open market operations, USD billions.
   Nov. 27 23.150, Nov. 30 41.668, Dec. 1 34.010. Official sum 98.828.
   Comparison: 245.0 over the three business days Sept. 15, 16 and 18, 2008.
   https://www.newyorkfed.org/markets/desk-operations/repo
   https://fred.stlouisfed.org/series/RPONTTLD */
window.DECK_DATA.fedRepo = {
  labels: [["This week", "3 business days"], ["Sept. 2008", "3 business days"]],
  days: [
    { label: "Nov. 27", value: 23.150 },
    { label: "Nov. 30", value: 41.668 },
    { label: "Dec. 1", value: 34.010 }
  ],
  sum: 98.828,
  gfcLabel: "Sept. 2008",
  gfc: 245
};

/* US Treasury daily par yield, 10-year, official closes from Nov. 19 to Dec. 1, 2026.
   Every business day in that window. Nov. 26 was a holiday, so it is not missing from this list.
   https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve&field_tdr_date_value=2026 */
window.DECK_DATA.tenYear = {
  labels: ["Nov. 19", "Nov. 20", "Nov. 23", "Nov. 24", "Nov. 25", "Nov. 27", "Nov. 30", "Dec. 1"],
  values: [5.04, 4.92, 4.92, 4.91, 4.85, 4.94, 4.93, 5.06],
  line: 5.00
};

/* Oracle 5-year CDS, basis points. Vendors stay separate.
   S&P Global Ratings: 198 on Dec. 5, 2008.
   Reuters, citing S&P Global Market Intelligence: 356 on Nov. 25, 2026.
   Bloomberg chart in the Global Markets Investor post: 371, stamped Nov. 25. Not an independent pull. */
window.DECK_DATA.oracleCds = {
  labels: [["S&P", "Dec. 5, 2008"], ["Reuters / S&P", "Nov. 25, 2026"], ["Bloomberg chart", "Nov. 25, claim"]],
  values: [198, 356, 371]
};
