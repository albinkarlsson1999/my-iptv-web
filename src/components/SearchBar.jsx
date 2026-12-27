export default function SearchBar({value, onChange}) {
    return (
        <input
            type="search"
            placeholder="Search channels"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            />
    )
}