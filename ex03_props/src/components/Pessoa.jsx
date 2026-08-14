const Pessoa = ({nome = 'Gandini', idade = 18, cidade = 'São Paulo', endereço = 'aqui'}) => {
    return (
        <div>
            <p>nome: {nome}</p>
            <p>idade: {idade} anos.</p>
            <p>cidade: {cidade}</p>
            <p>endereço: {endereço}</p>
        </div>
    )
}

export default Pessoa
