function DadosCarros() {
    const carros = [
    {
        id: 1,
        nome: 'Onix',
        modelo: '1.0 Turbo Flex AT',
        marca:  'Chevrolet',
        preço: 98900.00
    },
    {
        id: 2,
        nome: 'Corolla',
        modelo: 'XEi 2.0 Flex AT',
        marca:  'Toyota',
        preço: 160000.00
    },
    {
        id: 3,
        nome: 'Polo',
        modelo: 'Highline 170 TSI',
        marca:  'Volkswagen',
        preço: 122000.00
    },
    {
        id: 4,
        nome: 'Pulse',
        modelo: 'Impetus 1.0 Turbo Flex AT',
        marca:  'Fiat',
        preço: 135500.00
    },
    {
        id: 5,
        nome: 'Compass',
        modelo: 'Limited 1.3 Turbo Flex AT',
        marca:  'Jeep',
        preço: 220000.00
    }
]
    return (
        <div>
            {carros.map((carro) => (
                <ul key={carro.id}>
                    <li><h1>{carro.nome}</h1></li>
                    <li><h2>{carro.modelo}</h2></li>
                    <li><h2>{carro.marca}</h2></li>
                    <li><h3>R${carro.preço}</h3></li>
                    <br />
                </ul>
            ))}
        </div>
    )
}

export default DadosCarros