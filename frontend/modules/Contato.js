// frontend/contato.js
document.addEventListener('DOMContentLoaded', function() {
  const form = document.querySelector('form');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    const nome = form.querySelector('input[name="nome"]');
    if (!nome.value.trim()) {
      alert('O campo nome é obrigatório.');
      nome.focus();
      e.preventDefault();
    }
  });
});