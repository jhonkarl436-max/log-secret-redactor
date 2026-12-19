import fs from 'node:fs';

const files = fs.readdirSync('/input');
const inFile = files[0];
const id = inFile.slice(0, -3);
const text = fs.readFileSync('/input/' + inFile).toString('utf8');

let pass1 = text;
if (text.includes('_')) {
  const re1 = /(?:sk|pk|mfk)_[A-Za-z0-9_-]{12,}/y;
  let pos = 0;
  let lastEmitted = 0;
  let out1 = '';
  let matched1 = false;
  let u;
  while ((u = text.indexOf('_', pos)) !== -1) {
    let start;
    if (u >= 2 && (text.slice(u - 2, u) === 'sk' || text.slice(u - 2, u) === 'pk')) {
      start = u - 2;
    } else if (u >= 3 && text.slice(u - 3, u) === 'mfk') {
      start = u - 3;
    } else {
      pos = u + 1;
      continue;
    }
    if (start < lastEmitted) {
      pos = u + 1;
      continue;
    }
    re1.lastIndex = start;
    const match = re1.exec(text);
    if (match) {
      out1 += text.slice(lastEmitted, start) + '[KEY]';
      lastEmitted = re1.lastIndex;
      pos = re1.lastIndex;
      matched1 = true;
    } else {
      pos = u + 1;
    }
  }
  if (matched1) {
    out1 += text.slice(lastEmitted);
    pass1 = out1;
  }
}

const emailChars = new Uint8Array(128);
for (let c = 0; c < 128; c++) {
  if (
    (c >= 65 && c <= 90) ||
    (c >= 97 && c <= 122) ||
    (c >= 48 && c <= 57) ||
    c === 46 ||
    c === 95 ||
    c === 37 ||
    c === 43 ||
    c === 45
  ) {
    emailChars[c] = 1;
  }
}

let pass2 = pass1;
if (pass1.includes('@')) {
  const re2 = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/y;
  let pos = 0;
  let lastEmitted = 0;
  let out2 = '';
  let matched2 = false;
  let at;
  while ((at = pass1.indexOf('@', pos)) !== -1) {
    let start = at;
    while (start > lastEmitted) {
      const code = pass1.charCodeAt(start - 1);
      if (code < 128 && emailChars[code]) {
        start--;
      } else {
        break;
      }
    }
    if (start === at) {
      pos = at + 1;
      continue;
    }
    re2.lastIndex = start;
    const match = re2.exec(pass1);
    if (match) {
      out2 += pass1.slice(lastEmitted, start) + '[EMAIL]';
      lastEmitted = re2.lastIndex;
      pos = re2.lastIndex;
      matched2 = true;
    } else {
      pos = at + 1;
    }
  }
  if (matched2) {
    out2 += pass1.slice(lastEmitted);
    pass2 = out2;
  }
}

let hasDigit = false;
const digits = '0123456789';
for (let i = 0; i < digits.length; i++) {
  if (pass2.includes(digits[i])) {
    hasDigit = true;
    break;
  }
}

let pass3 = pass2;
if (hasDigit) {
  const re3 = /\b\d{4}[- ]?\d{4}[- ]?\d{4}[- ]?\d{4}\b/g;
  let match;
  let lastIndex = 0;
  let out3 = '';
  let matched3 = false;
  while ((match = re3.exec(pass2)) !== null) {
    out3 += pass2.slice(lastIndex, match.index) + '[CARD]';
    lastIndex = re3.lastIndex;
    matched3 = true;
  }
  if (matched3) {
    out3 += pass2.slice(lastIndex);
    pass3 = out3;
  }
}

fs.writeFileSync('/output/' + id + '.out', pass3, 'utf8');
