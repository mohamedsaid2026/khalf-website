var searchInput = document.getElementById('search');
var cards = document.querySelectorAll('.card');
var filterButtons = document.querySelectorAll('.filters button');
var currentFilter = 'all';

function showCards() {
  var text = searchInput ? searchInput.value : '';
  cards.forEach(function (card) {
    var title = card.querySelector('h2') ? card.querySelector('h2').textContent : '';
    var matchesSearch = title.includes(text);
    var matchesFilter = currentFilter === 'all' || card.dataset.platform === currentFilter;
    if (matchesSearch && matchesFilter) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

if (searchInput) {
  searchInput.addEventListener('input', showCards);
}

filterButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    filterButtons.forEach(function (b) { b.classList.remove('active'); });
    button.classList.add('active');
    currentFilter = button.dataset.filter;
    showCards();
  });
});
