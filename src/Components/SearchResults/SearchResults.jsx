import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import MediaInfo from '../MediaInfo/MediaInfo';

export default function SearchResults() {
  let { query } = useParams();
  let [results, setResults] = useState([]);
  let [loading, setLoading] = useState(true);
  async function getSearchResults(searchQuery) {
    try {
      setLoading(true);
      let { data } = await axios.get(
        `https://api.themoviedb.org/3/search/multi?api_key=4806554adfdd4433fec9e969ce6fa83a&language=en-US&query=${searchQuery}&page=1`
      );
      setResults(data.results);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching search results:', error);
      setLoading(false);
    }
  }

  useEffect(() => {
    if (query) {
      getSearchResults(query);
    }
  }, [query]);

  return (
    <>
      {loading ? (
        <div className="vh-100 d-flex justify-content-center align-items-center">
          <i className="fas fa-spinner fa-spin fa-5x text-white"></i>
        </div>
      ) : (
        <div className='container'>
          <h2 className='text-center my-4'>Search Results for: "{query}"</h2>
          <div className="row">
            {results.length > 0 ? (
              results.map((item, index) => <MediaInfo key={index} inf={item} />)
            ) : (
              <h3 className='text-center text-white'>No results found.</h3>
            )}
          </div>
        </div>
      )}
    </>
  );
}