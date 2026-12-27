export default function Settings({ repo, onRepoChange, token, onTokenChange }) {
    return (
        <details>
            <summary>Settings</summary>
            <label>
                Repository
                <input
                    type="text"
                    name="repo"
                    placeholder="username/my-iptv"
                    value={repo}
                    onChange={(event) => onRepoChange(event.target.value.trim())}
                />
            </label>
            <label>
                GitHub token
                <input
                    type="password"
                    name="token"
                    autoComplete="off"
                    value={token}
                    onChange={(event) => onTokenChange(event.target.value.trim())}
                />
            </label>
        </details>
    );
}