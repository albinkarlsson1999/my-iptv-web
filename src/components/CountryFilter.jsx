import { useState } from "react";
import SearchBar from "./SearchBar.jsx";

export default function CountryFilter({ options, selected, onToggle }) {
    const [search, setSearch] = useState("");

    const visible = options.filter((country) =>
        country.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <details>
            <summary>Countries ({selected.size})</summary>
            <SearchBar
                value={search}
                onChange={setSearch}
                placeholder="Search countries"
            />
            <ul>
                {visible.map((country) => (
                    <li key={country.code}>
                        <label>
                            <input
                                type="checkbox"
                                checked={selected.has(country.code)}
                                onChange={() => onToggle(country.code)}
                            />
                            <span>{country.flag} {country.name}</span>
                        </label>
                    </li>
                ))}
            </ul>
        </details>
    );
}