export interface WritingGuide {
  id: string;
  form: number;
  title: string;
  examTag?: string;
  purpose: string;
  structure: string[];
  usefulLanguage: string[];
  checklist: string[];
  prompt: string;
}

export interface SpeakingPrompt {
  id: string;
  form: number;
  title: string;
  question: string;
  followUps: string[];
  tip: string;
}

export const WRITING_GUIDES: WritingGuide[] = [
  // Form 1
  {
    id: 'w1-1', form: 1, title: 'Personal profile',
    purpose: 'Introduce yourself: name, age, family, hobbies, skills and ambitions.',
    structure: ['Greeting and name', 'Where you live and family', 'Hobbies and abilities (present simple)', 'Your goal or dream'],
    usefulLanguage: ['My name is…', 'I live in…', 'I enjoy… / I can…', 'I would like to…'],
    checklist: ['Present simple with -s for he/she', 'Correct a / an', 'At least 60 words', 'Capital letters and full stops'],
    prompt: 'Write a short profile of yourself for a new school class bulletin. Include your hobbies, one skill and what you want to learn this year.',
  },
  {
    id: 'w1-2', form: 1, title: 'A weather recount',
    purpose: 'Retell a past event in order, using past simple and past continuous.',
    structure: ['When and where it happened', 'What was happening (background)', 'What happened next', 'How you felt / the result'],
    usefulLanguage: ['It was raining when…', 'While we were…, …', 'Suddenly, …', 'Fortunately, …'],
    checklist: ['Past simple for main events', 'Past continuous for background', 'Time words (yesterday, then, after that)', 'Sequenced paragraphs'],
    prompt: 'Write about a heavy storm or memorable rainy day you experienced. Describe what you were doing when it started and what happened afterwards.',
  },
  {
    id: 'w1-3', form: 1, title: 'Short book review',
    purpose: 'Give a simple opinion about a story you have read.',
    structure: ['Title, author and genre', 'What the story is about (past simple)', 'What you liked / disliked', 'Recommendation'],
    usefulLanguage: ['The story is about…', 'My favourite character is…', 'I liked it because…', 'I recommend it to…'],
    checklist: ['Correct genre vocabulary (adventure, comic, detective)', 'Past simple for plot', 'Clear opinion with a reason', 'Friendly closing sentence'],
    prompt: 'Write a short review of a book or story you enjoyed. Say what genre it is, what happens and why you would recommend it to a friend.',
  },
  // Form 2
  {
    id: 'w2-1', form: 2, title: 'Letter of advice',
    purpose: 'Respond to a friend’s problem with clear, polite suggestions.',
    structure: ['Sympathetic opening', 'Restate the problem briefly', '2–3 suggestions (should / must)', 'Encouraging closing'],
    usefulLanguage: ['I’m sorry to hear that…', 'You should…', 'You mustn’t…', 'Why don’t you…?', 'Take care!'],
    checklist: ['Should / shouldn’t and must / mustn’t used correctly', 'Friendly tone', 'All points answered', 'Appropriate greeting and closing'],
    prompt: 'Your friend is always tired and stressed before exams. Write a letter giving advice on sleep, food and study habits.',
  },
  {
    id: 'w2-2', form: 2, title: 'Travel journal',
    purpose: 'Describe a journey or place you have visited using the present perfect and past simple.',
    structure: ['Where you went and with whom', 'What you have seen / done', 'One specific moment (past simple)', 'Your feelings and souvenir'],
    usefulLanguage: ['I have visited…', 'I’ve never been to… before', 'On the first day, we…', 'It was an amazing trip!'],
    checklist: ['Present perfect for general experiences', 'Past simple for specific finished moments', 'Transport and movement vocabulary', 'Clear time order'],
    prompt: 'Write a journal entry about a trip in Malaysia (e.g. Langkawi, Cameron Highlands or a town near you). Include transport, activities and one memory.',
  },
  {
    id: 'w2-3', form: 2, title: 'Short article: money habits',
    purpose: 'Inform classmates about saving and spending wisely.',
    structure: ['Catchy title', 'Opening: why it matters', 'Practical tips (be going to / will)', 'Short conclusion'],
    usefulLanguage: ['It is important to…', 'I’m going to save…', 'When you get pocket money, …', 'To summarise, …'],
    checklist: ['Correct be going to vs will', 'when + present simple', 'Money vocabulary (save, earn, borrow, lend)', 'Title and clear headings'],
    prompt: 'Write a short article for your school magazine on how Form 2 students can manage their pocket money.',
  },
  // Form 3
  {
    id: 'w3-1', form: 3, title: 'Process description',
    purpose: 'Explain how something is made or done using the passive voice and sequence words.',
    structure: ['What the process is', 'Step 1 (materials collected)', 'Step 2–4 (first, next, then, finally)', 'Final result / benefit'],
    usefulLanguage: ['First, … is collected.', 'Next, it is washed and…', 'Then, the mixture is…', 'Finally, it is ready to…'],
    checklist: ['Passive voice in the correct tense', 'Sequence words', 'No personal "I" in a formal process', 'Precise material and action verbs'],
    prompt: 'Describe how recycled paper is made, or how a simple local snack (e.g. nasi lemak or roti canai) is prepared, using the passive voice.',
  },
  {
    id: 'w3-2', form: 3, title: 'Review of a product or place',
    purpose: 'Describe and evaluate something, giving a clear opinion.',
    structure: ['Name and brief description', 'Strengths (with examples)', 'Weaknesses / suggestions', 'Overall recommendation'],
    usefulLanguage: ['In my opinion,…', 'The main advantage is…', 'However,…', 'I would recommend it because…'],
    checklist: ['Articles (a/an/the) accurate', 'Comparatives for comparison', 'Opinion supported by reasons', 'Balanced closing'],
    prompt: 'Write a review of a café, a school facility or a gadget you use. Describe it, compare it with another option and say whether you recommend it.',
  },
  {
    id: 'w3-3', form: 3, title: 'Opinion paragraph / letter',
    purpose: 'State a viewpoint and support it with reasons and examples.',
    structure: ['Clear opinion', 'Reason 1 + example', 'Reason 2 + example', 'Conclusion / recommendation'],
    usefulLanguage: ['In my opinion,…', 'In addition,…', 'For example,…', 'It makes me feel…', 'To summarise,…'],
    checklist: ['Opinion stated clearly', 'Connecting words used', 'Agreement phrases if responding to someone', 'Formal or semi-formal register consistent'],
    prompt: 'Should students be allowed to bring smartphones to school? Write a letter to your school newspaper giving your opinion and two reasons.',
  },
  // Form 4
  {
    id: 'w4-1', form: 4, title: 'For-and-against essay',
    purpose: 'Discuss both sides of an issue and give a balanced conclusion.',
    structure: ['Introduction: introduce the issue (no opinion yet)', 'Body 1: arguments for + example', 'Body 2: arguments against + example', 'Conclusion: your balanced judgement'],
    usefulLanguage: ['On the one hand,…', 'On the other hand,…', 'Although…, …', 'Despite…, …', 'As a result,…'],
    checklist: ['Both sides covered fairly', 'Contrast and cause/effect linkers', 'Second conditional where appropriate', 'No "I" in a formal essay, except in the conclusion if allowed'],
    prompt: 'Discuss the advantages and disadvantages of online learning for secondary students. Give reasons and examples, then state your conclusion.',
  },
  {
    id: 'w4-2', form: 4, title: 'Recount with memories',
    purpose: 'Narrate a meaningful past experience using used to, would and narrative tenses.',
    structure: ['Setting: when and where', 'Past habits / background (used to, would)', 'Main event (past simple + past continuous)', 'Reflection / regret (I wish…)'],
    usefulLanguage: ['I used to…', 'We would… every weekend.', 'While I was…, …', 'I wish I had… / I wish I were…'],
    checklist: ['used to for past states, would for repeated actions', 'Past perfect for earlier events', 'Clear chronology', 'Personal reflection at the end'],
    prompt: 'Write about a childhood memory you still remember clearly. Describe what life was like then, what happened and what you wish you could do again.',
  },
  {
    id: 'w4-3', form: 4, title: 'Argumentative letter',
    purpose: 'Persuade a decision-maker to take action on a community issue.',
    structure: ['Formal greeting and purpose', 'Issue with evidence / example', 'Proposed solution + expected effect', 'Polite call to action and closing'],
    usefulLanguage: ['I am writing to express my concern about…', 'As a result of…', 'Therefore, I urge…', 'Would you mind considering…?'],
    checklist: ['Formal register (no slang)', 'Cause and effect connectors', 'Indirect questions if asking for information', 'Correct salutation and sign-off'],
    prompt: 'Write a letter to your school principal suggesting practical ways to reduce litter and food waste in the canteen.',
  },
  // Form 5 — SPM 1119 style
  {
    id: 'w5-1', form: 5, title: 'Message / Email to a friend',
    examTag: 'SPM Paper 2 · Part 1 style (~60–80 words)',
    purpose: 'Write a short, friendly message covering three bullet points clearly.',
    structure: ['Appropriate greeting', 'Message point 1 (e.g. apology / news)', 'Message point 2 (reason / detail)', 'Message point 3 (suggestion / action)', 'Friendly closing + your name'],
    usefulLanguage: ['Hi…,', 'I’m sorry to hear…', 'By the way,…', 'Let me know if…', 'Take care, / Best wishes,'],
    checklist: ['All 3 bullet points covered', 'Friendlier, semi-formal tone', 'Message / email format (no postal address)', 'Word limit and accurate punctuation'],
    prompt: 'Your friend missed school because of illness and is worried about the upcoming English test. Write a message offering help, suggesting ways to revise and wishing them well.',
  },
  {
    id: 'w5-2', form: 5, title: 'Report from survey data',
    examTag: 'SPM Paper 2 · Part 2 style (~120–150 words)',
    purpose: 'Report findings from a chart or survey and explain possible causes/effects.',
    structure: ['Title and purpose of the survey', 'Overview of the main trend', 'Key figures / comparisons', 'Possible reasons or effects', 'Brief recommendation'],
    usefulLanguage: ['The survey was conducted among…', 'According to the chart,…', 'The majority of students…', 'This may be due to…', 'As a result,…'],
    checklist: ['Accurate figures and comparisons', 'Passive / impersonal structures (It is reported that…)', 'Cause and effect language (led to, caused)', 'Formal, objective tone'],
    prompt: 'A survey of 200 Form 5 students found reading habits: 45% read daily, 30% read weekly, 20% only before exams, 5% never. Write a report describing the findings and suggesting how to encourage reading.',
  },
  {
    id: 'w5-3', form: 5, title: 'For-and-against essay',
    examTag: 'SPM Paper 2 · Part 3 style (~250–350 words)',
    purpose: 'Present a balanced argument on a contemporary issue with clear cohesion.',
    structure: ['Introduction: paraphrase the issue', 'Body 1: arguments for + example', 'Body 2: arguments against + example', 'Conclusion: reasoned judgement'],
    usefulLanguage: ['It is often argued that…', 'Admittedly,…', 'However, on the other hand,…', 'Furthermore,…', 'In conclusion, …'],
    checklist: ['Thesis and topic sentences in each paragraph', 'Cohesive devices (however, therefore, moreover)', 'Third / mixed conditionals where relevant', 'Wide vocabulary and accurate collocations', 'Neat, legible handwriting / clear typing'],
    prompt: 'Some people believe artificial intelligence will harm students’ learning, while others think it improves education. Discuss both views and give your own opinion.',
  },
];

