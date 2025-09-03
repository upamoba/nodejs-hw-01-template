import { PATH_DB } from '../constants/contacts.js';
import { readFile } from 'node:fs/promises';

export const readContacts = async () => {
  try {
    const raw = await readFile(PATH_DB, 'utf-8');
    const parsed = raw.trim() ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
   if (error && error.code === 'ENOENT') return [];
    throw error;
  }
};
