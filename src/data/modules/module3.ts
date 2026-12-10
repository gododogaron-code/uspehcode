import { LearningModule } from '../../types';

export const module3: Omit<LearningModule, 'exam'> = {
  id: 'm3',
  number: 3,
  title: 'Числа и математика',
  subtitle: 'Превращаем Python в супер-калькулятор: деление, остатки, степени и задачи',
  icon: '🧮',
  accentColor: '#4EC9B0',
  theory: [
    {
      id: 'm3-t1',
      title: 'Целые (int) и дробные (float) числа',
      summary: 'Основные арифметические действия и порядок вычислений.',
      content: [
        'Python обожает считать и делает это в миллионы раз быстрее человека! Целые числа (`5`, `0`, `-12`) называются `int`, а дробные с точкой (`3.5`, `10.25`) — `float`. Обрати внимание: в Python дробная часть отделяется **точкой**, а не запятой!',
        'Обычные действия работают точно как в школе: `+` (сложение), `-` (вычитание), `*` (умножение), `/` (деление).',
        'Порядок действий тоже школьный: сначала скобки `()`, потом умножение и деление, и в конце сложение и вычитание.',
      ],
      cheatSheet: [
        { code: '10 + 5 * 2', meaning: 'Сначала 5*2=10, потом +10 -> 20' },
        { code: '(10 + 5) * 2', meaning: 'Сначала скобки 15, потом *2 -> 30' },
        { code: '10 / 2', meaning: 'Обычное деление всегда даёт дробь -> 5.0' },
      ],
      example: {
        title: 'Считаем очки в игре',
        code: 'coins = 15\nbonus = 3\ntotal = coins * bonus + 10\nprint("Всего очков:", total)',
      },
    },
    {
      id: 'm3-t2',
      title: 'Секретные операторы: //, % и **',
      summary: 'Деление нацело, остаток от деления и возведение в степень.',
      content: [
        'У программистов есть три супер-оператора, которых нет на обычных калькуляторах:',
        '`//` — **целочисленное деление**. Например, если 17 конфет раздать 5 друзьям поровну, каждый получит `17 // 5` = `3` целых конфеты.',
        '`%` — **остаток от деления**. Сколько конфет останется лишними? `17 % 5` = `2` конфеты!',
        '`**` — **возведение в степень**. Например, `2 ** 3` означает `2 * 2 * 2` = `8`.',
      ],
      cheatSheet: [
        { code: '17 // 5', meaning: 'Сколько целых раз 5 помещается в 17 -> 3' },
        { code: '17 % 5', meaning: 'Остаток после деления 17 на 5 -> 2' },
        { code: '2 ** 4', meaning: '2 в степени 4 (2*2*2*2) -> 16' },
      ],
      example: {
        title: 'Делим яблоки поровну',
        code: 'apples = 23\nfriends = 4\nprint("Каждому по:", apples // friends)\nprint("Останется:", apples % friends)\nprint("2 в 10-й степени:", 2 ** 10)',
      },
      tip: 'Остаток % очень полезен для проверки чётности: если число % 2 == 0, то оно чётное!',
    },
    {
      id: 'm3-t3',
      title: 'Изменение переменной: += и -=',
      summary: 'Короткий способ прибавить очки или потратить монеты.',
      content: [
        'В играх постоянно нужно прибавлять очки или отнимать жизни. Вместо длинного `score = score + 10` в Python можно писать коротко: `score += 10`.',
        'Точно так же работают `-=`, `*=` и `/=`. Код становится чище и короче!',
      ],
      cheatSheet: [
        { code: 'hp -= 15', meaning: 'Уменьшить hp на 15' },
        { code: 'gold += 50', meaning: 'Прибавить 50 к gold' },
        { code: 'power *= 2', meaning: 'Удвоить power' },
      ],
      example: {
        title: 'Бой с боссом',
        code: 'hp = 100\nhp -= 25\nhp += 10\nprint("Осталось здоровья:", hp)',
      },
    },
  ],
  quizzes: [
    {
      id: 'm3-q1',
      moduleId: 'm3',
      question: 'Чему равно выражение 2 + 3 * 4?',
      options: ['20', '14', '24', '9'],
      correctIndex: 1,
      explanation: 'Сначала выполняется умножение 3 * 4 = 12, а затем 2 + 12 = 14.',
      category: 'math',
      xp: 15,
    },
    {
      id: 'm3-q2',
      moduleId: 'm3',
      question: 'Что вернёт 14 // 4?',
      options: ['3.5', '3', '2', '4'],
      correctIndex: 1,
      explanation: 'Оператор // делит нацело и отбрасывает остаток: 4 помещается в 14 ровно 3 раза.',
      category: 'math',
      xp: 15,
    },
    {
      id: 'm3-q3',
      moduleId: 'm3',
      question: 'Чему равен остаток от деления 14 % 4?',
      options: ['3', '0', '2', '1'],
      correctIndex: 2,
      explanation: '4 * 3 = 12, и от 14 остаётся ровно 2.',
      category: 'math',
      xp: 15,
    },
    {
      id: 'm3-q4',
      moduleId: 'm3',
      question: 'Что выведет print(3 ** 2)?',
      options: ['6', '9', '5', '8'],
      correctIndex: 1,
      explanation: '** — это возведение в степень. 3 в квадрате (3 * 3) равно 9.',
      category: 'math',
      xp: 15,
    },
    {
      id: 'm3-q5',
      moduleId: 'm3',
      question: 'Чему будет равно x после выполнения кода?',
      codeSnippet: 'x = 10\nx += 5\nx *= 2\nprint(x)',
      options: ['20', '25', '30', '15'],
      correctIndex: 2,
      explanation: 'Сначала x становится 10 + 5 = 15, потом 15 * 2 = 30.',
      category: 'math',
      xp: 15,
    },
    {
      id: 'm3-q6',
      moduleId: 'm3',
      question: 'Как правильно записать дробное число «три с половиной» в Python?',
      options: ['3,5', '3.5', '"3.5"', '3:5'],
      correctIndex: 1,
      explanation: 'В Python дробная часть числа всегда отделяется точкой: 3.5.',
      category: 'math',
      xp: 15,
    },
  ],
  tasks: [
    {
      id: 'm3-task1',
      moduleId: 'm3',
      title: 'Периметр и площадь комнаты',
      difficulty: 'easy',
      category: 'math',
      isMath: true,
      xp: 40,
      description:
        'Длина комнаты `a = 6`, ширина `b = 4`. Вычисли периметр (`(a + b) * 2`) в переменную `perimeter` и площадь (`a * b`) в переменную `area`. Выведи их на двух строках:\nПериметр: 20\nПлощадь: 24',
      expectedOutputExample: 'Периметр: 20\nПлощадь: 24',
      starterCode: 'a = 6\nb = 4\n# Посчитай perimeter и area\n',
      hints: [
        'perimeter = (a + b) * 2',
        'area = a * b',
      ],
      testMode: 'python',
      testCode: `
assert perimeter == 20, f'Периметр должен быть 20, а у тебя {perimeter}'
assert area == 24, f'Площадь должна быть 24, а у тебя {area}'
assert __stdout__ == 'Периметр: 20\\nПлощадь: 24', 'Проверь точный формат вывода!'
`,
      solutionCode: 'a = 6\nb = 4\nperimeter = (a + b) * 2\narea = a * b\nprint("Периметр:", perimeter)\nprint("Площадь:", area)',
    },
    {
      id: 'm3-task2',
      moduleId: 'm3',
      title: 'Пицца на компанию',
      difficulty: 'easy',
      category: 'math',
      isMath: true,
      xp: 45,
      description:
        'На вечеринке `slices = 27` кусочков пиццы и `kids = 6` друзей. Посчитай с помощью `//` и `%`, сколько целых кусков достанется каждому (`each`) и сколько останется (`left`). Выведи:\nКаждому: 4\nОсталось: 3',
      expectedOutputExample: 'Каждому: 4\nОсталось: 3',
      starterCode: 'slices = 27\nkids = 6\n# Используй // и %\n',
      hints: ['each = slices // kids', 'left = slices % kids'],
      testMode: 'python',
      testCode: `
assert each == 4, 'each должно быть 4 (slices // kids)'
assert left == 3, 'left должно быть 3 (slices % kids)'
assert __stdout__ == 'Каждому: 4\\nОсталось: 3', 'Проверь формат вывода!'
`,
      solutionCode: 'slices = 27\nkids = 6\neach = slices // kids\nleft = slices % kids\nprint("Каждому:", each)\nprint("Осталось:", left)',
    },
    {
      id: 'm3-task3',
      moduleId: 'm3',
      title: 'Перевод минут в часы',
      difficulty: 'medium',
      category: 'math',
      isMath: true,
      xp: 50,
      description:
        'Мультфильм длится `total_minutes = 135` минут. Переведи это в часы (`hours`) и оставшиеся минуты (`minutes`), зная что в часе 60 минут. Выведи: 2 ч 15 мин',
      expectedOutputExample: '2 ч 15 мин',
      starterCode: 'total_minutes = 135\n# Вычисли hours и minutes\n',
      hints: [
        'hours = total_minutes // 60',
        'minutes = total_minutes % 60',
        'print(f"{hours} ч {minutes} мин")',
      ],
      testMode: 'python',
      testCode: `
assert hours == 2 and minutes == 15, 'Проверь расчёт часов (// 60) и минут (% 60)'
assert __stdout__ == '2 ч 15 мин', f'Ожидалось "2 ч 15 мин", получено "{__stdout__}"'
`,
      solutionCode: 'total_minutes = 135\nhours = total_minutes // 60\nminutes = total_minutes % 60\nprint(f"{hours} ч {minutes} мин")',
    },
    {
      id: 'm3-task4',
      moduleId: 'm3',
      title: 'Сундук пирата',
      difficulty: 'easy',
      category: 'math',
      isMath: true,
      xp: 40,
      description:
        'У пирата было `gold = 50` монет. Он нашёл сундук со 120 монетами (`+= 120`), потом потратил 35 монет на карту (`-= 35`), а остаток удвоил (`*= 2`). Выведи итоговое число монет.',
      expectedOutputExample: '270',
      starterCode: 'gold = 50\n# Изменяй gold шаг за шагом\n',
      hints: [
        'gold += 120, потом gold -= 35, потом gold *= 2',
        'В конце вызови print(gold)',
      ],
      testMode: 'python',
      testCode: `
assert gold == 270, f'Должно получиться 270, а у тебя {gold}'
assert __stdout__ == '270', 'Выведи число 270'
`,
      solutionCode: 'gold = 50\ngold += 120\ngold -= 35\ngold *= 2\nprint(gold)',
    },
    {
      id: 'm3-task5',
      moduleId: 'm3',
      title: 'Сила двойки',
      difficulty: 'medium',
      category: 'math',
      isMath: true,
      xp: 45,
      description:
        'Компьютеры обожают степени двойки! Вычисли `2` в степени `8` (сколько значений в одном байте) и сохрани в переменную `byte_values`, затем выведи её на экран.',
      expectedOutputExample: '256',
      starterCode: '# Используй оператор **\n',
      hints: ['byte_values = 2 ** 8', 'print(byte_values)'],
      testMode: 'python',
      testCode: `
assert byte_values == 256, '2 в степени 8 равно 256'
assert __stdout__ == '256', 'Выведи 256'
`,
      solutionCode: 'byte_values = 2 ** 8\nprint(byte_values)',
    },
  ],
};
