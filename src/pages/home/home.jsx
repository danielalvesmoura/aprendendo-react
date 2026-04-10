import {useNavigate} from 'react-router-dom';
import { useEffect } from 'react';

const Home = () => {
    const navigate = useNavigate();
    
    const {lista, setLista} = useState([]);

    function remover(nome) {
        const lista = JSON.parse(localStorage.getItem('lista')) || [];

        localStorage.setItem('lista',lista.filter(tarefa => tarefa.nome != nome));
    }

    function deletar() {

    }

    useEffect(() => {

    });

    return (
        <div>
            <header>
                <h1>Lista de Tarefas</h1>
            </header> 
            <button onClick={() => navigate('/form')}>Adicionar</button>

            <ul>
                {itens.map(tarefa => (
                    <li>${tarefa.nome}</li>
                ))}
            </ul>
        </div>
    )
}

export default Home;