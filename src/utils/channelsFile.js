export function updateChannelsFile(text, selected) {
    const lines = text.trimEnd().split('\n').map((line) => line.trim());

    const kept = lines.filter((line) => line === "" || line.startsWith("#") || selected.has(line));

    const added = [...selected].filter((id) => !lines.includes(id))

    return [...kept, ...added].join('\n') + "\n";
}