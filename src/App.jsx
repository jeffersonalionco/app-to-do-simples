import { useState } from 'react'
import './App.css'
import Botao from './components/Botao'

function App() {
  const [texto, setTexto] = useState('')
  const [tarefas, setTarefas] = useState([
    { id: 1, texto: 'Primeira Tarefa', feita: false },
  ])

  function validarPrompt() {}

  function adicionarTarefa() {
    const textoLimpo = texto.trim()
    if (textoLimpo === '') return

    validarPrompt()

    const novaTarefa = {
      id: Date.now(),
      texto: textoLimpo,
      feita: false,
    }

    setTarefas([...tarefas, novaTarefa])
    setTexto('')
  }

  function trocarFeita(id) {
    const novaLista = tarefas.map((tarefa) => {
      if (tarefa.id === id) {
        return { ...tarefa, feita: !tarefa.feita }
      }
      return tarefa
    })

    setTarefas(novaLista)
  }

  function removerTarefa(id) {
    const semTarefa = tarefas.filter((tarefa) => tarefa.id !== id)
    setTarefas(semTarefa)
  }

  return (
    <main className="caixa-geral">
      <h1>Gerenciador de Tarefas  - To-do</h1>

      <div className="area-add">
        <input
          type="text"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="digite uma tarefa..."
        />
        <Botao onClick={adicionarTarefa}>Adicionar</Botao>
      </div>

      <ul className="lista-tarefas">
        {tarefas.map((tarefa) => (
          <li key={tarefa.id} className={tarefa.feita ? 'item feito' : 'item'}>
            <input
              type="checkbox"
              checked={tarefa.feita}
              onChange={() => trocarFeita(tarefa.id)}
            />
            <span>{tarefa.texto}</span>
            <Botao className="btn-remove" onClick={() => removerTarefa(tarefa.id)}>
              Remover
            </Botao>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default App
