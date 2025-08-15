document.addEventListener('DOMContentLoaded', () => {
    const planCards = document.querySelectorAll('.plan-card');
    const selectPlanButtons = document.querySelectorAll('.select-plan-btn');
    const cadastroFormSection = document.getElementById('cadastro-form-section');
    const selectedPlanDisplay = document.getElementById('selected-plan-display');
    const selectedPlanInput = document.getElementById('selected-plan-input');
    const registrationForm = document.getElementById('professional-registration-form');
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn'); // Assumi que este é o botão "Cadastre-se" do navbar

    // Funcionalidade de seleção visual dos planos
    planCards.forEach(card => {
        card.addEventListener('click', () => {
            // Remove a classe 'selected' de todos os cards
            planCards.forEach(c => c.classList.remove('selected'));
            // Adiciona a classe 'selected' ao card clicado
            card.classList.add('selected');
        });
    });

    // Evento de clique para os botões "Escolher Plano"
    selectPlanButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            event.preventDefault(); // Impede o comportamento padrão do botão (submissão de formulário, se fosse o caso)
            const planName = button.dataset.planName;
            
            // Exibe o nome do plano escolhido na seção do formulário
            if (selectedPlanDisplay) {
                selectedPlanDisplay.textContent = planName;
            }
            // Preenche o input oculto com o nome do plano
            if (selectedPlanInput) {
                selectedPlanInput.value = planName;
            }

            // Mostra a seção do formulário de cadastro
            if (cadastroFormSection) {
                cadastroFormSection.classList.remove('hidden');
                // Rola a página suavemente para a seção do formulário
                cadastroFormSection.scrollIntoView({ behavior: 'smooth' });
            }

            // Garante que o card clicado esteja visualmente selecionado (se não foi feito pelo clique direto no card)
            planCards.forEach(c => c.classList.remove('selected'));
            button.closest('.plan-card').classList.add('selected');
        });
    });

    // Validação básica do formulário de registro
    if (registrationForm) {
        registrationForm.addEventListener('submit', (event) => {
            const senha = document.getElementById('senha')?.value;
            const confirmarSenha = document.getElementById('confirmar_senha')?.value;

            if (senha && confirmarSenha && senha !== confirmarSenha) {
                alert('As senhas não coincidem. Por favor, verifique.');
                event.preventDefault(); // Impede o envio do formulário
            } else {
                alert('Cadastro enviado com sucesso! (Este é apenas um exemplo, os dados não foram realmente salvos.)');
                // Aqui você faria uma requisição AJAX para enviar os dados para o seu backend
                // Por exemplo:
                // const formData = new FormData(registrationForm);
                // fetch('/api/cadastro-profissional', {
                //     method: 'POST',
                //     body: formData
                // })
                // .then(response => response.json())
                // .then(data => console.log(data))
                // .catch(error => console.error('Erro:', error));
                event.preventDefault(); // Previne o recarregamento da página para demonstração
            }
        });
    }

    // Funcionalidade dos botões da navbar (login/cadastro)
    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            alert('Botão "Entrar" clicado! Redirecionando para a página de login...');
            // Ex: window.location.href = '/login.html';
        });
    }

    if (registerBtn) {
        registerBtn.addEventListener('click', () => {
            alert('Botão "Cadastre-se" clicado! Redirecionando para a página de cadastro...');
            // Ex: window.location.href = '/cadastro-profissional.html'; // Ou para um modal de cadastro
        });
    }

    // Máscaras para CPF e Telefone (opcional, mas recomendado para UX)
    const cpfInput = document.getElementById('cpf');
    const telefoneInput = document.getElementById('telefone');

    if (cpfInput) {
        cpfInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, ''); // Remove tudo que não é dígito
            value = value.replace(/(\d{3})(\d)/, '$1.$2');
            value = value.replace(/(\d{3})(\d)/, '$1.$2');
            value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
            e.target.value = value;
        });
    }

    if (telefoneInput) {
        telefoneInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, ''); // Remove tudo que não é dígito
            value = value.replace(/^(\d{2})(\d)/g, '($1) $2');
            value = value.replace(/(\d)(\d{4})$/, '$1-$2');
            e.target.value = value;
        });
    }
});