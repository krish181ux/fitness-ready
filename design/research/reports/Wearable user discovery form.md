# Ask athletes what they already did

Build the questionnaire around what athletes have already done, not what they would do. It has five parts. First, a behavioural screener that never names the target behaviour. Second, an early open "last time" story for each pain. Third, closed follow-ups that code those stories. Fourth, money and switching questions limited to spend and cancellations that have already happened. Fifth, a commitment ask in place of any price question. A Google Form can't follow up on an answer the way an interviewer can. So the design leans on three things: one critical-incident block, a foil-loaded screener with an open articulation check, and founder-only fields that record verbatim quotes and what the athlete actually showed you. Those fields turn a face-to-face session into evidence rather than politeness. Two of your six research questions have no outside benchmark: no published survey measures how many people want local-only analysis of wearable data, and none measures whether people want to correct that data. So this form is the primary instrument for both, not a check on known numbers. The spec at the end has 24 respondent questions plus admin fields. It takes about 10–14 minutes self-filled; budget 20–25 minutes in person with probing. Every question is mapped to RQ1–RQ6, and the wordings the source notes marked as recalled or unverified are flagged.

## Past behaviour beats stated intent, and price questions are out

The Mom Test, the jobs-to-be-done (JTBD) switch interview and Teresa Torres agree on one rule: ask about a specific, recent instance. "Hypothetical questions get hypothetical answers," and "would you buy this?" is the canonical bad question ([Mom Test summary](https://tessl.io/registry/skills/github/amplitude/builder-skills/mom-test)). Torres ranks prompts from closed ("Do you watch Netflix?") through too general up to the strongest form: "Tell me about the last time you…" ([Product Talk](https://www.producttalk.org/story-based-customer-interviews/)). For this product, **the "switch" is the moment an athlete first moved data out of the vendor app into a general LLM**. Switch interviews work best with people who switched in the **last 30–90 days**, because details fade after that. Ask about the first thought and the trigger. Don't ask about push, pull, anxiety or habit directly; let them come out of "and then what happened?" ([jobstobedone.org](https://jobstobedone.org/switch-interview/)).

Willingness to pay (RQ1) is the easiest question to ask badly. Van Westendorp and other stated-price methods "suffer from hypothetical bias" ([Schmidt & Bijmolt 2020](https://boris.unibe.ch/172106/1/1-s2.0-S0167811620300422-main.pdf)). In List's donation experiment, people pledged **$780 hypothetically against $310 given for real** ([Product Hunt WTP guide](https://www.producthunt.com/stories/the-ultimate-guide-to-willingness-to-pay); secondary citation). The valid proxies are facts: current subscriptions, cancellations in the last 12 months, workarounds already built, and a real commitment at the end (a follow-up call, a screen-share, a referral).

The Sean Ellis "how would you feel if you could no longer use…" question is valid only for active users of *your* product. Superhuman's benchmark is **40% "very disappointed"**, directional from about 40 respondents ([First Round Review](https://review.firstround.com/how-superhuman-built-an-engine-to-find-product-market-fit)). The form instead asks it about the athlete's *current workaround*, AI used with wearable data. That measures how much they rely on the incumbent. No source validates this use; it is an inference, so read it only as a relative signal.

## The screener has to hide the target and catch fakers

A yes/no item such as "Have you used ChatGPT with your Garmin data?" gives away the study's purpose and invites people to exaggerate. Ask about specific past behaviour instead, through multiple choice with realistic distractors ([NN/g 2019](https://www.nngroup.com/articles/screening-questions-select-research-participants/)). Add **one or two fictitious foils** that are plausible and fit the category's naming, without sitting close to a real brand. Pair them with an open check, because foils alone aren't foolproof ([NN/g 2025](https://www.nngroup.com/articles/screener-foils/)). Disqualify anyone who ticks a foil, ticks every option, or writes an articulation answer with no concrete detail.

Two Google Forms mechanics shape the build, and neither was verified in the notes. Section branching ("go to section based on answer") works only on multiple-choice and dropdown questions, not on checkboxes. So the route that skips the AI block hangs off a single-choice recency question (Q10). That question comes *after* the checkbox screener has already captured unprimed behaviour, so it no longer gives anything away. The notes also could not confirm whether "Other" or "None" stays pinned when "Shuffle option order" is on; check this in the editor's preview before you rely on it.

Non-AI athletes stay in the sample, routed past the AI block, and are not thanked out. RQ2 (the size of the local-first group) and RQ4 (distrust of the data) need exactly the people who refused to send data to a cloud LLM. CONTEXT F8 says that group exists and is vocal. A hard screen-out would erase it.

## Open stories first, closed codes second, and no agree/disagree

Question order changes answers by double digits. Pew measured **88% vs 78%** on the same item depending on what came before. Open questions asked after related closed lists pick up the concepts those lists primed: **58% chose "economy" when it was listed, against 35% who volunteered it** ([Pew](https://www.pewresearch.org/writing-survey-questions/)). So each open story comes before the closed list that codes it. Q9 (a number that didn't match) comes before Q23–Q24, Q11 (what were you trying to find out) before Q12–Q14, and Q19 (cancellations) before Q20 (the subscription list).

Pew avoids agree/disagree items because of acquiescence bias, which is stronger with an interviewer present. It also prefers forced choice over select-all, so most closed items are single-choice "closest to what happened". Self-filled respondents favour the top options and people hearing options read aloud favour the last ones. So shuffle unordered lists, keep ordered ranges in order, and hand the athlete the phone rather than reading options out.

Length matters less than people fear. Completion drops only from **89% at 10 questions to 87% at 20 and 85% at 30**. But abandonment rises past 7–8 minutes, and answers get faster and thinner later in the form ([SurveyMonkey](https://www.surveymonkey.com/curiosity/survey_completion_times/); [tips](https://www.surveymonkey.com/mp/tips-increasing-survey-completion-rates)). That data is 15 years old. The response is to cap open items at about five, make only three of them required, and put the critical incident around position 10, while attention is still high.

Trust gets its own design choice. Trust and distrust behave as separate factors (Jian et al. 2000, as re-analysed and summarised by [McGrath et al. 2025](https://www.frontiersin.org/articles/10.3389/frai.2025.1582880/full)). Regular Whoop and Oura users take readiness scores as one input and let their own judgement win: "You can't really capture the complexities of a human on a device" ([Ibrahim et al. 2024](https://read.qxmd.com/read/38668986/exploring-regular-exercisers-experiences-with-readiness-recovery-scores-produced-by-wearable-devices-a-descriptive-qualitative-study)). So the form asks *what they did* when a metric looked wrong, and *which metrics they ignore*, rather than "do you trust your watch?". The notes found **no study measuring a desire to edit wearable data** ([wearable notes, Dritsa & Houben 2025](https://arxiv.org/abs/2501.11556)). Q23's "looked for a way to fix it but couldn't" is the behavioural test of CONTEXT's low-confidence F11.

## In person, the interviewer is both the asset and the bias

Pew's 2015 mode experiment found a mean **5.5-point gap** between phone and web answers. The gap was largest on socially desirable items: **62% vs 44%** "very satisfied" with family life ([Pew Methods](https://www.pewresearch.org/methods/2015/05/13/from-telephone-to-the-web-the-challenge-of-mode-of-interview-effects-in-public-opinion-polls/)). With a founder sitting across the table, expect inflated "very disappointed" answers, more "I changed my workout" answers, and fewer admissions of doing nothing. The "Filled by" field exists so you can split every analysis by mode.

The interviewer's edge is verification. NN/g recommends casual verification questions during live sessions, and JTBD practice records the person's exact language, not a paraphrase. So the founder-only section separates **verbatim quotes** (in quotation marks) from **your interpretation**, and adds an **evidence-seen** checkbox. A chat thread you actually saw outweighs ten self-reports.

Privacy expectations line up across India and the EU. India's DPDP Rules 2025 (Rule 3) require a standalone, plain-language notice that itemises the data, states the purpose and explains how to withdraw consent ([dpdpa.com Rule 3](https://www.dpdpa.com/dpdparules/rule3.html)). Under GDPR, health data is special-category (Art. 9), while truly anonymous data falls outside the regulation altogether ([Recital 26](https://gdpr-info.eu/recitals/no-26/)). Anonymous survey templates say consent is implied by submitting and that anonymous answers can't be withdrawn afterwards ([Dalhousie template](https://dal.ca/content/dam/www/research-and-innovation/support-for-researchers/human-ethics/pdfs/consent-form-template-online-survey.pdf)). The design that follows is anonymous by default, explicitly asks for no health readings, and keeps the email in a separately consented field. The notes did not check whether a DPDP research exemption applies, so get a short legal check before the form scales.

US context helps you calibrate, but it isn't a benchmark for this sample:

- **32%** of US adults used AI for health information in the past year.
- **77%** are concerned about privacy, yet **41% of AI health users uploaded personal medical information anyway** ([KFF 2026](https://www.kff.org/public-opinion/kff-tracking-poll-on-health-information-and-trust-use-of-ai-for-health-information-and-advice/)).

People say one thing and do another. That is why the privacy-preference question (Q21) is always read against behaviour (Q10, Q13). The notes found no data on India.

## Form specification (ready to build in Google Forms)

**Settings.** Collect email addresses: OFF. Limit to 1 response: OFF, because the founder's device submits many forms. Show progress bar: ON. Shuffle option order: ON only where marked "shuffle". Each heading below is its own Google Forms section. Add this help text to every paragraph question: *"Please don't include health readings (heart rate, HRV, sleep numbers), medical details, or other people's names."*

### Section 0: Intro and consent (exact text)

> **Wearable athletes: how you use your data**
>
> I'm [name], an independent founder in [city], India. I'm learning how athletes use their watch, ring or strap data, and any AI tools they use with it. This takes about 10–15 minutes. It asks about your **habits and experiences only**.
>
> **Please don't enter health readings or medical details** (for example heart-rate or HRV numbers, sleep scores, diagnoses or medications). Tell me what you did, not what your data said.
>
> **What I collect:** your answers, the region you live in, and an email address only if you choose to give one. I don't collect your name or precise location. If we're talking in person, I may type your answers and note short quotes of what you say. I will not take screenshots of your data.
>
> **Why:** to decide what to build. Only I read individual answers. Results are reported in aggregate, and nothing that identifies you will be published.
>
> **How long I keep it:** raw responses are deleted within 12 months. Any email is deleted once I've followed up, or sooner if you ask.
>
> **Your choice:** taking part is voluntary and you can skip any optional question. If you leave no email, your answers are anonymous and I can't find them to delete later. If you do leave one, email [contact] to see or delete your answers or to withdraw consent at any time.
>
> Responses are stored in Google Forms (Google LLC, USA).

**C1.** *"I'm 18 or older and agree to my answers being used as described."*

- Type: checkboxes, one option.
- Required.
- Admin item, not counted in the 24 questions.

### Section 1: You and your training (screener)

| # | Exact wording | Type | Options | Req. | RQ | Rationale |
|---|---|---|---|---|---|---|
| A1 | Who is filling in this form? | Multiple choice | I'm filling it in myself · The interviewer is filling it in with me | Yes | Admin | Interviewer presence shifts answers by about 5.5 points on average, so split analysis by mode ([Pew Methods](https://www.pewresearch.org/methods/2015/05/13/from-telephone-to-the-web-the-challenge-of-mode-of-interview-effects-in-public-opinion-polls/)) |
| Q2 | Where do you live? | Dropdown | India · Elsewhere in Asia · UK or Europe · USA or Canada · Australia or New Zealand · Other | Yes | RQ2, RQ3 | Survey data on device mix and privacy is US-only, and none exists for India ([KFF](https://www.kff.org/public-opinion/kff-tracking-poll-on-health-information-and-trust-use-of-ai-for-health-information-and-advice/)); region is coarse enough to keep answers anonymous |
| Q3 | Over the last 4 weeks, roughly how many hours did you train in a typical week? | Multiple choice (keep order) | 0 · Under 2 · 2–4 · 5–7 · 8–12 · More than 12 | Yes | Screener | A paired frequency check makes the qualifying answer harder to guess ([NN/g](https://www.nngroup.com/articles/screening-participants/)) |
| Q4 | Which sports did you train for in the last 4 weeks? | Checkboxes (shuffle) | Running · Cycling · Triathlon · Swimming · Strength or gym · Team or racket sport · Hiking or trail · Other… | No | RQ3 | Device share depends on who you ask: Garmin has about 78% on serious-runner platforms, while Apple leads on Strava overall ([the5krunner/Runalyze](https://the5krunner.com/2026/09/16/garmin-market-share-runalyze/)) |
| Q5 | Which of these have you worn in the last 30 days? | Checkboxes (shuffle) | Garmin · Apple Watch · COROS · Polar · Suunto · Whoop · Oura · Ultrahuman ring · Samsung Galaxy Watch · Google Pixel Watch or Fitbit · Amazfit · Noise · boAt · **Kairo Band (foil)** · Only my phone · Other… | Yes | RQ3, screener | Foils catch people who over-report ([NN/g foils](https://www.nngroup.com/articles/screener-foils/)). Many athletes wear a watch plus a ring or strap, so allow several answers. *Flags:* Noise, boAt and Amazfit for India are an unsourced inference in the notes. Ultrahuman is my addition. The notes suggested "Pulse Ring" as the foil; I swapped it for "Kairo Band" because "Pulse" sits close to real product names. Search the foil name before every round and rotate it between rounds |
| Q6 | Which one do you rely on most for training? | Dropdown | Same list as Q5 without the foil, plus "Only my phone" | Yes | RQ3 | Main device, not every device worn, decides which data adapter to build second |
| Q7 | In the last 6 months, where has data from your watch, ring or strap gone besides its own app? Tick all that apply. | Checkboxes (shuffle) | Strava · TrainingPeaks · Intervals.icu · Runalyze · A spreadsheet or CSV export · Pasted numbers or screenshots into an AI chatbot (ChatGPT, Claude, Gemini or similar) · Uploaded an export file to an AI chatbot · Connected an AI tool through Apple Health or Health Connect · Connected an AI tool through an API, MCP server or script · A coach looks at it · **TrainSync Pro (foil)** · Nowhere, it stays in the app | Yes | RQ5, screener | AI options sit among realistic non-AI ones, so the target isn't obvious ([NN/g 2019](https://www.nngroup.com/articles/screening-questions-select-research-participants/)). The Apple Health and Health Connect routes to ChatGPT and Claude launched in January 2026 ([OpenAI](https://openai.com/index/introducing-chatgpt-health/); [Anthropic](https://anthropic.com/news/healthcare-life-sciences)) |
| Q8 | Describe the last time you got data from your wearable into anything other than its own app. What did you move, how did you do it, and what were you trying to find out? (If never, write "never".) | Paragraph | — | Yes | RQ5, screener | Open articulation weeds out people who ticked boxes without a real instance ([NN/g 2019](https://www.nngroup.com/articles/screening-questions-select-research-participants/)) |

### Section 2: When the numbers didn't fit (everyone)

| # | Exact wording | Type | Options | Req. | RQ | Rationale |
|---|---|---|---|---|---|---|
| Q9 | Think of the last time a number from your wearable didn't match how you felt or what you remembered. Which metric was it, and what did you do next? (Describe it; no actual values please.) | Paragraph | — | No (always ask in person) | RQ4 | This is the critical-incident prompt for the "data-expectation gap" ([Dritsa & Houben 2025](https://arxiv.org/abs/2501.11556)). It is asked before the closed lists in Q23–Q24 so they can't prime it ([Pew](https://www.pewresearch.org/writing-survey-questions/)) |
| Q10 | When did you last put wearable data into an AI chatbot or AI tool, for example pasted numbers, a screenshot, an export file or a connection? | Multiple choice (keep order). **Branching:** "Never" → Section 4; all other answers → Section 3 | This week · Within the last month · 1–3 months ago · 3–6 months ago · More than 6 months ago · Never | Yes | RQ1, RQ5 | Recency marks the switch window, since details fade after about 90 days ([jobstobedone.org](https://jobstobedone.org/switch-interview/)). It is asked after the screener, so naming AI no longer biases the screener answers |

### Section 3: The last time you used AI with your data (AI users only)

| # | Exact wording | Type | Options | Req. | RQ | Rationale |
|---|---|---|---|---|---|---|
| Q11 | That last time, what were you trying to find out? | Paragraph | — | Yes | RQ1, RQ6 | Anchor everything to one specific past instance ([Product Talk](https://www.producttalk.org/story-based-customer-interviews/)) |
| Q12 | How did the data get into the AI that time? | Checkboxes (shuffle) | Typed or pasted numbers · Screenshots · Uploaded an export file (CSV, FIT, GPX or JSON) · Built-in connection (for example ChatGPT Health or Claude via Apple Health or Health Connect) · An MCP server, API or script · The device's own AI coach (Garmin Connect+, Whoop Coach, Oura Advisor) · Other… | Yes | RQ5 | Garmin has no first-party connector to ChatGPT or Claude, so these routes are what is actually in use (inference in the [LLM notes](https://openai.com/index/introducing-chatgpt-health/)) |
| Q13 | Which AI tools did you use with your data in the last 6 months? | Checkboxes (shuffle) | ChatGPT · Claude · Gemini · Perplexity · Microsoft Copilot · Grok · A model running on my own computer or phone (e.g. Ollama, LM Studio) · Other… | Yes | RQ2, RQ5 | Local-model use is the behavioural side of RQ2. ChatGPT is used by about three-quarters of US AI health users ([Rock Health](https://rockhealth.com/insights/the-tortoise-and-the-hare-of-care-health-ai-insights-from-rock-healths-2025-consumer-adoption-survey/)) |
| Q14 | What happened after you got the answer? Pick the closest. | Multiple choice (shuffle) | I changed a planned workout · I changed sleep, food or recovery habits · I saved it, but changed nothing · I didn't trust it and checked elsewhere · I didn't get a usable answer · Other… | Yes | RQ6, RQ4 | Forced choice beats select-all for accuracy ([Pew](https://www.pewresearch.org/writing-survey-questions/)). "Changed nothing" is a legitimate answer, not a failure |
| Q15 | What went wrong or annoyed you that time, if anything? | Paragraph | — | No | RQ4, RQ1 | Probes the meaning failures already logged (CONTEXT F6) without naming them |
| Q16 | How did you check whether the answer was right? | Multiple choice (shuffle) | I didn't check · Compared it with the watch's app · Asked again or asked another AI · Asked a coach or friend · Worked it out myself from the data · Other… | No | RQ4 | 92% of users are satisfied with AI health answers ([KFF](https://www.kff.org/public-opinion/kff-tracking-poll-on-health-information-and-trust-use-of-ai-for-health-information-and-advice/)), yet the answers are documented to be inconsistent ([MacRumors on WaPo test](https://www.macrumors.com/2026/01/27/chatgpt-apple-health-integration-flaws/)). So ask how they verify, not whether they are satisfied |
| Q17 | How would you feel if you could no longer use AI with your wearable data? | Multiple choice (keep order) | Very disappointed · Somewhat disappointed · Not disappointed | Yes | RQ1 | The Sean Ellis wording ([First Round](https://review.firstround.com/how-superhuman-built-an-engine-to-find-product-market-fit)). **Flag:** applying it to an incumbent workaround is an unvalidated inference |

### Section 4: Training decisions, money and your data (everyone)

| # | Exact wording | Type | Options | Req. | RQ | Rationale |
|---|---|---|---|---|---|---|
| Q18 | In the last 4 weeks, how many times did you change or skip a planned session because of what your data showed? | Multiple choice (keep order) | 0 · 1 · 2–3 · 4 or more · I don't follow a plan | Yes | RQ6 | A count of past behaviour; it can't be answered with an aspiration. Readiness users do adjust training ([Ibrahim 2024](https://read.qxmd.com/read/38668986/exploring-regular-exercisers-experiences-with-readiness-recovery-scores-produced-by-wearable-devices-a-descriptive-qualitative-study)) |
| Q19 | In the last 12 months, did you stop paying for or stop using any training, health-data or AI app? Which, and what made you stop? | Paragraph | — | No | RQ1 | Cancellations are revealed preference, JTBD "firing" ([discovery notes, Mom Test](https://www.momtestbook.com/)). Asked before Q20 so the list doesn't prime it |
| Q20 | Which of these do you pay for today? | Checkboxes (shuffle) | Garmin Connect+ · Whoop membership · Oura membership · Strava subscription · TrainingPeaks Premium · Intervals.icu (supporter) · A training-plan app (e.g. Runna) · A human coach · ChatGPT Plus or Pro · Claude Pro or Max · A paid Gemini or Google AI plan · None of these · Other… | Yes | RQ1 | Current spend is a fact, not a hypothetical ([Schmidt & Bijmolt](https://boris.unibe.ch/172106/1/1-s2.0-S0167811620300422-main.pdf)). Connect+ costs US$6.99 a month ([TechRadar](https://www.techradar.com/health-fitness/garmin-adds-premium-garmin-connect-tier-with-ai-features-but-promises-your-free-experience-is-not-going-away)) |
| Q21 | Which is closest to your view on AI analysing your training and health data? | Multiple choice (keep order) | Fine with a cloud AI (ChatGPT, Claude, Gemini) as long as my data isn't used for training · I'd prefer it stays on my own device, but I'd use a cloud AI · Only on my own device or computer, never a cloud AI · I wouldn't use AI with my data at all · I haven't thought about it | Yes | RQ2 | Scale drafted in the LLM notes. This is a stated preference, so always read it against Q10 and Q13, because people upload despite concern ([KFF](https://www.kff.org/public-opinion/kff-tracking-poll-on-health-information-and-trust-use-of-ai-for-health-information-and-advice/)) |
| Q22 | Who would you trust more with your training and health data? | Multiple choice (shuffle) | My device maker · An AI company · A tool that runs only on my own device · About the same · None of them | No | RQ2 | Garmin users report more confidence in their vendor than users of other brands ([Help Net Security](https://www.helpnetsecurity.com/2026/01/30/wearable-data-privacy-tech/)) |
| Q23 | The last time a number on your wearable looked wrong, what did you do? Pick the closest. | Multiple choice (shuffle) | Ignored it · Went with how I felt instead · Re-synced or re-wore the device · Edited or deleted it in the app · Reported it to the maker · Looked for a way to fix it but couldn't · Nothing has looked wrong · Other… | Yes | RQ4 | No study measures a wish to correct the data ([wearable notes](https://arxiv.org/abs/2501.11556)). "Looked but couldn't" tests F11 by behaviour |
| Q24 | Which of these numbers have you ignored or stopped looking at? | Checkboxes (shuffle) | Sleep score or stages · HRV status · Body Battery, readiness or recovery · VO2 max · Training status or load · Calories · Stress · Heart rate during exercise · GPS distance or pace · None of these · Other… | No | RQ4, RQ6 | People abandon individual metrics, not whole devices, so ask per metric. "Data not useful" is a top reason for abandonment ([Lazar et al. 2015](https://thatlab.umd.edu/papers/2015_p635-lazar.pdf)) |
| Q25 | Would you be up for any of these? | Checkboxes | A 20-minute follow-up call · Showing me on screen how you use your data today · Trying an early version and giving feedback · Introducing me to someone who does this · None, thanks | Yes | RQ1 | A commitment of time or reputation is the real signal, the Mom Test "advancement" **[recalled]** ([momtestbook.com](https://www.momtestbook.com/)) |
| C2 | Email (only if you ticked an option above). I'll use it only to arrange that and will delete it afterwards. | Short answer (email validation) | — | No | Admin | Keeping contact details separate leaves the main dataset anonymous ([Dalhousie template](https://dal.ca/content/dam/www/research-and-innovation/support-for-researchers/human-ethics/pdfs/consent-form-template-online-survey.pdf)) |

### Section 5: Founder only (header: "Interviewer use only, please leave blank")

| # | Wording | Type | Options | Req. |
|---|---|---|---|---|
| N1 | Verbatim quotes (in "quotation marks"; no health values, no usernames) | Paragraph | — | No |
| N2 | Evidence seen | Checkboxes | AI chat thread · Export file or spreadsheet · Script or MCP setup · App screen showing the wrong number · Subscription or receipt · Nothing shown | No |
| N3 | What the evidence showed (one line) | Short answer | — | No |
| N4 | My interpretation (kept separate from quotes) | Paragraph | — | No |
| N5 | Qualifies as persona B? | Multiple choice | Yes · No · Unsure, and why | No |

Respondent questions: Q2–Q25, **24 in total**. AI users see all 24. Non-AI users skip Q11–Q17 and see 17. Required open items: Q8 and Q11.

## Running it in person, and the pitfalls

**Estimated time.** About 25 questions take around 9 minutes on closed-format norms ([SurveyMonkey](https://www.surveymonkey.com/curiosity/survey_completion_times/)). With five open items, expect **10–14 minutes self-filled**. Budget **20–25 minutes in person**, including probing and a "show me"; this last figure is my estimate, not sourced.

**Interviewing tips for the in-person mode:**

- **Don't pitch the product until Q25.** Pitching invites compliments, and compliments aren't data. Deflect praise with "I'm more interested in how you handle this today" ([Commons](https://commons-os.github.io/patterns/problem-interviews/)).
- **Hand them the phone to read the options.** That removes the recency effect of reading lists aloud.
- **Spend your time on Q8, Q9 and Q11.** Ask "And then what happened?" and "Can you show me that chat?".
- **For anyone who switched in the last 90 days, trace the timeline back to the first thought.** It is usually earlier than they first say. Use "connect the wrong dots": state the sequence slightly wrong so they correct you ([jobstobedone.org](https://jobstobedone.org/switch-interview/)).
- **Turn "I usually" claims into one specific example.**
- **Type quotes verbatim into N1 and your reading into N4.** Interview in pairs when you can.
- **Close with Q25.** End by asking who else you should talk to.

| Pitfall | Why it bites | Fix |
|---|---|---|
| Adding "how much would you pay?" | Hypothetical answers run about 2x real behaviour | Rely on Q19, Q20 and Q25 only |
| Branching on a checkbox question | Google Forms can't branch on checkboxes (unverified in the notes) | Branch on Q10, which is multiple choice |
| Health values in free text | They turn an anonymous habits survey into special-category data | Add the help text to every paragraph question and scrub the responses before analysis |
| Response exports in git | Breaks AGENTS.md's rule that personal health data never enters git | Keep the response CSV under `exports/` (gitignored). Strip usernames from any quote you copy into `CONTEXT.md` |
| Reusing the same foil | Repeat respondents learn it | Rotate the foil names every round ([Great Question](https://greatquestion.co/blog/screener-survey-questions-best-practices); vendor source) |
| Recruiting only mass-market wearers in India | Dilutes persona B | Q3 and Q7 qualify the respondent; record where you recruited in N4 |
| Treating Q21 as the size of the local-first group | Stated privacy preferences overstate what people do | Report the say-do matrix (below) |
| Re-asking what CONTEXT already knows | Wastes questions | Don't ask whether insights feel generic (F3) or which derived scores people want (F7); both are already known |

**Mapping answers to research questions.** Use the table below to analyse the results. Read every result separately by A1 (who filled the form in) and Q2 (region). At about 40 qualified respondents the results are directional only.

| RQ | Questions | How to read them |
|---|---|---|
| RQ1: pay or switch vs tolerate | Q10, Q17, Q19, Q20, Q25 | Q17: share "very disappointed" among AI users, with 40% as a rough anchor. Q20: share paying for both an LLM plan and a wearable subscription. Q19: cancellations with a stated reason. Q25: share who accept a call or a screen-share. Strong signal = high reliance plus real commitment, not reliance alone |
| RQ2: local-first vs cloud | Q21 × Q13 × Q10, plus Q22 | A 2×2 of stated preference (Q21: "only local") against behaviour (Q10/Q13: has used a cloud AI). "Verified local-first" = says only local *and* never used a cloud AI, or used a local model |
| RQ3: second adapter | Q5, Q6 by Q2, among N5 = Yes | Take the top non-Garmin main device among persona B. Weigh it against routes that already exist: Apple and Health Connect users have native ChatGPT and Claude connectors since January 2026, so the gap is largest for devices without one |
| RQ4: distrust and correction | Q9 (coded by metric and action), Q15, Q16, Q23, Q24 | Share choosing "looked for a way to fix it but couldn't" or "edited/deleted" against "went with feel" or "ignored". Q9 and Q15 quotes give the failure types |
| RQ5: what they've tried | Q7, Q8, Q12, Q13, N2 | Route mix (paste, file, connector, MCP). N2 gives the share whose claim you actually saw |
| RQ6: act vs collect | Q14, Q18, Q24, Q11 | Q14: share who changed a workout or habit vs "changed nothing". Q18: counts. Q11: code the question asked by Li's six question types (status, history, goals, discrepancies, context, factors). **Flag:** that taxonomy is training knowledge and was not re-verified |

**Recalled or unverified wording to check before printing:**

- Mom Test question lists and the "advancement" concept **[recalled; PDF not extracted]**.
- The Jian trust items, TAM items and Li 2011 question types **[training knowledge]**.
- The India brand list in Q5 **[inference]**.
- Ultrahuman and the foil names **[my additions]**.
- Applying Ellis to an incumbent workaround **[inference]**.
- Google Forms checkbox branching and whether options stay pinned under shuffle **[unverified]**.
- The DPDP research exemption **[not checked]**.

## Conclusion

This form doesn't validate the product. It tests whether persona B's existing workaround hurts enough to show up in their behaviour, through cancellations, workarounds, a looked-for fix, or a call accepted. The deciding numbers are the cross-tabs, not the single questions. Q21 against Q13 splits real local-first athletes from people who only say they are. Q14 against Q18 splits athletes who act on their data from those who collect it. If AI users mostly answer "changed nothing" and "went with how I felt", the wedge of correct answers with sources is necessary but not enough. In that case the product has to make it easy to act on an answer, not just make the answer trustworthy. That would echo the founder's own six weeks (F10).

The second-adapter question (RQ3) has also shifted. With native Apple Health and Health Connect connectors live inside ChatGPT and Claude, the best second adapter isn't the most popular device. It is the most popular device among persona B that still has no route into an LLM.
