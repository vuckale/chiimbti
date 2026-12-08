const quizData = (() => {
  const AXES = [['E','I'],['S','N'],['T','F'],['J','P']];
  const POLE_NAME = {E:'Extraversion',I:'Introversion',S:'Sensing',N:'Intuition',T:'Thinking',F:'Feeling',J:'Judging',P:'Perceiving'};
  const AXIS_LABEL = ['Energy','Information','Decisions','Lifestyle'];

  /* Interleaved so the four dimensions rotate: EI, SN, TF, JP, repeat. Five questions per dimension, so no ties. */
  const QUESTIONS = [
    {
      axis: 0,
      a: { pole: 'E', text: 'Text a few friends and go out somewhere.' },
      b: { pole: 'I', text: 'Head home for a quiet evening to yourself.' },
      text: 'You finish your day with energy to spare. What sounds better?',
    },
    {
      axis: 1,
      a: { pole: 'S', text: 'Clear steps and concrete examples.' },
      b: { pole: 'N', text: 'The big idea first, then the details.' },
      text: 'When you learn something new, you prefer',
    },
    {
      axis: 2,
      a: { pole: 'T', text: 'Point out what went wrong and how to fix it.' },
      b: { pole: 'F', text: 'Reassure them and check how they are feeling.' },
      text: 'A friend made a mistake and asks for your advice. You first',
    },
    {
      axis: 3,
      a: { pole: 'J', text: 'Plan the schedule and book things ahead.' },
      b: { pole: 'P', text: 'Pick a direction and see what happens.' },
      text: 'Before a trip, you usually',
    },
    {
      axis: 0,
      a: { pole: 'E', text: 'Wander over and talk to new people.' },
      b: { pole: 'I', text: 'Stay close to the one person you know.' },
      text: 'At a party where you only know one person, you',
    },
    {
      axis: 1,
      a: { pole: 'S', text: 'The specific facts of what happened.' },
      b: { pole: 'N', text: 'The pattern or what it might mean overall.' },
      text: 'When a friend describes a problem, you tend to notice',
    },
    {
      axis: 2,
      a: { pole: 'T', text: 'Logic and consistency.' },
      b: { pole: 'F', text: 'How it affects the people involved.' },
      text: 'On a tough decision, you weigh most',
    },
    {
      axis: 3,
      a: { pole: 'J', text: 'Arranged, with a place for everything.' },
      b: { pole: 'P', text: 'A creative mess that works for you.' },
      text: 'Your desk or room is usually',
    },
    {
      axis: 0,
      a: { pole: 'E', text: 'Tell people right away.' },
      b: { pole: 'I', text: 'Keep it to yourself for a while and enjoy it first.' },
      text: 'Something exciting happens to you. You',
    },
    {
      axis: 1,
      a: { pole: 'S', text: 'What has worked before.' },
      b: { pole: 'N', text: 'A hunch about what could work.' },
      text: 'You trust more',
    },
    {
      axis: 2,
      a: { pole: 'T', text: 'Fair and competent.' },
      b: { pole: 'F', text: 'Kind and understanding.' },
      text: 'You would rather be seen as',
    },
    {
      axis: 3,
      a: { pole: 'J', text: 'Finish early so you can relax.' },
      b: { pole: 'P', text: 'Work best with a last-minute rush.' },
      text: 'With a deadline, you',
    },
    {
      axis: 0,
      a: { pole: 'E', text: 'Talking it through out loud with someone.' },
      b: { pole: 'I', text: 'Thinking alone, in your head or on paper.' },
      text: 'You think best by',
    },
    {
      axis: 1,
      a: { pole: 'S', text: 'Realistic details.' },
      b: { pole: 'N', text: 'Imaginative what-ifs.' },
      text: 'In a story or conversation, you enjoy',
    },
    {
      axis: 2,
      a: { pole: 'T', text: 'Illogical points.' },
      b: { pole: 'F', text: 'Hurt feelings or a harsh tone.' },
      text: 'In an argument, you are more bothered by',
    },
    {
      axis: 3,
      a: { pole: 'J', text: 'Stressful. You prefer things settled.' },
      b: { pole: 'P', text: 'Fun. You adapt easily.' },
      text: 'A plan changes at the last minute. It feels',
    },
    {
      axis: 0,
      a: { pole: 'E', text: 'A bit empty unless someone is around.' },
      b: { pole: 'I', text: 'Like a treat.' },
      text: 'A free Saturday with no plans sounds',
    },
    {
      axis: 1,
      a: { pole: 'S', text: 'Practical and down to earth.' },
      b: { pole: 'N', text: 'Curious about abstract ideas.' },
      text: 'You would call yourself more',
    },
    {
      axis: 2,
      a: { pole: 'T', text: 'Help them solve it.' },
      b: { pole: 'F', text: 'Sit with them and listen.' },
      text: 'Someone is upset over a small thing. Your instinct is to',
    },
    {
      axis: 3,
      a: { pole: 'J', text: 'Decide and move on.' },
      b: { pole: 'P', text: 'Keep your options open as long as possible.' },
      text: 'You like to',
    }
  ];

  function scoreAnswers(poles) {
    const counts = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    for (const pole of poles) counts[pole] += 1;
    const type = AXES.map(([left, right]) => counts[left] >= counts[right] ? left : right).join('');
    return { counts, type };
  }

  return { AXES, POLE_NAME, AXIS_LABEL, QUESTIONS, scoreAnswers };
})();
