export default function SearchBox({ value, onChange }) {
    return (
        <label className="search-label">
            Find contacts by name
            <input
                className="search-input"
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
            />
        </label>
    );
}