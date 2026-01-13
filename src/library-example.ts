import type { Book, Author, Member, Loan } from "./library.js";
import { BookGenre, BookStatus } from "./library-enums.js";
import { LibraryManager } from "./library-manager.js";

// Создаем менеджер библиотеки
const library = new LibraryManager();

//=== СОЗДАНИЕ КНИГИ ===

const book1: Book = library.createBook (
  1, 
  "TypeScript для чайников",
  "Иван Иванов",
  "978-3-16-14841-0",
  2025,
  BookGenre.Science
);

const book2: Book = library.createBook(
  2, 
  "Властелин колец",
  "Дж. Р. Р. Толкин",
  "978-0-1661-10245-4",
  1954,
  BookGenre.Fantasy
);

const book3: Book = library.createBook(
  3,
  "История России",
  "Николай Карамазов",
  "198-5-17-124-232-4",
  1818,
  BookGenre.History
);

//==== СОЗДАНИЕ АВТОРА ====
const author1: Author = {
  id: 1,
  name: "Умник Умников",
  biography: "Трудолюбивый и неоцененный автор",
  createdAt: new Date(),
  updatedAt: new Date(),
  yearOfBirth: 1932,
  yearOfDeath: 2021
};

const author2: Author = {
  id: 2,
  name: "Филип Умничков",
  biography: "Пишет книги с 10 лет",
  createdAt: new Date(),
  updatedAt: new Date(),
  yearOfBirth: 1988
  //пропущена так как автор еще жив
}

// ==== СОЗДАНИЕ ЧИТАТЕЛЯ ====
const member1: Member = {
  id: 1,
  name: "Игорь Овсянников",
  email: "igor@company.com",
  phone: "7-958-124-58-99",
  membershipNumber: "BS-147",
  registrationDate: new Date(2024, 4, 20),    //Установка конкретной даты: 2024 год, Май (4), 20 число
  createdAt: new Date(),
  updatedAt: new Date()
}

const member2: Member = {
  id: 2,
  name: "Мария Петрова",
  email: "maria@library.com",
  phone: "+7-905-555-66-77",
  membershipNumber: "BS-148",
  registrationDate: new Date(2024, 6, 15),
  createdAt: new Date(),
  updatedAt: new Date()
};

//===  ВЫДАЧА КНИГ ====

//Выдача на 14 дней (по умолчания)
const loan1: Loan = library.borrowBook(1, book1.id, member1.id);

//Выдача на 30 дней
const loan2: Loan = library.borrowBook(2, book2.id, member2.id, 30);

//Создание прсроченной выдачи (для демонстрации)
const oldBorriwDate = new Date();
oldBorriwDate.setDate(oldBorriwDate.getDate() - 20); // 20 дней назад

const oldDueDate = new Date();
oldDueDate.setDate(oldDueDate.getDate() - 6); //Должна была вернуть 6 дней назад

const loan3: Loan = {
  id: 3,
  bookId: book3.id,
  memberId: member1.id,
  borrowDate: oldBorriwDate,
  dueDate: oldDueDate,
  isOverdue: true,
  createdAt: oldBorriwDate,
  updatedAt: new Date()
};

// ===== ДЕМОНСТРАЦИЯ РАБОТЫ =====

console.log("====== БИБЛИОТЕКА: СИСТЕМА УПРАВЛЕНИЯ =====\n");

//1. Вывод информации о выдачач
console.log("📋 ИНФОРМАЦИЯ О ВЫДАЧАХ:\n");
console.log("\n" + library.getLoanInfo(loan1, book1, member1));
console.log("\n" + library.getLoanInfo(loan2, book2, member2));
console.log("\n" + library.getLoanInfo(loan3, book3, member1));

// 2. Обновление статуса просрочки
console.log("\n\n===== ПРОВЕРКА ПРОСРОЧЕК =====\n");
const updatedLoan3 = library.updateOverdueStatus(loan3);
console.log(`Книга "${book3.title}" просрочена: ${updatedLoan3.isOverdue}`);

// 3. Возврат книги
console.log("\n\n===== ВОЗВРАТ КНИГИ =====\n");
const returnedLoan = library.returnBook(loan1);
console.log(`Книга "${book1.title}" возвращена: ${returnedLoan.returnDate?.toLocaleDateString('ru-RU')}`);

// 4. Изменение статуса книги
const updatedBook = library.chengeBookStatus(book2, BookStatus.Borrowed);
console.log(`Статус книги "${book2.title}" изменён на: ${updatedBook.status}`);

// 5. Поиск книг по жанру
console.log("\n\n===== ПОИСК КНИГ =====\n");
const allBooks = [book1, book2, book3];
const fantasyBooks = library.findBooksByGenre(allBooks, BookGenre.Fantasy);
console.log("Книги в жанре Fantasy:");
fantasyBooks.forEach(book => {
  console.log(`  - ${book.title} (${book.author})`);
});

// 6. Доступные книги
const availableBooks = library.findAvaibleBooks(allBooks);
console.log("\nДоступные книги для выдачи:");
availableBooks.forEach(book => {
  console.log(`  - ${book.title} [${book.status}]`);
});





