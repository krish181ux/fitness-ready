/**
 * Builds the wearable-athlete discovery form in your Google account.
 * Spec and sources: design/research/reports/Wearable user discovery form.md
 *
 * How to run:
 *   1. Go to https://script.google.com → New project → paste this file.
 *   2. Fill in CONFIG below.
 *   3. Run buildDiscoveryForm, approve the Forms permission.
 *   4. The log prints the edit and share links.
 *   5. In the form editor, turn on "Shuffle option order" for the questions
 *      listed in SHUFFLE_BY_HAND (Apps Script can't set it).
 */

const CONFIG = {
  name: '[name]',        // e.g. your first name
  city: '[city]',        // e.g. Hyderabad
  contact: '[contact]',  // an email people can write to for deletion
};

const SHUFFLE_BY_HAND = [
  'Which sports did you train for in the last 4 weeks?',
  'Which of these have you worn in the last 30 days?',
  'In the last 6 months, where has data from your watch, ring or strap gone',
  'How did the data get into the AI that time?',
  'Which AI tools did you use with your data in the last 6 months?',
  'What happened after you got the answer?',
  'How did you check whether the answer was right?',
  'Which of these do you pay for today?',
  'Who would you trust more with your training and health data?',
  'The last time a number on your wearable looked wrong',
  'Which of these numbers have you ignored or stopped looking at?',
];

const NO_HEALTH_HINT =
  "Please don't include health readings (heart rate, HRV, sleep numbers), " +
  "medical details, or other people's names.";

const DEVICES = [
  'Garmin', 'Apple Watch', 'COROS', 'Polar', 'Suunto', 'Whoop', 'Oura',
  'Ultrahuman ring', 'Samsung Galaxy Watch', 'Google Pixel Watch or Fitbit',
  'Amazfit', 'Noise', 'boAt',
];
const FOIL_DEVICE = 'Kairo Band';      // fictitious; search it and rotate between rounds
const FOIL_PLATFORM = 'TrainSync Pro'; // fictitious; same

