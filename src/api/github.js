import { updateChannelsFile } from "../utils/channelsFile.js";

const channelsUrl = (repo) => `https://raw.githubusercontent.com/${repo}/main/channels.txt`;
const apiUrl = (repo) => `https://api.github.com/repos/${repo}/contents/channels.txt`;

function headers(token) {
    return {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${token}`,
    };
}

// Always up to date, but needs a token
async function fetchFile(repo, token) {
    const response = await fetch(apiUrl(repo), { headers: headers(token), cache: "no-store" });
    if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
    const file = await response.json();

    return { sha: file.sha, text: atob(file.content) };
}

// Works without a token, but can be a few minutes old
async function fetchPublicText(repo) {
    const response = await fetch(channelsUrl(repo));
    if (!response.ok) throw new Error("Could not load channels.txt");
    return response.text();
}

export async function fetchSelectedIds(repo, token) {
    const text = token ? (await fetchFile(repo, token)).text : await fetchPublicText(repo);

    return text
        .split("\n")
        .map((line) => line.trim())
        .filter((line) => line.length > 0 && !line.startsWith("#"));
}

export async function saveSelectedIds(repo, selected, token) {
    const file = await fetchFile(repo, token);
    const newText = updateChannelsFile(file.text, selected);
    if (newText === file.text) return;

    const response = await fetch(apiUrl(repo), {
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