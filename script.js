const nav = document.getElementById('magicNav');
const items = [...nav.querySelectorAll('li')];
const indicator = document.getElementById('indicator');

function activate(index) {
  items.forEach((li, i) => li.classList.toggle('active', i === index));
  const slot = items[0].offsetWidth;
  indicator.style.transform = `translateX(${slot * index}px)`;
}

items.forEach((li, i) => {
  li.addEventListener('click', (e) => {
    e.preventDefault();
    activate(i);
  });
});
activate(0);
window.addEventListener('resize', () => {
  const current = items.findIndex((li) => li.classList.contains('active'));
  activate(Math.max(current, 0));
});
