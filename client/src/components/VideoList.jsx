import React from 'react';

const VideoList = ({ videos }) => {
    if (!videos || videos.length === 0) {
        return <div className="no-videos">No videos uploaded yet.</div>;
    }

    return (
        <div className="video-grid">
            {videos.map((video) => (
                <div key={video._id} className="video-card">
                    <div className="video-wrapper">
                        {video.isYouTube ? (
                            <iframe
                                width="100%"
                                height="200"
                                src={video.videoUrl}
                                title={video.title}
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        ) : (
                            <video controls width="100%" preload="metadata">
                                <source src={video.videoUrl} type="video/mp4" />
                                Your browser does not support the video tag.
                            </video>
                        )}
                    </div>
                    <div className="video-info">
                        <h3>{video.title}</h3>
                        <p>{new Date(video.createdAt).toLocaleDateString()}</p>
                        {video.isYouTube && <span className="youtube-badge">YouTube</span>}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default VideoList;
