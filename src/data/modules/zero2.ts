import { LearningModule } from '../../types';

export const zeroModule2: LearningModule = {
  id: 'z2',
  courseId: 'zero',
  number: 2,
  title: 'Переменные, циклы for и списки цветов',
  subtitle: 'Урок 2: оптимизация кода через for и range(), отступы, переменные в цикле и «Космическая спираль»',
  icon: 'loop',
  accentColor: '#C586C0',
  theory: [
    {
      id: 'z2-th1',
      title: 'Оптимизация кода: цикл for и range()',
      summary: 'Как сократить 8 одинаковых строк квадрата до 3 элегантных строк',
      content: [
        'В первом уроке мы рисовали квадрат за 8 строк, повторяя `forward` и `left` 4 раза. А если нужно повторить действие **100 раз**? Писать 200 строк вручную никто не будет!',
        'На помощь приходит **цикл `for`** и функция `range(n)`. Запись `for i in range(4):` говорит Python: «повтори следующие команды ровно 4 раза, а в переменную `i` по очереди клади числа `0, 1, 2, 3`».',
        'Цикл не только короче — с ним легко рисовать любую правильную фигуру из `n` сторон, просто поворачивая на угол `360 / n`!',
      ],
      cheatSheet: [
        { code: 'for i in range(4):', meaning: 'Повторить тело цикла 4 раза (i = 0, 1, 2, 3)' },
        { code: 'for i in range(100):', meaning: 'Повторить тело цикла 100 раз (от 0 до 99)' },
        { code: '360 / 6 → 60°', meaning: 'Угол поворота для шестиугольника' },
        { code: '144° (5 раз)', meaning: 'Угол поворота для 5-конечной звезды' },
      ],
      example: {
        title: 'Квадрат всего за 3 строки!',
        code: `import turtle

window = turtle.Screen()
window.bgcolor("black")
t = turtle.Turtle()
t.color("#00f5d4")
t.pensize(3)

for i in range(4):
    t.forward(100)
    t.left(90)

window.mainloop()`,
        explanation: 'Всего 3 строки цикла заменили 8 строк линейного кода!',
      },
      tip: 'Не забывай двоеточие `:` в самом конце строки `for i in range(4):`!',
    },
    {
      id: 'z2-th2',
      title: 'Важность отступов (табуляции) в Python',
      summary: 'Как Python понимает, какие команды находятся ВНУТРИ цикла, а какие — снаружи',
      content: [
        'В Python **отступы** (клавиша **Tab** или **4 пробела**) — это не украшение, а строгое правило языка!',
        'Все строки, сдвинутые вправо после `for ...:`, принадлежат циклу и выполняются много раз. Как только отступ заканчивается — строка выполняется уже **после** цикла, один раз.',
        'Если забыть отступ или сделать его разным на соседних строках, Python остановится и покажет ошибку `IndentationError`.',
      ],
      cheatSheet: [
        { code: '    t.forward(50)', meaning: '4 пробела (Tab) — команда ВНУТРИ цикла' },
        { code: 'window.mainloop()', meaning: 'Без отступа — выполняется ПОСЛЕ цикла' },
        { code: 'IndentationError', meaning: 'Ошибка отступов: проверь пробелы в начале строки!' },
      ],
      example: {
        title: 'Внутри цикла и после цикла',
        code: `import turtle

window = turtle.Screen()
window.bgcolor("black")
t = turtle.Turtle()
t.color("yellow")
t.pensize(2)

for i in range(6):
    t.forward(70)
    t.left(60)

# Без отступа — сработает 1 раз ПОСЛЕ шестиугольника:
t.color("red")
t.dot(18)
window.mainloop()`,
        explanation: 'Две строки с отступом повторились 6 раз, а красная точка без отступа поставилась 1 раз в конце.',
      },
      tip: 'На планшете нажимай кнопку `[Tab]` прямо над редактором кода — она мгновенно ставит ровный отступ!',
    },
    {
      id: 'z2-th3',
      title: 'Переменная как ячейка памяти и рост внутри цикла',
      summary: 'Как заставить шаг Черепашки увеличиваться на каждом витке спирали',
      content: [
        '**Переменная** — это подписанная коробочка (ячейка памяти компьютера), в которой хранится число или текст. Например: `step = 5`.',
        'Самая крутая суперсила переменных — их можно **динамически изменять прямо внутри цикла**!',
        'Строка `step = step + 4` читается так: «возьми старое значение из ячейки `step`, прибавь `4` и положи новый результат обратно в `step`».',
        'На 1-м шаге Черепашка проходит `5`, на 2-м — `9`, на 3-м — `13`, на 4-м — `17`... Так из простого квадрата рождается гипнотическая **спираль**!',
      ],
      cheatSheet: [
        { code: 'step = 5', meaning: 'Создать переменную step со значением 5' },
        { code: 'step = step + 4', meaning: 'Увеличить значение переменной step на 4' },
        { code: 't.forward(step)', meaning: 'Пройти вперёд на длину из переменной step' },
      ],
      example: {
        title: 'Квадратная спираль с растущим шагом',
        code: `import turtle

window = turtle.Screen()
window.bgcolor("black")
t = turtle.Turtle()
t.speed(0)
t.color("cyan")

step = 5
for i in range(40):
    t.forward(step)
    t.left(90)
    step = step + 5

window.mainloop()`,
        explanation: 'На каждом повторении переменная step становится на 5 больше — и линии расходятся в спираль!',
      },
      tip: 'Создавай переменную `step = 5` ДО цикла `for`, иначе на каждом шаге она будет сбрасываться обратно в 5!',
    },
    {
      id: 'z2-th4',
      title: 'Списки цветов и проект «Космическая спираль»',
      summary: 'Как перебирать цвета по кругу с помощью списка colors и остатка i % 4',
      content: [
        'Чтобы спираль переливалась неоновыми цветами, сложим 4 цвета в **список**: `colors = ["#ff007f", "#00f5d4", "#7b2cbf", "#ffee32"]` (или `["red", "blue", "green", "yellow"]`).',
        'Элементы списка нумеруются с нуля: `colors[0]`, `colors[1]`, `colors[2]`, `colors[3]`.',
        'А как выбрать цвет на 5-м, 17-м или 99-м шаге? Поможет **остаток от деления `%`**! Выражение `i % 4` всегда даёт `0, 1, 2, 3, 0, 1, 2, 3...` — и цвета бесконечно бегут по кругу!',
        'Запусти эталонный код «Космической спирали» ниже — посмотри, какая красота получится всего из 12 строк Python!',
      ],
      cheatSheet: [
        { code: 'colors = ["red", "blue", "green", "yellow"]', meaning: 'Список из 4 цветов' },
        { code: 'colors[0]', meaning: 'Первый цвет из списка ("red")' },
        { code: 'i % 4', meaning: 'Остаток от деления на 4: всегда 0, 1, 2 или 3' },
        { code: 'spiral.color(colors[i % 4])', meaning: 'Автоматическая смена цвета по кругу!' },
      ],
      example: {
        title: 'Эталон урока: «Космическая спираль»',
        code: `import turtle

window = turtle.Screen()
window.bgcolor("black")
spiral = turtle.Turtle()
spiral.speed(0)

colors = ["#ff007f", "#00f5d4", "#7b2cbf", "#ffee32"]
step = 5

for i in range(100):
    spiral.color(colors[i % 4])
    spiral.forward(step)
    spiral.left(45)
    step = step + 4

window.mainloop()`,
        explanation: '100 витков, поворот 45°, шаг растёт на +4, а 4 неоновых цвета переливаются по кругу через i % 4!',
      },
      tip: 'Попробуй поменять угол `45` на `59`, `91` или `121` — каждый угол создаёт совершенно новый космический узор!',
    },
  ],
  quizzes: [
    {
      id: 'z2-q1',
      moduleId: 'z2',
      question: 'Сколько раз выполнится тело цикла `for i in range(6):`?',
      options: ['6 раз', '5 раз', '7 раз', 'Бесконечно'],
      correctIndex: 0,
      explanation: '`range(6)` даёт 6 чисел: 0, 1, 2, 3, 4, 5 — цикл выполнится ровно 6 раз.',
      category: 'logic',
      xp: 15,
    },
    {
      id: 'z2-q2',
      moduleId: 'z2',
      question: 'Что обязательно должно стоять в конце строки `for i in range(4)`?',
      options: ['Двоеточие :', 'Точка с запятой ;', 'Точка .', 'Знак равно ='],
      correctIndex: 0,
      explanation: 'Заголовок цикла `for` в Python всегда заканчивается двоеточием `:`.',
      category: 'logic',
      xp: 15,
    },
    {
      id: 'z2-q3',
      moduleId: 'z2',
      question: 'Какая ошибка возникнет, если забыть отступ (пробелы) внутри цикла `for`?',
      options: ['IndentationError', 'ColorError', 'TurtleError', 'ZeroDivisionError'],
      correctIndex: 0,
      explanation: '`IndentationError` — ошибка отступа (табуляции). Внутри цикла нужен отступ в 4 пробела (Tab).',
      category: 'logic',
      xp: 15,
    },
    {
      id: 'z2-q4',
      moduleId: 'z2',
      question: 'Чему будет равна переменная `step` после 3 шагов цикла, если сначала `step = 5`, а внутри цикла `step = step + 4`?',
      options: ['17', '9', '13', '21'],
      correctIndex: 0,
      explanation: 'Старт 5 → шаг 1: 9 → шаг 2: 13 → шаг 3: 17!',
      category: 'math',
      xp: 20,
    },
    {
      id: 'z2-q5',
      moduleId: 'z2',
      question: 'Дан список `colors = ["red", "blue", "green", "yellow"]`. Что вернёт `colors[0]`?',
      options: ['"red"', '"blue"', '"yellow"', 'Ошибку'],
      correctIndex: 0,
      explanation: 'Нумерация списков в Python всегда начинается с нуля: индекс 0 — первый элемент `"red"`.',
      category: 'strings',
      xp: 15,
    },
    {
      id: 'z2-q6',
      moduleId: 'z2',
      question: 'Чему равен остаток от деления `6 % 4`?',
      options: ['2', '1', '0', '4'],
      correctIndex: 0,
      explanation: '6 делится на 4 один раз (4), остаётся 6 - 4 = 2. Значит `colors[6 % 4]` — это `colors[2]` ("green").',
      category: 'math',
      xp: 20,
    },
    {
      id: 'z2-q7',
      moduleId: 'z2',
      question: 'На какой угол поворачивают Черепашку в цикле `for i in range(6):`, чтобы нарисовать правильный шестиугольник?',
      options: ['60°', '90°', '120°', '45°'],
      correctIndex: 0,
      explanation: '360 / 6 = 60°. Шесть поворотов по 60° замыкают правильный шестиугольник.',
      category: 'math',
      xp: 15,
    },
    {
      id: 'z2-q8',
      moduleId: 'z2',
      question: 'Что случится, если написать `step = 5` ВНУТРИ цикла `for i in range(50):`?',
      options: [
        'Шаг не будет расти — каждый раз будет сбрасываться в 5',
        'Спираль станет в 2 раза больше',
        'Python удалит переменную',
        'Черепашка ускорится',
      ],
      correctIndex: 0,
      explanation: 'Начальное значение `step = 5` всегда задают ДО цикла, а внутри только увеличивают (`step = step + 4`).',
      category: 'logic',
      xp: 20,
    },
    {
      id: 'z2-q9',
      moduleId: 'z2',
      question: 'Что делает команда `spiral.speed(0)`?',
      options: [
        'Включает самую быструю скорость рисования',
        'Останавливает Черепашку полностью',
        'Делает Черепашку самой медленной',
        'Стирает рисунок',
      ],
      correctIndex: 0,
      explanation: 'В модуле `turtle` число `0` — особый код для мгновенной максимальной скорости!',
      category: 'art',
      xp: 15,
    },
    {
      id: 'z2-q10',
      moduleId: 'z2',
      question: 'Какую фигуру нарисует цикл:\n`for i in range(8): t.forward(50); t.left(45)`?',
      options: ['Правильный восьмиугольник', 'Квадрат', 'Звезду', 'Треугольник'],
      correctIndex: 0,
      explanation: '8 сторон и поворот 45° (8 × 45° = 360°) образуют правильный восьмиугольник!',
      category: 'math',
      xp: 15,
    },
    {
      id: 'z2-q11',
      moduleId: 'z2',
      question: 'Если в списке `colors` лежит 5 цветов, какое выражение переберёт их по кругу без ошибки?',
      options: ['colors[i % 5]', 'colors[i % 4]', 'colors[i + 5]', 'colors[5]'],
      correctIndex: 0,
      explanation: 'Чтобы не выйти за границы списка из 5 элементов, берём остаток от деления на 5: `i % 5` (индексы 0..4).',
      category: 'math',
      xp: 20,
    },
    {
      id: 'z2-q12',
      moduleId: 'z2',
      question: 'Какой угол поворота нужен в цикле `for i in range(5):`, чтобы получилась пятиконечная звезда?',
      options: ['144°', '72°', '90°', '60°'],
      correctIndex: 0,
      explanation: 'Для 5-конечной звезды Черепашка делает два полных оборота (720°) за 5 шагов: 720 / 5 = 144°!',
      category: 'math',
      xp: 20,
    },
  ],
  tasks: [
    {
      id: 'z2-t1',
      moduleId: 'z2',
      title: 'Квадрат за 3 строки',
      difficulty: 'easy',
      category: 'art',
      isMath: true,
      xp: 35,
      runtime: 'turtle',
      description:
        'Оптимизируй рисование квадрата! Нарисуй квадрат со стороной 100 пикселей, обязательно используя цикл `for i in range(4):`.',
      expectedOutputExample: 'Ровный квадрат, нарисованный с помощью цикла for.',
      starterCode: `import turtle

window = turtle.Screen()
window.bgcolor("black")
t = turtle.Turtle()
t.color("#00f5d4")
t.pensize(3)

# Напиши цикл for для квадрата!
`,
      hints: [
        'Напиши `for i in range(4):`, а на следующих двух строках с отступом 4 пробела — `t.forward(100)` и `t.left(90)`.',
      ],
      testMode: 'python',
      testCode: `assert 'for ' in __source__, 'Обязательно используй цикл for!'
assert len(__turtle__.segments) >= 4, 'У квадрата должно быть 4 стороны!'
minx, miny, maxx, maxy = __turtle__.bbox()
w, h = maxx - minx, maxy - miny
assert w >= 80 and h >= 80 and abs(w - h) <= 15, 'Должен получиться ровный квадрат со стороной около 100px!'`,
      solutionCode: `import turtle

window = turtle.Screen()
window.bgcolor("black")
t = turtle.Turtle()
t.color("#00f5d4")
t.pensize(3)

for i in range(4):
    t.forward(100)
    t.left(90)

window.mainloop()`,
    },
    {
      id: 'z2-t2',
      moduleId: 'z2',
      title: 'Правильный шестиугольник',
      difficulty: 'easy',
      category: 'math',
      isMath: true,
      xp: 40,
      runtime: 'turtle',
      description:
        'Используй цикл `for i in range(6):` и нарисуй закрашенный правильный шестиугольник (соту пчелы) со стороной 70 пикселей. Подсказка: угол поворота `360 / 6 = 60°`.',
      expectedOutputExample: 'Закрашенный шестиугольник из 6 равных сторон.',
      starterCode: `import turtle

window = turtle.Screen()
window.bgcolor("#111122")
t = turtle.Turtle()
t.color("gold")
# Нарисуй и закрась шестиугольник в цикле for
`,
      hints: [
        'Поставь `t.begin_fill()` ДО цикла, а `t.end_fill()` ПОСЛЕ цикла (без отступа!).',
        'Внутри `for i in range(6):` напиши `t.forward(70)` и `t.left(60)`.',
      ],
      testMode: 'python',
      testCode: `assert 'for ' in __source__, 'Используй цикл for!'
assert len(__turtle__.segments) >= 6, 'У шестиугольника должно быть 6 сторон!'
assert len(__turtle__.polygons) >= 1, 'Закрась шестиугольник (begin_fill / end_fill)!'
assert len(__turtle__.unique_angles()) >= 3, 'Стороны должны поворачивать на 60°!'`,
      solutionCode: `import turtle

window = turtle.Screen()
window.bgcolor("#111122")
t = turtle.Turtle()
t.color("gold")
t.begin_fill()
for i in range(6):
    t.forward(70)
    t.left(60)
t.end_fill()
window.mainloop()`,
    },
    {
      id: 'z2-t3',
      moduleId: 'z2',
      title: 'Пунктирная разметка дороги',
      difficulty: 'easy',
      category: 'art',
      isMath: false,
      xp: 45,
      runtime: 'turtle',
      description:
        'Нарисуй пунктирную линию из **8 отдельных штрихов** (например, 20px рисуем → `penup()` → 15px пропускаем → `pendown()`) с помощью цикла `for`!',
      expectedOutputExample: 'Пунктирная линия из 8 ровных штрихов с промежутками.',
      starterCode: `import turtle

window = turtle.Screen()
window.bgcolor("#222222")
t = turtle.Turtle()
t.color("white")
t.pensize(4)
t.penup()
t.goto(-160, 0)
t.pendown()

# Нарисуй 8 штрихов в цикле for!
`,
      hints: [
        'Внутри `for i in range(8):` сначала `t.forward(20)`, потом `t.penup()`, `t.forward(15)`, `t.pendown()`.',
      ],
      testMode: 'python',
      testCode: `assert 'for ' in __source__, 'Используй цикл for!'
assert len(__turtle__.segments) >= 8, f'Нужно минимум 8 штрихов (сейчас {len(__turtle__.segments)})!'
assert __turtle__.pen_up_count >= 7, 'Поднимай перо между штрихами с помощью penup()!'`,
      solutionCode: `import turtle

window = turtle.Screen()
window.bgcolor("#222222")
t = turtle.Turtle()
t.color("white")
t.pensize(4)
t.penup()
t.goto(-160, 0)
t.pendown()

for i in range(8):
    t.forward(20)
    t.penup()
    t.forward(15)
    t.pendown()

window.mainloop()`,
    },
    {
      id: 'z2-t4',
      moduleId: 'z2',
      title: 'Лестница в небо',
      difficulty: 'medium',
      category: 'art',
      isMath: true,
      xp: 50,
      runtime: 'turtle',
      description:
        'Нарисуй в цикле `for` лестницу минимум из **6 ступенек** (подъём вверх на 20px → поворот направо 90° → шаг вправо на 25px → поворот налево 90°).',
      expectedOutputExample: 'Лестница из 6 ступенек, идущая вверх и вправо.',
      starterCode: `import turtle

window = turtle.Screen()
window.bgcolor("black")
t = turtle.Turtle()
t.color("orange")
t.pensize(3)
t.penup()
t.goto(-100, -80)
t.pendown()

# Нарисуй 6 ступенек в цикле for!
`,
      hints: [
        'Одна ступенька: `t.left(90); t.forward(20); t.right(90); t.forward(25)`.',
        'Оберни эту ступеньку в `for i in range(6):`!',
      ],
      testMode: 'python',
      testCode: `assert 'for ' in __source__, 'Используй цикл for!'
assert len(__turtle__.segments) >= 12, '6 ступенек = минимум 12 отрезков (подъём + шаг)!'
minx, miny, maxx, maxy = __turtle__.bbox()
assert (maxx - minx) >= 100 and (maxy - miny) >= 80, 'Лестница должна подниматься вверх и вправо!'`,
      solutionCode: `import turtle

window = turtle.Screen()
window.bgcolor("black")
t = turtle.Turtle()
t.color("orange")
t.pensize(3)
t.penup()
t.goto(-100, -80)
t.pendown()

for i in range(6):
    t.left(90)
    t.forward(20)
    t.right(90)
    t.forward(25)

window.mainloop()`,
    },
    {
      id: 'z2-t5',
      moduleId: 'z2',
      title: 'Пятиконечная звезда',
      difficulty: 'medium',
      category: 'math',
      isMath: true,
      xp: 55,
      runtime: 'turtle',
      description:
        'Нарисуй яркую пятиконечную звезду на чёрном фоне с помощью `for i in range(5):`, длины луча `120` и волшебного угла поворота `144°`!',
      expectedOutputExample: 'Ровная 5-конечная звезда на чёрном фоне.',
      starterCode: `import turtle

window = turtle.Screen()
window.bgcolor("black")
t = turtle.Turtle()
t.color("yellow")
t.pensize(3)

# Нарисуй 5-конечную звезду!
`,
      hints: [
        'Внутри `for i in range(5):` напиши `t.forward(120)` и `t.right(144)` (или `t.left(144)`).',
      ],
      testMode: 'python',
      testCode: `assert 'for ' in __source__, 'Используй цикл for!'
assert len(__turtle__.segments) >= 5, 'У звезды должно быть 5 лучей!'
assert len(__turtle__.unique_angles()) >= 5, 'Каждый из 5 отрезков звезды должен идти под своим углом (поворот 144°)!'`,
      solutionCode: `import turtle

window = turtle.Screen()
window.bgcolor("black")
t = turtle.Turtle()
t.color("yellow")
t.pensize(3)

for i in range(5):
    t.forward(120)
    t.right(144)

window.mainloop()`,
    },
    {
      id: 'z2-t6',
      moduleId: 'z2',
      title: 'Разноцветный квадрат со списком colors',
      difficulty: 'medium',
      category: 'art',
      isMath: false,
      xp: 55,
      runtime: 'turtle',
      description:
        'Создай список из 4 цветов `colors = ["red", "blue", "green", "yellow"]` и нарисуй в цикле `for i in range(4):` квадрат, у которого **каждая сторона своего цвета** (`t.color(colors[i])`)!',
      expectedOutputExample: 'Квадрат с 4 сторонами разных цветов.',
      starterCode: `import turtle

window = turtle.Screen()
window.bgcolor("black")
t = turtle.Turtle()
t.pensize(5)

colors = ["red", "blue", "green", "yellow"]
# Нарисуй квадрат, меняя цвет на каждом шаге цикла!
`,
      hints: [
        'Внутри `for i in range(4):` сначала ставь `t.color(colors[i])`, потом `t.forward(100)` и `t.left(90)`.',
      ],
      testMode: 'python',
      testCode: `assert 'for ' in __source__, 'Используй цикл for!'
assert len(__turtle__.segments) >= 4, 'Нарисуй 4 стороны квадрата!'
seg_colors = {s['color'].lower() for s in __turtle__.segments}
assert len(seg_colors) >= 4, f'Каждая из 4 сторон должна быть своего цвета (сейчас цветов: {len(seg_colors)})!'`,
      solutionCode: `import turtle

window = turtle.Screen()
window.bgcolor("black")
t = turtle.Turtle()
t.pensize(5)

colors = ["red", "blue", "green", "yellow"]
for i in range(4):
    t.color(colors[i])
    t.forward(100)
    t.left(90)

window.mainloop()`,
    },
    {
      id: 'z2-t7',
      moduleId: 'z2',
      title: 'Растущая квадратная спираль',
      difficulty: 'medium',
      category: 'math',
      isMath: true,
      xp: 65,
      runtime: 'turtle',
      description:
        'Создай переменную `step = 5` до цикла. В цикле `for i in range(40):` двигайся вперёд на `step`, поворачивай на `90°` и увеличивай `step = step + 5`!',
      expectedOutputExample: 'Большая квадратная спираль из 40 расходящихся отрезков.',
      starterCode: `import turtle

window = turtle.Screen()
window.bgcolor("black")
t = turtle.Turtle()
t.speed(0)
t.color("#00f5d4")

step = 5
# Напиши цикл на 40 повторений с увеличением step!
`,
      hints: [
        'Внутри `for i in range(40):` 3 строки: `t.forward(step)`, `t.left(90)`, `step = step + 5`.',
      ],
      testMode: 'python',
      testCode: `assert 'for ' in __source__, 'Используй цикл for!'
assert len(__turtle__.segments) >= 30, f'Нужно минимум 30 витков спирали (сейчас {len(__turtle__.segments)})!'
import math
first_len = math.hypot(__turtle__.segments[0]['x2'] - __turtle__.segments[0]['x1'], __turtle__.segments[0]['y2'] - __turtle__.segments[0]['y1'])
last_len = math.hypot(__turtle__.segments[-1]['x2'] - __turtle__.segments[-1]['x1'], __turtle__.segments[-1]['y2'] - __turtle__.segments[-1]['y1'])
assert last_len > first_len + 40, 'Шаг спирали должен увеличиваться на каждом витке (step = step + 5)!'`,
      solutionCode: `import turtle

window = turtle.Screen()
window.bgcolor("black")
t = turtle.Turtle()
t.speed(0)
t.color("#00f5d4")

step = 5
for i in range(40):
    t.forward(step)
    t.left(90)
    step = step + 5

window.mainloop()`,
    },
    {
      id: 'z2-t8',
      moduleId: 'z2',
      title: 'Неоновый цветок из квадратов',
      difficulty: 'medium',
      category: 'art',
      isMath: true,
      xp: 70,
      runtime: 'turtle',
      description:
        'Нарисуй красивый цветок (мандалу), повернув квадрат по кругу **12 раз**! После каждого квадрата поворачивай Черепашку на `30°` (`360 / 12 = 30`). Используй вложенный цикл `for`!',
      expectedOutputExample: 'Симметричный цветок из 12 повёрнутых квадратов.',
      starterCode: `import turtle

window = turtle.Screen()
window.bgcolor("black")
t = turtle.Turtle()
t.speed(0)
t.color("#ff007f")

# Внешний цикл на 12 лепестков, внутри — цикл на 4 стороны квадрата!
`,
      hints: [
        'Внешний цикл: `for j in range(12):`, внутри него `for i in range(4): t.forward(80); t.left(90)`, а потом `t.left(30)` (с одним отступом!).',
      ],
      testMode: 'python',
      testCode: `assert len(__turtle__.segments) >= 48, f'12 квадратов = 48 отрезков (сейчас {len(__turtle__.segments)})!'
assert len(__turtle__.unique_angles()) >= 6, 'Поворачивай Черепашку на 30° после каждого квадрата!'`,
      solutionCode: `import turtle

window = turtle.Screen()
window.bgcolor("black")
t = turtle.Turtle()
t.speed(0)
colors = ["#ff007f", "#00f5d4", "#ffee32"]

for j in range(12):
    t.color(colors[j % 3])
    for i in range(4):
        t.forward(80)
        t.left(90)
    t.left(30)

window.mainloop()`,
    },
    {
      id: 'z2-t9',
      moduleId: 'z2',
      title: 'Гипнотическая галактика (60+ витков) ★',
      difficulty: 'hard',
      isStarred: true,
      category: 'art',
      isMath: true,
      xp: 85,
      runtime: 'turtle',
      description:
        'Особая задача со звёздочкой!\nСоздай закрученную 6-угольную галактику на чёрном фоне: цикл минимум на **60 повторений**, список из **не менее 4 цветов** (`colors[i % len(colors)]`), шаг `step` растёт каждый раз, а угол поворота равен `59°` или `61°` (чтобы грани плавно закручивались!).',
      expectedOutputExample: 'Закрученная многоцветная 6-угольная галактика на чёрном фоне.',
      starterCode: `import turtle

window = turtle.Screen()
window.bgcolor("black")
t = turtle.Turtle()
t.speed(0)

# Сделай 60+ витков с 4+ цветами и углом 59°!
`,
      hints: [
        'Список из 6 цветов: `colors = ["red", "orange", "yellow", "lime", "cyan", "magenta"]`.',
        'На каждом шаге: `t.color(colors[i % 6])`, `t.forward(step)`, `t.left(59)`, `step = step + 2`.',
      ],
      testMode: 'python',
      testCode: `assert __turtle__.bg_color.lower() not in ('white', '#fff', '#ffffff', ''), 'Фон галактики должен быть тёмным!'
assert len(__turtle__.segments) >= 60, f'Нужно минимум 60 отрезков (сейчас {len(__turtle__.segments)})!'
seg_colors = {s['color'].lower() for s in __turtle__.segments}
assert len(seg_colors) >= 4, 'Используй минимум 4 разных цвета из списка!'
import math
l0 = math.hypot(__turtle__.segments[0]['x2'] - __turtle__.segments[0]['x1'], __turtle__.segments[0]['y2'] - __turtle__.segments[0]['y1'])
l1 = math.hypot(__turtle__.segments[-1]['x2'] - __turtle__.segments[-1]['x1'], __turtle__.segments[-1]['y2'] - __turtle__.segments[-1]['y1'])
assert l1 > l0 + 30, 'Увеличивай длину шага на каждом витке!'`,
      solutionCode: `import turtle

window = turtle.Screen()
window.bgcolor("black")
t = turtle.Turtle()
t.speed(0)
colors = ["red", "orange", "yellow", "lime", "cyan", "magenta"]
step = 5

for i in range(72):
    t.color(colors[i % 6])
    t.forward(step)
    t.left(59)
    step = step + 2

window.mainloop()`,
    },
    {
      id: 'z2-t10',
      moduleId: 'z2',
      title: 'Проект урока: «Космическая спираль» ★',
      difficulty: 'hard',
      isStarred: true,
      category: 'art',
      isMath: true,
      xp: 110,
      runtime: 'turtle',
      description:
        'Итоговый проект Урока 2!\nСоздай анимационный проект **«Космическая спираль»** на чёрном фоне:\n1. Создай окно с чёрным фоном `window.bgcolor("black")` и быструю Черепашку `speed(0)`.\n2. Задай список из 4 ярких/неоновых цветов (например `colors = ["#ff007f", "#00f5d4", "#7b2cbf", "#ffee32"]` или `["red", "blue", "green", "yellow"]`).\n3. Задай `step = 5` и напиши цикл на **100 повторений** (`for i in range(100):`), в котором на каждом витке меняется цвет (`colors[i % 4]`), Черепашка идёт на `step`, поворачивает на `45°`, а `step` увеличивается на `+4`!',
      expectedOutputExample: '100-витковая 4-цветная неоновая «Космическая спираль» на чёрном фоне!',
      starterCode: `import turtle

window = turtle.Screen()
window.bgcolor("black")
spiral = turtle.Turtle()
spiral.speed(0)

# Задай список colors, переменную step и цикл на 100 повторений!

window.mainloop()
`,
      hints: [
        'Список: `colors = ["#ff007f", "#00f5d4", "#7b2cbf", "#ffee32"]` (или 4 обычных цвета).',
        'Цикл: `for i in range(100):` и внутри 4 строки: `spiral.color(colors[i % 4])`, `spiral.forward(step)`, `spiral.left(45)`, `step = step + 4`.',
      ],
      testMode: 'python',
      testCode: `assert 'for ' in __source__, 'Используй цикл for!'
assert __turtle__.bg_color.lower() in ('black', '#000', '#000000', '#111', '#111122', '#0a0a1a', '#1a1a2e'), 'Задай чёрный (тёмный) фон для Космической спирали!'
assert len(__turtle__.segments) >= 100, f'В Космической спирали должно быть минимум 100 витков (сейчас {len(__turtle__.segments)})!'
seg_colors = {s['color'].lower() for s in __turtle__.segments}
assert len(seg_colors) >= 4, f'Спираль должна переливаться минимум по 4 цветам (сейчас {len(seg_colors)})!'
import math
l0 = math.hypot(__turtle__.segments[0]['x2'] - __turtle__.segments[0]['x1'], __turtle__.segments[0]['y2'] - __turtle__.segments[0]['y1'])
l99 = math.hypot(__turtle__.segments[-1]['x2'] - __turtle__.segments[-1]['x1'], __turtle__.segments[-1]['y2'] - __turtle__.segments[-1]['y1'])
assert l99 > l0 + 100, 'Переменная step должна увеличиваться на каждом витке (step = step + 4)!'`,
      solutionCode: `import turtle

window = turtle.Screen()
window.bgcolor("black")
spiral = turtle.Turtle()
spiral.speed(0)
colors = ["#ff007f", "#00f5d4", "#7b2cbf", "#ffee32"]
step = 5

for i in range(100):
    spiral.color(colors[i % 4])
    spiral.forward(step)
    spiral.left(45)
    step = step + 4

window.mainloop()`,
    },
  ],
  exam: {
    id: 'exam-z2',
    moduleId: 'z2',
    title: 'Контрольная работа №2 (Zero): Переменные и циклы for',
    description: 'Проверяем владение циклом for, range(), отступами, переменными в цикле и списками цветов!',
    durationMinutes: 25,
    xpReward: 200,
    questions: [
      {
        id: 'ez2-q1',
        moduleId: 'z2',
        question: 'Сколько раз сработает цикл `for i in range(10):`?',
        options: ['10 раз', '9 раз', '11 раз', '1 раз'],
        correctIndex: 0,
        explanation: '`range(10)` генерирует 10 чисел от 0 до 9.',
        category: 'logic',
        xp: 0,
      },
      {
        id: 'ez2-q2',
        moduleId: 'z2',
        question: 'Как называется ошибка, возникающая из-за неправильных пробелов в начале строки?',
        options: ['IndentationError', 'SyntaxLoopError', 'TabStopError', 'SpaceError'],
        correctIndex: 0,
        explanation: 'Ошибка отступов в Python называется `IndentationError`.',
        category: 'logic',
        xp: 0,
      },
      {
        id: 'ez2-q3',
        moduleId: 'z2',
        question: 'Дано `step = 10`. После двух повторений `step = step + 5` чему равно `step`?',
        options: ['20', '15', '25', '10'],
        correctIndex: 0,
        explanation: '10 + 5 = 15, затем 15 + 5 = 20.',
        category: 'math',
        xp: 0,
      },
      {
        id: 'ez2-q4',
        moduleId: 'z2',
        question: 'Какой угол нужен для правильного восьмиугольника (`for i in range(8):`)?',
        options: ['45°', '60°', '90°', '30°'],
        correctIndex: 0,
        explanation: '360 / 8 = 45°.',
        category: 'math',
        xp: 0,
      },
      {
        id: 'ez2-q5',
        moduleId: 'z2',
        question: 'Какой элемент списка `colors = ["red", "blue", "green", "yellow"]` вернёт `colors[3]`?',
        options: ['"yellow"', '"green"', '"blue"', 'Ошибку'],
        correctIndex: 0,
        explanation: 'Индексы: 0=red, 1=blue, 2=green, 3=yellow.',
        category: 'strings',
        xp: 0,
      },
      {
        id: 'ez2-q6',
        moduleId: 'z2',
        question: 'Чему равно `9 % 4`?',
        options: ['1', '2', '3', '0'],
        correctIndex: 0,
        explanation: '9 = 4×2 + 1, остаток равен 1.',
        category: 'math',
        xp: 0,
      },
      {
        id: 'ez2-q7',
        moduleId: 'z2',
        question: 'Зачем используют выражение `colors[i % 4]` внутри цикла `for i in range(100):`?',
        options: [
          'Чтобы 4 цвета повторялись по кругу без выхода за границы списка',
          'Чтобы ускорить Черепашку в 4 раза',
          'Чтобы нарисовать только 4 линии',
          'Чтобы смешать все 4 цвета в один',
        ],
        correctIndex: 0,
        explanation: '`i % 4` циклически даёт 0, 1, 2, 3, поэтому цвета безопасно чередуются все 100 шагов.',
        category: 'logic',
        xp: 0,
      },
      {
        id: 'ez2-q8',
        moduleId: 'z2',
        question: 'Какая команда ставит мгновенную скорость Черепашки?',
        options: ['t.speed(0)', 't.speed(1000)', 't.fast()', 't.turbo(1)'],
        correctIndex: 0,
        explanation: 'В turtle значение `0` означает максимальную (мгновенную) скорость.',
        category: 'art',
        xp: 0,
      },
    ],
    tasks: [
      {
        id: 'ez2-t1',
        moduleId: 'z2',
        title: 'Восьмиугольник циклом for',
        difficulty: 'easy',
        category: 'math',
        isMath: true,
        xp: 0,
        runtime: 'turtle',
        description: 'Нарисуй правильный восьмиугольник со стороной 50 пикселей, используя цикл `for` и угол `45°`.',
        expectedOutputExample: 'Правильный 8-угольник, нарисованный циклом for.',
        starterCode: `import turtle

t = turtle.Turtle()
t.color("cyan")
# Напиши цикл for для восьмиугольника
`,
        hints: [],
        testMode: 'python',
        testCode: `assert 'for ' in __source__, 'Используй цикл for!'
assert len(__turtle__.segments) >= 8, 'У восьмиугольника должно быть 8 сторон!'
assert len(__turtle__.unique_angles()) >= 4, 'Используй поворот 45°!'`,
        solutionCode: `import turtle
window = turtle.Screen()
window.bgcolor("black")
t = turtle.Turtle()
t.color("cyan")
for i in range(8):
    t.forward(50)
    t.left(45)
window.mainloop()`,
      },
      {
        id: 'ez2-t2',
        moduleId: 'z2',
        title: 'Радужный 6-угольник',
        difficulty: 'medium',
        category: 'art',
        isMath: false,
        xp: 0,
        runtime: 'turtle',
        description: 'Создай список минимум из 3 цветов и нарисуй циклом `for` шестиугольник, у которого стороны меняют цвет по кругу (`colors[i % 3]`).',
        expectedOutputExample: 'Шестиугольник со сторонами разных цветов.',
        starterCode: `import turtle

t = turtle.Turtle()
t.pensize(4)
# Список цветов + цикл for
`,
        hints: [],
        testMode: 'python',
        testCode: `assert 'for ' in __source__, 'Используй цикл for!'
assert len(__turtle__.segments) >= 6, 'Должно быть 6 сторон!'
assert len({s['color'].lower() for s in __turtle__.segments}) >= 3, 'Используй минимум 3 разных цвета!'`,
        solutionCode: `import turtle
t = turtle.Turtle()
t.pensize(4)
colors = ["red", "lime", "blue"]
for i in range(6):
    t.color(colors[i % 3])
    t.forward(65)
    t.left(60)`,
      },
      {
        id: 'ez2-t3',
        moduleId: 'z2',
        title: 'Цветная спираль на 50 шагов',
        difficulty: 'hard',
        category: 'art',
        isMath: true,
        xp: 0,
        runtime: 'turtle',
        description: 'Нарисуй на тёмном фоне цветную спираль минимум на 50 шагов (минимум 3 цвета, шаг растёт через переменную `step`).',
        expectedOutputExample: 'Многоцветная растущая спираль из 50+ отрезков на тёмном фоне.',
        starterCode: `import turtle

window = turtle.Screen()
window.bgcolor("black")
t = turtle.Turtle()
t.speed(0)
# Переменная step, список цветов и цикл на 50+ шагов
`,
        hints: [],
        testMode: 'python',
        testCode: `assert 'for ' in __source__, 'Используй цикл for!'
assert len(__turtle__.segments) >= 50, 'Нужно минимум 50 отрезков!'
assert len({s['color'].lower() for s in __turtle__.segments}) >= 3, 'Используй минимум 3 цвета!'
import math
l0 = math.hypot(__turtle__.segments[0]['x2'] - __turtle__.segments[0]['x1'], __turtle__.segments[0]['y2'] - __turtle__.segments[0]['y1'])
l1 = math.hypot(__turtle__.segments[-1]['x2'] - __turtle__.segments[-1]['x1'], __turtle__.segments[-1]['y2'] - __turtle__.segments[-1]['y1'])
assert l1 > l0 + 30, 'Шаг должен расти на каждом витке!'`,
        solutionCode: `import turtle
window = turtle.Screen()
window.bgcolor("black")
t = turtle.Turtle()
t.speed(0)
colors = ["#ff007f", "#00f5d4", "#ffee32", "#7b2cbf"]
step = 5
for i in range(60):
    t.color(colors[i % 4])
    t.forward(step)
    t.left(60)
    step = step + 3
window.mainloop()`,
      },
    ],
  },
};
