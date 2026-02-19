import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Logo from './components/Logo';
import UploadForm from './components/UploadForm';
import VideoList from './components/VideoList';
import './styles/index.css'; // Updated CSS path

function App() {
  const [videos, setVideos] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [feedType, setFeedType] = useState('trending'); // 'trending' or 'uploads'
  const [showUploadModal, setShowUploadModal] = useState(false);

  const fetchVideos = async (type = feedType) => {
    try {
      const endpoint = type === 'trending' ? 'http://localhost:5000/api/youtube/popular' : 'http://localhost:5000/api/videos';
      const res = await axios.get(endpoint);
      setVideos(res.data);
      setFeedType(type);
      setIsSearching(false);
    } catch (error) {
      console.error(`Error fetching ${type}:`, error);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    try {
      const res = await axios.get(`http://localhost:5000/api/youtube/search?q=${encodeURIComponent(searchQuery)}`);
      setVideos(res.data);
      setIsSearching(true);
    } catch (error) {
      console.error('Error searching YouTube:', error);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  return (
    <div className="app-container">
      <header className="app-header">
        <Logo />
      </header>
      <main className="app-content">
        <section className="feed-controls">
          <div className="feed-tabs">
            <button
              className={`feed-tab ${feedType === 'trending' && !isSearching ? 'active' : ''}`}
              onClick={() => fetchVideos('trending')}
            >
              Trending
            </button>
            <button
              className={`feed-tab ${feedType === 'uploads' && !isSearching ? 'active' : ''}`}
              onClick={() => fetchVideos('uploads')}
            >
              My Uploads
            </button>
          </div>
          <div className="search-row">
            <form onSubmit={handleSearch} className="search-form">
              <input
                type="text"
                placeholder="Search YouTube videos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              <button type="submit" className="search-button">Search</button>
              {isSearching && (
                <button type="button" onClick={() => fetchVideos('trending')} className="clear-button">
                  Back to Trending
                </button>
              )}
            </form>
            <button className="open-upload-btn" onClick={() => setShowUploadModal(true)}>
              <span className="plus-icon">+</span> Upload
            </button>
          </div>
        </section>

        {showUploadModal && (
          <div className="modal-overlay" onClick={() => setShowUploadModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <UploadForm
                onUploadSuccess={() => {
                  setShowUploadModal(false);
                  fetchVideos('uploads');
                }}
                onClose={() => setShowUploadModal(false)}
              />
            </div>
          </div>
        )}
        <section className="feed-section">
          <h2>
            {isSearching
              ? `Search Results for "${searchQuery}"`
              : (feedType === 'trending' ? 'Trending YouTube Videos' : 'My Cloudinary Uploads')}
          </h2>
          <VideoList videos={videos} />
        </section>
      </main>
    </div>
  );
}

export default App;
