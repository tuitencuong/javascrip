const fullName="nguyen dang cuong";
const birthYear=2005;
const isStudent=true;

const today=new Date();
const currentYear=today.getFullYear();
console.log(`Ten ${fullName},Tuoi ${currentYear-birthYear},phai hoc sinh khong :${isStudent}`);