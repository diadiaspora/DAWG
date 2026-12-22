import { useState } from "react";
import { useEffect } from "react";
import "./GiphyPicker.css";

const GIPHY_API_KEY = "EA7ScWRmcUUO6FmUfpw2whDLnjNL0EmQ";

export default function GiphyPicker({ onSelect, resetKey }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [gifs, setGifs] = useState([]);
  const [selectedGif, setSelectedGif] = useState(null);
useEffect(() => {
  setSelectedGif(null);
  setSearchTerm("");
  setGifs([]);
}, [resetKey]);

  const handleSearch = async () => {
    const res = await fetch(
      `https://api.giphy.com/v1/gifs/search?api_key=${GIPHY_API_KEY}&q=${searchTerm}&limit=20`,
    );
    const data = await res.json();
    setGifs(data.data);
  };

  const handleSelect = (gif) => {
    setSelectedGif(gif.id);
    onSelect(gif.images.original.url);
  };

  return (
    <div className="giphy-picker">
      <label className="label">Search GIFs</label>
      <div style={{ display: "flex", gap: "8px", width: "100%", minWidth: 0 }}>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Type a keyword"
          style={{
            flex: 1,
            minWidth: 0,
            boxSizing: "border-box",
          }}
          className="gif"
        />
        <button type="button" className="gifbutton" onClick={handleSearch}>
          Search
        </button>
      </div>

      <div className="gif-results">
        {gifs.map((gif) => (
          <img
            key={gif.id}
            src={gif.images.fixed_height.url}
            alt="gif"
            className={`gif-result-image ${
              selectedGif === gif.id ? "selected" : ""
            }`}
            onClick={() => handleSelect(gif)}
          />
        ))}
      </div>
    </div>
  );
}
