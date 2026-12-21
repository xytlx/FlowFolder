// Adapted from XytlxZipReed, MIT. See vendor/XytlxZipReed.LICENSE.txt.
import { inspect } from './paths.mjs';

// ZIP32, Store/Deflate. The reader never inflates or executes any payload.
// All offsets and lengths are checked against the next record boundary.
export const MAX_BYTES = 128 * 1024 * 1024;
const maxEntries = 10000;
const utf = new TextEncoder();
const locSig = 0x04034b50, cenSig = 0x02014b50, endSig = 0x06054b50;
const view = a => new DataView(a.buffer, a.byteOffset, a.byteLength);
const equal = (a, b) => a.length === b.length && a.every((v, i) => b[i] === v);
const check = (ok, code = 'damaged') => { if (!ok) throw new Error(code); };

const crcTable = Uint32Array.from({length: 256}, (_, i) => {
  let n = i;
  for (let k = 0; k < 8; k++) n = (n >>> 1) ^ ((n & 1) ? 0xedb88320 : 0);
  return n;
});
export function crc32(a) {
  let n = -1;
  for (const b of a) n = crcTable[(n ^ b) & 255] ^ (n >>> 8);
  return (n ^ -1) >>> 0;
}

function decode(raw) {
  try {return new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(raw)}
  catch {return null}
}

function unicodeExtra(a, raw) {
  const d = view(a);
  let path = null;
  for (let i = 0; i < a.length;) {
    check(i + 4 <= a.length);
    const type = d.getUint16(i, true), len = d.getUint16(i + 2, true);
    i += 4;
    check(i + len <= a.length);
    check(type !== 1, 'zip64');
    check(type !== 0x9901, 'encrypted');
    if (type === 0x7075 && len > 5 && a[i] === 1 && d.getUint32(i + 1, true) === crc32(raw)) {
      const text = decode(a.subarray(i + 5, i + len), 'utf-8');
      check(text !== null && (path === null || path === text));
      path = text;
    }
    i += len;
  }
  return path;
}

function pathBudget(raw, total) {
  check(raw.length <= 2048 && total <= 2 * 1024 * 1024, 'limit');
  let count = 0;
  for (const c of raw) if (c === 47) count++;
  check(count <= 100, 'limit');
  return count;
}

