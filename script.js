class Book{
    constructor(id, title, author, pages, read){
    this.id = id;
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    }

    changeRead(){
    this.read = !this.read
    }
}

class Library{
    constructor(){
        this.myLibrary = []
        this.books = document.querySelector("#books");

        this.dialog = document.querySelector("dialog")
        this.addBtn = document.querySelector("#addBtn")
        this.addBook = document.querySelector("#addBook")
        this.closeDialog = document.querySelector("#closeDialog")
        this.form = document.querySelector("form")

        this.addBtn.addEventListener(("click"), ()=> this.dialog.showModal())
        this.addBook.addEventListener(("click"), ()=> this.dialog.close())
        this.closeDialog.addEventListener(("click"), ()=> this.dialog.close())

        this.form.addEventListener(("submit"), (e)=>{
            e.preventDefault();
            const name = document.querySelector("#title").value;
            const author = document.querySelector("#author").value;
            const pages = document.querySelector("#pages").value;
            const read = document.querySelector("#read").checked;

            this.addBookToLibrary(name,author,pages,read)
            this.form.reset();
        })
    }

    addBookToLibrary(title, author, pages, read){
        const id = crypto.randomUUID();
        const book = new Book(id, title, author, pages, read)
        this.myLibrary.push(book)
        this.displayBooks(this.myLibrary)
    }

    deleteBook(id) {
        this.myLibrary = this.myLibrary.filter(book => book.id !== id);
        this.displayBooks(this.myLibrary);
    }

    displayBooks(arr){
        this.books.innerHTML = "";
        arr.forEach((book) => {
            // Creating Card 
            const card = document.createElement("div")
            card.setAttribute("id","card");

            // Delete Card Button and Object
            const deleteCard = document.createElement("button")
            deleteCard.setAttribute("id", "deleteCard")
            deleteCard.textContent = "x"
            deleteCard.addEventListener("click", () => this.deleteBook(book.id));
            card.appendChild(deleteCard)

            // Creating Details div to put into Card
            const details = document.createElement("div")
            details.setAttribute("id", "details")
            
            // Setting Title & ID
            const title = document.createElement("h2")
            title.setAttribute("id", "title")
            title.setAttribute("data-bookid", `${book.id}`)
            title.textContent = book.title;
            title.style.color = "Black"

            // Setting Author
            const author  = document.createElement("h4")
            author.setAttribute("id", "author")
            author.textContent = `by ${book.author}`;
            author.style.color = "#2F4F4F";

            // Setting Pages
            const pages = document.createElement("p")
            pages.setAttribute("id", "pages")
            pages.textContent = `${book.pages} pages`
            pages.style.color = "grey"

            // Setting Reading Status
            // ReadDiv to store read and toggle
            const readDiv = document.createElement("div")
            readDiv.setAttribute("id", "readDiv")

            // Read
            const read = document.createElement("p")
            read.setAttribute("id", "read")
            read.textContent = book.read ? "read" : "not read yet";
            read.style.color = "grey"

            // Toggle
            const toggle = document.createElement("button")
            toggle.setAttribute("id", "toggle")
            toggle.textContent = book.read ? "unread" : "read";
            toggle.addEventListener("click", () => {
                book.changeRead();
                this.displayBooks(this.myLibrary);
            })
            
            readDiv.appendChild(read)
            readDiv.appendChild(toggle)
            details.appendChild(title)
            details.appendChild(author)
            details.appendChild(pages)
            details.appendChild(readDiv)
            card.appendChild(details)
            this.books.appendChild(card)
        })
    }
}

document.addEventListener("DOMContentLoaded", () => {
    new Library();
});
