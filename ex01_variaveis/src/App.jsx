import './App.css'

function App() {
  const produtos = [
    {id: 1,
     nome: 'Headphone Bluetooth', 
     desc: 'Fone de ouvido sem fio com cancelamento ativo de ruído, bateria de até 30 horas e microfone integrado.',
     marca: 'SoundTech',
     preco: 349.90}
  ]

  return (
    <div>
       <h1>Produtos</h1>
       {produtos.map((produto) => (
        <li key={produto.id}>
          <h2>{produto.nome}</h2>
          <p>{produto.desc}</p>
          <p>{produto.marca}</p>
          <p>R${produto.preco}</p>
          <br />
        </li>
       ))}
    </div>
  )
}

export default App
