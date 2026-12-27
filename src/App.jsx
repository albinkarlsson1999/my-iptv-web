import "./App.css"
import { useEffect, useState } from "react";
import { fetchPlaylist } from "./api/iptvOrg.js";
import parsePlaylist from "./utils/parsePlaylist.js";
import ChannelList from "./components/ChannelList.jsx";

export default function App() {

  const [channels, setChannels] = useState([]);

  useEffect(() => {
    fetchPlaylist().then(text => {
      const all = parsePlaylist(text);
      setChannels(all.filter((channel) => channel.country === "SE"));
    });
  }, [])


  return (
      <main>
      <h1>My IPTV</h1>
        <ChannelList channels={channels} />
      </main>
  )
}