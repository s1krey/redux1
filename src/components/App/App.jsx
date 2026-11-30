import { useSelector } from 'react-redux';
import { ContactForm } from '../ContactForm/ContactForm';
import { ContactList } from '../ContactList/ContactList';
import { Filter } from '../Filter/Filter';
import styles from './App.module.css';

export function App() {
  const contacts = useSelector(state => state.contacts);
  const filter = useSelector(state => state.filter);
  const query = filter.trim().toLowerCase();
  const visibleContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(query)
  );

  return (
    <main className={styles.page}>
      <h1>Книга контактів</h1>
      <ContactForm />
      <section aria-labelledby="contacts-heading">
        <h2 id="contacts-heading">Контакти</h2>
        <Filter />
        <ContactList contacts={visibleContacts} />
      </section>
    </main>
  );
}
