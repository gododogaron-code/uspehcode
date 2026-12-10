import { TaskTestCase } from '../../types';

// Дополнительные разнообразные тестовые наборы для всех 46 задач с input() / int(input()),
// чтобы каждая задача проверялась на 7–8 разных входных данных (включая граничные случаи!).
export const EXTRA_IO_TESTS: Record<string, TaskTestCase[]> = {
  // --- Story IO Tasks (Modules 2–8) ---
  'm2-io1': [
    { stdin: 'Максим', expectedStdout: 'Пилот Максим, к взлёту готов!' },
    { stdin: 'Робот-7', expectedStdout: 'Пилот Робот-7, к взлёту готов!' },
    { stdin: 'Лиза', expectedStdout: 'Пилот Лиза, к взлёту готов!' },
    { stdin: 'Капитан', expectedStdout: 'Пилот Капитан, к взлёту готов!' },
  ],
  'm2-io2': [
    { stdin: 'космос', expectedStdout: 'СОМСОК' },
    { stdin: 'дракон', expectedStdout: 'НОКАРД' },
    { stdin: 'код', expectedStdout: 'ДОК' },
    { stdin: 'шалаш', expectedStdout: 'ШАЛАШ' },
  ],
  'm2-io3': [
    { stdin: 'Сила\n250', expectedStdout: 'Зелье "Сила" стоит 250 зол.' },
    { stdin: 'Огонь\n1', expectedStdout: 'Зелье "Огонь" стоит 1 зол.' },
    { stdin: 'Лёд\n999', expectedStdout: 'Зелье "Лёд" стоит 999 зол.' },
    { stdin: 'Здоровье\n15', expectedStdout: 'Зелье "Здоровье" стоит 15 зол.' },
  ],
  'm3-io1': [
    { stdin: '5\n10', expectedStdout: '0\n5' },
    { stdin: '50\n5', expectedStdout: '10\n0' },
    { stdin: '73\n8', expectedStdout: '9\n1' },
    { stdin: '1\n1', expectedStdout: '1\n0' },
  ],
  'm3-io2': [
    { stdin: '0', expectedStdout: '80' },
    { stdin: '2', expectedStdout: '780' },
    { stdin: '10', expectedStdout: '3580' },
    { stdin: '7', expectedStdout: '2530' },
  ],
  'm3-io3': [
    { stdin: '0', expectedStdout: '0 мин 0 сек' },
    { stdin: '59', expectedStdout: '0 мин 59 сек' },
    { stdin: '120', expectedStdout: '2 мин 0 сек' },
    { stdin: '601', expectedStdout: '10 мин 1 сек' },
  ],
  'm3-io4': [
    { stdin: '1\n1', expectedStdout: '8\n1' },
    { stdin: '20\n15', expectedStdout: '74\n300' },
    { stdin: '8\n4', expectedStdout: '28\n32' },
    { stdin: '3\n9', expectedStdout: '28\n27' },
  ],
  'm4-io1': [
    { stdin: '134', expectedStdout: 'Пока рано' },
    { stdin: '136', expectedStdout: 'Проходи!' },
    { stdin: '100', expectedStdout: 'Пока рано' },
    { stdin: '180', expectedStdout: 'Проходи!' },
  ],
  'm4-io2': [
    { stdin: 'Успех', expectedStdout: 'Открыто' },
    { stdin: 'уСпЕх', expectedStdout: 'Открыто' },
    { stdin: 'пароль', expectedStdout: 'Тревога!' },
    { stdin: '1234', expectedStdout: 'Тревога!' },
  ],
  'm4-io3': [
    { stdin: '0\n0', expectedStdout: 'Ничья' },
    { stdin: '100\n99', expectedStdout: 'Альфа' },
    { stdin: '15\n16', expectedStdout: 'Бета' },
    { stdin: '1\n1000', expectedStdout: 'Бета' },
  ],
  'm4-io4': [
    { stdin: '90', expectedStdout: 'Архимаг' },
    { stdin: '89', expectedStdout: 'Волшебник' },
    { stdin: '60', expectedStdout: 'Волшебник' },
    { stdin: '59', expectedStdout: 'Ученик' },
    { stdin: '29', expectedStdout: 'Новичок' },
  ],
  'm5-io1': [
    { stdin: '2', expectedStdout: '2\n1\nПуск!' },
    { stdin: '4', expectedStdout: '4\n3\n2\n1\nПуск!' },
    { stdin: '6', expectedStdout: '6\n5\n4\n3\n2\n1\nПуск!' },
  ],
  'm5-io2': [
    { stdin: '1\n42', expectedStdout: '42' },
    { stdin: '5\n10\n10\n10\n10\n10', expectedStdout: '50' },
    { stdin: '3\n0\n0\n7', expectedStdout: '7' },
    { stdin: '0', expectedStdout: '0' },
  ],
  'm5-io3': [
    { stdin: '2', expectedStdout: '#\n##' },
    { stdin: '4', expectedStdout: '#\n##\n###\n####' },
    { stdin: '6', expectedStdout: '#\n##\n###\n####\n#####\n######' },
  ],
  'm5-io4': [
    { stdin: 'молоко\nо', expectedStdout: '3' },
    { stdin: 'ааааа\nа', expectedStdout: '5' },
    { stdin: 'программирование\nр', expectedStdout: '3' },
    { stdin: 'успех\nх', expectedStdout: '1' },
  ],
  'm6-io1': [
    { stdin: '50\n50', expectedStdout: '1' },
    { stdin: '51\n50', expectedStdout: '2' },
    { stdin: '10\n100', expectedStdout: '1' },
    { stdin: '1000\n125', expectedStdout: '8' },
  ],
  'm6-io2': [
    { stdin: '7\n0', expectedStdout: '7' },
    { stdin: '1\n2\n3\n4\n5\n0', expectedStdout: '15' },
    { stdin: '50\n50\n50\n50\n0', expectedStdout: '200' },
    { stdin: '12\n8\n0', expectedStdout: '20' },
  ],
  'm6-io3': [
    { stdin: '5', expectedStdout: '5' },
    { stdin: '123456', expectedStdout: '21' },
    { stdin: '100000', expectedStdout: '1' },
    { stdin: '888', expectedStdout: '24' },
  ],
  'm7-io1': [
    { stdin: '99', expectedStdout: '99' },
    { stdin: '-10 -5 -20', expectedStdout: '-5' },
    { stdin: '1 2 3 4 5 6 7 8 9', expectedStdout: '9' },
    { stdin: '42 17 88 88 12', expectedStdout: '88' },
  ],
  'm7-io2': [
    { stdin: 'программа алгоритм питон', expectedStdout: '3' },
    { stdin: 'дом лес кот', expectedStdout: '0' },
    { stdin: 'робот код игра успех', expectedStdout: '2' },
    { stdin: 'абракадабра', expectedStdout: '1' },
  ],
  'm7-io3': [
    { stdin: '0 2 4', expectedStdout: '6' },
    { stdin: '100 1 200 3', expectedStdout: '300' },
    { stdin: '7', expectedStdout: '0' },
    { stdin: '12 14 15 16 17', expectedStdout: '42' },
  ],
  'm8-io1': [
    { stdin: 'здоровье\n1', expectedStdout: '30' },
    { stdin: 'мана\n10', expectedStdout: '450' },
    { stdin: 'скорость\n4', expectedStdout: '240' },
    { stdin: 'здоровье\n0', expectedStdout: '0' },
  ],
  'm8-io2': [
    { stdin: 'Топот', expectedStdout: 'Дверь открыта' },
    { stdin: 'заказ', expectedStdout: 'Дверь открыта' },
    { stdin: 'питон', expectedStdout: 'Неверно' },
    { stdin: 'а', expectedStdout: 'Дверь открыта' },
  ],
  'm8-io3': [
    { stdin: 'сок', expectedStdout: '50' },
    { stdin: 'торт торт', expectedStdout: '600' },
    { stdin: 'яблоко яблоко яблоко яблоко яблоко', expectedStdout: '100' },
    { stdin: 'сок пицца торт яблоко', expectedStdout: '570' },
  ],

  // --- Module 9 Capstone Projects ---
  'm9-proj1': [
    { stdin: 'шифр\nабв', expectedStdout: 'бвг' },
    { stdin: 'переворот\nкосмос', expectedStdout: 'сомсок' },
    { stdin: 'крик\nпобеда', expectedStdout: 'ПОБЕДА!!!' },
    { stdin: 'шифр\nя', expectedStdout: 'а' },
  ],
  'm9-proj2': [
    { stdin: 'еда', expectedStdout: 'Товаров: 1\nСкидка: 0\nК оплате: 50' },
    { stdin: 'ранец ранец', expectedStdout: 'Товаров: 2\nСкидка: 80\nК оплате: 720' },
    { stdin: 'шлем шлем', expectedStdout: 'Товаров: 2\nСкидка: 50\nК оплате: 450' },
    { stdin: 'шлем фонарь еда', expectedStdout: 'Товаров: 3\nСкидка: 0\nК оплате: 400' },
  ],
  'm9-proj3': [
    { stdin: '100\n100\n80', expectedStdout: 'Победитель: Герой\nРаундов: 1' },
    { stdin: '15\n5\n100', expectedStdout: 'Победитель: Босс\nРаундов: 1' },
    { stdin: '50\n15\n60', expectedStdout: 'Победитель: Герой\nРаундов: 4' },
    { stdin: '45\n10\n45', expectedStdout: 'Победитель: Босс\nРаундов: 3' },
  ],
  'm9-proj4': [
    { stdin: '5 5 5 5', expectedStdout: 'Средний: 5.0\nПятёрок: 4\nСтатус: Отличник' },
    { stdin: '4 5', expectedStdout: 'Средний: 4.5\nПятёрок: 1\nСтатус: Отличник' },
    { stdin: '3 4', expectedStdout: 'Средний: 3.5\nПятёрок: 0\nСтатус: Хорошист' },
    { stdin: '2 3 3 3', expectedStdout: 'Средний: 2.8\nПятёрок: 0\nСтатус: Нужна тренировка' },
  ],

  // --- Exam IO Tasks (Modules 2–9) ---
  'ex2-t3': [
    { stdin: 'Егор', expectedStdout: 'Игрок: Егор (букв: 4)' },
    { stdin: 'КиберДракон', expectedStdout: 'Игрок: КиберДракон (букв: 11)' },
    { stdin: 'Ян', expectedStdout: 'Игрок: Ян (букв: 2)' },
    { stdin: 'Артём', expectedStdout: 'Игрок: Артём (букв: 5)' },
  ],
  'ex2-t4': [
    { stdin: 'космос', expectedStdout: 'КС' },
    { stdin: 'дракон', expectedStdout: 'ДН' },
    { stdin: 'дом', expectedStdout: 'ДМ' },
    { stdin: 'азбука', expectedStdout: 'АА' },
  ],
  'ex3-t3': [
    { stdin: '0\n0', expectedStdout: '0' },
    { stdin: '0\n4', expectedStdout: '300' },
    { stdin: '10\n2', expectedStdout: '1350' },
    { stdin: '3\n3', expectedStdout: '585' },
  ],
  'ex3-t4': [
    { stdin: '7\n10', expectedStdout: '0\n7' },
    { stdin: '48\n6', expectedStdout: '8\n0' },
    { stdin: '13\n4', expectedStdout: '3\n1' },
    { stdin: '99\n10', expectedStdout: '9\n9' },
  ],
  'ex4-t3': [
    { stdin: 'зеленый', expectedStdout: 'Ехать' },
    { stdin: 'желтый', expectedStdout: 'Ждать' },
    { stdin: 'синий', expectedStdout: 'Стоп' },
    { stdin: 'ЗЕЛЁНЫЙ', expectedStdout: 'Ехать' },
  ],
  'ex4-t4': [
    { stdin: '0', expectedStdout: '0' },
    { stdin: '1', expectedStdout: '11' },
    { stdin: '15', expectedStdout: '25' },
    { stdin: '100', expectedStdout: '200' },
  ],
  'ex5-t3': [
    { stdin: '3', expectedStdout: '6' },
    { stdin: '4', expectedStdout: '10' },
    { stdin: '20', expectedStdout: '210' },
    { stdin: '100', expectedStdout: '5050' },
  ],
  'ex5-t4': [
    { stdin: '1', expectedStdout: '=\n=' },
    { stdin: '3', expectedStdout: '===\n===' },
    { stdin: '8', expectedStdout: '========\n========' },
  ],
  'ex6-t3': [
    { stdin: '10', expectedStdout: '2' },
    { stdin: '999', expectedStdout: '3' },
    { stdin: '1234567', expectedStdout: '7' },
    { stdin: '50000', expectedStdout: '5' },
  ],
  'ex6-t4': [
    { stdin: '1', expectedStdout: '0' },
    { stdin: '2', expectedStdout: '1' },
    { stdin: '32', expectedStdout: '5' },
    { stdin: '64', expectedStdout: '6' },
  ],
  'ex7-t3': [
    { stdin: '1', expectedStdout: '1' },
    { stdin: '1 2 3 4 5 6 7 8 9 10', expectedStdout: '55' },
    { stdin: '0 0 0', expectedStdout: '0' },
    { stdin: '50 25 25', expectedStdout: '100' },
  ],
  'ex7-t4': [
    { stdin: 'а', expectedStdout: '1' },
    { stdin: 'а б в г д', expectedStdout: '5' },
    { stdin: 'кот пёс кот пёс кот', expectedStdout: '2' },
    { stdin: '1 2 2 3 3 3 4', expectedStdout: '4' },
  ],
  'ex8-t3': [
    { stdin: 'Земля', expectedStdout: '1' },
    { stdin: 'Венера', expectedStdout: 'Неизвестно' },
    { stdin: 'Сатурн', expectedStdout: 'Неизвестно' },
  ],
  'ex8-t4': [
    { stdin: '0\nда', expectedStdout: '0' },
    { stdin: '15\nДА', expectedStdout: '30' },
    { stdin: '55\nНЕТ', expectedStdout: '55' },
    { stdin: '250\nда', expectedStdout: '500' },
  ],
  'ex9-t1': [
    { stdin: '0', expectedStdout: '0\n0' },
    { stdin: '50', expectedStdout: '1\n0' },
    { stdin: '501', expectedStdout: '10\n1' },
    { stdin: '99', expectedStdout: '1\n49' },
  ],
  'ex9-t2': [
    { stdin: '123456', expectedStdout: 'OK' },
    { stdin: 'a1b2c', expectedStdout: 'NO' },
    { stdin: 'super7', expectedStdout: 'OK' },
    { stdin: 'python', expectedStdout: 'NO' },
  ],
  'ex9-t3': [
    { stdin: '10', expectedStdout: '0' },
    { stdin: '1 100', expectedStdout: '99' },
    { stdin: '50 20 80 10 65', expectedStdout: '70' },
    { stdin: '7 7 8 7', expectedStdout: '1' },
  ],
  'ex9-t4': [
    { stdin: 'а', expectedStdout: '1' },
    { stdin: 'питон это круто', expectedStdout: '5' },
    { stdin: 'раз два супергерой три', expectedStdout: '10' },
    { stdin: 'мир', expectedStdout: '3' },
  ],
};
