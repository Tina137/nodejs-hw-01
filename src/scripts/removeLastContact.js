import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';
export const removeLastContact = async () => {
  const contactsArr = await readContacts();
  if (contactsArr.length > 0) {
    contactsArr.pop();
    writeContacts(JSON.stringify(contactsArr));
  }
};

removeLastContact();
