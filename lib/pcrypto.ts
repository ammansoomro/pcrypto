/**
 * pcrypto.ts — TypeScript port of the "PCrypto" encryption.
 *
 * Faithful port of the reference PCrypto.encrypt(...). Implements the in-house
 * "Square" block cipher (CBC mode, all-zero IV, zero padding) keyed by a fixed
 * encryption key.
 *
 * Output format:
 *   <8 hex chars = original plaintext byte-length> + <hex of ciphertext bytes>
 *
 *   encrypt("Demo$Pass123") -> "0000000c19cc433c308d14d899e02920de18437a"
 *                              ^^^^^^^^ length = 0x0c = 12 bytes
 *
 * All 32-bit arithmetic is forced unsigned via `>>> 0`.
 */

// --- Square encryption tables (stored as 32-bit ints) ---
// Te: round T-table (S-box + MDS diffusion). Used in rounds 1..7.
// prettier-ignore
const _Te: number[] = [649179543,-1479618967,-1329347725,1251317215,-296068428,44936623,-588781765,100794884,-682799718,-867941240,-117703933,1183945175,336333848,2089256955,379691447,-263171936,-1463039133,-1452841010,-61582168,-1830953649,-901364084,1687130091,-689839817,-766620004,-437194731,-218235633,-235078643,-924062941,-17172217,-1178286979,773462580,-1301385508,-497131844,-352979681,-1580413843,1653444079,605822008,-95005012,-985447546,-134283767,151455502,-1553899070,-34015227,-1619692054,-346465870,-184549621,84083462,1713513028,1804241633,-2033069737,890442534,-940642775,1837664485,0,302911004,1546925160,1058346282,1971355893,1234474205,-790371533,-1024594641,716551583,-179088474,1696801606,-582268010,-918075506,957814574,480749499,1167102165,1597322602,145468323,-1646733243,1035516037,-1797267637,-783331426,-111716434,1536858817,1133679313,-1730421949,756751158,1144798328,-1379350427,1587124679,201589768,1737395945,-706682827,-1932011685,-2021818886,2055570943,951827331,-1069531008,1949051992,1312438900,-817543798,-420351721,-968736124,-1352309302,1612718144,-1019133566,672667696,-1770884380,1864705354,1083413459,-1871679264,1513502316,251987210,-470617583,487262998,279159731,-1954973198,-1041437651,403179536,1764173646,1395732834,1446130276,800503449,-2072216328,632336533,503974420,-1787595802,-312779850,-1921287178,750237595,1988198903,-2083335599,386731290,-1100322092,1780885068,1470013129,-396863312,1369218253,1887667187,-1670089496,548647827,28093613,1345335392,-1904575756,-1150719534,-1720223762,286199582,128888489,1663115586,-1747001783,-2049912747,1915629148,1285003227,806359072,430220477,1570281669,229157029,-1982540707,-1201116976,1999449434,-1503501628,2066295122,-1217565222,974525996,-615954030,-1703512340,-1127757957,-840374235,-1228816009,1335269081,1496790894,-622467777,-1412773279,-369822691,-823531225,-1520213050,907153956,-1279081871,531015353,1007948840,834452621,-2133601453,2015897680,78622635,1898917726,-538515911,1814307912,-162377052,-1077492103,362848437,453576978,851295631,1636601069,-1529884821,-413311558,856756514,-513843266,50397442,-1161443969,1419747275,1195195770,329425585,1486592963,-1362507417,1295727478,935247497,-212774494,723065138,555687742,1094664062,-463709000,598913681,-990908629,-565556588,-1563570833,884981643,1002093185,-1318096930,-1402706744,-1629890233,-520883437,1111375484,699708573,195734177,-1847796659,-1965697697,168166924,-1245659019,-2105639172,-269027815,-1436129588,-1267962664,2038727933,-1821281822,1211644016,1052359047,656219450,-2122350594,1386061263,-666351472,1753975779,2116692564,-1680156095,447063487,1429418854,1937933041,1262041458,-1881745831,-2005370640,2139522809,-67438079,-639310787,2099981142,246000039,572399164,1854507495,-1604296512,-1117033514,-873797087,-11184726,-733197160,-319293669,-740105679];

// Se: final-round substitution box (byte values). Used in round 8.
// prettier-ignore
const _Se: number[] = [177,206,195,149,90,173,231,2,77,68,251,145,12,135,161,80,203,103,84,221,70,143,225,78,240,253,252,235,249,196,26,110,94,245,204,141,28,86,67,254,7,97,248,117,89,255,3,34,138,209,19,238,136,0,14,52,21,128,148,227,237,181,83,35,75,71,23,167,144,53,171,216,184,223,79,87,154,146,219,27,60,200,153,4,142,224,215,125,133,187,64,44,58,69,241,66,101,32,65,24,114,37,147,112,54,5,242,11,163,121,236,8,39,49,50,182,124,176,10,115,91,123,183,129,210,13,106,38,158,88,156,131,116,179,172,48,122,105,119,15,174,33,222,208,46,151,16,164,152,168,212,104,45,98,41,109,22,73,118,199,232,193,150,55,229,202,244,233,99,18,194,166,20,188,211,40,175,47,230,36,82,198,160,9,189,140,207,93,17,95,1,197,159,61,162,155,201,59,190,81,25,31,63,92,178,239,74,205,191,186,111,100,217,243,62,180,170,220,213,6,192,126,246,102,108,132,113,56,185,29,127,157,72,139,42,218,165,51,130,57,214,120,134,250,228,43,169,30,137,96,107,234,85,76,247,226];

