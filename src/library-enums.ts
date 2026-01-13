/**
 * Перечисление жанров книг
 */
enum BookGenre {
  Fiction = "FICTION",            //Художественная литература
  NonFiction = "NON_FICTION",     //Документальная 
  Science = "SCIENCE",            //Научная
  History = "HISTORY",            //Историческая
  Biography = "BIOGRAPHY",        //Биография
  Fantasy = "FANTASY",            //Фэнтези
  Mystery = "MYSTERY",            //Детектив
  Romance = "ROMANCE",            //Романтика
  Children = "CHILDREN",          //Детская литература
}

/**
 * Перечисление статусов  книги
 */
enum BookStatus {
  Available = "AVAILABLE",        //Доступна для выдачи
  Borrowed = "BORROWED",          //Выдана читателю
  Reserved = "RESERVED",          //Зарезирвирована
  Maintenance = "MAINTENANCE"     //На обслуживании/ремонте
}

export { BookGenre, BookStatus };