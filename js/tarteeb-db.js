// Real IndexedDB storage engine for the live Tarteeb local-first sandbox

const DB_NAME = 'TarteebCVDemoDB';
const DB_VERSION = 1;
const STORE_TASKS = 'tasks';
const STORE_HABITS = 'habits';

const DEFAULT_TASKS = [
  { id: 't1', title: 'Review Ahmed Elalfy interactive CV & live demos', done: true, tag: 'Hiring', createdAt: Date.now() - 3600000 },
  { id: 't2', title: 'Test Offline Simulation mode (IndexedDB persists locally)', done: false, tag: 'Offline', createdAt: Date.now() - 1800000 },
  { id: 't3', title: 'Schedule technical interview with Devmido', done: false, tag: 'Priority', createdAt: Date.now() - 900000 }
];

const DEFAULT_HABITS = [
  { id: 'h1', nameAr: 'قراءة ورد القرآن', nameEn: 'Daily Quran Wird', done: true, streak: 14 },
  { id: 'h2', nameAr: 'بناء ميزة برمجية', nameEn: 'Ship Code Daily', done: true, streak: 21 },
  { id: 'h3', nameAr: 'تمرين فتنساوي', nameEn: 'Fitnessawy Session', done: false, streak: 6 },
  { id: 'h4', nameAr: 'مراجعة التصميم', nameEn: 'Design Critique', done: true, streak: 9 }
];

class TarteebDB {
  constructor() {
    this.db = null;
    this.memoryFallback = { tasks: [...DEFAULT_TASKS], habits: [...DEFAULT_HABITS] };
    this.usingFallback = false;
  }

  async init() {
    if (this.db) return this.db;
    if (!('indexedDB' in window)) {
      this.usingFallback = true;
      return null;
    }
    try {
      this.db = await new Promise((resolve, reject) => {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains(STORE_TASKS)) {
            db.createObjectStore(STORE_TASKS, { keyPath: 'id' });
          }
          if (!db.objectStoreNames.contains(STORE_HABITS)) {
            db.createObjectStore(STORE_HABITS, { keyPath: 'id' });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });

      const tasks = await this.getTasks();
      if (tasks.length === 0) {
        for (const t of DEFAULT_TASKS) await this.put(STORE_TASKS, t);
      }
      const habits = await this.getHabits();
      if (habits.length === 0) {
        for (const h of DEFAULT_HABITS) await this.put(STORE_HABITS, h);
      }
      return this.db;
    } catch {
      this.usingFallback = true;
      return null;
    }
  }

  async getAll(storeName) {
    if (this.usingFallback || !this.db) {
      return [...this.memoryFallback[storeName]];
    }
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  async put(storeName, value) {
    if (this.usingFallback || !this.db) {
      const list = this.memoryFallback[storeName];
      const idx = list.findIndex((i) => i.id === value.id);
      if (idx >= 0) list[idx] = value;
      else list.push(value);
      return value;
    }
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).put(value);
      tx.oncomplete = () => resolve(value);
      tx.onerror = () => reject(tx.error);
    });
  }

  async remove(storeName, id) {
    if (this.usingFallback || !this.db) {
      this.memoryFallback[storeName] = this.memoryFallback[storeName].filter((i) => i.id !== id);
      return;
    }
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async getTasks() {
    const list = await this.getAll(STORE_TASKS);
    return list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  }

  async getHabits() {
    return this.getAll(STORE_HABITS);
  }

  async addTask(title, tag = 'Local') {
    const item = {
      id: `t_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      title: title.trim(),
      done: false,
      tag,
      createdAt: Date.now()
    };
    await this.put(STORE_TASKS, item);
    return item;
  }

  async toggleTask(id) {
    const tasks = await this.getTasks();
    const target = tasks.find((t) => t.id === id);
    if (!target) return null;
    target.done = !target.done;
    await this.put(STORE_TASKS, target);
    return target;
  }

  async deleteTask(id) {
    await this.remove(STORE_TASKS, id);
  }

  async toggleHabit(id) {
    const habits = await this.getHabits();
    const target = habits.find((h) => h.id === id);
    if (!target) return null;
    target.done = !target.done;
    target.streak = target.done ? target.streak + 1 : Math.max(0, target.streak - 1);
    await this.put(STORE_HABITS, target);
    return target;
  }

  async resetDemo() {
    if (this.usingFallback || !this.db) {
      this.memoryFallback = { tasks: [...DEFAULT_TASKS], habits: [...DEFAULT_HABITS] };
      return;
    }
    await new Promise((resolve) => {
      const tx = this.db.transaction([STORE_TASKS, STORE_HABITS], 'readwrite');
      tx.objectStore(STORE_TASKS).clear();
      tx.objectStore(STORE_HABITS).clear();
      tx.oncomplete = () => resolve();
    });
    for (const t of DEFAULT_TASKS) await this.put(STORE_TASKS, t);
    for (const h of DEFAULT_HABITS) await this.put(STORE_HABITS, h);
  }

  async getInspectorSnapshot() {
    const [tasks, habits] = await Promise.all([this.getTasks(), this.getHabits()]);
    const payload = {
      database: DB_NAME,
      engine: this.usingFallback ? 'Memory Fallback' : 'IndexedDB v1 (Local Device)',
      onlineRequired: false,
      recordCount: tasks.length + habits.length,
      tasks: tasks.map(({ id, title, done, tag }) => ({ id, title, done, tag })),
      habits: habits.map(({ id, nameEn, done, streak }) => ({ id, nameEn, done, streak }))
    };
    return payload;
  }
}

export const tarteebDB = new TarteebDB();
