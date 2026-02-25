const Topic = require('../models/Topic');

// @desc    Get all topics (can filter by domain)
// @route   GET /api/topics
// @access  Protected
const getTopics = async (req, res) => {
    try {
        const { domain } = req.query;
        let query = {};
        if (domain) {
            query.domain = domain;
        }

        // Basic search by query text if needed
        const { search } = req.query;
        if (search) {
            query.$or = [
                { title: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } }
            ];
        }

        const topics = await Topic.find(query).populate('createdBy', 'name');
        res.json(topics);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// @desc    Get single topic
// @route   GET /api/topics/:id
// @access  Protected
const getTopicById = async (req, res) => {
    try {
        const topic = await Topic.findById(req.params.id).populate('createdBy', 'name');
        if (topic) {
            res.json(topic);
        } else {
            res.status(404).json({ message: 'Topic not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Create a topic
// @route   POST /api/topics
// @access  Private/Admin
const createTopic = async (req, res) => {
    try {
        const { title, description, domain, driveLink } = req.body;

        const topic = new Topic({
            title,
            description,
            domain,
            driveLink,
            createdBy: req.user._id
        });

        const createdTopic = await topic.save();
        res.status(201).json(createdTopic);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// @desc    Update a topic
// @route   PUT /api/topics/:id
// @access  Private/Admin
const updateTopic = async (req, res) => {
    try {
        const { title, description, domain, driveLink } = req.body;

        const topic = await Topic.findById(req.params.id);

        if (topic) {
            topic.title = title || topic.title;
            topic.description = description || topic.description;
            topic.domain = domain || topic.domain;
            topic.driveLink = driveLink || topic.driveLink;

            const updatedTopic = await topic.save();
            res.json(updatedTopic);
        } else {
            res.status(404).json({ message: 'Topic not found' });
        }
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// @desc    Delete a topic
// @route   DELETE /api/topics/:id
// @access  Private/Admin
const deleteTopic = async (req, res) => {
    try {
        const topic = await Topic.findById(req.params.id);

        if (topic) {
            await Topic.deleteOne({ _id: req.params.id });
            res.json({ message: 'Topic removed' });
        } else {
            res.status(404).json({ message: 'Topic not found' });
        }
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { getTopics, getTopicById, createTopic, updateTopic, deleteTopic };