export function readZip(a) {
  check(a.length <= MAX_BYTES, 'limit');
  const d = view(a);
  const u16 = i => d.getUint16(i, true), u32 = i => d.getUint32(i, true);
  let end = a.length - 22;
  const low = Math.max(0, end - 65535);
  while (end >= low && (u32(end) !== endSig || end + 22 + u16(end + 20) !== a.length)) end--;
  check(end >= low);
  const count = u16(end + 10), start = u32(end + 16);
  check(!u16(end + 4) && !u16(end + 6) && u16(end + 8) === count, 'split');
  check(count !== 65535 && start !== 0xffffffff && u32(end + 12) !== 0xffffffff, 'zip64');
  check(count > 0, 'empty');
  check(count <= maxEntries, 'limit');
  check(start + u32(end + 12) === end);
  const entries = [];
  let p = start, total = 0, textBytes = 0, segmentsSeen = 0;
  for (let i = 0; i < count; i++) {
    check(p + 46 <= end && u32(p) === cenSig);
    const flags = u16(p + 8), method = u16(p + 10), crc = u32(p + 16);
    const size = u32(p + 20), full = u32(p + 24), offset = u32(p + 42);
    const n = u16(p + 28), x = u16(p + 30), c = u16(p + 32);
    check(n && p + 46 + n + x + c <= end);
    check(!u16(p + 34), 'split');
    check(!(flags & 0x2041), 'encrypted');
    check(!(flags & ~0x80e) && (method === 0 || method === 8), 'method');
    check(![size, full, offset].includes(0xffffffff), 'zip64');
    check(method !== 0 || full === size);
    const raw = a.subarray(p + 46, p + 46 + n);
    segmentsSeen += pathBudget(raw, total += n);
    check(segmentsSeen <= 100000, 'limit');
    check(!raw.includes(0));
    const dir = raw.at(-1) === 47;
    const attrs = u32(p + 38), type = (attrs >>> 16) & 0xf000;
    check([0, 0x4000, 0x8000].includes(type) && !(attrs & 0x400), 'special');
    check(!(type === 0x4000 || (attrs & 16)) || dir, 'special');
    check(!dir || (!full && !crc));
    const extra = unicodeExtra(a.subarray(p + 46 + n, p + 46 + n + x), raw);
    check(offset + 30 <= start && u32(offset) === locSig);
    check(u16(offset + 6) === flags && u16(offset + 8) === method && u16(offset + 26) === n);
    const dataAt = offset + 30 + n + u16(offset + 28);
    check(dataAt + size <= start && equal(a.subarray(offset + 30, offset + 30 + n), raw));
    const local = unicodeExtra(a.subarray(offset + 30 + n, dataAt), raw);
    check(!extra || !local || extra === local);
    let name = extra || local;
    if ((flags & 0x800) || (!name && raw.every(v => v < 128))) {
      const declared = decode(raw, 'utf-8');
      if (declared !== null) {
        check(!name || name === declared);
        name = declared;
      }
    }
    if (name !== null) {
      check(name.endsWith('/') === dir);
      const decoded = utf.encode(name);
      const depth = pathBudget(decoded, textBytes += decoded.length);
      if (extra || local) segmentsSeen += depth;
      check(segmentsSeen <= 100000, 'limit');
    }
    const descriptor = !!(flags & 8);
    for (const [k, expected] of [[14, crc], [18, size], [22, full]]) {
      check(u32(offset + k) === expected || (descriptor && !u32(offset + k)));
    }
    entries.push({raw, name, dir, method, crc, full, offset, descriptor, stamp: u32(p + 12),
      data: a.subarray(dataAt, dataAt + size), dataEnd: dataAt + size});
    p += 46 + n + x + c;
  }
  check(p === end);
  const sorted = [...entries].sort((b, c) => b.offset - c.offset);
  check(sorted[0].offset === 0);
  sorted.forEach((e, i) => {
    const next = sorted[i + 1]?.offset ?? start;
    const gap = next - e.dataEnd;
    if (!e.descriptor) return check(gap === 0);
    check(gap === 12 || (gap === 16 && u32(e.dataEnd) === 0x08074b50));
    check(u32(next - 12) === e.crc && u32(next - 8) === e.data.length && u32(next - 4) === e.full);
  });
  return entries;
}

function header(entry, raw, offset, central, flags) {
  const h = new Uint8Array(central ? 46 : 30);
  const d = view(h);
  const short = (i, n) => d.setUint16(i, n, true), long = (i, n) => d.setUint32(i, n, true);
  const t = central ? 6 : 4;
  long(0, central ? cenSig : locSig);
  short(t, 20);
  short(t + 2, flags);
  short(t + 4, entry.method);
  long(t + 6, entry.stamp);
  long(t + 10, entry.crc);
  long(t + 14, entry.data.length);
  long(t + 18, entry.full);
  short(t + 22, raw.length);
  if (central) {
    short(4, 20);
    long(38, entry.dir ? 16 : 0);
    long(42, offset);
  }
  return h;
}

function pack(entries) {
  let offset = 0, size = 0, total = 0, segmentsSeen = 0;
  const parts = [], directory = [];
  for (const e of entries) {
    const raw = e.raw;
    segmentsSeen += pathBudget(raw, total += raw.length);
    check(segmentsSeen <= 100000, 'limit');
    parts.push(header(e, raw, offset, false, e.flags), raw, e.data);
    directory.push(header(e, raw, offset, true, e.flags), raw);
    offset += 30 + raw.length + e.data.length;
    size += 46 + raw.length;
  }
  check(offset + size + 22 <= MAX_BYTES, 'limit');
  const end = new Uint8Array(22);
  const d = view(end);
  d.setUint32(0, endSig, true);
  d.setUint16(8, entries.length, true);
  d.setUint16(10, entries.length, true);
  d.setUint32(12, size, true);
  d.setUint32(16, offset, true);
  return new Blob([...parts, ...directory, end], {type: 'application/zip'});
}

export function writeZip(entries, names) {
  check(entries.length > 0 && entries.length === names.length && entries.length <= maxEntries);
  const items = entries.map((e, i) => {
    const name = names[i];
    check(typeof name === 'string' && e.dir === name.endsWith('/'), 'unsafe');
    pathBudget(utf.encode(name), 0);
    return {name, dir: e.dir};
  });
  check(!inspect(items).some(row => row.length), 'unsafe');
  return pack(entries.map((e, i) => ({...e, raw: utf.encode(names[i]), flags: 0x800})));
}
