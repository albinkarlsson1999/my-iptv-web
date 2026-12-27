export default function ChannelList({channels, selected, onToggle}) {
    if (channels.length === 0) {
        return <p>No channels found</p>;
    }
    return (
        <ul>
            {channels.map((channel, index) => (
                <li key={`${channel.id}-${index}`}>
                    <label>
                        <input
                            type="checkbox"
                            checked={selected.has(channel.id)}
                            onChange={() => onToggle(channel.id)}
                        />
                        <img src={channel.logo} alt="" width="48" height="48" loading="lazy"/>
                        <span>{channel.name}</span>
                    </label>
                </li>
            ))}
        </ul>
    )
}