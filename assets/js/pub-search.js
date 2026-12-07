// Publication search box: hides entries that do not match what you type.
// You do not need to edit this file.
document.addEventListener("DOMContentLoaded", function () {
  var box = document.getElementById("pub-search");
  if (!box) return;
  box.addEventListener("input", function () {
    var q = box.value.trim().toLowerCase();
    document.querySelectorAll(".pub").forEach(function (li) {
      li.classList.toggle("hidden", q !== "" && li.dataset.search.indexOf(q) === -1);
    });
    // Hide year headings and sections that have no visible entries left.
    document.querySelectorAll(".pubs").forEach(function (ol) {
      var any = ol.querySelector(".pub:not(.hidden)");
      ol.style.display = any ? "" : "none";
      var h = ol.previousElementSibling;
      if (h && h.classList.contains("year")) h.style.display = any ? "" : "none";
    });
    document.querySelectorAll(".pub-section").forEach(function (s) {
      s.style.display = s.querySelector(".pub:not(.hidden)") ? "" : "none";
    });
  });
});
