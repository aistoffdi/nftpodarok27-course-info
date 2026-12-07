const choices = document.querySelectorAll('.gift-btn');
for (const choice of choices) {
  choice.addEventListener('click', () => {
    const {key, model, number, slug} = choice.dataset;
    const name = choice.getAttribute('aria-label');
    for (const other of choices) other.setAttribute('aria-pressed', String(other === choice));
    document.querySelector('#still').srcset = 'assets/' + key + '.webp';
    const art = document.querySelector('#art');
    art.src = 'assets/' + key + '-motion.webp';
    art.alt = name + ', модель ' + model;
    document.querySelector('#model').textContent = model + ' · № ' + number;
    document.querySelector('#collection').textContent = name;
    document.querySelector('#original').href = 'https://t.me/nft/' + slug;
  });
}
