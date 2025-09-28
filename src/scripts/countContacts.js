import { readContacts } from '../utils/readContacts.js';
export const countContacts = async () => {
  return await readContacts().then((data) => data.length);
};

console.log(await countContacts());
