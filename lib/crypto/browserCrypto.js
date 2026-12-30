const { Buffer } = require("buffer");

const webcrypto = globalThis.crypto;

function randomBytes(size, callback) {
  const bytes = new Uint8Array(size);
  webcrypto.getRandomValues(bytes);
  const buffer = Buffer.from(bytes);
  if (typeof callback === "function") {
    queueMicrotask(() => callback(null, buffer));
    return;
  }
  return buffer;
}

function randomFillSync(target, offset = 0, size = target.length - offset) {
  const bytes = new Uint8Array(size);
  webcrypto.getRandomValues(bytes);
  target.set(bytes, offset);
  return target;
}

function randomFill(target, offset, size, callback) {
  if (typeof offset === "function") {
    callback = offset;
    offset = 0;
    size = target.length;
  } else if (typeof size === "function") {
    callback = size;
    size = target.length - offset;
  }
  try {
    randomFillSync(target, offset ?? 0, size ?? target.length);
    if (typeof callback === "function") queueMicrotask(() => callback(null, target));
  } catch (error) {
    if (typeof callback === "function") queueMicrotask(() => callback(error));
    else throw error;
  }
}

module.exports = {
  webcrypto,
  randomBytes,
  rng: randomBytes,
  pseudoRandomBytes: randomBytes,
  prng: randomBytes,
  randomFill,
  randomFillSync,
};
module.exports.default = module.exports;
