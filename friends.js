    function filterFriends(category, clickedBtn) {
      const cards = document.querySelectorAll(".friend-card");
      const buttons = document.querySelectorAll(".filter-btn");

      buttons.forEach(btn => btn.classList.remove("active"));
      clickedBtn.classList.add("active");

      cards.forEach(card => {
        if (category === "all" || card.dataset.group === category) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    }