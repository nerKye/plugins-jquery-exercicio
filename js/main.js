$(document).ready(function () {
    // Carousel: o seletor precisa ser o mesmo ID da div no HTML
    $('#carousel-imagens').slick({
        autoplay: true,
        autoplaySpeed: 3000,
        arrows: false,
        dots: true
    });

    // Máscaras: o método do plugin se chama mask
    $('#telefone').mask('(00) 00000-0000', {
        placeholder: '(DDD) 12345-6789'
    });

    $('#cpf').mask('000.000.000-00', {
        placeholder: '123.456.789-00'
    });

    $('#cep').mask('00000-000', {
        placeholder: '01234-567'
    });

    // Validação: as regras do plugin são escritas em inglês (required, email, minlength)
    $('#form').validate({
        rules: {
            nome: {
                required: true
            },
            email: {
                required: true,
                email: true
            },
            telefone: {
                required: true,
                minlength: 15
            },
            endereco: {
                required: true
            },
            cep: {
                required: true,
                minlength: 9
            },
            cpf: {
                required: true,
                minlength: 14
            }
        },
        messages: {
            telefone: {
                minlength: 'Digite o telefone completo, com DDD.'
            },
            cpf: {
                minlength: 'Digite os 11 números do CPF.'
            },
            cep: {
                minlength: 'Digite os 8 números do CEP.'
            }
        },
        submitHandler: function (form) {
            alert('Sua requisição foi enviada para análise, parabéns pela aquisição!');
            form.reset();
        },
        invalidHandler: function (evento, validator) {
            alert('Por favor, preencha os campos para prosseguir com a compra!');
        }
    });
});
