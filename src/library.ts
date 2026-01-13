// === Базовые интерфейсы ===
/**
 * Базовый интерфейс для всех сущностей с ID
 * Любой объект в системе имеет уникальный идектификатор
 */
interface BaseLibrary {
  id: number;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Интерфейс книги
 * Описывает структуру данных книги
 */
interface Book extends BaseLibrary {
  title: string;          //Название книги
  author: string;         //Имя автора
  ISBN: string;           //Международный стандартный книжный номер
  yearPublish: number;    //Год издания
}

/**
 * Интерфейс автора
 * Описывает структуру данныч об авторе
 */
interface Author extends BaseLibrary {
  name: string;           //Имя автора
  biography: string;      //Краткая биография
  yearOfBirth: number;    //Год рождения
  yearOfDeath?: number;   //необязательное, если автор жив
}

export type { BaseLibrary, Book, Author};