import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';
import { createFakeContact } from '../utils/createFakeContact.js';

const DEFAULT_COUNT = Number(process.argv[2]) || 5;

export const generateContacts = async (count = DEFAULT_COUNT) => {
  const current = await readContacts();
  const newOnes = Array.from({ length: count }, () => createFakeContact());
const updated = current.concat(newOnes);
await writeContacts(updated);
console.log(`✅ Generated ${newOnes.length}. Total: ${updated.length}`);
};

generateContacts();
// const generateContacts = async (number) => {
//     const current = await readContacts();
//     const newOnes = Array.from({ length: number }, createFakeContact());
//     const updated = current.concat(newOnes);
//     await writeContacts(updated);
//     console.log(`Generated ${number} new contacts.`);
// };

// generateContacts(5);
