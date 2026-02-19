const express = require('express');
const router = express.Router();
const multer = require('multer');
const { storage } = require('../config/cloudinary');
const videoController = require('../controllers/videoController');

const upload = multer({ storage: storage });

router.post('/upload', upload.single('video'), videoController.uploadVideo);
router.get('/', videoController.getVideos);

module.exports = router;