export const SPEAKING_PROMPTS: SpeakingPrompt[] = [
  { id: 's1-1', form: 1, title: 'Hobbies & free time', question: 'What do you like doing after school, and why?', followUps: ['How often do you do it?', 'Who do you do it with?'], tip: 'Use present simple + time words: I usually play… every weekend.' },
  { id: 's1-2', form: 1, title: 'A memorable day', question: 'Tell your partner about a fun day you had last month.', followUps: ['What happened first?', 'How did you feel?'], tip: 'Use past simple and was / were.' },
  { id: 's1-3', form: 1, title: 'Favourite story', question: 'What is your favourite book, comic or film?', followUps: ['Who is your favourite character?', 'Would you recommend it?'], tip: 'Use genre words: adventure, detective, science fiction.' },
  { id: 's2-1', form: 2, title: 'Pocket money', question: 'How do you spend your pocket money?', followUps: ['Do you save any of it?', 'What are you going to buy next month?'], tip: 'Use be going to and money verbs: save, spend, borrow, lend.' },
  { id: 's2-2', form: 2, title: 'Travel experiences', question: 'Have you ever been to another state in Malaysia?', followUps: ['What have you seen there?', 'How long have you lived in your town?'], tip: 'Use present perfect + for / since.' },
  { id: 's2-3', form: 2, title: 'Health advice', question: 'What should students do to stay healthy during exam season?', followUps: ['What mustn’t they do?', 'Who do they ask for help?'], tip: 'Use should / shouldn’t and must / mustn’t.' },
  { id: 's3-1', form: 3, title: 'Experiences', question: 'What is the most interesting thing you have ever done?', followUps: ['When did you do it?', 'Have you done it again?'], tip: 'Switch from present perfect (general) to past simple (specific time).' },
  { id: 's3-2', form: 3, title: 'How things work', question: 'Explain how a simple everyday process works (e.g. recycling or making tea).', followUps: ['What materials are used?', 'Why is it useful?'], tip: 'Use sequence words and the passive: First, … is…' },
  { id: 's3-3', form: 3, title: 'Opinions', question: 'Do you agree that students should have a part-time job?', followUps: ['Why do you think so?', 'What does your friend think?'], tip: 'Use In my opinion…, I agree / So do I, In addition…' },
  { id: 's4-1', form: 4, title: 'Imagine the future', question: 'What would you do if you could invent one thing for your school?', followUps: ['How would it help?', 'What if it broke?'], tip: 'Second conditional: If I could…, I would…' },
  { id: 's4-2', form: 4, title: 'Then and now', question: 'How has your neighbourhood changed since you were young?', followUps: ['What did you used to do there?', 'Do you prefer it now or before?'], tip: 'Use used to / would for past habits and although / however for contrast.' },
  { id: 's4-3', form: 4, title: 'Community problem', question: 'What is one problem in your community, and how could it be solved?', followUps: ['What caused it?', 'What will happen if nothing is done?'], tip: 'Use cause/effect linkers and first conditional.' },
  { id: 's5-1', form: 5, title: 'SPM Paper 3 · Personal response', question: 'What do you enjoy most about studying English, and how has it helped you?', followUps: ['Which skill is strongest for you?', 'What do you still find difficult?'], tip: 'Give reasons and examples; avoid one-word answers.' },
  { id: 's5-2', form: 5, title: 'SPM Paper 3 · Issue discussion', question: 'Should schools reduce the use of smartphones on campus?', followUps: ['What are the benefits of allowing them?', 'What compromise would you suggest?'], tip: 'Use contrast linkers (although, however, on the other hand) and polite disagreement.' },
  { id: 's5-3', form: 5, title: 'Literature in Action · Poetry', question: 'Describe a feeling or message from a poem you have studied. Which words or images made you feel that way?', followUps: ['How does the poet show the theme?', 'Does it remind you of real life?'], tip: 'Refer to specific lines / imagery and explain their effect.' },
];

