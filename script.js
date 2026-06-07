import { db, colecao } from './firebase-config.js';
import { addDoc, getDocs, deleteDoc, doc } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const form = document.getElementById('formAluno');
const listaDiv = document.getElementById('listaAlunos');


async function listarAlunos() {
    try {
        listaDiv.innerHTML = '<p class="loading">Carregando...</p>';
        const snapshot = await getDocs(colecao);
        
        if (snapshot.empty) {
            listaDiv.innerHTML = '<p class="loading">Nenhum aluno cadastrado.</p>';
            return;
        }

        listaDiv.innerHTML = '';
        snapshot.forEach(doc => {
            const aluno = doc.data();
            const alunoId = doc.id;
            
            // Converter timestamp para data legível (BÔNUS)
            let dataFormatada = 'Data não disponível';
            if (aluno.dataNascimento && aluno.dataNascimento.toDate) {
                const data = aluno.dataNascimento.toDate();
                dataFormatada = data.toLocaleDateString('pt-BR');
            }

            const cardAluno = document.createElement('div');
            cardAluno.className = 'aluno-item';
            cardAluno.innerHTML = `
                <div class="aluno-info">
                    <strong>${aluno.nome}</strong><br>
                    RA: ${aluno.ra}<br>
                    Nascimento: ${dataFormatada}
                </div>
                <button class="btn-delete" data-id="${alunoId}">Excluir</button>
            `;
            listaDiv.appendChild(cardAluno);
        });

        // Adicionar eventos de exclusão
        document.querySelectorAll('.btn-delete').forEach(btn => {
            btn.addEventListener('click', () => excluirAluno(btn.dataset.id));
        });

    } catch (error) {
        console.error("Erro ao listar:", error);
        listaDiv.innerHTML = '<p class="error">Erro ao carregar alunos.</p>';
    }
}

// FUNÇÃO: Inserir aluno
async function inserirAluno(nome, ra, dataNascimento) {
    try {
        // Validação de tipo STRING
        if (typeof nome !== 'string' || nome.trim() === '') {
            throw new Error('O campo "nome" deve ser uma string não vazia');
        }
        
        if (typeof ra !== 'string' || ra.trim() === '') {
            throw new Error('O campo "RA" deve ser uma string não vazia');
        }
        
        // Converter para Timestamp
        const timestamp = new Date(dataNascimento);
        
        if (isNaN(timestamp.getTime())) {
            throw new Error('Data de nascimento inválida');
        }
        
        const novoAluno = {
            nome: nome.trim(),
            ra: ra.trim(),
            dataNascimento: timestamp
        };
        
        await addDoc(colecao, novoAluno);
        alert("Aluno cadastrado com sucesso!");
        return true;
    } catch (error) {
        console.error("Erro ao inserir:", error);
        alert(`Erro: ${error.message}`);
        return false;
    }
}

// FUNÇÃO: Excluir aluno
async function excluirAluno(id) {
    if (!confirm("Tem certeza que deseja excluir este aluno?")) return;
    
    try {
        await deleteDoc(doc(db, "BD3-NoSQL-Firestore", id));
        alert("Aluno excluído com sucesso!");
        await listarAlunos();
    } catch (error) {
        console.error("Erro ao excluir:", error);
        alert("Erro ao excluir aluno.");
    }
}

// EVENTO: Submissão do formulário
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const nome = document.getElementById('nome').value;
    const ra = document.getElementById('ra').value;
    const dataNascimento = document.getElementById('dataNascimento').value;
    
    if (!nome || !ra || !dataNascimento) {
        alert("Preencha todos os campos!");
        return;
    }
    
    const sucesso = await inserirAluno(nome, ra, dataNascimento);
    if (sucesso) {
        form.reset();
        await listarAlunos();
    }
});

// Carregar lista ao iniciar
listarAlunos();