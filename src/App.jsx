import { useEffect } from "react";
import { fetchPlaylist } from "./api/iptvOrg.js";
import parsePlaylist from "./utils/parsePlaylist.js";

export default function App() {
  useEffect(() => {
    fetchPlaylist().then(text => {
      const channels = parsePlaylist(text);
      console.log(channels.length);
      console.log(channels.filter((channel) => channel.country === "SE"));
    });
  }, [])


  return <h1>My IPTV</h1>
}