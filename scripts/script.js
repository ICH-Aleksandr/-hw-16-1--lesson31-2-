// 1. Используя синтаксис try/catch, отправить запрос на
// https://jsonplaceholder.typicode.com/posts?userId=1, в блоке catch сделать вывод консоль
// сообщения об ошибке. Для проверки блока catch сделать намеренную ошибку в url запроса.

const BASE_URL = "https://jsonplaceholder.typicode.com/pooosts";

async function getPosts() {
  try {
    const response = await fetch(`${BASE_URL}?userId=1`);

    if (!response.ok) {
      throw new Error("Ошибка HTTP: " + response.status);
    }

    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error("Произошла ошибка при выполнении запроса:", error.message);
  }
}

getPosts();

// 2. Написать функцию, которая делит одно число на другое,
// обрабатывая возможные ошибки деления на ноль.

function division(a, b) {
  try {
    if (b === 0) {
      throw new Error("Деление на ноль невозможно");
    }

    return a / b;
  } catch (error) {
    console.error("Ошибка:", error.message);
    return null; // можно вернуть любое значение по умолчанию
  }
}

console.log(division(10, 2)); // 5
console.log(division(10, 0)); // Ошибка: Деление на ноль невозможно
