import InfinityScroll from '../pages/InfinityScroll';

describe('001InfinityScroll', () => {

  const infinityScroll = new InfinityScroll();

   beforeEach(() => {
    infinityScroll.visit();
  })

  //found book by name without of scrolling
  it('Find the Blue Eye book', () => {
    
    infinityScroll.findBook('The Blue Eye');
    infinityScroll.getBookDetails('The Blue Eye');
    
  });

  //Find book by name and scroll until found
  it('Scroll down to the Playwright Mastery: Advanced Edition', () => {
    
      infinityScroll.scrollUntilBookFound('Playwright Mastery: Advanced Edition');
      infinityScroll.getBookDetails('Playwright Mastery: Advanced Edition');
   
    })

    // Scroll to the end of the catalog and get all books data
  it('Scroll until the end of the catalog is reached', () => {

    infinityScroll.scrollUntilEnd();
    infinityScroll.getAllBooksData();
  })


  //Count All Books
  it('Count all books in the catalog', () => {

    cy.readFile('cypress/fixtures/books.json').then((books) => {

        console.log('Total number of books:', books.length);
  })
  })


 

})