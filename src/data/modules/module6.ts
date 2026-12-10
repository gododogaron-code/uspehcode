import { LearningModule } from '../../types';

export const module6: Omit<LearningModule, 'exam'> = {
  id: 'm6',
  number: 6,
  title: 'Цикл while и алгоритмы',
  subtitle: 'Повторяем, «пока» условие верно — копилки, квесты, break и continue',
  icon: '⚡',
  accentColor: '#CE9178',
  theory: [
    {
      id: 'm6-t1',
      title: 'Цикл while — повторяй, пока верно!',
      summary: 'Когда мы не знаем заранее, сколько шагов понадобится.',
      content: [
        'Цикл `for` хорош, когда мы точно знаем число повторений. А если мы хотим сказать: «Копи монеты, **пока** не наберётся 100»? Тогда нужен цикл **`while`** («пока»)!',
        'Цикл `while условие:` будет крутиться снова и снова, пока условие остаётся правдой (`True`).',
        'Очень важно внутри `while` **изменять** переменную условия! Иначе цикл станет бесконечным и никогда не остановится.',
      ],
      cheatSheet: [
        { code: 'while n < 5:', meaning: 'Крутится, пока n меньше 5' },
        { code: 'n += 1', meaning: 'Обязательно меняем n, чтобы выйти из цикла' },
      ],
      example: {
        title: 'Зарядка робота',
        code: 'battery = 20\nwhile battery < 100:\n    battery += 20\n    print("Заряд:", battery, "%")\nprint("Робот заряжен!")',
      },
    },
    {
      id: 'm6-t2',
      title: 'Команды управления: break и continue',
      summary: 'Экстренная остановка цикла и пропуск одного шага.',
      content: [
        '`break` — это «стоп-кран» для цикла. Как только Python видит `break`, он немедленно выходит из цикла, даже если условие ещё верно!',
        '`continue` — это «пропусти этот шаг». Цикл не останавливается, а просто переходит сразу к следующему повторению.',
      ],
      cheatSheet: [
        { code: 'break', meaning: 'Немедленно выйти из цикла' },
        { code: 'continue', meaning: 'Пропустить остаток этого шага и перейти к следующему' },
      ],
      example: {
        title: 'Пропускаем число 3',
        code: 'for i in range(1, 6):\n    if i == 3:\n        continue\n    print(i)',
      },
    },
  ],
  quizzes: [
    {
      id: 'm6-q1',
      moduleId: 'm6',
      question: 'Как переводится команда while с английского?',
      options: ['Если', 'Для', 'Пока', 'Стоп'],
      correctIndex: 2,
      explanation: 'while означает «пока»: цикл работает, пока условие истинно.',
      category: 'logic',
      xp: 15,
    },
    {
      id: 'm6-q2',
      moduleId: 'm6',
      question: 'Что случится, если забыть менять переменную внутри цикла while?',
      options: [
        'Цикл выполнится 1 раз',
        'Получится бесконечный цикл',
        'Python сам прибавит 1',
        'Ничего не произойдёт',
      ],
      correctIndex: 1,
      explanation: 'Если условие всегда остаётся True, цикл будет повторяться бесконечно!',
      category: 'logic',
      xp: 15,
    },
    {
      id: 'm6-q3',
      moduleId: 'm6',
      question: 'Какая команда немедленно останавливает цикл?',
      options: ['stop', 'exit', 'break', 'continue'],
      correctIndex: 2,
      explanation: 'Команда break мгновенно прерывает выполнение цикла.',
      category: 'logic',
      xp: 15,
    },
    {
      id: 'm6-q4',
      moduleId: 'm6',
      question: 'Сколько раз сработает этот цикл?',
      codeSnippet: 'x = 1\nwhile x < 4:\n    print(x)\n    x += 1',
      options: ['2 раза', '3 раза', '4 раза', 'Бесконечно'],
      correctIndex: 1,
      explanation: 'x принимает значения 1, 2, 3. Когда x становится 4, условие x < 4 ложно — цикл завершается.',
      category: 'math',
      xp: 15,
    },
    {
      id: 'm6-q5',
      moduleId: 'm6',
      question: 'Что делает команда continue?',
      options: [
        'Закрывает программу',
        'Пропускает текущий шаг и переходит к следующему',
        'Умножает число на 2',
        'Повторяет программу с самого начала',
      ],
      correctIndex: 1,
      explanation: 'continue пропускает оставшиеся строки на текущем шаге цикла.',
      category: 'logic',
      xp: 15,
    },
    {
      id: 'm6-q6',
      moduleId: 'm6',
      question: 'Что выведет этот код?',
      codeSnippet: 'n = 10\nwhile n > 0:\n    n -= 5\nprint(n)',
      options: ['10', '5', '0', '-5'],
      correctIndex: 2,
      explanation: 'Шаг 1: n=5. Шаг 2: n=0. Условие n > 0 ложно, выходим и печатаем 0.',
      category: 'math',
      xp: 15,
    },
  ],
  tasks: [
    {
      id: 'm6-task1',
      moduleId: 'm6',
      title: 'Копилка на велосипед',
      difficulty: 'easy',
      category: 'math',
      isMath: true,
      xp: 50,
      description:
        'В копилке `money = 0`, а велосипед стоит 100. Каждый день ты кладёшь по 25 монет (`money += 25`) и увеличиваешь счётчик `days += 1`. Используй `while money < 100:`, чтобы узнать, за сколько дней накопишь, и выведи `days`.',
      expectedOutputExample: '4',
      starterCode: 'money = 0\ndays = 0\n# Напиши цикл while\n',
      hints: ['while money < 100:', '    money += 25', '    days += 1'],
      testMode: 'python',
      testCode: `
assert days == 4, f'Нужно 4 дня, а у тебя {days}'
assert __stdout__ == '4', 'Выведи количество дней (4)'
`,
      solutionCode: 'money = 0\ndays = 0\nwhile money < 100:\n    money += 25\n    days += 1\nprint(days)',
    },
    {
      id: 'm6-task2',
      moduleId: 'm6',
      title: 'Размножение бактерий',
      difficulty: 'medium',
      category: 'math',
      isMath: true,
      xp: 55,
      description:
        'В пробирке `bacteria = 1`. Каждый час их количество удваивается (`bacteria *= 2`). Удваивай их в цикле `while`, пока `bacteria < 100`. Выведи итоговое число бактерий.',
      expectedOutputExample: '128',
      starterCode: 'bacteria = 1\n# Удваивай пока меньше 100\n',
      hints: ['while bacteria < 100:', '    bacteria *= 2', 'print(bacteria)'],
      testMode: 'python',
      testCode: `
assert bacteria == 128, f'Ожидалось 128, получено {bacteria}'
assert __stdout__ == '128', 'Выведи 128'
`,
      solutionCode: 'bacteria = 1\nwhile bacteria < 100:\n    bacteria *= 2\nprint(bacteria)',
    },
    {
      id: 'm6-task3',
      moduleId: 'm6',
      title: 'Слово без запретной буквы (без математики)',
      difficulty: 'medium',
      category: 'strings',
      isMath: false,
      xp: 55,
      description:
        'Дано слово `text = "программист"`. Пройди по его буквам в цикле и собери в строку `result` все буквы, КРОМЕ буквы `"р"` (используй `continue` или `if`). Выведи `result`.',
      expectedOutputExample: 'погаммист',
      starterCode: 'text = "программист"\nresult = ""\n# Собери слово без буквы "р"\n',
      hints: [
        'for ch in text:',
        '    if ch == "р": continue',
        '    result += ch',
      ],
      testMode: 'python',
      testCode: `
assert result == 'погаммист', f'Ожидалось "погаммист", а получилось "{result}"'
assert __stdout__ == 'погаммист', 'Выведи result'
`,
      solutionCode: 'text = "программист"\nresult = ""\nfor ch in text:\n    if ch == "р":\n        continue\n    result += ch\nprint(result)',
    },
    {
      id: 'm6-task4',
      moduleId: 'm6',
      title: 'Стоп на секретном символе (без математики)',
      difficulty: 'medium',
      category: 'games',
      isMath: false,
      xp: 55,
      description:
        'Дана строка `code = "КЛАД#БОМБА"`. Перебирай символы и добавляй их в `found`, но как только встретишь `"#"`, сразу останови цикл командой `break`! Выведи `found`.',
      expectedOutputExample: 'КЛАД',
      starterCode: 'code = "КЛАД#БОМБА"\nfound = ""\n# Останови цикл на символе #\n',
      hints: ['if ch == "#": break', 'found += ch'],
      testMode: 'python',
      testCode: `
assert found == 'КЛАД', f'Ожидалось "КЛАД", а у тебя "{found}"'
assert __stdout__ == 'КЛАД', 'Выведи found'
`,
      solutionCode: 'code = "КЛАД#БОМБА"\nfound = ""\nfor ch in code:\n    if ch == "#":\n        break\n    found += ch\nprint(found)',
    },
    {
      id: 'm6-task5',
      moduleId: 'm6',
      title: 'Делим пополам',
      difficulty: 'medium',
      category: 'math',
      isMath: true,
      xp: 60,
      description:
        'Дано число `n = 64`. Пока `n > 1`, дели его нацело на 2 (`n //= 2`) и считай количество делений в `steps`. Выведи `steps`.',
      expectedOutputExample: '6',
      starterCode: 'n = 64\nsteps = 0\n# Дели n нацело на 2 пока n > 1\n',
      hints: ['while n > 1:', '    n //= 2', '    steps += 1'],
      testMode: 'python',
      testCode: `
assert steps == 6, f'64 делится на 2 ровно 6 раз до 1, а у тебя {steps}'
assert __stdout__ == '6', 'Выведи 6'
`,
      solutionCode: 'n = 64\nsteps = 0\nwhile n > 1:\n    n //= 2\n    steps += 1\nprint(steps)',
    },
  ],
};
