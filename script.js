// MENU MOBILE
const menuMobile = document.getElementById('menu-mobile');
const nav = document.querySelector('nav');

menuMobile.addEventListener('click', () => {
    nav.classList.toggle('active');
});

// FECHAR MENU AO CLICAR
const links = document.querySelectorAll('nav a');

links.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
    });
});

// FORMULÁRIO DE CONTATO
const form = document.getElementById('form-contato');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nome = form.querySelector('input[type="text"]').value;
    const email = form.querySelector('input[type="email"]').value;
    const telefone = form.querySelectorAll('input[type="text"]')[1].value;
    const mensagem = form.querySelector('textarea').value;

    const assunto = 'Contato pelo Site - Tech Expert';

    const corpo =
        `Nome: ${nome}%0D%0A` +
        `Email: ${email}%0D%0A` +
        `Telefone: ${telefone}%0D%0A%0D%0A` +
        `Mensagem:%0D%0A${mensagem}`;

    window.location.href =
        `mailto:comerciatechexpert@gmail.com?subject=${assunto}&body=${corpo}`;

    form.reset();
});

// EFEITO DE SCROLL SUAVE
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const destino = document.querySelector(this.getAttribute('href'));

        destino.scrollIntoView({
            behavior: 'smooth'
        });
    });
});