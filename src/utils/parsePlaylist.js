function getAttribute(line, name) {
    const start = name + '="'
    if (!line.includes(start)) return null
    line = line.split(start)[1]
    line = line.split('"')[0]
    return line
}

function getCountry(id){
    id = id.split("@")[0]
    id = id.split(".").pop()
    id = id.toUpperCase()
    return id
}

export default function parsePlaylist(text) {
    return text
        .split("\n")
        .filter((line) => line.startsWith("#EXTINF"))
        .map((line) => ({
            id: getAttribute(line, "tvg-id"),
            name: line.split('",').pop().trim(),
            logo: getAttribute(line, "tvg-logo"),
            group: getAttribute(line, "group-title"),
        }))
        .filter((channel) => channel.id)
        .map((channel) => ({ ...channel, country: getCountry(channel.id) }))
}