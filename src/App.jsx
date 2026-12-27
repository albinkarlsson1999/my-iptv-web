import "./App.css"
import { useEffect, useState } from "react";
import { fetchPlaylist } from "./api/iptvOrg.js";
import { fetchSelectedIds } from "./api/github.js";
import parsePlaylist from "./utils/parsePlaylist.js";
import ChannelList from "./components/ChannelList.jsx";
import SearchBar from "./components/SearchBar.jsx";

export default function App() {

  const [channels, setChannels] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchPlaylist().then(text => {
      const all = parsePlaylist(text);
      setChannels(all.filter((channel) => channel.country === "SE"));
    });

    fetchSelectedIds().then((ids) => console.log(ids));
  }, [])

  const visible = channels.filter((channel) =>
      channel.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
      <main>
      <h1>My IPTV</h1>
        <SearchBar value={search} onChange={setSearch} />
        <ChannelList channels={visible} />
      </main>
  )
}