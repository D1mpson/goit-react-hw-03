import Contact from "../Contact/Contact";

export default function ContactList({ defaultContacts, onDelete }) {
    
    

    return (
        <ul>
            {defaultContacts.map(contact => (
                <Contact 
                    key={contact.id}
                    name={contact.name}
                    number={contact.number}
                    id={contact.id}
                    deleteContact={onDelete}
                />
            ))}
        </ul>
    );
}
