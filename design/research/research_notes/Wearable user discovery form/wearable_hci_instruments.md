# HCI and health-informatics instruments for a wearable pain-point discovery form

Scope note: about 20 tool calls. Primary PDFs were read in full for Lazar et al. 2015 and Epstein et al. UbiComp 2016. Other papers were checked through abstracts, repository pages or search snippets. Items marked **[training knowledge, not re-verified this session]** are well-known instrument wordings that I could not re-fetch from the original source in this session. Check them against the original before printing a form.

## 1. Personal informatics models and abandonment: Li 2010, Epstein 2015, Epstein 2016 and related work

### Takeaway
Three models together give a skeleton for the form. Li's five stages (preparation, collection, integration, reflection, action) say where barriers sit. Epstein's lived informatics model adds lapsing and resuming. The abandonment studies show that people mostly stop because the data is not useful or not actionable, or because upkeep is too much. Hardware failure is a smaller cause. Some abandonment is "happy" (the person learned what they needed).

### Cited Findings
- **Li, Dey & Forlizzi (2010), "A stage-based model of personal informatics systems," CHI 2010** (DOI 10.1145/1753326.1753409). The model has five stages: Preparation, Collection, Integration, Reflection, Action. Barriers in an early stage cascade into later stages. Data came from a survey of 68 people and interviews with 11. Barrier examples by stage: Collection (remembering to record, lack of time, data hard to obtain), Integration (data scattered across tools, hard to transform or merge), Reflection (lack of time to reflect, visualisations hard to understand, cannot explore the data), Action (no clear recommendation on what to do next). **[training knowledge, not re-verified this session]** — [ACM DL](https://doi.org/10.1145/1753326.1753409). Course-hosted reading lists that pair it with Choe 2014 and Epstein 2015: [Utah CS5540](https://pubweb.eng.utah.edu/~cs5540/au16/readings/PersonalInformatics-Choe2014.pdf)
- **Li, Dey & Forlizzi (2011), "Understanding my data, myself," UbiComp 2011** (DOI 10.1145/2030112.2030166). Distinguishes a *discovery* phase from a *maintenance* phase. It lists six kinds of questions users ask of their data: Status, History, Goals, Discrepancies, Context, Factors. This set works well as the "what do you want your data to tell you?" item. **[training knowledge, not re-verified this session]** — [ACM DL](https://doi.org/10.1145/2030112.2030166)
- **Epstein, Ping, Fogarty & Munson (2015), "A lived informatics model of personal informatics," UbiComp 2015.** Stages: Deciding, Selecting, Tracking & Acting (collection, integration and reflection run together), Lapsing, Resuming. Lapsing and stopping are major parts of tool use. — [Utah reading copy](https://my.eng.utah.edu/~cs5540/au16/readings/PersonalInformatics-Epstein2015.pdf); the lapsing framing is restated in [Epstein et al. 2016 CHI (PMC)](https://pmc.ncbi.nlm.nih.gov/articles/PMC5428074)
- **Epstein, Caraway, Johnston, Ping, Fogarty & Munson (2016), "Beyond Abandonment to Next Steps: Understanding and Designing for Life after Personal Informatics Tool Use," CHI 2016.** A 2-minute screener recruited 193 former trackers. Two surveys followed: about 5 minutes on abandonment practices and about 10 minutes on life after tracking. There were also 12 interviews. The paper says the full survey materials are in an online appendix, which I could not retrieve. — [PMC5428074](https://pmc.ncbi.nlm.nih.gov/articles/PMC5428074); [Self-Research library summary](https://library.selfresearch.org/research/beyond-abandonment-to-next-steps-understanding-and-designing-for-life-after-personal-informatics-tool-use/)
- Reasons for abandonment and how people feel afterwards, as Epstein et al.'s follow-up paper (UbiComp 2016) summarises the CHI 2016 paper:
  - Some people stop because tracking gave little value.
  - Some feel guilty, or frustrated that tracking did not change their behaviour.
  - People who became "obsessed" with quantification feel liberated once they stop.
  - Many stop after successfully building habits.
  - People do not necessarily want to resume.
  - Source: [Epstein, Kang, Pina et al. 2016, "Reconsidering the device in the drawer," UbiComp 2016 (eScholarship PDF)](https://www.escholarship.org/content/qt51k9h1mg/qt51k9h1mg.pdf?t=rwq9vt); press summary "guilty vs free": [UW News, 2016](https://www.washington.edu/news/2016/09/08/life-after-fitbit-appealing-to-those-who-feel-guilty-vs-free/)
- **Epstein et al. (2016), "Reconsidering the device in the drawer: lapses as a design opportunity in personal informatics," UbiComp 2016** (DOI 10.1145/2971648.2971656). Method:
  - A pilot survey of 33 people ran on Amazon Mechanical Turk (AMT).
  - Of 190 people who finished Part 1 of the main survey, 141 had lapsed in Fitbit use and were analysed.
  - Participants connected their Fitbit account through the API. They rated 7 views of their own data on five 7-point Likert scales and gave free-text reactions.
  - "Lapsed" meant 30 or more days without tracking.

  Findings:
  - Three use patterns: short use; long and consistent use; intermittent use.
  - Four perspectives on tracking: learned habits ("happy abandonment"), guilt or frustration, tracking is useless or negative, and tracking is valuable but a hard habit to keep.
  - People with the guilt or frustration perspective were interested in using a Fitbit again. Those with the learned-habits perspective were lukewarm or negative about resuming.
  - Source: [eScholarship PDF](https://www.escholarship.org/content/qt51k9h1mg/qt51k9h1mg.pdf?t=rwq9vt)
- **Lazar, Koehler, Tanenbaum & Nguyen (2015), "Why We Use and Abandon Smart Devices," UbiComp 2015.** Seventeen participants (13 male) each bought smart devices to work towards a goal they set themselves, for a total of 49 devices.
  - Device status after two months:
    - Still using at least 4 days a week: 20% (10/49).
    - Using for a "non-smart" purpose: 10% (5/49).
    - Not using but planning to use again: 22% (11/49).
    - Not using with no plan to use again: 45% (22/49).
  - About 80% of devices were abandoned within two months.
  - Three reasons for abandonment:
    - The device did not fit how participants saw themselves. They said such devices suit "athletes" or people with extreme fitness needs.
    - The data was not useful. Participants did not know what to do with it. One quote: "It gave me a lot of [data]… [I don't] know what to do with that sort medical data".
    - Maintenance (charging, routine) became too much.
  - Reasons for continued use: routine, usefulness, curiosity, and hope of future benefit.
  - Source: [UMD PDF](https://thatlab.umd.edu/papers/2015_p635-lazar.pdf)
- The same paper cites a Fitbit study of college students in which 65% had stopped using the tracker by two weeks. — [Lazar et al. 2015](https://thatlab.umd.edu/papers/2015_p635-lazar.pdf)
- **Clawson, Pater, Miller, Mynatt & Mamykina (2015), "No longer wearing: investigating the abandonment of personal health-tracking technologies on Craigslist," UbiComp 2015** (DOI 10.1145/2750858.2807554). The authors analysed resale listings and introduced "happy abandonment": tools may have satisfied the person's curiosity, and design should support people who no longer want to track. — [GT ECL page](https://ecl.cc.gatech.edu/node/242)
- **Rooksby, Rost, Morrison & Chalmers (2014), "Personal tracking as lived informatics," CHI 2014** (DOI 10.1145/2556288.2557039). Twenty-two interviews, with follow-ups about a month later.
  - People interweave several trackers, sometimes with overlapping functions.
  - Tracking is social.
  - People track in different styles, including goal-driven and documentary styles. Five styles are named in the paper: directive, documentary, diagnostic, collecting rewards, and fetishised. **[style names are training knowledge, not re-verified this session]**
  - Data is used for short-term goals.
  - Source: [Northumbria portal](https://researchportal.northumbria.ac.uk/en/publications/personal-tracking-as-lived-informatics/); [UW course PDF](https://courses.cs.washington.edu/courses/cse440/15au/readings/PersonalInformatics-Rooksby2014.pdf)

### Inferences
- Reusable form constructs:
  - **Stage of barrier**: "Where does it break down for you: getting the data, combining it, understanding it, or knowing what to do?" (Li 2010).
  - **Tracking style**: directive / documentary / diagnostic (Rooksby 2014).
  - **Lapse history and post-lapse feeling**: guilty / free / learned enough / still valuable but hard (Epstein 2016).
- Serious athletes will probably not abandon Garmin outright. The device is tied into training, much like Lazar's "not for me, for athletes" framing reversed. The relevant construct is therefore *partial abandonment of features*, such as ignoring Body Battery but keeping GPS and heart rate. Lazar's "using for a non-smart purpose" category (10%) is the closest published analogue. Ask per metric, not per device.

### Gaps
- I could not retrieve the exact Epstein CHI 2016 survey items from the online appendix, or its reason percentages.
- I did not fetch Clawson 2015's full reason taxonomy.

## 2. Perceived accuracy and trust in wearable metrics, including readiness and recovery scores (2022–2026)

### Takeaway
Doubt and action happen together. A sizeable minority distrusts the data, yet most still change behaviour because of it. Qualitative work on readiness scores (Whoop and Oura) finds that experienced exercisers treat the score as one input and let their own judgement win. They sometimes change non-training behaviour just to move the score. I found **no peer-reviewed study that measured users' desire to edit or correct wearable data**. That gap is itself a discovery opportunity.

### Cited Findings
- **Ibrahim, Beaumont & Strohacker (2024), "Exploring Regular Exercisers' Experiences with Readiness/Recovery Scores Produced by Wearable Devices: A Descriptive Qualitative Study," *Applied Psychophysiology and Biofeedback*.** Seventeen regular exercisers who had used Whoop or Oura for at least 3 months took part in semi-structured virtual interviews (reflexive thematic analysis). Themes:
  - (1) Using scores to adjust training: "make adjustments to optimize my programming".
  - (2) Changing non-exercise behaviours to manage the score: "So many things outside of training modifications have changed".
  - (3) Recognising limitations: "You can't really capture the complexities of a human on a device".
  - Users prioritise "self-awareness, flexibility, and personal judgment."
  - Source: [QxMD / PubMed 38668986](https://read.qxmd.com/read/38668986/exploring-regular-exercisers-experiences-with-readiness-recovery-scores-produced-by-wearable-devices-a-descriptive-qualitative-study)
- A follow-up paper in the same journal (2025, DOI 10.1007/s10484-025-09762-6), "'The More You Give the Wearable, the More It Gives You': How Regular Exercisers Navigate Exercise Using Wearable Devices". Users felt validated in their lifestyle choices, and their responses to scores were often emotional rather than rational. Seen via search snippet only. — [Sciety](https://sciety.org/articles/activity/10.1007/s10484-025-09762-6)
- A study of national-team endurance athletes (n=20, one year) found large variation between athletes. Wearable metrics showed no correlation, a positive correlation or a negative correlation with athletes' own subjective load and recovery ratings. Seen via search snippet; I did not get the primary citation. — [search result pointing to the SciTePress 2025 youth triathlon paper and related work](https://www.scitepress.org/PublishedPapers/2025/137331)
- A 2025 SciTePress paper tested whether Oura readiness scores track training load and perceived recovery in young triathletes. — [SciTePress](https://www.scitepress.org/PublishedPapers/2025/137331)
- A JMIR News & Perspectives piece (2026) reports a survey of almost 400 wearable users in Western Europe:
  - 35% named data accuracy as a key concern.
  - 66% had changed exercise routines based on their device.
  - 29% had changed sleep habits.
  - These figures are secondhand; I could not identify or verify the primary survey. — [JMIR 2026;e116289](https://www.jmir.org/2026/1/e116289)
- A JMIR preprint (cross-sectional survey of employees, 1,589 completed responses) found that 60% (616/1023) felt confident in the accuracy of their data, but only 15% regularly shared it with their healthcare provider. Not peer reviewed. — [JMIR preprint 103778](https://preprints.jmir.org/preprint/103778/submitted)
- JMIR 2025 (representative online survey of 1,200 Canadians): 45% said sleep wearables had a positive effect on their sleep and stress, and 4.5% reported a negative effect. Trust in accuracy was not measured directly. — [JMIR 2025;e68816](https://www.jmir.org/2025/1/e68816/PDF)
- **Dritsa & Houben (2025), "The Data-Expectation Gap: A Vocabulary Describing Experiential Qualities of Data Inaccuracies in Smartwatches,"** arXiv preprint based on two studies. Mismatches vary by temporal, social and emotional factors. Some participants doubted their own feelings and trusted the algorithm more. — [arXiv 2501.11556](https://arxiv.org/abs/2501.11556)
- Orthosomnia: people with it trusted tracker sleep data over polysomnography. — [Sleep Foundation](https://www.sleepfoundation.org/orthosomnia) (secondary; the original is Baron et al. 2017, *J Clin Sleep Med*)
- Practitioner views (non-academic, opinion only):
  - A cycling coach does not rely on proprietary readiness scores. — [TrainRight](https://trainright.com/training-readiness-recovery-score-wearable-device/)
  - A sports physical therapist says patients over-trust HRV scores. — [AOL op-ed](https://www.aol.com/articles/elite-athletes-why-sometimes-ban-221557247.html)

### Inferences
- Constructs worth asking:
  - (a) Perceived accuracy, asked per metric (heart rate, GPS, sleep stages, HRV status, Body Battery or Training Readiness, VO2max, Training Status).
  - (b) What the person does when a number looks wrong: ignore / override with feel / re-sync or re-wear / edit or delete / complain.
  - (c) Whether they would correct the data if they could.
  - (d) Score-chasing, that is, changing behaviour to move the number.
- Dritsa & Houben's "data-expectation gap" is the right name for the moment the founder cares about. The question "Tell me about the last time a number on your watch didn't match how you felt" is a critical-incident prompt that fits it.

### Gaps
- I found no study that quantifies the desire to *edit* wearable data. The literature only shows people overriding it with their own judgement.
- I found no 2022–2026 survey of Garmin Training Readiness or Body Battery trust specifically.
- I could not access the primary survey behind the JMIR op-ed's 35% figure.

## 3. Validated scales: which items can be reused in a short discovery form

### Takeaway
Discovery forms do not need full validated scales. Borrow 1–2 anchored items per construct. Useful sources are Jian et al.'s trust in automation scale (trust and distrust), TAM perceived usefulness, and MAUQ usefulness items. Then put a "why" free-text after each.

### Cited Findings
- **Jian, Bisantz & Drury (2000), "Foundations for an empirically determined scale of trust in automated systems," *International Journal of Cognitive Ergonomics* 4(1):53–71.**
  - 12 items, 7-point scale. It was not validated by the original authors.
  - Later factor analyses (Spain et al. 2008; Perrig et al. 2023) found two correlated factors, trust and distrust.
  - A 3-item short form (S-TIAS) was proposed by McGrath et al. (2025, *Frontiers in AI*).
  - Example items confirmed in sources: "The system is deceptive" and "I am confident in the system".
  - Sources: [McGrath et al. 2025, Frontiers](https://www.frontiersin.org/articles/10.3389/frai.2025.1582880/full); [GMU HRI scale database](https://hriscaledatabase.psychology.gmu.edu/trust/2025/02/20/TIA.html) (the database says the items are not publicly posted, pending author permission); [DTIC report](https://apps.dtic.mil/sti/pdfs/ADA395339.pdf)
  - Full item list **[training knowledge, not re-verified this session]**:
    1. The system is deceptive
    2. The system behaves in an underhanded manner
    3. I am suspicious of the system's intent, action, or outputs
    4. I am wary of the system
    5. The system's actions will have a harmful or injurious outcome
    6. I am confident in the system
    7. The system provides security
    8. The system has integrity
    9. The system is dependable
    10. The system is reliable
    11. I can trust the system
    12. I am familiar with the system
  - Best for wearables: items 4, 6, 9, 10 and 11, rewritten as "my watch's [metric]".
- **Technology Acceptance Model: Davis (1989), *MIS Quarterly* 13(3):319–340.** Perceived Usefulness and Perceived Ease of Use, typically on 7-point scales. Item forms **[training knowledge]**: "Using [X] improves my performance in [task]", "I find [X] useful in [task]", "I find [X] easy to use". — [DOI 10.2307/249008](https://doi.org/10.2307/249008)
- **mHealth App Usability Questionnaire (MAUQ): Zhou, Bao, Setiawan, Saptono & Parmanto (2019), *JMIR mHealth uHealth* 7(4):e11500.** Standalone and interactive versions, 18–21 items on a 7-point agree scale. Sub-scales: ease of use, interface and satisfaction, usefulness. An example usefulness item **[training knowledge]**: "The app would be useful for my health and well-being". — [DOI 10.2196/11500](https://doi.org/10.2196/11500)
- **UTAUT2: Venkatesh, Thong & Xu (2012), *MIS Quarterly* 36(1).** Adds Habit, Hedonic Motivation and Price Value to acceptance models. It is often adapted for wearable acceptance studies. **[training knowledge]** — [DOI 10.2307/41410412](https://doi.org/10.2307/41410412)

### Inferences
- Suggested short-form block, 7-point Likert, asked per metric. These are adapted wordings, not validated:
  - "I trust my watch's [sleep score / HRV status / Training Readiness]" (Jian #11).
  - "I am wary of [metric]" (Jian #4, a distrust anchor).
  - "[Metric] helps me make better training decisions" (TAM perceived usefulness).
  - Follow-up: "When [metric] disagrees with how I feel, I go with: the watch / my feel / it depends".
- Mixing a trust item with a distrust item matters. Perrig 2023 shows that trust and distrust are separable factors, so a single "do you trust it?" question hides people who trust the device while staying wary.

### Gaps
- I did not verify MAUQ and TAM item wording against the originals in this session.
- I found no wearable-specific validated "perceived accuracy" scale. Most studies use ad-hoc items.

## 4. Studies of athletes and endurance runners specifically

### Takeaway
Athlete-specific HCI work is mostly small qualitative studies (n≈10–25). It shows runners archive and value their data long-term, use Strava socially and for identity, and use device data alongside their own feel rather than as a replacement for it.

### Cited Findings
- A Canadian interview study of runners aged 55 and over: 69% used Garmin watches, tracking distance, pace, heart rate and VO2max. It uses a socio-materialist framing. — [Sociology of Sport Journal / SAGE 2025](https://journals.sagepub.com/doi/10.1177/10126902251358504)
- A qualitative study of competitive female runners (semi-structured interviews, n=19) found that Strava carried three overlapping meanings for them. Seen via a secondary write-up only. — [search result, LSE dissertation context](https://www.lse.ac.uk/media-and-communications/assets/documents/research/msc-dissertations/2025/Jagoda-Feder-dissertation.pdf)
- A Netherlands study of how runners use sports trackers: two-week diary plus interviews with 22 runners, focused on running-related data and personal goals. Authors not verified in this session; likely Janssen et al. — [OUCI record](https://ouci.dntb.gov.ua/works/4ERAr2Nl)
- A Sheffield PhD thesis (Pretlove, 2022, information behaviour and HCI) on runners' long-term use of their data. It covers what information runners collect, whether they value their running records, and their concern about long-term existence and third-party access. — [White Rose eTheses](https://etheses.whiterose.ac.uk/31626/2/1801368065_pretlove_lj_redacted_20221004_v2_0.pdf)
- A study of digital physical activity data collection and use by endurance runners and distance cyclists (Utah State University). — [USU Digital Commons](https://digitalcommons.usu.edu/itls_facpub/486); [CORE](https://core.ac.uk/display/32566076)
- A six-week duoethnography of the authors' own Garmin devices and data, in the context of chronic conditions (BCU, 2025). — [BCU open access PDF](https://www.open-access.bcu.ac.uk/16632/1/3715668.3736373.pdf)
- Rooksby 2014 participant (documentary style): "every marathon I've done since I got this, I've got all the training runs in a folder". — [Rooksby slides / summary](https://www.slideshare.net/slideshow/making-data-30402727/30402727)

### Inferences
- Runners treat their history as an archive they value (Pretlove; Rooksby). Questions about export, data ownership and long-term access will probably resonate with serious athletes more than with the general population.

### Gaps
- I did not reach the full texts of the runner studies, so the sample details above come from abstracts or snippets.
- I found no academic study of Garmin forum or Reddit discourse about data overload among athletes.

## 5. Exporting data and doing your own analysis (Quantified Self community)

### Takeaway
Choe et al. (2014) is the anchor study. Quantified-selfers build their own tools and spreadsheets, and they hit three pitfalls: tracking too many things, not recording triggers and context, and lacking scientific rigour. All three apply to athletes who export FIT or CSV files into spreadsheets, notebooks or LLMs.

### Cited Findings
- **Choe, Lee, Lee, Pratt & Kientz (2014), "Understanding quantified-selfers' practices in collecting and exploring personal data," CHI 2014, pp. 1143–1152** (DOI 10.1145/2556288.2557372; Best Paper Honorable Mention). The authors analysed 52 videos of Quantified Self meetup talks.
  - Pitfalls: tracking too many things, not tracking triggers and context, and insufficient scientific rigour.
  - Source: [Microsoft Research](https://www.microsoft.com/en-us/research/publication/understanding-quantified-selfers-practices-collecting-exploring-personal-data/); [Utah PDF](https://pubweb.eng.utah.edu/~cs5540/au16/readings/PersonalInformatics-Choe2014.pdf); [UW iSchool](https://ischool.uw.edu/news/2016/12/best-paper-honorable-mention-chi-2014)
  - The paper also reports three motivations (improving health, improving other aspects of life, finding new life experiences) and heavy use of spreadsheets and custom-built tools. **[training knowledge, not re-verified this session]**
- Lazar et al. (2015) found that general users lacked the skill to interpret data and wanted guidance. This contrasts with QS self-analysts. — [UMD PDF](https://thatlab.umd.edu/papers/2015_p635-lazar.pdf)
- Li 2010's Integration-stage barriers (data scattered across tools) are the original framing for why people export. **[training knowledge]** — [ACM DL](https://doi.org/10.1145/1753326.1753409)

### Inferences
- Form items to consider:
  - "Have you ever exported your data (FIT, CSV, GPX, via API or a third-party tool like intervals.icu or Runalyze)? What did you try to answer?"
  - "Did you get an answer?"
  - Choe's pitfalls make good probes: "What context do you wish you'd recorded?"

### Gaps
- I found no quantitative estimate of what share of athletes export data.
- I did not verify any QS community survey instruments.
