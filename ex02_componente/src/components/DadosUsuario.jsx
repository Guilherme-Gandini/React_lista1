function DadosUsuarios() {
    const usuarios = [
    {
        id: 1,
        nome: 'Guilherme', sobrenome: 'Gandini', email: 'guilherme.gandini@email', sexo: 'Masculino', idade: 18}
    ]

    return (
        <div>
            {usuarios.map((usuario) => (
            <li key={usuario.id}>
                <h2>{usuario.nome} {usuario.sobrenome}</h2>
                <p>{usuario.email}</p>
                <p>{usuario.sexo}</p>
                <p>{usuario.idade}</p>
            </li>
        ))}
    </div>
)
}

export default DadosUsuarios
