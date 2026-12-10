import { LearningModule } from '../../types';

export const module8: Omit<LearningModule, 'exam'> = {
  id: 'm8',
  number: 8,
  title: 'Функции def и словари',
  subtitle: 'Создаём собственные команды Python и инвентари героев на словарях',
  icon: '🚀',
  accentColor: '#68217A',
  theory: [
    {
      id: 'm8-t1',
      title: 'Создаём свои команды: def и return',
      summary: 'Как упаковать кусочек кода в свою собственную функцию.',
      content: [
        'Функция — это мини-программа с именем, которую можно вызывать сколько угодно раз! В Python функции создают с помощью слова `def` (от слова define — «определить»).',
        'В скобках можно указать **параметры** — данные, которые функция принимает на вход: `def double(x):`.',
        'Команда `return` возвращает результат работы функции обратно, чтобы его можно было сохранить в переменную или напечатать.',
      ],
      cheatSheet: [
        { code: 'def say_hi(name):', meaning: 'Объявляем функцию с параметром name' },
        { code: 'return x * 2', meaning: 'Возвращаем вычисленный ответ' },
        { code: 'res = double(5)', meaning: 'Вызываем функцию и сохраняем 10 в res' },
      ],
      example: {
        title: 'Своя функция-умножалка',
        code: 'def triple(n):\n    return n * 3\n\nprint(triple(4))\nprint(triple(10))',
      },
    },
    {
      id: 'm8-t2',
      title: 'Словари {ключ: значение}',
      summary: 'Идеальный способ хранить характеристики героя или предметы в игре.',
      content: [
        'Словарь (`dict`) похож на настоящий словарь или карточку персонажа: у каждого значения есть понятное имя — **ключ**. Словари пишутся в фигурных скобках `{}`.',
        'Например: `hero = {"имя": "Артём", "уровень": 5, "золото": 120}`.',
        'Чтобы достать значение, пишем имя ключа в квадратных скобках: `hero["золото"]` вернёт `120`.',
      ],
      cheatSheet: [
        { code: 'd = {"меч": 15, "лук": 10}', meaning: 'Создаём словарь с ключами и значениями' },
        { code: 'd["меч"]', meaning: 'Получаем значение по ключу -> 15' },
        { code: 'd["щит"] = 8', meaning: 'Добавляем новую пару ключ-значение' },
      ],
      example: {
        title: 'Карточка героя',
        code: 'hero = {"имя": "КиберКот", "hp": 100, "атака": 25}\nprint("Герой:", hero["имя"])\nprint("Урон:", hero["атака"])',
      },
    },
  ],
  quizzes: [
    {
      id: 'm8-q1',
      moduleId: 'm8',
      question: 'С какого ключевого слова начинается создание функции в Python?',
      options: ['func', 'function', 'def', 'create'],
      correctIndex: 2,
      explanation: 'В Python функции всегда объявляются словом def.',
      category: 'logic',
      xp: 15,
    },
    {
      id: 'm8-q2',
      moduleId: 'm8',
      question: 'Для чего нужна команда return внутри функции?',
      options: [
        'Чтобы перезагрузить компьютер',
        'Чтобы вернуть результат работы функции',
        'Чтобы удалить переменную',
        'Чтобы повторить цикл',
      ],
      correctIndex: 1,
      explanation: 'return отдаёт вычисленное значение туда, откуда функцию вызвали.',
      category: 'logic',
      xp: 15,
    },
    {
      id: 'm8-q3',
      moduleId: 'm8',
      question: 'Что выведет этот код?',
      codeSnippet: 'def add_ten(x):\n    return x + 10\n\nprint(add_ten(7))',
      options: ['7', '10', '17', 'x + 10'],
      correctIndex: 2,
      explanation: 'В функцию передаётся 7, она возвращает 7 + 10 = 17.',
      category: 'math',
      xp: 15,
    },
    {
      id: 'm8-q4',
      moduleId: 'm8',
      question: 'Какие скобки используются для создания словаря (dict)?',
      options: ['( )', '[ ]', '{ }', '< >'],
      correctIndex: 2,
      explanation: 'Словари создаются в фигурных скобках {ключ: значение}.',
      category: 'logic',
      xp: 15,
    },
    {
      id: 'm8-q5',
      moduleId: 'm8',
      question: 'Что выведет этот код?',
      codeSnippet: 'prices = {"сок": 50, "пицца": 200}\nprint(prices["пицца"])',
      options: ['50', '200', 'пицца', 'Ошибка'],
      correctIndex: 1,
      explanation: 'По ключу "пицца" в словаре хранится значение 200.',
      category: 'games',
      xp: 15,
    },
    {
      id: 'm8-q6',
      moduleId: 'm8',
      question: 'Сколько раз можно вызвать одну и ту же функцию в программе?',
      options: ['Только 1 раз', 'Не больше 3 раз', 'Сколько угодно раз', 'Только внутри цикла'],
      correctIndex: 2,
      explanation: 'Главный плюс функций — написал один раз, а вызываешь сколько угодно!',
      category: 'logic',
      xp: 15,
    },
  ],
  tasks: [
    {
      id: 'm8-task1',
      moduleId: 'm8',
      title: 'Функция-приветствие (без математики)',
      difficulty: 'easy',
      category: 'strings',
      isMath: false,
      xp: 55,
      description:
        'Напиши функцию `greet(name)`, которая **возвращает** (`return`) строку `f"Привет, {name}!"`. Например, `greet("Дима")` должна вернуть `"Привет, Дима!"`.',
      expectedOutputExample: 'Привет, Дима!',
      starterCode: 'def greet(name):\n    # Верни приветствие через return\n\nprint(greet("Дима"))',
      hints: ['return f"Привет, {name}!"'],
      testMode: 'python',
      testCode: `
assert callable(greet), 'Создай функцию greet(name)'
assert greet('Дима') == 'Привет, Дима!', 'greet("Дима") должна вернуть "Привет, Дима!"'
assert greet('Аня') == 'Привет, Аня!', 'Функция должна работать для любого имени!'
`,
      solutionCode: 'def greet(name):\n    return f"Привет, {name}!"\n\nprint(greet("Дима"))',
    },
    {
      id: 'm8-task2',
      moduleId: 'm8',
      title: 'Калькулятор площади area(w, h)',
      difficulty: 'easy',
      category: 'math',
      isMath: true,
      xp: 55,
      description:
        'Напиши функцию `area(w, h)`, которая принимает ширину `w` и высоту `h` и возвращает их произведение (`w * h`).',
      expectedOutputExample: '24',
      starterCode: 'def area(w, h):\n    # Верни площадь\n\nprint(area(4, 6))',
      hints: ['return w * h'],
      testMode: 'python',
      testCode: `
assert area(4, 6) == 24, 'area(4, 6) должно вернуть 24'
assert area(10, 5) == 50, 'area(10, 5) должно вернуть 50'
`,
      solutionCode: 'def area(w, h):\n    return w * h\n\nprint(area(4, 6))',
    },
    {
      id: 'm8-task3',
      moduleId: 'm8',
      title: 'Детектор палиндромов (без математики)',
      difficulty: 'hard',
      category: 'strings',
      isMath: false,
      xp: 70,
      description:
        'Палиндром — это слово, которое читается одинаково слева направо и справа налево (например, `"шалаш"`, `"казак"`). Напиши функцию `is_palindrome(word)`, которая возвращает `True`, если `word == word[::-1]`, иначе `False`.',
      expectedOutputExample: 'True\nFalse',
      starterCode: 'def is_palindrome(word):\n    # Проверь, равно ли слово своему перевёртышу\n\nprint(is_palindrome("шалаш"))\nprint(is_palindrome("питон"))',
      hints: ['return word == word[::-1]'],
      testMode: 'python',
      testCode: `
assert is_palindrome('шалаш') is True, 'шалаш — это палиндром (True)'
assert is_palindrome('питон') is False, 'питон — не палиндром (False)'
assert is_palindrome('казак') is True, 'казак — это палиндром (True)'
`,
      solutionCode: 'def is_palindrome(word):\n    return word == word[::-1]\n\nprint(is_palindrome("шалаш"))\nprint(is_palindrome("питон"))',
    },
    {
      id: 'm8-task4',
      moduleId: 'm8',
      title: 'Конвертер золотых монет',
      difficulty: 'medium',
      category: 'math',
      isMath: true,
      xp: 60,
      description:
        'В королевстве драконов 1 золотой равен 10 серебряным монетам. Напиши функцию `to_silver(gold)`, которая возвращает количество серебряных монет (`gold * 10`).',
      expectedOutputExample: '70',
      starterCode: 'def to_silver(gold):\n    # Верни gold * 10\n\nprint(to_silver(7))',
      hints: ['return gold * 10'],
      testMode: 'python',
      testCode: `
assert to_silver(7) == 70, 'to_silver(7) должно быть 70'
assert to_silver(15) == 150, 'to_silver(15) должно быть 150'
`,
      solutionCode: 'def to_silver(gold):\n    return gold * 10\n\nprint(to_silver(7))',
    },
    {
      id: 'm8-task5',
      moduleId: 'm8',
      title: 'Инвентарь героя на словаре (без математики)',
      difficulty: 'medium',
      category: 'games',
      isMath: false,
      xp: 65,
      description:
        'Создай словарь `hero` с ключами `"имя": "Рыцарь"` и `"оружие": "меч"`. Затем добавь новый ключ `"щит": "деревянный"` и выведи: Рыцарь держит меч',
      expectedOutputExample: 'Рыцарь держит меч',
      starterCode: 'hero = {\n    "имя": "Рыцарь",\n    "оружие": "меч"\n}\n# Добавь ключ "щит" и выведи фразу\n',
      hints: [
        'hero["щит"] = "деревянный"',
        'print(f\'{hero["имя"]} держит {hero["оружие"]}\')',
      ],
      testMode: 'python',
      testCode: `
assert hero.get('щит') == 'деревянный', 'Добавь hero["щит"] = "деревянный"'
assert __stdout__ == 'Рыцарь держит меч', 'Выведи: Рыцарь держит меч'
`,
      solutionCode: 'hero = {\n    "имя": "Рыцарь",\n    "оружие": "меч"\n}\nhero["щит"] = "деревянный"\nprint(f\'{hero["имя"]} держит {hero["оружие"]}\')',
    },
  ],
};
