// Finds where the speaker is in the script from the last words the recognizer heard.
(function (root) {
  const normalize = w => w.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
  const tokens = text => text.split(/\s+/).map(normalize).filter(Boolean);

  function distance(a, b) {
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const row = [i];
      for (let j = 1; j <= b.length; j++)
        row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = row;
    }
    return prev[b.length];
  }

  function same(a, b) {
    if (a === b) return true;
    const n = Math.min(a.length, b.length);
    return n >= 4 && distance(a, b) <= (n >= 7 ? 2 : 1);
  }

  // Length of the longest common subsequence, allowing near-misses.
  function common(a, b) {
    let prev = new Array(b.length + 1).fill(0);
    for (let i = 1; i <= a.length; i++) {
      const row = [0];
      for (let j = 1; j <= b.length; j++)
        row[j] = same(a[i - 1], b[j - 1]) ? prev[j - 1] + 1 : Math.max(prev[j], row[j - 1]);
      prev = row;
    }
    return prev[b.length];
  }

  // script: normalized words. pos: index of the next unread word. heard: normalized words, newest last.
  // Returns the new pos (unchanged when not sure).
  function follow(script, pos, heard) {
    const tail = heard.slice(-6);
    if (!tail.length) return pos;
    const last = tail[tail.length - 1];
    let best = null;
    for (let end = Math.max(0, pos - 15); end < Math.min(script.length, pos + 30); end++) {
      if (!same(script[end], last)) continue;
      const score = common(tail, script.slice(Math.max(0, end - 7), end + 1));
      const gap = end - pos;                       // 0 = exactly the next word
      const next = gap >= 0 && gap <= 2 && last.length >= 2;
      const enough = next || (gap > 2 && score >= (gap > 12 ? 3 : 2)) || (gap < -1 && score >= 4);
      if (!enough) continue;
      const value = score - Math.abs(gap) * 0.08;
      if (!best || value > best.value) best = { end, value };
    }
    return best ? best.end + 1 : pos;
  }

  const api = { normalize, tokens, follow };
  if (typeof module !== 'undefined') module.exports = api; else root.Follow = api;
})(this);
