    let currentRating = 5;

    // Live Clock
    function updateClock() {
      const now = new Date();
      document.getElementById('clock').textContent = now.toDateString() + ' | ' + now.toLocaleTimeString();
    }
    setInterval(updateClock, 1000);
    updateClock();

    // Dark / Light Mode
    function toggleTheme() {
      document.body.classList.toggle('dark-mode');
      document.getElementById('themeBtn').textContent = document.body.classList.contains('dark-mode') ? 'Light' : 'Dark';
    }

    // Star Rating Selector
    function setRating(rating) {
      currentRating = rating;
      document.querySelectorAll('.star').forEach((star, index) => {
        star.classList.toggle('selected', index < rating);
      });
    }

    // Prevent HTML injection from user input
    function escapeHTML(str) {
      return str.replace(/[&<>'"]/g, tag => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
      }[tag]));
    }

    // Render all saved feedback items on the page
    function renderFeedback() {
      const list = document.getElementById('feedbackList');
      const countBadge = document.getElementById('feedbackCount');
      const saved = JSON.parse(localStorage.getItem('aliahVisitorFeed') || '[]');

      countBadge.textContent = saved.length;

      if (saved.length === 0) {
        list.innerHTML = '<p style="color: var(--text-muted); font-size: 0.9rem; text-align: center; padding: 15px;">No feedback yet. Be the first visitor to post a comment!</p>';
        return;
      }

      list.innerHTML = saved.map(item => `
        <div class="game-card" style="margin-bottom: 14px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; flex-wrap: wrap; gap: 6px;">
            <div>
              <strong style="color: var(--accent); font-size: 1rem;">${escapeHTML(item.name)}</strong>
              <span style="background: var(--card-bg); border: 1px solid var(--border-color); color: var(--text-muted); font-size: 0.75rem; padding: 2px 8px; border-radius: 12px; margin-left: 6px;">${escapeHTML(item.category)}</span>
            </div>
            <span style="color: #f59e0b; font-size: 1rem; letter-spacing: 1px;">${'★'.repeat(item.rating)}${'☆'.repeat(5 - item.rating)}</span>
          </div>
          <p style="margin-bottom: 8px; color: var(--text-main);">${escapeHTML(item.comment)}</p>
          <small style="color: var(--text-muted); font-size: 0.8rem;">Posted on ${item.date}</small>
        </div>
      `).join('');
    }

    // Add new feedback and save to browser storage
    function addFeedback(e) {
      e.preventDefault();
      const name = document.getElementById('visitorName').value.trim();
      const category = document.getElementById('category').value;
      const comment = document.getElementById('comment').value.trim();

      const saved = JSON.parse(localStorage.getItem('aliahVisitorFeed') || '[]');
      saved.unshift({
        name: name,
        category: category,
        comment: comment,
        rating: currentRating,
        date: new Date().toLocaleString()
      });

      localStorage.setItem('aliahVisitorFeed', JSON.stringify(saved));

      document.getElementById('thankYouText').textContent = `Thank you, ${name}! Your ${currentRating}-star feedback is now displayed below.`;
      document.getElementById('thankYouModal').style.display = 'flex';

      e.target.reset();
      setRating(5);
      renderFeedback();
    }

    // Clear all feedback (useful after testing)
    function clearFeedback() {
      if (confirm("Clear all posted feedback from this page?")) {
        localStorage.removeItem('aliahVisitorFeed');
        renderFeedback();
      }
    }

    function closeModal() {
      document.getElementById('thankYouModal').style.display = 'none';
    }

    // Load feed immediately when page opens
    renderFeedback();