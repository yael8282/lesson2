// חלק ב
let book = {
  title: "מבוך הבדולח",
  author: "מיה קינן",
  pages: 320,
  price: 55,
  inStock: true
};
console.log(`${book.title}-${book.pages}`);
book.price = 65;

function bookCard(b){
    return`
        <div>
            <h2>📘 ${b.title}</h2>
            <p>${b.author}</p>
            <p>${b.pages} עמודים</p>
            <p>💰 ${b.price} ש"ח</p>
        </div>
`;
}
document.body.innerHTML = bookCard(book);

function createBook(title, author, pages, price = 50){
    return {
        title: title,
        author: author,
        pages: pages,
        price: price
    };
}
let book2 = createBook("דומי נפשי", "ליבי קליין", 200, 45);
document.body.innerHTML = `
    <div style="display: flex; gap: 20px;">
        ${bookCard(book)}
        ${bookCard(book2)}
    </div>`;

function discount(b, percent) {
    return {
        ...b,
        price: b.price * (1 - percent / 100)
    };
}
function giveDiscount() {
    book = discount(book, 20);
    document.body.innerHTML = `${bookCard(book)}<button onclick="giveDiscount()">הנחה נוספת</button>`;
}
function addOne(n) {
    return n + 1;
}
let x = 5;
x = addOne(x);
console.log(x);
document.body.innerHTML = `${bookCard(book)}<button onclick="giveDiscount()">קבלת הנחה</button>`;