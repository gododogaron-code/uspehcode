import { LearningModule } from '../../types';

export const module9: LearningModule = {
  id: 'm9',
  number: 9,
  title: 'Мастерская проектов',
  subtitle: 'Собираем 4 настоящих мини-проекта, объединяя все знания курса Python!',
  icon: '🛠️',
  accentColor: '#C586C0',
  theory: [
    {
      id: 'm9-t1',
      title: 'Как устроен настоящий IT-проект',
      summary: 'Разбиваем большую задачу на 3 простых шага: Вход -> Логика -> Вывод.',
      content: [
        'Поздравляем! Ты уже знаешь все главные инструменты Python: переменные, строки, математику, `if/elif/else`, циклы `for` и `while`, списки, словари и функции `def`.',
        'Настоящие программисты не пишут большую программу наугад. Они делят её на 3 понятных блока:',
        '1. **Входные данные (`input()`)** — получаем данные от пользователя.',
        '2. **Обработка (логика)** — считаем, проверяем условия, крутим циклы, используем словари и функции.',
        '3. **Красивый вывод (`print()`)** — показываем понятный результат.',
      ],
      cheatSheet: [
        { code: 'items = input().split()', meaning: 'Читаем список слов из одной строки' },
        { code: 'nums = [int(x) for x in input().split()]', meaning: 'Читаем список чисел из одной строки' },
        { code: 'round(val, 1)', meaning: 'Округляет число до 1 знака после запятой' },
      ],
      example: {
        title: 'Мини-шаблон проекта',
        code: 'def calc_score(hits, bonus):\n    return hits * 10 + bonus\n\nresult = calc_score(4, 25)\nprint(f"Итоговый счёт: {result}")',
      },
      tip: 'Если проект кажется большим — реши сначала самую маленькую часть, проверь кнопкой «Запустить», и только потом добавляй следующую!',
    },
    {
      id: 'm9-t2',
      title: 'Отладка: как быстро находить баги',
      summary: 'Главный секрет разработчиков — временные print() и проверка по шагам.',
      content: [
        'Даже самые опытные программисты в мире делают ошибки — их называют **багами** (bugs).',
        'Чтобы поймать баг в проекте, проверь 3 вещи: правильные ли типы данных (`int(input())` вместо `input()` для чисел), не забыл ли ты обновить переменную внутри `while`, и совпадает ли формат вывода с примером.',
      ],
      example: {
        title: 'Проверка типов данных',
        code: 'raw = "42"\nnum = int(raw)\nprint("Тип raw:", type(raw).__name__)\nprint("Тип num:", type(num).__name__)',
      },
    },
  ],
  quizzes: [
    {
      id: 'm9-q1',
      moduleId: 'm9',
      question: 'С чего лучше всего начинать разработку нового проекта?',
      options: [
        'Сразу писать 100 строк без проверки',
        'Разбить задачу на шаги: входные данные -> логика -> вывод',
        'Удалить все комментарии',
        'Использовать только print()',
      ],
      correctIndex: 1,
      explanation: 'Декомпозиция (разбиение на простые шаги) — главный секрет любого программиста!',
      category: 'logic',
      xp: 20,
    },
    {
      id: 'm9-q2',
      moduleId: 'm9',
      question: 'Какая структура данных лучше всего подходит для прайс-листа магазина (товар -> цена)?',
      options: ['Число int', 'Словарь dict {}', 'Одна строка str', 'Цикл while'],
      correctIndex: 1,
      explanation: 'Словарь идеально хранит пары «название товара: цена».',
      category: 'games',
      xp: 20,
    },
    {
      id: 'm9-q3',
      moduleId: 'm9',
      question: 'Что вернёт round(4.666, 1)?',
      options: ['4', '4.6', '4.7', '5'],
      correctIndex: 2,
      explanation: 'round(число, 1) округляет до 1 знака после запятой -> 4.7.',
      category: 'math',
      xp: 20,
    },
    {
      id: 'm9-q4',
      moduleId: 'm9',
      question: 'Какой цикл лучше подходит для пошагового боя, пока здоровье обоих героев > 0?',
      options: ['while hp1 > 0 and hp2 > 0:', 'for i in range(1):', 'if hp1 > 0:', 'def battle():'],
      correctIndex: 0,
      explanation: 'Мы не знаем заранее число раундов, поэтому идеально подходит цикл while с условием!',
      category: 'games',
      xp: 20,
    },
    {
      id: 'm9-q5',
      moduleId: 'm9',
      question: 'Как считать строку оценок `"5 4 5 3"` сразу в список целых чисел `[5, 4, 5, 3]`?',
      options: [
        'int(input())',
        '[int(x) for x in input().split()]',
        'input().split()',
        'list(input())',
      ],
      correctIndex: 1,
      explanation: 'input().split() делит строку на слова, а [int(x) for x in ...] превращает каждое в int.',
      category: 'logic',
      xp: 20,
    },
    {
      id: 'm9-q6',
      moduleId: 'm9',
      question: 'Зачем выносить повторяющиеся расчёты в отдельную функцию def?',
      options: [
        'Чтобы код стал длиннее',
        'Чтобы код был чистым, понятным и его можно было переиспользовать',
        'Python не работает без def',
        'Чтобы замедлить программу',
      ],
      correctIndex: 1,
      explanation: 'Функции делают код проекта аккуратным, модульным и лёгким для проверки.',
      category: 'logic',
      xp: 20,
    },
  ],
  tasks: [
    {
      id: 'm9-proj1',
      moduleId: 'm9',
      title: '★ Проект 1: Секретный Чат-Бот и Шифратор',
      difficulty: 'hard',
      isStarred: true,
      category: 'strings',
      isMath: false,
      xp: 140,
      description:
        'ПРОЕКТ №1 (Строки + Условия + Циклы + input()):\nТы создаёшь шпионского чат-бота для штаба! Бот принимает 2 строки:\n1) Режим работы: `"переворот"`, `"крик"` или `"шифр"`\n2) Секретное слово (маленькими русскими буквами)\n\nПравила обработки:\n- Если режим `"переворот"` -> выведи слово задом наперёд (`word[::-1]`)\n- Если режим `"крик"` -> выведи слово БОЛЬШИМИ буквами с `"!!!"` в конце\n- Если режим `"шифр"` -> сдвинь каждую букву на +1 по алфавиту `abc = "абвгдеёжзийклмнопрстуфхцчшщъыьэюя"`\n\nНА ВХОД ДАЮТСЯ 2 строки: режим и слово.',
      sampleInput: 'шифр\nкот',
      expectedOutputExample: 'лпу',
      starterCode: `abc = "абвгдеёжзийклмнопрстуфхцчшщъыьэюя"
mode = input().lower()
word = input()

# Реализуй 3 режима бота: "переворот", "крик", "шифр"
`,
      hints: [
        'Для "переворот": print(word[::-1])',
        'Для "крик": print(word.upper() + "!!!")',
        'Для "шифр": res = ""; for ch in word: res += abc[(abc.index(ch) + 1) % len(abc)]',
      ],
      testMode: 'io',
      testCases: [
        { stdin: 'шифр\nкот', expectedStdout: 'лпу' },
        { stdin: 'переворот\nпитон', expectedStdout: 'нотип' },
        { stdin: 'крик\nуспех', expectedStdout: 'УСПЕХ!!!' },
      ],
      solutionCode: `abc = "абвгдеёжзийклмнопрстуфхцчшщъыьэюя"
mode = input().lower()
word = input()
if mode == "переворот":
    print(word[::-1])
elif mode == "крик":
    print(word.upper() + "!!!")
elif mode == "шифр":
    res = ""
    for ch in word:
        pos = abc.index(ch)
        res += abc[(pos + 1) % len(abc)]
    print(res)`,
    },
    {
      id: 'm9-proj2',
      moduleId: 'm9',
      title: '★ Проект 2: Касса Космо-Магазина «Успех-9»',
      difficulty: 'hard',
      isStarred: true,
      category: 'games',
      isMath: true,
      xp: 150,
      description:
        'ПРОЕКТ №2 (Словари + Списки + Условия + Математика):\nСоздай кассовую программу для орбитального магазина!\nЦены уже даны в словаре: `шлем: 250`, `ранец: 400`, `фонарь: 100`, `еда: 50`.\n\nНА ВХОД ДАЁТСЯ 1 строка — товары в корзине через пробел (например `ранец шлем`).\n\nПравила расчёта:\n1. Посчитай общую сумму `total` всех товаров в корзине.\n2. Если `total >= 500`, действует скидка 10% (`discount = total // 10`), иначе скидка `0`.\n3. Итоговая цена: `final = total - discount`.\n\nВыведи чек в 3 строки:\nТоваров: <количество>\nСкидка: <discount>\nК оплате: <final>',
      sampleInput: 'ранец шлем',
      expectedOutputExample: 'Товаров: 2\nСкидка: 65\nК оплате: 585',
      starterCode: `prices = {"шлем": 250, "ранец": 400, "фонарь": 100, "еда": 50}
cart = input().split()

# Посчитай сумму, скидку 10% (если >= 500) и выведи чек
`,
      hints: [
        'total = sum(prices.get(item, 0) for item in cart)',
        'discount = total // 10 if total >= 500 else 0',
        'print("Товаров:", len(cart)) ...',
      ],
      testMode: 'io',
      testCases: [
        { stdin: 'ранец шлем', expectedStdout: 'Товаров: 2\nСкидка: 65\nК оплате: 585' },
        { stdin: 'фонарь еда еда', expectedStdout: 'Товаров: 3\nСкидка: 0\nК оплате: 200' },
        { stdin: 'ранец фонарь', expectedStdout: 'Товаров: 2\nСкидка: 50\nК оплате: 450' },
      ],
      solutionCode: `prices = {"шлем": 250, "ранец": 400, "фонарь": 100, "еда": 50}
cart = input().split()
total = 0
for item in cart:
    total += prices.get(item, 0)
if total >= 500:
    discount = total // 10
else:
    discount = 0
final = total - discount
print("Товаров:", len(cart))
print("Скидка:", discount)
print("К оплате:", final)`,
    },
    {
      id: 'm9-proj3',
      moduleId: 'm9',
      title: '★ Проект 3: Симулятор RPG-боя с Боссом',
      difficulty: 'hard',
      isStarred: true,
      category: 'games',
      isMath: true,
      xp: 160,
      description:
        'ПРОЕКТ №3 (Цикл while + Условия + Игровая механика):\nНапиши движок пошагового боя между Героем и Боссом!\n\nНА ВХОД ДАЮТСЯ 3 целых числа (каждое с новой строки):\n1) `hero_hp` — здоровье Героя\n2) `hero_atk` — сила удара Героя\n3) `boss_hp` — здоровье Босса (Босс всегда бьёт с силой `15`!)\n\nПравила каждого раунда (`rounds += 1`):\n- Сначала бьёт Герой: `boss_hp -= hero_atk`\n- Если Босс ещё жив (`boss_hp > 0`), он бьёт в ответ: `hero_hp -= 15`\n- Бой идёт, пока оба живы (`hero_hp > 0 and boss_hp > 0`).\n\nПосле боя выведи 2 строки:\nПобедитель: Герой (или Босс)\nРаундов: <rounds>',
      sampleInput: '60\n20\n55',
      expectedOutputExample: 'Победитель: Герой\nРаундов: 3',
      starterCode: `hero_hp = int(input())
hero_atk = int(input())
boss_hp = int(input())
rounds = 0

# Реализуй цикл боя while hero_hp > 0 and boss_hp > 0:
`,
      hints: [
        'while hero_hp > 0 and boss_hp > 0:',
        '    rounds += 1; boss_hp -= hero_atk',
        '    if boss_hp > 0: hero_hp -= 15',
        'Победитель = "Герой" if hero_hp > 0 else "Босс"',
      ],
      testMode: 'io',
      testCases: [
        { stdin: '60\n20\n55', expectedStdout: 'Победитель: Герой\nРаундов: 3' },
        { stdin: '30\n10\n50', expectedStdout: 'Победитель: Босс\nРаундов: 2' },
        { stdin: '40\n25\n50', expectedStdout: 'Победитель: Герой\nРаундов: 2' },
      ],
      solutionCode: `hero_hp = int(input())
hero_atk = int(input())
boss_hp = int(input())
rounds = 0
while hero_hp > 0 and boss_hp > 0:
    rounds += 1
    boss_hp -= hero_atk
    if boss_hp > 0:
        hero_hp -= 15
winner = "Герой" if hero_hp > 0 else "Босс"
print("Победитель:", winner)
print("Раундов:", rounds)`,
    },
    {
      id: 'm9-proj4',
      moduleId: 'm9',
      title: '★ Проект 4: Электронный дневник и Аналитик',
      difficulty: 'hard',
      isStarred: true,
      category: 'math',
      isMath: true,
      xp: 160,
      description:
        'ПРОЕКТ №4 (Списки + Математика + Условия + Статистика):\nСделай умного помощника для школьного дневника!\n\nНА ВХОД ДАЁТСЯ одна строка оценок ученика через пробел (например `5 4 5 5 4`).\n\nВычисли:\n1) Средний балл `avg = round(sum(marks) / len(marks), 1)`\n2) Количество пятёрок `fives = marks.count(5)`\n3) Статус ученика:\n   - если `avg >= 4.5` -> `Отличник`\n   - если `avg >= 3.5` -> `Хорошист`\n   - иначе -> `Нужна тренировка`\n\nВыведи отчёт в 3 строки:\nСредний: <avg>\nПятёрок: <fives>\nСтатус: <статус>',
      sampleInput: '5 4 5 5 4',
      expectedOutputExample: 'Средний: 4.6\nПятёрок: 3\nСтатус: Отличник',
      starterCode: `marks = [int(x) for x in input().split()]

# Посчитай avg, fives и статус ученика
`,
      hints: [
        'avg = round(sum(marks) / len(marks), 1)',
        'fives = marks.count(5)',
        'Используй if avg >= 4.5 ... elif avg >= 3.5 ... else ...',
      ],
      testMode: 'io',
      testCases: [
        { stdin: '5 4 5 5 4', expectedStdout: 'Средний: 4.6\nПятёрок: 3\nСтатус: Отличник' },
        { stdin: '4 4 3 4', expectedStdout: 'Средний: 3.8\nПятёрок: 0\nСтатус: Хорошист' },
        { stdin: '3 2 3 4', expectedStdout: 'Средний: 3.0\nПятёрок: 0\nСтатус: Нужна тренировка' },
      ],
      solutionCode: `marks = [int(x) for x in input().split()]
avg = round(sum(marks) / len(marks), 1)
fives = marks.count(5)
if avg >= 4.5:
    status = "Отличник"
elif avg >= 3.5:
    status = "Хорошист"
else:
    status = "Нужна тренировка"
print("Средний:", avg)
print("Пятёрок:", fives)
print("Статус:", status)`,
    },
  ],
  exam: {
    id: 'exam-m9',
    moduleId: 'm9',
    title: 'Итоговая аттестация курса (Модуль 9: Проекты)',
    description: 'Большая финальная проверка всех тем Python от print() до словарей и функций! (10 вопросов + 4 проектные задачи на 25 минут)',
    durationMinutes: 25,
    xpReward: 400,
    questions: [
      {
        id: 'ex9-q1',
        moduleId: 'm9',
        question: 'Что вернёт `"10 20 30".split()`?',
        options: ['[10, 20, 30]', '["10", "20", "30"]', '60', '"102030"'],
        correctIndex: 1,
        explanation: '.split() всегда возвращает список СТРОК!',
        category: 'strings',
        xp: 0,
      },
      {
        id: 'ex9-q2',
        moduleId: 'm9',
        question: 'Чему равно `17 // 5 + 17 % 5`?',
        options: ['3', '5', '6', '2'],
        correctIndex: 1,
        explanation: '17 // 5 = 3, 17 % 5 = 2, сумма 3 + 2 = 5.',
        category: 'math',
        xp: 0,
      },
      {
        id: 'ex9-q3',
        moduleId: 'm9',
        question: 'Что выведет код?\ns = "Успех"\nprint(s[0] + s[-1])',
        options: ['Ух', 'Ус', 'ех', 'Успех'],
        correctIndex: 0,
        explanation: 'Первая буква "У" + последняя "х" = "Ух".',
        category: 'strings',
        xp: 0,
      },
      {
        id: 'ex9-q4',
        moduleId: 'm9',
        question: 'Какая команда немедленно завершает цикл?',
        options: ['continue', 'pass', 'break', 'next'],
        correctIndex: 2,
        explanation: 'break мгновенно выходит из цикла.',
        category: 'logic',
        xp: 0,
      },
      {
        id: 'ex9-q5',
        moduleId: 'm9',
        question: 'Что вернёт `round(3.46, 1)`?',
        options: ['3.4', '3.5', '3', '4'],
        correctIndex: 1,
        explanation: 'Округление до десятых: 3.46 -> 3.5.',
        category: 'math',
        xp: 0,
      },
      {
        id: 'ex9-q6',
        moduleId: 'm9',
        question: 'Что выведет код?\nd = {"a": 5}\nprint(d.get("b", 10))',
        options: ['5', 'None', '10', 'Ошибка'],
        correctIndex: 2,
        explanation: 'Ключа "b" нет, поэтому .get() возвращает запасное значение 10.',
        category: 'logic',
        xp: 0,
      },
      {
        id: 'ex9-q7',
        moduleId: 'm9',
        question: 'Сколько чисел выдаст `range(1, 10, 3)`?',
        options: ['3 числа (1, 4, 7)', '4 числа', '9 чисел', '2 числа'],
        correctIndex: 0,
        explanation: '1, 4, 7 (следующее 10 не включается).',
        category: 'math',
        xp: 0,
      },
      {
        id: 'ex9-q8',
        moduleId: 'm9',
        question: 'Что вернёт `len(set([2, 2, 5, 5, 5, 9]))`?',
        options: ['6', '3', '2', '9'],
        correctIndex: 1,
        explanation: 'Уникальных чисел ровно 3: {2, 5, 9}.',
        category: 'logic',
        xp: 0,
      },
      {
        id: 'ex9-q9',
        moduleId: 'm9',
        question: 'Что выведет функция?\ndef calc(x):\n    return x * 2 + 1\nprint(calc(calc(2)))',
        options: ['5', '11', '9', '10'],
        correctIndex: 1,
        explanation: 'calc(2) = 5, затем calc(5) = 5 * 2 + 1 = 11.',
        category: 'math',
        xp: 0,
      },
      {
        id: 'ex9-q10',
        moduleId: 'm9',
        question: 'Какое выражение проверяет, что число `n` чётное И больше 10?',
        options: [
          'n % 2 == 0 or n > 10',
          'n % 2 == 0 and n > 10',
          'n // 2 == 0 and n > 10',
          'n % 2 != 0 and n > 10',
        ],
        correctIndex: 1,
        explanation: 'Оба условия должны выполняться одновременно -> and.',
        category: 'logic',
        xp: 0,
      },
    ],
    tasks: [
      {
        id: 'ex9-t1',
        moduleId: 'm9',
        title: 'Мини-проект: Конвертер валюты (input)',
        difficulty: 'easy',
        category: 'math',
        isMath: true,
        xp: 0,
        description: 'СЮЖЕТ: В игре 1 кристалл стоит 50 монет.\nНА ВХОД ДАЁТСЯ количество монет (`int(input())`).\nВыведи 2 строки: сколько полных кристаллов можно купить и сколько монет останется.',
        sampleInput: '175',
        expectedOutputExample: '3\n25',
        starterCode: 'coins = int(input())\n',
        hints: [],
        testMode: 'io',
        testCases: [
          { stdin: '175', expectedStdout: '3\n25' },
          { stdin: '100', expectedStdout: '2\n0' },
          { stdin: '49', expectedStdout: '0\n49' },
        ],
        solutionCode: 'coins = int(input())\nprint(coins // 50)\nprint(coins % 50)',
      },
      {
        id: 'ex9-t2',
        moduleId: 'm9',
        title: 'Мини-проект: Фильтр пароля (input)',
        difficulty: 'medium',
        category: 'strings',
        isMath: false,
        xp: 0,
        description: 'СЮЖЕТ: Система проверяет пароль.\nНА ВХОД ДАЁТСЯ строка-пароль (`input()`).\nЕсли его длина `>= 6` И в нём есть хотя бы одна цифра, выведи `OK`, иначе `NO`.',
        sampleInput: 'hero99',
        expectedOutputExample: 'OK',
        starterCode: 'pwd = input()\n',
        hints: [],
        testMode: 'io',
        testCases: [
          { stdin: 'hero99', expectedStdout: 'OK' },
          { stdin: 'abcdef', expectedStdout: 'NO' },
          { stdin: 'ab12', expectedStdout: 'NO' },
        ],
        solutionCode: 'pwd = input()\nhas_digit = any(ch.isdigit() for ch in pwd)\nprint("OK" if len(pwd) >= 6 and has_digit else "NO")',
      },
      {
        id: 'ex9-t3',
        moduleId: 'm9',
        title: 'Мини-проект: Статистика прыжков (input)',
        difficulty: 'medium',
        category: 'math',
        isMath: true,
        xp: 0,
        description: 'СЮЖЕТ: Робот-прыгун сделал серию прыжков (высоты даны через пробел).\nНА ВХОД ДАЁТСЯ строка целых чисел через пробел.\nВыведи разницу между самым высоким и самым низким прыжком (`max(nums) - min(nums)`).',
        sampleInput: '12 30 18 25',
        expectedOutputExample: '18',
        starterCode: 'nums = [int(x) for x in input().split()]\n',
        hints: [],
        testMode: 'io',
        testCases: [
          { stdin: '12 30 18 25', expectedStdout: '18' },
          { stdin: '5 5 5', expectedStdout: '0' },
          { stdin: '100 40 75', expectedStdout: '60' },
        ],
        solutionCode: 'nums = [int(x) for x in input().split()]\nprint(max(nums) - min(nums))',
      },
      {
        id: 'ex9-t4',
        moduleId: 'm9',
        title: 'Мини-проект: Подсчёт слов по длине (input)',
        difficulty: 'hard',
        category: 'strings',
        isMath: false,
        xp: 0,
        description: 'СЮЖЕТ: Текстовый анализатор ищет самое длинное слово в предложении.\nНА ВХОД ДАЁТСЯ строка слов через пробел.\nВыведи длину самого длинного слова в этой строке!',
        sampleInput: 'код ведёт к успеху',
        expectedOutputExample: '6',
        starterCode: 'words = input().split()\n',
        hints: [],
        testMode: 'io',
        testCases: [
          { stdin: 'код ведёт к успеху', expectedStdout: '6' },
          { stdin: 'я люблю программировать', expectedStdout: '15' },
          { stdin: 'кот дом лес', expectedStdout: '3' },
        ],
        solutionCode: 'words = input().split()\nprint(max(len(w) for w in words))',
      },
    ],
  },
};
