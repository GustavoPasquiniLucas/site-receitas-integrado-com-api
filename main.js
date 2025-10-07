// ======================================================================
// main.js - JS CUSTOMIZADO PARA FUNCIONALIDADES GERAIS
// (Navbar, Carousel, Validação do Formulário)
// ======================================================================

document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Navbar Fixa e Efeito de Rolar
    const navbar = document.getElementById('mainNav');
    if (navbar) {
        window.addEventListener('scroll', () => {
            // Adiciona/Remove a classe 'navbar-scrolled' para mudar o estilo
            if (window.scrollY > 100) {
                navbar.classList.add('navbar-scrolled');
            } else {
                navbar.classList.remove('navbar-scrolled');
            }
        });
    }

    // 2. Validação do Formulário de Contato
    const form = document.getElementById('contactForm');
    const submitButton = document.getElementById('submitButton');
    const successMessage = document.getElementById('contactSuccessMessage');
    const errorMessage = document.getElementById('contactErrorMessage');

    if (form) {
        form.addEventListener('submit', function(event) {
            
            event.preventDefault();
            event.stopPropagation();

            if (form.checkValidity()) {
                // Simulação de envio
                submitButton.textContent = 'Enviando...';
                submitButton.classList.add('disabled');
                
                setTimeout(() => {
                    form.reset();
                    form.classList.remove('was-validated');
                    successMessage.style.display = 'block';
                    errorMessage.style.display = 'none';
                    submitButton.textContent = 'Enviar Mensagem';
                    submitButton.classList.add('disabled');
                    
                    setTimeout(() => successMessage.style.display = 'none', 5000);
                }, 2000);

            } else {
                form.classList.add('was-validated');
                submitButton.classList.remove('disabled');
            }
        });
        
        // Ativar/Desativar botão de submit baseado na validação
        form.addEventListener('change', () => {
            if (form.checkValidity()) {
                submitButton.classList.remove('disabled');
            } else {
                submitButton.classList.add('disabled');
            }
        });
    }

});