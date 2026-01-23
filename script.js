// Câu 1: Khai báo constructor function Product
function Product(id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
}

// Câu 2: Khởi tạo mảng products (ít nhất 6 sản phẩm, 2 danh mục)
const products = [
    new Product(1, "Laptop Dell XPS", 40000000, 5, "Electronics", true),
    new Product(2, "iPhone 15", 32000000, 0, "Electronics", true),
    new Product(3, "Samsung TV", 15000000, 2, "Electronics", false),
    new Product(4, "Mouse Logitech", 500000, 10, "Accessories", true),
    new Product(5, "Keyboard Mechanical", 1200000, 5, "Accessories", true),
    new Product(6, "Headphone Sony", 2500000, 3, "Accessories", true)
];

console.log("--- Câu 2: Danh sách sản phẩm khởi tạo ---");
console.log(products);

// Câu 3: Tạo mảng mới chỉ chứa name và price
const nameAndPrice = products.map(p => {
    return { name: p.name, price: p.price };
});
console.log("--- Câu 3: Mảng name và price ---");
console.log(nameAndPrice);

// Câu 4: Lọc sản phẩm còn hàng (quantity > 0)
const availableProducts = products.filter(p => p.quantity > 0);
console.log("--- Câu 4: Sản phẩm còn hàng (quantity > 0) ---");
console.log(availableProducts);

// Câu 5: Kiểm tra có ít nhất 1 sản phẩm giá trên 30.000.000 không
const hasExpensiveProduct = products.some(p => p.price > 30000000);
console.log("--- Câu 5: Có sản phẩm giá > 30.000.000 không? ---");
console.log(hasExpensiveProduct ? "Có" : "Không");

// Câu 6: Kiểm tra tất cả sản phẩm danh mục "Accessories" có đang bán (isAvailable = true) hay không
// Lọc ra Accessories trước, sau đó dùng every để kiểm tra
const allAccessoriesAvailable = products
    .filter(p => p.category === "Accessories")
    .every(p => p.isAvailable === true);
console.log("--- Câu 6: Tất cả Accessories có đang bán không? ---");
console.log(allAccessoriesAvailable ? "Có" : "Không");

// Câu 7: Tính tổng giá trị kho hàng (price * quantity)
const totalInventoryValue = products.reduce((total, p) => {
    return total + (p.price * p.quantity);
}, 0);
console.log("--- Câu 7: Tổng giá trị kho hàng ---");
console.log(totalInventoryValue.toLocaleString('vi-VN') + " VNĐ");

// Câu 8: Dùng for...of in ra thông tin
console.log("--- Câu 8: Dùng for...of ---");
for (const p of products) {
    console.log(`Tên: ${p.name} - Danh mục: ${p.category} - Trạng thái: ${p.isAvailable ? "Đang bán" : "Ngừng bán"}`);
}

// Câu 9: Dùng for...in in ra tên thuộc tính và giá trị (Lấy sản phẩm đầu tiên làm ví dụ)
console.log("--- Câu 9: Dùng for...in (Ví dụ sản phẩm đầu tiên) ---");
const firstProduct = products[0];
for (const key in firstProduct) {
    console.log(`${key}: ${firstProduct[key]}`);
}

// Câu 10: Lấy danh sách tên các sản phẩm đang bán (isAvailable = true) VÀ còn hàng (quantity > 0)
const activeProducts = products
    .filter(p => p.isAvailable === true && p.quantity > 0)
    .map(p => p.name); // Chỉ lấy tên
console.log("--- Câu 10: Sản phẩm đang bán và còn hàng ---");
console.log(activeProducts);