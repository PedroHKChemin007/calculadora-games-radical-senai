const calcular = require('./calculador');

describe('Funções de calculo ', function(){
    test('Calcular a soma entre 2 números', function(){
        expect(calcular.somar(5,15)).toBe(20);
    });

    test('Calcular a subtraçao entre 2 números', function(){
        expect(calcular.subtrair(5,15)).toBe(10);
    });

    test('Calcular a divisao entre 2 números', function(){
        expect(calcular.dividir(5,15)).toBe(10);
    });

    test('Calcular a multiplicaçao entre 2 números', function(){
        expect(calcular.multiplicar(5,15)).toBe(10);
    });

    test('Calcular a dividisao entre 2 números', function(){
        expect(calcular.dividir(5,15)).toBe(10);
    });

    test('Calcular a dividisao entre 2 números', function(){
        expect(calcular.potencia(5,15)).toBe(10);
    });
    test('Calcular a dividisao entre 2 números', function(){
        expect(calcular.potencia(5,15)).toBe(10);
})