function buildDiscoveryForm() {
  Object.entries(CONFIG).forEach(([k, v]) => {
    if (v.startsWith('[')) throw new Error(`Fill in CONFIG.${k} first.`);
  });

  const form = FormApp.create('Wearable athletes: how you use your data');
  form.setCollectEmail(false)
      .setLimitOneResponsePerUser(false)
      .setProgressBar(true)
      .setAllowResponseEdits(false)
      .setConfirmationMessage('Thank you. This really helps.');

  // ---- Section 0: intro and consent --------------------------------------
  form.setDescription([
    `I'm ${CONFIG.name}, a fitness enthusiast in ${CONFIG.city}, India. I'm learning how athletes use their watch, ring or strap data, and any AI tools they use with it. This takes about 10–15 minutes. It asks about your habits and experiences only.`,
    '',
    "Please don't enter health readings or medical details (for example heart-rate or HRV numbers, sleep scores, diagnoses or medications). Tell me what you did, not what your data said.",
    '',
    "What I collect: your answers, the region you live in, and an email address only if you choose to give one. I don't collect your name or precise location. If we're talking in person, I may type your answers and note short quotes of what you say. I will not take screenshots of your data.",
    '',
    'Why: to decide what to build. Only I read individual answers. Results are reported in aggregate, and nothing that identifies you will be published.',
    '',
    "How long I keep it: raw responses are deleted within 12 months. Any email is deleted once I've followed up, or sooner if you ask.",
    '',
    `Your choice: taking part is voluntary and you can skip any optional question. If you leave no email, your answers are anonymous and I can't find them to delete later. If you do leave one, email ${CONFIG.contact} to see or delete your answers or to withdraw consent at any time.`,
    '',
    'Responses are stored in Google Forms (Google LLC, USA).',
  ].join('\n'));

  form.addCheckboxItem()
      .setTitle("I'm 18 or older and agree to my answers being used as described.")
      .setChoiceValues(['I agree'])
      .setRequired(true);

  // ---- Section 1: screener ----------------------------------------------
  form.addPageBreakItem().setTitle('You and your training');

  mc(form, 'Who is filling in this form?',
     ["I'm filling it in myself", 'The interviewer is filling it in with me'], true);

  form.addListItem().setTitle('Where do you live?')
      .setChoiceValues(['India', 'Elsewhere in Asia', 'UK or Europe', 'USA or Canada',
                        'Australia or New Zealand', 'Other'])
      .setRequired(true);

  mc(form, 'Over the last 4 weeks, roughly how many hours did you train in a typical week?',
     ['0', 'Under 2', '2–4', '5–7', '8–12', 'More than 12'], true);

  cb(form, 'Which sports did you train for in the last 4 weeks?',
     ['Running', 'Cycling', 'Triathlon', 'Swimming', 'Strength or gym',
      'Team or racket sport', 'Hiking or trail'], false, true);

  cb(form, 'Which of these have you worn in the last 30 days?',
     DEVICES.concat([FOIL_DEVICE, 'Only my phone']), true, true);

  form.addListItem().setTitle('Which one do you rely on most for training?')
      .setChoiceValues(DEVICES.concat(['Only my phone', 'Other']))
      .setRequired(true);

  cb(form, "In the last 6 months, where has data from your watch, ring or strap gone besides its own app? Tick all that apply.",
     ['Strava', 'TrainingPeaks', 'Intervals.icu', 'Runalyze',
      'A spreadsheet or CSV export',
      'Pasted numbers or screenshots into an AI chatbot (ChatGPT, Claude, Gemini or similar)',
      'Uploaded an export file to an AI chatbot',
      'Connected an AI tool through Apple Health or Health Connect',
      'Connected an AI tool through an API, MCP server or script',
      'A coach looks at it', FOIL_PLATFORM, 'Nowhere, it stays in the app'], true, false);

  para(form, 'Describe the last time you got data from your wearable into anything other than its own app. What did you move, how did you do it, and what were you trying to find out? (If never, write "never".)', true);

  // ---- Section 2: when the numbers didn't fit (everyone) -----------------
  form.addPageBreakItem().setTitle("When the numbers didn't fit");

  para(form, "Think of the last time a number from your wearable didn't match how you felt or what you remembered. Which metric was it, and what did you do next? (Describe it; no actual values please.)", false);

  const lastAi = form.addMultipleChoiceItem()
      .setTitle('When did you last put wearable data into an AI chatbot or AI tool, for example pasted numbers, a screenshot, an export file or a connection?')
      .setRequired(true);

  // ---- Section 3: AI users only -----------------------------------------
  const aiSection = form.addPageBreakItem()
      .setTitle('The last time you used AI with your data');

  para(form, 'That last time, what were you trying to find out?', true);

  cb(form, 'How did the data get into the AI that time?',
     ['Typed or pasted numbers', 'Screenshots',
      'Uploaded an export file (CSV, FIT, GPX or JSON)',
      'Built-in connection (for example ChatGPT Health or Claude via Apple Health or Health Connect)',
      'An MCP server, API or script',
      "The device's own AI coach (Garmin Connect+, Whoop Coach, Oura Advisor)"], true, true);

  cb(form, 'Which AI tools did you use with your data in the last 6 months?',
     ['ChatGPT', 'Claude', 'Gemini', 'Perplexity', 'Microsoft Copilot', 'Grok',
      'A model running on my own computer or phone (e.g. Ollama, LM Studio)'], true, true);

  mc(form, 'What happened after you got the answer? Pick the closest.',
     ['I changed a planned workout', 'I changed sleep, food or recovery habits',
      'I saved it, but changed nothing', "I didn't trust it and checked elsewhere",
      "I didn't get a usable answer"], true, true);

  para(form, 'What went wrong or annoyed you that time, if anything?', false);

  mc(form, 'How did you check whether the answer was right?',
     ["I didn't check", "Compared it with the watch's app", 'Asked again or asked another AI',
      'Asked a coach or friend', 'Worked it out myself from the data'], false, true);

  mc(form, 'How would you feel if you could no longer use AI with your wearable data?',
     ['Very disappointed', 'Somewhat disappointed', 'Not disappointed'], true);

  // ---- Section 4: everyone ----------------------------------------------
  const allSection = form.addPageBreakItem()
      .setTitle('Training decisions, money and your data');

  lastAi.setChoices([
    lastAi.createChoice('This week', aiSection),
    lastAi.createChoice('Within the last month', aiSection),
    lastAi.createChoice('1–3 months ago', aiSection),
    lastAi.createChoice('3–6 months ago', aiSection),
    lastAi.createChoice('More than 6 months ago', aiSection),
    lastAi.createChoice('Never', allSection),
  ]);

  mc(form, 'In the last 4 weeks, how many times did you change or skip a planned session because of what your data showed?',
     ['0', '1', '2–3', '4 or more', "I don't follow a plan"], true);

  para(form, 'In the last 12 months, did you stop paying for or stop using any training, health-data or AI app? Which, and what made you stop?', false);

  cb(form, 'Which of these do you pay for today?',
     ['Garmin Connect+', 'Whoop membership', 'Oura membership', 'Strava subscription',
      'TrainingPeaks Premium', 'Intervals.icu (supporter)',
      'A training-plan app (e.g. Runna)', 'A human coach', 'ChatGPT Plus or Pro',
      'Claude Pro or Max', 'A paid Gemini or Google AI plan', 'None of these'], true, true);

  mc(form, 'Which is closest to your view on AI analysing your training and health data?',
     ["Fine with a cloud AI (ChatGPT, Claude, Gemini) as long as my data isn't used for training",
      "I'd prefer it stays on my own device, but I'd use a cloud AI",
      'Only on my own device or computer, never a cloud AI',
      "I wouldn't use AI with my data at all",
      "I haven't thought about it"], true);

  mc(form, 'Who would you trust more with your training and health data?',
     ['My device maker', 'An AI company', 'A tool that runs only on my own device',
      'About the same', 'None of them'], false);

  mc(form, 'The last time a number on your wearable looked wrong, what did you do? Pick the closest.',
     ['Ignored it', 'Went with how I felt instead', 'Re-synced or re-wore the device',
      'Edited or deleted it in the app', 'Reported it to the maker',
      "Looked for a way to fix it but couldn't", 'Nothing has looked wrong'], true, true);

  cb(form, 'Which of these numbers have you ignored or stopped looking at?',
     ['Sleep score or stages', 'HRV status', 'Body Battery, readiness or recovery',
      'VO2 max', 'Training status or load', 'Calories', 'Stress',
      'Heart rate during exercise', 'GPS distance or pace', 'None of these'], false, true);

  cb(form, 'Would you be up for any of these?',
     ['A 20-minute follow-up call', 'Showing me on screen how you use your data today',
      'Trying an early version and giving feedback',
      'Introducing me to someone who does this', 'None, thanks'], true, false);

  form.addTextItem()
      .setTitle("Email (only if you ticked an option above). I'll use it only to arrange that and will delete it afterwards.")
      .setValidation(FormApp.createTextValidation().requireTextIsEmail().build())
      .setRequired(false);

  // ---- Section 5: founder only ------------------------------------------
  form.addPageBreakItem()
      .setTitle('Interviewer use only, please leave blank')
      .setHelpText("If you're filling this in yourself, just press Submit.");

  form.addParagraphTextItem()
      .setTitle('Verbatim quotes')
      .setHelpText('In "quotation marks"; no health values, no usernames.');
  cb(form, 'Evidence seen',
     ['AI chat thread', 'Export file or spreadsheet', 'Script or MCP setup',
      'App screen showing the wrong number', 'Subscription or receipt', 'Nothing shown'],
     false, false);
  form.addTextItem().setTitle('What the evidence showed (one line)');
  form.addParagraphTextItem().setTitle('My interpretation (kept separate from quotes)');
  mc(form, 'Qualifies as persona B?', ['Yes', 'No', 'Unsure'], false);
  form.addTextItem().setTitle('If unsure, why?');

  Logger.log('Edit: ' + form.getEditUrl());
  Logger.log('Share: ' + form.getPublishedUrl());
  Logger.log('Now turn on "Shuffle option order" for:\n- ' + SHUFFLE_BY_HAND.join('\n- '));
}

// ---- helpers --------------------------------------------------------------
function mc(form, title, choices, required, other) {
  const item = form.addMultipleChoiceItem().setTitle(title)
      .setChoiceValues(choices).setRequired(required);
  if (other) item.showOtherOption(true);
  return item;
}
function cb(form, title, choices, required, other) {
  const item = form.addCheckboxItem().setTitle(title)
      .setChoiceValues(choices).setRequired(required);
  if (other) item.showOtherOption(true);
  return item;
}
function para(form, title, required) {
  return form.addParagraphTextItem().setTitle(title)
      .setHelpText(NO_HEALTH_HINT).setRequired(required);
}
