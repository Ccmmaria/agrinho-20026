// Gerenciamento de Alto Contraste
function alternarContraste() {
    const body = document.body;
    
    if (body.hasAttribute('data-theme')) {
        body.removeAttribute('data-theme');
        localStorage.setItem('agro-theme', 'default');
    } else {
        body.setAttribute('data-theme', 'high-contrast');
        localStorage.setItem('agro-theme', 'high-contrast');
    }
}

// Gerenciamento de Tamanho da Fonte (Escalonamento Dinâmico)
let fontScale = 100;

function alterarFonte(direcao) {
    const html = document.documentElement;
    const novoTamanho = fontScale + (direcao * 10);
    
    // Mantém o tamanho entre 80% e 140% para evitar quebras graves de layout
    if (novoTamanho >= 80 && novoTamanho <= 140) {
        fontScale = novoTamanho;
        html.style.fontSize = `${fontScale}%`;
    }
}

// Inicialização: Aplica as preferências salvas do usuário ao carregar a página
window.addEventListener('DOMContentLoaded', () => {
    const temaSalvo = localStorage.getItem('agro-theme');
    if (temaSalvo === 'high-contrast') {
        document.body.setAttribute('data-theme', 'high-contrast');
    }
});