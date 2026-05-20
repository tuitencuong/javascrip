const products = [
    {name:"quan",price:100,inStock:true},
    {name:"ao",price:120,inStock:true},
    {name:"giay",price:140,inStock:true},
    {name:"dep",price:160,inStock:false},
    {name:"mu",price:170,inStock:true},
];
//1 in ra ten san pham dau tien 
console.log(products[0]);
//2 thay doi gia cua san pham thu 2 va in ra ds
console.log("yeu cau 2");
products[1].price=150;
products.forEach(function (name){
    console.log(name);
})
//3 them 1 san pham vao cuoi va in ra ds 
console.log("yeu cau 3");
products.push({name:"quan jean",price:200,inStock:true});
for(let i=0;i<products.length;i++){
    console.log(products[i]);
}
//4 xoa 1 san pham o cuoi va in ra ds 
console.log("yeu cau 4");
products.pop();
products.forEach(function(name){
    console.log(name);
});

//5 dung forEach de in ra tat ca cac san pham 
console.log("yeu cau 5");
products.forEach(function(name){
    console.log(name);
});

//6 dung map de tao mang moi chi chua gia tien 
console.log("yeu cau 6");
const newArray = products.map(function(products){return products.price});
newArray.forEach(function(name){
    console.log(name);
});

//7 dung filter de tao 1 mang co instock = true

console.log("yeu cau 7");
const newArray1 = products.filter(function(products){return products.inStock==true});
newArray1.forEach(function(name){
    console.log(name);
});

//8 dung for .. in de duyet qua thuoc tinh cua phan tu dau tien
console.log("yeu cau 8");
for (let key in products[0]) console.log(key);