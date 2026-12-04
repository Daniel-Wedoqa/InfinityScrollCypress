class InfinityScroll {
    
    //Locators
    bookCard = '.book-card';
    bookGrid = '.book-grid';
    bookTitle = '[data-testid="book-title"]';
    endOfCatalog = '[data-testid="end-of-catalog"]';

    //Actions
     visit() {
        cy.visit('https://www.playwrightautomation.com/infinite-scroll.html');
    }


   findBook(bookName) {
        cy.get(this.bookCard)
          .should('contain.text', bookName);
    }

   getBookDetails(bookName) {

        cy.get(this.bookCard).each(($card) => {

        const cardText = $card.text();

        if (cardText.includes(bookName)) {

            cy.log('BOOK FOUND!');
            console.log('BOOK FOUND!', cardText);

        }

    });

}

scrollUntilBookFound(bookName, attempts = 0, maxAttempts = 20) {

    if (attempts >= maxAttempts) {
        throw new Error(`Book "${bookName}" was not found!`);
    }

    cy.get(this.bookCard).then(($cards) => {

        const bookFound = [...$cards].some((card) =>
            card.innerText.includes(bookName)
        );

        if (bookFound) {

            cy.log(`BOOK FOUND: ${bookName}`);

        } else {

            cy.scrollTo('bottom');
            cy.wait(1000);

            this.scrollUntilBookFound(
                bookName,
                attempts + 1,
                maxAttempts
            );

        }

    });

}

scrollUntilEnd(attempts = 0, maxAttempts = 20) {

    if (attempts >= maxAttempts) {
        throw new Error('Maximum scroll attempts reached!');
    }

    cy.get('body').then(($body) => {

        const endReached = $body.find(this.endOfCatalog).is(':visible');
        if (endReached) {

            cy.get(this.endOfCatalog)
                .should('be.visible');

            cy.log('END OF CATALOG REACHED!');

        } else {

            cy.scrollTo('bottom');

            cy.wait(1000);

            this.scrollUntilEnd(attempts + 1, maxAttempts);

        }

    });

}

getAllBooksData() {

    const books = [];

    cy.get(this.bookCard).each(($card) => {

        const book = {
            number: $card.find('p').eq(0).text().trim(),
            title: $card.find('[data-testid="book-title"]').text().trim(),
            author: $card.find('p').eq(2).text().replace('by ', '').trim(),
            price: $card.find('p').eq(3).text().trim()
        };

        books.push(book);

    }).then(() => {

        cy.log(`Total books collected: ${books.length}`);

        cy.writeFile('cypress/fixtures/books.json', books);

    });

}

searchBooksByAuthor(authorName) {

    return cy.readFile('cypress/fixtures/books.json').then((books) => {

        const booksByAuthor = books.filter((book) =>
            book.author === authorName
        );

        console.log(`Books by ${authorName}:`);
        console.table(booksByAuthor);
        console.log(`Total books: ${booksByAuthor.length}`);

        return cy.log(`Total books found: ${booksByAuthor.length}`)
            .then(() => booksByAuthor);

    });

}

getBookByPrice(type = 'highest') {

    return cy.readFile('cypress/fixtures/books.json').then((books) => {

        const sortedBooks = [...books].sort((a, b) => {

            const priceA = parseFloat(a.price.replace('$', ''));
            const priceB = parseFloat(b.price.replace('$', ''));

            return type === 'highest' ? priceB - priceA : priceA - priceB;

        });

        const book = sortedBooks[0];

        console.log(`${type} priced book:`, book);
        console.table([book]);

        return cy.log(`${type} priced book: ${book.title}`)
            .then(() => {
                return book;
            });

    });

}



searchBooksByTerm(searchTerm) {

    return cy.readFile('cypress/fixtures/books.json').then((books) => {

        const booksBySearchTerm = books.filter((book) =>
            book.title.toLowerCase().includes(searchTerm.toLowerCase())
        );

        console.table(booksBySearchTerm);

        return cy.log(`Total books found: ${booksBySearchTerm.length}`)
            .then(() => {
                return booksBySearchTerm;
            });

    });

}




}


export default InfinityScroll;

