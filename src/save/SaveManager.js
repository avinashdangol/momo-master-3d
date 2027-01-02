import { cleanOwner } from '../data/owner.js';
import { KEEPSAKES } from '../data/market.js';
import { RIDE_IDS } from '../data/rides.js';
import { CITIES, SHOP } from '../data/shop.js';

const PROGRESS_KEY = 'momo-master-3d/progress';
const SETTINGS_KEY = 'momo-master-3d/settings';
const VERSION = 3;

/** Upgrades older saves one version at a time, e.g. { 1: (data) => ({ ...data, newField: 0 }) }. */
const MIGRATIONS = {
  // Version 2 added days, cities and the shop.
  1: (data) => ({ ...data, day: 1, city: 'kathmandu', levels: {} }),
  // Since version 3 the buff momos are there from the start. Whoever bought them gets the money back.
  2: (data) => ({ ...data, money: data.money + (data.levels?.buff_momo === 1 ? 600 : 0) + (data.levels?.buff_jhol_momo === 1 ? 1100 : 0) }),
};

/** Newer counts. Saves from before they existed start at zero. */
const LATER_COUNTS = ['streak', 'bestStreak', 'goalsReached', 'restedGuests'];
const COUNTS = ['money', 'platesServed', 'perfectPlates', 'customersLost'];
export const DEFAULT_SETTINGS = Object.freeze({ street: 0.6, effects: 0.8, meaning: true, landscape: true, muted: false, vibration: true, fog: true, reflections: true, place: 'street', ride: 'bicycle', ...cleanOwner() });

/** Saves in the browser. A full, blocked or damaged storage must never stop the game. */
export class SaveManager {
  constructor(storage) {
    this.storage = storage;
  }

  loadProgress() {
    let save = this.#read(PROGRESS_KEY);
    if (!save || !Number.isInteger(save.version) || save.version > VERSION) return null;
    while (save.version < VERSION) {
      const migrate = MIGRATIONS[save.version];
      if (!migrate) return null;
      save = { version: save.version + 1, data: migrate(save.data) };
    }
    const { data } = save;
    if (!data || !COUNTS.every((name) => Number.isSafeInteger(data[name]) && data[name] >= 0)) return null;
    // Unknown or impossible purchases are dropped, everything else is kept.
    const levels = Object.fromEntries(SHOP.map(({ id, prices }) => [id, data.levels?.[id], prices.length])
      .filter(([, level, most]) => Number.isInteger(level) && level > 0 && level <= most));
    return {
      ...Object.fromEntries(COUNTS.map((name) => [name, data[name]])),
      ...Object.fromEntries(LATER_COUNTS.map((name) => [name, Number.isSafeInteger(data[name]) && data[name] >= 0 ? data[name] : 0])),
      day: Number.isSafeInteger(data.day) && data.day > 0 ? data.day : 1,
      city: Object.hasOwn(CITIES, data.city) ? data.city : 'kathmandu',
      levels,
      home: data.home ?? null,
      ...(data.homes && typeof data.homes === 'object' && { homes: data.homes }),
      souvenirs: Array.isArray(data.souvenirs) ? KEEPSAKES.filter((id) => data.souvenirs.includes(id)) : [],
    };
  }

  /** Returns false when the browser refused to save. */
  saveProgress(data) {
    return this.#write(PROGRESS_KEY, { version: VERSION, data });
  }

  /** `heavy` tells whether fog and reflections are on until the player decides. */
  loadSettings(heavy = true) {
    const saved = this.#read(SETTINGS_KEY) ?? {};
    const volume = (name) => (saved[name] >= 0 && saved[name] <= 1 ? Number(saved[name]) : DEFAULT_SETTINGS[name]);
    const choice = (name) => (typeof saved[name] === 'boolean' ? saved[name] : heavy);
    return { street: volume('street'), effects: volume('effects'), meaning: saved.meaning !== false, landscape: saved.landscape !== false, muted: saved.muted === true, vibration: saved.vibration !== false, fog: choice('fog'), reflections: choice('reflections'), place: saved.place === 'basantapur' ? 'basantapur' : 'street', ride: RIDE_IDS.includes(saved.ride) ? saved.ride : DEFAULT_SETTINGS.ride, ...cleanOwner(saved) };
  }

  saveSettings(settings) {
    return this.#write(SETTINGS_KEY, settings);
  }

  #read(key) {
    try {
      const value = JSON.parse(this.storage.getItem(key));
      return value && typeof value === 'object' ? value : null;
    } catch {
      return null;
    }
  }

  #write(key, value) {
    try {
      this.storage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }
}

/** Reading `localStorage` itself can fail when a browser blocks site data. */
export function browserStorage() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}
