import { useEffect } from "react";
import { fetchPlaylist } from "./api/iptvOrg.js";

export default function App() {
  useEffect(() => {
    fetchPlaylist().then(text => {console.log(text.slice(0,300))});
  }, [])

  return <h1>My IPTV</h1>
}