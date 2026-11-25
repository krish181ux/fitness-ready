# LLMs + personal health/wearable data: usage, accuracy, privacy attitudes, device shares, and consent wording for a discovery form

Research date: 2026-11-25. Scope: 2024–2026. Items marked **[unverified]** came from search snippets or secondary coverage I could not check against the primary source.

## 1. How many and what kind of people use general-purpose AI for health, and with their own data? What launched, when?

### Takeaway
About a third of US adults now use AI chatbots for health information (KFF Feb–Mar 2026: 32%; Rock Health Dec 2025: 32%, double 2024's 16%). Use skews young (Gen Z and Millennials around 45–48%), and ChatGPT dominates. About 13% of all US adults (41% of AI health users) have uploaded personal medical information. All three major assistants added direct health-data connectors in January 2026 (ChatGPT Health, then Claude's Apple Health/Health Connect beta). Before that, device makers already had their own AI coaches (Whoop 2023, Oura and Garmin March 2025). I found no survey that measures *wearable* data specifically being pasted into general LLMs.

### Cited Findings
**KFF Tracking Poll on Health Information and Trust (fielded Feb 24–Mar 2, 2026; n=1,343 US adults; MoE ±3)** — [KFF](https://www.kff.org/public-opinion/kff-tracking-poll-on-health-information-and-trust-use-of-ai-for-health-information-and-advice/)
- 32% used AI for physical or mental health information in the past year: 29% physical, 16% mental. By comparison, 80% asked a health professional and 68% used a search engine.
- Uses (as % of all adults): symptoms or general information 27%; explaining tests or diagnoses 19%; comparing treatments 19%; deciding whether to see a doctor 16%.
- Reasons among users: 65% want quick answers; 41% want information before deciding whether to see a provider; **36% cite privacy**; 28% had test results to understand before discussing them with a provider.
- **41% of AI health users have uploaded personal medical information (test results, doctor's notes), equal to 13% of all adults.** Among ages 18–29 the figure is 19%.
- **77% of all adults are very or somewhat concerned about the privacy of medical information given to AI tools.** Among those who *have* entered medical information, 65% are concerned and about a quarter are very concerned. In other words, people upload despite their worries.
- 58% of physical-health AI users later followed up with a provider. Among users aged 18–29, 21% did not, about twice the rate for those 30+.
- Trust: 69% of physical-health users trust AI for reliable health information, versus 18% of non-users.
- The poll does not ask about wearable data.

**Earlier KFF (June 2024; n=2,428)**: 63% of the public, including 56% of AI users, were *not* confident that chatbots give accurate health information. — [KFF news release](https://www.kff.org/health-information-trust/poll-most-who-use-artificial-intelligence-doubt-ai-chatbots-provide-accurate-health-information/) (snippet only) **[unverified detail]**

**Rock Health 11th Consumer Adoption of Digital Health Survey (fielded Dec 1–23, 2025; n=8,000 US adults, Census-matched)** — [Rock Health](https://rockhealth.com/insights/the-tortoise-and-the-hare-of-care-health-ai-insights-from-rock-healths-2025-consumer-adoption-survey/)
- 32% have ever used an AI chatbot for health information, up from 16% a year earlier. 64% of those users do so weekly or more.
- **Nearly three-quarters of AI users used ChatGPT (23% of all respondents).** Provider-offered chatbots reached 5% and payer chatbots 4%.
- By generation: Gen Z 45%, Millennials 48%, Gen X 25%, Boomers 12%. Men 34%, women 30%. No meaningful difference by income or education.
- **AI users are heavier self-trackers.** They track 4 metrics on average versus 3 for non-users: sleep 43% vs 28%, activity 41% vs 32%, stress 35% vs 22%.
- 81% took an action after using a chatbot. 32% tried a new health behaviour and **18% adjusted medications**.
- AI users are more willing to share health data with health-tech companies (23% vs 11%) and consumer-tech companies (15% vs 4%), but *less* willing to share with their provider (56% vs 71%).
- The survey predates ChatGPT Health and Microsoft Copilot Health. — [Fierce Healthcare](https://fiercehealthcare.com/ai-and-machine-learning/ai-chatbot-use-health-information-16-2024-rock-health-survey) **[unverified]**

**Launches (verified dates)**
- **ChatGPT Health**: launched January 7, 2026 as a dedicated health space. It connects to Apple Health (iOS) and to US medical records via b.well, plus apps such as MyFitnessPal and Function. OpenAI says this data and these chats are not used for training. — [OpenAI](https://openai.com/index/introducing-chatgpt-health/); [MacRumors](https://macrumors.com/2026/01/07/openai-chatgpt-health-apple-health-integration/); [Fierce Healthcare](https://fiercehealthcare.com/ai-and-machine-learning/openai-launches-chatgpt-health-connect-data-health-apps-medical-records)
- A relaunch with expanded access was reported July 23, 2026. — [9to5Mac](https://9to5mac.com/2026/07/23/openai-relaunches-apple-health-connected-chatgpt-feature-with-expanded-access/) **[scope unverified]**
- **Claude**: Apple Health (iOS) and Android Health Connect integrations launched in beta for US Pro/Max subscribers in January 2026 (announced Jan 11; iOS coverage Jan 22). They came alongside HealthEx and Function connectors. They are opt-in, revocable, and Anthropic says the data is not used for training. — [Anthropic](https://anthropic.com/news/healthcare-life-sciences); [MacRumors](https://www.macrumors.com/2026/01/22/claude-ai-adds-apple-health-connectivity/); [Fortune](https://fortune.com/2026/01/11/anthropic-unveils-claude-for-healthcare-and-expands-life-science-features-partners-with-healthex-to-let-users-connect-medical-records/). Sources disagree on which tiers were included ("Pro and Max" vs "Pro and Team").
- **Whoop Coach** (GPT-4 based): launched September 2023 at no extra cost. — [Wareable](https://www.wareable.com/wearable-tech/whoop-launches-gpt-4-ai-coach)
- **Oura Advisor**: rolled out to all members on March 31, 2025 after an Oura Labs test. A February 2026 update added women's-health guidance. — [Business Wire](https://www.businesswire.com/news/home/20250331565896/en/Oura-Advisor-an-AI-powered-Personal-Health-Companion-Now-Rolling-Out-to-All-Oura-Members); [the5krunner](https://the5krunner.com/2026/02/24/oura-advisor-labs-update-best-womens-health-guidance-grounded-in-your-data-whats-new/)
- **Garmin Connect+**: launched late March 2025 at US$6.99/month or $69.99/year. It includes "Active Intelligence" AI insights (beta, with no date to leave beta). — [TechRadar](https://www.techradar.com/health-fitness/garmin-adds-premium-garmin-connect-tier-with-ai-features-but-promises-your-free-experience-is-not-going-away); [Android Central](https://www.androidcentral.com/wearables/new-garmin-connect-plus-subscription-adds-active-intelligence-beta-enhanced-smarts)

### Inferences
- The target user (a serious athlete with a Garmin who pastes data into ChatGPT or Claude) sits inside the fastest-growing segment: young, heavy self-trackers who already distrust official channels less than they trust apps.
- Uploading despite privacy worry (65% of uploaders are concerned) suggests that stated privacy preferences may overstate real behaviour. The form should ask about *what people have actually done* as well as what they prefer.
- After January 2026, "connect Apple Health" is a native path for iPhone users. Garmin users still have no first-party connector to ChatGPT or Claude (unless they sync to Apple Health or Health Connect). That makes the form's "how do you get data into the AI" question worth asking with explicit options: copy-paste, screenshot, CSV/FIT export, Apple Health connector, Health Connect, MCP/third-party tool, device's own AI coach.

### Gaps
- No survey found that quantifies *wearable* data specifically being shared with general LLMs, or how athletes compare with the general population.
- No India-specific data on AI-for-health use was found. All of the quantified surveys above are from the US.
- I found no Pew 2025–26 or Deloitte figure on this topic in this pass, and did not search them in depth.

## 2. What goes wrong when LLMs interpret wearable data, and how do users respond?

### Takeaway
Purpose-built models can match experts on structured tests (Google's PH-LLM). But general assistants given raw wearable history produced inconsistent, alarmist judgments in a high-profile real-world test: they leaned on noisy metrics (VO2max estimates, HRV) and misread device-change artefacts as physiology.

### Cited Findings
- **Google PH-LLM** (Gemini fine-tuned on daily-summary wearable data; Nature Medicine 2025, DOI 10.1038/s41591-025-03888-0) scored 79% on sleep-medicine multiple-choice questions (experts 76%) and 88% on fitness (experts 71%). Across 857 real-world case studies it matched experts on fitness and improved on base Gemini for sleep insights. The 2024 preprint noted that experts still beat the model on sleep coaching, and that the authors call for more safety evaluation. — [Google Research](https://research.google/pubs/a-personal-health-large-language-model-for-sleep-and-fitness-coaching/); [arXiv 2406.06474](https://arxiv.org/abs/2406.06474)
- **Washington Post test (Geoffrey Fowler, late Jan 2026).** He gave ChatGPT Health and Claude about a decade of Apple Watch data. ChatGPT graded his heart health as low as an F, and the grade swung between F and B when he asked again. Claude gave a C/D-range grade. The grades leaned on Apple Watch VO2max and HRV estimates, read resting-HR shifts caused by new watch hardware as real change, and the bots forgot his age and gender. His physician found no cause for concern. — [TechRepublic](https://www.techrepublic.com/article/news-chatgpt-claude-apple-health-grades-doctors-dispute/); [MacRumors](https://www.macrumors.com/2026/01/27/chatgpt-apple-health-integration-flaws/); [9to5Mac](https://9to5mac.com/2026/01/26/apple-watch-user-gave-chatgpt-health-his-data-with-troubling-results/). The original WaPo piece is paywalled, so **[details via secondary coverage]**.
- OpenAI's own help text warns that connected data "may not always be complete or current" and that some proprietary wearable scores may not transfer. — [OpenAI](https://openai.com/index/introducing-chatgpt-health/) (via search summary) **[unverified wording]**
- How users respond (general AI health use, not wearables specifically): 81% act on chatbot output and 18% adjust medications ([Rock Health](https://rockhealth.com/insights/the-tortoise-and-the-hare-of-care-health-ai-insights-from-rock-healths-2025-consumer-adoption-survey/)). 92% of physical-health users are satisfied with the answers ([KFF](https://www.kff.org/public-opinion/kff-tracking-poll-on-health-information-and-trust-use-of-ai-for-health-information-and-advice/)).

### Inferences
- The failure modes are concrete enough to probe in the form: ever got contradictory answers to the same question; the AI forgot your context; it over-trusted a device score; it missed a device or firmware change; you couldn't verify the claim.
- High satisfaction alongside documented inconsistency suggests users can't easily detect errors. Ask "how do you check what it tells you?" rather than "are you satisfied?".

### Gaps
- No peer-reviewed 2025–26 study found that evaluates *off-the-shelf* ChatGPT, Claude or Gemini on athletes' Garmin-style training-load or recovery data.
- No user-reported error-rate data found.

## 3. Privacy attitudes: cloud OK vs local only

### Takeaway
Concern is high and consistent: 74–77% are worried. No survey I found measures a "cloud AI OK vs on-device only" split for wearable data. That split is exactly what the discovery form can measure, and there is no external benchmark to compare against.

### Cited Findings
- 77% of US adults are concerned about the privacy of medical information given to AI tools. — [KFF 2026](https://www.kff.org/public-opinion/kff-tracking-poll-on-health-information-and-trust-use-of-ai-for-health-information-and-advice/)
- Privacy is a *reason to use* AI for 36% of AI health users (they would rather ask a bot than a person). — [KFF 2026](https://www.kff.org/public-opinion/kff-tracking-poll-on-health-information-and-trust-use-of-ai-for-health-information-and-advice/)
- Willingness to share health data: with consumer-tech companies 15% (AI users) vs 4% (non-users); with health-tech companies 23% vs 11%. — [Rock Health](https://rockhealth.com/insights/the-tortoise-and-the-hare-of-care-health-ai-insights-from-rock-healths-2025-consumer-adoption-survey/)
- Clutch survey (reported Jan 30, 2026): 74% are concerned about how their wearable handles personal data. 58% are confident their wearable protects their data, with Garmin users more confident than users of other brands (no figure given). Most would consider switching brands over privacy. Sample size and country were not reported. — [Help Net Security](https://www.helpnetsecurity.com/2026/01/30/wearable-data-privacy-tech/)
- YouGov UK (March 2025): 48% worry that companies could use device data to learn about their lifestyle. — [YouGov](https://yougov.com/en-gb/articles/51818-nearly-half-of-britons-concerned-about-wearable-tech-privacy) (snippet) **[unverified detail]**
- US willingness to share tracker data (mainly with providers) fell from 81.3% (2020) to 73.4% (2024) in a repeated national survey. — [JMIR 2025](https://jmir.org/2025/1/e63879/PDF) (snippet) **[unverified attribution and figures]**
- OpenAI and Anthropic both now promise that connected health data is not used for training, and that access is opt-in and revocable. — [OpenAI](https://openai.com/index/introducing-chatgpt-health/); [Anthropic](https://anthropic.com/news/healthcare-life-sciences)

### Inferences
- Suggested answer scale for the form: "fine with cloud AI as long as it isn't used for training / prefer local but would use cloud / local only / wouldn't use AI with my data at all". Pair it with a behaviour question ("have you ever pasted or connected your data to a cloud AI?") to capture the gap between what people say and what they do, which KFF shows is real.
- The Garmin-user confidence finding hints that the core athletes may trust their device vendor more than AI companies. That is worth one question: "who do you trust more with your data: device maker, AI company, a local tool?"

### Gaps
- No quantified data on on-device or local-first preference for health AI, nor any from Mozilla *Privacy Not Included in 2024–26 (not searched in depth).
- No India-specific privacy attitude data on wearables or AI found.

## 4. Device and ecosystem shares among runners and endurance athletes

### Takeaway
Share depends heavily on who you ask. Among casual and general Strava users, Apple Watch is the #1 watch. Among data-focused athletes (Runalyze), Garmin has around 78%, Coros around 6%, Suunto 4%, Apple around 3–4% and Polar around 2%. The form should list Garmin, Apple, Coros, Polar, Suunto, Whoop, Oura, Samsung/Google/Pixel, Amazfit, plus "phone only" and "other".

### Cited Findings
- **Strava Year in Sport 2025** (activities from Sept 2024 to Aug 2025; 180M+ athletes; survey of 30k+): the Strava phone app recorded 72% of activities; Apple Watch was the #1 dedicated watch; Garmin was the #2 device overall and the largest brand overall; Coros was the fastest-growing watch brand; Oura and non-watch wearables saw "rapid growth" (no %). Women were 70% more likely than men to log with an Apple Watch. — [the5krunner summary](https://the5krunner.com/2025/12/04/strava-2025-year-in-sport-report-apple-watch-coros-gen-z/); [Wareable](https://www.wareable.com/apple/apple-watch-most-popular-fitness-tracker-2025-strava). These are secondary summaries.
- Apple Watch also topped Strava running devices in 2024. — [TechRadar](https://www.techradar.com/health-fitness/apple-watch-dominates-strava-running-devices-for-2024-even-beating-out-garmin)
- **Runalyze device files (reported Sept 2026)**: Garmin 77.9%, Coros 5.9%, unidentified 4.4%, Suunto 4.0%, Apple 3.4%, Polar 2.4%; Zepp, Wahoo, iGPSPORT and Google under 1% each. Garmin rose from 43.5% (2006) to 68.8% (2018). The sample size was not stated; the platform is specialist and skews serious. — [the5krunner](https://the5krunner.com/2026/09/16/garmin-market-share-runalyze/)
- A French RUN'IX survey (2026, n=11,537) found Coros and Apple tied at about 9% each, with Garmin reportedly below 50%. — [watchgeneration.fr](https://www.watchgeneration.fr/sport/2026/11/montres-de-running-garmin-passe-sous-les-50-lapple-watch-remonte-sur-le-podium-20537) (search snippet) **[unverified]**
- A Running USA survey (year unclear) put Garmin at 58.4% among runners versus Apple Watch at 29.3%. — [SGB Online](https://sgbonline.com/exec-running-usas-survey-finds-hoka-lululemon-garmin-gaining-favor-with-runners/) **[year/unverified]**

### Inferences
- For a form aimed at "serious" athletes, expect Garmin to make up the majority and Apple to be the large minority. Include Coros (fastest-growing), and Whoop and Oura as *second* devices. Allow multi-select, because many athletes wear a watch plus a ring or strap.
- India: Amazfit, Noise and boAt are big in the mass market. Add them or an "other (type)" field if recruiting Indian runners. **[inference, no source found]**

### Gaps
- No RunRepeat device-share survey found for 2024–26.
- No India-specific device data for runners or endurance athletes found.

## 5. Consent and privacy wording for an informal discovery form (opinions and habits, not health data)

### Takeaway
Keep the form anonymous by default. Explicitly ask people not to enter health readings, add an optional and separately consented contact field, and state the purpose, retention, and how to withdraw in plain language. That meets the core notice expectations of India's DPDP Rules 2025 (Rule 3: itemised data, specific purpose, plain language, withdrawal mechanism) and GDPR-style transparency. It also avoids collecting special-category health data. University ethics templates supply the standard phrasing: voluntary participation, consent implied by submitting, and no withdrawal after submission if anonymous.

### Cited Findings
- **DPDP Rules 2025** were notified in mid-November 2025 (sources say Nov 13 or 14). Rule 3 notices must be standalone and in clear, plain language. They must include an itemised description of the personal data, the specified purpose, and how to withdraw consent. They may be in English or an Eighth Schedule language. Most obligations phase in over about 18 months. — [PIB explainer PDF](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf); [dpdpa.com Rule 3](https://www.dpdpa.com/dpdparules/rule3.html); [Legal500/Saga Legal](https://www.legal500.com/firms/237811-saga-legal/c-india/news-and-developments/the-privacy-timer-starts-now-analysing-the-dpdp-rules-and-its-18-month-countdown). I did not read the gazette text directly.
- **GDPR**: data concerning health is special-category data under Art. 9 and needs an extra legal basis such as explicit consent. Art. 13 lists what must be told at collection: identity and contact, purpose, legal basis, retention, rights. Truly anonymous data falls outside the GDPR (Recital 26). — [GDPR Art. 9](https://gdpr-info.eu/art-9-gdpr/); [GDPR Art. 13](https://gdpr-info.eu/art-13-gdpr/); [Recital 26](https://gdpr-info.eu/recitals/no-26/) (standard references, not fetched this session)
- **Survey consent templates**: for anonymous online surveys, consent is implied by submitting. Anonymous responses can't be withdrawn after submission because they can't be linked back to the respondent, and templates say so explicitly. Templates should state retention and disposal, and use plain language (8th-grade reading level recommended). — [Univ. of Manitoba elements](https://www.umanitoba.ca/research/sites/research/files/2022-10/Basic_Elements_of_Consent_Disclosure_Statements_for_Survey_Research%20a1_1.docx); [Dalhousie template](https://dal.ca/content/dam/www/research-and-innovation/support-for-researchers/human-ethics/pdfs/consent-form-template-online-survey.pdf); [College of Charleston](https://charleston.edu/research-grants-admin/files/consent-templates/anonymoussurveyconsent.docx); [U Alberta implied consent](https://preview.ualberta.ca/en/research/media-library/reo/human-ethics-files/forms-files/implied-consent-template-survey.pdf)

### Draft wording (assembled from the elements above; not legal advice)

**Intro / consent block**
> This 5-minute form is for an independent project exploring how athletes use AI assistants with their training and wearable data. We're asking about your **habits and opinions only**.
>
> - **Please don't enter health readings or medical details** (for example HRV values, heart-rate numbers, diagnoses, medications). Describe what you do, not what your data says.
> - **What we collect:** your answers to the questions below and, only if you choose, an email address. We don't collect your name, location or device data.
> - **Why:** to decide what to build. Answers are read by [name] only and summarised in aggregate. We won't publish anything that could identify you.
> - **How long:** we delete raw responses within [12] months; any email is deleted once we've followed up, or sooner if you ask.
> - **Your choice:** taking part is voluntary and you can skip any question. If you leave no email, your answers are anonymous and we can't find them to delete later. If you do leave one, email [contact] to see or delete your answers or withdraw consent at any time.
> - Responses are stored in [Google Forms / Tally], which is based in [country].
>
> ☐ I'm 18 or older and agree to my answers being used as described. *(required)*

**Optional contact field**
> Email (optional). Leave it only if you're happy for us to contact you about a short follow-up chat. We'll use it for nothing else and won't share it. ☐ Yes, you may contact me about a follow-up.

**Free-text field hint**
> Please don't include health readings, medical information or other people's details.

### Inferences
- Keep the contact email in a separate consent tick, apart from the main answers. That keeps the main dataset effectively anonymous and lets the contact list be deleted on its own schedule.
- Questions like "do you track HRV?" or "what do you ask the AI about sleep?" are habits, not health data. But free-text answers may still contain health details, so the hint text plus periodic scrubbing of free text are the main safeguards.
- If the form tool is US-hosted and respondents are in the EU or India, naming the host and its country in the notice is the low-cost transparency move.
- An 18+ gate avoids DPDP's verifiable parental consent requirement for children's data **[inference from DPDP children's provisions; not verified in this session]**.

### Gaps
- No NN/g or User Interviews consent template was retrieved this session. The wording above draws on university ethics templates and legal summaries.
- The DPDP gazette text was not read directly, and the exact phase-in dates per rule are unverified.
- Not checked: whether purely informal, non-commercial discovery research falls under any DPDP exemption (for example the research exemption in Rule 15 / Second Schedule). The founder should get a short legal check if the form scales or links to a commercial product.
