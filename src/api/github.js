const CHANNELS_URL = import.meta.env.VITE_CHANNELS_URL
const API_URL = import.meta.env.GITHUB_API_URL

function headers(token) {
    return {
        Accept: "application/vmd.github+json",
        Authorization: `Bearer ${token}`
    };
}

async function fetchFile(token) {
    const response = await fetch(API_URL, {headers: headers(token), cache: "no-store"});
    if (!response.ok) {
        throw new Error('GitHub answered ${response.status}');
    }
    const file = await response.json();

    return {sha: file.sha, text: atob(file.content) };
}

export async function fetchSelectedIds() {
    const response = await fetch(CHANNELS_URL);
    if (!response.ok) throw new Error("Could not load channels.txt");
    const text = await response.text();

    return text
        .split("\n")
        .map((line) => line.trim())
        .filter((line) => line.length > 0 && !line.startsWith("#"))
}