export interface QuizQuestion {
  id: string;
  form: number;
  unitId: string;
  topic: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

export const QUESTIONS: QuizQuestion[] = [
  // FORM 1
  {
    id: 'q1-1', form: 1, unitId: 'f1-u1', topic: 'Present simple',
    question: 'Aina ___ volleyball every Saturday.',
    options: ['play', 'plays', 'is playing', 'played'],
    answer: 1,
    explanation: 'Habit ("every Saturday") → present simple. With she, add -s: plays.',
  },
  {
    id: 'q1-2', form: 1, unitId: 'f1-u1', topic: 'Present continuous',
    question: 'Look! The boys ___ football in the field.',
    options: ['play', 'plays', 'are playing', 'played'],
    answer: 2,
    explanation: '"Look!" signals an action happening now → am/is/are + verb-ing: are playing.',
  },
  {
    id: 'q1-3', form: 1, unitId: 'f1-u2', topic: 'Past simple',
    question: 'They ___ to the cinema last night.',
    options: ["didn't go", "didn't went", "don't go", "weren't go"],
    answer: 0,
    explanation: 'Past negative uses didn\'t + base verb (go), never the past form (went).',
  },
  {
    id: 'q1-4', form: 1, unitId: 'f1-u2', topic: 'was / were',
    question: 'The performances ___ free, so we enjoyed them.',
    options: ['was', 'were', 'is', 'are'],
    answer: 1,
    explanation: '"Performances" is plural and the sentence is in the past → were.',
  },
  {
    id: 'q1-5', form: 1, unitId: 'f1-u3', topic: 'Past simple + past continuous',
    question: 'I was walking home ___ the storm started.',
    options: ['while', 'when', 'because', 'if'],
    answer: 1,
    explanation: 'Use when + past simple for the short event that interrupts the longer "-ing" action.',
  },
  {
    id: 'q1-6', form: 1, unitId: 'f1-u3', topic: 'Adjectives and adverbs',
    question: "It's foggy today, so drive ___.",
    options: ['careful', 'carefully', 'careless', 'carelessly'],
    answer: 1,
    explanation: 'The word describes the verb "drive", so use the adverb carefully (-ly), not the adjective careful.',
  },
  {
    id: 'q1-7', form: 1, unitId: 'f1-u4', topic: 'much / many',
    question: 'How ___ water do we need for the experiment?',
    options: ['many', 'much', 'a few', 'few'],
    answer: 1,
    explanation: '"Water" is uncountable → much. Use many with plural countable nouns.',
  },
  {
    id: 'q1-8', form: 1, unitId: 'f1-u5', topic: 'First conditional',
    question: 'If it ___ tomorrow, we will stay indoors.',
    options: ['will rain', 'rains', 'rained', 'is raining'],
    answer: 1,
    explanation: 'First conditional: If + present simple, will + base verb. No "will" in the if-clause.',
  },

  // FORM 2
  {
    id: 'q2-1', form: 2, unitId: 'f2-u6', topic: 'be going to',
    question: 'I ___ buy a new dictionary with my pocket money.',
    options: ['am going to', 'is going to', 'will to', 'going to'],
    answer: 0,
    explanation: 'Plans: am/is/are + going to + base verb. With I → am going to.',
  },
  {
    id: 'q2-2', form: 2, unitId: 'f2-u6', topic: 'when + present simple',
    question: "When I ___ on holiday, I'll buy some souvenirs.",
    options: ['will go', 'go', 'went', 'am going'],
    answer: 1,
    explanation: 'After when / before / until, use present simple for the future, not will: When I go…',
  },
  {
    id: 'q2-3', form: 2, unitId: 'f2-u7', topic: 'Present simple',
    question: 'I ___ never flown by helicopter.',
    options: ['have', 'has', 'did', 'was'],
    answer: 0,
    explanation: 'Present perfect: have/has + past participle (flown). With I → have.',
  },
  {
    id: 'q2-4', form: 2, unitId: 'f2-u8', topic: 'for / since',
    question: 'He has been a supporter ___ 2019.',
    options: ['for', 'since', 'from', 'in'],
    answer: 1,
    explanation: 'Since + starting point (2019). For + length of time (five years).',
  },
  {
    id: 'q2-5', form: 2, unitId: 'f2-u8', topic: 'for / since',
    question: 'We have lived in Penang ___ five years.',
    options: ['since', 'for', 'during', 'ago'],
    answer: 1,
    explanation: 'Five years is a duration → for.',
  },
  {
    id: 'q2-6', form: 2, unitId: 'f2-u9', topic: 'should',
    question: 'You ___ see a doctor if the fever does not go down.',
    options: ['should', "shouldn't", "mustn't", 'needn’t'],
    answer: 0,
    explanation: 'Giving advice → should + base verb.',
  },
  {
    id: 'q2-7', form: 2, unitId: 'f2-u9', topic: 'mustn’t',
    question: "You ___ react to a bully's behaviour.",
    options: ["mustn't", "don't have to", "doesn't have to", 'needn’t'],
    answer: 0,
    explanation: 'Mustn’t = prohibition (dilarang). Don’t have to = not necessary (tidak perlu).',
  },
  {
    id: 'q2-8', form: 2, unitId: 'f2-u6', topic: 'borrow / lend',
    question: "Can you ___ me your notes for today's lesson?",
    options: ['borrow', 'lend', 'keep', 'save'],
    answer: 1,
    explanation: 'Lend = give something to someone temporarily (meminjamkan). Borrow = receive from someone (meminjam).',
  },

  // FORM 3
  {
    id: 'q3-1', form: 3, unitId: 'f3-u1', topic: 'Present perfect: yet',
    question: 'Have you finished the report ___?',
    options: ['already', 'yet', 'just', 'since'],
    answer: 1,
    explanation: 'Yet is used at the end of questions and negatives ("up to now").',
  },
  {
    id: 'q3-2', form: 3, unitId: 'f3-u1', topic: 'Present perfect vs past simple',
    question: 'I ___ to Malacca last month.',
    options: ['have been', 'went', 'have gone', 'go'],
    answer: 1,
    explanation: '"Last month" is a finished past time → past simple (went), not present perfect.',
  },
  {
    id: 'q3-3', form: 3, unitId: 'f3-u2', topic: 'Present perfect continuous',
    question: 'They ___ this app for two years and are still working on it.',
    options: ['have been developing', 'developed', 'are developing', 'had developed'],
    answer: 0,
    explanation: 'An ongoing activity that started in the past and continues now → have been + verb-ing.',
  },
  {
    id: 'q3-4', form: 3, unitId: 'f3-u2', topic: 'Future forms',
    question: 'The school bus ___ at 7.00 a.m. tomorrow.',
    options: ['leaves', 'is leaving', 'will leave', 'is going to leave'],
    answer: 0,
    explanation: 'A timetable or fixed schedule → present simple (leaves).',
  },
  {
    id: 'q3-5', form: 3, unitId: 'f3-u3', topic: 'Passive voice',
    question: 'The road ___ now, so please use the side lane.',
    options: ['is repairing', 'is being repaired', 'repairs', 'has repaired'],
    answer: 1,
    explanation: 'Present continuous passive: am/is/are + being + past participle (is being repaired).',
  },
  {
    id: 'q3-6', form: 3, unitId: 'f3-u3', topic: 'Passive voice',
    question: 'The old library ___ in 1998.',
    options: ['built', 'was built', 'is built', 'has built'],
    answer: 1,
    explanation: 'Finished past time + passive → was + past participle (was built).',
  },
  {
    id: 'q3-7', form: 3, unitId: 'f3-u4', topic: 'Indefinite pronouns',
    question: '___ is absent today; everyone is here.',
    options: ['Someone', 'No one', 'Everyone', 'Anything'],
    answer: 1,
    explanation: '"Everyone is here" means no person is absent → No one.',
  },
  {
    id: 'q3-8', form: 3, unitId: 'f3-u5', topic: 'Showing agreement',
    question: 'I enjoy reading novels. — ___.',
    options: ['So do I', 'Neither do I', 'So am I', 'I don’t either'],
    answer: 0,
    explanation: 'Positive agreement with a present simple verb → So + auxiliary + subject: So do I.',
  },

  // FORM 4
  {
    id: 'q4-1', form: 4, unitId: 'f4-u1', topic: 'Second conditional',
    question: 'If I ___ more free time, I would join the debate club.',
    options: ['have', 'had', 'will have', 'having'],
    answer: 1,
    explanation: 'Imaginary present situation → If + past simple, would + base verb: If I had…, I would join…',
  },
  {
    id: 'q4-2', form: 4, unitId: 'f4-u1', topic: 'unless',
    question: '___ you hurry, you will miss the bus.',
    options: ['If', 'Unless', 'Although', 'Because'],
    answer: 1,
    explanation: 'Unless = if…not: "Unless you hurry" = "If you do not hurry".',
  },
  {
    id: 'q4-3', form: 4, unitId: 'f4-u2', topic: 'used to',
    question: 'I ___ live in a small village when I was young.',
    options: ['used to', 'would', 'am used to', 'was used'],
    answer: 0,
    explanation: 'We use used to for past states as well as habits. "Would" is only for repeated past actions, not states like live.',
  },
  {
    id: 'q4-4', form: 4, unitId: 'f4-u2', topic: 'I wish',
    question: 'I wish I ___ better at public speaking.',
    options: ['am', 'were', 'will be', 'be'],
    answer: 1,
    explanation: 'I wish + past simple for an unreal present situation: I wish I were… (semantically "am not").',
  },
  {
    id: 'q4-5', form: 4, unitId: 'f4-u3', topic: 'so / such',
    question: 'It was ___ a good deal that I bought two.',
    options: ['so', 'such', 'too', 'very'],
    answer: 1,
    explanation: 'such + a/an + adjective + noun (such a good deal). So + adjective alone (so good).',
  },
  {
    id: 'q4-6', form: 4, unitId: 'f4-u4', topic: 'Reporting verbs',
    question: 'She suggested ___ to the library after school.',
    options: ['go', 'going', 'to go', 'went'],
    answer: 1,
    explanation: 'suggest + verb-ing (suggest going), or suggest + that-clause. Never "suggest to go".',
  },
  {
    id: 'q4-7', form: 4, unitId: 'f4-u4', topic: 'Reporting verbs',
    question: 'He ___ me to bring my passport.',
    options: ['reminded', 'suggested', 'denied', 'accused'],
    answer: 0,
    explanation: 'Pattern: remind someone to + base verb. (suggest going / deny + -ing / accuse someone of + -ing).',
  },
  {
    id: 'q4-8', form: 4, unitId: 'f4-u5', topic: 'Connectors of contrast',
    question: '___ the heavy rain, the match continued.',
    options: ['Although', 'Despite', 'Because', 'However'],
    answer: 1,
    explanation: 'Despite + noun phrase ("the heavy rain"). Although + clause (Although it rained heavily).',
  },

  // FORM 5
  {
    id: 'q5-1', form: 5, unitId: 'f5-u1', topic: 'Narrative tenses',
    question: 'When I arrived, the film ___ already started.',
    options: ['had', 'has', 'was', 'did'],
    answer: 0,
    explanation: 'Past perfect (had + past participle) shows an event that happened BEFORE another past event.',
  },
  {
    id: 'q5-2', form: 5, unitId: 'f5-u1', topic: 'Word formation',
    question: 'Her ___ impressed the judges.',
    options: ['determine', 'determination', 'determined', 'determining'],
    answer: 1,
    explanation: 'After "Her" we need a noun → determination (azam).',
  },
  {
    id: 'q5-3', form: 5, unitId: 'f5-u2', topic: 'Deduction',
    question: 'He looks exhausted — he ___ all night.',
    options: ['must study', 'must have studied', "can't have studied", 'might study'],
    answer: 1,
    explanation: 'Strong deduction about the past → must have + past participle.',
  },
  {
    id: 'q5-4', form: 5, unitId: 'f5-u3', topic: 'Impersonal passive',
    question: '___ that recycling rates have increased.',
    options: ['It is said', 'They are said', 'It says', 'People said'],
    answer: 0,
    explanation: 'Impersonal passive: It is said/believed/reported that + clause.',
  },
  {
    id: 'q5-5', form: 5, unitId: 'f5-u3', topic: 'Causative',
    question: 'We ___ the roof repaired after the storm.',
    options: ['had', 'were', 'made', 'let'],
    answer: 0,
    explanation: 'Causative: have + object + past participle (had the roof repaired) = arranged for someone to repair it.',
  },
  {
    id: 'q5-6', form: 5, unitId: 'f5-u4', topic: 'Third conditional',
    question: "If I ___ my files, I wouldn't have lost them.",
    options: ['backed up', 'had backed up', 'would back up', 'have backed up'],
    answer: 1,
    explanation: 'Unreal past → If + past perfect, would have + past participle: If I had backed up…',
  },
  {
    id: 'q5-7', form: 5, unitId: 'f5-u5', topic: 'Reported questions',
    question: 'She asked me ___ I had bought the jacket.',
    options: ['that', 'if', 'what', 'who'],
    answer: 1,
    explanation: 'Yes/no questions in reported speech use if / whether + statement word order: asked me if I had bought…',
  },
  {
    id: 'q5-8', form: 5, unitId: 'f5-u6', topic: 'Collocations',
    question: 'Students should ___ attention in class.',
    options: ['make', 'pay', 'take', 'give'],
    answer: 1,
    explanation: 'Fixed collocation: pay attention (memberi perhatian). Also: make an effort, take part in.',
  },
];

export const getQuestionsForForm = (form: number, unitId?: string): QuizQuestion[] =>
  QUESTIONS.filter((q) => q.form === form && (!unitId || q.unitId === unitId));
