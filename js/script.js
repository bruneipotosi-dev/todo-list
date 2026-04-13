const btn   = document.getElementById('btn-aggiungi');
const lista = document.getElementById('lista');

btn.addEventListener('click', function() {

  const testo = document.getElementById('input-testo').value;
  const data  = document.getElementById('input-data').value;

  if (testo === '') return;

  const li = document.createElement('li');

  const span = document.createElement('span');
  span.textContent = testo;

  if (data !== '') {
    span.textContent = testo + ' — ' + data;
  }

  li.appendChild(span);

  const btnRimuovi = document.createElement('button');
  btnRimuovi.textContent = '✕';
  btnRimuovi.setAttribute('class', 'btn-remove');

  li.appendChild(btnRimuovi);

  li.addEventListener('click', function(e) {
    if (e.target === btnRimuovi) return;

    if (li.classList.contains('done')) {
      li.classList.remove('done');
    } else {
      li.classList.add('done');
    }
  });

  btnRimuovi.addEventListener('click', function(e) {
    e.stopPropagation();
    lista.removeChild(li);
  });

  lista.appendChild(li);

  document.getElementById('input-testo').value = '';
  document.getElementById('input-data').value  = '';
});