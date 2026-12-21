// Adapted from XytlxZipReed, MIT. See vendor/XytlxZipReed.LICENSE.txt.
// Both tools use the same conservative portability rules. This is not an
// implementation of any particular filesystem's collation tables.
const badChar = /[<>:"\\|?*\u0000-\u001f\u007f-\u009f\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]/gu;
const device = /^(?:aux|con|prn|nul|conin\$|conout\$|(?:com|lpt)[1-9¹²³]) *(?:\.|$)/i;
const bytes = new TextEncoder();
const tooLong = s => s.length > 255 || bytes.encode(s).length > 255;
const keyOf = s => s.normalize('NFC').replace(/[. ]+$/u, '').toUpperCase().normalize('NFC');

function segments(name, dir) {
  if (dir && name.endsWith('/')) name = name.slice(0, -1);
  return name.split('/');
}

function componentIssues(s) {
  const problems = [];
  if (!s || s === '.' || s === '..' || /\p{Surrogate}/u.test(s)) problems.push('unsafe');
  if (s.match(badChar)) problems.push('invalid');
  if (device.test(s)) problems.push('device');
  if (/[. ]$/u.test(s)) problems.push('trailing');
  if (tooLong(s)) problems.push('long');
  return problems;
}

// Group complete subtrees by each sibling name. Mark *all* associated paths,
// including earlier entries and directories that only exist implicitly.
export function inspect(items) {
  const issues = items.map(() => new Map());
  const root = new Map();
  const flagged = new Set();
  items.forEach(({name, dir = false}, i) => {
    const parts = segments(name, dir);
    let siblings = root;
    for (const [j, part] of parts.entries()) {
      for (const code of componentIssues(part)) issues[i].set(code, part);
      const isDir = dir || j < parts.length - 1;
      const key = keyOf(part);
      if (!siblings.has(key)) siblings.set(key, new Map());
      const group = siblings.get(key);
      const variant = (isDir ? 'd' : 'f') + part;
      if (!group.has(variant)) group.set(variant, {ids: [], children: new Map(), explicit: []});
      const branch = group.get(variant);
      branch.ids.push(i);
      if (j === parts.length - 1) {
        branch.explicit.push(i);
        if (branch.explicit.length > 1) {
          issues[branch.explicit[0]].set('duplicate', part);
          issues[i].set('duplicate', part);
        }
      }
      if (group.size > 1) flagged.add(group);
      siblings = branch.children;
    }
  });
  for (const group of flagged) {
    const branches = [...group.entries()];
    const firstKind = branches[0][0].charAt(0);
    const code = branches.some(([k]) => k[0] !== firstKind) ? 'kind' : 'alias';
    for (const [variant, branch] of branches) {
      const peer = branches[0][0] === variant ? branches[1] : branches[0];
      for (const i of branch.ids) issues[i].set(code, items[peer[1].ids[0]].name);
    }
  }
  return issues.map(row => [...row].map(([code, detail]) => ({code, detail})));
}
