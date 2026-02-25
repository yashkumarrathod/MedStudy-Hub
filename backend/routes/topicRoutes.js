const express = require('express');
const router = express.Router();
const { getTopics, getTopicById, createTopic, updateTopic, deleteTopic } = require('../controllers/topicController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').get(protect, getTopics).post(protect, admin, createTopic);
router.route('/:id').get(protect, getTopicById).put(protect, admin, updateTopic).delete(protect, admin, deleteTopic);

module.exports = router;
