/**
 * /heart-attack-statistics/ — target query "heart attack statistics"
 * (Ahrefs, US, 2026-12-01: 200 searches a month, KD 56; cluster with
 * "heart attack statistics by year", "by age", "survival rate statistics",
 * "heart attack stats" and "snow shoveling heart attack statistics").
 * Re-checked 2026-12-05: the questions with the most demand that this page
 * can answer are "heart attack survival rate" (1,000 a month, KD 8),
 * "average age of heart attack" (250), "how common are heart attacks" (200),
 * "what percentage of heart attacks are fatal" (150) and "how many people
 * die from heart attacks each year" (100); the survival, deaths and FAQ
 * sections are worded for them.
 *
 * Every number below must appear in the stored quote of a fact it names
 * (heart-attack-facts.ts); the build fails otherwise. Sentences name the
 * collector inline so they keep their attribution when quoted elsewhere.
 */
import type { StatsPage } from './types';
import { facts, sources } from './heart-attack-facts';

export const heartAttackStatistics: StatsPage = {
  slug: 'heart-attack-statistics',
  keyword: 'heart attack statistics',
  footerLink: 'Heart attack statistics',
  about: {
    name: 'Myocardial infarction',
    alternateName: 'Heart attack',
    sameAs: ['https://www.wikidata.org/wiki/Q12152', 'https://meshb.nlm.nih.gov/record/ui?ui=D009203'],
  },
  title: 'Heart attack statistics 2026: verified US and global data',
  metaDescription:
    'Heart attack statistics traced to CDC, AHA and peer-reviewed sources: how many happen, deaths by year, survival by age, symptoms, risk factors, scans and cost.',
  updated: '2026-12-05',
  nextReview: {
    date: '2027-02-15',
    trigger:
      'The American Heart Association publishes its statistical update each January; every figure taken from it is re-checked against the new edition, and the CDC and CMS figures against their next releases.',
  },

  intro:
    'About 805,000 heart attacks happen in the United States each year, roughly one every 40 seconds, according to the American Heart Association, though that estimate still rests on study data from 2005 to 2014. [src:aha2025] [src:aha2026] Heart attack was the underlying cause of 93,345 US deaths in 2023 [src:aha2026], and the age-adjusted heart attack death rate fell 89% between 1970 and 2022. [src:king2025] Every statistic on this page is traced to the organization that collected it, with the data year shown and the source passage stored in a downloadable dataset.',
  introFacts: ['ha-inc-002', 'ha-inc-003', 'ha-mort-005', 'ha-mort-007'],

  keyStats: [
    'ha-inc-002',
    'ha-mort-005',
    'ha-mort-007',
    'ha-mort-029',
    'ha-mort-015',
    'ha-inc-010',
    'ha-risk-001',
    'ha-inc-006',
    'ha-scan-006',
    'ha-trig-011',
    'ha-scan-023',
  ],

  themes: [
    {
      id: 'how-many',
      heading: 'How many heart attacks happen in the US each year?',
      answer:
        'About 805,000 Americans have a heart attack each year: 605,000 first attacks and 200,000 repeat attacks, according to the American Heart Association. [src:aha2025] The figure is a national estimate built from the ARIC study’s community surveillance for 2005 to 2014, and the 2026 edition of the AHA’s statistics still reports it, so it describes the last decade rather than this year. [src:aha2026]',
      answerFacts: ['ha-inc-001', 'ha-inc-002'],
      stats: [
        {
          id: 'ha-inc-001',
          value: '605,000',
          text: 'About 605,000 Americans have a first heart attack and 200,000 have a recurrent heart attack each year, according to the American Heart Association’s 2026 statistics update, which bases the estimate on data from 2005 to 2014. [src:aha2026]',
          facts: ['ha-inc-001'],
          context: 'The AHA counts repeat heart attacks separately from first ones.',
        },
        {
          id: 'ha-inc-002',
          value: '805,000',
          text: 'The 605,000 first and 200,000 recurrent heart attacks add up to about 805,000 heart attacks a year in the US, of which an estimated 170,000 are silent, meaning without significant symptoms, according to the American Heart Association’s tabulation of ARIC study data for 2005 to 2014. [src:aha2025]',
          facts: ['ha-inc-002'],
        },
        {
          id: 'ha-inc-003',
          value: '40 seconds',
          text: 'Approximately every 40 seconds, someone in the United States has a heart attack, according to the American Heart Association’s 2026 statistics update. The interval is the AHA’s own arithmetic from its annual estimate, not an observed rate. [src:aha2026]',
          facts: ['ha-inc-003'],
        },
        {
          id: 'ha-inc-009',
          text: 'Counting coronary deaths as well as hospitalized heart attacks, the American Heart Association estimates that about 720,000 Americans have a new coronary event and about 335,000 a recurrent one each year. [src:aha2025]',
          facts: ['ha-inc-009'],
          context: 'This is a different, wider measure than the 805,000 heart attack estimate; the two should not be added or compared directly.',
        },
        {
          id: 'ha-inc-008',
          value: '65.6 / 72.0',
          text: 'The average age at a first heart attack in the US is 65.6 years for men and 72.0 years for women, according to the American Heart Association’s 2026 statistics update. [src:aha2026]',
          facts: ['ha-inc-008'],
        },
        {
          id: 'ha-inc-006',
          value: '45%+',
          text: 'In the ARIC cohort of 9,498 middle-aged adults followed for a median of 8.9 years, 317 had a silent heart attack found only on a routine ECG and 386 had a clinically recognized one, so silent heart attacks made up over 45% of new heart attacks, according to a study in Circulation. [src:zhang2016]',
          facts: ['ha-inc-006'],
          context: 'Silent heart attacks were associated with a worse long-term outlook in the same study, which is why the AHA and CDC single them out.',
        },
        {
          id: 'ha-inc-007',
          text: 'Men had both silent and recognized heart attacks more often than women in ARIC: 5.08 vs 2.93 silent and 7.96 vs 2.25 recognized heart attacks per 1,000 person-years. [src:zhang2016]',
          facts: ['ha-inc-007'],
          context: 'Among women in this cohort, silent heart attacks outnumbered recognized ones.',
        },
        {
          id: 'ha-inc-025',
          text: 'Of 9 million US adults hospitalized with a heart attack from 2005 to 2019, 72% had an NSTEMI and 28% a STEMI, the type that shows ST-segment elevation on an ECG, according to an analysis of the National Inpatient Sample in Current Problems in Cardiology. [src:ashraf2023]',
          facts: ['ha-inc-025'],
          context: 'Hospital records only, so heart attacks that never reach a hospital are not in this split.',
        },
        {
          id: 'ha-inc-026',
          value: '48.6% / 31.7%',
          text: 'At age 40, the lifetime risk of developing coronary heart disease was 48.6% for men and 31.7% for women, and at age 70 it was 34.9% and 24.2%, among 7,733 Framingham Heart Study participants first examined in 1971 to 1975, according to a 1999 study in The Lancet. [src:lloydjones1999]',
          facts: ['ha-inc-026'],
          context: 'This is coronary heart disease, which counts angina and coronary death as well as heart attack, in one community examined half a century ago. We found no newer US lifetime figure for heart attack alone.',
        },
      ],
    },
    {
      id: 'who-has-had-one',
      heading: 'How many Americans have had a heart attack, by age, sex and state?',
      answer:
        'About 9.3 million US adults aged 20 and older, or 3.2%, have had a heart attack, based on 2017 to 2020 national exam survey data. [src:aha2025] The share climbs steeply with age, from 0.3% of adults under 45 to 8.8% of those 75 and older in CDC’s 2025 National Health Interview Survey, and is highest in West Virginia. [src:nhis2025] [src:brfss]',
      answerFacts: ['ha-inc-010', 'ha-inc-014', 'ha-inc-015'],
      stats: [
        {
          id: 'ha-inc-010',
          value: '9.3 million',
          text: 'About 9.3 million US adults aged 20 and older (3.2%) have had a heart attack, based on 2017–2020 NHANES data tabulated in the American Heart Association’s 2025 statistics update. [src:aha2025]',
          facts: ['ha-inc-010'],
        },
        {
          id: 'ha-inc-011',
          text: 'Men are more likely than women to have had a heart attack: 4.5% of US men vs 2.1% of US women aged 20 and older (NHANES 2017–2020), according to the American Heart Association. [src:aha2025]',
          facts: ['ha-inc-011', 'ha-inc-010'],
        },
        {
          id: 'ha-inc-012',
          text: 'In 2025, 2.8% of US adults said a doctor had ever told them they had a heart attack, according to CDC’s National Health Interview Survey. [src:nhis2025]',
          facts: ['ha-inc-012'],
        },
        {
          id: 'ha-inc-013',
          text: 'In the same 2025 survey, 3.7% of men and 2% of women reported ever having had a heart attack, according to CDC. [src:nhis2025]',
          facts: ['ha-inc-013', 'ha-inc-012'],
        },
        {
          id: 'ha-inc-014',
          text: 'Having had a heart attack is rare before middle age and common after 75: in 2025, 0.3% of US adults aged 18–44, 3.3% of those 45–64, 5.9% of those 65–74 and 8.8% of those 75 and older reported one, according to CDC’s National Health Interview Survey. [src:nhis2025]',
          facts: ['ha-inc-014', 'ha-inc-012'],
        },
        {
          id: 'ha-inc-027',
          text: 'In 2025, 3.1% of White adults, 2.1% of Black adults, 1.7% of Hispanic adults and 1.6% of Asian adults in the US said a doctor had told them they had a heart attack, according to CDC’s National Health Interview Survey. [src:nhis2025]',
          facts: ['ha-inc-027'],
          context: 'Race groups are single-race as the survey labels them. The dataset gives no estimate for American Indian, Alaska Native or Pacific Islander adults.',
        },
        {
          id: 'ha-inc-029',
          text: 'Having had a heart attack is more common outside cities: 4.3% of US adults in nonmetropolitan counties reported one in 2025, against 2.1% in large central metro counties, according to CDC’s National Health Interview Survey. [src:nhis2025]',
          facts: ['ha-inc-029'],
        },
        {
          id: 'ha-inc-028',
          text: 'The share of US adults who report ever having had a heart attack has barely moved year to year: 3.1% in 2019, 3% in every year from 2020 to 2024 and 2.8% in 2025, according to CDC’s National Health Interview Survey. [src:nhis2025]',
          facts: ['ha-inc-028'],
          context: 'The survey’s margins of error overlap across all seven years, so this is not evidence of a fall.',
        },
        {
          id: 'ha-inc-015',
          text: 'West Virginia had the highest share of adults ever told they had a heart attack in 2025 (7.08%) and Utah the lowest of the reporting states (2.68%), against a state median of 4.2%, according to CDC’s Behavioral Risk Factor Surveillance System. The District of Columbia was lower still, at 2.17%. [src:brfss]',
          facts: ['ha-inc-015'],
          context: 'These are crude rates: states with older populations rank higher partly because of age.',
        },
        {
          id: 'ha-inc-016',
          text: 'In 2024, the last BRFSS year with data for every state, West Virginia (7.02%) and Kentucky (6.6%) had the highest shares of adults ever told they had a heart attack and Utah the lowest (2.83%), against a state median of 4.5%, according to CDC. [src:brfss]',
          facts: ['ha-inc-016'],
        },
        {
          id: 'ha-inc-017',
          text: 'On an age-adjusted basis, 4.5% of BRFSS respondents in 2022 had been told they had a heart attack, from 6.1% in West Virginia to 2.8% in Colorado, according to the American Heart Association’s 2025 statistics update. [src:aha2025]',
          facts: ['ha-inc-017'],
        },
      ],
      chart: {
        id: 'chart-prevalence-by-age',
        title: 'Having had a heart attack rises from 0.3% of adults under 45 to 8.8% at 75 and older',
        alt: 'Bar chart of the share of US adults who have ever had a heart attack by age group in 2025, rising from 0.3% at ages 18 to 44 to 8.8% at 75 and older.',
        unit: '% of adults, 2025',
        max: 10,
        bars: [
          { label: 'Ages 18–44', value: 0.3, display: '0.3%' },
          { label: 'Ages 45–64', value: 3.3, display: '3.3%' },
          { label: 'Ages 65–74', value: 5.9, display: '5.9%' },
          { label: 'Ages 75+', value: 8.8, display: '8.8%', highlight: true },
        ],
        sourceLine: 'CDC National Health Interview Survey, 2025',
        facts: ['ha-inc-014', 'ha-inc-012'],
        sourceId: 'nhis2025',
      },
    },
    {
      id: 'young-adults',
      heading: 'Are heart attacks becoming more common in younger adults?',
      answer:
        'Younger adults make up a growing share of heart attack hospitalizations, especially women. In four US communities tracked by the ARIC study, patients aged 35 to 54 rose from 27% to 32% of heart attack admissions among 35- to 74-year-olds between 1995–1999 and 2010–2014. [src:arora2019] Heart attack death rates among younger adults have also risen since 2018 in several racial and ethnic groups. [src:jacc2026]',
      answerFacts: ['ha-inc-018', 'ha-mort-013'],
      stats: [
        {
          id: 'ha-inc-018',
          text: 'Adults aged 35 to 54 accounted for a growing share of heart attack hospitalizations in four US communities, rising from 27% in 1995–1999 to 32% in 2010–2014 of admissions among patients aged 35 to 74, according to the ARIC Community Surveillance study in Circulation. [src:arora2019]',
          facts: ['ha-inc-018'],
        },
        {
          id: 'ha-inc-019',
          text: 'Among women hospitalized for a heart attack, the share aged 35 to 54 rose from 21% to 31% over the same two decades, while among men it barely moved, from 30% to 33%, according to the ARIC study. [src:arora2019]',
          facts: ['ha-inc-019', 'ha-inc-018'],
        },
        {
          id: 'ha-mort-013',
          text: 'Heart attack death rates among younger US adults have risen since 2018 across several racial and ethnic groups, most sharply among non-Hispanic Black and Hispanic adults, according to JACC’s Cardiovascular Statistics in the United States, 2026. [src:jacc2026]',
          facts: ['ha-mort-013'],
        },
        {
          id: 'ha-scan-012',
          text: 'Of 1,475 adults who had a first heart attack at 50 or younger and were not on a statin, only 49% would have qualified for one under the 2013 ACC/AHA guidelines and 29% under the 2016 USPSTF recommendations, according to the Partners YOUNG-MI Registry. [src:singh2017]',
          facts: ['ha-scan-012'],
          context: 'Standard risk scores miss many young people who go on to have a heart attack.',
        },
        {
          id: 'ha-scan-010',
          text: 'Among 17,285 adults aged 30 to 50 scanned in the CAC Consortium and CARDIA studies, 30.1% already had detectable coronary calcium, according to a 2025 study in Circulation: Cardiovascular Imaging. [src:cacc2025]',
          facts: ['ha-scan-010'],
          context: 'The CAC Consortium sample was referred for scans by doctors, so it is not representative of all adults that age.',
        },
        {
          id: 'ha-scan-011',
          text: 'With two cardiovascular risk factors, coronary calcium was estimated to become detectable at 36.1 years in White men, 41.9 in Black men, 47.6 in White women and 51.6 in Black women, according to the same study’s model. [src:cacc2025]',
          facts: ['ha-scan-011'],
        },
      ],
    },
    {
      id: 'deaths',
      heading: 'How many people die of heart attacks each year?',
      answer:
        'Heart attack was the underlying cause of 93,345 US deaths in 2023, down from 103,905 in 2022. [src:aha2026] [src:aha2025] Coronary heart disease, the artery disease behind most heart attacks, was the underlying cause of 349,470 deaths in 2023. [src:aha2026] Heart disease of all kinds remained the leading cause of death in the US in 2024, with 683,491 deaths. [src:nchs-db548]',
      answerFacts: ['ha-mort-005', 'ha-mort-030', 'ha-mort-004', 'ha-mort-001'],
      stats: [
        {
          id: 'ha-mort-005',
          value: '93,345',
          text: 'Heart attack (myocardial infarction) was the underlying cause of 93,345 US deaths in 2023, an age-adjusted rate of 21.9 per 100,000, according to the American Heart Association’s 2026 statistics update. [src:aha2026]',
          facts: ['ha-mort-005'],
          context: 'Death certificates code many heart attack deaths as chronic ischemic heart disease or sudden death, so this undercounts heart attack’s full toll.',
        },
        {
          id: 'ha-mort-030',
          text: 'Heart attack deaths in the US fell from 109,199 in 2020 and 109,097 in 2021 to 103,905 in 2022 and 93,345 in 2023, according to four successive editions of the American Heart Association’s statistics update. [src:aha2023] [src:aha2024] [src:aha2025] [src:aha2026]',
          facts: ['ha-mort-032', 'ha-mort-031', 'ha-mort-030', 'ha-mort-005'],
          context: 'Counts of deaths with heart attack as the underlying cause, all ages.',
        },
        {
          id: 'ha-mort-any-2022',
          text: 'Heart attack was mentioned somewhere on the death certificate in 151,312 US deaths in 2022, against 103,905 in which it was the underlying cause, according to the American Heart Association’s 2025 statistics update. [src:aha2025]',
          facts: ['ha-mort-030'],
        },
        {
          id: 'ha-mort-034',
          text: 'In 2022, 79% of US coronary heart disease deaths, 294,458 in all, occurred out of hospital or in a hospital emergency department, according to the American Heart Association. [src:aha2025]',
          facts: ['ha-mort-034'],
          context: 'This is all coronary heart disease, not heart attack alone.',
        },
        {
          id: 'ha-mort-035',
          text: 'A heart attack death in the US in 2022 cost an estimated average of 14.6 years of life, according to the American Heart Association. [src:aha2025]',
          facts: ['ha-mort-035'],
        },
        {
          id: 'ha-mort-004',
          value: '349,470',
          text: 'Coronary heart disease was the underlying cause of 349,470 US deaths in 2023, down from 371,506 in 2022, according to the American Heart Association. [src:aha-news2026]',
          facts: ['ha-mort-004'],
        },
        {
          id: 'ha-mort-001',
          text: 'Heart disease was the leading cause of death in the US in 2024, killing 683,491 people (22.2% of all deaths), according to final data from CDC’s National Center for Health Statistics. [src:nchs-db548]',
          facts: ['ha-mort-001'],
        },
        {
          id: 'ha-mort-002',
          text: 'The US age-adjusted heart disease death rate fell 2.8% from 2023 to 2024, from 162.1 to 157.6, even as the number of deaths rose, according to the National Center for Health Statistics. [src:nchs-db548]',
          facts: ['ha-mort-002', 'ha-mort-001'],
        },
        {
          id: 'ha-mort-003',
          text: 'Provisional 2025 data show heart disease deaths rising again to 694,708, from 683,491 in 2024, keeping heart disease the leading US cause of death, according to the National Center for Health Statistics. [src:nchs-vsrr044]',
          facts: ['ha-mort-003'],
          context: 'Provisional counts change when final data are released.',
        },
        {
          id: 'ha-mort-023',
          text: 'US men die of heart attack at a higher rate than women: 29.5 vs 15.4 deaths per 100,000 (age-adjusted) in 2023, according to the American Heart Association. [src:aha2026-males]',
          facts: ['ha-mort-023'],
        },
        {
          id: 'ha-mort-024',
          text: 'In 2023, 137,252 US women died of coronary heart disease (39.3% of all coronary deaths) and 36,916 died of a heart attack (39.5% of heart attack deaths), according to the American Heart Association. [src:aha2026-females]',
          facts: ['ha-mort-024'],
        },
        {
          id: 'ha-mort-022',
          text: 'Black men had the highest US coronary heart disease death rate in 2023, 131.5 per 100,000 (age-adjusted), against 119.0 for White men, 70.0 for Black women and 58.7 for White women, and 82.2 for all US individuals, according to the American Heart Association. [src:aha2026-black] [src:aha2026-white]',
          facts: ['ha-mort-022', 'ha-mort-028'],
        },
      ],
      chart: {
        id: 'chart-chd-death-rates',
        title: 'Coronary heart disease death rates run from 58.7 per 100,000 for White women to 131.5 for Black men',
        alt: 'Bar chart of US age-adjusted coronary heart disease death rates per 100,000 in 2023: Black men 131.5, White men 119.0, Black women 70.0, White women 58.7, all people 82.2.',
        unit: 'Deaths per 100,000, age-adjusted, 2023',
        max: 140,
        bars: [
          { label: 'Black men', value: 131.5, display: '131.5', highlight: true },
          { label: 'White men', value: 119.0, display: '119.0' },
          { label: 'All US individuals', value: 82.2, display: '82.2' },
          { label: 'Black women', value: 70.0, display: '70.0' },
          { label: 'White women', value: 58.7, display: '58.7' },
        ],
        sourceLine: 'AHA 2026 fact sheets, NCHS deaths for 2023',
        facts: ['ha-mort-022', 'ha-mort-028'],
        sourceId: 'aha2026-black',
      },
      table: {
        caption: 'Heart attack deaths by year, United States (underlying cause and any mention on the death certificate)',
        columns: ['Year', 'Underlying cause', 'Any mention', 'AHA edition'],
        rows: [
          ['2018', '108,610', '147,965', '2021'],
          ['2020', '109,199', '158,724', '2023'],
          ['2021', '109,097', '162,350', '2024'],
          ['2022', '103,905', '151,312', '2025'],
          ['2023', '93,345', 'Not in the fact sheet', '2026'],
        ],
        note: 'Each row is from the mortality section of that year’s American Heart Association statistics update. One year is missing between the first two rows because the edition that reported it could not be read in full. [src:aha2021] [src:aha2023] [src:aha2024] [src:aha2025] [src:aha2026]',
        facts: ['ha-mort-033', 'ha-mort-032', 'ha-mort-031', 'ha-mort-030', 'ha-mort-005'],
        sourceId: 'aha2025',
      },
    },
    {
      id: 'trends',
      heading: 'Are heart attack death rates going down?',
      answer:
        'Yes, over the long run, by a lot. The US age-adjusted death rate from heart attack fell 89% between 1970 and 2022, from 354 to 40 per 100,000 adults aged 25 and older. [src:king2025] Progress has slowed since: the rate rose from 39.4 per 100,000 in 2019 to 41.4 in 2021, partly because of the COVID-19 pandemic. [src:jacc2026]',
      answerFacts: ['ha-mort-007', 'ha-mort-012'],
      stats: [
        {
          id: 'ha-mort-007',
          value: '89%',
          text: 'The US age-adjusted death rate from heart attack fell 89% between 1970 and 2022, from 354 to 40 per 100,000 adults aged 25 and older, according to a Stanford-led analysis of CDC death data in the Journal of the American Heart Association. [src:king2025]',
          facts: ['ha-mort-007'],
        },
        {
          id: 'ha-mort-008',
          text: 'Heart attacks made up 54% of US ischemic heart disease deaths in 1970 (356,984 deaths) but only 29% in 2022 (108,651 deaths), with chronic ischemic heart disease making up the rest, according to the same study. [src:king2025]',
          facts: ['ha-mort-008'],
        },
        {
          id: 'ha-mort-009',
          text: 'Ischemic (coronary) disease caused 91% of US heart disease deaths in 1970 but 53% in 2022. [src:king2025]',
          facts: ['ha-mort-009'],
        },
        {
          id: 'ha-mort-010',
          text: 'While heart attack death rates collapsed, age-adjusted death rates from other heart conditions rose 81% from 1970 to 2022, including increases of 146% for heart failure, 106% for hypertensive heart disease and 450% for arrhythmias. [src:king2025]',
          facts: ['ha-mort-010'],
          context: 'More people now survive a heart attack and live longer with a damaged heart; coding changes also play a part.',
        },
        {
          id: 'ha-mort-011',
          text: 'Overall US age-adjusted heart disease mortality fell 66% from 1970 to 2022, from 761 to 258 per 100,000 adults aged 25 and older. [src:king2025]',
          facts: ['ha-mort-011', 'ha-mort-007'],
        },
        {
          id: 'ha-mort-012',
          text: 'After falling from 380.3 to 39.4 per 100,000 between 1968 and 2019, the US age-adjusted heart attack death rate rose to 41.4 per 100,000 by 2021, partly because of the COVID-19 pandemic, according to JACC’s Cardiovascular Statistics in the United States, 2026. [src:jacc2026]',
          facts: ['ha-mort-012'],
        },
        {
          id: 'ha-mort-006',
          text: 'From 2013 to 2023 the US coronary heart disease death rate fell 19.9%, but the number of coronary deaths fell only 5.6%, according to the American Heart Association’s 2026 statistics update. [src:aha2026]',
          facts: ['ha-mort-006'],
          context: 'A growing, ageing population keeps the count high even as each person’s risk falls.',
        },
      ],
      table: {
        caption: 'US heart disease death rates, 1970 vs 2022 (age-adjusted, adults 25+, per 100,000)',
        columns: ['Cause', '1970', '2022', 'Change'],
        rows: [
          ['Heart attack (acute MI)', '354', '40', '−89%'],
          ['All ischemic heart disease', '693', '135', '−81%'],
          ['All heart disease', '761', '258', '−66%'],
          ['Other heart disease subtypes', '68', '123', '+81%'],
        ],
        note: 'Rates use adults aged 25 and older, so they are not comparable with all-ages rates such as the AHA’s 21.9 per 100,000 for heart attack in 2023. [src:king2025]',
        facts: ['ha-mort-007', 'ha-mort-011', 'ha-mort-010', 'ha-mort-005'],
        sourceId: 'king2025',
      },
    },
    {
      id: 'survival',
      heading: 'What is the heart attack survival rate?',
      answer:
        'Most people who have a heart attack survive it. About 14% die of it, on the American Heart Association’s estimate from 2005 to 2014 data. [src:aha2025] Among Medicare patients admitted to a hospital, 11.9% die within 30 days, the national rate for July 2022 to June 2025 [src:cms-mort], down from 20.0% in 1995. [src:jacc2026] Survival falls with age: within 1 year of a first heart attack, 3% to 10% of people aged 45 to 64 die and 19% to 31% of those 75 and older, depending on sex and race. [src:aha2025] The greater danger is before the hospital: cardiac arrest outside a hospital, often triggered by a heart attack, is survived to discharge by about one person in ten. [src:cares2025-national]',
      answerFacts: ['ha-mort-029', 'ha-mort-015', 'ha-mort-014', 'ha-mort-036', 'ha-risk-016'],
      stats: [
        {
          id: 'ha-mort-029',
          value: '14%',
          text: 'About 14% of people in the US who have a heart attack die of it, according to the American Heart Association’s tabulation of ARIC community surveillance data for 2005 to 2014. For coronary events, a wider measure that also counts deaths from coronary heart disease, the share is about 35%. [src:aha2025]',
          facts: ['ha-mort-029', 'ha-inc-009'],
          context: 'From the same 2005 to 2014 data as the 805,000 estimate, so it is not a current measurement. The source does not say over what period deaths were counted.',
        },
        {
          id: 'ha-mort-036',
          text: 'Within 1 year of a first heart attack, 18% of men and 23% of women aged 45 and older die, based on pooled data from six US cohort studies for 1995 to 2012, according to the American Heart Association’s 2025 statistics update. [src:aha2025]',
          facts: ['ha-mort-036'],
          context: 'The AHA notes that women have heart attacks at older ages than men, which is part of the gap.',
        },
        {
          id: 'ha-mort-037',
          text: 'Within 5 years of a first heart attack, 36% of men and 47% of women aged 45 and older die, according to the same pooled cohort data for 1995 to 2012. [src:aha2025]',
          facts: ['ha-mort-037'],
          context: 'Deaths from any cause.',
        },
        {
          id: 'ha-mort-038',
          text: 'Median survival after a first heart attack at age 45 or older is 8.2 years for men and 5.5 years for women, according to the American Heart Association’s 2025 statistics update. [src:aha2025]',
          facts: ['ha-mort-038'],
        },
        {
          id: 'ha-mort-039',
          text: 'Within 5 years of a first heart attack, 16% of men and 22% of women aged 45 and older develop heart failure, according to the American Heart Association’s 2025 statistics update. [src:aha2025]',
          facts: ['ha-mort-039'],
        },
        {
          id: 'ha-mort-015',
          value: '11.9%',
          text: 'About 11.9% of Medicare heart attack patients die within 30 days of hospital admission, the national rate for July 2022 to June 2025, according to the Centers for Medicare & Medicaid Services. [src:cms-mort]',
          facts: ['ha-mort-015'],
          context: 'Covers Medicare and VA patients, who are older than heart attack patients overall, and deaths from any cause.',
        },
        {
          id: 'ha-mort-014',
          text: 'Among Medicare patients hospitalized for a heart attack, 30-day mortality fell from 20.0% in 1995 to 12.4% in 2014 and in-hospital mortality from 15.4% to 7.3%, according to JACC’s Cardiovascular Statistics in the United States, 2026. [src:jacc2026]',
          facts: ['ha-mort-014'],
        },
        {
          id: 'ha-mort-016',
          text: 'About 14.4% of Medicare heart attack patients are readmitted to a hospital within 30 days, the national rate for July 2023 to June 2025, according to the Centers for Medicare & Medicaid Services, down from 21.0% in 1995. [src:cms-readm] [src:jacc2026]',
          facts: ['ha-mort-016', 'ha-mort-014'],
        },
        {
          id: 'ha-mort-017',
          text: 'Among older Medicare patients who survived a heart attack, 5.3% had another within a year, a median of 115 days after discharge, according to a study in the Journal of the American Heart Association. [src:wang2020]',
          facts: ['ha-mort-017'],
        },
        {
          id: 'ha-mort-018',
          text: 'In the first year after a heart attack, US women had 72.3 recurrent heart attacks per 1,000 person-years in 2017 and men 81.3, down from 89.2 and 94.2 in 2008, according to a study of commercial and Medicare claims in Circulation. [src:peters2020]',
          facts: ['ha-mort-018'],
        },
        {
          id: 'ha-mort-021',
          text: 'Within five years of a first heart attack, 11% to 21% of White adults aged 45 and older had another heart attack or died of coronary disease, depending on age and sex, based on pooled 1995–2012 cohort data, according to the American Heart Association. [src:aha2025-white]',
          facts: ['ha-mort-021'],
        },
        {
          id: 'ha-mort-020',
          text: 'Within five years of a first heart attack, 28% of Black women and 16% of Black men aged 45 to 64 die, based on pooled 1995–2012 cohort data, according to the American Heart Association. [src:aha2025-black]',
          facts: ['ha-mort-020'],
          context: 'These long-term figures come from older cohorts; the AHA has not published newer ones.',
        },
        {
          id: 'ha-scan-027',
          text: 'Over 26 years of follow-up in the Framingham Study, half of sudden deaths in men and 70% in women occurred without prior coronary heart disease, according to Kannel and colleagues. [src:kannel1984]',
          facts: ['ha-scan-027'],
          context: 'For many people, the first sign of coronary disease is the event itself.',
        },
        {
          id: 'ha-risk-016',
          text: '10.5% of people who had a non-traumatic cardiac arrest outside a hospital in 2025 survived to hospital discharge, according to the Cardiac Arrest Registry to Enhance Survival. A cardiac arrest is an electrical failure of the heart, not the same thing as a heart attack, though a heart attack can cause one. [src:cares2025-national]',
          facts: ['ha-risk-016'],
        },
      ],
      table: {
        caption: 'Heart attack survival by age: share who die within 1 and 5 years of a first heart attack (pooled US cohorts, 1995–2012)',
        columns: ['Age at first heart attack', 'Group', 'Die within 1 year', 'Die within 5 years'],
        rows: [
          ['45 and older', 'Men', '18%', '36%'],
          ['45 and older', 'Women', '23%', '47%'],
          ['45 to 64', 'White men', '3%', '11%'],
          ['45 to 64', 'White women', '5%', '17%'],
          ['45 to 64', 'Black men', '9%', '16%'],
          ['45 to 64', 'Black women', '10%', '28%'],
          ['65 to 74', 'White men', '14%', '25%'],
          ['65 to 74', 'White women', '18%', '30%'],
          ['65 to 74', 'Black men', '22%', '33%'],
          ['65 to 74', 'Black women', '21%', '44%'],
          ['75 and older', 'White men', '27%', '55%'],
          ['75 and older', 'White women', '29%', '60%'],
          ['75 and older', 'Black men', '19%', '61%'],
          ['75 and older', 'Black women', '31%', '64%'],
        ],
        note: 'An unpublished NHLBI tabulation of six cohort studies, printed in the American Heart Association’s 2025 statistics update without confidence intervals or group sizes, so single cells should be read with caution. Deaths are from any cause. [src:aha2025]',
        facts: ['ha-mort-036', 'ha-mort-037'],
        sourceId: 'aha2025',
      },
    },
    {
      id: 'symptoms',
      heading: 'How many people recognize the symptoms of a heart attack?',
      answer:
        'Only about half. In 2017, 50.2% of US adults knew all five common heart attack symptoms, although 94.9% knew to call 9-1-1, according to a CDC analysis of the National Health Interview Survey. [src:mmwr2019] Most heart attack patients, women included, have chest pain: 87.0% of women and 89.5% of men in the VIRGO study of young patients. [src:lichtman2018]',
      answerFacts: ['ha-risk-001', 'ha-risk-002', 'ha-myth-005'],
      stats: [
        {
          id: 'ha-risk-001',
          value: '50.2%',
          text: 'Only 50.2% of US adults knew all five common heart attack symptoms in 2017, up from 39.6% in 2008, according to a CDC analysis of the National Health Interview Survey. [src:mmwr2019]',
          facts: ['ha-risk-001'],
          context: 'The five: chest pain; pain in the jaw, neck or back; weakness or light-headedness; arm or shoulder pain; shortness of breath.',
        },
        {
          id: 'ha-risk-002',
          text: '94.9% of US adults knew to call 9-1-1 if someone was having a heart attack in 2017, according to the same CDC analysis. [src:mmwr2019]',
          facts: ['ha-risk-002'],
        },
        {
          id: 'ha-risk-003',
          text: 'Men were less likely than women to know all five heart attack symptoms in 2017 (45.6% vs 54.4%, adjusted), according to CDC. [src:mmwr2019]',
          facts: ['ha-risk-003', 'ha-risk-001'],
        },
        {
          id: 'ha-risk-004',
          text: 'In 2017, 33.5% of Asian adults, 38.9% of Hispanic adults and 43.1% of Black adults knew all five heart attack symptoms, against 54.8% of White adults, according to CDC (adjusted figures). [src:mmwr2019]',
          facts: ['ha-risk-004', 'ha-risk-001'],
        },
        {
          id: 'ha-myth-005',
          text: 'Most women having a heart attack do have chest pain: among young heart attack patients in the VIRGO study, 87.0% of women and 89.5% of men presented with chest pain, pressure, tightness or discomfort, according to Circulation. [src:lichtman2018]',
          facts: ['ha-myth-005'],
        },
        {
          id: 'ha-myth-006',
          text: 'Pooling studies of patients with acute coronary syndromes, chest pain was the most common heart attack symptom in both sexes (pooled prevalence 74% in women and 79% in men), though women more often also had nausea, shortness of breath or pain between the shoulder blades, according to a meta-analysis in the Journal of the American Heart Association. [src:vanoosterhout2020]',
          facts: ['ha-myth-006'],
        },
        {
          id: 'ha-risk-008',
          text: 'In a US registry of heart attack patients from 1994 to 2006, 42.0% of women and 30.7% of men arrived without chest pain, according to the National Registry of Myocardial Infarction study in JAMA. [src:canto2012]',
          facts: ['ha-risk-008'],
          context: 'That registry relied on hospital charts of older patients; the VIRGO interviews of younger patients found far fewer without chest pain.',
        },
        {
          id: 'ha-risk-012',
          text: 'The median time from symptom onset to an artery-opening procedure was 148 minutes for STEMI patients who arrived by ambulance, 195 minutes for those who walked in and 240 minutes for those transferred from another hospital, among US patients treated in 2018–2021, according to JAMA. [src:jollis2022]',
          facts: ['ha-risk-012'],
          context: 'Calling 9-1-1 rather than driving in gets treatment started sooner.',
        },
        {
          id: 'ha-risk-013',
          text: 'US treatment-time goals for the most serious heart attacks were not met in most quarters of 2018–2021, and only 17% of patients transferred between hospitals were treated within 120 minutes, according to the same registry study. [src:jollis2022]',
          facts: ['ha-risk-013', 'ha-risk-012'],
        },
        {
          id: 'ha-risk-014',
          text: 'Bystanders performed CPR in 42.5% of out-of-hospital cardiac arrests in 2025, according to the Cardiac Arrest Registry to Enhance Survival. [src:cares2025]',
          facts: ['ha-risk-014'],
        },
        {
          id: 'ha-risk-015',
          text: 'A bystander applied a defibrillator (AED) in only 13.9% of out-of-hospital cardiac arrests that happened in public in 2025, according to the same registry. [src:cares2025]',
          facts: ['ha-risk-015'],
        },
      ],
      chart: {
        id: 'chart-symptom-awareness',
        title: '33.5% of Asian adults knew all five heart attack symptoms, against 54.8% of White adults',
        alt: 'Bar chart of the share of US adults who knew all five heart attack symptoms in 2017, adjusted: White 54.8%, women 54.4%, men 45.6%, Black 43.1%, Hispanic 38.9%, Asian 33.5%.',
        unit: '% knowing all five symptoms, 2017',
        max: 60,
        bars: [
          { label: 'White adults', value: 54.8, display: '54.8%' },
          { label: 'Women', value: 54.4, display: '54.4%' },
          { label: 'All adults', value: 50.2, display: '50.2%' },
          { label: 'Men', value: 45.6, display: '45.6%' },
          { label: 'Black adults', value: 43.1, display: '43.1%' },
          { label: 'Hispanic adults', value: 38.9, display: '38.9%' },
          { label: 'Asian adults', value: 33.5, display: '33.5%', highlight: true },
        ],
        sourceLine: 'CDC MMWR, NHIS 2017, adjusted',
        facts: ['ha-risk-001', 'ha-risk-003', 'ha-risk-004'],
        sourceId: 'mmwr2019',
      },
    },
    {
      id: 'awareness',
      heading: 'Do Americans know heart disease is the leading cause of death?',
      answer:
        'About half do not. In an online Harris Poll run for the American Heart Association in November 2023, 51% did not name heart disease as the leading cause of death. [src:harris2024] Among women, awareness fell from 65% in 2009 to 44% in 2019 in the AHA’s national surveys. [src:cushman2021]',
      answerFacts: ['ha-risk-005', 'ha-risk-007'],
      stats: [
        {
          id: 'ha-risk-005',
          text: '51% of US adults did not know that heart disease is the leading cause of death in the US, according to a November 2023 Harris Poll conducted online on behalf of the American Heart Association. [src:harris2024]',
          facts: ['ha-risk-005'],
          context: 'The poll was commissioned by the AHA and used an opt-in online panel.',
        },
        {
          id: 'ha-risk-006',
          text: 'In the same poll, 49% of adults named heart disease as the leading cause of death, 18% named cancer and 16% said they didn’t know. [src:harris2024]',
          facts: ['ha-risk-006'],
        },
        {
          id: 'ha-risk-007',
          text: 'US women’s awareness that heart disease is their leading cause of death fell from 65% in 2009 to 44% in 2019, according to American Heart Association national surveys published in Circulation. [src:cushman2021]',
          facts: ['ha-risk-007'],
        },
      ],
    },
    {
      id: 'risk-factors',
      heading: 'Which risk factors lead to heart attacks, and how common are they?',
      answer:
        'Nine modifiable risk factors, including abnormal blood lipids, smoking, high blood pressure, diabetes and abdominal obesity, accounted for 90% of the population attributable risk of heart attack in men and 94% in women in the international INTERHEART study. [src:interheart] In the US, 47.7% of adults had high blood pressure in 2021–2023, and only 20.7% of them had it under control. [src:nchs-db511]',
      answerFacts: ['ha-risk-023', 'ha-risk-017', 'ha-risk-018'],
      stats: [
        {
          id: 'ha-risk-023',
          value: '90% / 94%',
          text: 'Collectively, nine potentially modifiable risk factors accounted for 90% of the population attributable risk of heart attack in men and 94% in women in the INTERHEART case-control study, published in The Lancet. [src:interheart]',
          facts: ['ha-risk-023'],
          context: 'Attributable-risk shares overlap and do not add up neatly, and they describe populations, not any one person.',
        },
        {
          id: 'ha-risk-017',
          text: '47.7% of US adults had hypertension in August 2021–August 2023, according to CDC’s National Center for Health Statistics. [src:nchs-db511]',
          facts: ['ha-risk-017'],
        },
        {
          id: 'ha-risk-018',
          text: 'Only 20.7% of US adults with hypertension had their blood pressure controlled below 130/80 mm Hg in August 2021–August 2023, according to NCHS. [src:nchs-db511]',
          facts: ['ha-risk-018', 'ha-risk-017'],
        },
        {
          id: 'ha-risk-019',
          text: '11.3% of US adults had high total cholesterol in August 2021–August 2023, according to NCHS. [src:nchs-db515]',
          facts: ['ha-risk-019'],
        },
        {
          id: 'ha-risk-020',
          text: '15.8% of US adults had diabetes in August 2021–August 2023: 11.3% diagnosed and 4.5% undiagnosed, according to NCHS. [src:nchs-db516]',
          facts: ['ha-risk-020'],
        },
        {
          id: 'ha-risk-022',
          text: '40.3% of US adults had obesity in August 2021–August 2023, according to NCHS. [src:nchs-db508]',
          facts: ['ha-risk-022'],
        },
        {
          id: 'ha-risk-021',
          text: '9.9% of US adults smoked cigarettes in 2024 and 7.0% used e-cigarettes, according to NCHS analysis of the National Health Interview Survey. [src:nchs-hestat115]',
          facts: ['ha-risk-021'],
        },
        {
          id: 'ha-risk-026',
          text: '13.8% of US adults aged 20 and older reported having a parent or sibling who had a heart attack or angina before age 50, based on NHANES 2017 to 2020 data tabulated in the American Heart Association’s 2025 statistics update. [src:aha2025]',
          facts: ['ha-risk-026'],
        },
        {
          id: 'ha-risk-024',
          text: 'Among US adults eligible for a statin, only 27.8% were taking one in 2017–2018, up from 14.9% in 1999–2000, according to an NHANES analysis in the Journal of the American Heart Association. [src:gao2023]',
          facts: ['ha-risk-024'],
        },
        {
          id: 'ha-risk-025',
          text: 'Under the 2026 AHA/ACC cholesterol guideline, an estimated 87.5 million US adults aged 30 to 79 without known cardiovascular disease (56.6%) are eligible for a statin, including 21.5 million newly eligible, according to an analysis in JAMA. [src:anderson2026]',
          facts: ['ha-risk-025'],
        },
      ],
    },
    {
      id: 'heart-scans',
      heading: 'Can a heart scan predict a heart attack?',
      answer:
        'A coronary calcium scan sorts risk strongly. In the MESA study, the 10-year rate of heart attacks, strokes and other hard cardiovascular events in men rose from 3.0% with a calcium score of 0 to 18.2% with a score above 300. [src:budoff2018] It does not see everything: more than 65% of people who later had an acute coronary syndrome had non-obstructive disease on an earlier CT angiogram. [src:iconic2018]',
      answerFacts: ['ha-scan-006', 'ha-scan-013'],
      stats: [
        {
          id: 'ha-scan-006',
          value: '3.0% → 18.2%',
          text: 'In MESA, a US cohort of 6,814 adults aged 45 to 84 free of heart disease, 10-year rates of heart attack, stroke and other hard cardiovascular events in men rose from 3.0% with a coronary calcium score of 0 to 8.0% (1 to 100), 14.4% (101 to 300) and 18.2% (above 300); in women, from 2.8% to 7.3%, 10.6% and 19.0%, according to the European Heart Journal. [src:budoff2018]',
          facts: ['ha-scan-006'],
        },
        {
          id: 'ha-scan-007',
          text: 'Across age, sex and racial subgroups in MESA, 10-year event rates ranged from 1.3% to 5.6% with a calcium score of zero and from 13.1% to 25.6% with a score above 300. [src:budoff2018]',
          facts: ['ha-scan-007'],
          context: 'A zero score means low risk, not no risk.',
        },
        {
          id: 'ha-scan-008',
          text: 'Approximately 50% of MESA participants had a calcium score of zero, and their 10-year event rates were largely below 5%. [src:budoff2018]',
          facts: ['ha-scan-008'],
        },
        {
          id: 'ha-scan-009',
          text: 'In MESA, each doubling of the coronary calcium score was associated with a 14% relative increase in cardiovascular risk, holding other risk factors constant. [src:budoff2018]',
          facts: ['ha-scan-009'],
        },
        {
          id: 'ha-scan-013',
          text: 'Among 25,251 patients who had a coronary CT angiogram (the ICONIC study), more than 65% of those who later had an acute coronary syndrome had non-obstructive disease at baseline, and three-fourths of the lesions that caused it showed less than 50% narrowing, according to JACC. [src:iconic2018]',
          facts: ['ha-scan-013'],
          context: 'Most heart attacks start in plaque that does not yet block much of the artery, which is why a stress test can be normal beforehand.',
        },
        {
          id: 'ha-scan-014',
          text: 'Among 37,674 US veterans who had elective coronary angiography, the 1-year heart attack rate was 0.11% with no apparent coronary disease, 0.24% to 0.59% with non-obstructive disease and 1.18% to 2.47% with obstructive disease, according to JAMA. [src:maddox2014]',
          facts: ['ha-scan-014'],
        },
        {
          id: 'ha-scan-015',
          text: 'About 6% of people with a heart attack have no obstructive coronary artery disease, a condition called MINOCA, according to a 28-study meta-analysis in Circulation. [src:pasupathy2015]',
          facts: ['ha-scan-015'],
        },
        {
          id: 'ha-scan-016',
          text: 'For adults at intermediate (7.5% to under 20%) or selected borderline (5% to under 7.5%) 10-year risk, the ACC/AHA say it is reasonable to measure a coronary calcium score when a statin decision remains uncertain. [src:acc-aha2019]',
          facts: ['ha-scan-016'],
        },
        {
          id: 'ha-scan-017',
          text: 'Under the same guideline, a calcium score of zero makes it reasonable to withhold a statin and reassess in 5 to 10 years for people without diabetes, smoking or a family history of early heart disease, and a score of 100 or higher makes it reasonable to start one. [src:acc-aha2019]',
          facts: ['ha-scan-017'],
        },
        {
          id: 'ha-scan-018',
          text: 'The US Preventive Services Task Force concluded that the evidence is insufficient to assess the benefits and harms of adding a coronary calcium score to standard risk assessment in adults without symptoms; an update is in progress. [src:uspstf-cac]',
          facts: ['ha-scan-018'],
        },
        {
          id: 'ha-scan-019',
          text: 'The USPSTF puts the radiation from a coronary calcium scan at 0.4 to 2.1 mSv, which it calls relatively low, and notes incidental findings in 8% to 58% of scans across studies. [src:uspstf-cac]',
          facts: ['ha-scan-019'],
        },
        {
          id: 'ha-scan-020',
          text: 'The USPSTF recommends against screening adults at low cardiovascular risk with a resting or exercise ECG. [src:uspstf-ecg]',
          facts: ['ha-scan-020'],
        },
        {
          id: 'ha-scan-029',
          text: 'A 2016 poll at the Society of Cardiovascular Computed Tomography’s meeting found coronary calcium scans averaged under $100, and cost as little as $49, as reported by MESA investigators. [src:budoff2018]',
          facts: ['ha-scan-029'],
          context: 'An informal poll of scan providers, not a price survey; see our coronary calcium scan guide for published self-pay prices.',
        },
      ],
      chart: {
        id: 'chart-cac-event-rates',
        title: 'Men’s 10-year event rate rose from 3.0% with a calcium score of 0 to 18.2% with a score above 300',
        alt: 'Bar chart of 10-year hard cardiovascular event rates in MESA men by coronary calcium score: 3.0% at 0, 8.0% at 1 to 100, 14.4% at 101 to 300, 18.2% above 300.',
        unit: '10-year event rate, men',
        max: 20,
        bars: [
          { label: 'Score 0', value: 3.0, display: '3.0%' },
          { label: 'Score 1–100', value: 8.0, display: '8.0%' },
          { label: 'Score 101–300', value: 14.4, display: '14.4%' },
          { label: 'Score above 300', value: 18.2, display: '18.2%', highlight: true },
        ],
        sourceLine: 'MESA, Budoff et al., Eur Heart J 2018',
        facts: ['ha-scan-006'],
        sourceId: 'budoff2018',
      },
    },
    {
      id: 'scan-trials',
      heading: 'Do heart scans prevent heart attacks? What the trials show',
      answer:
        'In people with chest pain, yes, modestly. In the SCOT-HEART trial, adding coronary CT angiography to standard care lowered the 5-year rate of coronary death or non-fatal heart attack from 3.9% to 2.3%. [src:scotheart2018] As population screening for men without symptoms, the evidence is weaker: the DANCAVAS trial’s invitation to CT-based screening did not significantly reduce deaths (12.6% vs 13.1%). [src:dancavas2022]',
      answerFacts: ['ha-scan-001', 'ha-scan-004'],
      stats: [
        {
          id: 'ha-scan-001',
          text: 'In the SCOT-HEART trial of 4,146 patients with stable chest pain, the 5-year rate of coronary death or non-fatal heart attack was 2.3% with CT angiography added to standard care vs 3.9% with standard care alone (hazard ratio 0.59), according to the New England Journal of Medicine. [src:scotheart2018]',
          facts: ['ha-scan-001'],
        },
        {
          id: 'ha-scan-002',
          text: 'After a median of 10.0 years, SCOT-HEART patients managed with CT angiography still had fewer coronary deaths or non-fatal heart attacks (6.6% vs 8.2%; hazard ratio 0.79), according to The Lancet. [src:scotheart2025]',
          facts: ['ha-scan-002'],
        },
        {
          id: 'ha-scan-003',
          text: 'Over the same follow-up, all-cause, cardiovascular and coronary death rates were similar with or without CT angiography, and procedures to open arteries were nearly identical (15.2% vs 15.3%); the benefit came from fewer non-fatal heart attacks. [src:scotheart2025]',
          facts: ['ha-scan-003'],
          context: 'The likely mechanism is that seeing plaque led to more preventive treatment, not more stents.',
        },
        {
          id: 'ha-scan-004',
          text: 'In the DANCAVAS trial of 46,611 Danish men aged 65 to 74, an invitation to cardiovascular screening including a coronary calcium CT did not significantly reduce deaths after a median of 5.6 years (12.6% vs 13.1%; hazard ratio 0.95, P = 0.06), according to the New England Journal of Medicine. [src:dancavas2022]',
          facts: ['ha-scan-004'],
        },
        {
          id: 'ha-scan-005',
          text: 'In the DANCAVAS II trial of 31,268 Danish men aged 60 to 64, an invitation to CT-based screening did not reduce deaths over a median of 7.0 years (9.3% vs 9.9%) and was associated with more severe bleeding (6.0% vs 5.1%), according to the European Heart Journal. [src:dancavas2025]',
          facts: ['ha-scan-005'],
        },
      ],
    },
    {
      id: 'triggers',
      heading: 'When do heart attacks happen? Snow, holidays, clock changes and mornings',
      answer:
        'Heart attacks cluster around certain times and conditions. In Swedish registry data, Christmas Eve carried the highest heart attack risk of any day studied (incidence rate ratio 1.37 against control days). [src:mohammad2018] In Quebec, 20 cm of snowfall was associated with higher odds of a man dying of a heart attack the next day (odds ratio 1.34). [src:auger2017] Onset peaks in the morning, with three times as many heart attacks starting at 9 a.m. as at 11 p.m. in a classic NEJM study. [src:muller1985]',
      answerFacts: ['ha-trig-011', 'ha-trig-001', 'ha-trig-013'],
      stats: [
        {
          id: 'ha-trig-001',
          value: '1.34',
          text: 'In Quebec, 20 cm of snowfall was associated with higher odds of men dying of a heart attack the following day (odds ratio 1.34) and of hospital admission for one (1.16), compared with no snow, according to a CMAJ study of 1981–2014 data. [src:auger2017]',
          facts: ['ha-trig-001'],
          context: 'The study measured snowfall, not shoveling; the authors suspect shoveling explains the link in men.',
        },
        {
          id: 'ha-trig-002',
          text: 'Among women in the same study, heavy snowfall showed no clear association with heart attack the next day (odds ratios 1.01 for admission and 1.04 for death). [src:auger2017]',
          facts: ['ha-trig-002'],
        },
        {
          id: 'ha-trig-003',
          text: 'From 1990 to 2006, cardiac-related visits made up 6.7% of snow-shovel cases in US emergency departments, including all 1,647 deaths in the study, according to the American Journal of Emergency Medicine. [src:watson2011]',
          facts: ['ha-trig-003'],
        },
        {
          id: 'ha-trig-004',
          text: 'An estimated 11,500 people a year (195,100 over 17 years) were treated in US emergency departments for snow shovel-related incidents in 1990–2006, mostly for injuries rather than heart problems. [src:watson2011]',
          facts: ['ha-trig-004'],
        },
        {
          id: 'ha-trig-011',
          value: '1.37',
          text: 'Christmas Eve was associated with a higher risk of heart attack than control days (incidence rate ratio 1.37), the highest of any day studied, in a nationwide Swedish registry study of 1998–2013 published in The BMJ. [src:mohammad2018]',
          facts: ['ha-trig-011'],
        },
        {
          id: 'ha-trig-012',
          text: 'Christmas and Midsummer holidays were associated with higher heart attack risk in Sweden (incidence rate ratios 1.15 and 1.12), according to the same SWEDEHEART study. [src:mohammad2018]',
          facts: ['ha-trig-012'],
        },
        {
          id: 'ha-trig-010',
          text: 'Around Christmas and New Year’s, 4.65% more cardiac deaths than expected occurred among Americans who died before admission, in the emergency department or as outpatients, according to an analysis of US death certificates in Circulation. [src:phillips2004]',
          facts: ['ha-trig-010'],
        },
        {
          id: 'ha-trig-009',
          text: 'Even in mild-climate Los Angeles County, approximately 33% more coronary deaths occurred in December and January than in June through September, according to a 1985–1996 death-certificate analysis in Circulation. [src:kloner1999]',
          facts: ['ha-trig-009'],
        },
        {
          id: 'ha-trig-013',
          text: 'Heart attacks follow a daily rhythm, with a three-fold higher frequency of onset at 9 a.m. than at 11 p.m., according to the MILIS study in the New England Journal of Medicine. [src:muller1985]',
          facts: ['ha-trig-013'],
        },
        {
          id: 'ha-trig-014',
          text: 'In a German population study, working people had a 33% higher relative risk of heart attack onset on Mondays, while non-working people showed no Monday peak, according to Circulation. [src:willich1994]',
          facts: ['ha-trig-014'],
        },
        {
          id: 'ha-trig-005',
          text: 'In Michigan, the Monday after the spring switch to daylight saving time was associated with a 24% increase in daily heart attacks treated with angioplasty, according to an Open Heart analysis of a state registry. [src:sandhu2014]',
          facts: ['ha-trig-005'],
        },
        {
          id: 'ha-trig-006',
          text: 'The same Michigan study found a 21% reduction on the Tuesday after the autumn change, and the authors concluded that daylight saving time shifts the timing of heart attacks rather than adding to them. [src:sandhu2014]',
          facts: ['ha-trig-006'],
        },
        {
          id: 'ha-trig-007',
          text: 'Pooling seven studies, a meta-analysis found heart attack risk modestly higher after the spring clock change (odds ratio 1.05) but not after the autumn change (1.01), according to the Journal of Clinical Medicine. [src:manfredini2019]',
          facts: ['ha-trig-007'],
        },
        {
          id: 'ha-trig-008',
          text: 'A 2024 meta-analysis put the risk of heart attack after the spring clock change at a relative risk of 1.04 and after the autumn change at 1.02, a difference not clearly above zero, according to Deutsches Ärzteblatt International. [src:dae2024]',
          facts: ['ha-trig-008'],
        },
      ],
    },
    {
      id: 'cost',
      heading: 'How much do heart attacks cost?',
      answer:
        'Heart attack hospital stays cost US hospitals $16.3 billion in 2022, the fourth most expensive condition they treated, according to AHRQ. [src:hcup-sb316] Counting lost productivity and early death, coronary heart disease cost the US an estimated $124.9 billion a year in 2021 to 2022. [src:aha2026]',
      answerFacts: ['ha-scan-023', 'ha-myth-013'],
      stats: [
        {
          id: 'ha-scan-023',
          value: '$16.3 billion',
          text: 'Acute myocardial infarction was the fourth most expensive condition treated in US hospitals in 2022, with $16.3 billion in aggregate hospital costs across 582 thousand stays (3.0% of national hospital costs), according to AHRQ’s Healthcare Cost and Utilization Project. [src:hcup-sb316]',
          facts: ['ha-scan-023'],
        },
        {
          id: 'ha-myth-013',
          text: 'Coronary heart disease cost the US an estimated $124.9 billion a year in direct and indirect costs in 2021 to 2022, and all cardiovascular disease $414.7 billion, according to the American Heart Association’s 2026 statistics update. [src:aha2026]',
          facts: ['ha-myth-013'],
        },
        {
          id: 'ha-scan-021',
          text: 'In 2022, chest pain and related symptoms were the main reason for 8,354 thousand US emergency department visits, 5.4% of all visits, according to CDC’s National Hospital Ambulatory Medical Care Survey. [src:nhamcs2022]',
          facts: ['ha-scan-021'],
        },
        {
          id: 'ha-scan-022',
          text: 'Only around 5% of adults who come to the emergency department with chest pain have an acute coronary syndrome, according to the American Heart Association’s announcement of the AHA/ACC chest pain guideline. [src:aha-chestpain2021]',
          facts: ['ha-scan-022'],
        },
      ],
    },
    {
      id: 'worldwide',
      heading: 'Heart attack statistics worldwide',
      answer:
        'Ischaemic heart disease, the condition behind most heart attacks, was the world’s leading cause of death in 2021, with 9 million deaths, around 13% of all deaths, according to the World Health Organization. [src:who-ha] An estimated 19.8 million people died of cardiovascular disease in 2022, and 85% of those deaths were due to heart attack and stroke. [src:who-cvd]',
      answerFacts: ['ha-glob-003', 'ha-glob-001', 'ha-glob-002'],
      stats: [
        {
          id: 'ha-glob-003',
          text: 'Ischaemic heart disease was responsible for 9 million deaths in 2021, around 13% of all deaths globally, according to the World Health Organization. [src:who-ha]',
          facts: ['ha-glob-003'],
        },
        {
          id: 'ha-glob-004',
          text: 'Global deaths from ischaemic heart disease have risen by 2.7 million since 2000 even though age-standardized death rates fell by roughly 15%, because populations are growing and ageing, according to the WHO. [src:who-ha]',
          facts: ['ha-glob-004'],
        },
        {
          id: 'ha-glob-001',
          text: 'An estimated 19.8 million people died from cardiovascular diseases worldwide in 2022, approximately 32% of all global deaths, according to the WHO. [src:who-cvd]',
          facts: ['ha-glob-001'],
        },
        {
          id: 'ha-glob-002',
          text: 'Of those cardiovascular deaths, 85% were due to heart attack and stroke, according to the WHO. [src:who-cvd]',
          facts: ['ha-glob-002'],
        },
        {
          id: 'ha-glob-009',
          text: 'Over three quarters of cardiovascular deaths take place in low- and middle-income countries, according to the WHO. [src:who-cvd]',
          facts: ['ha-glob-009'],
        },
        {
          id: 'ha-glob-005',
          text: 'Cardiovascular deaths worldwide rose from 13.1 million in 1990 to 19.2 million in 2023, according to the Global Burden of Disease 2023 study in JACC. [src:gbd2023]',
          facts: ['ha-glob-005'],
        },
        {
          id: 'ha-inc-024',
          text: 'Ischemic heart disease caused an estimated 8.91 million deaths worldwide in 2023, the most of any cardiovascular cause, according to the Global Burden of Disease 2023 study. [src:gbd2023]',
          facts: ['ha-inc-024'],
        },
        {
          id: 'ha-inc-022',
          text: 'An estimated 239 million people worldwide were living with ischemic heart disease in 2023, 137 million men and 102 million women, according to the Global Burden of Disease 2023 study. [src:gbd2023]',
          facts: ['ha-inc-022'],
        },
      ],
    },
  ],

  conflicts: [
    {
      id: 'conflict-annual-count',
      question: '805,000 or 720,000? How many heart attacks happen each year',
      body: [
        'Both numbers come from the same American Heart Association chapter and the same ARIC surveillance data, but they count different things. The 805,000 figure is heart attacks: 605,000 first and 200,000 recurrent. [src:aha2025] The 720,000 and 335,000 figures are "coronary events", which add deaths from coronary heart disease to hospitalized heart attacks. [src:aha2025]',
        'The CDC’s "about 805,000 people in the United States have a heart attack" every year is the same AHA number, cited from an earlier AHA edition. [src:cdc-facts] All of these rest on data from 2005 to 2014. [src:aha2026] No newer national count exists, so any page that presents them as this year’s numbers is overstating how current they are.',
      ],
      facts: ['ha-inc-002', 'ha-inc-009', 'ha-inc-004', 'ha-inc-001'],
    },
    {
      id: 'conflict-silent',
      question: 'Is 1 in 5 heart attacks silent, or nearly half?',
      body: [
        'The CDC says "about 1 in 5 heart attacks are silent". [src:cdc-facts] That matches the AHA’s estimate of 170,000 silent attacks among 805,000 a year. [src:aha2025]',
        'The ARIC cohort study found a much higher share: silent heart attacks, detected on routine ECGs given to study participants, made up over 45% of new heart attacks. [src:zhang2016] The difference is the method. A cohort that runs an ECG on everyone at each visit finds heart attacks that nobody noticed and no hospital recorded; a national estimate built from hospital records cannot. Both are right about what they measure.',
      ],
      facts: ['ha-inc-005', 'ha-inc-002', 'ha-inc-006'],
    },
    {
      id: 'conflict-deaths',
      question: 'Why do heart attack death counts and rates differ between sources?',
      body: [
        'The AHA counts 93,345 heart attack deaths in 2023, an age-adjusted rate of 21.9 per 100,000 people of all ages. [src:aha2026] The Stanford-led JAHA study counts 108,651 in 2022 and gives a rate of 40 per 100,000, but its rates are calculated only for adults aged 25 and older. [src:king2025] JACC’s statistics report gives 41.4 per 100,000 for 2021, from a different underlying analysis. [src:jacc2026]',
        'The counts differ in the same year too: for 2022 the AHA reports 103,905 heart attack deaths at all ages, fewer than the JAHA study’s 108,651 among adults 25 and older. [src:aha2025] [src:king2025] We could not establish the reason from the published methods, so the two series should not be spliced.',
        'Rates built on different age ranges and standard populations cannot be compared with each other, so these are not a trend. Within any one source, the direction is consistent: a steep long-term fall, then a stall around the pandemic.',
      ],
      facts: ['ha-mort-005', 'ha-mort-008', 'ha-mort-007', 'ha-mort-012', 'ha-mort-030'],
    },
    {
      id: 'conflict-survival',
      question: 'What share of people survive a heart attack? Why sources give different rates',
      body: [
        'The answer depends on who is counted and for how long. About 14% of people who have a heart attack die of it, in the American Heart Association’s tabulation of community data for 2005 to 2014. [src:aha2025] Among Medicare patients admitted to a hospital, 11.9% die within 30 days, the rate for July 2022 to June 2025. [src:cms-mort] Counting only deaths before discharge, in-hospital mortality among Medicare patients was 7.3% in 2014. [src:jacc2026]',
        'Over a longer window the share rises: 18% of men and 23% of women aged 45 and older die within 1 year of a first heart attack and 36% and 47% within 5 years, in pooled cohort data for 1995 to 2012. [src:aha2025] None of these is the single survival rate. A figure quoted without its population and its time window cannot be compared with another.',
      ],
      facts: ['ha-mort-029', 'ha-mort-015', 'ha-mort-014', 'ha-mort-036', 'ha-mort-037'],
    },
    {
      id: 'conflict-prevalence',
      question: 'Have 3.2% or 2.8% of American adults had a heart attack?',
      body: [
        'The 3.2% comes from NHANES, an exam survey of adults aged 20 and older, for 2017 to 2020. [src:aha2025] The 2.8% comes from the National Health Interview Survey of adults aged 18 and older in 2025. [src:nhis2025] Both rely on people saying a doctor told them they had a heart attack, so neither counts silent ones.',
        'State figures differ for the same reason. CDC’s crude BRFSS rates put West Virginia at 7.02% in 2024, while the age-adjusted rate the AHA reports for 2022 is 6.1%: West Virginia’s population is older than average, and age adjustment takes that out. [src:brfss] [src:aha2025]',
      ],
      facts: ['ha-inc-010', 'ha-inc-012', 'ha-inc-014', 'ha-inc-016', 'ha-inc-017'],
    },
    {
      id: 'conflict-global',
      question: 'How many people die of cardiovascular disease worldwide?',
      body: [
        'The WHO estimates 19.8 million cardiovascular deaths in 2022. [src:who-cvd] The Global Burden of Disease study estimates 19.2 million in 2023. [src:gbd2023] The two use different models and are revised each cycle, so small gaps between them are expected and do not mean deaths fell.',
      ],
      facts: ['ha-glob-001', 'ha-glob-005'],
    },
    {
      id: 'conflict-chest-pain-visits',
      question: 'How many emergency visits are for chest pain: 6.5 million or 8.4 million?',
      body: [
        'The American Heart Association’s announcement of the AHA/ACC chest pain guideline says more than 6.5 million US emergency visits a year are due to chest pain, without giving the data year. [src:aha-chestpain2021] CDC’s 2022 survey counts 8,354 thousand visits where chest pain and related symptoms were the main reason given. [src:nhamcs2022] The CDC table is the newer count and states its year and definition.',
      ],
      facts: ['ha-scan-022', 'ha-scan-021'],
    },
  ],

  myths: [
    {
      id: 'myth-every-40-seconds',
      claim: 'Someone in the US has a heart attack every 40 seconds.',
      repeatedBy: 'the CDC, the American Heart Association and most heart health pages',
      verdict: 'Accurate but dated',
      finding:
        'The AHA still prints it in its 2026 update. [src:aha2026] It is the AHA’s arithmetic from its annual estimate of 605,000 new and 200,000 recurrent heart attacks, which is "according to data from 2005 to 2014". [src:aha2026] It is a reasonable order of magnitude, not a current measurement.',
      facts: ['ha-inc-003', 'ha-inc-001'],
    },
    {
      id: 'myth-women-no-chest-pain',
      claim: 'Women’s heart attacks usually don’t involve chest pain.',
      repeatedBy: 'women’s health articles and social media',
      verdict: 'Misleading',
      finding:
        'Most women do have chest pain. In the VIRGO study of young heart attack patients, 87.0% of women presented with chest pain, pressure, tightness or discomfort. [src:lichtman2018] A meta-analysis put chest pain at 74% in women and 79% in men. [src:vanoosterhout2020] What is true is that women more often have additional symptoms such as nausea or shortness of breath, and an older registry found more women than men arriving without chest pain (42.0% vs 30.7%). [src:canto2012]',
      facts: ['ha-myth-005', 'ha-myth-006', 'ha-risk-008'],
    },
    {
      id: 'myth-sudden-death-symptoms',
      claim: 'Half of men and 64% of women who die suddenly of heart disease had no previous symptoms.',
      repeatedBy: 'hospital, health-system and research-foundation pages',
      verdict: 'Outdated',
      finding:
        'We could not find this exact pair in any current primary source. The closest is the Framingham Study, which reported in 1984 that half of sudden deaths in men and 70% in women occurred without prior coronary heart disease, over 26 years of follow-up. [src:kannel1984] The point stands, that many people’s first sign of coronary disease is the event itself, but the numbers are four decades old.',
      facts: ['ha-scan-027'],
    },
    {
      id: 'myth-young-adults',
      claim: '20% of heart attack patients are 40 or younger, and the number is rising 2% a year.',
      repeatedBy: 'news coverage of a 2019 cardiology meeting',
      verdict: 'Misleading',
      finding:
        'Both figures come from an American College of Cardiology press release about a meeting poster. The study covered 2,097 heart attack patients under 50 at two hospitals, and of these, 20 percent were 40 or younger; it was not 20% of all heart attacks. [src:acc2019-young] The same release described the share "rising by 2 percent each year for the last 10 years" in that registry, not a national rate. [src:acc2019-young] The best national-scale evidence is ARIC’s: patients aged 35 to 54 grew from 27% to 32% of heart attack admissions among 35- to 74-year-olds. [src:arora2019]',
      facts: ['ha-inc-020', 'ha-inc-021', 'ha-inc-018'],
    },
    {
      id: 'myth-daylight-saving',
      claim: 'The switch to daylight saving time raises heart attacks by 24%.',
      repeatedBy: 'news stories each March',
      verdict: 'Misleading',
      finding:
        'The 24% comes from one Michigan registry and only the Monday after the spring change, for heart attacks treated with angioplasty. [src:sandhu2014] The same study found no change in the weekly total and a 21% drop on the Tuesday after the autumn change. [src:sandhu2014] Pooled across twelve studies, the risk after the spring change is only slightly higher (relative risk 1.04). [src:dae2024]',
      facts: ['ha-trig-005', 'ha-trig-006', 'ha-trig-008'],
    },
    {
      id: 'myth-aspirin',
      claim: 'Everyone over 60 should take a daily aspirin to prevent a heart attack.',
      repeatedBy: 'older health advice still widely shared',
      verdict: 'Outdated',
      finding:
        'The US Preventive Services Task Force "recommends against initiating low-dose aspirin use for the primary prevention of CVD in adults 60 years or older". [src:uspstf-aspirin] This applies to starting aspirin to prevent a first heart attack. People already taking it after a heart attack or stent should not stop without talking to their doctor.',
      facts: ['ha-myth-008'],
    },
    {
      id: 'myth-heart-disease-every-30-seconds',
      claim: 'A heart disease death occurs every 30 seconds in the US.',
      repeatedBy: 'heart health listicles',
      verdict: 'Misleading',
      finding:
        'The AHA’s figure is one death every 34 seconds on average in 2023, and it covers all cardiovascular disease, stroke included, not heart disease or heart attacks alone. [src:aha-news2026]',
      facts: ['ha-myth-009'],
    },
    {
      id: 'myth-colorado-1-2-million',
      claim: '1.2 million Americans have a heart attack every year.',
      repeatedBy: 'older state health and hospital pages',
      verdict: 'Outdated',
      finding:
        'This matches figures last published in the AHA’s 2011 update: 785,000 new and 470,000 recurrent "coronary attacks", a measure that also counted coronary deaths. [src:aha2011] The AHA has since replaced it with its current estimate of 605,000 new and 200,000 recurrent heart attacks. [src:aha2026]',
      facts: ['ha-myth-012', 'ha-inc-001'],
    },
  ],

  methodology: [
    'We started from the questions people ask about heart attacks, taken from keyword research and the pages that rank for "heart attack statistics", then searched for the organization that collected each number: the CDC’s National Center for Health Statistics, the American Heart Association’s statistical update, the Centers for Medicare & Medicaid Services, the World Health Organization and peer-reviewed studies. [src:aha2026] [src:nchs-db548] [src:cms-mort] [src:who-ha] Statistics found on other stats pages, blogs or aggregators were used only to find the original, never cited.',
    'Every statistic is backed by a stored, verbatim passage from the primary source, and an automated check confirms that each number in each sentence appears in that passage before the page can be published. Where we could not reach a source’s own text, or the wording came to us second-hand, we left the figure out. Each sentence names its source, population and data year, and uses the source’s own verbs: observational studies show associations, not causes.',
    'Each source is graded on a four-step scale (below). Survey sponsors are named in the sentence. Where credible sources disagree, we show both numbers and explain why rather than picking one. Widely repeated numbers that could not be traced, or that are out of date, are listed under myths with what the primary source actually says.',
    'HealthCheck.org is an independent, reader-supported publisher. It publishes guides to preventive scans, including the coronary calcium scan and CT angiography discussed on this page, and may earn a commission from some links on the site. The trial results for those scans are reported in full, including the trials that found no benefit. Nothing on this page is medical advice.',
  ],

  faqs: [
    {
      q: 'How many heart attacks happen in the US each year?',
      a: 'About 805,000: 605,000 first heart attacks and 200,000 repeat ones, according to the American Heart Association, based on data from 2005 to 2014. [src:aha2025]',
      facts: ['ha-inc-002'],
    },
    {
      q: 'How many people die from heart attacks each year?',
      a: 'Heart attack was the underlying cause of 93,345 US deaths in 2023, down from 103,905 in 2022 and 109,097 in 2021. [src:aha2026] [src:aha2025] [src:aha2024] Coronary heart disease was the underlying cause of 349,470 deaths in 2023. [src:aha2026] Heart disease of all types caused 683,491 deaths in 2024. [src:nchs-db548]',
      facts: ['ha-mort-005', 'ha-mort-030', 'ha-mort-031', 'ha-mort-004', 'ha-mort-001'],
    },
    {
      q: 'What is the survival rate for a heart attack?',
      a: 'Most people survive. About 14% of people who have a heart attack die of it, on the American Heart Association’s estimate from 2005 to 2014 data. [src:aha2025] Among Medicare patients admitted to a hospital, 11.9% die within 30 days. [src:cms-mort] Survival is much lower when a heart attack causes cardiac arrest: 10.5% of people whose heart stops outside a hospital survive to discharge. [src:cares2025-national]',
      facts: ['ha-mort-029', 'ha-mort-015', 'ha-risk-016'],
    },
    {
      q: 'What percentage of heart attacks are fatal?',
      a: 'About 14% of people who have a heart attack die of it, according to the American Heart Association’s tabulation of 2005 to 2014 data. [src:aha2025] Looking further out, 18% of men and 23% of women aged 45 and older die within 1 year of a first heart attack, from any cause, in pooled cohort data for 1995 to 2012. [src:aha2025]',
      facts: ['ha-mort-029', 'ha-mort-036'],
    },
    {
      q: 'What is the heart attack survival rate by age?',
      a: 'Survival falls with age. Within 1 year of a first heart attack, 3% of White men and 10% of Black women aged 45 to 64 die, against 27% and 31% at 75 and older, in pooled US cohort data for 1995 to 2012. [src:aha2025] Within 5 years, 55% to 64% of those aged 75 and older die, depending on sex and race. [src:aha2025]',
      facts: ['ha-mort-036', 'ha-mort-037'],
    },
    {
      q: 'How common are heart attacks?',
      a: 'About 805,000 happen in the US each year, on the American Heart Association’s estimate from 2005 to 2014 data. [src:aha2025] In 2025, 2.8% of US adults said a doctor had told them they had a heart attack. [src:nhis2025]',
      facts: ['ha-inc-002', 'ha-inc-012'],
    },
    {
      q: 'What are the odds of having a heart attack in your lifetime?',
      a: 'The best-known estimate is for coronary heart disease, which includes angina and coronary death as well as heart attack: at age 40, the lifetime risk was 48.6% for men and 31.7% for women in the Framingham Heart Study. [src:lloydjones1999] It comes from people first examined in 1971 to 1975, so it may not describe adults today.',
      facts: ['ha-inc-026'],
    },
    {
      q: 'What is the average age for a heart attack?',
      a: 'The average age at a first heart attack is 65.6 for men and 72.0 for women. [src:aha2026] Having had one rises from 0.3% of adults under 45 to 8.8% of those 75 and older. [src:nhis2025]',
      facts: ['ha-inc-008', 'ha-inc-014'],
    },
    {
      q: 'Are heart attacks more common in men or women?',
      a: 'Men. 4.5% of US men and 2.1% of US women have had a heart attack, and men die of heart attack at a higher rate than women (29.5 vs 15.4 per 100,000 in 2023). [src:aha2025] [src:aha2026-males]',
      facts: ['ha-inc-011', 'ha-mort-023', 'ha-inc-010'],
    },
    {
      q: 'What percentage of heart attacks are silent?',
      a: 'The AHA estimates 170,000 of 805,000 a year, about 1 in 5. [src:aha2025] Studies that give everyone a routine ECG find more: over 45% of new heart attacks in the ARIC cohort. [src:zhang2016]',
      facts: ['ha-inc-002', 'ha-inc-006', 'ha-inc-005'],
    },
    {
      q: 'Can a coronary calcium scan predict a heart attack?',
      a: 'A coronary calcium scan predicts risk well. In MESA, men with a score of 0 had a 3.0% 10-year rate of heart attack, stroke and other hard events, and men with a score above 300 had 18.2%. [src:budoff2018] A calcium scan cannot see soft plaque, and screening trials in men without symptoms have not shown fewer deaths. [src:dancavas2022]',
      facts: ['ha-scan-006', 'ha-scan-004'],
    },
    {
      q: 'Does shoveling snow cause heart attacks?',
      a: 'Heavy snowfall is associated with more heart attacks in men. In Quebec, 20 cm of snow was linked to higher odds of a man dying of a heart attack the next day (odds ratio 1.34), with no clear link in women. [src:auger2017] The study measured snowfall, not shoveling itself.',
      facts: ['ha-trig-001', 'ha-trig-002'],
    },
  ],

  changelog: [
    {
      date: '2026-12-05',
      note: 'Added heart attack deaths by year for 2018 to 2023, the share of heart attacks that are fatal, deaths within 1 and 5 years of a first heart attack by age, sex and race, median survival, heart failure after a heart attack, the STEMI and NSTEMI split, lifetime risk of coronary heart disease, family history, and CDC survey figures by race, by urban or rural county and by year. Added a section on why survival rates differ between sources. Reworded six sentences and chart titles that stated a ratio the source does not print. Corrected the description of HealthCheck.org in the methodology: it is an independent publisher, not a marketplace.',
    },
    {
      date: '2026-12-01',
      note: 'First published, with figures from the AHA 2026 statistics update fact sheets, final 2024 and provisional 2025 NCHS mortality data, and CMS rates for 2022–2025.',
    },
  ],

  related: [
    { href: '/scans/coronary-calcium-ct/', label: 'Coronary calcium CT', why: 'What the calcium score measures, who guidelines say should get one, and published prices.' },
    { href: '/scans/ct-angiography/', label: 'CT angiography', why: 'The contrast scan behind the SCOT-HEART results, which can see soft plaque and narrowing.' },
    { href: '/scans/cardiac-mri/', label: 'Cardiac MRI', why: 'How MRI shows heart muscle damage, including scarring from past heart attacks.' },
    { href: '/scans/comprehensive-blood-panel/', label: 'Comprehensive blood panel', why: 'Cholesterol, blood sugar and the other lab risk factors behind most heart attacks.' },
    { href: '/scans/', label: 'All preventive scans compared', why: 'Every scan side by side: what it looks for, radiation, time and guideline support.' },
  ],

  facts,
  sources,
};
