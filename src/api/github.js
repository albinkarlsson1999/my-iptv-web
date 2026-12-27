import { updateChannelsFile } from "../utils/channelsFile.js";

const REPO = import.meta.env.VITE_REPO ?? "albinkarlsson1999/my-iptv";
const CHANNELS_URL = `https://raw.githubusercontent.com/${REPO}/main/channels.txt`;
const API_URL = `https://api.github.com/repos/${REPO}/contents/channels.txt`;

function headers(token) {
    return {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${token}`,
    };
}

// Always up to date, but needs a token
async function fetchFile(token) {
    const response = await fetch(API_URL, { headers: headers(token), cache: "no-store" });
    if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
    const file = await response.json();

    return { sha: file.sha, text: atob(file.content) };
}

// Works without a token, but can be a few minutes old
async function fetchPublicText() {
    const response = await fetch(CHANNELS_URL);
    if (!response.ok) throw new Error("Could not load channels.txt");
    return response.text();
}

export async function fetchSelectedIds(token) {
    const text = token ? (await fetchFile(token)).text : await fetchPublicText();

    return text
        .split("\n")
        .map((line) => line.trim())
        .filter((line) => line.length > 0 && !line.startsWith("#"));
}

export async function saveSelectedIds(selected, token) {
    const file = await fetchFile(token);
    const newText = updateChannelsFile(file.text, selected);
    if (newText === file.text) return;

    const response = await fetch(API_URL, {
        method: "PUT",
        headers: headers(token),
        body: JSON.stringify({
            message: "Update channels",
            content: btoa(newText),
            sha: file.sha,
        }),
    });

    if (!response.ok) throw new Error(`Could not save (${response.status})`);
}