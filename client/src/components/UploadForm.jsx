import React, { useState } from 'react';
import axios from 'axios';

const UploadForm = ({ onUploadSuccess, onClose }) => {
    const [file, setFile] = useState(null);
    const [title, setTitle] = useState('');
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState('');

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
        setError('');
    };

    const handleTitleChange = (e) => {
        setTitle(e.target.value);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file) {
            setError('Please select a video file.');
            return;
        }

        setUploading(true);
        const formData = new FormData();
        formData.append('video', file);
        formData.append('title', title);

        try {
            await axios.post('http://localhost:5000/api/videos/upload', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            setUploading(false);
            setFile(null);
            setTitle('');
            onUploadSuccess();
        } catch (err) {
            console.error(err);
            const errorMessage = err.response?.data?.error || 'Failed to upload video. Please try again.';
            setError(errorMessage);
            setUploading(false);
        }
    };

    return (
        <div className="upload-container">
            <button className="close-modal-btn" onClick={onClose}>&times;</button>
            <h2>Upload Video</h2>
            {error && <p className="error-message">{error}</p>}
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={handleTitleChange}
                        placeholder="Enter video title"
                    />
                </div>
                <div className="form-group">
                    <label>Video File</label>
                    <input
                        type="file"
                        accept="video/*"
                        onChange={handleFileChange}
                    />
                </div>
                <button type="submit" disabled={uploading} className="upload-btn">
                    {uploading ? 'Uploading...' : 'Upload Video'}
                </button>
            </form>
        </div>
    );
};

export default UploadForm;
