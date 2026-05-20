function tinhTrungBinh(diemToan,diemVan,diemAnh){
    return (diemToan + diemAnh + diemVan)/3;
}
function xepLoai(diemTrungBinh){
    if(diemTrungBinh>=9) return "xuat sac";
    if(diemTrungBinh>=8) return "gioi";
    if(diemTrungBinh>=6.5) return "kha";
    return "trung binh";
}
const diemToan = 9;
const diemVan = 8;
const diemAnh = 7;

console.log(`dtb ${tinhTrungBinh(diemToan,diemVan,diemAnh)}\nxep hang ${xepLoai(tinhTrungBinh(diemToan,diemVan,diemAnh))}`);