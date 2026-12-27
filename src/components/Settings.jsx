export default function Settings({token, onChange}) {
    return (
        <details>
            <summary>Settings</summary>
            <label>
                GitHub token
                {<input
                    type="password"
                    name="token"
                    value={token}
                    autoComplete="off"
                    onChange={(event) => onChange(event.target.value)}>
                </input>}
            </label>
        </details>
    )
}