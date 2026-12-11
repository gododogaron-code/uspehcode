import { LearningModule } from '../../types';

export const zeroModule3: LearningModule = {
  id: 'z3',
  courseId: 'zero',
  number: 3,
  title: 'Функции, условия и управление с клавиатуры',
  subtitle: 'Урок 3: команды def, формы актёров, управление стрелочками onkey(), координаты и столкновения',
  icon: 'gamepad',
  accentColor: '#9CDCFE',
  theory: [
    {
      id: 'z3-th1',
      title: 'Свои команды: функции def в Turtle',
      summary: 'Учим Черепашку новым командам, чтобы не повторять один и тот же код',
      content: [
        'Представь, что в игре нужно нарисовать **5 стен** или **10 домиков**. Копировать один и тот же код 10 раз неудобно — для этого в Python создают **функции** через `def`.',
        'Функция — это твоя собственная мини-команда! Например, `def draw_square(size):` умеет рисовать квадрат любого размера `size`.',
        'Важно: само описание `def ...:` только *учит* компьютер новой команде, но ничего не рисует, пока ты её не **вызовешь** по имени, например `draw_square(80)`!',
      ],
      cheatSheet: [
        { code: 'def draw_square(size):', meaning: 'Объявить свою функцию с параметром size' },
        { code: 'draw_square(100)', meaning: 'Вызвать функцию — нарисовать квадрат 100×100' },
        { code: 'def draw_wall(x, y, w, h):', meaning: 'Функция с 4 параметрами для рисования стены' },
      ],
      example: {
        title: 'Функция рисования прямоугольной стены',
        code: `import turtle

window = turtle.Screen()
window.bgcolor("#111122")
pen = turtle.Turtle()
pen.hideturtle()
pen.speed(0)

def draw_wall(x, y, w, h):
    pen.penup()
    pen.goto(x, y)
    pen.pendown()
    pen.color("red")
    pen.begin_fill()
    for i in range(2):
        pen.forward(w)
        pen.left(90)
        pen.forward(h)
        pen.left(90)
    pen.end_fill()

draw_wall(-120, -40, 30, 140)
draw_wall(40, -100, 30, 140)
window.mainloop()`,
        explanation: 'Одна функция draw_wall() легко рисует сколько угодно красных стен в любых координатах!',
      },
      tip: 'Внутри `def` все строки обязательно пишутся с отступом 4 пробела (Tab), как в цикле `for`!',
    },
    {
      id: 'z3-th2',
      title: 'Актёры на сцене: shape, shapesize и несколько Черепашек',
      summary: 'Как превратить Черепашек в игрока, стены и зелёный портал',
      content: [
        'В одном окне `turtle` может жить сразу **несколько Черепашек**! Одна может быть **игроком** (`player = turtle.Turtle()`), другая — **зелёным порталом** (`portal = turtle.Turtle()`), третья — **художником стен** (`drawer = turtle.Turtle()`).',
        'Внешний вид каждой Черепашки меняется командой `shape()`: доступны `"turtle"`, `"circle"`, `"square"`, `"triangle"`, `"arrow"`.',
        'А размер актёра легко увеличить командой `shapesize(2, 2)` (в 2 раза крупнее!). Если вызвать `player.penup()`, игрок будет бегать по экрану как персонаж игры, **не оставляя следа**!',
      ],
      cheatSheet: [
        { code: 'player.shape("turtle")', meaning: 'Сделать актёра в виде Черепашки' },
        { code: 'portal.shape("circle")', meaning: 'Сделать круглый портал-цель' },
        { code: 'portal.shapesize(2, 2)', meaning: 'Увеличить фигуру в 2 раза' },
        { code: 'player.penup()', meaning: 'Отключить след — персонаж просто ходит!' },
      ],
      example: {
        title: 'Бирюзовая Черепашка и зелёный портал',
        code: `import turtle

window = turtle.Screen()
window.bgcolor("#0d1117")

player = turtle.Turtle()
player.shape("turtle")
player.color("#00f5d4")
player.shapesize(1.5, 1.5)
player.penup()
player.goto(-160, -100)

portal = turtle.Turtle()
portal.shape("circle")
portal.color("lime")
portal.shapesize(2, 2)
portal.penup()
portal.goto(160, 100)

window.mainloop()`,
        explanation: 'Две разные Черепашки на тёмной арене: бирюзовый игрок в левом нижнем углу и зелёный портал в правом верхнем!',
      },
      tip: 'Для игрового персонажа почти всегда вызывают `player.penup()` сразу после создания.',
    },
    {
      id: 'z3-th3',
      title: 'Управление с клавиатуры: window.listen() и onkey()',
      summary: 'Оживляем игру — учим Черепашку слушаться стрелочек на клавиатуре и планшете',
      content: [
        'Чтобы управлять Черепашкой с клавиатуры, нам понадобятся 3 шага:',
        '1) Написать функции движения, например `def move_up():`, `def move_down():`, `def move_left():`, `def move_right():`.',
        '2) Включить прослушивание клавиш командой `window.listen()`.',
        '3) Привязать клавиши к функциям командой `window.onkey(move_up, "Up")`, `"Down"`, `"Left"`, `"Right"`. **Обрати внимание**: имя функции `move_up` передаётся **БЕЗ круглых скобок**!',
      ],
      cheatSheet: [
        { code: 'window.listen()', meaning: 'Включить отслеживание нажатий клавиатуры' },
        { code: 'window.onkey(move_up, "Up")', meaning: 'Вызывать move_up при нажатии стрелки Вверх' },
        { code: 'player.setheading(90)', meaning: 'Повернуть нос Черепашки вверх (0→, 90↑, 180←, 270↓)' },
        { code: 'player.sety(player.ycor() + 20)', meaning: 'Сдвинуть Черепашку вверх на 20 пикселей' },
      ],
      example: {
        title: 'Интерактивное управление стрелочками (попробуй нажать кнопки!)',
        code: `import turtle

window = turtle.Screen()
window.bgcolor("#101820")

player = turtle.Turtle()
player.shape("turtle")
player.color("#00f5d4")
player.penup()

def go_up():
    player.setheading(90)
    player.sety(player.ycor() + 20)

def go_down():
    player.setheading(270)
    player.sety(player.ycor() - 20)

def go_left():
    player.setheading(180)
    player.setx(player.xcor() - 20)

def go_right():
    player.setheading(0)
    player.setx(player.xcor() + 20)

window.listen()
window.onkey(go_up, "Up")
window.onkey(go_down, "Down")
window.onkey(go_left, "Left")
window.onkey(go_right, "Right")
window.mainloop()`,
        explanation: 'Запусти пример и покликай стрелочки под холстом (или на клавиатуре) — Черепашка реально слушается команд!',
      },
      tip: 'Никогда не пиши скобки внутри `onkey`: правильно `window.onkey(go_up, "Up")`, а `go_up()` вызовет функцию сразу и сломает управление!',
    },
    {
      id: 'z3-th4',
      title: 'Условия if, координаты и проверка касания distance()',
      summary: 'Как Черепашка узнаёт, что дошла до края экрана, стены или зелёного портала',
      content: [
        'Узнать текущие координаты игрока можно командами `player.xcor()` и `player.ycor()`.',
        'С помощью условия **`if`** мы можем проверять границы: например, `if player.xcor() > 220: player.setx(220)` не даст Черепашке убежать за правый край экрана!',
        'А чтобы проверить, дошёл ли игрок до портала или ловушки, в `turtle` есть супер-удобный метод **`player.distance(portal)`** — он возвращает расстояние в пикселях между двумя объектами. Если `player.distance(portal) < 30:` — игрок коснулся цели!',
      ],
      cheatSheet: [
        { code: 'player.xcor() / player.ycor()', meaning: 'Текущие координаты X и Y игрока' },
        { code: 'if player.xcor() > 220:', meaning: 'Проверить, не вышел ли игрок за правую границу' },
        { code: 'player.distance(portal)', meaning: 'Расстояние в пикселях от player до portal' },
        { code: 'if player.distance(portal) < 30:', meaning: 'Если игрок дотронулся до портала!' },
      ],
      example: {
        title: 'Проверка касания портала',
        code: `import turtle

window = turtle.Screen()
window.bgcolor("#111122")

portal = turtle.Turtle()
portal.shape("circle")
portal.color("lime")
portal.shapesize(2, 2)
portal.penup()
portal.goto(80, 0)

player = turtle.Turtle()
player.shape("turtle")
player.color("#00f5d4")
player.penup()

def step_right():
    player.forward(20)
    if player.distance(portal) < 30:
        window.bgcolor("darkgreen")
        player.write("ПОБЕДА!", align="center", font=("Arial", 20, "bold"))

window.listen()
window.onkey(step_right, "Right")
window.mainloop()`,
        explanation: 'Нажми кнопку ▶ 4 раза — как только Черепашка подойдёт к порталу ближе 30 пикселей, фон станет зелёным и появится «ПОБЕДА!»',
      },
      tip: 'Для проверки касания с круглым объектом используй `distance() < 30`, а с прямоугольной стеной — проверку `x1 <= px <= x2 and y1 <= py <= y2`!',
    },
  ],
  quizzes: [
    {
      id: 'z3-q1',
      moduleId: 'z3',
      question: 'С какого ключевого слова начинается создание своей функции в Python?',
      options: ['def', 'func', 'make', 'create'],
      correctIndex: 0,
      explanation: 'Ключевое слово `def` (от define) объявляет новую функцию.',
      category: 'logic',
      xp: 15,
    },
    {
      id: 'z3-q2',
      moduleId: 'z3',
      question: 'Какая запись правильно привязывает функцию `move_up` к стрелке «Вверх»?',
      options: [
        'window.onkey(move_up, "Up")',
        'window.onkey(move_up(), "Up")',
        'window.onkey("Up", move_up)',
        'player.onkey(move_up, "Up")',
      ],
      correctIndex: 0,
      explanation: 'Сначала передаётся имя функции БЕЗ скобок, потом название клавиши `"Up"`.',
      category: 'games',
      xp: 20,
    },
    {
      id: 'z3-q3',
      moduleId: 'z3',
      question: 'Какую команду нужно обязательно вызвать, чтобы окно начало реагировать на клавиши?',
      options: ['window.listen()', 'window.hear()', 'window.keys()', 'player.listen()'],
      correctIndex: 0,
      explanation: '`window.listen()` переводит фокус на окно экрана, чтобы оно принимало нажатия клавиш.',
      category: 'games',
      xp: 15,
    },
    {
      id: 'z3-q4',
      moduleId: 'z3',
      question: 'Что возвращает команда `player.xcor()`?',
      options: [
        'Текущую координату X Черепашки',
        'Угол поворота Черепашки',
        'Цвет Черепашки',
        'Скорость Черепашки',
      ],
      correctIndex: 0,
      explanation: '`xcor()` возвращает горизонтальную координату X, а `ycor()` — вертикальную координату Y.',
      category: 'math',
      xp: 15,
    },
    {
      id: 'z3-q5',
      moduleId: 'z3',
      question: 'Что нужно вызвать у `player`, чтобы он превратился из стрелочки в настоящую Черепашку?',
      options: ['player.shape("turtle")', 'player.form("turtle")', 'player.skin("turtle")', 'player.type("turtle")'],
      correctIndex: 0,
      explanation: 'Метод `shape("turtle")` меняет внешний вид актёра на Черепашку.',
      category: 'art',
      xp: 15,
    },
    {
      id: 'z3-q6',
      moduleId: 'z3',
      question: 'Какому направлению соответствует угол `player.setheading(90)`?',
      options: ['Вверх', 'Вправо', 'Влево', 'Вниз'],
      correctIndex: 0,
      explanation: '0° — вправо, 90° — вверх, 180° — влево, 270° — вниз.',
      category: 'math',
      xp: 15,
    },
    {
      id: 'z3-q7',
      moduleId: 'z3',
      question: 'Что вычисляет метод `player.distance(portal)`?',
      options: [
        'Расстояние в пикселях между игроком и порталом',
        'Разницу цветов игрока и портала',
        'Время пути до портала',
        'Количество шагов с начала игры',
      ],
      correctIndex: 0,
      explanation: '`distance()` мгновенно считает точное расстояние по прямой между двумя объектами.',
      category: 'games',
      xp: 15,
    },
    {
      id: 'z3-q8',
      moduleId: 'z3',
      question: 'Почему в игре «Побег из Лабиринта» у игрока вызывают `player.penup()`?',
      options: [
        'Чтобы персонаж ходил по лабиринту, не рисуя за собой линий',
        'Чтобы персонаж мог проходить сквозь стены',
        'Чтобы спрятать персонажа',
        'Чтобы выключить клавиатуру',
      ],
      correctIndex: 0,
      explanation: 'С поднятым пером Черепашка свободно перемещается как игровой спрайт без следа.',
      category: 'games',
      xp: 15,
    },
    {
      id: 'z3-q9',
      moduleId: 'z3',
      question: 'Как сдвинуть Черепашку влево на 20 пикселей через `setx`?',
      options: [
        'player.setx(player.xcor() - 20)',
        'player.setx(player.xcor() + 20)',
        'player.setx(-20)',
        'player.sety(player.ycor() - 20)',
      ],
      correctIndex: 0,
      explanation: 'Движение влево уменьшает X на 20: `player.xcor() - 20`.',
      category: 'math',
      xp: 20,
    },
    {
      id: 'z3-q10',
      moduleId: 'z3',
      question: 'Что делает команда `portal.shapesize(2, 2)`?',
      options: [
        'Увеличивает размер фигуры портала в 2 раза',
        'Переносит портал в точку (2, 2)',
        'Рисует 2 портала',
        'Меняет скорость портала на 2',
      ],
      correctIndex: 0,
      explanation: '`shapesize(stretch_wid, stretch_len)` масштабирует ширину и длину формы актёра.',
      category: 'art',
      xp: 15,
    },
    {
      id: 'z3-q11',
      moduleId: 'z3',
      question: 'Что произойдёт, если объявить функцию `def go(): ...`, но ни разу её не вызвать и не привязать к `onkey`?',
      options: [
        'Код внутри функции ни разу не выполнится',
        'Код выполнится 1 раз автоматически',
        'Возникнет ошибка SyntaxError',
        'Черепашка исчезнет',
      ],
      correctIndex: 0,
      explanation: 'Объявление `def` только сохраняет инструкцию в памяти; она работает только при вызове.',
      category: 'logic',
      xp: 15,
    },
    {
      id: 'z3-q12',
      moduleId: 'z3',
      question: 'Как написать текст `"ПОБЕДА!"` прямо на экране Черепашки?',
      options: [
        't.write("ПОБЕДА!", align="center", font=("Arial", 24, "bold"))',
        't.print("ПОБЕДА!")',
        'window.text("ПОБЕДА!")',
        't.draw_text("ПОБЕДА!")',
      ],
      correctIndex: 0,
      explanation: 'Для вывода текста прямо на холст в `turtle` используется метод `.write(...)`.',
      category: 'art',
      xp: 15,
    },
  ],
  tasks: [
    {
      id: 'z3-t1',
      moduleId: 'z3',
      title: 'Своя функция draw_square(size)',
      difficulty: 'easy',
      category: 'logic',
      isMath: true,
      xp: 45,
      runtime: 'turtle',
      description:
        'Напиши функцию `draw_square(size)`, которая рисует квадрат со стороной `size`. Вызови её минимум **2 раза** с разными размерами (например, `draw_square(60)` и `draw_square(120)`), чтобы получились два квадрата!',
      expectedOutputExample: 'Два квадрата разного размера, нарисованные одной функцией draw_square(size).',
      starterCode: `import turtle

window = turtle.Screen()
window.bgcolor("black")
t = turtle.Turtle()
t.color("#00f5d4")
t.pensize(3)

def draw_square(size):
    # Напиши цикл рисования квадрата со стороной size
    pass

# Вызови draw_square дважды с разными размерами!
`,
      hints: [
        'Внутри `draw_square(size)` напиши `for i in range(4): t.forward(size); t.left(90)`.',
        'После функции вызови `draw_square(60)` и `draw_square(120)`.',
      ],
      testMode: 'python',
      testCode: `assert 'def draw_square' in __source__, 'Обязательно создай функцию def draw_square(size):!'
assert callable(draw_square), 'draw_square должна быть функцией!'
assert len(__turtle__.segments) >= 8, f'Вызови draw_square минимум 2 раза (2 квадрата = 8 отрезков, сейчас {len(__turtle__.segments)})!'`,
      solutionCode: `import turtle

window = turtle.Screen()
window.bgcolor("black")
t = turtle.Turtle()
t.color("#00f5d4")
t.pensize(3)

def draw_square(size):
    for i in range(4):
        t.forward(size)
        t.left(90)

draw_square(60)
draw_square(120)
window.mainloop()`,
    },
    {
      id: 'z3-t2',
      moduleId: 'z3',
      title: 'Функция строительства красных стен',
      difficulty: 'easy',
      category: 'games',
      isMath: true,
      xp: 55,
      runtime: 'turtle',
      description:
        'Подготовка к игре «Побег из Лабиринта»! Напиши функцию `draw_wall(x, y, w, h)`, которая перелетает с `penup()` в `(x, y)` и рисует **закрашенный красный прямоугольник** шириной `w` и высотой `h`. Построй минимум **2 стены** в разных местах экрана!',
      expectedOutputExample: 'Две закрашенные красные прямоугольные стены на тёмном экране.',
      starterCode: `import turtle

window = turtle.Screen()
window.bgcolor("#111122")
pen = turtle.Turtle()
pen.hideturtle()
pen.speed(0)

def draw_wall(x, y, w, h):
    # Перелети в (x, y) и нарисуй закрашенный красный прямоугольник w x h
    pass

# Построй 2 стены вызовами draw_wall(...)!
`,
      hints: [
        'Внутри: `pen.penup(); pen.goto(x, y); pen.pendown(); pen.color("red"); pen.begin_fill()`.',
        'Цикл `for i in range(2): pen.forward(w); pen.left(90); pen.forward(h); pen.left(90)`, затем `pen.end_fill()`.',
      ],
      testMode: 'python',
      testCode: `assert 'def draw_wall' in __source__, 'Создай функцию def draw_wall(x, y, w, h):!'
assert len(__turtle__.polygons) >= 2, 'Вызови draw_wall минимум 2 раза, чтобы появилось 2 закрашенные стены!'
assert any('red' in p['fillColor'].lower() or p['fillColor'].lower().startswith('#f') or p['fillColor'].lower().startswith('#e') for p in __turtle__.polygons), 'Стены должны быть красными!'`,
      solutionCode: `import turtle

window = turtle.Screen()
window.bgcolor("#111122")
pen = turtle.Turtle()
pen.hideturtle()
pen.speed(0)

def draw_wall(x, y, w, h):
    pen.penup()
    pen.goto(x, y)
    pen.pendown()
    pen.color("red")
    pen.begin_fill()
    for i in range(2):
        pen.forward(w)
        pen.left(90)
        pen.forward(h)
        pen.left(90)
    pen.end_fill()

draw_wall(-120, -60, 30, 140)
draw_wall(40, -100, 30, 150)
window.mainloop()`,
    },
    {
      id: 'z3-t3',
      moduleId: 'z3',
      title: 'Два актёра: Игрок и Зелёный Портал',
      difficulty: 'easy',
      category: 'games',
      isMath: false,
      xp: 50,
      runtime: 'turtle',
      description:
        'Создай на тёмном экране двух видимых актёров (с поднятым пером `penup()`):\n1. `player` — бирюзовая (`"#00f5d4"` или `"cyan"` / `"turquoise"`) Черепашка (`shape("turtle")`) в левой половине экрана (`x < -50`).\n2. `portal` — зелёный (`"lime"` или `"green"`) круг (`shape("circle")`) в правой половине экрана (`x > 50`).',
      expectedOutputExample: 'Тёмная арена: слева бирюзовая Черепашка, справа зелёный круг-портал.',
      starterCode: `import turtle

window = turtle.Screen()
window.bgcolor("#111122")

# Создай player (turtle слева) и portal (circle справа)!
`,
      hints: [
        'Для игрока: `player = turtle.Turtle(); player.shape("turtle"); player.color("#00f5d4"); player.penup(); player.goto(-160, 0)`.',
        'Для портала: `portal = turtle.Turtle(); portal.shape("circle"); portal.color("lime"); portal.shapesize(2, 2); portal.penup(); portal.goto(160, 0)`.',
      ],
      testMode: 'python',
      testCode: `assert len(__turtle__.turtles) >= 2, 'Создай 2 отдельные Черепашки: игрока и портал!'
shapes = [t._shape for t in __turtle__.turtles]
assert 'turtle' in shapes, 'У игрока должна быть форма shape("turtle")!'
assert 'circle' in shapes, 'У портала должна быть форма shape("circle")!'
xs = [t._x for t in __turtle__.turtles]
assert min(xs) < -40 and max(xs) > 40, 'Поставь игрока слева (x < -50), а портал справа (x > 50)!'`,
      solutionCode: `import turtle

window = turtle.Screen()
window.bgcolor("#111122")

player = turtle.Turtle()
player.shape("turtle")
player.color("#00f5d4")
player.shapesize(1.4, 1.4)
player.penup()
player.goto(-160, 0)

portal = turtle.Turtle()
portal.shape("circle")
portal.color("lime")
portal.shapesize(2, 2)
portal.penup()
portal.goto(160, 0)

window.mainloop()`,
    },
    {
      id: 'z3-t4',
      moduleId: 'z3',
      title: 'Движение по стрелке «Вправо»',
      difficulty: 'medium',
      category: 'games',
      isMath: false,
      xp: 55,
      runtime: 'turtle',
      description:
        'Сделай так, чтобы при нажатии клавиши `"Right"` Черепашка `player` сдвигалась вправо на 20 пикселей! Не забудь `window.listen()` и `window.onkey(func, "Right")`. После запуска проверь движение кнопкой ▶ под холстом!',
      expectedOutputExample: 'При нажатии стрелки «Вправо» Черепашка двигается вправо!',
      starterCode: `import turtle

window = turtle.Screen()
window.bgcolor("#111122")
player = turtle.Turtle()
player.shape("turtle")
player.color("#00f5d4")
player.penup()

# Напиши функцию move_right() и привяжи её к клавише "Right"!
`,
      hints: [
        'Функция: `def move_right(): player.setx(player.xcor() + 20)`.',
        'Привязка: `window.listen()` и `window.onkey(move_right, "Right")` (без скобок!).',
      ],
      testMode: 'python',
      testCode: `assert 'Right' in __turtle__.key_bindings, 'Привяжи функцию к клавише "Right" через window.onkey(..., "Right")!'
p = __turtle__.turtles[0]
x0 = p._x
__turtle__.press_key('Right')
assert p._x > x0 + 5, 'После нажатия "Right" координата X Черепашки должна увеличиться!'`,
      solutionCode: `import turtle

window = turtle.Screen()
window.bgcolor("#111122")
player = turtle.Turtle()
player.shape("turtle")
player.color("#00f5d4")
player.penup()

def move_right():
    player.setheading(0)
    player.setx(player.xcor() + 20)

window.listen()
window.onkey(move_right, "Right")
window.mainloop()`,
    },
    {
      id: 'z3-t5',
      moduleId: 'z3',
      title: 'Полное управление на 4 стрелки',
      difficulty: 'medium',
      category: 'games',
      isMath: false,
      xp: 70,
      runtime: 'turtle',
      description:
        'Сделай полноценное управление Черепашкой на все 4 стрелки клавиатуры: `"Up"`, `"Down"`, `"Left"`, `"Right"`! Каждое нажатие должно двигать Черепашку в нужную сторону (на 15–25 пикселей). Автотест сам нажмёт все 4 стрелки и проверит координаты!',
      expectedOutputExample: 'Черепашка слушается всех 4 стрелок ▲ ▼ ◀ ▶!',
      starterCode: `import turtle

window = turtle.Screen()
window.bgcolor("#101820")
player = turtle.Turtle()
player.shape("turtle")
player.color("#00f5d4")
player.penup()

# Создай 4 функции и привяжи "Up", "Down", "Left", "Right"!
`,
      hints: [
        'Вверх: `player.sety(player.ycor() + 20)`, Вниз: `- 20`, Вправо: `setx(xcor() + 20)`, Влево: `- 20`.',
        'Не забудь `window.listen()` и 4 вызова `window.onkey(...)`.',
      ],
      testMode: 'python',
      testCode: `for k in ('Up', 'Down', 'Left', 'Right'):
    assert k in __turtle__.key_bindings, f'Привяжи клавишу "{k}" через window.onkey(...)!'
p = __turtle__.turtles[0]
y0 = p._y
__turtle__.press_key('Up')
assert p._y > y0, 'Стрелка "Up" должна увеличивать Y!'
y1 = p._y
__turtle__.press_key('Down')
assert p._y < y1, 'Стрелка "Down" должна уменьшать Y!'
x0 = p._x
__turtle__.press_key('Right')
assert p._x > x0, 'Стрелка "Right" должна увеличивать X!'
x1 = p._x
__turtle__.press_key('Left')
assert p._x < x1, 'Стрелка "Left" должна уменьшать X!'`,
      solutionCode: `import turtle

window = turtle.Screen()
window.bgcolor("#101820")
player = turtle.Turtle()
player.shape("turtle")
player.color("#00f5d4")
player.penup()

def go_up():
    player.setheading(90)
    player.sety(player.ycor() + 20)

def go_down():
    player.setheading(270)
    player.sety(player.ycor() - 20)

def go_left():
    player.setheading(180)
    player.setx(player.xcor() - 20)

def go_right():
    player.setheading(0)
    player.setx(player.xcor() + 20)

window.listen()
window.onkey(go_up, "Up")
window.onkey(go_down, "Down")
window.onkey(go_left, "Left")
window.onkey(go_right, "Right")
window.mainloop()`,
    },
    {
      id: 'z3-t6',
      moduleId: 'z3',
      title: 'Невидимая граница арены',
      difficulty: 'medium',
      category: 'logic',
      isMath: true,
      xp: 70,
      runtime: 'turtle',
      description:
        'Привяжи стрелку `"Right"` к функции движения вправо на 25px, но добавь защиту условием `if`: Черепашка НЕ должна уходить правее `x = 150`! (Если координата стала больше 150 — останови её на 150 или не двигай дальше.)',
      expectedOutputExample: 'Сколько бы раз ни нажимали «Вправо», Черепашка останавливается у границы x = 150.',
      starterCode: `import turtle

window = turtle.Screen()
window.bgcolor("#111122")
player = turtle.Turtle()
player.shape("turtle")
player.color("#00f5d4")
player.penup()

# Двигай вправо по "Right", но не пускай дальше x = 150!
`,
      hints: [
        'Внутри `move_right()`: `if player.xcor() + 25 <= 150: player.setx(player.xcor() + 25)`.',
        'Либо после шага проверь: `if player.xcor() > 150: player.setx(150)`.',
      ],
      testMode: 'python',
      testCode: `assert 'Right' in __turtle__.key_bindings, 'Привяжи клавишу "Right"!'
p = __turtle__.turtles[0]
__turtle__.press_key('Right')
assert p._x > 0, 'По стрелке "Right" Черепашка должна двигаться вправо!'
for _ in range(25):
    __turtle__.press_key('Right')
assert p._x <= 155, f'Черепашка убежала за границу x = 150 (сейчас x = {p._x})! Добавь проверку if!'`,
      solutionCode: `import turtle

window = turtle.Screen()
window.bgcolor("#111122")
player = turtle.Turtle()
player.shape("turtle")
player.color("#00f5d4")
player.penup()

def move_right():
    if player.xcor() + 25 <= 150:
        player.setx(player.xcor() + 25)
    else:
        player.setx(150)

window.listen()
window.onkey(move_right, "Right")
window.mainloop()`,
    },
    {
      id: 'z3-t7',
      moduleId: 'z3',
      title: 'Детектор зелёного портала (distance)',
      difficulty: 'medium',
      category: 'games',
      isMath: true,
      xp: 75,
      runtime: 'turtle',
      description:
        'Поставь зелёный круг-портал в точку `(100, 0)`, а игрока-Черепашку — в `(0, 0)`. Сделай движение вправо по клавише `"Right"` (шаг 20px). Как только `player.distance(portal) < 30`, измени цвет фона экрана (`window.bgcolor("darkgreen")`) и напиши на экране `"ПОБЕДА!"` командой `write()`!',
      expectedOutputExample: '5 нажатий «Вправо» → фон меняется и появляется надпись «ПОБЕДА!»',
      starterCode: `import turtle

window = turtle.Screen()
window.bgcolor("#111122")

portal = turtle.Turtle()
portal.shape("circle")
portal.color("lime")
portal.shapesize(2, 2)
portal.penup()
portal.goto(100, 0)

player = turtle.Turtle()
player.shape("turtle")
player.color("#00f5d4")
player.penup()

# Напиши move_right() с проверкой player.distance(portal) < 30!
`,
      hints: [
        'Внутри `move_right()`: сдвинь `player.setx(player.xcor() + 20)`, затем `if player.distance(portal) < 30: window.bgcolor("darkgreen"); player.write("ПОБЕДА!", align="center", font=("Arial", 22, "bold"))`.',
      ],
      testMode: 'python',
      testCode: `assert 'Right' in __turtle__.key_bindings, 'Привяжи клавишу "Right"!'
bg_before = __turtle__.bg_color.lower()
for _ in range(6):
    __turtle__.press_key('Right')
assert __turtle__.bg_color.lower() != bg_before, 'Когда Черепашка доходит до портала, цвет фона должен поменяться!'
assert any('победа' in t['text'].lower() for t in __turtle__.texts), 'Выведи на экран надпись «ПОБЕДА!» через write()!'`,
      solutionCode: `import turtle

window = turtle.Screen()
window.bgcolor("#111122")

portal = turtle.Turtle()
portal.shape("circle")
portal.color("lime")
portal.shapesize(2, 2)
portal.penup()
portal.goto(100, 0)

player = turtle.Turtle()
player.shape("turtle")
player.color("#00f5d4")
player.penup()

def move_right():
    player.setx(player.xcor() + 20)
    if player.distance(portal) < 30:
        window.bgcolor("darkgreen")
        player.write("ПОБЕДА!", align="center", font=("Arial", 22, "bold"))

window.listen()
window.onkey(move_right, "Right")
window.mainloop()`,
    },
    {
      id: 'z3-t8',
      moduleId: 'z3',
      title: 'Огненная ловушка — телепорт на старт',
      difficulty: 'medium',
      category: 'games',
      isMath: true,
      xp: 80,
      runtime: 'turtle',
      description:
        'Старт игрока в точке `(-120, 0)`. В центре `(0, 0)` стоит красная ловушка (`trap`). При нажатии `"Right"` игрок шагает вправо на `30px`. Если `player.distance(trap) < 30`, срабатывает «взрыв» — игрок мгновенно телепортируется обратно на старт `(-120, 0)`!',
      expectedOutputExample: 'При подходе к красной ловушке в центре игрок отлетает обратно на (-120, 0)!',
      starterCode: `import turtle

window = turtle.Screen()
window.bgcolor("#111122")

trap = turtle.Turtle()
trap.shape("square")
trap.color("red")
trap.shapesize(2, 2)
trap.penup()
trap.goto(0, 0)

player = turtle.Turtle()
player.shape("turtle")
player.color("#00f5d4")
player.penup()
player.goto(-120, 0)

# Напиши move_right() с возвратом на (-120, 0) при касании trap!
`,
      hints: [
        'После шага проверь: `if player.distance(trap) < 30: player.goto(-120, 0)`.',
      ],
      testMode: 'python',
      testCode: `assert 'Right' in __turtle__.key_bindings, 'Привяжи клавишу "Right"!'
p = [t for t in __turtle__.turtles if t._shape == 'turtle'][0]
__turtle__.press_key('Right')
assert p._x > -115, 'По первому нажатию игрок должен пойти вправо!'
for _ in range(3):
    __turtle__.press_key('Right')
assert p._x <= -100, f'При касании ловушки в (0, 0) игрок должен телепортироваться на старт (-120, 0), а сейчас x = {p._x}!'`,
      solutionCode: `import turtle

window = turtle.Screen()
window.bgcolor("#111122")

trap = turtle.Turtle()
trap.shape("square")
trap.color("red")
trap.shapesize(2, 2)
trap.penup()
trap.goto(0, 0)

player = turtle.Turtle()
player.shape("turtle")
player.color("#00f5d4")
player.penup()
player.goto(-120, 0)

def move_right():
    player.setx(player.xcor() + 30)
    if player.distance(trap) < 30:
        player.goto(-120, 0)

window.listen()
window.onkey(move_right, "Right")
window.mainloop()`,
    },
    {
      id: 'z3-t9',
      moduleId: 'z3',
      title: 'Художник-джойстик ★',
      difficulty: 'hard',
      isStarred: true,
      category: 'art',
      isMath: false,
      xp: 90,
      runtime: 'turtle',
      description:
        'Особая задача со звёздочкой!\nСоздай интерактивную рисовалку на стрелочках (перо ОПУЩЕНО!): `"Up"`, `"Down"`, `"Left"`, `"Right"` рисуют линии по 20px, а клавиша `"space"` (Пробел) меняет цвет пера на следующий из списка `colors`!',
      expectedOutputExample: 'Стрелочки рисуют цветной путь, а Пробел переключает цвет пера!',
      starterCode: `import turtle

window = turtle.Screen()
window.bgcolor("black")
pen = turtle.Turtle()
pen.shape("turtle")
pen.pensize(4)

colors = ["#00f5d4", "#ff007f", "#ffee32", "#7b2cbf"]
color_idx = 0
pen.color(colors[0])

# Добавь 4 стрелки для рисования и "space" для смены цвета!
`,
      hints: [
        'Внутри `next_color()` напиши `global color_idx`, затем `color_idx = (color_idx + 1) % len(colors)` и `pen.color(colors[color_idx])`.',
        'Привяжи: `window.onkey(next_color, "space")`.',
      ],
      testMode: 'python',
      testCode: `for k in ('Up', 'Down', 'Left', 'Right', 'space'):
    assert k in __turtle__.key_bindings, f'Привяжи клавишу "{k}" через window.onkey(...)!'
__turtle__.press_key('Right')
__turtle__.press_key('space')
__turtle__.press_key('Up')
assert len(__turtle__.segments) >= 2, 'Стрелочки должны рисовать линии (перо опущено)!'
seg_colors = {s['color'].lower() for s in __turtle__.segments}
assert len(seg_colors) >= 2, 'Нажатие "space" должно менять цвет рисования!'`,
      solutionCode: `import turtle

window = turtle.Screen()
window.bgcolor("black")
pen = turtle.Turtle()
pen.shape("turtle")
pen.pensize(4)

colors = ["#00f5d4", "#ff007f", "#ffee32", "#7b2cbf"]
color_idx = 0
pen.color(colors[0])

def go_up():
    pen.setheading(90)
    pen.forward(20)

def go_down():
    pen.setheading(270)
    pen.forward(20)

def go_left():
    pen.setheading(180)
    pen.forward(20)

def go_right():
    pen.setheading(0)
    pen.forward(20)

def next_color():
    global color_idx
    color_idx = (color_idx + 1) % len(colors)
    pen.color(colors[color_idx])

window.listen()
window.onkey(go_up, "Up")
window.onkey(go_down, "Down")
window.onkey(go_left, "Left")
window.onkey(go_right, "Right")
window.onkey(next_color, "space")
window.mainloop()`,
    },
    {
      id: 'z3-t10',
      moduleId: 'z3',
      title: 'Тренировочная арена: стена + портал ★',
      difficulty: 'hard',
      isStarred: true,
      category: 'games',
      isMath: true,
      xp: 100,
      runtime: 'turtle',
      description:
        'Особая задача со звёздочкой!\nСобери мини-арену на тёмном фоне: бирюзовый игрок стартует в `(-140, 0)`, зелёный портал стоит в `(140, 0)`, а ровно между ними в `(0, 0)` стоит красная стена-препятствие. Сделай управление на все 4 стрелки: касание стены возвращает игрока на `(-140, 0)`, а касание портала меняет фон на зелёный!',
      expectedOutputExample: 'Мини-игра: нужно обойти красную стену сверху или снизу и добраться до зелёного портала!',
      starterCode: `import turtle

window = turtle.Screen()
window.bgcolor("#111122")

# Создай стену в (0, 0), портал в (140, 0), игрока в (-140, 0)
# и управление на 4 стрелки!
`,
      hints: [
        'Напиши общую функцию `check_state()`, которая проверяет `player.distance(wall) < 30` (возврат на `-140, 0`) и `player.distance(portal) < 30` (фон `"darkgreen"`).',
        'Вызывай `check_state()` в конце каждой из 4 функций движения!',
      ],
      testMode: 'python',
      testCode: `for k in ('Up', 'Down', 'Left', 'Right'):
    assert k in __turtle__.key_bindings, f'Привяжи клавишу "{k}"!'
assert len(__turtle__.turtles) >= 2, 'Создай игрока, портал и препятствие!'
p = [t for t in __turtle__.turtles if t._shape == 'turtle'][0]
# Двигаем прямо в стену в (0, 0)
hit_reset = False
for _ in range(10):
    prev_x = p._x
    __turtle__.press_key('Right')
    if p._x < prev_x - 30:
        hit_reset = True
        break
assert hit_reset, 'При столкновении со стеной в центре игрок должен телепортироваться назад на старт!'`,
      solutionCode: `import turtle

window = turtle.Screen()
window.bgcolor("#111122")

wall = turtle.Turtle()
wall.shape("square")
wall.color("red")
wall.shapesize(3, 1.5)
wall.penup()
wall.goto(0, 0)

portal = turtle.Turtle()
portal.shape("circle")
portal.color("lime")
portal.shapesize(2, 2)
portal.penup()
portal.goto(140, 0)

player = turtle.Turtle()
player.shape("turtle")
player.color("#00f5d4")
player.penup()
player.goto(-140, 0)

def check_state():
    if player.distance(wall) < 32:
        player.goto(-140, 0)
    if player.distance(portal) < 30:
        window.bgcolor("darkgreen")
        player.write("ПОБЕДА!", align="center", font=("Arial", 20, "bold"))

def go_up():
    player.setheading(90); player.sety(player.ycor() + 25); check_state()
def go_down():
    player.setheading(270); player.sety(player.ycor() - 25); check_state()
def go_left():
    player.setheading(180); player.setx(player.xcor() - 25); check_state()
def go_right():
    player.setheading(0); player.setx(player.xcor() + 25); check_state()

window.listen()
window.onkey(go_up, "Up")
window.onkey(go_down, "Down")
window.onkey(go_left, "Left")
window.onkey(go_right, "Right")
window.mainloop()`,
    },
  ],
  exam: {
    id: 'exam-z3',
    moduleId: 'z3',
    title: 'Контрольная работа №3 (Zero): Функции и управление Черепашкой',
    description: 'Проверяем создание функций def, работу с несколькими актёрами, привязку клавиш onkey() и проверки if / distance()!',
    durationMinutes: 25,
    xpReward: 210,
    questions: [
      {
        id: 'ez3-q1',
        moduleId: 'z3',
        question: 'Как правильно объявить функцию рисования звезды с параметром `size`?',
        options: ['def draw_star(size):', 'function draw_star(size):', 'def draw_star = size:', 'make draw_star(size):'],
        correctIndex: 0,
        explanation: 'Функции в Python всегда объявляются через `def имя(параметры):`.',
        category: 'logic',
        xp: 0,
      },
      {
        id: 'ez3-q2',
        moduleId: 'z3',
        question: 'Почему в `window.onkey(go_up, "Up")` после `go_up` НЕ ставят круглые скобки `()`?',
        options: [
          'Мы передаём саму функцию, чтобы окно вызвало её ПОЗЖЕ при нажатии клавиши',
          'Функции без параметров вообще пишутся без скобок',
          'В модуле turtle скобки запрещены',
          'Со скобками Черепашка пойдёт вниз',
        ],
        correctIndex: 0,
        explanation: 'Со скобками `go_up()` выполнится один раз сразу при запуске, а в `onkey` попадёт `None`.',
        category: 'games',
        xp: 0,
      },
      {
        id: 'ez3-q3',
        moduleId: 'z3',
        question: 'Что возвращает `player.ycor()`?',
        options: ['Вертикальную координату Y игрока', 'Горизонтальную координату X игрока', 'Угол поворота', 'Цвет игрока'],
        correctIndex: 0,
        explanation: '`ycor()` возвращает текущую координату Y.',
        category: 'math',
        xp: 0,
      },
      {
        id: 'ez3-q4',
        moduleId: 'z3',
        question: 'Какую форму задаёт `portal.shape("circle")`?',
        options: ['Круг', 'Квадрат', 'Черепашку', 'Треугольник'],
        correctIndex: 0,
        explanation: '`"circle"` превращает актёра в круг (отлично подходит для портала!).',
        category: 'art',
        xp: 0,
      },
      {
        id: 'ez3-q5',
        moduleId: 'z3',
        question: 'Как проверить, что игрок подошёл к порталу ближе 30 пикселей?',
        options: [
          'if player.distance(portal) < 30:',
          'if player.near(portal) == 30:',
          'if portal - player < 30:',
          'if player.touch(portal):',
        ],
        correctIndex: 0,
        explanation: 'Встроенный метод `distance()` точно измеряет расстояние между двумя Черепашками.',
        category: 'games',
        xp: 0,
      },
      {
        id: 'ez3-q6',
        moduleId: 'z3',
        question: 'Какая команда повернёт нос Черепашки строго влево?',
        options: ['player.setheading(180)', 'player.setheading(90)', 'player.setheading(0)', 'player.setheading(270)'],
        correctIndex: 0,
        explanation: '180° — направление влево (запад).',
        category: 'math',
        xp: 0,
      },
      {
        id: 'ez3-q7',
        moduleId: 'z3',
        question: 'Что нужно вызвать перед `window.onkey(...)`, чтобы окно слушало клавиатуру?',
        options: ['window.listen()', 'window.start()', 'window.input()', 'window.keyboard()'],
        correctIndex: 0,
        explanation: '`window.listen()` активирует приём событий клавиатуры.',
        category: 'games',
        xp: 0,
      },
      {
        id: 'ez3-q8',
        moduleId: 'z3',
        question: 'Как вывести крупный текст «ПОБЕДА!» на холсте Черепашки?',
        options: [
          't.write("ПОБЕДА!", align="center", font=("Arial", 24, "bold"))',
          'print("ПОБЕДА!")',
          'window.write("ПОБЕДА!")',
          't.label("ПОБЕДА!")',
        ],
        correctIndex: 0,
        explanation: 'Текст на холсте рисует метод `t.write(...)` у объекта `Turtle`.',
        category: 'art',
        xp: 0,
      },
    ],
    tasks: [
      {
        id: 'ez3-t1',
        moduleId: 'z3',
        title: 'Функция draw_box(x, y)',
        difficulty: 'easy',
        category: 'logic',
        isMath: true,
        xp: 0,
        runtime: 'turtle',
        description: 'Напиши функцию `draw_box(x, y)`, которая перелетает с `penup()` в `(x, y)` и рисует закрашенный квадрат 40×40. Вызови её 3 раза в разных точках!',
        expectedOutputExample: 'Три закрашенных квадрата в разных точках экрана.',
        starterCode: `import turtle

t = turtle.Turtle()
t.color("orange")
# Напиши def draw_box(x, y): и вызови 3 раза
`,
        hints: [],
        testMode: 'python',
        testCode: `assert 'def draw_box' in __source__, 'Объяви функцию def draw_box(x, y):!'
assert len(__turtle__.polygons) >= 3, 'Вызови draw_box минимум 3 раза!'`,
        solutionCode: `import turtle
t = turtle.Turtle()
t.color("orange")
def draw_box(x, y):
    t.penup(); t.goto(x, y); t.pendown()
    t.begin_fill()
    for _ in range(4):
        t.forward(40); t.left(90)
    t.end_fill()
draw_box(-100, 0)
draw_box(0, 0)
draw_box(100, 0)`,
      },
      {
        id: 'ez3-t2',
        moduleId: 'z3',
        title: 'Управление вверх и вниз',
        difficulty: 'medium',
        category: 'games',
        isMath: false,
        xp: 0,
        runtime: 'turtle',
        description: 'Создай Черепашку `player` и привяжи клавиши `"Up"` (вверх на 20px) и `"Down"` (вниз на 20px).',
        expectedOutputExample: 'Клавиши Up и Down двигают Черепашку по вертикали.',
        starterCode: `import turtle

window = turtle.Screen()
player = turtle.Turtle()
player.shape("turtle")
player.penup()
# Привяжи "Up" и "Down"
`,
        hints: [],
        testMode: 'python',
        testCode: `assert 'Up' in __turtle__.key_bindings and 'Down' in __turtle__.key_bindings, 'Привяжи "Up" и "Down"!'
p = __turtle__.turtles[0]
y0 = p._y
__turtle__.press_key('Up')
assert p._y > y0, '"Up" должна увеличивать Y!'
y1 = p._y
__turtle__.press_key('Down')
assert p._y < y1, '"Down" должна уменьшать Y!'`,
        solutionCode: `import turtle
window = turtle.Screen()
player = turtle.Turtle()
player.shape("turtle")
player.penup()
def up(): player.sety(player.ycor() + 20)
def down(): player.sety(player.ycor() - 20)
window.listen()
window.onkey(up, "Up")
window.onkey(down, "Down")
window.mainloop()`,
      },
      {
        id: 'ez3-t3',
        moduleId: 'z3',
        title: 'Сбор монетки',
        difficulty: 'hard',
        category: 'games',
        isMath: true,
        xp: 0,
        runtime: 'turtle',
        description: 'Игрок в `(0, 0)`, жёлтая монетка в `(80, 0)`. По стрелке `"Right"` игрок шагает на `20px`. Когда `player.distance(coin) < 25`, смени фон экрана на `"darkblue"` и напиши `"МОНЕТА!"` через `write()`.',
        expectedOutputExample: 'Игрок доходит до монеты → фон становится тёмно-синим и появляется надпись «МОНЕТА!»',
        starterCode: `import turtle

window = turtle.Screen()
window.bgcolor("black")
coin = turtle.Turtle()
coin.shape("circle"); coin.color("yellow"); coin.penup(); coin.goto(80, 0)
player = turtle.Turtle()
player.shape("turtle"); player.color("cyan"); player.penup()
# Напиши шаг вправо и проверку distance
`,
        hints: [],
        testMode: 'python',
        testCode: `assert 'Right' in __turtle__.key_bindings, 'Привяжи "Right"!'
bg0 = __turtle__.bg_color.lower()
for _ in range(5):
    __turtle__.press_key('Right')
assert __turtle__.bg_color.lower() != bg0, 'Фон должен измениться при сборе монеты!'
assert len(__turtle__.texts) >= 1, 'Выведи текст через write()!'`,
        solutionCode: `import turtle
window = turtle.Screen()
window.bgcolor("black")
coin = turtle.Turtle()
coin.shape("circle"); coin.color("yellow"); coin.penup(); coin.goto(80, 0)
player = turtle.Turtle()
player.shape("turtle"); player.color("cyan"); player.penup()
def go():
    player.setx(player.xcor() + 20)
    if player.distance(coin) < 25:
        window.bgcolor("darkblue")
        player.write("МОНЕТА!", align="center", font=("Arial", 18, "bold"))
window.listen()
window.onkey(go, "Right")
window.mainloop()`,
      },
    ],
  },
};
