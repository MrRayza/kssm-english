export type Theme =
  | 'People and Culture'
  | 'Health and Environment'
  | 'Science and Technology'
  | 'Consumerism and Financial Awareness'
  | 'Exam Skills';

export interface LessonNote {
  title: string;
  rule: string;
  examples: string[];
  tip?: string;
  bmHint?: string;
}

export interface Unit {
  id: string;
  title: string;
  theme: Theme;
  grammar: string[];
  vocabulary: string[];
  skills: string[];
  textTypes: string[];
  literature?: string;
  notes: LessonNote[];
}

export interface FormData {
  form: number;
  cefr: string;
  cefrLabel: string;
  stage: string;
  overview: string;
  examFocus: string;
  extraGrammar: string[];
  functions: string[];
  literatureFocus?: string;
  units: Unit[];
}

export const THEMES: Theme[] = [
  'People and Culture',
  'Health and Environment',
  'Science and Technology',
  'Consumerism and Financial Awareness',
  'Exam Skills',
];

export const THEME_COLORS: Record<Theme, string> = {
  'People and Culture': '#C8102E',
  'Health and Environment': '#0E8A7D',
  'Science and Technology': '#2B5EA7',
  'Consumerism and Financial Awareness': '#D98A00',
  'Exam Skills': '#6B4E9B',
};

