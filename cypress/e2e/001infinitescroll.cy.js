import InfinityScroll from '../pages/InfinityScroll';

describe('001InfinityScroll', () => {

  const infinityScroll = new InfinityScroll();

  //  beforeEach(() => {
  //   cy.viewport(1280, 720);
  //   infinityScroll.visit();
  // })

  //found book by name without of scrolling
  it('Find the Blue Eye book', () => {
    cy.viewport(1280, 720);
    infinityScroll.visit();
    
    infinityScroll.findBook('The Blue Eye');
    infinityScroll.getBookDetails('The Blue Eye');
    
  });

  //Find book by name and scroll until found
  it('Scroll down to the Playwright Mastery: Advanced Edition', () => {
    cy.viewport(1280, 720);
    infinityScroll.visit();
    
      infinityScroll.scrollUntilBookFound('Playwright Mastery: Advanced Edition');
      infinityScroll.getBookDetails('Playwright Mastery: Advanced Edition');
   
    })

    // Scroll to the end of the catalog and get all books data
  it('Scroll until the end of the catalog is reached', () => {
    cy.viewport(1280, 720);
    infinityScroll.visit();

    infinityScroll.scrollUntilEnd();
    infinityScroll.getAllBooksData();
  })


  //Count All Books
  it('Count all books in the catalog', () => {
    cy.viewport(1280, 720);
    infinityScroll.visit();

    cy.readFile('cypress/fixtures/books.json').then((books) => {

        console.log('Total number of books:', books.length);
  })
  })

 //Find All Books by an Author
  it('Should find all books by author', () => {

    const authorName = 'Arjun Mehta';

    infinityScroll.searchBooksByAuthor(authorName)
    // cy.readFile('cypress/fixtures/books.json').then((books) => {

    //     const booksByAuthor = books.filter((book) =>
    //         book.author === authorName
    //     );

    //     console.log(`Books by ${authorName}:`);
    //     console.table(booksByAuthor);

    //     console.log(`Total books: ${booksByAuthor.length}`);
    // });
});

// Find the Last Book
it('find the last book in the catalog', () => {
cy.readFile('cypress/fixtures/books.json').then((books) => {
          const lastBook = books[books.length-1];
        console.log('The last book in the Catalog: ', books.length);
        console.table(lastBook);
  })
})

//Find the 100th book in the catalog
it('find the 100th book in the catalog', () => {
cy.readFile('cypress/fixtures/books.json').then((books) => {
          const hundredthBook = books[99];
        console.log('The 100th book in the Catalog: ', hundredthBook);
        console.table(hundredthBook);
  })
})

//Find the Most Expensive Book
it('find the most expensive book in the catalog', () => {
    infinityScroll.getBookByPrice('highest');
    infinityScroll.getBookByPrice('lowest');

  // cy.readFile('cypress/fixtures/books.json').then((books) => {
  //       const mostExpensiveBook = books.reduce((prev, current) => {
  //           const prevPrice = parseFloat(prev.price.replace('$', ''));
  //           const currentPrice = parseFloat(current.price.replace('$', ''));
  //           return (prevPrice > currentPrice) ? prev : current;
  //       });

  //       console.log('The most expensive book in the catalog: ', mostExpensiveBook);
  //       console.table(mostExpensiveBook);
  //   });
});
 
//Find All Books that contains "Automation"
  it('Should find all books by title contains', () => {
    
    const searchTerm = 'Automation';
    infinityScroll.searchBooksByTerm(searchTerm);
    
    // cy.readFile('cypress/fixtures/books.json').then((books) => {
        //     const booksBySearchTerm = books.filter((book) =>
    //         book.title.includes(searchTerm)
    //     );
        //     console.log(`Books by ${searchTerm}:`);
    //     console.table(booksBySearchTerm);
        //     console.log(`Total books: ${booksBySearchTerm.length}`);
    // });
  });

})