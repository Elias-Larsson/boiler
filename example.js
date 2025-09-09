const add = (x) => (y) => x + y;
// const add = (x, y) => x + y

const double = (x) => x * 2;

const pipe = (...functions) => (val) => functions.reduce((acc, fn) => fn(acc), val)

const pipeline = pipe(add, double) // const pipeline = (data) => [add, double].reduce((acc, fn) => fn(acc), data)

const result = pipeline(5)

const numbers = [3, 5, 7, 10, 4]

const sum = numbers.reduce((acc, curr) => acc + curr, 0)

const products = [{
    cost: 25,
    vatRate: 25
}, {
    cost: 75,
    vatRate: 25
}, {
    cost: 139,
    vatRate: 25
},{
    cost: 99,
    vatRate: 12
}]

const receipt = products.reduce((acc, curr) => {
    const vatAmount = curr.cost * (curr.vatRate / 100)
    
    return {
        total_incl_vat: acc.total_incl_vat + curr.cost,
        total_vat: acc.total_vat + vatAmount
    }
}, {
    total_incl_vat: 0,
    total_vat: 0
})

console.log(receipt)