/* Figures for the immigration and house prices deck.
   Every value is copied from the Nov 29, 2026 run sheet, the Sep 23, 2026 StatCan Daily,
   or a fact-check correction the episode flags require. No point is interpolated. */
window.DECK_DATA = {
  "charts": {
    "pr-ramp": {
      "aria": "Permanent resident targets in the plans: 310,000 in 2018, 330,000 in 2019, 340,000 in 2020, 401,000 in 2021, 411,000 in 2022, 465,000 in 2023, 485,000 in 2024 and 500,000 for 2025 before the cut.",
      "labels": [
        "2018",
        "2019",
        "2020",
        "2021",
        "2022",
        "2023",
        "2024",
        "2025 plan"
      ],
      "series": [
        {
          "name": "Permanent resident target",
          "data": [
            310000,
            330000,
            340000,
            401000,
            411000,
            465000,
            485000,
            500000
          ],
          "color": "teal"
        }
      ],
      "highlight": 7,
      "horizontal": true,
      "yTitle": "People",
      "kind": "people"
    },
    "pr-cut": {
      "aria": "The 2025 permanent resident target went from 500,000 to 395,000. The 2026 and 2027 headline targets are 380,000.",
      "labels": [
        "2025 before",
        "2025 after",
        "2026",
        "2027 headline"
      ],
      "series": [
        {
          "name": "Permanent resident target",
          "data": [
            500000,
            395000,
            380000,
            380000
          ],
          "color": "teal"
        }
      ],
      "highlight": 1,
      "yTitle": "People",
      "kind": "people"
    },
    "npr-share": {
      "aria": "Non-permanent residents as a share of population: 3.3 percent in 2018, 7.2 percent on October 1, 2024, and 6.7 percent on July 1, 2026.",
      "labels": [
        "2018",
        "Oct 1, 2024",
        "Jul 1, 2026"
      ],
      "series": [
        {
          "name": "Share of population",
          "data": [
            3.3,
            7.2,
            6.7
          ],
          "color": "teal"
        }
      ],
      "highlight": 1,
      "yTitle": "Share of population, percent",
      "kind": "percent",
      "decimals": 1
    },
    "pop-growth": {
      "aria": "July to July population growth: 0.6 percent in 2020/21, 1.8 in 2021/22, 2.7 in 2022/23, 2.8 in 2023/24, 1.1 in 2024/25 and 0.5 in 2025/26.",
      "labels": [
        "2020/21",
        "2021/22",
        "2022/23",
        "2023/24",
        "2024/25",
        "2025/26"
      ],
      "series": [
        {
          "name": "July to July growth",
          "data": [
            0.6,
            1.8,
            2.7,
            2.8,
            1.1,
            0.5
          ],
          "color": "teal"
        }
      ],
      "highlight": 3,
      "yTitle": "Population growth, percent",
      "kind": "percent",
      "decimals": 1
    },
    "pop-quarters": {
      "aria": "Revised quarterly population change: minus 0.02 percent into January 1, 2026, 0.00 percent the following quarter, and plus 0.19 percent in the second quarter of 2026.",
      "labels": [
        "Into Jan 1, 2026",
        "Following quarter",
        "Q2 2026"
      ],
      "series": [
        {
          "name": "Quarterly population change",
          "data": [
            -0.02,
            0,
            0.19
          ],
          "color": "teal"
        }
      ],
      "highlight": 2,
      "yTitle": "Population change, percent",
      "kind": "percent",
      "decimals": 2,
      "min": -0.1,
      "max": 0.4
    },
    "tfw-caps": {
      "aria": "Low-wage temporary foreign worker cap: 10 percent before April 2022, 20 percent for most employers after, 30 percent in seven sectors, and 10 percent again from September 26, 2024.",
      "labels": [
        "Before Apr 2022",
        "Most employers",
        "Seven sectors",
        "From Sep 26, 2024"
      ],
      "series": [
        {
          "name": "Low-wage cap",
          "data": [
            10,
            20,
            30,
            10
          ],
          "color": "teal"
        }
      ],
      "highlight": 2,
      "horizontal": true,
      "yTitle": "Cap on low-wage temporary foreign workers, percent of staff",
      "kind": "percent",
      "decimals": 0
    },
    "opinion": {
      "aria": "Share saying there is too much immigration: 27 percent in 2022, 58 percent in 2024, 56 percent in 2025 and 48 percent in 2026.",
      "labels": [
        "2022",
        "2024",
        "2025",
        "2026"
      ],
      "series": [
        {
          "name": "Too much immigration",
          "data": [
            27,
            58,
            56,
            48
          ],
          "color": "teal"
        }
      ],
      "highlight": 1,
      "yTitle": "Share saying too much immigration, percent",
      "kind": "percent",
      "decimals": 0
    },
    "arrival-drop": {
      "aria": "New arrivals, January to September 2026 versus the same months of 2024: students down 67 percent, workers down 56 percent.",
      "labels": [
        "Students",
        "Workers"
      ],
      "series": [
        {
          "name": "Change vs 2024",
          "data": [
            -67,
            -56
          ],
          "color": "red"
        }
      ],
      "yTitle": "Change in arrivals, Jan to Sep 2026 vs 2024, percent",
      "kind": "percent",
      "decimals": 0,
      "min": -80,
      "max": 0
    },
    "people-per-start": {
      "aria": "People added per housing start, by our math: about 2.5 in 2017 to 2019, 5.0 in 2023, 3.1 in 2024 and 1.1 in 2025.",
      "labels": [
        "2017 to 2019",
        "2023",
        "2024",
        "2025"
      ],
      "series": [
        {
          "name": "People per start",
          "data": [
            2.5,
            5,
            3.1,
            1.1
          ],
          "color": "teal"
        }
      ],
      "highlight": 1,
      "yTitle": "People added per housing start",
      "kind": "number",
      "decimals": 1
    },
    "starts": {
      "aria": "Housing starts: 240,267 in 2023, 245,367 in 2024 and 259,028 in 2025. CMHC's floor for the affordability range is 430,000 a year.",
      "labels": [
        "2023",
        "2024",
        "2025"
      ],
      "series": [
        {
          "name": "Housing starts",
          "data": [
            240267,
            245367,
            259028
          ],
          "color": "teal"
        },
        {
          "name": "CMHC floor, 430,000",
          "data": [
            430000,
            430000,
            430000
          ],
          "color": "red",
          "type": "line"
        }
      ],
      "yTitle": "Housing starts, homes",
      "kind": "people",
      "max": 520000
    },
    "study-shares": {
      "aria": "New immigrants accounted for 11 percent of the rise in house values nationally, 21 percent in the 53 biggest cities, and 13 percent of the rise in rents in those cities, 2006 to 2021.",
      "labels": [
        "House values, Canada",
        "House values, big cities",
        "Rents, big cities"
      ],
      "series": [
        {
          "name": "Share linked to new immigrants",
          "data": [
            11,
            21,
            13
          ],
          "color": "teal"
        }
      ],
      "highlight": 1,
      "horizontal": true,
      "yTitle": "Share of the 2006 to 2021 rise, percent",
      "kind": "percent",
      "decimals": 0
    },
    "vacancy": {
      "aria": "National rental vacancy rate: 1.5 percent in 2023, 2.2 percent in 2024 and 3.1 percent in 2025.",
      "labels": [
        "2023",
        "2024",
        "2025"
      ],
      "series": [
        {
          "name": "Vacancy rate",
          "data": [
            1.5,
            2.2,
            3.1
          ],
          "color": "teal"
        }
      ],
      "highlight": 0,
      "yTitle": "National vacancy rate, percent",
      "kind": "percent",
      "decimals": 1
    },
    "city-rents": {
      "aria": "Asking rent, year over year, October 2026: national down 3.2 percent, Toronto up 1.6, Vancouver up 0.2, Kingston down 12.9.",
      "labels": [
        "Canada",
        "Toronto",
        "Vancouver",
        "Kingston"
      ],
      "series": [
        {
          "name": "Asking rent, year over year",
          "data": [
            -3.2,
            1.6,
            0.2,
            -12.9
          ],
          "color": "teal"
        }
      ],
      "highlight": 3,
      "yTitle": "Asking rent, October 2026 vs October 2025, percent",
      "kind": "percent",
      "decimals": 1
    },
    "avg-price": {
      "aria": "CREA national average price: 816,720 dollars in February 2022 and 678,584 dollars in October 2026.",
      "labels": [
        "Feb 2022",
        "Oct 2026"
      ],
      "series": [
        {
          "name": "National average price",
          "data": [
            816720,
            678584
          ],
          "color": "teal"
        }
      ],
      "highlight": 1,
      "yTitle": "National average price, dollars",
      "kind": "dollar",
      "max": 980000
    },
    "policy-rate": {
      "aria": "WOWA policy-rate milestones: 0.25 percent at the start of the March 2022 hiking cycle, around 5 percent by mid-2023, 2.25 percent before October 28, 2026, and 2.50 percent after that decision.",
      "labels": [
        "Mar 2022",
        "Mid-2023",
        "Before Oct 28",
        "Oct 28, 2026"
      ],
      "series": [
        {
          "name": "Policy rate",
          "data": [
            0.25,
            5,
            2.25,
            2.5
          ],
          "color": "teal"
        }
      ],
      "highlight": 1,
      "barText": [
        "0.25%",
        "around 5%",
        "2.25%",
        "2.50%"
      ],
      "yTitle": "Overnight target, percent",
      "kind": "rate",
      "decimals": 2,
      "max": 6.2
    },
    "mortgage-rates": {
      "aria": "Lowest insured 5-year mortgage rates on WOWA: 4.34 percent fixed and 3.59 percent variable.",
      "labels": [
        "5-year fixed",
        "5-year variable"
      ],
      "series": [
        {
          "name": "Lowest insured rate",
          "data": [
            4.34,
            3.59
          ],
          "color": "teal"
        }
      ],
      "highlight": 0,
      "yTitle": "Lowest insured 5-year rate, percent",
      "kind": "rate",
      "decimals": 2,
      "max": 6
    },
    "payments": {
      "aria": "By our math, the insured payment on the average-priced home at 4.34 percent is about 3,600 dollars a month over 25 years and about 3,280 dollars over 30 years.",
      "labels": [
        "25 years",
        "30 years"
      ],
      "series": [
        {
          "name": "Monthly payment, about",
          "data": [
            3600,
            3280
          ],
          "color": "teal"
        }
      ],
      "highlight": 0,
      "yTitle": "Monthly payment, about, dollars",
      "kind": "dollar",
      "max": 4600
    },
    "wage-gap": {
      "aria": "Wage gap of temporary workers versus Canadian-born workers: minus 9.5 percent in 2015 and minus 22.6 percent in 2024.",
      "labels": [
        "2015",
        "2024"
      ],
      "series": [
        {
          "name": "Wage gap",
          "data": [
            -9.5,
            -22.6
          ],
          "color": "red"
        }
      ],
      "yTitle": "Wage gap vs Canadian-born workers, percent",
      "kind": "percent",
      "decimals": 1,
      "min": -30,
      "max": 0
    },
    "youth-rate": {
      "aria": "Unemployment rate, October 2026: 13.7 percent for ages 15 to 24 and 6.7 percent for all ages.",
      "labels": [
        "Ages 15 to 24",
        "All ages"
      ],
      "series": [
        {
          "name": "Unemployment rate",
          "data": [
            13.7,
            6.7
          ],
          "color": "teal"
        }
      ],
      "highlight": 0,
      "yTitle": "Unemployment rate, October 2026, percent",
      "kind": "percent",
      "decimals": 1
    },
    "long-statcan": {
      "aria": "Share of unemployed people searching 27 weeks or more, October 2026: 15.2 percent of ages 15 to 24, 23.7 percent of all ages, against a 17.2 percent all-ages average in 2017 to 2019.",
      "labels": [
        "Ages 15 to 24, Oct 2026",
        "All ages, Oct 2026",
        "All ages, 2017 to 2019"
      ],
      "series": [
        {
          "name": "Searching 27 weeks or more",
          "data": [
            15.2,
            23.7,
            17.2
          ],
          "color": "teal"
        }
      ],
      "highlight": 0,
      "horizontal": true,
      "yTitle": "Share of the unemployed, percent",
      "kind": "percent",
      "decimals": 1
    },
    "long-howe": {
      "aria": "C.D. Howe, early 2026, ages 20 to 24: 28 percent of unemployed women and 30 percent of unemployed university graduates had been searching six months or more.",
      "labels": [
        "Unemployed women",
        "Unemployed university grads"
      ],
      "series": [
        {
          "name": "Searching six months or more",
          "data": [
            28,
            30
          ],
          "color": "red"
        }
      ],
      "yTitle": "Share of that unemployed group, percent",
      "kind": "percent",
      "decimals": 0,
      "max": 40
    },
    "entrants": {
      "aria": "By 2025, 65 percent of unemployed men and 74 percent of unemployed women aged 20 to 24 were entering or re-entering the job market.",
      "labels": [
        "Unemployed men",
        "Unemployed women"
      ],
      "series": [
        {
          "name": "Entering or re-entering",
          "data": [
            65,
            74
          ],
          "color": "teal"
        }
      ],
      "yTitle": "Share of unemployed ages 20 to 24, percent",
      "kind": "percent",
      "decimals": 0,
      "max": 100
    },
    "vacancy-drop": {
      "aria": "Job vacancies down nearly 40 percent since early 2023. Vacancies asking for less than a year of experience down about 50 percent from early 2023 to early 2026.",
      "labels": [
        "All vacancies",
        "Under 1 year of experience"
      ],
      "series": [
        {
          "name": "Decline",
          "data": [
            40,
            50
          ],
          "color": "red"
        }
      ],
      "barText": [
        "nearly 40%",
        "about 50%"
      ],
      "yTitle": "Decline since early 2023, percent",
      "kind": "percent",
      "decimals": 0,
      "max": 70
    },
    "wages-cpi": {
      "aria": "October 2026: average hourly wages up 2.2 percent and the consumer price index up 3.1 percent.",
      "labels": [
        "Hourly wages",
        "Consumer prices"
      ],
      "series": [
        {
          "name": "Year over year",
          "data": [
            2.2,
            3.1
          ],
          "color": "teal"
        }
      ],
      "highlight": 1,
      "yTitle": "Change, October 2026 vs October 2025, percent",
      "kind": "percent",
      "decimals": 1,
      "max": 4.5
    },
    "job-finding": {
      "aria": "Job-finding rate: 18.9 percent in October 2026 and 24.6 percent on average in 2017 to 2019.",
      "labels": [
        "Oct 2026",
        "2017 to 2019"
      ],
      "series": [
        {
          "name": "Job-finding rate",
          "data": [
            18.9,
            24.6
          ],
          "color": "teal"
        }
      ],
      "highlight": 0,
      "yTitle": "Job-finding rate, percent",
      "kind": "percent",
      "decimals": 1
    },
    "gdp-person": {
      "aria": "By our math, real GDP per person was about 59,900 dollars in the second quarter of 2019, 61,000 in the second quarter of 2022, 59,800 in the second quarter of 2024 and 60,500 in the second quarter of 2026.",
      "labels": [
        "Q2 2019",
        "Q2 2022",
        "Q2 2024",
        "Q2 2026"
      ],
      "series": [
        {
          "name": "Real GDP per person, about",
          "data": [
            59900,
            61000,
            59800,
            60500
          ],
          "color": "teal"
        }
      ],
      "yTitle": "Chained 2017 dollars per person, about",
      "kind": "dollar"
    },
    "pr-2027": {
      "aria": "The 2027 headline permanent resident target is 380,000. The Canadian Press count of expected admissions is 662,000.",
      "labels": [
        "Headline target",
        "Canadian Press count"
      ],
      "series": [
        {
          "name": "2027 permanent residents",
          "data": [
            380000,
            662000
          ],
          "color": "teal"
        }
      ],
      "highlight": 1,
      "yTitle": "People",
      "kind": "people"
    },
    "arrivals-2025": {
      "aria": "2025 new arrivals versus targets: 114,900 students against 305,900, and 208,515 workers against 367,750.",
      "labels": [
        "Students",
        "Workers"
      ],
      "series": [
        {
          "name": "Arrivals, 2025",
          "data": [
            114900,
            208515
          ],
          "color": "teal"
        },
        {
          "name": "Annual target",
          "data": [
            305900,
            367750
          ],
          "color": "red"
        }
      ],
      "yTitle": "People",
      "kind": "people"
    },
    "arrivals-2026": {
      "aria": "January to September 2026 arrivals versus the full-year target: 83,110 students against 155,000, and 145,045 workers against 230,000.",
      "labels": [
        "Students",
        "Workers"
      ],
      "series": [
        {
          "name": "Arrivals, Jan to Sep",
          "data": [
            83110,
            145045
          ],
          "color": "teal"
        },
        {
          "name": "Full-year target",
          "data": [
            155000,
            230000
          ],
          "color": "red"
        }
      ],
      "yTitle": "People",
      "kind": "people"
    },
    "behind-target": {
      "aria": "About 252,200 regular permanent resident admissions through September 2026, plus about 57,900 one-time admissions counted separately.",
      "labels": [
        "Regular, through Sep",
        "One-time, separate"
      ],
      "series": [
        {
          "name": "Admissions",
          "data": [
            252200,
            57900
          ],
          "color": "teal"
        }
      ],
      "highlight": 0,
      "barText": [
        "about 252,200",
        "about 57,900"
      ],
      "yTitle": "Permanent resident admissions, people",
      "kind": "people"
    },
    "inside-total": {
      "aria": "IRCC reported 393,770 permanent residents in 2025. The 166,525 temporary-to-permanent transitions are inside that total.",
      "labels": [
        "Permanent residents, 2025",
        "Transitions inside that total"
      ],
      "series": [
        {
          "name": "People",
          "data": [
            393770,
            166525
          ],
          "color": "teal"
        }
      ],
      "highlight": 1,
      "horizontal": true,
      "yTitle": "People",
      "kind": "people"
    },
    "permit-holders": {
      "aria": "Study permit holders: 994,660 in December 2023 and 562,325 in September 2026.",
      "labels": [
        "Dec 2023",
        "Sep 2026"
      ],
      "series": [
        {
          "name": "Study permit holders",
          "data": [
            994660,
            562325
          ],
          "color": "teal"
        }
      ],
      "highlight": 1,
      "yTitle": "Study permit holders, people",
      "kind": "people"
    }
  }
};
