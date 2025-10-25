const lists = document.getElementsByClassName('list');
const rightBox = document.getElementById('right');
const leftBox = document.getElementById('left');

let selected = null;

for (let list of lists) {
  list.addEventListener('dragstart', function (e) {
    selected = e.target;
  });
}

// Drop on right box
rightBox.addEventListener('dragover', function (e) {
  e.preventDefault();
});
rightBox.addEventListener('drop', function (e) {
  rightBox.appendChild(selected);
  selected = null;
});

// Drop on left box
leftBox.addEventListener('dragover', function (e) {
  e.preventDefault();
});
leftBox.addEventListener('drop', function (e) {
  leftBox.appendChild(selected);
  selected = null;
});
