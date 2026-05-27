export default function Contact({name, number, id, deleteContact }) {
    return (
        <li>
            <div>
                <p>{name}</p>
                <p>{number}</p>
                <button onClick={() => deleteContact(id)}>Delete</button>
            </div>
        </li>
    );
}
