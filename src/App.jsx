import { useState, useEffect } from 'react';
import ContactForm from './components/ContactForm/ContactForm';
import ContactList from './components/ContactList/ContactList';
import SearchBox from './components/SearchBox/SearchBox';
import './App.css';

export default function App() {
    const [contacts, setContacts] = useState(() => {
        return JSON.parse(localStorage.getItem('contacts')) || [];
    });
    const [filter, setFilter] = useState('');

    useEffect(() => {
        localStorage.setItem('contacts', JSON.stringify(contacts));
    }, [contacts]);

    const addContact = (newContact) => {
        if (contacts.some(contact => contact.name.toLowerCase() === newContact.name.toLowerCase())) {
            alert(`${newContact.name} is already in contacts.`);
            return;
        }
        setContacts(prev => [...prev, newContact]);
    };

    const deleteContact = (id) => {
        setContacts(prev => prev.filter(contact => contact.id !== id));
    };

    const filteredContacts = contacts.filter(contact =>
        contact.name.toLowerCase().includes(filter.toLowerCase())
    );

    return (
        <div>
            <h1>Phonebook</h1>
            <ContactForm onSubmit={addContact} />
            <SearchBox value={filter} onChange={setFilter} />
            <ContactList contacts={filteredContacts} onDelete={deleteContact} />
        </div>
    );
}