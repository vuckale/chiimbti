const resultHistory = (() => {
  const { TYPES } = characterData;
  const { AXES } = quizData;
  const PREFIX = 'chiikawa-mbti-result:';
  const LEGACY_KEY = 'chiikawa-mbti-last';
  const entries = new Map();

  function idForKey(key) {
    if (key === LEGACY_KEY) return 'legacy';
    if (!key.startsWith(PREFIX)) return null;
    const id = key.slice(PREFIX.length);
    return /^[a-f0-9]{32}$/.test(id) ? id : null;
  }

  function readEntry(id, value) {
    if (id === 'legacy') {
      return Object.hasOwn(TYPES, value) ? { id, type: value, counts: null, completedAt: null } : null;
    }

    let data;
    try {
      data = JSON.parse(value);
    } catch {
      return null;
    }
    if (typeof data?.type !== 'string' || !Object.hasOwn(TYPES, data.type)) return null;
    const { type, counts, completedAt } = data;
    if (!Number.isInteger(completedAt) || completedAt <= 0 || !Number.isFinite(new Date(completedAt).getTime())) return null;
    if (!counts || !AXES.every(([left, right]) =>
      Number.isInteger(counts[left]) && counts[left] >= 0 &&
      Number.isInteger(counts[right]) && counts[right] >= 0 && counts[left] + counts[right] > 0
    )) return null;
    return { id, type, counts, completedAt };
  }

  function load() {
    try {
      for (let index = 0; index < localStorage.length; index += 1) {
        const key = localStorage.key(index);
        const id = key && idForKey(key);
        if (!id) continue;
        const entry = readEntry(id, localStorage.getItem(key));
        if (entry) entries.set(id, entry);
      }
    } catch {
      // Storage may be disabled.
    }
  }

  function list() {
    return [...entries.values()].sort((a, b) => b.completedAt - a.completedAt || a.id.localeCompare(b.id));
  }

  function add({ type, counts }) {
    const id = Array.from(crypto.getRandomValues(new Uint8Array(16)), byte => byte.toString(16).padStart(2, '0')).join('');
    const data = { type, counts, completedAt: Date.now() };
    const entry = { id, ...data };
    entries.set(id, entry);
    try {
      localStorage.setItem(PREFIX + id, JSON.stringify(data));
    } catch {
      // The result is still available for the current visit.
    }
    return entry;
  }

  function remove(id) {
    if (!entries.delete(id)) return false;
    try {
      localStorage.removeItem(id === 'legacy' ? LEGACY_KEY : PREFIX + id);
    } catch {
      // Storage may be disabled.
    }
    return true;
  }

  function sync(event) {
    try {
      if (event.storageArea !== localStorage) return false;
      if (event.key === null) {
        entries.clear();
        load();
      } else {
        const id = idForKey(event.key);
        if (!id) return false;
        const entry = readEntry(id, localStorage.getItem(event.key));
        if (entry) entries.set(id, entry);
        else entries.delete(id);
      }
      return true;
    } catch {
      return false;
    }
  }

  load();
  return { list, add, remove, sync, get: id => entries.get(id) };
})();
