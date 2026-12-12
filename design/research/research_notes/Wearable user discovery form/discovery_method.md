# Discovery method: questionnaires and interviews that uncover real pain (wearable athletes, Google Form)

Researched 2026-11-25. Sources were fetched in this session unless marked **[recalled]**. A [recalled] item comes from my knowledge of the named book or site and was not re-verified this session. The Mom Test PDF could not be text-extracted, so its verbatim wordings are [recalled].

## 1. Past behaviour vs opinions/hypotheticals (Mom Test, JTBD switch interviews, Teresa Torres)

### Takeaway
All three schools agree: ask about a specific, recent instance of what the person did, never what they think of your idea or what they would do. In a form, that means "the last time you…" prompts plus factual follow-ups (what tool, what happened, what it cost), not "would you use…" or "how useful would…".

### Cited Findings
- The Mom Test has three rules: talk about their life, not your idea; ask about specifics in the past, not generics or opinions about the future; talk less and listen more — [Shortform summary](https://www.shortform.com/blog/what-is-the-mom-test/); [Tessl/Amplitude skill summary](https://tessl.io/registry/skills/github/amplitude/builder-skills/mom-test)
- "Hypothetical questions get hypothetical answers. People are bad at predicting their future behavior." "Would you buy this?" is the canonical bad question — [summary of Mom Test](https://tessl.io/registry/skills/github/amplitude/builder-skills/mom-test)
- Ask about the *recent* past to limit memory distortion — [Mom Test summary](https://tessl.io/registry/skills/github/amplitude/builder-skills/mom-test)
- Compliments are not data. Deflect them back to behaviour: "Thanks, but I'm more interested in hearing about how you currently solve this problem." Anchor "I usually / I always" claims to one specific example — [Commons: problem interviews](https://commons-os.github.io/patterns/problem-interviews/)
- Shortform's examples. Good: "Where were you the last time you sat down to read?" and "Could you walk me through what you did last night before bed?" Bad answers to discount: generics ("I try to read for an hour before bed every night") and hypotheticals ("I would definitely read more if I had a device…") — [Shortform](https://www.shortform.com/blog/what-is-the-mom-test/)
- **[recalled]** Mom Test bad questions: "Do you think it's a good idea?", "Would you buy a product which did X?", "How much would you pay for X?", "What would your dream product do?" Good questions: "Why do you bother?", "What are the implications of that?", "Talk me through the last time that happened.", "What else have you tried?", "How are you dealing with it now?", "Where does the money come from?", "Who else should I talk to?" Also: if someone hasn't looked for a solution to a problem, the problem probably isn't painful enough. Good meetings end in a commitment of time, reputation or money (the "advancement") — [The Mom Test book site](https://www.momtestbook.com/)
- Torres: "Keep the interview grounded in specific instances of past behavior." General questions invite speculative answers shaped by people's idealised selves — [Product Talk, 3 Apr 2024](https://www.producttalk.org/story-based-customer-interviews/)
- Torres' ladder, from weak to strong. Closed: "Do you watch Netflix?" (use a screener for this instead). Analytics questions: "How often do you watch Netflix?" (behavioural data answers this better). Too general: "Tell me about your experience on Netflix." Strongest: "Tell me about the last time you watched Netflix." — [Product Talk](https://www.producttalk.org/story-based-customer-interviews/)
- Scope the "last time" prompt to the research goal, e.g. "…the last time you watched Netflix on the go." Customers give short answers, so the interviewer must draw the story out — [Product Talk glossary](https://www.producttalk.org/glossary-discovery-story-based-interviewing/)
- JTBD switch interview: interview people who switched in the last 30–90 days (details fade after about 90 days), plus people who almost switched. Skip happy "best customers" — [jobstobedone.org switch interview](https://jobstobedone.org/switch-interview/)
- Switch timeline: first thought → passive looking → event → active looking → event → decision → purchase. The first thought is usually further back than people first say — [jobstobedone.org](https://jobstobedone.org/switch-interview/); [The Timeline](https://jobstobedone.org/the-timeline/)
- Four forces: Push (what started the change), Pull (what attracted them), Anxiety (what gave pause), Habit (what they had to break). "Don't ask about forces directly"; they emerge from "And then what happened?" Example prompts: "When did you first start thinking about this?", plus where they were, who was with them, and what they did next — [jobstobedone.org](https://jobstobedone.org/switch-interview/)
- Interview techniques: play dumb, "connect the wrong dots" (state the sequence wrongly so they correct it), interview in pairs, record their exact language — [jobstobedone.org](https://jobstobedone.org/switch-interview/)

### Good vs bad wordings applied to wearables (my rewrites of the principles above)
| Bad (opinion / hypothetical) | Good (specific past behaviour) |
|---|---|
| Would you use an AI coach that reads your Garmin data? | The last time you pasted or uploaded wearable data into ChatGPT/Claude/Gemini, what were you trying to find out? |
| How frustrating is your watch's app? (1–5) | Think of the last time you didn't trust or didn't understand a number your watch gave you. What was the number, and what did you do next? |
| What features would you want? | What have you tried to get your data out of the app (CSV export, Strava, Intervals.icu, scripts, MCP)? What happened? |
| How much would you pay for this? | What do you pay today for training/health apps and subscriptions? Which ones have you cancelled in the last 12 months, and why? |
| Do you care about recovery/HRV? | When did you last change a planned workout because of your data? What did the data say, and what did you do? |
| Is AI analysis of training data useful? | Did the AI answer change anything you did? If so, what? |

### Inferences
- A Google Form can't follow a story the way an interviewer can. The best a form can do is a "critical incident" block: one anchored "last time" question, then 3–4 factual follow-ups (tool, outcome, time spent, what they did next). An interviewer present at the time can probe the free-text answer.
- For this persona the "switch" is the moment the athlete first moved data from the vendor app into a general LLM. Switch-interview logic applies directly: recruit people who did it recently and ask about the first thought, the trigger, and what nearly stopped them (anxiety about privacy or accuracy, habit of the native app).

### Gaps
- I could not text-extract the Mom Test PDF, so its verbatim lists above are [recalled], not fetched.
- I didn't fetch Torres' own wording for her excavation prompts ("set the scene", "what happened next"); her public article defers these to her course.

## 2. Screener design for the "AI-native athlete" persona

### Takeaway
Screen on past behaviour using multiple choice with plausible distractors and one or two fictitious foils. Never ask a yes/no question that reveals the target ("Have you used ChatGPT with your Garmin data?"). Add one open-ended articulation question to check the claim is real.

### Cited Findings
- A screener has two goals in tension: collect what you need, and don't reveal the study's purpose. "Do you play online games?" signals the topic and invites people to exaggerate — [NN/g, Whitenton, 14 Jul 2019](https://www.nngroup.com/articles/screening-questions-select-research-participants/)
- Avoid yes/no. It is easy to game and reveals the purpose. Ask about specific past experience instead, e.g. "Please describe the last time you rented a scooter." — [NN/g 2019](https://www.nngroup.com/articles/screening-questions-select-research-participants/)
- Use multiple choice with realistic distractors (for a scooter app: walking, biking, ride-hailing). Implausible distractors such as "hang gliding" give the target away. Exclude anyone who ticks every option in multi-selects — [NN/g 2019](https://www.nngroup.com/articles/screening-questions-select-research-participants/)
- Open-ended questions reveal depth ("describe favourite games and why") better than frequency questions do. The cost is manual review time — [NN/g 2019](https://www.nngroup.com/articles/screening-questions-select-research-participants/)
- Foils: a deliberately false option, e.g. "Cloudbox Ultra" listed among Google Drive, Dropbox and OneDrive. A foil should be plausible, fit the category's naming, and not sit too close to a real name ("Microsoft Autopilot" vs Copilot is too close). Use one or two per question; more makes genuine people second-guess themselves. Pair foils with open-ended checks and live verification, because foils aren't foolproof — [NN/g, Banawa, 10 Oct 2025](https://www.nngroup.com/articles/screener-foils/)
- Use paired questions (whether they use something, then how often) so the right answer is harder to guess. Define inclusion and exclusion criteria first. Narrow criteria make recruiting harder — [NN/g screening participants](https://www.nngroup.com/articles/screening-participants/)
- A common qualify rule: uses the category, did not select the red herring, and meets the frequency bar. Rotate red herrings between rounds because repeat panellists learn them — [Great Question blog](https://greatquestion.co/blog/screener-survey-questions-best-practices) (vendor source, via search summary)
- Typeform recommends short yes/no screeners and avoiding open-ended questions, which conflicts with NN/g. NN/g is the stronger source — [Typeform](https://www.typeform.com/blog/screener-survey-guide-how-to-screen-research-participants)

### Applied screener items (my design, built on the rules above)
- **S1 Devices worn in the last 30 days** (multi-select): Garmin, Apple Watch, Whoop, Oura, COROS, Polar, Suunto, Fitbit/Google, Samsung, Amazfit, **"Pulse Ring" (foil: fictitious)**, none.
- **S2 Training in the last 4 weeks**: "Roughly how many hours did you train in a typical week over the last 4 weeks?" Offer ranges (0, <2, 2–4, 5–7, 8–12, 12+). Add an optional box: "Any event you're training for, with its date."
- **S3 Where wearable data went in the last 6 months** (multi-select, mixed with distractors): only the vendor app; Strava; TrainingPeaks; Intervals.icu; a spreadsheet or CSV export; pasted screenshots or numbers into an AI chatbot (ChatGPT/Claude/Gemini/other); uploaded an export file to an AI chatbot; connected an AI tool via an API, MCP or a script; a coach looks at it; **"TrainSync Pro" (foil)**; none of these. Target = one of the three AI items. List AI options alongside non-AI ones so the "right" answer isn't obvious.
- **S4 Articulation check** (open, required): "Describe the last time you got data from your watch/ring into anything other than its own app. What did you move, how, and what were you trying to find out?" This weeds out people who ticked AI options in S3 but can't describe a real instance.
- Disqualify on: the foil ticked, every option ticked, or an S4 answer with no concrete detail.

### Inferences
- In person, the founder can check S3 and S4 on the spot ("Can you show me that chat?"). Self-filled forms need S4 and the foil far more.
- Put the screener first and tell disqualified people up front (Google Forms branching can route them to a short "thanks" section). This keeps their data out of the main analysis.

### Gaps
- The User Interviews field-guide page returned 403. dscout's screener guidance was not fetched. Their positions here come only from secondary summaries.

## 3. Willingness to pay/switch without hypothetical bias

### Takeaway
In early discovery, ask about money, time and switching that have *already happened*: current spend, cancellations, workarounds built, time sunk. The Sean Ellis/Superhuman question is valid only for people who are already *using* your product. Van Westendorp is not valid for a product that doesn't exist yet in an unfamiliar category.

### Cited Findings
- Superhuman/Sean Ellis PMF survey: "How would you feel if you could no longer use Superhuman?" with answers Very / Somewhat / Not disappointed. Then: "What type of people do you think would most benefit…?", "What is the main benefit you receive…?", "How can we improve…for you?" Survey only active users (used it at least twice in the last two weeks). Results become directionally correct from about 40 respondents. The benchmark is 40%+ "very disappointed"; Superhuman started at 22% — [First Round Review, Rahul Vohra, 12 Nov 2018](https://review.firstround.com/how-superhuman-built-an-engine-to-find-product-market-fit)
- The 40% benchmark comes from Sean Ellis comparing nearly a hundred startups — [First Round Review](https://review.firstround.com/how-superhuman-built-an-engine-to-find-product-market-fit)
- Van Westendorp and other direct stated-WTP methods "suffer from hypothetical bias" and score high on external-validity uncertainty — [Schmidt & Bijmolt, IJRM 2020 (open PDF)](https://boris.unibe.ch/172106/1/1-s2.0-S0167811620300422-main.pdf)
- Most customers "haven't thought much about" price, so stated numbers are unstable. Be cautious with Van Westendorp outside established categories — [Lenny's Newsletter, WTP guide](https://www.lennysnewsletter.com/p/the-ultimate-guide-to-willingness)
- Size of the bias: in List's donation experiment, $780 was pledged hypothetically vs $310 raised for real (more than 2x). This is a secondary citation, so check the original — [Product Hunt WTP guide](https://www.producthunt.com/stories/the-ultimate-guide-to-willingness-to-pay)
- **[recalled]** Mom Test: ask "Where does the money come from?" and look at what they already pay for and what workarounds they built. The real signal is commitment (time, reputation, money), not stated intent — [momtestbook.com](https://www.momtestbook.com/)

### Valid vs not valid at this stage
| Instrument | Valid now? | Why |
|---|---|---|
| Current spend on apps/subscriptions (Whoop membership, Garmin Connect+, Strava, TrainingPeaks, ChatGPT Plus/Claude Pro) | Yes | A fact about the past |
| Cancellations and switches in the last 12 months, and why | Yes | Revealed preference; JTBD "firing" |
| Workarounds built (exports, spreadsheets, scripts, MCP setups) and time spent | Yes | Effort already spent shows the pain is real |
| A commitment ask at the end (beta signup, a 20-min follow-up call, sharing an export) | Yes | Mom Test "advancement"; real cost to the person |
| Sean Ellis "very disappointed" | Only for current users of *your* coach | Needs real usage (≥2 uses in 2 weeks) |
| Sean Ellis question asked about their *current* tool (e.g. "if you could no longer use ChatGPT for your training data") | Partly | Measures how much they rely on the incumbent workaround. A strong signal for this persona |
| Van Westendorp / "how much would you pay" | No | Hypothetical; unformed price in a new category |

### Inferences
- The best WTP proxy for this persona is probably "Do you pay for an LLM subscription *and* a wearable subscription today, and which would you cancel first?" It is still partly hypothetical. "Which have you cancelled before?" is the safer version.

### Gaps
- I found no source validating Sean Ellis for incumbent tools. That use is my inference.

## 4. Survey design pitfalls and length

### Takeaway
Keep it to about 20 questions and under about 10 minutes, with only 3–5 open-ended items. Avoid agree/disagree items. Put open-ended story questions before the closed questions that would prime them. Randomise unordered option lists, keep scales in order, and make only the screener and key items required.

### Cited Findings
- Double-barrelled questions mix two concepts and can't be interpreted, e.g. "…handle domestic and foreign policy". Split them — [Pew, Writing Survey Questions](https://www.pewresearch.org/writing-survey-questions/)
- Acquiescence bias: people tend to agree with agree/disagree statements, more so with an interviewer present. Prefer forced choice between alternative statements — [Pew](https://www.pewresearch.org/writing-survey-questions/)
- Order effects are large. Contrast example: 88% vs 78% dissatisfaction depending on whether presidential approval came first (Dec 2008). Assimilation example: 81% vs 66%. Open-ended questions asked *after* related closed ones get more mentions of the concepts those closed ones primed, so Pew asks open-ended items early — [Pew](https://www.pewresearch.org/writing-survey-questions/)
- Open vs closed: 58% picked "economy" when it was listed vs 35% who volunteered it. Use open-ended pilots to build closed lists — [Pew](https://www.pewresearch.org/writing-survey-questions/)
- Response order: self-administered respondents favour the top items (primacy); phone respondents favour the last (recency). Randomise unordered lists and keep ordinal scales in order. Keep lists to about 4–5 options when read aloud. Pew avoids select-all-that-apply: a 2019 study found forced-choice gave more accurate answers — [Pew](https://www.pewresearch.org/writing-survey-questions/)
- Midpoint: dropping the neutral option raises top-box scores by about 3% (a small effect). There's no field consensus on odd vs even scales. Offer a separate "don't know/not applicable" instead of overloading the midpoint — [MeasuringU](https://measuringu.com/removing-the-neutral-response-option); [AEA365](https://aea365.org/blog/?p=7864); [Taufique 2026 review](https://radar.brookes.ac.uk/radar/file/c3e55107-262c-41e0-8c8f-57f1bf36206f/1/Glob%20Bus%20Org%20Exc%20-%202026%20-%20Taufique%20-%20A%20Guide%20to%20Key%20Decision%20Criteria%20for%20Likert%E2%80%90Scale%20Use%20in%20Survey%20Research.pdf)
- Length (SurveyMonkey, about 100k surveys, 2009–2010 data). Median time per question: Q1 75s, Q2 40s, Q3–10 ~30s, Q11–15 ~25s, Q16–25 ~21s, Q26–30 19s. So 10 questions take ~5 min and 25 questions ~9 min. Abandonment rises past 7–8 minutes, with completion 5–20% lower. People tolerate less length in customer surveys than in work or school ones — [SurveyMonkey Curiosity](https://www.surveymonkey.com/curiosity/survey_completion_times/)
- Completion by question count: 10 questions → 89%, 20 → 87%, 30 → 85%, 40 → 79% — [SurveyMonkey tips](https://www.surveymonkey.com/mp/tips-increasing-survey-completion-rates)
- The falling time per question shows respondents speeding up (satisficing) as the survey goes on — same [SurveyMonkey source](https://www.surveymonkey.com/curiosity/survey_completion_times/) (my reading of its data)

### Inferences
- Those per-question timings come from mostly closed surveys. A form with 4–5 thoughtful open-ended items will run longer, probably 12–15 minutes self-filled. Cap open-ended items at about 5, and make only 2–3 of them required.
- Put the most important story question (the critical incident) early, around position 5–7, right after the screener. Respondents are most diligent there, and it comes before closed lists can prime the answers.

### Gaps
- The SurveyMonkey data is 15+ years old and I found no newer primary replication. Survicate's newer benchmarks are vendor data that I didn't fetch.
- I found no AAPOR guidance specific to this use; AAPOR wasn't fetched.

## 5. Live in-person form vs self-administered; capturing quotes and "show me" evidence

### Takeaway
With the founder filling the form, interviewer effects (social desirability, acquiescence, recency) push answers toward politeness and the last option read out. Self-filled forms lose probing. Design one form that works both ways: include a "filled by" field, require evidence fields, and add an interviewer-only quote/notes section.

### Cited Findings
- Pew's mode experiment (2015, 60 questions): the mean phone-vs-web gap was 5.5 points. The largest gaps came on socially desirable items, e.g. 62% "very satisfied" with family life on the phone vs 44% on the web. People moderate their views to keep rapport with an interviewer. Online answers are more candid on sensitive or negative topics — [Pew Methods, 13 May 2015](https://www.pewresearch.org/methods/2015/05/13/from-telephone-to-the-web-the-challenge-of-mode-of-interview-effects-in-public-opinion-polls/)
- Acquiescence is stronger with an interviewer present — [Pew](https://www.pewresearch.org/writing-survey-questions/)
- Recency effect when options are read aloud; primacy when they are read on screen — [Pew](https://www.pewresearch.org/writing-survey-questions/)
- JTBD: record the person's *exact* language, not your paraphrase. One person leads while a second listens for forces and gaps — [jobstobedone.org](https://jobstobedone.org/switch-interview/)
- Use casual verification questions during live sessions to back up screener answers — [NN/g foils 2025](https://www.nngroup.com/articles/screener-foils/)
- Don't pitch before you've learned about their life, because pitching invites compliments — [Shortform Mom Test](https://www.shortform.com/blog/what-is-the-mom-test/)

### Practical rules (inferred from the above)
- Add a "Filled by: athlete / founder with athlete" field so you can split the analysis by mode.
- Founder-filled: let the athlete read the options on the phone screen rather than reading them aloud (avoids recency). Type quotes verbatim in quotation marks and keep paraphrase in a separate "my notes" field.
- "Show me": ask them to open the actual ChatGPT/Claude thread, export file or app screen. Record what you saw in a "Evidence seen" checkbox (chat thread / export file / script / screenshot / none) plus a short description. Never upload screenshots containing their health data to a shared form without consent. This repo's rule is that personal health data stays out of git.
- Pitch nothing until the end. The last section is the commitment ask: follow-up call, beta, or sharing an anonymised export.

### Recommended 22-question structure (synthesis)
**Section A – Screener (5, required; branch out if they fail)**
1. Filled by (athlete / founder with athlete) [admin]
2. Devices worn in the last 30 days (multi, with 1 foil)
3. Weekly training hours over the last 4 weeks (ranges) + event and date (optional)
4. Where your wearable data went in the last 6 months (multi, AI options mixed with non-AI options, 1 foil)
5. Articulation: describe the last time you moved data out of the vendor app (open, required)

**Section B – Critical incident: the last time with AI (6)**
6. When was that (this week / this month / 1–3 months / 3–6 months / longer)
7. What question were you trying to answer? (open, required)
8. How did you get the data in (paste numbers, screenshot, CSV/FIT export, API/MCP/script, other)
9. Roughly how long did it take from wanting the answer to having it (ranges)
10. What did you do with the answer? (changed a workout / changed sleep, food or recovery / nothing / didn't trust it / other)
11. What went wrong or annoyed you that time? (open)

**Section C – Current solution and switching (5)**
12. What did you use to answer questions like that *before* AI? (multi)
13. When did you first think the watch's app wasn't enough, and what happened then? (open, optional; JTBD first thought)
14. Tools you tried and stopped using in the last 12 months, with the reason (open, optional)
15. How often in the last 4 weeks did you take data to an AI (0, 1, 2–3, weekly, more)
16. Last time you didn't trust a number from your wearable: which metric (HRV, sleep score, VO2max, Body Battery/recovery, training load, calories, none)

**Section D – Money and reliance (4)**
17. Subscriptions you pay for today (wearable membership, training platforms, LLM plan; multi)
18. Anything in this space you cancelled in the last 12 months, and why (open, optional)
19. If you could no longer use AI with your wearable data, how would you feel? (Very / Somewhat / Not disappointed; Ellis wording adapted to the incumbent workaround)
20. Who else do you know who does this? (optional; Mom Test referral)

**Section E – Commitment and interviewer notes (2 + admin)**
21. Commitment: follow-up 20-min call / try an early version / share an anonymised export / none (multi)
22. [Founder only] Verbatim quotes + evidence seen (checkbox) + notes

Notes on the structure: put open-ended items before the closed lists that might prime them (Pew). No agree/disagree items. Randomise the unordered option lists in Google Forms ("Shuffle option order"), but keep range scales in order. Required fields only in A and items 7 and 21. Estimated time: 8–10 min with a founder present, 10–14 min self-filled.

### Gaps
- I found no published evidence on hybrid "interviewer types into a form" setups specifically. The rules above are extrapolated from Pew's mode research and from interview guidance.
- Google Forms "shuffle option order" applies to a whole question. I didn't verify whether "None/Other" can be pinned in place while the rest shuffle.
