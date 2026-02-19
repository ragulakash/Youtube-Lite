const axios = require('axios');

exports.searchVideos = async (req, res) => {
    try {
        const { q } = req.query;
        if (!q) {
            return res.status(400).json({ error: 'Search query is required' });
        }

        const response = await axios.get('https://www.googleapis.com/youtube/v3/search', {
            params: {
                part: 'snippet',
                maxResults: 10,
                q: q,
                type: 'video',
                key: process.env.GOOGLE_API_KEY
            }
        });

        const videos = response.data.items.map(item => ({
            _id: item.id.videoId,
            title: item.snippet.title,
            videoUrl: `https://www.youtube.com/embed/${item.id.videoId}`,
            thumbnail: item.snippet.thumbnails.high.url,
            isYouTube: true,
            createdAt: item.snippet.publishedAt
        }));

        res.json(videos);
    } catch (error) {
        if (error.response) {
            console.error('YouTube API error response:', error.response.status, JSON.stringify(error.response.data, null, 2));
        } else {
            console.error('YouTube search error message:', error.message);
        }
        res.status(500).json({ error: 'Error searching YouTube', details: error.message });
    }
};

exports.getPopularVideos = async (req, res) => {
    try {
        const response = await axios.get('https://www.googleapis.com/youtube/v3/videos', {
            params: {
                part: 'snippet',
                chart: 'mostPopular',
                regionCode: 'US',
                maxResults: 12,
                key: process.env.GOOGLE_API_KEY
            }
        });

        const videos = response.data.items.map(item => ({
            _id: item.id,
            title: item.snippet.title,
            videoUrl: `https://www.youtube.com/embed/${item.id}`,
            thumbnail: item.snippet.thumbnails.high.url,
            isYouTube: true,
            createdAt: item.snippet.publishedAt
        }));

        res.json(videos);
    } catch (error) {
        if (error.response) {
            console.error('YouTube Popular API error:', error.response.status, JSON.stringify(error.response.data, null, 2));
        } else {
            console.error('YouTube Popular error message:', error.message);
        }
        res.status(500).json({ error: 'Error fetching popular videos', details: error.message });
    }
};
