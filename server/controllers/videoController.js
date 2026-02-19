const Video = require('../models/Video');

exports.uploadVideo = async (req, res) => {
    try {
        const { title } = req.body;
        if (!req.file) {
            return res.status(400).json({ error: 'No video file provided' });
        }

        const newVideo = new Video({
            title: title || 'Untitled Video',
            videoUrl: req.file.path,
            publicId: req.file.filename
        });

        await newVideo.save();
        res.status(201).json(newVideo);
    } catch (error) {
        console.error('Upload controller error:', error);
        res.status(500).json({ error: 'Error uploading video: ' + (error.message || error) });
    }
};

exports.getVideos = async (req, res) => {
    try {
        const videos = await Video.find().sort({ createdAt: -1 });
        res.json(videos);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching videos' });
    }
};
