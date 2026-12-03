// חלק ב
let book = {
  title: "מבוך הבדולח",
  author: "מיה קינן",
  pages: 320,
  price: 55,
  inStock: true
};
console.log(`${book.title}-${book.pages}`);
book.price = 70;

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