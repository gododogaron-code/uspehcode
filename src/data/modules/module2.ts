import { LearningModule } from '../../types';

export const module2: Omit<LearningModule, 'exam'> = {
  id: 'm2',
  number: 2,
  title: 'Переменные и строки',
  subtitle: 'Коробки для данных, склейка слов, f-строки и секретные шифры (без математики!)',
  icon: '📦',
  accentColor: '#9CDCFE',
  theory: [
    {
      id: 'm2-t1',
      title: 'Что такое переменная?',
      summary: 'Храним имена, слова и данные в подписанных коробках.',
      content: [
        'Представь, что у тебя есть коробка с наклейкой `name`, и ты положил в неё слово `"Максим"`. В Python это записывается так: `name = "Максим"`.',
        'Такую коробку называют **переменной**. Знак `=` означает «положи значение справа в коробку слева».',
        'Правила для имён переменных: используй английские буквы, цифры и знак подчёркивания `_`. Имя **не может** начинаться с цифры и не может содержать пробелы! Вместо `my name` пиши `my_name`.',
      ],
      cheatSheet: [
        { code: 'hero = "Робот"', meaning: 'Создаём переменную hero со строкой' },
        { code: 'print(hero)', meaning: 'Печатаем содержимое коробки (без кавычек!)' },
        { code: 'hero = "Ниндзя"', meaning: 'Заменяем содержимое коробки на новое' },
      ],
      example: {
        title: 'Переменные в действии',
        code: 'pet = "Барсик"\ncolor = "рыжий"\nprint("Моего кота зовут", pet)\nprint("Он очень", color)',
      },
    },
    {
      id: 'm2-t2',
      title: 'Склейка (+), повторение (*) и f-строки',
      summary: 'Собираем новые слова, кричалки и красивые предложения.',
      content: [
        'Строки можно склеивать знаком `+`! Например, `"Супер" + "Кот"` превратится в `"СуперКот"`. Не забывай добавлять пробел `" "` между словами, если он нужен.',
        'Ещё строку можно умножить на число! `"Ура!" * 3` получится `"Ура!Ура!Ура!"`. Это супер-удобно для рамок и кричалок.',
        'Самый современный и удобный способ вставлять переменные в текст — это **f-строки**. Поставь букву `f` перед кавычкой, а имя переменной — в фигурные скобки `{}`: `f"Привет, {name}!"`.',
      ],
      cheatSheet: [
        { code: '"Хей" + "!"', meaning: 'Склейка: "Хей!"' },
        { code: '"Ха" * 4', meaning: 'Повторение: "ХаХаХаХа"' },
        { code: 'f"Я {hero}!"', meaning: 'Подстановка переменной прямо в текст' },
      ],
      example: {
        title: 'Магия f-строк',
        code: 'name = "Алиса"\ngame = "Minecraft"\nprint(f"Привет, {name}! Пойдём играть в {game}?")\nprint("!" * 10)',
      },
    },
    {
      id: 'm2-t3',
      title: 'Суперсилы строк: len(), .upper(), переворот [::-1]',
      summary: 'Считаем буквы, кричим КАПСОМ и делаем зеркальные шифры.',
      content: [
        'У строк в Python есть встроенные суперспособности!',
        'Команда `len(слово)` считает, сколько символов (включая пробелы) в строке. Например, `len("Кот")` вернёт `3`.',
        'Метод `.upper()` делает все буквы БОЛЬШИМИ, а `.lower()` — маленькими. А хитрый фокус `слово[::-1]` переворачивает текст задом наперёд!',
      ],
      cheatSheet: [
        { code: 'len("привет")', meaning: 'Длина строки -> 6' },
        { code: '"тихо".upper()', meaning: 'Делает большими -> "ТИХО"' },
        { code: '"ГРОМКО".lower()', meaning: 'Делает маленькими -> "громко"' },
        { code: '"питон"[::-1]', meaning: 'Переворачивает -> "нотип"' },
      ],
      example: {
        title: 'Секретный шифр',
        code: 'word = "дракон"\nprint("Длина слова:", len(word))\nprint("Громко:", word.upper())\nprint("Шифр:", word[::-1])',
      },
    },
    {
      id: 'm2-t4',
      title: 'Ввод данных от игрока: input() и int(input())',
      summary: 'Как принимать слова и числа на вход программы, чтобы она работала с любыми данными!',
      content: [
        'В настоящих играх и олимпиадных задачах данные заранее не известны — они подаются **на вход** программе! Для чтения одной строчки текста используют команду `input()`.',
        'Важнейший секрет: `input()` **всегда возвращает строку** (текст), даже если ввели число `"5"`. Чтобы считать именно **число** для математики, его сразу оборачивают в `int()`: `x = int(input())`.',
        'В задачах с пометкой **«НА ВХОД ДАЁТСЯ...»** твоя программа проверяется сразу на 3 разных наборах входных данных! Не пиши готовый ответ вручную — читай через `input()` и считай ответ в коде!',
      ],
      cheatSheet: [
        { code: 'name = input()', meaning: 'Считывает строку (текст) со входа' },
        { code: 'n = int(input())', meaning: 'Считывает целое число со входа' },
        { code: 'a = int(input())\nb = int(input())', meaning: 'Считывает два числа с двух строк' },
      ],
      example: {
        title: 'Как работает int() со строкой',
        code: 'raw_num = "15"\nnum = int(raw_num)\nprint("Удвоенное число:", num * 2)',
        explanation: 'Точно так же int(input()) превращает введённую строку в настоящее число.',
      },
      tip: 'В задачах с input() просто пиши input() с пустыми скобками — без лишнего текста внутри, чтобы он не попал в ответ!',
    },
  ],
  quizzes: [
    {
      id: 'm2-q1',
      moduleId: 'm2',
      question: 'Какое имя переменной ПРАВИЛЬНОЕ в Python?',
      options: ['1player', 'my hero', 'super_cat', 'print!'],
      correctIndex: 2,
      explanation: 'Имя переменной не может начинаться с цифры, содержать пробелы или восклицательный знак. super_cat — идеально!',
      category: 'logic',
      xp: 15,
    },
    {
      id: 'm2-q2',
      moduleId: 'm2',
      question: 'Что напечатает этот код?',
      codeSnippet: 'word = "Мяу"\nprint(word * 3)',
      options: ['Мяу3', 'МяуМяуМяу', 'Мяу Мяу Мяу', 'Ошибка'],
      correctIndex: 1,
      explanation: 'Умножение строки на 3 склеивает её 3 раза подряд без пробелов: МяуМяуМяу.',
      category: 'strings',
      xp: 15,
    },
    {
      id: 'm2-q3',
      moduleId: 'm2',
      question: 'Что выведет эта f-строка?',
      codeSnippet: 'city = "Марс"\nprint(f"Летим на {city}!")',
      options: ['Летим на {city}!', 'Летим на Марс!', 'fЛетим на Марс!', 'Ошибка'],
      correctIndex: 1,
      explanation: 'Буква f перед кавычками заставляет Python подставить значение переменной city вместо {city}.',
      category: 'strings',
      xp: 15,
    },
    {
      id: 'm2-q4',
      moduleId: 'm2',
      question: 'Чему равно len("Python")?',
      options: ['5', '6', '7', 'Python'],
      correctIndex: 1,
      explanation: 'В слове Python ровно 6 букв: P-y-t-h-o-n.',
      category: 'strings',
      xp: 15,
    },
    {
      id: 'm2-q5',
      moduleId: 'm2',
      question: 'Что получится в результате "кот"[::-1]?',
      options: ['кот', 'Кот', 'ток', 'т'],
      correctIndex: 2,
      explanation: 'Срез [::-1] читает строку с конца к началу: к-о-т превращается в т-о-к.',
      category: 'strings',
      xp: 15,
    },
    {
      id: 'm2-q6',
      moduleId: 'm2',
      question: 'Что выведет программа?',
      codeSnippet: 'a = "Лего"\na = "Робот"\nprint(a)',
      options: ['Лего', 'Робот', 'ЛегоРобот', 'a'],
      correctIndex: 1,
      explanation: 'Во второй строке мы положили в коробку a новое значение "Робот", заменив старое.',
      category: 'logic',
      xp: 15,
    },
  ],
  tasks: [
    {
      id: 'm2-task1',
      moduleId: 'm2',
      title: 'Карточка питомца',
      difficulty: 'easy',
      category: 'strings',
      isMath: false,
      xp: 35,
      description:
        'Создай переменную `pet = "Шарик"` и выведи с её помощью фразу: Мой друг — Шарик!',
      expectedOutputExample: 'Мой друг — Шарик!',
      starterCode: 'pet = "Шарик"\n# Выведи фразу с помощью f-строки или склейки\n',
      hints: [
        'Используй f-строку: print(f"Мой друг — {pet}!")',
        'Обрати внимание на длинное тире — (можно скопировать из условия).',
      ],
      testMode: 'python',
      testCode: `
assert 'pet' in globals(), 'Не забудь создать переменную pet!'
assert pet == 'Шарик', 'Переменная pet должна быть равна "Шарик"'
assert __stdout__ == 'Мой друг — Шарик!', f'Ожидалось "Мой друг — Шарик!", а получилось "{__stdout__}"'
`,
      solutionCode: 'pet = "Шарик"\nprint(f"Мой друг — {pet}!")',
    },
    {
      id: 'm2-task2',
      moduleId: 'm2',
      title: 'Генератор супергеройского имени',
      difficulty: 'easy',
      category: 'games',
      isMath: false,
      xp: 40,
      description:
        'Даны две переменные: `part1 = "Мега"` и `part2 = "Лиса"`. Склей их в переменную `hero` (без пробела!) и выведи `hero` на экран.',
      expectedOutputExample: 'МегаЛиса',
      starterCode: 'part1 = "Мега"\npart2 = "Лиса"\n# Склей их в переменную hero\n',
      hints: ['hero = part1 + part2', 'Потом вызови print(hero)'],
      testMode: 'python',
      testCode: `
assert 'hero' in globals(), 'Создай переменную hero!'
assert hero == 'МегаЛиса', f'hero должно быть "МегаЛиса", а у тебя "{hero}"'
assert __stdout__ == 'МегаЛиса', 'Выведи hero через print(hero)'
`,
      solutionCode: 'part1 = "Мега"\npart2 = "Лиса"\nhero = part1 + part2\nprint(hero)',
    },
    {
      id: 'm2-task3',
      moduleId: 'm2',
      title: 'Кричалка болельщика',
      difficulty: 'easy',
      category: 'strings',
      isMath: false,
      xp: 40,
      description:
        'Используя умножение строки (`*`), выведи слово `Гол!` 5 раз подряд без пробелов.',
      expectedOutputExample: 'Гол!Гол!Гол!Гол!Гол!',
      starterCode: 'shout = "Гол!"\n# Умножь shout на 5 и выведи\n',
      hints: ['print(shout * 5)'],
      testMode: 'stdout',
      expectedStdout: 'Гол!Гол!Гол!Гол!Гол!',
      solutionCode: 'shout = "Гол!"\nprint(shout * 5)',
    },
    {
      id: 'm2-task4',
      moduleId: 'm2',
      title: 'Шифровальщик-перевёртыш',
      difficulty: 'medium',
      category: 'games',
      isMath: false,
      xp: 50,
      description:
        'Дано секретное слово `secret = "космонавт"`. Переверни его задом наперёд, сделай ВСЕ буквы БОЛЬШИМИ и сохрани в переменную `cipher`, а затем выведи на экран.',
      expectedOutputExample: 'ТВАНОМСОК',
      starterCode: 'secret = "космонавт"\n# Переверни и сделай заглавными\n',
      hints: [
        'Переворот делается так: secret[::-1]',
        'Заглавные буквы: .upper() — можно совместить: secret[::-1].upper()',
      ],
      testMode: 'python',
      testCode: `
assert 'cipher' in globals(), 'Сохрани результат в переменную cipher'
assert cipher == 'ТВАНОМСОК', f'Ожидалось ТВАНОМСОК, получено {cipher}'
assert __stdout__ == 'ТВАНОМСОК', 'Выведи cipher на экран'
`,
      solutionCode: 'secret = "космонавт"\ncipher = secret[::-1].upper()\nprint(cipher)',
    },
    {
      id: 'm2-task5',
      moduleId: 'm2',
      title: 'Длина заклинания',
      difficulty: 'medium',
      category: 'strings',
      isMath: false,
      xp: 45,
      description:
        'Дана переменная `spell = "Абракадабра"`. Посчитай длину этого слова с помощью `len()` и выведи: Букв в заклинании: 11',
      expectedOutputExample: 'Букв в заклинании: 11',
      starterCode: 'spell = "Абракадабра"\n# Посчитай длину и выведи результат\n',
      hints: [
        'length = len(spell)',
        'print("Букв в заклинании:", length)',
      ],
      testMode: 'stdout',
      expectedStdout: 'Букв в заклинании: 11',
      solutionCode: 'spell = "Абракадабра"\nprint("Букв в заклинании:", len(spell))',
    },
  ],
};
