interface IVeiculo {
    montar(): string;
}

interface IVeiculoFactory {
    criarCarro(): IVeiculo;
    criarMoto(): IVeiculo;
}

class CarroHonda implements IVeiculo {
    constructor() {}
    montar(): string {
        return "Carro Honda - Montado";
    }
}

class MotoHonda implements IVeiculo {
    constructor() {}
    montar(): string {
        return "Moto Honda - Montada";
    }
}

class CarroBMW implements IVeiculo {
    constructor() {}
    montar(): string {
        return "Carro BMW - Montado";
    }
}

class MotoBMW implements IVeiculo {
    constructor() {}
    montar(): string {
        return "Moto BMW - Montada";
    }
}

class HondaFactory implements IVeiculoFactory {
    constructor() {}
    criarCarro(): IVeiculo {
        return new CarroHonda();
    }
    criarMoto(): IVeiculo {
        return new MotoHonda();
    }
}

class BMWFactory implements IVeiculoFactory {
    constructor() {}
    criarCarro(): IVeiculo {
        return new CarroBMW();
    }
    criarMoto(): IVeiculo {
        return new MotoBMW();
    }
}

function cliente(factory: IVeiculoFactory) {
    const carro = factory.criarCarro();
    const moto = factory.criarMoto();

    console.log(`Carro criado: ${carro.montar()}`);
    console.log(`Moto criada: ${moto.montar()}`);
    console.log('--------------------------');
}

console.log('Cliente: Criando veículos da Família Honda (HondaFactory)');
cliente(new HondaFactory());

console.log('Cliente: Criando veículos da Família BMW (BMWFactory)');
cliente(new BMWFactory());