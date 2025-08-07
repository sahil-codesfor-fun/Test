import React, { useState, useEffect } from 'react';
import './index.css';

const JOB_STORIES_URL = 'https://hacker-news.firebaseio.com/v0/jobstories.json';
const ITEM_URL = 'https://hacker-news.firebaseio.com/v0/item/';
const PAGE_SIZE = 6;

// A helper function to format the timestamp
const formatTimestamp = (unixTimestamp) => {
  const date = new Date(unixTimestamp * 1000);
  return date.toLocaleString();
};

const App = () => {
  const [jobIds, setJobIds] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);

  // Effect to fetch all job IDs on initial load
  useEffect(() => {
    const fetchJobIds = async () => {
      try {
        const response = await fetch(JOB_STORIES_URL);
        if (!response.ok) {
          throw new Error('Failed to fetch job stories.');
        }
        const data = await response.json();
        setJobIds(data);
      } catch (e) {
        setError(e.message);
      }
      setLoading(false);
    };

    fetchJobIds();
  }, []);

  // Effect to fetch the details for the current page of jobs
  useEffect(() => {
    if (jobIds.length > 0) {
      setLoading(true);
      const start = page * PAGE_SIZE;
      const end = start + PAGE_SIZE;
      const idsToFetch = jobIds.slice(start, end);

      const fetchJobDetails = async () => {
        try {
          const jobDetailsPromises = idsToFetch.map(id =>
            fetch(`${ITEM_URL}${id}.json`).then(res => {
              if (!res.ok) {
                throw new Error(`Failed to fetch job details for ID: ${id}`);
              }
              return res.json();
            })
          );
          const newJobs = await Promise.all(jobDetailsPromises);
          setJobs(prevJobs => [...prevJobs, ...newJobs]);
        } catch (e) {
          setError(e.message);
        }
        setLoading(false);
      };

      fetchJobDetails();
    }
  }, [page, jobIds]);

  const handleLoadMore = () => {
    setPage(prevPage => prevPage + 1);
  };

  const hasMoreJobs = (page + 1) * PAGE_SIZE < jobIds.length;

  if (loading && jobs.length === 0) {
    return <div className="loading">Loading jobs... 🚀</div>;
  }

  if (error) {
    return <div className="error">Error: {error} 🚫</div>;
  }

  return (
    <div className="job-board">
      <h1>Hacker News Job Board</h1>
      <div className="job-list">
        {jobs.map(job => (
          <div key={job.id} className="job-item">
            {job.url ? (
              <a href={job.url} target="_blank" rel="noopener noreferrer" className="job-title-link">
                <h2>{job.title}</h2>
              </a>
            ) : (
              <h2>{job.title}</h2>
            )}
            <p><strong>Posted by:</strong> {job.by}</p>
            <p><strong>Posted on:</strong> {formatTimestamp(job.time)}</p>
          </div>
        ))}
      </div>
      {hasMoreJobs && (
        <button onClick={handleLoadMore} disabled={loading} className="load-more-button">
          {loading ? 'Loading...' : 'Load More'}
        </button>
      )}
    </div>
  );
};

export default App;