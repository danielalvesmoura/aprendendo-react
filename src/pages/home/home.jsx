import {useNavigate} from 'react-router-dom';
import { useEffect, useState } from 'react';

const Home = () => {
    const navigate = useNavigate();
    
    const [lista, setLista] = useState([]);

    function remover(nome) {
        const lista = JSON.parse(localStorage.getItem('lista')) || [];

        localStorage.setItem('lista',lista.filter(tarefa => tarefa.nome != nome));
    }

    useEffect(() => {
        const lista = JSON.parse(localStorage.getItem('lista')) || [];
        setLista(lista);
    });

    return (
        <div>
            <header>
                <h1>Lista de Tarefas</h1>
            </header> 
            <button onClick={() => navigate('/form')}>Adicionar</button>

            <ul>
                {lista.map(tarefa => (
                    <li>
                        {tarefa.nome}
                        <button onClick={remover(tarefa.nome)}>Deletar</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Home;