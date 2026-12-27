export default function ChannelList({channels}) {
    return (
        <ul>
            {channels.map((channel, index) => (
                <li key={`${channel.id}-${index}`}>
                    <img src={channel.logo} alt={`${channel.name} logo`} width="48" height="48" loading="lazy"></img>
                    <h2>{channel.name}</h2>
                </li>
            ))}
        </ul>
    )
}