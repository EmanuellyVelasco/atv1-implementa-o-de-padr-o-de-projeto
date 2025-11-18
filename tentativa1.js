var CarroHonda = /** @class */ (function () {
    function CarroHonda() {
    }
    CarroHonda.prototype.montar = function () {
        return "Carro Honda - Montado";
    };
    return CarroHonda;
}());
var MotoHonda = /** @class */ (function () {
    function MotoHonda() {
    }
    MotoHonda.prototype.montar = function () {
        return "Moto Honda - Montada";
    };
    return MotoHonda;
}());
var CarroBMW = /** @class */ (function () {
    function CarroBMW() {
    }
    CarroBMW.prototype.montar = function () {
        return "Carro BMW - Montado";
    };
    return CarroBMW;
}());
var MotoBMW = /** @class */ (function () {
    function MotoBMW() {
    }
    MotoBMW.prototype.montar = function () {
        return "Moto BMW - Montada";
    };
    return MotoBMW;
}());
var HondaFactory = /** @class */ (function () {
    function HondaFactory() {
    }
    HondaFactory.prototype.criarCarro = function () {
        return new CarroHonda();
    };
    HondaFactory.prototype.criarMoto = function () {
        return new MotoHonda();
    };
    return HondaFactory;
}());
var BMWFactory = /** @class */ (function () {
    function BMWFactory() {
    }
    BMWFactory.prototype.criarCarro = function () {
        return new CarroBMW();
    };
    BMWFactory.prototype.criarMoto = function () {
        return new MotoBMW();
    };
    return BMWFactory;
}());
function cliente(factory) {
    var carro = factory.criarCarro();
    var moto = factory.criarMoto();
    console.log("Carro criado: ".concat(carro.montar()));
    console.log("Moto criada: ".concat(moto.montar()));
    console.log('--------------------------');
}
console.log('Cliente: Criando veículos da Família Honda (HondaFactory)');
cliente(new HondaFactory());
console.log('Cliente: Criando veículos da Família BMW (BMWFactory)');
cliente(new BMWFactory());