export const SYLLABUS: FormData[] = [
  {
    form: 1,
    cefr: 'A2 Mid',
    cefrLabel: 'Revise A2',
    stage: 'Lower Secondary',
    overview:
      'Build confidence with everyday English: talking about yourself, past events, weather, nature and simple predictions. Grammar is taught as "Language Awareness" integrated with the four skills and Literature in Action.',
    examFocus: 'School-based assessment (PBS) · short messages, descriptions, recounts and simple reviews',
    extraGrammar: [
      'Indirect questions with present and past tenses (Do you know what…? / Can you tell me…?)',
      'Modal verbs for rules and obligations (must, mustn’t, should, shouldn’t)',
      'Modal verbs for advice (can, could, should, shouldn’t, might)',
      'Defining relative clauses (who, which, that)',
      'Infinitive of purpose (She went to the shops to buy a new bag.)',
    ],
    functions: [
      'Talking about likes, dislikes and abilities',
      'Describing past events and experiences',
      'Making simple comparisons',
      'Giving simple advice and reasons',
    ],
    units: [
      {
        id: 'f1-u1',
        title: 'What do you like?',
        theme: 'People and Culture',
        grammar: ['Present simple', 'Present continuous', 'Time words (always, often, now, at the moment)'],
        vocabulary: ['Free-time activities', 'Skills and abilities'],
        skills: ['Listening: likes and dislikes', 'Speaking: hobbies', 'Reading: a personal profile', 'Writing: about yourself'],
        textTypes: ['Personal profile', 'Short message'],
        notes: [
          {
            title: 'Present simple — habits and facts',
            rule: 'Use the base verb for I / you / we / they. Add -s / -es for he / she / it. Use do / does for questions and negatives.',
            examples: [
              'I live in Penang and I play volleyball every Saturday.',
              'She watches films after school. / She doesn’t play rugby.',
              'Do you chat online? — Yes, I do. / Does he like singing? — No, he doesn’t.',
            ],
            tip: 'Remember the -s with he / she / it: He go✗ → He goes✓.',
            bmHint: 'Kegunaan tetap / kebiasaan (every day, once a week, usually).',
          },
          {
            title: 'Present continuous — happening now',
            rule: 'am / is / are + verb-ing. Use for actions happening at the moment or around now.',
            examples: [
              'I’m listening to music at the moment.',
              'They aren’t doing their homework now.',
              'Is she dancing? — Yes, she is.',
            ],
            tip: 'Stative verbs (like, know, believe) are usually not used in -ing: I like✓, I’m liking✗.',
            bmHint: 'Sedang berlaku sekarang (now, at the moment, today).',
          },
          {
            title: 'Time words',
            rule: 'Put frequency words (always, often, usually, never) before the main verb, but after be. Time phrases like every day or once a week usually go at the end.',
            examples: ['He is always late.', 'We go to the gym twice a week.', 'I’m reading a comic tonight.'],
          },
        ],
      },
      {
        id: 'f1-u2',
        title: 'Fact or fiction?',
        theme: 'People and Culture',
        grammar: ['Past simple', 'was / were', 'could / couldn’t'],
        vocabulary: ['Genres of literature', 'Professions'],
        skills: ['Listening: a story extract', 'Speaking: favourite books', 'Reading: an autobiography', 'Writing: a short book review'],
        textTypes: ['Book review', 'Biography'],
        notes: [
          {
            title: 'Past simple — finished actions in the past',
            rule: 'Regular verbs add -ed; irregular verbs change form (read → read, go → went). Use did / didn’t + base verb for questions and negatives.',
            examples: [
              'I read an adventure story in class yesterday.',
              'They didn’t enjoy the film adaptation.',
              'Did you like the main character? — Yes, I did.',
            ],
            tip: 'After did / didn’t, always use the base verb: Didn’t she went✗ → Didn’t she go✓.',
            bmHint: 'Peristiwa yang sudah berlaku dan tamat (yesterday, last week, in 2020).',
          },
          {
            title: 'was / were',
            rule: 'Past tense of be: I / he / she / it → was; you / we / they → were. Negatives: wasn’t / weren’t.',
            examples: ['He was an explorer.', 'The events weren’t free.', 'Were you at the show? — No, I wasn’t.'],
          },
          {
            title: 'could / couldn’t — past ability',
            rule: 'could + base verb shows what someone was able to do in the past. Use couldn’t for negative.',
            examples: ['You could visit many places.', 'We couldn’t see the stage.', 'Could they perform? — Yes, they could.'],
          },
        ],
      },
      {
        id: 'f1-u3',
        title: 'Wild weather',
        theme: 'Health and Environment',
        grammar: ['Past continuous', 'Past simple + past continuous (when / while)', 'Adjectives and adverbs'],
        vocabulary: ['Weather', 'Natural disasters'],
        skills: ['Listening: a weather warning', 'Speaking: staying safe', 'Reading: a news report', 'Writing: a recount'],
        textTypes: ['News report', 'Recount'],
        notes: [
          {
            title: 'Past continuous — an action in progress',
            rule: 'was / were + verb-ing. Describe what was happening at a specific time in the past.',
            examples: ['I was talking with friends at 5 p.m.', 'It wasn’t raining when we left.', 'Was it snowing? — Yes, it was.'],
          },
          {
            title: 'Past simple + past continuous',
            rule: 'Use past continuous for the longer background action and past simple for the shorter interrupting action. Use when + past simple, while + past continuous.',
            examples: [
              'His mum was cooking dinner when she heard a shout.',
              'While we were walking home, the storm started.',
            ],
            tip: 'While + -ing action; when + sudden event.',
          },
          {
            title: 'Adjectives describe nouns; adverbs describe verbs',
            rule: 'Adjective: It’s cold. / a heavy storm. Adverb: Dress warmly. / It’s raining hard.',
            examples: ['It’s foggy today, so drive carefully.', 'She speaks English well.', 'The wind is strong.'],
            tip: 'Careful (adjective) vs carefully (adverb): Be careful → Drive carefully.',
            bmHint: 'Adjektif = sifat; adverb = cara melakukan sesuatu (-ly).',
          },
        ],
      },
      {
        id: 'f1-u4',
        title: 'Life on Earth',
        theme: 'Health and Environment',
        grammar: ['Comparatives and superlatives', 'a / an / some / any', 'Countable & uncountable nouns', 'much / many / a lot of'],
        vocabulary: ['Geography and landscape', 'Animals'],
        skills: ['Listening: animal facts', 'Speaking: places in Malaysia', 'Reading: a factsheet', 'Writing: a comparison'],
        textTypes: ['Factsheet', 'Comparison paragraph'],
        notes: [
          {
            title: 'Comparatives and superlatives',
            rule: 'Short adjectives: -er / the -est (faster, the fastest). Long adjectives: more / the most. Irregular: good → better → the best; bad → worse → the worst.',
            examples: ['A turtle is slower than a cheetah.', 'Mount Kinabalu is one of the highest mountains in Malaysia.', 'This beach is more beautiful than that one.'],
          },
          {
            title: 'a / an / some / any',
            rule: 'a / an + singular countable noun (an before a vowel sound). some in affirmative sentences; any in questions and negatives.',
            examples: ['He climbed a mountain.', 'There’s an elephant.', 'There are some great beaches.', 'There aren’t any owls here.'],
          },
          {
            title: 'much / many / a lot of',
            rule: 'much + uncountable nouns; many + plural countable nouns; a lot of works with both (mostly affirmative).',
            examples: ['How many people were there?', 'There isn’t much rain in summer.', 'We had a lot of time to explore.'],
          },
        ],
      },
      {
        id: 'f1-u5',
        title: 'Let’s experiment',
        theme: 'Science and Technology',
        grammar: ['will / won’t for predictions', 'First conditional'],
        vocabulary: ['Science', 'Science in the classroom'],
        skills: ['Listening: a science lesson', 'Speaking: future inventions', 'Reading: an experiment report', 'Writing: predictions'],
        textTypes: ['Experiment report', 'Prediction paragraph'],
        notes: [
          {
            title: 'will / won’t — predictions and future facts',
            rule: 'will + base verb. Use will for predictions, promises and spontaneous decisions. Negative: won’t.',
            examples: ['Robots will work for humans.', 'Learning a second language won’t be easy.', 'Will humans be able to fly? — Yes, they will.'],
          },
          {
            title: 'First conditional — real possible results',
            rule: 'If + present simple, will + base verb. The if-clause can come first (use a comma) or second (no comma).',
            examples: [
              'If scientists continue to experiment, they will find cures for more diseases.',
              'We will see bubbles if we mix these chemicals.',
            ],
            tip: 'Do not use will inside the if-clause: If it will rain✗ → If it rains✓.',
            bmHint: 'Syarat yang mungkin berlaku pada masa depan (jika…, maka akan…).',
          },
        ],
      },
    ],
  },
  {
    form: 2,
    cefr: 'A2 High',
    cefrLabel: 'A2 High',
    stage: 'Lower Secondary',
    overview:
      'Extend your range: talk about plans, travel and health, use the present perfect for life experiences, and give advice using modals.',
    examFocus: 'School-based assessment · letters of advice, travel journals, short articles and interviews',
    extraGrammar: [
      'Growing range of quantifiers: all, both, any, a few, a lot (of), (too) much, (too) many',
      'Adjectives ending in -ed / -ing (bored / boring, interested / interesting)',
      'Comparative and superlative adjectives',
      'Countable and uncountable nouns',
      'Modal verbs for rules and obligation in past and present (must, mustn’t, have to, had to, didn’t have to)',
      'Question tags to show interest / request clarification (…, isn’t it? / …, didn’t you?)',
      'Passive voice (present and past simple)',
      'Infinitive of purpose (She went to the shops to buy a new bag for school.)',
    ],
    functions: [
      'Making plans and offers (be going to, would like to)',
      'Talking about experiences (present perfect)',
      'Giving advice and warnings (should, must, mustn’t)',
      'Checking information with question tags',
    ],
    units: [
      {
        id: 'f2-u6',
        title: 'Money',
        theme: 'Consumerism and Financial Awareness',
        grammar: ['be going to for plans', 'Time expression + will / when + will', 'would like + infinitive'],
        vocabulary: ['Jobs and chores', 'Money and shopping'],
        skills: ['Listening: pocket money habits', 'Speaking: saving and spending', 'Reading: a shopping advert', 'Writing: a diary entry'],
        textTypes: ['Diary entry', 'Short letter'],
        notes: [
          {
            title: 'be going to — plans and intentions',
            rule: 'am / is / are + going to + base verb. Use for plans already decided before the moment of speaking.',
            examples: ['I’m going to buy a magazine with my pocket money.', 'We aren’t going to go on holiday this year.', 'Are you going to save up? — Yes, I am.'],
          },
          {
            title: 'will with time expressions; when + present simple',
            rule: 'Use will for predictions and decisions about the future: tomorrow, next week, soon. In time clauses with when, use present simple, not will.',
            examples: ['I’ll see you tomorrow.', 'When I go on holiday, I’ll buy some souvenirs.'],
            tip: 'When I will go✗ → When I go✓ (after when / before / until, use present simple).',
          },
          {
            title: 'would like + to-infinitive',
            rule: 'Polite way to express wants: would like to + base verb. Short form: I’d like to…',
            examples: ['I’d like to visit Canada.', 'Jess wouldn’t like to babysit.', 'Would you like to go shopping? — Yes, I would.'],
          },
        ],
      },
      {
        id: 'f2-u7',
        title: 'Journeys',
        theme: 'People and Culture',
        grammar: ['Present simple (have / has + past participle)', 'ever / never'],
        vocabulary: ['Transport', 'Verbs of movement (1)'],
        skills: ['Listening: travel announcements', 'Speaking: a memorable trip', 'Reading: a travel journal', 'Writing: a postcard'],
        textTypes: ['Travel journal', 'Postcard'],
        notes: [
          {
            title: 'Present simple — experiences up to now',
            rule: 'have / has + past participle. Use for past experiences without a specific finished time, and with ever / never / already / yet.',
            examples: [
              'I’ve seen lots of monuments.',
              'She’s visited interesting places.',
              'Have you ever flown by helicopter? — No, I haven’t.',
            ],
            tip: 'Use past simple when you say WHEN: I went to KL last year✓ (not I’ve gone last year✗).',
            bmHint: 'Pengalaman yang berlaku pada bila-bila masa sebelum sekarang, tanpa masa tertentu.',
          },
        ],
      },
      {
        id: 'f2-u8',
        title: 'Good luck, bad luck',
        theme: 'People and Culture',
        grammar: ['Present simple + for / since'],
        vocabulary: ['Sport and competitions', 'Verbs of movement (2)'],
        skills: ['Listening: a match commentary', 'Speaking: sports and teamwork', 'Reading: an interview with an athlete', 'Writing: a short article'],
        textTypes: ['Interview', 'Short article'],
        notes: [
          {
            title: 'for vs since with the present simple',
            rule: 'for + length of time (two years, a long time); since + starting point (2002, Monday, I was 13).',
            examples: ['I’ve been a supporter for two years.', 'I’ve been a supporter since 2002.', 'He has played football since he was 13.'],
            tip: 'for = tempoh; since = titik permulaan.',
          },
        ],
      },
      {
        id: 'f2-u9',
        title: 'Take care',
        theme: 'Health and Environment',
        grammar: ['Tense review', 'should / shouldn’t', 'must / mustn’t'],
        vocabulary: ['Personal issues', 'Health problems'],
        skills: ['Listening: health advice', 'Speaking: problems and solutions', 'Reading: an advice column', 'Writing: a letter of advice'],
        textTypes: ['Letter of advice', 'Email'],
        notes: [
          {
            title: 'should / shouldn’t — advice',
            rule: 'should + base verb for recommendations. Questions: Should I…?',
            examples: ['You should go to the doctor if you feel ill.', 'You shouldn’t forget to eat fruit and vegetables.', 'Should you tell an adult? — Yes, you should.'],
          },
          {
            title: 'must / mustn’t — strong obligation vs prohibition',
            rule: 'must = you have to do it; mustn’t = you are not allowed to do it. Note: don’t have to = not necessary (different from mustn’t!).',
            examples: ['He must go to the hospital if his condition gets serious.', 'You mustn’t react to a bully’s behaviour.', 'Must I tell my teacher? — Yes, you must.'],
            tip: 'Mustn’t = dilarang; don’t have to = tidak perlu.',
          },
        ],
      },
    ],
  },
  {
    form: 3,
    cefr: 'B1 Low',
    cefrLabel: 'B1 Low',
    stage: 'Lower Secondary',
    overview:
      'Move into B1: describe experiences and ongoing actions, explain processes in the passive, write clearer descriptions, and express opinions with supporting reasons.',
    examFocus: 'School-based assessment · articles, reviews, process descriptions, formal letters and opinion paragraphs',
    extraGrammar: [
      'Word formation from root words (happy → happiness, care → careful / careless)',
      'Comparative and superlative adjectives (recycled)',
      'Modals for rules and obligation in past and present (must, have to, had to, didn’t have to)',
      'Question tags to check information / make conversation',
      'Present simple and present continuous (always with present continuous for annoyance)',
      'Past simple vs. past continuous',
      'Passive voice (present and past simple) — recycled',
    ],
    functions: [
      'Modals for prediction and possibility (might, may, will, probably)',
      'Modals for permission / prohibition in present and past (can, be allowed to, could, was able to)',
      'Showing agreement: So do I / Neither (Nor) do I',
      'Phrases to show opinion (in my opinion) and mood (it makes me feel…)',
      'Connecting words: in addition, first / next / finally, to summarise',
    ],
    units: [
      {
        id: 'f3-u1',
        title: 'Experiences & achievements',
        theme: 'People and Culture',
        grammar: ['Present simple: just, already, yet', 'Present simple: for / since', 'Present simple vs past simple'],
        vocabulary: ['Life experiences', 'Achievements'],
        skills: ['Listening: an interview', 'Speaking: things you have done', 'Reading: a biography', 'Writing: an email about news'],
        textTypes: ['Biography', 'Email'],
        notes: [
          {
            title: 'just / already / yet',
            rule: 'just = very recently (before past participle); already = sooner than expected; yet = up to now, used in questions and negatives at the end.',
            examples: ['I’ve just finished my homework.', 'She has already left for school.', 'Have you seen the new film yet? — Not yet.'],
          },
          {
            title: 'Present simple vs past simple',
            rule: 'Present perfect connects past to now (no finished time). Past simple is for a finished time in the past (yesterday, last year, in 2019).',
            examples: ['I’ve visited Singapore three times.', 'I visited Singapore last December.'],
            tip: 'Never combine present perfect with a finished time: I’ve visited last year✗.',
          },
        ],
      },
      {
        id: 'f3-u2',
        title: 'How things are changing',
        theme: 'Science and Technology',
        grammar: ['Present perfect continuous', 'Present perfect continuous vs simple', 'Future forms (present simple, present continuous, going to, will)'],
        vocabulary: ['Technology trends', 'Change and progress'],
        skills: ['Listening: a tech podcast', 'Speaking: future gadgets', 'Reading: an online article', 'Writing: a prediction paragraph'],
        textTypes: ['Online article', 'Prediction'],
        notes: [
          {
            title: 'Present perfect continuous',
            rule: 'have / has + been + verb-ing. Emphasises the duration or ongoing activity that started in the past and continues now.',
            examples: ['They have been developing this app for two years.', 'I’ve been studying English since Form 1.'],
          },
          {
            title: 'Continuous vs simple',
            rule: 'Use continuous for the activity / duration; use simple for the result or how many times it is completed.',
            examples: ['She has been reading all afternoon. (activity)', 'She has read three chapters. (result)'],
          },
          {
            title: 'Future forms',
            rule: 'will = prediction / spontaneous decision; be going to = plan / evidence now; present continuous = fixed arrangement; present simple = timetable / schedule.',
            examples: ['The workshop starts at 9 a.m. tomorrow.', 'We’re meeting the robotics club on Friday.', 'I think solar power will become cheaper.'],
          },
        ],
      },
      {
        id: 'f3-u3',
        title: 'How it is made',
        theme: 'Health and Environment',
        grammar: ['Passive voice: present simple, past simple, present continuous, present perfect'],
        vocabulary: ['Processes', 'Materials', 'Environment'],
        skills: ['Listening: process instructions', 'Speaking: recycling steps', 'Reading: an information leaflet', 'Writing: a process description'],
        textTypes: ['Instructions', 'Process description'],
        notes: [
          {
            title: 'Passive voice — focus on the action, not the doer',
            rule: 'be (in the right tense) + past participle. Object of the active sentence becomes the subject. Add "by + agent" only when useful.',
            examples: [
              'Present simple: The bins are emptied every day.',
              'Past simple: The old building was demolished last year.',
              'Present continuous: The road is being repaired now.',
              'Present perfect: The river has been cleaned up.',
            ],
            tip: 'Only transitive verbs (with an object) can be passive: happen✗ (no passive), build✓.',
            bmHint: 'Fokus kepada benda/peristiwa, bukan siapa yang buat ("dibuat", "dibaiki").',
          },
        ],
      },
      {
        id: 'f3-u4',
        title: 'Describing things precisely',
        theme: 'Consumerism and Financial Awareness',
        grammar: ['Articles (a / an / the / zero)', 'Adverbs of manner and comparison', 'Indefinite pronouns'],
        vocabulary: ['Shopping', 'Products and services'],
        skills: ['Listening: a product review', 'Speaking: comparing products', 'Reading: an advertisement', 'Writing: a review'],
        textTypes: ['Review', 'Advertisement'],
        notes: [
          {
            title: 'Articles',
            rule: 'a / an for one non-specific singular countable noun; the for a specific or already-mentioned noun; zero article for plural / uncountable nouns in general.',
            examples: ['I bought a jacket. The jacket is waterproof.', 'Water is important.', 'The water in this bottle is cold.'],
          },
          {
            title: 'Indefinite pronouns',
            rule: 'everyone / someone / no one for people; everything / something / nothing for things; anywhere / somewhere / nowhere for places. Use singular verbs with -one / -thing.',
            examples: ['Everyone is welcome.', 'I didn’t buy anything.', 'There is nowhere to sit.'],
          },
          {
            title: 'Adverbs of manner and comparison',
            rule: '-ly adverbs describe how something happens; comparatives (more carefully, faster) and superlatives (the most carefully) compare actions.',
            examples: ['This machine works more quietly than that one.', 'She speaks the most clearly in class.'],
          },
        ],
      },
      {
        id: 'f3-u5',
        title: 'Sharing opinions',
        theme: 'People and Culture',
        grammar: ['Opinion phrases', 'Showing agreement', 'Connecting and sequencing words'],
        vocabulary: ['Discussion words', 'Expressing feelings'],
        skills: ['Listening: a class debate', 'Speaking: giving opinions politely', 'Reading: a letter to the editor', 'Writing: an opinion paragraph'],
        textTypes: ['Discussion paragraph', 'Letter to the editor'],
        notes: [
          {
            title: 'Giving opinions and agreeing',
            rule: 'Start with In my opinion / I think / I believe. Agree with So do I / I agree; disagree politely with I’m not sure I agree because…',
            examples: ['In my opinion, school uniforms are practical.', 'I love reading. — So do I.', 'I don’t like spicy food. — Neither do I.'],
          },
          {
            title: 'Connecting ideas',
            rule: 'in addition (add idea), first / next / finally (sequence), however (contrast), to summarise (conclude), it makes me feel… (emotion).',
            examples: ['First, we should save water. In addition, we can recycle.', 'However, the cost is high. To summarise, the benefits outweigh the drawbacks.'],
          },
        ],
      },
    ],
  },
  {
    form: 4,
    cefr: 'B1 Mid',
    cefrLabel: 'B1 Mid',
    stage: 'Upper Secondary',
    overview:
      'Develop B1 fluency for upper secondary: conditionals, past habits, reporting speech and cohesive argument writing. Literature in Action covers Prose and Drama.',
    examFocus: 'SPM 1119 foundation · for-and-against essays, reports, argumentative letters, literature response',
    extraGrammar: ['Recycle: present perfect simple vs past simple; present perfect continuous; modals of prediction; indirect questions'],
    functions: [
      'Asking for help / offering advice (Would you mind / like + -ing?)',
      'Indirect questions with know, wonder, etc.',
      'Wh- questions in the present and past',
    ],
    literatureFocus:
      'Literature in Action (Form 4): Prose (six short stories OR one novel in full) and Drama (one stage play). Practise explaining themes, characterisation, setting and stylistic features, and responding creatively.',
    units: [
      {
        id: 'f4-u1',
        title: 'Imagine…',
        theme: 'Science and Technology',
        grammar: ['Zero, First (unless) and Second conditional', 'would for imaginary situations'],
        vocabulary: ['Imagination', 'Inventions and possibilities'],
        skills: ['Listening: a future scenario', 'Speaking: what if…?', 'Reading: a science fiction extract', 'Writing: a for-and-against essay'],
        textTypes: ['For-and-against essay', 'Advice column'],
        notes: [
          {
            title: 'Zero & First conditional',
            rule: 'Zero: If + present, present (general truths). First: If + present, will + base (real future possibility). unless = if…not.',
            examples: ['If you heat ice, it melts.', 'If we use solar panels, we will save money.', 'Unless it rains, we’ll go hiking.'],
          },
          {
            title: 'Second conditional — unreal / imaginary present',
            rule: 'If + past simple, would / could / might + base verb. Use "If I were you…" for advice.',
            examples: ['If I had more time, I would learn coding.', 'If I were you, I would join the robotics club.'],
            tip: 'Use commas when the if-clause comes first; no comma when it comes second.',
            bmHint: 'Keadaan khayalan / tidak realistik sekarang ("sekiranya saya…, saya akan…").',
          },
        ],
      },
      {
        id: 'f4-u2',
        title: 'Memories & wishes',
        theme: 'People and Culture',
        grammar: ['used to / would (past habits, routines, states)', 'I wish + past simple (regrets about now)'],
        vocabulary: ['Childhood memories', 'Feelings and regrets'],
        skills: ['Listening: a nostalgic story', 'Speaking: life then and now', 'Reading: a memoir extract', 'Writing: a recount'],
        textTypes: ['Recount', 'Personal letter'],
        notes: [
          {
            title: 'used to vs would',
            rule: 'used to + base verb for past habits AND past states. would + base verb for repeated past actions only (not states).',
            examples: ['I used to live in a village. (state — not would)', 'We used to / would ride our bikes to school every day.', 'I didn’t use to like spicy food.'],
          },
          {
            title: 'I wish + past simple',
            rule: 'Express a regret or unreal situation in the present. Use "I wish I were…" (formal) or "I wish I had…".',
            examples: ['I wish I had more free time.', 'She wishes she were taller.', 'I wish I spoke better English.'],
          },
        ],
      },
      {
        id: 'f4-u3',
        title: 'Emphasis & balance',
        theme: 'Consumerism and Financial Awareness',
        grammar: ['Intensifiers (too, so, such)', 'neither…nor / either…or', 'Reflexive pronouns'],
        vocabulary: ['Advertising', 'Choices and decisions'],
        skills: ['Listening: a sales pitch', 'Speaking: persuading a friend', 'Reading: an advert', 'Writing: a product review'],
        textTypes: ['Description', 'Review'],
        notes: [
          {
            title: 'too / so / such',
            rule: 'too + adjective/adverb (negative result); so + adjective/adverb; such + (a/an) + adjective + noun.',
            examples: ['The bag is too expensive to buy.', 'The advert was so funny.', 'It was such a good deal.'],
            tip: 'so + adj vs such + adj + noun: so cheap✓ / such a cheap phone✓.',
          },
          {
            title: 'Correlative pairs & reflexives',
            rule: 'neither…nor = not either; either…or = one of two. Reflexive pronouns (-self / -selves) refer back to the subject.',
            examples: ['Neither the price nor the quality is good.', 'You can either pay online or pay in store.', 'He taught himself to code.'],
          },
        ],
      },
      {
        id: 'f4-u4',
        title: 'Reporting what was said',
        theme: 'People and Culture',
        grammar: ['Reported speech: requests', 'Reporting verbs (agree to, remind, suggest, accuse, deny, refuse)'],
        vocabulary: ['Reporting verbs', 'News and rumours'],
        skills: ['Listening: a phone message', 'Speaking: passing on information', 'Reading: a news report', 'Writing: a message'],
        textTypes: ['News report', 'Message'],
        notes: [
          {
            title: 'Reporting verbs and patterns',
            rule: 'Match the verb to its pattern: agree to + inf; remind someone to + inf; suggest + -ing / that…; accuse someone of + -ing; deny + -ing; refuse to + inf.',
            examples: [
              'She agreed to help with the project.',
              'He reminded me to bring my passport.',
              'They suggested going to the library.',
              'He was accused of cheating and denied taking the money.',
            ],
            tip: 'After suggest, never use "suggest to someone": suggest going✓ / suggest me to go✗.',
          },
        ],
      },
      {
        id: 'f4-u5',
        title: 'Linking ideas clearly',
        theme: 'Health and Environment',
        grammar: ['Contrast, cause and effect connectors', 'Indirect questions', 'Offering advice'],
        vocabulary: ['Connectors', 'Community issues'],
        skills: ['Listening: a discussion', 'Speaking: polite questions', 'Reading: an argumentative letter', 'Writing: an argumentative letter'],
        textTypes: ['Argumentative letter', 'Report'],
        notes: [
          {
            title: 'Connectors of contrast, cause and effect',
            rule: 'Contrast: although, even though, however, in case, despite, in spite of. Cause: because, because of, as a result of, due to. Effect: so, consequently, as a result, thus, therefore.',
            examples: ['Although it rained, the event went ahead.', 'Despite the rain, the event went ahead.', 'Many trees were cut down; as a result, flooding occurred.'],
            tip: 'although + clause; despite / because of + noun or -ing.',
          },
          {
            title: 'Indirect questions & polite offers',
            rule: 'Indirect questions use statement word order (no do/does/did): Could you tell me where the library is? Would you mind + -ing is a polite request.',
            examples: ['Do you know when the bus leaves?', 'I wonder if she is coming.', 'Would you mind helping me with this form?'],
          },
        ],
      },
    ],
  },
  {
    form: 5,
    cefr: 'B1 High',
    cefrLabel: 'B1 High',
    stage: 'Upper Secondary · SPM',
    overview:
      'Consolidate B1 High for SPM 1119: master advanced grammar, exam-style reading and writing tasks, and Literature in Action (Poetry). Recycle language from Forms 3 and 4.',
    examFocus:
      'SPM 1119: Paper 1 Reading & Use of English (40 marks), Paper 2 Writing (60 marks), Paper 3 Speaking (24 marks), Paper 4 Listening (30 marks). Confirm exact format with your school / MPM.',
    extraGrammar: [
      'Recycle: present / past / perfect tenses, used to and would, future forms, modals, passive, zero / first / second conditionals, comparatives, relative clauses, gerunds & infinitives, reported speech',
    ],
    functions: [
      'Modals for requests, offers, suggestions, necessity, deduction, advice and criticism',
      'Passive: impersonal and personal structures (It is said that… / He is believed to…)',
      'Causative forms (have / get something done)',
      'Explaining effects (caused, led to) and comparing past vs present (in the old days, nowadays)',
      'Connecting words of contrast (although, however, on the other hand) and phrases to show opinion (in my opinion)',
    ],
    literatureFocus:
      'Literature in Action (Form 5): Poetry (ten poems from the selection). Explain in detail the feelings and opinions a poem provokes, compare how different extracts treat the same theme, evaluate stylistic features, and respond imaginatively through performance.',
    units: [
      {
        id: 'f5-u1',
        title: 'Life Stories',
        theme: 'People and Culture',
        grammar: ['Narrative tenses (past simple, past continuous, past perfect)', 'Personality and word formation'],
        vocabulary: ['Personality traits', 'Life events', 'Word families'],
        skills: ['Reading: a biography / gapped text', 'Writing: a story (Paper 2)', 'Literature: personal response to a poem'],
        textTypes: ['Biography', 'Story'],
        notes: [
          {
            title: 'Narrative tenses',
            rule: 'Past continuous sets the scene; past simple moves the plot forward; past perfect shows an event that happened BEFORE another past event.',
            examples: ['It was raining when I left the station.', 'I met an old friend while I was waiting.', 'She had already left before I arrived.'],
            tip: 'Use past perfect only to show "earlier than the past" — not for every past verb.',
          },
          {
            title: 'Word formation',
            rule: 'Use prefixes and suffixes to build the right word class: succeed (v) → success (n) → successful (adj) → successfully (adv); kind → kindness / unkind.',
            examples: ['Her determination (determine) impressed the judges.', 'He spoke confidently (confident) during the interview.'],
            tip: 'In SPM Paper 1 cloze tasks, check whether the gap needs a noun, verb, adjective or adverb.',
          },
        ],
      },
      {
        id: 'f5-u2',
        title: 'Health Matters',
        theme: 'Health and Environment',
        grammar: ['Modals for advice, rules and necessity', 'Deduction: must, might, can’t'],
        vocabulary: ['Health and lifestyle', 'Advice and warnings'],
        skills: ['Reading: short health texts (Paper 1 Part 1)', 'Writing: a message to a friend (Paper 2 Part 1)', 'Speaking: giving advice'],
        textTypes: ['Message', 'Email to a friend'],
        notes: [
          {
            title: 'Deduction with modals',
            rule: 'must = almost certain it is true; might / may / could = possible; can’t = almost certain it is NOT true. Use base verb after the modal.',
            examples: ['He looks tired — he must have been studying all night.', 'She might be at the clinic.', 'That can’t be Ali; he’s in Johor Bahru.'],
            tip: 'For past deduction: must have + past participle.',
          },
          {
            title: 'Message writing (SPM Paper 2 Part 1)',
            rule: 'Write a short message/email (usually 60–80 words) covering all three bullet points. Use an appropriate greeting and closing, and keep it friendly and clear.',
            examples: ['Hi Aina,', 'I’m sorry to hear you’re feeling unwell…', 'Take care, / Best wishes,'],
          },
        ],
      },
      {
        id: 'f5-u3',
        title: 'Our Planet',
        theme: 'Health and Environment',
        grammar: ['Passive: impersonal and personal structures', 'Causative (have / get something done)', 'Explaining effects (caused, led to)'],
        vocabulary: ['Environment', 'Surveys and data'],
        skills: ['Reading: an article with charts', 'Writing: a report from survey data (Paper 2 Part 2)', 'Speaking: environmental solutions'],
        textTypes: ['Report', 'Survey report'],
        notes: [
          {
            title: 'Impersonal & personal passive',
            rule: 'Impersonal: It is said / believed / reported that… Personal: The disease is believed to have started in… Use these to report claims without naming the source.',
            examples: ['It is said that recycling rates have increased.', 'The new bridge is believed to have reduced traffic jams.'],
          },
          {
            title: 'Causative: have / get something done',
            rule: 'have / get + object + past participle = arrange for someone else to do something.',
            examples: ['We had the roof repaired after the storm.', 'I got my bicycle fixed at the shop.'],
          },
          {
            title: 'Cause and effect in reports',
            rule: 'Use caused / led to / resulted in + noun, and as a result / therefore + clause.',
            examples: ['Deforestation led to severe flooding.', 'Poor waste disposal caused water pollution.'],
          },
        ],
      },
      {
        id: 'f5-u4',
        title: 'Tech Today',
        theme: 'Science and Technology',
        grammar: ['Third conditional', 'Mixed conditionals', 'I wish + past perfect'],
        vocabulary: ['Technology', 'Digital habits'],
        skills: ['Reading: gapped text / online forum', 'Writing: for-and-against essay (Paper 2 Part 3)', 'Speaking: technology debate'],
        textTypes: ['For-and-against essay', 'Discussion essay'],
        notes: [
          {
            title: 'Third conditional — unreal past',
            rule: 'If + past perfect, would have + past participle. Imagine a different outcome in the past.',
            examples: ['If I had backed up my files, I wouldn’t have lost them.', 'If she had studied harder, she would have passed.'],
          },
          {
            title: 'Mixed conditionals & wishes about the past',
            rule: 'Past condition → present result: If I had taken that job, I would be living in KL now. I wish + past perfect expresses a past regret.',
            examples: ['If we had left earlier, we wouldn’t be stuck in traffic now.', 'I wish I had bought the ticket sooner.'],
            tip: 'In SPM essays, accurate conditionals + contrast linkers (although, however, on the other hand) lift your grammar score.',
          },
        ],
      },
      {
        id: 'f5-u5',
        title: 'Money Smart',
        theme: 'Consumerism and Financial Awareness',
        grammar: ['Reported speech: commands and questions', 'Gerunds and infinitives (make, let)', 'Future perfect simple / continuous', 'Temporals'],
        vocabulary: ['Money and finance', 'Consumer choices'],
        skills: ['Reading: adverts and multiple matching', 'Writing: a review (Paper 2 Part 2)', 'Speaking: budgeting'],
        textTypes: ['Review', 'Formal email'],
        notes: [
          {
            title: 'Reported commands & questions',
            rule: 'Commands: tell / ask someone (not) to + base verb. Questions: ask + if / whether / wh-word + statement word order.',
            examples: ['The teacher told us not to use phones.', 'She asked me where I had bought the jacket.', 'He asked if I could lend him some money.'],
          },
          {
            title: 'Gerunds and infinitives: make / let',
            rule: 'make + object + base verb (infinitive without to); let + object + base verb. But be made to + infinitive in the passive.',
            examples: ['My mother made me tidy my room.', 'Let me pay for lunch.', 'We were made to wait for an hour.'],
          },
          {
            title: 'Future perfect & temporals',
            rule: 'will have + past participle = completed before a future time; will have been + -ing = duration up to a future time. After when / before / after / until, use present simple.',
            examples: ['By June, I will have finished Form 5.', 'By next year, she will have been working here for ten years.', 'Call me when you arrive.'],
          },
        ],
      },
      {
        id: 'f5-u6',
        title: 'Exam Toolkit',
        theme: 'Exam Skills',
        grammar: ['Linking words and cohesion', 'Phrasal verbs, collocations and prepositions', 'Cloze and editing'],
        vocabulary: ['Collocations', 'Common phrasal verbs'],
        skills: ['Paper 1: multiple choice, cloze, gapped text, editing', 'Paper 2: message, report/review, essay', 'Paper 3: Speaking', 'Paper 4: Listening'],
        textTypes: ['Cloze text', 'Editing passage', 'SPM-style essay'],
        notes: [
          {
            title: 'Cloze & Use of English strategy',
            rule: 'Read the whole sentence before choosing. Check word class (noun / verb / adjective / adverb), tense agreement, collocation and linking words.',
            examples: ['rely on✓ (not rely in)', 'interested in✓ (not interested at)', 'make a decision✓ (not do a decision)'],
            tip: 'Common SPM collocations: take part in, make an effort, pay attention to, be aware of, result in.',
          },
          {
            title: 'Cohesion & editing',
            rule: 'Use reference words (it, they, this, such) and linkers (however, therefore, in addition, on the other hand) to connect ideas. Watch for subject–verb agreement, tense shifts and spelling.',
            examples: ['Many students use phones in class. However, this can distract them.', 'The list of items are✗ → The list of items is✓.'],
          },
          {
            title: 'Speaking & listening tips',
            rule: 'In Paper 3, answer fully, give reasons and examples, and invite your partner to speak. In Paper 4, read the questions first, predict keywords and listen for paraphrases.',
            examples: ['In my opinion, online learning is useful because…', 'What do you think, Aina?'],
          },
        ],
      },
    ],
  },
];

export const getForm = (form: number): FormData => SYLLABUS.find((f) => f.form === form) ?? SYLLABUS[0];
