import { LearningModule } from '../../types';

export const module7: Omit<LearningModule, 'exam'> = {
  id: 'm7',
  number: 7,
  title: 'Списки и коллекции',
  subtitle: 'Храним рюкзак предметов, списки рекордов и фильтруем данные',
  icon: '🎒',
  accentColor: '#4EC9B0',
  theory: [
    {
      id: 'm7-t1',
      title: 'Что такое список (list) и индексы',
      summary: 'Одна переменная, в которой лежит целый рюкзак вещей!',
      content: [
        'Список в Python записывается в квадратных скобках `[]` через запятую: `bag = ["меч", "щит", "зелье"]`.',
        'У каждого предмета в списке есть свой номер — **индекс**. Важное правило всех программистов: счёт всегда начинается с **НУЛЯ**! Значит `bag[0]` — это `"меч"`, а `bag[1]` — `"щит"`.',
        'Чтобы быстро взять **последний** элемент, используют индекс `-1`: `bag[-1]` вернёт `"зелье"`.',
      ],
      cheatSheet: [
        { code: 'items = ["яблоко", "сыр"]', meaning: 'Создаём список из 2 элементов' },
        { code: 'items[0]', meaning: 'Первый элемент ("яблоко")' },
        { code: 'items[-1]', meaning: 'Последний элемент ("сыр")' },
        { code: 'items.append("хлеб")', meaning: 'Добавляет элемент в конец списка' },
      ],
      example: {
        title: 'Рюкзак героя',
        code: 'bag = ["фонарик", "карта"]\nbag.append("компас")\nprint("Предметов:", len(bag))\nprint("Первый:", bag[0])\nprint("Последний:", bag[-1])',
      },
    },
    {
      id: 'm7-t2',
      title: 'Супер-функции для списков: sum, min, max и цикл for',
      summary: 'Мгновенно ищем рекорды, суммы и перебираем коллекции.',
      content: [
        'Если в списке лежат числа (например, очки в игре `scores = [10, 45, 22]`), Python умеет сам находить:',
        '- `sum(scores)` — сумму всех чисел (`77`);',
        '- `max(scores)` — самое большое число (`45`);',
        '- `min(scores)` — самое маленькое число (`10`);',
        '- `len(scores)` — сколько всего элементов (`3`).',
        'А с помощью цикла `for item in bag:` можно легко обработать или отфильтровать каждый элемент списка!',
      ],
      cheatSheet: [
        { code: 'max([5, 12, 3])', meaning: 'Возвращает 12' },
        { code: 'sum([10, 20, 30])', meaning: 'Возвращает 60' },
        { code: 'for x in nums:', meaning: 'Перебирает каждый элемент списка nums' },
      ],
      example: {
        title: 'Рекорды игрока',
        code: 'scores = [120, 340, 210, 500]\nprint("Рекорд:", max(scores))\nprint("Всего очков:", sum(scores))\nprint("Среднее:", sum(scores) / len(scores))',
      },
    },
  ],
  quizzes: [
    {
      id: 'm7-q1',
      moduleId: 'm7',
      question: 'Какой индекс у ПЕРВОГО элемента списка в Python?',
      options: ['1', '0', '-1', 'first'],
      correctIndex: 1,
      explanation: 'Нумерация (индексы) в Python всегда начинается с 0.',
      category: 'logic',
      xp: 15,
    },
    {
      id: 'm7-q2',
      moduleId: 'm7',
      question: 'Что выведет этот код?',
      codeSnippet: 'pets = ["кот", "пёс", "хомяк"]\nprint(pets[1])',
      options: ['кот', 'пёс', 'хомяк', 'Ошибка'],
      correctIndex: 1,
      explanation: 'pets[0] — это "кот", а pets[1] — это "пёс".',
      category: 'strings',
      xp: 15,
    },
    {
      id: 'm7-q3',
      moduleId: 'm7',
      question: 'Какая команда добавляет новый элемент в конец списка?',
      options: ['.add()', '.push()', '.append()', '.insert_end()'],
      correctIndex: 2,
      explanation: 'Метод .append(элемент) добавляет значение в самый конец списка.',
      category: 'logic',
      xp: 15,
    },
    {
      id: 'm7-q4',
      moduleId: 'm7',
      question: 'Что вернёт max([4, 9, 2, 15, 7])?',
      options: ['2', '4', '15', '37'],
      correctIndex: 2,
      explanation: 'Функция max() находит самое большое число в списке — это 15.',
      category: 'math',
      xp: 15,
    },
    {
      id: 'm7-q5',
      moduleId: 'm7',
      question: 'Как быстро получить ПОСЛЕДНИЙ элемент списка items?',
      options: ['items[0]', 'items[-1]', 'items.last()', 'items[99]'],
      correctIndex: 1,
      explanation: 'Индекс -1 всегда указывает на самый последний элемент списка.',
      category: 'logic',
      xp: 15,
    },
    {
      id: 'm7-q6',
      moduleId: 'm7',
      question: 'Чему равно len(["а", "б", "в", "г"])?',
      options: ['3', '4', '5', 'абвг'],
      correctIndex: 1,
      explanation: 'В списке 4 элемента, поэтому len() вернёт 4.',
      category: 'strings',
      xp: 15,
    },
  ],
  tasks: [
    {
      id: 'm7-task1',
      moduleId: 'm7',
      title: 'Рюкзак путешественника (без математики)',
      difficulty: 'easy',
      category: 'games',
      isMath: false,
      xp: 45,
      description:
        'Дан список `bag = ["карта", "фонарик"]`. Добавь в него `"компас"` с помощью `.append()`, а затем выведи последний предмет (`bag[-1]`) и общее количество предметов (`len(bag)`) на двух строках.',
      expectedOutputExample: 'компас\n3',
      starterCode: 'bag = ["карта", "фонарик"]\n# Добавь "компас" и выведи результат\n',
      hints: ['bag.append("компас")', 'print(bag[-1])', 'print(len(bag))'],
      testMode: 'python',
      testCode: `
assert 'компас' in bag and len(bag) == 3, 'В списке bag должно быть 3 предмета включая "компас"'
assert __stdout__ == 'компас\\n3', 'Выведи "компас" на первой строке и 3 на второй'
`,
      solutionCode: 'bag = ["карта", "фонарик"]\nbag.append("компас")\nprint(bag[-1])\nprint(len(bag))',
    },
    {
      id: 'm7-task2',
      moduleId: 'm7',
      title: 'Лучший рекорд игрока',
      difficulty: 'easy',
      category: 'math',
      isMath: true,
      xp: 45,
      description:
        'Даны очки за 5 раундов: `scores = [150, 420, 310, 580, 290]`. Найди максимальный рекорд (`best`) и сумму всех очков (`total`), и выведи:\nРекорд: 580\nСумма: 1750',
      expectedOutputExample: 'Рекорд: 580\nСумма: 1750',
      starterCode: 'scores = [150, 420, 310, 580, 290]\n# Используй max() и sum()\n',
      hints: ['best = max(scores)', 'total = sum(scores)'],
      testMode: 'python',
      testCode: `
assert best == 580 and total == 1750, 'Проверь max(scores) и sum(scores)'
assert __stdout__ == 'Рекорд: 580\\nСумма: 1750', 'Проверь формат вывода'
`,
      solutionCode: 'scores = [150, 420, 310, 580, 290]\nbest = max(scores)\ntotal = sum(scores)\nprint("Рекорд:", best)\nprint("Сумма:", total)',
    },
    {
      id: 'm7-task3',
      moduleId: 'm7',
      title: 'Фильтр длинных слов (без математики)',
      difficulty: 'medium',
      category: 'strings',
      isMath: false,
      xp: 55,
      description:
        'Дан список `words = ["кот", "дракон", "дом", "ракета", "мяч"]`. Выведи на отдельных строках только те слова, длина которых (`len(w)`) больше 4 букв.',
      expectedOutputExample: 'дракон\nракета',
      starterCode: 'words = ["кот", "дракон", "дом", "ракета", "мяч"]\n# Перебери слова в цикле for\n',
      hints: ['for w in words:', '    if len(w) > 4:', '        print(w)'],
      testMode: 'stdout',
      expectedStdout: 'дракон\nракета',
      solutionCode: 'words = ["кот", "дракон", "дом", "ракета", "мяч"]\nfor w in words:\n    if len(w) > 4:\n        print(w)',
    },
    {
      id: 'm7-task4',
      moduleId: 'm7',
      title: 'Средний балл ученика',
      difficulty: 'medium',
      category: 'math',
      isMath: true,
      xp: 55,
      description:
        'Даны оценки: `grades = [5, 4, 5, 4, 5, 5]`. Посчитай среднее арифметическое (`sum(grades) / len(grades)`) — нет, давай округлим до целого через `//`, или возьмём оценки `[5, 4, 5, 4, 2]`, чтобы делилось ровно! Даны `grades = [5, 4, 5, 4, 2]`. Посчитай `avg = sum(grades) / len(grades)` и выведи `avg`.',
      expectedOutputExample: '4.0',
      starterCode: 'grades = [5, 4, 5, 4, 2]\n# Посчитай avg\n',
      hints: ['avg = sum(grades) / len(grades)', 'print(avg)'],
      testMode: 'python',
      testCode: `
assert avg == 4.0, f'Среднее должно быть 4.0, а у тебя {avg}'
assert __stdout__ == '4.0', 'Выведи avg'
`,
      solutionCode: 'grades = [5, 4, 5, 4, 2]\navg = sum(grades) / len(grades)\nprint(avg)',
    },
    {
      id: 'm7-task5',
      moduleId: 'm7',
      title: 'Только чётные числа',
      difficulty: 'hard',
      category: 'math',
      isMath: true,
      xp: 65,
      description:
        'Дан список `nums = [3, 8, 11, 14, 7, 20]`. Собери в новый список `evens` только чётные числа (`n % 2 == 0`) и выведи `evens`.',
      expectedOutputExample: '[8, 14, 20]',
      starterCode: 'nums = [3, 8, 11, 14, 7, 20]\nevens = []\n# Добавляй чётные числа в evens через .append()\n',
      hints: ['for n in nums:', '    if n % 2 == 0:', '        evens.append(n)'],
      testMode: 'python',
      testCode: `
assert evens == [8, 14, 20], f'Ожидалось [8, 14, 20], а у тебя {evens}'
assert __stdout__ == '[8, 14, 20]', 'Выведи список evens'
`,
      solutionCode: 'nums = [3, 8, 11, 14, 7, 20]\nevens = []\nfor n in nums:\n    if n % 2 == 0:\n        evens.append(n)\nprint(evens)',
    },
  ],
};