export const LISTENING_TIPS: Record<number, string[]> = {
  1: ['Listen for key words: time, place, names and likes/dislikes.', 'Do not panic if you miss one word — focus on the next sentence.', 'Check whether the verb is present (habit) or -ing (now).'],
  2: ['Before listening, read the questions and underline keywords.', 'Listen for for + duration vs since + starting point.', 'Notice contrast words like but and however — answers often follow them.'],
  3: ['For process/listening tasks, note sequence words: first, next, finally.', 'Listen for passive structures ("is made from…", "was built in…").', 'Watch for paraphrases: "cost" = "price", "fix" = "repair".'],
  4: ['Identify the speaker’s attitude: pleased, worried, doubtful.', 'Listen for conditionals ("if I had…", "unless…").', 'In note-completion, check spelling and singular/plural.'],
  5: ['SPM Paper 4: read the questions first and predict the answer type (number, name, place).', 'Listen for paraphrases rather than identical words.', 'In matching tasks, eliminate options as you hear each speaker.', 'Check plural -s and spelling in the final transfer of answers.'],
};

export const getWritingGuides = (form: number) => WRITING_GUIDES.filter((g) => g.form === form);
export const getSpeakingPrompts = (form: number) => SPEAKING_PROMPTS.filter((s) => s.form === form);
export const getListeningTips = (form: number) => LISTENING_TIPS[form] ?? LISTENING_TIPS[1];
