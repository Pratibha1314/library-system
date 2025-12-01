const form = document.getElementById('addBookForm');
const list = document.getElementById('bookList');
const books = JSON.parse(localStorage.getItem('books')||'[]');

function render(){
  list.innerHTML = '';
  books.forEach((b,i)=>{
    const li = document.createElement('li');
    li.innerHTML = `<span>${escapeHtml(b.title)} — ${escapeHtml(b.author)}</span>`;
    const del = document.createElement('button');
    del.textContent = 'Delete';
    del.onclick = ()=>{ books.splice(i,1); saveAndRender(); };
    li.appendChild(del);
    list.appendChild(li);
  });
}

function saveAndRender(){
  localStorage.setItem('books', JSON.stringify(books));
  render();
}

form.addEventListener('submit', e=>{
  e.preventDefault();
  const title = document.getElementById('title').value.trim();
  const author = document.getElementById('author').value.trim();
  if(!title || !author) return;
  books.push({title,author});
  form.reset();
  saveAndRender();
});

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
}

render();
