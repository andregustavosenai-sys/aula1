    const precobase = 200;
    const desconto = 0.1;
    const frete = 23;

        const ValorDesconto = precobase * desconto;
        const precofinal = precobase - ValorDesconto;

        document.getElementById('preco-final').innerText = precofinal;

        const valorcomfrete = precofinal + frete;

        document.getElementById('frete').innerText = valorcomfrete;