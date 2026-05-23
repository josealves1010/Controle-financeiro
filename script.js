// Inputs do formulário
const inputNome = document.getElementById('nome-gasto');
const inputValor = document.getElementById('valor-gasto');
const selectTipo = document.getElementById('tipo-gasto');
const btnAdicionar = document.getElementById('btn-adicionar');

// Textos dos resumos (onde os totais vão mudar)
const painelSaldo = document.getElementById('saldo-atual');
const painelEntradas = document.getElementById('total-entradas');
const painelSaidas = document.getElementById('total-saidas');

// Tabela onde a lista vai aparecer
const listaTransacoes = document.getElementById('lista-transacoes');

let listaDeGastos = [];

function atualizarPainel() {
    // 1. Limpa a tabela antiga para não duplicar os itens
    listaTransacoes.innerHTML = '';

    // Variables para acumular os valores matemáticos
    let entradas = 0;
    let saidas = 0;

    // 2. Passa de item em item na nossa lista fazendo as contas e criando o HTML
    listaDeGastos.forEach((gasto) => {
        const valorNumerico = Number(gasto.valor);

        // Se for entrada, soma nas entradas. Se for saída, soma nas saídas.
        if (gasto.tipo === 'entrada') {
            entradas += valorNumerico;
        } else {
            saidas += valorNumerico;
        }

        // Define a cor do texto do valor baseado no tipo
        const classeCor = gasto.tipo === 'entrada' ? 'verde' : 'vermelho';
        const sinal = gasto.tipo === 'entrada' ? '+' : '-';

        // Cria a linha da tabela para esse gasto
        listaTransacoes.innerHTML += `
            <tr>
                <td>${gasto.nome}</td>
                <td class="${classeCor}">${sinal} R$ ${valorNumerico.toFixed(2)}</td>
                <td>${gasto.tipo.toUpperCase()}</td>
            </tr>
        `;
    });

    // 3. Faz a conta do saldo final
    const saldoTotal = entradas - saidas;

    // 4. Joga os valores calculados lá nos cartões do topo
    painelEntradas.innerText = `R$ ${entradas.toFixed(2)}`;
    painelSaidas.innerText = `R$ ${saidas.toFixed(2)}`;
    painelSaldo.innerText = `R$ ${saldoTotal.toFixed(2)}`;

    // Muda a cor do saldo se ele estiver negativo
    if (saldoTotal >= 0) {
        painelSaldo.className = 'verde';
    } else {
        painelSaldo.className = 'vermelho';
    }
}

btnAdicionar.addEventListener('click', () => {
    // Validação simples: se um dos campos estiver vazio, não faz nada
    if (inputNome.value === '' || inputValor.value === '') {
        alert('Por favor, preencha todos os campos!');
        return;
    }

    // Cria um "Objeto" com as informações do gasto atual
    const novoGasto = {
        nome: inputNome.value,
        valor: inputValor.value,
        tipo: selectTipo.value
    };

    // Empurra (.push) o objeto para dentro da nossa lista (Array)
    listaDeGastos.push(novoGasto);

    // Atualiza a tela com as novas contas
    atualizarPainel();

    // Limpa as caixinhas de texto para o usuário digitar o próximo
    inputNome.value = '';
    inputValor.value = '';
    selectTipo.value = 'entrada'; // <-- Adicione essa linha para resetar o select para "Entrada"
});

    
