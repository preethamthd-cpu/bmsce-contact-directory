function filterContacts() {
  var input = document.getElementById("searchInput");
  var searchText = input.value.toLowerCase();
  var cards = document.getElementsByClassName("contact-card");
  var visibleCount = 0;
  for (var i = 0; i < cards.length; i++) {
    var cardText = cards[i].textContent.toLowerCase();
    if (cardText.indexOf(searchText) > -1) {
      cards[i].style.display = "flex";
      visibleCount++;
    } else {
      cards[i].style.display = "none";
    }
  }
  var noResultsMsg = document.getElementById("noResults");
  noResultsMsg.style.display = visibleCount === 0 ? "block" : "none";
}

function handleAddContact(event) {
  event.preventDefault();
  var name = document.getElementById("fullName").value;
  var phone = document.getElementById("phoneNumber").value;
  var email = document.getElementById("emailAddress").value;
  var category = document.getElementById("category").value;
  var messageBox = document.getElementById("successMsg");
  var detailsSpan = document.getElementById("savedDetails");
  detailsSpan.textContent = name + " (" + category + ") - " + phone + " | " + email;
  messageBox.style.display = "block";
  document.getElementById("addContactForm").reset();
}

function handleFeedback(event) {
  event.preventDefault();
  var senderName = document.getElementById("senderName").value;
  var feedbackBox = document.getElementById("feedbackSuccess");
  var senderSpan = document.getElementById("feedbackUser");
  senderSpan.textContent = senderName;
  feedbackBox.style.display = "block";
  document.getElementById("feedbackForm").reset();
}
