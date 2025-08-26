//Interação de envio do formulário para contato.
//Aqui foram elaboradas algumas condições para que não houvesse erro de digitação nos campos
//Mostrando alertas caso o usuário obtenha sucesso ou falha ao digitar os dados e enviar

document.querySelector('button').addEventListener('click', function () {
    const nome = document.getElementById('nomemsg').value;
    const email = document.getElementById('emailmsg').value;
    const mensagem = document.getElementById('mensagem').value;

//Preenchimento de todos os campos para envio.

    if (!nome || !email || !mensagem) {
        alert('Por favor, preencha todos os campos!');
        return;
    }

//Condições para efetivo sucesso no campo de email

    if (!email.includes('@') || !email.includes('.')) {
        alert('Por favor, digite um e-mail válido!');
        return;
    }

//Alerta de sucesso de envio.

    alert(`Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`);



    // Limpando os inputs
    document.getElementById('nome').value = '';
    document.getElementById('email').value = '';
    document.getElementById('mensagem').value = '';
});