// Round keys derived from the fixed encryption key (first 16 bytes used).
// roundKeys_e[0] is the input whitening key; [1..7] feed rounds 1..7 (Te);
// [8] feeds round 8 (Se).
// prettier-ignore
const _RKE: number[][] = [[270340894,402916884,17242390,118886408],[454755340,52363800,35134222,84806406],[454821891,402852379,437981461,521476627],[67574033,470029066,102695455,420091916],[269884185,202508307,168626700,319230464],[538250283,738657336,638193204,890051636],[1946165623,1476863311,2114792315,1258305359],[-83140160,-1559477105,-587108364,-1778296645],[2101221361,1579424672,1714823113,1176836488]];

const Te: number[] = _Te.map((v) => v >>> 0);
const Se: number[] = _Se.map((v) => v >>> 0);
const RKE: number[][] = _RKE.map((row) => row.map((v) => v >>> 0));

function rotl(x: number, n: number): number {
  x >>>= 0;
  return ((x << n) | (x >>> (32 - n))) >>> 0;
}

/** One Square round on 4 state words; mirrors Square.round(). */
function squareRound(text: number[], T: number[], key: number[]): number[] {
  const [a, b, c, d] = text;
  const out = [0, 0, 0, 0];
  for (let col = 0; col < 4; col++) {
    const s = 8 * col;
    out[col] =
      (T[(a >>> s) & 0xff] ^
        rotl(T[(b >>> s) & 0xff], 8) ^
        rotl(T[(c >>> s) & 0xff], 16) ^
        rotl(T[(d >>> s) & 0xff], 24) ^
        key[col]) >>>
      0;
  }
  return out;
}

/** Encrypt one 16-byte block; mirrors Square.blockEncrypt(). */
function blockEncrypt(block16: Uint8Array): Uint8Array {
  const text: number[] = [];
  for (let i = 0; i < 4; i++) {
    const o = 4 * i;
    const w =
      ((block16[o] & 0xff) ^
        ((block16[o + 1] & 0xff) << 8) ^
        ((block16[o + 2] & 0xff) << 16) ^
        ((block16[o + 3] & 0xff) << 24)) >>>
      0;
    text.push((w ^ RKE[0][i]) >>> 0);
  }
  let state = text;
  for (let r = 1; r < 8; r++) {
    state = squareRound(state, Te, RKE[r]);
  }
  state = squareRound(state, Se, RKE[8]);
  const out = new Uint8Array(16);
  for (let i = 0; i < 4; i++) {
    const w = state[i];
    out[4 * i] = w & 0xff;
    out[4 * i + 1] = (w >>> 8) & 0xff;
    out[4 * i + 2] = (w >>> 16) & 0xff;
    out[4 * i + 3] = (w >>> 24) & 0xff;
  }
  return out;
}

function toHex(bytes: Uint8Array): string {
  let s = "";
  for (let i = 0; i < bytes.length; i++) {
    s += bytes[i].toString(16).padStart(2, "0");
  }
  return s;
}

/** UTF-8 encode a string to bytes (browser + node safe). */
function utf8Bytes(str: string): Uint8Array {
  return new TextEncoder().encode(str);
}

/**
 * Encrypt a password string into the PCrypto hex format.
 *
 * @param plaintext the password to encrypt
 * @returns lowercase hex string: 8-char length prefix + ciphertext hex
 */
export function encrypt(plaintext: string): string {
  const pb = utf8Bytes(plaintext);
  const n = pb.length;
  const padded = Math.ceil(n / 16) * 16 || 0; // zero-pad to a 16-byte multiple
  const buf = new Uint8Array(padded);
  buf.set(pb);
  let mask: Uint8Array<ArrayBufferLike> = new Uint8Array(16); // all-zero IV
  const out = new Uint8Array(padded);
  let outOff = 0;
  for (let off = 0; off < padded; off += 16) {
    const blk = new Uint8Array(16);
    for (let i = 0; i < 16; i++) blk[i] = buf[off + i] ^ mask[i]; // CBC chaining
    const enc = blockEncrypt(blk);
    mask = enc;
    out.set(enc, outOff);
    outOff += 16;
  }
  const lenPrefix = (n >>> 0).toString(16).padStart(8, "0");
  return lenPrefix + toHex(out);
}

/** Original byte-length encoded in the first 8 hex chars of a PCrypto value. */
export function decodeLength(pcrypto: string): number {
  return parseInt(pcrypto.slice(0, 8), 16);
}

/** Split a PCrypto value into its length prefix and ciphertext halves. */
export function splitPcrypto(pcrypto: string): { length: string; cipher: string } {
  return { length: pcrypto.slice(0, 8), cipher: pcrypto.slice(8) };
}

/** Known-answer test vector (demo input) for regression checking. */
export const KAT = {
  input: "Demo$Pass123",
  expected: "0000000c19cc433c308d14d899e02920de18437a",
} as const;

/** Run the self-test against the known vector. */
export function selftest(): { ok: boolean; got: string; expected: string } {
  const got = encrypt(KAT.input);
  return { ok: got === KAT.expected, got, expected: KAT.expected };
}
