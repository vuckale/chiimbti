const characterData = (() => {
  const CHARS = {
    chiikawa: {
      name: 'Chiikawa',
      jp: 'ちいかわ',
      kana: 'ち',
      fan: ['INFP', 'ISFP'],
      note: 'Both types are supported by fan interpretations.',
      blurb: 'Sensitive, gentle, emotionally expressive and compassionate. Often fearful but finds courage when protecting loved ones.',
    },
    hachiware: {
      name: 'Hachiware',
      jp: 'ハチワレ',
      kana: 'ハ',
      fan: ['ESFJ', 'ENFP', 'ENFJ'],
      note: 'All three are supported by fan interpretations.',
      blurb: 'Sociable, optimistic, curious, encouraging and generous. Brings people together and sees possibilities even in difficult situations.',
    },
    usagi: {
      name: 'Usagi',
      jp: 'うさぎ',
      kana: 'う',
      fan: ['ESTP', 'ENTP'],
      note: 'ESTP is the more widely supported interpretation.',
      blurb: 'Fearless, unpredictable, independent, resourceful and spontaneous. Surprisingly clever despite chaotic behaviour.',
    },
    rakko: {
      name: 'Rakko',
      jp: 'ラッコ',
      kana: 'ラ',
      fan: ['ISTJ', 'ENTJ', 'INTJ'],
      note: 'INTJ is a weaker, interpretive overlap.',
      blurb: "Competent, disciplined, independent and focused on mastery. A respected leader with a caring side that isn't immediately visible.",
    },
    furuhonya: {
      name: 'Furuhonya',
      jp: '古本屋 / Kani',
      kana: '古',
      fan: ['INFJ', 'INFP', 'ISFJ'],
      note: 'INFP and ISFJ are also common fan interpretations; INFJ is a plausible alternative.',
      blurb: 'Reserved, thoughtful, considerate and fond of literature. Values meaningful relationships and accepts others despite their imperfections.',
    },
    shisa: {
      name: 'Shisa',
      jp: 'シーサー',
      kana: 'シ',
      fan: ['ISFJ', 'ESTJ', 'ISTJ'],
      note: "ESTJ represents the achievement-oriented side, rather than Shisa's overall personality.",
      blurb: 'Hardworking, responsible, respectful and persistent. Values qualifications, learning, commitment and accomplishing goals.',
    },
    momonga: {
      name: 'Momonga',
      jp: 'モモンガ',
      kana: 'モ',
      fan: ['ENTP', 'ESFP', 'ESTJ'],
      note: 'ENTP and ESFP have stronger fan support.',
      blurb: 'Mischievous, expressive, attention-seeking, assertive and skilled at getting what they want through improvisation.',
    },
    kurimanju: {
      name: 'Kurimanju',
      jp: 'くりまんじゅう',
      kana: 'く',
      fan: ['ISTP', 'INTP'],
      note: 'INTP is a weaker overlap based on independence and reserved thinking.',
      blurb: 'Relaxed, independent, observant, practical and quietly caring. Enjoys personal freedom and does not need constant social interaction.',
    }
  };

  /* Final mapping: every one of the 16 types gets exactly one character. conf is 4 (very high) down to 1 (low). */
  const TYPES = {
    INTJ: { nick: 'Architect', group: 0, char: 'rakko', alt: ['usagi'], conf: 1 },
    INTP: { nick: 'Logician', group: 0, char: 'kurimanju', alt: ['usagi'], conf: 1 },
    ENTJ: { nick: 'Commander', group: 0, char: 'rakko', alt: ['momonga'], conf: 2 },
    ENTP: { nick: 'Debater', group: 0, char: 'momonga', alt: ['usagi'], conf: 3 },
    INFJ: { nick: 'Advocate', group: 1, char: 'furuhonya', alt: ['chiikawa'], conf: 2 },
    INFP: { nick: 'Mediator', group: 1, char: 'chiikawa', alt: ['furuhonya'], conf: 3 },
    ENFJ: { nick: 'Protagonist', group: 1, char: 'hachiware', alt: ['rakko', 'shisa'], conf: 3 },
    ENFP: { nick: 'Campaigner', group: 1, char: 'hachiware', alt: ['usagi'], conf: 3 },
    ISTJ: { nick: 'Logistician', group: 2, char: 'rakko', alt: ['shisa'], conf: 2 },
    ISFJ: { nick: 'Defender', group: 2, char: 'shisa', alt: ['furuhonya'], conf: 3 },
    ESTJ: { nick: 'Executive', group: 2, char: 'shisa', alt: ['momonga', 'rakko'], conf: 1 },
    ESFJ: { nick: 'Consul', group: 2, char: 'hachiware', alt: ['shisa'], conf: 3 },
    ISTP: { nick: 'Virtuoso', group: 3, char: 'kurimanju', alt: ['rakko'], conf: 3 },
    ISFP: { nick: 'Adventurer', group: 3, char: 'chiikawa', alt: ['furuhonya'], conf: 3 },
    ESTP: { nick: 'Entrepreneur', group: 3, char: 'usagi', alt: ['kurimanju'], conf: 4 },
    ESFP: { nick: 'Entertainer', group: 3, char: 'momonga', alt: ['usagi'], conf: 3 }
  };
  const GROUPS = ['Analysts · NT','Diplomats · NF','Sentinels · SJ','Explorers · SP'];
  const CONF_LABEL = {4:'Very high',3:'High',2:'Medium',1:'Low'};
  const HARD = {
    INTJ:'Rakko shows self-discipline, competence, independence and a drive for mastery. There is limited evidence of the abstract, long-term thinking associated with INTJs.',
    INTP:'Kurimanju shares the independent, internally oriented thinking of ISTP but has fewer demonstrated abstract interests. Usagi is another possibility because of their unconventional problem-solving.',
    ESTJ:"Shisa is goal-oriented, dedicated and respects established systems. However, Shisa's considerate nature is more often read as ISFJ or ESFJ."
  };

  function typesForChar(character) {
    const matches = Object.keys(TYPES).filter(type => TYPES[type].char === character);
    const fanTypes = CHARS[character]?.fan ?? [];
    return [
      ...fanTypes.filter(type => matches.includes(type)),
      ...matches.filter(type => !fanTypes.includes(type)),
    ];
  }

  function primaryTypeForChar(character) {
    const matches = typesForChar(character);
    const highestConfidence = Math.max(...matches.map(type => TYPES[type].conf));
    return matches.find(type => TYPES[type].conf === highestConfidence);
  }

  return { CHARS, TYPES, GROUPS, CONF_LABEL, HARD, typesForChar, primaryTypeForChar };
})();
