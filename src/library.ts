import { BookGenre, BookStatus } from "./library-enums.js";
// === Базовые интерфейсы ===
/**
 * Базовый интерфейс для всех сущностей с ID
 * Любой объект в системе имеет уникальный идентификатор
 */
interface BaseLibrary {
  id: number;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Интерфейс книги
 * Описывает структуру данных книги
 * Обновленный интерфейс книги
 */
interface Book extends BaseLibrary {
  title: string;          //Название книги
  author: string;         //Имя автора
  ISBN: string;           //Международный стандартный книжный номер
  yearPublish: number;    //Год издания
  genre: BookGenre;       //Жанр книги (из enum)
  status: BookStatus;     //Текущий статус (из enum)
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

