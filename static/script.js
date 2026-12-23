let books = JSON.parse(localStorage.getItem("libraryBooks")) || [];

const bookForm = document.getElementById("bookForm");
const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const searchInput = document.getElementById("searchInput");
const filterSelect = document.getElementById("filterSelect");
const bookList = document.getElementById("bookList");

function saveBooks() {
    localStorage.setItem("libraryBooks", JSON.stringify(books));
}

function updateDashboard() {
    document.getElementById("totalBooks").textContent = books.length;

    const available = books.filter(book => !book.issued).length;
    const issued = books.filter(book => book.issued).length;

    document.getElementById("availableBooks").textContent = available;
    document.getElementById("issuedBooks").textContent = issued;
}

bookForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = titleInput.value.trim();
    const author = authorInput.value.trim();

    if (!title || !author) {
        alert("Please enter book title and author.");
        return;
    }

    const newBook = {
        id: Date.now(),
        title: title,
        author: author,
        issued: false
    };

    books.push(newBook);

    saveBooks();
    bookForm.reset();
    displayBooks();
});

function toggleBook(id) {
    books = books.map(book => {
        if (book.id === id) {
            book.issued = !book.issued;
        }
        return book;
    });

    saveBooks();
    displayBooks();
}

function deleteBook(id) {
    if (!confirm("Are you sure you want to delete this book?")) {
        return;
    }

    books = books.filter(book => book.id !== id);

    saveBooks();
    displayBooks();
}

function displayBooks() {
    const searchText = searchInput.value.toLowerCase();
    const filter = filterSelect.value;

    let filteredBooks = books.filter(book =>
        book.title.toLowerCase().includes(searchText)
    );

    if (filter === "available") {
        filteredBooks = filteredBooks.filter(book => !book.issued);
    } else if (filter === "issued") {
        filteredBooks = filteredBooks.filter(book => book.issued);
    }

    bookList.innerHTML = "";

    if (filteredBooks.length === 0) {
        bookList.innerHTML = "<p class='empty-message'>No books found.</p>";
    }

    filteredBooks.forEach(book => {
        const bookCard = document.createElement("div");
        bookCard.className = "book-card";

        const title = document.createElement("h3");
        title.textContent = book.title;

        const author = document.createElement("p");
        author.textContent = "Author: " + book.author;

        const status = document.createElement("span");
        status.className = "status " +
            (book.issued ? "issued" : "available");
        status.textContent = book.issued ? "Issued" : "Available";

        const toggleButton = document.createElement("button");
        toggleButton.textContent = book.issued ? "Return Book" : "Issue Book";
        toggleButton.addEventListener("click", () => toggleBook(book.id));

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete Book";
        deleteButton.className = "delete-btn";
        deleteButton.addEventListener("click", () => deleteBook(book.id));

        bookCard.append(title, author, status, toggleButton, deleteButton);
        bookList.appendChild(bookCard);
    });

    updateDashboard();
}

searchInput.addEventListener("input", displayBooks);
filterSelect.addEventListener("change", displayBooks);

displayBooks();