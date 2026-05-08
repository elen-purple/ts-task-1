//* 1) задайте правильні ts типи для класичних js;

let age: number;
age = 50;
console.log(age);

let name: string;
name = "Max";
console.log(name);

let toggle: boolean;
toggle = true;
console.log(toggle);

let empty: null;
empty = null;
console.log(empty);

let notInitialize: undefined;
notInitialize = undefined;
console.log(notInitialize);

let callback = (a: number) => {
  return 100 + a;
};
callback(10);

//* 2) задайте тип для змінної, в яку можна зберегти будь-яке значення.

let anything: any;
anything = -20;
anything = "Text";
anything = {};

console.log(anything);

//* 3) Виправте код зі змінною unknown, щоб у нього можна було зберегти змінну з текстом.

let some: unknown;
some = "Text";

let str: string;

if (typeof some === "string") {
  str = some;
  console.log(str);
}

console.log(some);

//* 5) Зробіть незмінний масив із суворо описаними типами. Масив для прикладу.

let person: [string, number];
person = ["Max", 21];
console.log(person);

//* 6) Опишіть enum умову наступну: він повинен відображати статус завантаження. Завантажується (LOADING) та завантажена (READY).

type User = {
  status: "LOADING" | "READY";
};

const user: User = {
  status: "LOADING",
};

console.log(user);

//* 7) Зробіть змінну, яка може приймати або рядок, або число.

const union: string | number = 32;

console.log(union);

//* 😍 Зробіть змінну, яка може приймати лише одне значення з двох: 'enable' або 'disable'

const cheating: "enable" | "disable" = "enable";

console.log(cheating);

//* 9) Вкажіть типи для наступних функцій

function showMessage(message: string): void {
  console.log(message);
}

showMessage("aaa");

function calc(num1: number, num2: number): number {
  return num1 + num2;
}

calc(1, 4);

function customError(): never {
  throw new Error("Error");
}

customError();

//* 10) Створіть свій тип даних на основі наявних даних.

type Page = {
  title: string;
  likes: number;
  accounts: string[];
  status: "open" | "close";
  details?: {
    createAt: Date;
    updateAt: Date;
  };
};

const page1: Page = {
  title: "The awesome page",
  likes: 100,
  accounts: ["Max", "Anton", "Nikita"],
  status: "open",
  details: {
    createAt: new Date("2021-01-01"),
    updateAt: new Date("2021-05-01"),
  },
};

console.log(page1);

const page2: Page = {
  title: "Python or Js",
  likes: 5,
  accounts: ["Alex"],
  status: "close",
};

console.log(page2);
