import i18next from "i18next";
import instance from "./instance";

// Cached data is shown immediately, then refreshed in the background once it
// is older than FRESH_FOR, so dashboard edits still appear on the site.
const FRESH_FOR = 60 * 1000;
const KEEP_FOR = 7 * 24 * 60 * 60 * 1000;
const STORAGE_PREFIX = "apiCache:";

// The API slows down sharply when it receives many requests at once, so only a
// few run together and the ones needed for the first screen go first.
const MAX_PARALLEL = 4;
const PRIORITY = {
  settings: 0,
  slider: 0,
  sidebar: 0,
  meta: 2,
  favicon: 2,
  testimonies: 2,
  "testimonies-background-image": 2,
};
const DEFAULT_PRIORITY = 1;

const memory = new Map();
const inFlight = new Map();
const queue = [];
let running = 0;

const cacheKey = (url) => `${i18next.resolvedLanguage}:${url}`;

const runNext = () => {
  while (running < MAX_PARALLEL && queue.length > 0) {
    const job = queue.shift();
    running += 1;
    instance
      .get(job.url)
      .then(job.resolve, job.reject)
      .finally(() => {
        running -= 1;
        runNext();
      });
  }
};

const enqueue = (url) =>
  new Promise((resolve, reject) => {
    const priority = PRIORITY[url] ?? DEFAULT_PRIORITY;
    const position = queue.findIndex((job) => job.priority > priority);
    const job = { url, priority, resolve, reject };
    if (position === -1) queue.push(job);
    else queue.splice(position, 0, job);
    // Wait for every component mounting now to enqueue before starting.
    queueMicrotask(runNext);
  });

export const readCache = (url) => {
  if (!url) return null;
  const key = cacheKey(url);
  let entry = memory.get(key);
  if (!entry) {
    try {
      entry = JSON.parse(localStorage.getItem(STORAGE_PREFIX + key));
    } catch {
      entry = null;
    }
    if (entry) memory.set(key, entry);
  }
  return entry && Date.now() - entry.time < KEEP_FOR ? entry : null;
};

export const isFresh = (entry) =>
  Boolean(entry) && Date.now() - entry.time < FRESH_FOR;

// Components asking for the same URL at the same time share one request.
export const fetchShared = (url) => {
  const key = cacheKey(url);
  if (inFlight.has(key)) return inFlight.get(key);

  const request = enqueue(url)
    .then((res) => {
      const entry = { data: res.data, time: Date.now() };
      memory.set(key, entry);
      try {
        localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(entry));
      } catch {
        // Storage is full or blocked: the in-memory copy is enough.
      }
      return entry.data;
    })
    .finally(() => inFlight.delete(key));

  inFlight.set(key, request);
  return request;
};
