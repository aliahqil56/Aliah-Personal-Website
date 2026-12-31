    function openWelcomePopup() {
      document.getElementById("welcome-popup").classList.add("show");
    }

    function closeWelcomePopup() {
      document.getElementById("welcome-popup").classList.remove("show");
    }

    function closePopupOutside(event) {
      if (event.target.id === "welcome-popup") {
        closeWelcomePopup();
      }
    }