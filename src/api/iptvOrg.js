export async function fetchPlaylist() {
    const response = await fetch(`https://iptv-org.github.io/iptv/index.m3u`);

    if (!response.ok) {
        throw new Error("Could not fetch playlist!");
    }

    return response.text();
}