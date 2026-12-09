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

  /* Four more situations per preference pair, keeping nine answers per pair in Advanced mode. */
  const ADVANCED_QUESTIONS = [
    ...QUESTIONS,
    {
      axis: 0,
      a: { pole: 'E', text: 'Spend the break chatting with other participants.' },
      b: { pole: 'I', text: 'Take a quiet break by myself.' },
      text: 'During a workshop break, what would help you recharge?',
    },
    {
      axis: 1,
      a: { pole: 'S', text: 'The exact changes I made to the ingredients or timing.' },
      b: { pole: 'N', text: 'The general idea I could try in other recipes.' },
      text: 'A recipe turns out better than expected. What do you take away from it?',
    },
    {
      axis: 2,
      a: { pole: 'T', text: 'A rule that would make sense for any two requests.' },
      b: { pole: 'F', text: 'What each person needs the space for in this situation.' },
      text: 'Two people want to use a shared space at the same time. What guides your decision first?',
    },
    {
      axis: 3,
      a: { pole: 'J', text: 'Set an order before I leave.' },
      b: { pole: 'P', text: 'Choose the next stop as I go.' },
      text: 'You have several errands and no set order. What feels more natural?',
    },
    {
      axis: 0,
      a: { pole: 'E', text: 'A group session for the chance to interact with others.' },
      b: { pole: 'I', text: 'A solo session for time to focus on my own experience.' },
      text: 'You are trying a new hobby. If both formats suit your schedule, which would you choose first?',
    },
    {
      axis: 1,
      a: { pole: 'S', text: 'Everyday objects and how people used them.' },
      b: { pole: 'N', text: 'How ideas from that time still show up today.' },
      text: 'You visit an exhibit about a town long ago. What draws you in?',
    },
    {
      axis: 2,
      a: { pole: 'T', text: 'Which one better meets the criteria we agreed on.' },
      b: { pole: 'F', text: 'Which one better reflects what matters to the people involved.' },
      text: 'Your group is choosing between two equally workable projects. What would sway you?',
    },
    {
      axis: 3,
      a: { pole: 'J', text: 'Decide what the finished version should look like up front.' },
      b: { pole: 'P', text: 'Start experimenting and let the finished version take shape.' },
      text: 'You start a small project for yourself. What do you prefer?',
    },
    {
      axis: 0,
      a: { pole: 'E', text: 'Offer a thought as the conversation develops.' },
      b: { pole: 'I', text: 'Listen for a while and share after I have reflected.' },
      text: 'People are discussing a topic you enjoy. How do you tend to join in?',
    },
    {
      axis: 1,
      a: { pole: 'S', text: 'What I can actually do with it today.' },
      b: { pole: 'N', text: 'What kinds of things it could make possible.' },
      text: 'When someone introduces a new app, what do you want to find out first?',
    },
    {
      axis: 2,
      a: { pole: 'T', text: 'Why the same reasoning would apply in similar situations.' },
      b: { pole: 'F', text: 'How the decision takes the people affected into account.' },
      text: 'You are explaining a group decision that some people disagree with. What do you emphasize first?',
    },
    {
      axis: 3,
      a: { pole: 'J', text: 'Picking one so I can look forward to it.' },
      b: { pole: 'P', text: 'Leaving the choice open until I know what I feel like doing.' },
      text: 'You have a few equally appealing ways to spend the evening. Which feels better?',
    },
    {
      axis: 0,
      a: { pole: 'E', text: 'Getting to know the people there through small conversations.' },
      b: { pole: 'I', text: 'Finding a spot where I can comfortably spend time on my own.' },
      text: 'In a place you visit regularly, what makes you feel more at home?',
    },
    {
      axis: 1,
      a: { pole: 'S', text: 'A specific detail in the photo that I remember.' },
      b: { pole: 'N', text: 'An association or idea the photo brings to mind.' },
      text: 'A friend sends you a photo from a day you spent together. What would you mention first?',
    },
    {
      axis: 2,
      a: { pole: 'T', text: 'The practical trade-offs between the two options.' },
      b: { pole: 'F', text: 'How well each option fits what my friend cares about.' },
      text: 'A friend asks for help choosing between two opportunities. What would you compare first?',
    },
    {
      axis: 3,
      a: { pole: 'J', text: 'Agree on who handles each part ahead of time.' },
      b: { pole: 'P', text: 'Divide it up based on what suits us that day.' },
      text: 'When sharing a recurring task with someone, which arrangement feels easier?',
    }
  ];

  function scoreAnswers(poles) {
    const counts = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    for (const pole of poles) counts[pole] += 1;
    const type = AXES.map(([left, right]) => counts[left] >= counts[right] ? left : right).join('');
    return { counts, type };
  }

  return { AXES, POLE_NAME, AXIS_LABEL, QUESTIONS, ADVANCED_QUESTIONS, scoreAnswers };
})();
