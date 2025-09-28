import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';
import { createFakeContact } from '../utils/createFakeContact.js';

export const addOneContact = async () => {
  const contactsArr = await readContacts();
  contactsArr.push(createFakeContact());
  await writeContacts(JSON.stringify(contactsArr));
};

addOneContact();
