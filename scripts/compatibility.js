const compatibility = (() => {
  const { TYPES } = characterData;
  const { profiles, pairings, preferences } = compatibilityData;
  const priorities = { romance: [2, 0, 3, 1], friendship: [0, 3, 1, 2] };
  const outingPace = {
    EE: ['Leave time afterwards to talk through the best bits together.', '終わった後に、楽しかったところを語り合う時間も取ってみて。'],
    EI: ['Build in both a lively stretch and a quiet stop where conversation can happen at its own pace.', 'にぎやかに楽しむ時間と、静かな場所で自分たちのペースで話せる時間の両方を取ってみて。'],
    II: ['Pick an off-peak time so there is room to linger quietly together.', '混む時間を外して、二人で静かにのんびりできる余裕を作ってみて。'],
  };
  const typeOrEmpty = type => Object.hasOwn(TYPES, type) ? type : '';

  function readHash(hash) {
    const [, query] = hash.split('?');
    const params = new URLSearchParams(query);
    return {
      you: typeOrEmpty(params.get('you')),
      other: typeOrEmpty(params.get('other')),
      mode: params.get('mode') === 'friendship' ? 'friendship' : 'romance',
    };
  }

  function href({ you, other, mode }) {
    const params = new URLSearchParams();
    if (you) params.set('you', you);
    if (other) params.set('other', other);
    if (mode) params.set('mode', mode);
    return params.size ? `#compatibility?${params}` : '#compatibility';
  }

  function describe({ you, other, mode }, language) {
    const pair = [you, other];
    const sameType = you === other;
    const index = language === 'ja' ? 1 : 0;
    const copy = line => line[index];
    const [left, right] = pair.map(type => copy(profiles[type].motif));
    const pairing = pairings[pair.map(type => TYPES[type].group).sort().join('-')];
    const story = pairing[mode];
    const axes = priorities[mode];
    const differences = axes.filter(axis => you[axis] !== other[axis]);
    const shared = axes.filter(axis => you[axis] === other[axis]);
    const points = [...differences, ...shared].slice(0, 2).map(axis => {
      const key = [you[axis], other[axis]].sort().join('');
      return preferences[axis][key];
    });
    const energy = [you[0], other[0]].sort().join('');
    const duo = mode === 'romance' ? ['Sweethearts', '恋のペア'] : ['Pals', 'なかよしペア'];
    const names = sameType
      ? (index ? `おそろいの${left}` : `Twin ${left}`)
      : (index ? `${left}と${right}` : `${left} & ${right}`);

    return {
      title: index ? `${names}｜${duo[1]}` : `${names} ${duo[0]}`,
      dynamic: copy(story.dynamic),
      strength: copy(pairing.strength),
      challenges: points.map(point => copy(point.challenge)),
      advice: [copy(story.advice), copy(points[0].repair)],
      activity: [copy(story.activity), copy(outingPace[energy])],
      people: (sameType ? [you] : pair).map(type => {
        const { strength, voice, need } = profiles[type];
        return { type, strength: copy(strength), voice: copy(voice), need: copy(need) };
      }),
    };
  }

  return { readHash, href, describe };
})();
