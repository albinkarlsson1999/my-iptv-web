import "./App.css"
import { useEffect, useState } from "react";
import {fetchCountries, fetchPlaylist} from "./api/iptvOrg.js";
import { fetchSelectedIds, saveSelectedIds } from "./api/github.js";
import parsePlaylist from "./utils/parsePlaylist.js";
import ChannelList from "./components/ChannelList.jsx";
import SearchBar from "./components/SearchBar.jsx";
import Settings from "./components/Settings.jsx";
import CountryFilter from "./components/CountryFilter.jsx";

export default function App() {

  const [channels, setChannels] = useState([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(new Set());
  const [onlySelected, setOnlySelected] = useState(false);
  const [token, setToken] = useState(() => localStorage.getItem("token") ?? "");
  const [loaded, setLoaded] = useState(false);
  const [status, setStatus] = useState("");
  const [countries, setCountries] = useState(new Set(["SE"]));
  const [countryList, setCountryList] = useState([]);
  const [repo, setRepo] = useState(() => localStorage.getItem("repo") ?? "albinkarlsson1999/my-iptv");

  useEffect(() => {
    fetchPlaylist().then(text => {
      setChannels(parsePlaylist(text));
    });
    fetchSelectedIds(repo, token)
        .then((ids) => {
          setSelected(new Set(ids));
          setLoaded(true);
        })
        .catch((error) => setStatus(error.message));
    fetchCountries().then(setCountryList);
  }, [])

  const visible = channels.filter((channel) => {
    const matchesSearch = channel.name.toLowerCase().includes(search.toLowerCase());
    const matchesView = onlySelected
        ? selected.has(channel.id)
        : countries.has(channel.country);

    return matchesSearch && matchesView;
  });

  const available = new Set(channels.map((channel) => channel.country));
  const countryOptions = countryList.filter((country) => available.has(country.code));

  function toggleChannel(id) {
    const next = new Set(selected);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    setSelected(next);
  }

  function toggleCountry(code) {
    const next = new Set(countries);
    if (next.has(code)) {
      next.delete(code);
    } else {
      next.add(code);
    }
    setCountries(next);
  }

  function changeToken(value) {
    setToken(value);
    localStorage.setItem("token", value);
  }

  function changeRepo(value) {
    setRepo(value);
    localStorage.setItem("repo", value);
    setLoaded(false);
    setStatus("Reload the page to load this repository");
  }

  async function save() {
    setStatus("Saving...")
    try {
      await saveSelectedIds(repo, selected, token);
      setStatus("Saved!");
    } catch (err) {
      setStatus(err.message);
    }
  }


  return (
      <main>
        <h1>My IPTV</h1>

        <div className="toolbar">
          <SearchBar value={search} onChange={setSearch} placeholder="Search channels" />
          <button onClick={save} disabled={!loaded || !token}>Save</button>
          <p className="status" role="status">{status}</p>
        </div>

        <CountryFilter options={countryOptions} selected={countries} onToggle={toggleCountry} />
        <Settings repo={repo} onRepoChange={changeRepo} token={token} onTokenChange={changeToken} />
        <div className="view">
          <p className="count">{visible.length} channels</p>
          <button
              className="secondary"
              aria-pressed={onlySelected}
              onClick={() => setOnlySelected(!onlySelected)}
          >
            Selected ({selected.size})
          </button>
        </div>
        <ChannelList selected={selected} channels={visible.slice(0, 200)} onToggle={toggleChannel} />
      </main>
  )
}