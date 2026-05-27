import { useState, useEffect } from 'react';
import ContactForm from '../ContactForm/ContactForm';
import SearchBox from '../SearchBox/SearchBox';
import ContactList from '../ContactList/ContactList';
import defaultContacts from '../../data/defaultContacts.json';

const getAllSavedContacts = () => {
  const saveContact = localStorage.getItem("contacts");
  return saveContact ? JSON.parse(saveContact) : defaultContacts;
}

export default function App() {
  const [contacts, setContacts] = useState(getAllSavedContacts);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  const visibleContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(filter.toLowerCase()) ||
    contact.number.includes(filter)
  );

  const addContact = (newContact) => {
    setContacts(prev => [...prev, newContact]);
  };

  const deleteContact = (id) => {
    setContacts(prev => prev.filter(contact => contact.id !== id));
  };


  return (
    <div>
      <h1>Phonebook</h1>
      <ContactForm onAdd={addContact} />
      <SearchBox value={filter} onFilter={setFilter} />
      <ContactList defaultContacts={visibleContacts} onDelete={deleteContact} />
    </div>
  );
}