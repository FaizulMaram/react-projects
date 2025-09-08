const WeatherSearch = ({ city, setCity, handleSearch }) => {
  return (
    <div>
      <h1>Search Weather</h1>

      <div className="weather-search-container">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          name=""
          onChange={(e) => setCity(e.target.value)}
        />

        <button onClick={handleSearch}>Search</button>
      </div>
    </div>
  );
};

export default WeatherSearch;
