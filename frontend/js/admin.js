document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    checkAdmin();

    const topicForm = document.getElementById('topic-form');
    const topicsTableBody = document.getElementById('topics-table-body');
    let editingId = null;

    if (topicForm) {
        topicForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const title = document.getElementById('topic-title').value;
            const description = document.getElementById('topic-desc').value;
            const domain = document.getElementById('topic-domain').value;
            const driveLink = document.getElementById('topic-link').value;

            const payload = { title, description, domain, driveLink };
            const method = editingId ? 'PUT' : 'POST';
            const url = editingId ? `${API_URL}/topics/${editingId}` : `${API_URL}/topics`;

            try {
                const res = await fetch(url, {
                    method,
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${getToken()}`
                    },
                    body: JSON.stringify(payload)
                });

                if (res.ok) {
                    alert('Topic saved successfully');
                    topicForm.reset();
                    editingId = null;
                    document.getElementById('form-submit-btn').innerText = 'Add Topic';
                    loadTopics();
                } else {
                    const error = await res.json();
                    alert(error.message);
                }
            } catch (err) {
                alert('Server error');
            }
        });

        loadTopics();
    }

    async function loadTopics() {
        if (!topicsTableBody) return;
        try {
            const res = await fetch(`${API_URL}/topics`, {
                headers: { 'Authorization': `Bearer ${getToken()}` }
            });
            const topics = await res.json();

            topicsTableBody.innerHTML = '';
            topics.forEach(t => {
                topicsTableBody.innerHTML += `
                    <tr>
                        <td>${t.title}</td>
                        <td>${t.domain}</td>
                        <td><a href="${t.driveLink}" target="_blank">View</a></td>
                        <td>
                            <button class="btn btn-sm btn-warning" onclick="editTopic('${t._id}')">Edit</button>
                            <button class="btn btn-sm btn-danger" onclick="deleteTopic('${t._id}')">Delete</button>
                        </td>
                    </tr>
                `;
            });
            // Store global topics for editing access
            window.adminTopics = topics;
        } catch (err) {
            console.error('Failed to load topics');
        }
    }

    window.editTopic = (id) => {
        const topic = window.adminTopics.find(t => t._id === id);
        if (topic) {
            document.getElementById('topic-title').value = topic.title;
            document.getElementById('topic-desc').value = topic.description;
            document.getElementById('topic-domain').value = topic.domain;
            document.getElementById('topic-link').value = topic.driveLink;
            editingId = id;
            document.getElementById('form-submit-btn').innerText = 'Update Topic';
            window.scrollTo(0, 0);
        }
    };

    window.deleteTopic = async (id) => {
        if (!confirm('Are you sure you want to delete this topic?')) return;
        try {
            const res = await fetch(`${API_URL}/topics/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${getToken()}` }
            });
            if (res.ok) {
                loadTopics();
            }
        } catch (err) {
            alert('Failed to delete');
        }
    };
});
