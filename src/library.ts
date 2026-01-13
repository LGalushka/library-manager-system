// === Базовые интерфейсы ===
/**
 * Базовый интерфейс для всех сущностей с ID
 * Любой объект в системе имеет уникальный идектификатоз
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
  title: string;
  author: string;
  ISBN: number;
  yearPublish: number;
}

/**
 * Интерфейс автора
 * Описывает структуру данный об авторе
 */
interface Author extends BaseLibrary {
  name: string;
  biography: string;
  yearLife: number;
}

export type { BaseLibrary, Book, Author};