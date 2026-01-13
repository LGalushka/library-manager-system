import type { Book, Author, Member, Loan } from "./library.js";
import { BookGenre, BookStatus } from "./library-enums.js";

/**
 * Класс для управления библиотекой
 */

class LibraryManager {

  /**
   * Создать книгу с автомитаческим рачетом дат
   */
  createBook(
    id: number,
    title: string,
    author: string,
    ISBN: string,
  yearPublish: number,
  genre: BookGenre
  ): Book {
    return {
      id,
      title,
      author,
      ISBN,
      yearPublish,
      genre,
      status: BookStatus.Available,  // По умолчанию доступна
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  /**
   * Выдать книгу читателю
   * @param bookId - ID книги
   * @param memberId - ID читателя
   * @param loanId - ID выдачи
   * @param daysToReturn - Количество дней на возврат (по умолчанию 14)
   */
  borrowBook(
    loanId: number,
    bookId: number,
    memberId: number,
    daysToReturn: number = 14
  ): Loan {
    const borrowDate = new Date();
    const dueDate = new Date();
    dueDate.setDate(borrowDate.getDate() + daysToReturn);

    return {
      id: loanId,
      bookId,
      memberId,
      borrowDate,
      dueDate,
      isOverdue: false,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  /**
   * Вернуть книгу
   * @param loan - Информация о выдаче
   */
  returnBook(loan: Loan): Loan {
    return {
      ...loan,
      returnDate: new Date(),
      updatedAt: new Date()
    };
  }

  /**
   * Проверить просрочена ли книга
   * @param loan - Информация о выдаче
   */
  checkOverdue(loan: Loan): boolean {
    // Если книга уже возвращена, она не просрочена
    if(loan.returnDate) {
      return false;
    }

    const today = new Date();
    return today > loan.dueDate;
  }

  /**
   * Обновить статус просрочки
   * @param loan - Информация о выдаче
   */
  updateOverdueStatus(loan: Loan): Loan {
    return {
      ...loan,
      isOverdue: this.checkOverdue(loan),
      updatedAt: new Date()
    };
  }

  /**
   * Изменить статус книги
   * @param book - Книга
   * @param newStatus - Новый статус
   */
  chengeBookStatus(book: Book, newStatus: BookStatus): Book {
    return {
      ...book,
      status: newStatus,
      updatedAt: new Date()
    };
  }

  /**
   * Получить информацию о выдачу в читаемом виде
   */
  getLoanInfo(loan: Loan, book: Book, member: Member): string {
    const daysLeft = Math.ceil(
      (loan.dueDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
    );
    
    const status = loan.returnDate
    ? "✅ Возвращена"
    : loan.isOverdue
    ? `⚠️ Просрочена на ${Math.abs(daysLeft)} дней`
    : `📅 Осталось ${daysLeft} дней`;

    return `
    📚 Книга: "${book.title}"
    👤 Читатель: ${member.name}
    📆 Выдана: ${loan.borrowDate.toLocaleDateString('ru-RU')}
    📆 Вернуть до: ${loan.dueDate.toLocaleDateString('ru-RU')}
    ${status}`;
  }

  /**
   * Поиск книг по жанру
   */
  findBooksByGenre(books: Book[], genre: BookGenre): Book[] {
    return books.filter(book => book.genre === genre);
  }

  /**
   * Поиск доступных книг
   */
  findAvaibleBooks(books: Book[]): Book[] {
    return books.filter(book => book.status === BookStatus.Available);
  }
}

export { LibraryManager }