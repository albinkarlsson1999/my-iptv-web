const CHANNELS_URL = import.meta.env.VITE_CHANNELS_URL

export async function fetchSelectedIds() {
    const response = await fetch(CHANNELS_URL);
    if (!response.ok) throw new Error("Could not load channels.txt");
    const text = await response.text();

    return text
        .split("\n")
        .map((line) => line.trim())
        .filter((line) => line.length > 0 && !line.startsWith("#"))
}