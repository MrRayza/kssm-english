export interface VocabWord {
  id: string;
  form: number;
  word: string;
  pos: string;
  bm: string;
  example: string;
  unitId: string;
}

export const VOCABULARY: VocabWord[] = [
  // Form 1
  { id: 'v1-1', form: 1, word: 'hang out with friends', pos: 'phrase', bm: 'bergaul / keluar bersama kawan', example: 'I hang out with friends at the café after school.', unitId: 'f1-u1' },
  { id: 'v1-2', form: 1, word: 'chat online', pos: 'phrase', bm: 'berbual dalam talian', example: 'She chats online with her cousins in Sabah.', unitId: 'f1-u1' },
  { id: 'v1-3', form: 1, word: 'autobiography', pos: 'noun', bm: 'autobiografi (kisah hidup sendiri)', example: 'He wrote an autobiography about his childhood in Kelantan.', unitId: 'f1-u2' },
  { id: 'v1-4', form: 1, word: 'detective novel', pos: 'noun', bm: 'novel detektif', example: 'I borrowed a detective novel from the school library.', unitId: 'f1-u2' },
  { id: 'v1-5', form: 1, word: 'hurricane', pos: 'noun', bm: 'taufan / ribut kencang', example: 'The hurricane damaged several villages.', unitId: 'f1-u3' },
  { id: 'v1-6', form: 1, word: 'landslide', pos: 'noun', bm: 'tanah runtuh', example: 'Heavy rain caused a landslide on the hill.', unitId: 'f1-u3' },
  { id: 'v1-7', form: 1, word: 'waterfall', pos: 'noun', bm: 'air terjun', example: 'There is a beautiful waterfall near the forest reserve.', unitId: 'f1-u4' },
  { id: 'v1-8', form: 1, word: 'glacier', pos: 'noun', bm: 'glasier (ais beraliran perlahan)', example: 'The glacier is melting because of rising temperatures.', unitId: 'f1-u4' },
  { id: 'v1-9', form: 1, word: 'solar panel', pos: 'noun', bm: 'panel suria', example: 'Our school installed solar panels on the roof.', unitId: 'f1-u5' },
  { id: 'v1-10', form: 1, word: 'vaccine', pos: 'noun', bm: 'vaksin', example: 'Scientists developed a new vaccine.', unitId: 'f1-u5' },
  // Form 2
  { id: 'v2-1', form: 2, word: 'pocket money', pos: 'noun', bm: 'wang poket', example: 'I save half of my pocket money every month.', unitId: 'f2-u6' },
  { id: 'v2-2', form: 2, word: 'babysit', pos: 'verb', bm: 'menjaga anak orang lain', example: 'My sister babysits on weekends to earn extra money.', unitId: 'f2-u6' },
  { id: 'v2-3', form: 2, word: 'borrow', pos: 'verb', bm: 'meminjam (dari orang)', example: 'May I borrow your calculator?', unitId: 'f2-u6' },
  { id: 'v2-4', form: 2, word: 'lend', pos: 'verb', bm: 'meminjamkan (kepada orang)', example: 'Can you lend me a pen?', unitId: 'f2-u6' },
  { id: 'v2-5', form: 2, word: 'ferry', pos: 'noun', bm: 'perahu / kapal feri', example: 'We took a ferry to Langkawi.', unitId: 'f2-u7' },
  { id: 'v2-6', form: 2, word: 'take off', pos: 'phrasal verb', bm: 'berlepas (kapal terbang)', example: 'The plane will take off in ten minutes.', unitId: 'f2-u7' },
  { id: 'v2-7', form: 2, word: 'tournament', pos: 'noun', bm: 'kejohanan', example: 'Our school won the state chess tournament.', unitId: 'f2-u8' },
  { id: 'v2-8', form: 2, word: 'supporter', pos: 'noun', bm: 'penyokong', example: 'He has been a supporter of the team for two years.', unitId: 'f2-u8' },
  { id: 'v2-9', form: 2, word: 'stomach ache', pos: 'noun', bm: 'sakit perut', example: 'I have a stomach ache after lunch.', unitId: 'f2-u9' },
  { id: 'v2-10', form: 2, word: 'bullying', pos: 'noun', bm: 'buli', example: 'Tell a teacher if you see bullying at school.', unitId: 'f2-u9' },
  // Form 3
  { id: 'v3-1', form: 3, word: 'achievement', pos: 'noun', bm: 'pencapaian', example: 'Winning the science quiz was a great achievement.', unitId: 'f3-u1' },
  { id: 'v3-2', form: 3, word: 'already', pos: 'adverb', bm: 'sudah', example: 'I have already submitted my assignment.', unitId: 'f3-u1' },
  { id: 'v3-3', form: 3, word: 'recently', pos: 'adverb', bm: 'baru-baru ini', example: 'She has recently moved to Johor Bahru.', unitId: 'f3-u2' },
  { id: 'v3-4', form: 3, word: 'develop', pos: 'verb', bm: 'membangunkan / mengembangkan', example: 'Engineers are developing a new app.', unitId: 'f3-u2' },
  { id: 'v3-5', form: 3, word: 'recycle', pos: 'verb', bm: 'kitar semula', example: 'We recycle paper and plastic at school.', unitId: 'f3-u3' },
  { id: 'v3-6', form: 3, word: 'material', pos: 'noun', bm: 'bahan', example: 'This bag is made of recycled material.', unitId: 'f3-u3' },
  { id: 'v3-7', form: 3, word: 'customer', pos: 'noun', bm: 'pelanggan', example: 'The shop offers a discount for regular customers.', unitId: 'f3-u4' },
  { id: 'v3-8', form: 3, word: 'discount', pos: 'noun', bm: 'diskaun', example: 'There is a 20% discount on school bags.', unitId: 'f3-u4' },
  { id: 'v3-9', form: 3, word: 'in my opinion', pos: 'phrase', bm: 'pada pendapat saya', example: 'In my opinion, reading is the best hobby.', unitId: 'f3-u5' },
  { id: 'v3-10', form: 3, word: 'to summarise', pos: 'phrase', bm: 'untuk merumuskan', example: 'To summarise, we should protect the forest.', unitId: 'f3-u5' },
  // Form 4
  { id: 'v4-1', form: 4, word: 'invention', pos: 'noun', bm: 'ciptaan', example: 'The printing press was a revolutionary invention.', unitId: 'f4-u1' },
  { id: 'v4-2', form: 4, word: 'imagine', pos: 'verb', bm: 'membayangkan', example: 'Imagine a world without plastic.', unitId: 'f4-u1' },
  { id: 'v4-3', form: 4, word: 'used to', pos: 'phrase', bm: 'dulu (kebiasaan lampau)', example: 'I used to walk to primary school.', unitId: 'f4-u2' },
  { id: 'v4-4', form: 4, word: 'regret', pos: 'verb / noun', bm: 'menyesal / penyesalan', example: 'I regret not joining the competition.', unitId: 'f4-u2' },
  { id: 'v4-5', form: 4, word: 'affordable', pos: 'adjective', bm: 'mampu milik / berpatutan', example: 'This laptop is affordable for students.', unitId: 'f4-u3' },
  { id: 'v4-6', form: 4, word: 'guarantee', pos: 'noun / verb', bm: 'jaminan / menjamin', example: 'The product comes with a one-year guarantee.', unitId: 'f4-u3' },
  { id: 'v4-7', form: 4, word: 'accuse', pos: 'verb', bm: 'menuduh', example: 'He was accused of taking the money.', unitId: 'f4-u4' },
  { id: 'v4-8', form: 4, word: 'deny', pos: 'verb', bm: 'menafikan', example: 'She denied breaking the rule.', unitId: 'f4-u4' },
  { id: 'v4-9', form: 4, word: 'despite', pos: 'preposition', bm: 'walaupun / meskipun', example: 'Despite the heavy rain, the match continued.', unitId: 'f4-u5' },
  { id: 'v4-10', form: 4, word: 'as a result', pos: 'phrase', bm: 'akibatnya', example: 'The road was closed; as a result, traffic was heavy.', unitId: 'f4-u5' },
  // Form 5
  { id: 'v5-1', form: 5, word: 'determination', pos: 'noun', bm: 'azam / tekad', example: 'Her determination helped her pass SPM.', unitId: 'f5-u1' },
  { id: 'v5-2', form: 5, word: 'resilient', pos: 'adjective', bm: 'tabah / tahan lasak', example: 'Students must be resilient when facing challenges.', unitId: 'f5-u1' },
  { id: 'v5-3', form: 5, word: 'deduction', pos: 'noun', bm: 'kesimpulan / penalaran', example: 'By deduction, we knew who had taken the book.', unitId: 'f5-u2' },
  { id: 'v5-4', form: 5, word: 'recommend', pos: 'verb', bm: 'mengesyorkan', example: 'I recommend visiting the clinic early.', unitId: 'f5-u2' },
  { id: 'v5-5', form: 5, word: 'deforestation', pos: 'noun', bm: 'penebangan hutan', example: 'Deforestation leads to soil erosion.', unitId: 'f5-u3' },
  { id: 'v5-6', form: 5, word: 'causative', pos: 'grammar term', bm: 'bentuk kausatif (suruh orang lain buat)', example: 'In "had the roof repaired", "had" is causative.', unitId: 'f5-u3' },
  { id: 'v5-7', form: 5, word: 'consequence', pos: 'noun', bm: 'akibat', example: 'Poor planning had serious consequences.', unitId: 'f5-u4' },
  { id: 'v5-8', form: 5, word: 'on the other hand', pos: 'phrase', bm: 'sebaliknya / di pihak lain', example: 'Online classes save time; on the other hand, they need discipline.', unitId: 'f5-u4' },
  { id: 'v5-9', form: 5, word: 'budget', pos: 'noun / verb', bm: 'bajet / merancang perbelanjaan', example: 'Make a budget before buying new clothes.', unitId: 'f5-u5' },
  { id: 'v5-10', form: 5, word: 'collocation', pos: 'noun', bm: 'pasangan kata yang lazim', example: '"Make a decision" is a common collocation.', unitId: 'f5-u6' },
  { id: 'v5-11', form: 5, word: 'coherent', pos: 'adjective', bm: 'teratur / padu (karangan)', example: 'A coherent essay uses clear linking words.', unitId: 'f5-u6' },
  { id: 'v5-12', form: 5, word: 'reliable', pos: 'adjective', bm: 'boleh dipercayai', example: 'Check reliable sources before quoting data.', unitId: 'f5-u6' },
];

export const getVocabForForm = (form: number): VocabWord[] => VOCABULARY.filter((w) => w.form === form);
