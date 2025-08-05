export default function Contact({ id, name, number, onDelete }) {
    return (
        <li className="item">
            <p className="text">{name}: {number}</p>
            <button className="button" onClick={() => onDelete(id)}>Delete</button>
        </li>
    );
}