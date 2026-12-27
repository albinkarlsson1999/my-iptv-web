import {updateChannelsFile} from "../utils/channelsFile.js";

const CHANNELS_URL = import.meta.env.VITE_CHANNELS_URL
const API_URL = import.meta.env.VITE_GITHUB_API_URL

function headers(token) {
    return {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${token}`
    };
}

async function fetchFile(token) {
    const response = await fetch(API_URL, {headers: headers(token), cache: "no-store"});
    if (!response.ok) {
        throw new Error(`GitHub answered ${response.status}`);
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

export async function saveSelectedIds(selected, token) {
    const file = await fetchFile(token)
    const newText = updateChannelsFile(file.text, selected);

    const response = await fetch(API_URL, {
        method: 'PUT',
        headers: headers(token),
        body: JSON.stringify({
            message: "Update channels",
            content: btoa(newText),
            sha: file.sha
        }),
    })

    if (!response.ok) throw new Error (`Could not save (${response.status})`)
}