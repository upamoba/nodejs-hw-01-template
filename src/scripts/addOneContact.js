import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';
import { createFakeContact } from '../utils/createFakeContact.js';


export const addOneContact = async () => {
    const current = await readContacts();
    const newContact = createFakeContact();
    current.push(newContact);
    await writeContacts(current);
    console.log('Added new contact:', newContact);
};

addOneContact();
