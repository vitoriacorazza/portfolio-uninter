// Aguarda o carregamento completo da página (incluindo imagens e CSS) antes de executar o script.
window.onload = function() {

    // Obtém o formulário pelo ID para manipulação
    const formulario = document.getElementById('formulario');

    // Atribui uma função ao evento de envio (submit) do formulário
    formulario.onsubmit = function(evento) {
        
        // Obtém os valores dos campos e remove espaços em branco no início e fim com trim()
        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        const mensagem = document.getElementById('mensagem').value.trim();
        
        // Flag para controlar se há erros de validação
        let temErro = false;
        let mensagemErro = 'Por favor, corrija os seguintes erros:\n\n';
        
        // Valida nome - verifica se o campo está vazio
        if (nome === '') {
            mensagemErro += '• O campo Nome é obrigatório\n';
            temErro = true;
        }
        
        // Validação de e-mail em duas etapas
        if (email === '') {
            mensagemErro += '• O campo E-mail é obrigatório\n';
            temErro = true;
        } else if (email.indexOf('@') === -1 || 
                   email.indexOf('.') === -1 || 
                   email.indexOf('@') === 0 || 
                   email.lastIndexOf('.') < email.indexOf('@') + 2 ||
                   email.lastIndexOf('.') === email.length - 1) {
            mensagemErro += '• Informe um e-mail válido (exemplo: usuario@dominio.com)\n';
            temErro = true;
        }
        
        // Valida mensagem - verifica se o campo está vazio
        if (mensagem === '') {
            mensagemErro += '• O campo Mensagem é obrigatório\n';
            temErro = true;
        }
        
        // Mensagem de erro - se houver erros, exibe o alerta com todas as mensagens acumuladas
        if (temErro) {
            alert(mensagemErro); // Exibe janela pop-up com os erros
            evento.preventDefault(); // Impede o envio real do formulário
            return false;
        }
        
         // Simulação de envio bem-sucedido
        alert('Mensagem enviada com sucesso!');
        
        // Limpa os campos após o envio para permitir nova mensagem
        document.getElementById('nome').value = '';
        document.getElementById('email').value = '';
        document.getElementById('mensagem').value = '';
        
        // Impede o envio real e o recarregamento da página
        evento.preventDefault();
        return false;
    };
};