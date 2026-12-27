export default function SearchBar({value, onChange, placeholder}) {
    return (
        <input
            type="search"
            placeholder={placeholder}
            aria-label={placeholder}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            />
    )
}