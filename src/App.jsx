import "./App.css"
import { useEffect, useState } from "react";
import { fetchPlaylist } from "./api/iptvOrg.js";
import { fetchSelectedIds, saveSelectedIds } from "./api/github.js";
import parsePlaylist from "./utils/parsePlaylist.js";
import ChannelList from "./components/ChannelList.jsx";
import SearchBar from "./components/SearchBar.jsx";
import Settings from "./components/Settings.jsx";

export default function App() {

  const [channels, setChannels] = useState([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(new Set());
  const [token, setToken] = useState(() => localStorage.getItem("token") ?? "");
  const [loaded, setLoaded] = useState(false);
  const [status, setStatus] = useState("");
  const [countries, setCountries] = useState(new Set(["SE"]));

  useEffect(() => {
    fetchPlaylist().then(text => {
      setChannels(parsePlaylist(text));
    });
    fetchSelectedIds().then((ids) => {
      setSelected(new Set(ids));
      setLoaded(true);
    });
  }, [])

  const visible = channels.filter((channel) =>
      countries.has(channel.country) &&
      channel.name.toLowerCase().includes(search.toLowerCase())
  );

  function toggleChannel(id) {
    const next = new Set(selected);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    setSelected(next);
  }

  function changeToken(value) {
    setToken(value);
    localStorage.setItem("token", value);
  }

  async function save() {
    setStatus("Saving...")
    try {
      await saveSelectedIds(selected, token);
      setStatus("Saved!");
    } catch (err) {
      setStatus(err.message);
    }
  }


  return (
      <main>
      <h1>My IPTV</h1>
        <Settings token={token} onChange={changeToken} />
        <SearchBar value={search} onChange={setSearch} />
        <button onClick={save} disabled={!loaded || !token}>Save</button>
        <p>{status}</p>
        <ChannelList selected={selected} channels={visible.slice(0,200)} onToggle={toggleChannel} />
      </main>
  )
}