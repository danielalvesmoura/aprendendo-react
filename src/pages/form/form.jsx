import { useNavigate } from 'react-router-dom';
import {useState} from 'react';

const Form = () => {

    const navigate = useNavigate();
    const [nome, setNome] = useState('');

    function salvar() {
        const lista = JSON.parse(localStorage.getItem('lista')) || [];

        const tarefa = {
            nome: nome
        }

        lista.push(tarefa);

        localStorage.setItem('lista',JSON.stringify(lista));

        navigate('/');
    }

    return (
        <div>
            <header>
                <h1>Adicionar Tarefa</h1>
            </header>

            <p>nome: {nome}</p>

            <input type="text" onChange={(e) => setNome(e.target.value)}/>
            <button onClick={() => salvar()}>Salvar</button>
        </div>
    )
}

export default Form;