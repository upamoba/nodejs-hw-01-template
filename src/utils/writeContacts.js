import { PATH_DB } from '../constants/contacts.js';
import { writeFile } from 'node:fs/promises';

export const writeContacts = async (updatedContacts) => {
    if (!Array.isArray(updatedContacts)) {
        throw new Error('Invalid data format');
    }

    try {
        const json = JSON.stringify(updatedContacts, null, 2);
        await writeFile(PATH_DB, json, 'utf-8');
    } catch (error) {
        console.error('Error writing contacts:', error);
        throw error;
    }
};
