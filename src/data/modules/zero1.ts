import { LearningModule } from '../../types';

export const zeroModule1: LearningModule = {
  id: 'z1',
  courseId: 'zero',
  number: 1,
  title: 'Базовая алгоритмика и модуль turtle',
  subtitle: 'Урок 1: линейный алгоритм, координатная сетка (X, Y), перо, цвета и проект «Цветной домик»',
  icon: 'palette',
  accentColor: '#4EC9B0',
  theory: [
    {
      id: 'z1-th1',
      title: 'Знакомство с Python и Черепашкой (turtle)',
      summary: 'Что такое линейный алгоритм, синтаксис и как подключить модуль turtle',
      content: [
        '**Алгоритм** — это точный порядок шагов для достижения цели. В **линейном алгоритме** команды выполняются строго одна за другой, сверху вниз.',
        'Чтобы рисовать графику в Python (в Mu Editor или прямо здесь в UspehCode), подключают встроенный модуль `turtle` («Черепашка») командой `import turtle`.',
        'Окно для рисования создаётся командой `window = turtle.Screen()`, а сама Черепашка-художник — командой `t = turtle.Turtle()`. В конце программы обычно пишут `window.mainloop()`, чтобы окно не закрылось.',
        '**Синтаксис Python** любит точность: названия команд пишутся маленькими буквами, аргументы ставятся в круглых скобках `()`, а слова-цвета — в кавычках `"blue"`.',
      ],
      cheatSheet: [
        { code: 'import turtle', meaning: 'Подключить модуль Черепашки' },
        { code: 'window = turtle.Screen()', meaning: 'Создать окно экрана для рисования' },
        { code: 'window.bgcolor("black")', meaning: 'Задать цвет фона экрана' },
        { code: 't = turtle.Turtle()', meaning: 'Создать Черепашку с именем t' },
        { code: 'window.mainloop()', meaning: 'Оставить окно открытым после рисования' },
      ],
      example: {
        title: 'Первый рисунок Черепашки',
        code: `import turtle

window = turtle.Screen()
window.bgcolor("#101820")

t = turtle.Turtle()
t.shape("turtle")
t.color("#00f5d4")
t.pensize(4)
t.forward(120)

window.mainloop()`,
        explanation: 'Черепашка появляется в центре (0, 0), берёт бирюзовый маркер толщиной 4 и чертит линию длиной 120 пикселей вправо.',
      },
      tip: 'В Python нельзя забывать скобки! `t.penup()` поднимет перо, а `t.penup` без скобок ничего не сделает.',
    },
    {
      id: 'z1-th2',
      title: 'Команды движения и поворотов',
      summary: 'Учимся управлять направлением Черепашки: вперёд, назад, влево, вправо',
      content: [
        'В начале программы Черепашка стоит в центре экрана `(0, 0)` и смотрит строго **направо** (угол `0°`).',
        'Команда `t.forward(100)` (или коротко `t.fd(100)`) двигает её вперёд на `100` пикселей. Команда `t.backward(100)` двигает назад.',
        'Чтобы повернуть на месте, используют `t.left(90)` (поворот налево на 90 градусов) и `t.right(90)` (направо на 90 градусов).',
        'Запомни главные углы для фигур: у **квадрата** поворот всегда `90°` (4 раза по 90 = 360°), а у **равностороннего треугольника** внешний поворот равен `120°` (3 раза по 120 = 360°)!',
      ],
      cheatSheet: [
        { code: 't.forward(100) / t.fd(100)', meaning: 'Пройти вперёд на 100 пикселей' },
        { code: 't.backward(80) / t.bk(80)', meaning: 'Пройти назад на 80 пикселей' },
        { code: 't.left(90) / t.lt(90)', meaning: 'Повернуть налево на 90°' },
        { code: 't.right(90) / t.rt(90)', meaning: 'Повернуть направо на 90°' },
        { code: 't.speed(0)', meaning: 'Максимальная скорость рисования' },
      ],
      example: {
        title: 'Рисуем квадрат и треугольник',
        code: `import turtle

window = turtle.Screen()
window.bgcolor("black")
t = turtle.Turtle()
t.color("yellow")
t.pensize(3)

# Квадрат (углы по 90 градусов)
t.forward(80)
t.left(90)
t.forward(80)
t.left(90)
t.forward(80)
t.left(90)
t.forward(80)
t.left(90)

window.mainloop()`,
        explanation: 'Четыре раза вперёд на 80 и поворот на 90° — получается ровный квадрат!',
      },
      tip: 'Для равностороннего треугольника поворачивай на 120°, а не на 60° — Черепашка поворачивает на внешний угол!',
    },
    {
      id: 'z1-th3',
      title: 'Цвета, толщина пера и заливка фигур',
      summary: 'Делаем рисунки яркими: color, pensize, begin_fill и end_fill',
      content: [
        'Цвет линии и заливки можно задать английским словом (`"red"`, `"blue"`, `"green"`, `"yellow"`, `"cyan"`, `"orange"`) или HEX-кодом (`"#00f5d4"`).',
        'Команда `t.color("blue")` делает синими и линию, и заливку. А если передать два цвета — `t.color("white", "blue")` — контур будет белым, а заливка внутри синей!',
        'Чтобы закрасить замкнутую фигуру, перед её рисованием вызови `t.begin_fill()`, а сразу после последней стороны — `t.end_fill()`.',
      ],
      cheatSheet: [
        { code: 't.color("red")', meaning: 'Задать цвет линии и заливки' },
        { code: 't.pencolor("white")', meaning: 'Только цвет контура (пера)' },
        { code: 't.fillcolor("blue")', meaning: 'Только цвет заливки внутри фигуры' },
        { code: 't.pensize(5)', meaning: 'Толщина линии в пикселях' },
        { code: 't.begin_fill() ... t.end_fill()', meaning: 'Закрасить нарисованную фигуру' },
      ],
      example: {
        title: 'Закрашенный красный треугольник',
        code: `import turtle

window = turtle.Screen()
window.bgcolor("#111122")
t = turtle.Turtle()
t.color("red")
t.pensize(3)

t.begin_fill()
t.forward(120)
t.left(120)
t.forward(120)
t.left(120)
t.forward(120)
t.end_fill()

window.mainloop()`,
        explanation: 'Всё, что нарисовано между begin_fill() и end_fill(), заливается выбранным цветом.',
      },
      tip: 'Всегда закрывай `begin_fill()` командой `end_fill()`, иначе фигура останется незакрашенной!',
    },
    {
      id: 'z1-th4',
      title: 'Координатная сетка (X, Y), перо и телепортация goto',
      summary: 'Как рисовать несколько фигур в нужных местах экрана без лишних линий',
      content: [
        'Весь экран Черепашки — это **координатная сетка (X, Y)** с центром `(0, 0)` ровно посередине! Ось **X** идёт слева направо (влево — минус, вправо — плюс), а ось **Y** — снизу вверх (вниз — минус, вверх — плюс).',
        'Попробуй нажать кнопку **«СЕТКА X/Y»** в окне результата — ты сразу увидишь оси координат!',
        'Команда `t.goto(x, y)` телепортирует Черепашку прямо в точку `(x, y)`. Но если перо опущено, она прочертит лишнюю линию!',
        'Чтобы перелететь **без следа**, используй связку из 3 команд: `t.penup()` (поднять хвост/перо) → `t.goto(x, y)` (перелететь) → `t.pendown()` (опустить перо). Именно так мы соберём проект урока **«Цветной домик»**!',
      ],
      cheatSheet: [
        { code: 't.penup() / t.pu()', meaning: 'Поднять перо — Черепашка не рисует след' },
        { code: 't.pendown() / t.pd()', meaning: 'Опустить перо — Черепашка снова рисует' },
        { code: 't.goto(x, y)', meaning: 'Переместиться в точку с координатами (x, y)' },
        { code: 't.setheading(0)', meaning: 'Повернуть Черепашку точно вправо (0°)' },
        { code: 't.circle(30)', meaning: 'Нарисовать окружность радиусом 30' },
      ],
      example: {
        title: 'Проект «Цветной домик» — идея координат',
        code: `import turtle

window = turtle.Screen()
window.bgcolor("#1a1a2e")
t = turtle.Turtle()
t.speed(0)

# 1. Синие стены (квадрат от -60, -60)
t.penup()
t.goto(-60, -60)
t.pendown()
t.color("dodgerblue")
t.begin_fill()
t.forward(120)
t.left(90)
t.forward(120)
t.left(90)
t.forward(120)
t.left(90)
t.forward(120)
t.left(90)
t.end_fill()

# 2. Поднимаем перо и летим наверх к крыше (-60, 60)
t.penup()
t.goto(-60, 60)
t.pendown()
t.color("red")
t.begin_fill()
t.forward(120)
t.left(120)
t.forward(120)
t.left(120)
t.forward(120)
t.end_fill()

window.mainloop()`,
        explanation: 'Нажми «Запустить пример» и включи «СЕТКА X/Y» — увидишь, как точно состыковались стены и крыша!',
      },
      tip: 'После рисования квадрата убедись, что Черепашка снова смотрит вправо (угол 0°), прежде чем рисовать треугольную крышу!',
    },
  ],
  quizzes: [
    {
      id: 'z1-q1',
      moduleId: 'z1',
      question: 'Какой командой подключают библиотеку Черепашки в начале программы?',
      options: ['import turtle', 'include turtle', 'start turtle', 'load turtle'],
      correctIndex: 0,
      explanation: 'В Python внешние и встроенные модули подключаются ключевым словом import: `import turtle`.',
      category: 'logic',
      xp: 15,
    },
    {
      id: 'z1-q2',
      moduleId: 'z1',
      question: 'Где находится Черепашка сразу после создания `t = turtle.Turtle()`?',
      options: ['В центре экрана (0, 0)', 'В левом верхнем углу', 'В правом нижнем углу', 'В случайной точке'],
      correctIndex: 0,
      explanation: 'Начальная позиция Черепашки — центр координатной сетки (0, 0), взгляд направлен вправо.',
      category: 'math',
      xp: 15,
    },
    {
      id: 'z1-q3',
      moduleId: 'z1',
      question: 'Какая команда поднимет перо, чтобы Черепашка не оставляла след при перелёте?',
      options: ['t.penup()', 't.pendown()', 't.hide()', 't.stop()'],
      correctIndex: 0,
      explanation: '`t.penup()` (или коротко `t.pu()`) поднимает перо. После перелёта его нужно опустить командой `t.pendown()`.',
      category: 'art',
      xp: 15,
    },
    {
      id: 'z1-q4',
      moduleId: 'z1',
      question: 'Куда переместится Черепашка после команды `t.goto(-100, 50)`?',
      options: ['Влево на 100 и вверх на 50', 'Вправо на 100 и вниз на 50', 'Влево на 100 и вниз на 50', 'Вправо на 50 и вверх на 100'],
      correctIndex: 0,
      explanation: 'Отрицательный X (-100) означает движение влево от центра, положительный Y (50) — вверх.',
      category: 'math',
      xp: 15,
    },
    {
      id: 'z1-q5',
      moduleId: 'z1',
      question: 'На какой угол нужно поворачивать Черепашку, чтобы нарисовать равносторонний треугольник?',
      options: ['120 градусов', '60 градусов', '90 градусов', '45 градусов'],
      correctIndex: 0,
      explanation: 'Полный оборот равен 360°. Для 3 равных сторон внешний поворот равен 360 / 3 = 120°.',
      category: 'math',
      xp: 15,
    },
    {
      id: 'z1-q6',
      moduleId: 'z1',
      question: 'Какая команда меняет цвет фона всего окна Черепашки?',
      options: ['window.bgcolor("black")', 't.bgcolor("black")', 'window.color("black")', 't.background("black")'],
      correctIndex: 0,
      explanation: 'Фон задаётся у экрана `window` (объекта `turtle.Screen()`) методом `bgcolor()`.',
      category: 'art',
      xp: 15,
    },
    {
      id: 'z1-q7',
      moduleId: 'z1',
      question: 'Что нужно написать ДО и ПОСЛЕ рисования фигуры, чтобы она стала закрашенной?',
      options: [
        't.begin_fill() и t.end_fill()',
        't.start_color() и t.stop_color()',
        't.fill_on() и t.fill_off()',
        't.paint() и t.done()',
      ],
      correctIndex: 0,
      explanation: 'Пара `begin_fill()` ... `end_fill()` заливает внутренность нарисованной фигуры цветом заливки.',
      category: 'art',
      xp: 15,
    },
    {
      id: 'z1-q8',
      moduleId: 'z1',
      question: 'Что такое линейный алгоритм?',
      options: [
        'Команды выполняются строго по порядку сверху вниз',
        'Команды повторяются бесконечно',
        'Программа рисует только прямые линии',
        'Команды выполняются в случайном порядке',
      ],
      correctIndex: 0,
      explanation: 'В линейном алгоритме нет ветвлений и циклов: шаги идут последовательно один за другим.',
      category: 'logic',
      xp: 15,
    },
    {
      id: 'z1-q9',
      moduleId: 'z1',
      question: 'Какая команда делает линию толще (например, 6 пикселей)?',
      options: ['t.pensize(6)', 't.bold(6)', 't.thick(6)', 't.size(6)'],
      correctIndex: 0,
      explanation: 'Толщину пера задают методом `t.pensize(6)` (или `t.width(6)`).',
      category: 'art',
      xp: 15,
    },
    {
      id: 'z1-q10',
      moduleId: 'z1',
      question: 'Ребёнок написал `t.penup()`, потом `t.goto(0, 100)`, потом `t.forward(80)`. Почему линия не нарисовалась?',
      options: [
        'Забыл опустить перо командой t.pendown()',
        'Нельзя использовать goto вместе с forward',
        'Черепашка вышла за экран',
        'Нужно было написать t.forward("80") в кавычках',
      ],
      correctIndex: 0,
      explanation: 'После `penup()` перо остаётся в воздухе, пока ты не вернёшь его на холст командой `pendown()`.',
      category: 'logic',
      xp: 20,
    },
    {
      id: 'z1-q11',
      moduleId: 'z1',
      question: 'В какой четверти экрана находится точка `(120, -80)`?',
      options: ['Справа внизу', 'Слева вверху', 'Справа вверху', 'Слева внизу'],
      correctIndex: 0,
      explanation: 'X = 120 (> 0) — правая половина экрана; Y = -80 (< 0) — нижняя половина экрана.',
      category: 'math',
      xp: 15,
    },
    {
      id: 'z1-q12',
      moduleId: 'z1',
      question: 'Зачем в конце программы в Mu Editor пишут `window.mainloop()`?',
      options: [
        'Чтобы окно с рисунком оставалось открытым',
        'Чтобы стереть рисунок',
        'Чтобы ускорить Черепашку',
        'Чтобы сохранить картинку на рабочий стол',
      ],
      correctIndex: 0,
      explanation: '`window.mainloop()` (или `turtle.done()`) запускает главный цикл окна, не давая ему мгновенно закрыться.',
      category: 'logic',
      xp: 15,
    },
  ],
  tasks: [
    {
      id: 'z1-t1',
      moduleId: 'z1',
      title: 'Первый шаг Черепашки',
      difficulty: 'easy',
      category: 'art',
      isMath: false,
      xp: 30,
      runtime: 'turtle',
      description:
        'Создай Черепашку, задай ей любой яркий цвет (не чёрный) и толщину пера не меньше 3, а затем прочерти прямую линию длиной минимум 120 пикселей!',
      expectedOutputExample: 'Яркая прямая линия длиной от 120 пикселей на холсте Turtle.',
      starterCode: `import turtle

window = turtle.Screen()
t = turtle.Turtle()

# Задай цвет, толщину пера и проведи линию!
`,
      hints: [
        'Цвет задаётся так: `t.color("green")` или `t.color("blue")`.',
        'Толщина: `t.pensize(4)`, линия: `t.forward(150)`.',
      ],
      testMode: 'python',
      testCode: `assert __turtle__.active, 'Нужно использовать модуль turtle!'
assert len(__turtle__.segments) >= 1, 'Черепашка пока ничего не нарисовала — вызови forward()!'
assert __turtle__.total_length() >= 120, f'Линия коротковата ({int(__turtle__.total_length())}px). Проведи минимум 120 пикселей!'
assert any(s['width'] >= 3 for s in __turtle__.segments), 'Сделай перо потолще: t.pensize(3) или больше!'
assert any(s['color'].lower() not in ('black', '#000', '#000000') for s in __turtle__.segments), 'Выбери цветную линию (например, t.color("blue"))!'`,
      solutionCode: `import turtle

window = turtle.Screen()
t = turtle.Turtle()
t.color("blue")
t.pensize(4)
t.forward(150)
window.mainloop()`,
    },
    {
      id: 'z1-t2',
      moduleId: 'z1',
      title: 'Угол 90° — Буква «Г»',
      difficulty: 'easy',
      category: 'art',
      isMath: true,
      xp: 35,
      runtime: 'turtle',
      description:
        'Заставь Черепашку нарисовать прямой угол (букву «Г» или «L»): сначала пройди вверх на 100 пикселей, затем поверни на 90° и пройди вправо на 80 пикселей.',
      expectedOutputExample: 'Два отрезка под прямым углом 90° (форма буквы Г или L).',
      starterCode: `import turtle

t = turtle.Turtle()
t.pensize(4)
t.color("cyan")
# Нарисуй угол 90 градусов!
`,
      hints: [
        'Чтобы пойти вверх, поверни налево на 90°: `t.left(90)`, затем `t.forward(100)`.',
        'Потом поверни направо на 90° (`t.right(90)`) и пройди `t.forward(80)`.',
      ],
      testMode: 'python',
      testCode: `assert len(__turtle__.segments) >= 2, 'Нужно минимум 2 отрезка!'
assert len(__turtle__.unique_angles()) >= 2, 'Отрезки должны идти под углом (используй left(90) или right(90))!'
assert __turtle__.total_length() >= 150, 'Суммарная длина двух сторон должна быть минимум 150 пикселей!'`,
      solutionCode: `import turtle

window = turtle.Screen()
window.bgcolor("black")
t = turtle.Turtle()
t.pensize(4)
t.color("cyan")
t.left(90)
t.forward(100)
t.right(90)
t.forward(80)
window.mainloop()`,
    },
    {
      id: 'z1-t3',
      moduleId: 'z1',
      title: 'Неоновый квадрат',
      difficulty: 'easy',
      category: 'art',
      isMath: true,
      xp: 40,
      runtime: 'turtle',
      description:
        'Сделай чёрный или тёмный фон экрана (`window.bgcolor("black")`) и нарисуй линейным кодом ровный квадрат со стороной от 80 пикселей любого яркого цвета!',
      expectedOutputExample: 'Тёмный фон и яркий квадрат из 4 сторон.',
      starterCode: `import turtle

window = turtle.Screen()
# Задай тёмный фон и нарисуй квадрат
`,
      hints: [
        'Для квадрата повтори 4 раза: `t.forward(100)` и `t.left(90)`.',
        'Не забудь задать фон: `window.bgcolor("black")` и цвет: `t.color("lime")`.',
      ],
      testMode: 'python',
      testCode: `assert __turtle__.bg_color.lower() not in ('white', '#fff', '#ffffff', ''), 'Сделай тёмный фон через window.bgcolor("black")!'
assert len(__turtle__.segments) >= 4, 'У квадрата должно быть 4 стороны!'
minx, miny, maxx, maxy = __turtle__.bbox()
w, h = maxx - minx, maxy - miny
assert w >= 70 and h >= 70, 'Стороны квадрата должны быть не меньше 80 пикселей!'
assert abs(w - h) <= 20, f'Фигура не похожа на квадрат (ширина {int(w)}, высота {int(h)}).'`,
      solutionCode: `import turtle

window = turtle.Screen()
window.bgcolor("black")
t = turtle.Turtle()
t.color("lime")
t.pensize(3)

t.forward(100)
t.left(90)
t.forward(100)
t.left(90)
t.forward(100)
t.left(90)
t.forward(100)
t.left(90)

window.mainloop()`,
    },
    {
      id: 'z1-t4',
      moduleId: 'z1',
      title: 'Закрашенный прямоугольник',
      difficulty: 'easy',
      category: 'art',
      isMath: true,
      xp: 45,
      runtime: 'turtle',
      description:
        'Нарисуй и **закрась** (`begin_fill` / `end_fill`) горизонтальный прямоугольник шириной 160 и высотой 80 пикселей (ширина больше высоты).',
      expectedOutputExample: 'Закрашенный прямоугольник 160×80 пикселей.',
      starterCode: `import turtle

t = turtle.Turtle()
t.color("orange")
# Используй begin_fill() и end_fill()
`,
      hints: [
        'Перед первой стороной напиши `t.begin_fill()`, а после четвёртой — `t.end_fill()`.',
        'Стороны чередуются: 160 → поворот 90 → 80 → поворот 90 → 160 → поворот 90 → 80.',
      ],
      testMode: 'python',
      testCode: `assert len(__turtle__.polygons) >= 1, 'Закрась прямоугольник с помощью begin_fill() и end_fill()!'
minx, miny, maxx, maxy = __turtle__.bbox()
w, h = maxx - minx, maxy - miny
assert w >= 120 and h >= 50, 'Сделай прямоугольник покрупнее (например, 160 на 80)!'
assert w > h + 20, 'У горизонтального прямоугольника ширина должна быть заметно больше высоты!'`,
      solutionCode: `import turtle

window = turtle.Screen()
t = turtle.Turtle()
t.color("orange")
t.begin_fill()
t.forward(160)
t.left(90)
t.forward(80)
t.left(90)
t.forward(160)
t.left(90)
t.forward(80)
t.end_fill()
window.mainloop()`,
    },
    {
      id: 'z1-t5',
      moduleId: 'z1',
      title: 'Красная треугольная крыша',
      difficulty: 'easy',
      category: 'art',
      isMath: true,
      xp: 45,
      runtime: 'turtle',
      description:
        'Нарисуй закрашенный красный равносторонний треугольник со стороной 120 пикселей. Помни секретный угол треугольника: `120°`!',
      expectedOutputExample: 'Закрашенный красный равносторонний треугольник.',
      starterCode: `import turtle

t = turtle.Turtle()
# Нарисуй и закрась красный треугольник
`,
      hints: [
        'Выбери цвет `t.color("red")` и начни заливку `t.begin_fill()`.',
        'Повтори 3 раза: `t.forward(120)` и `t.left(120)`, затем `t.end_fill()`.',
      ],
      testMode: 'python',
      testCode: `assert len(__turtle__.polygons) >= 1, 'Не забудь закрасить треугольник (begin_fill / end_fill)!'
assert any('red' in c or c.startswith('#ff') or c.startswith('#e') or c.startswith('#d') for c in __turtle__.colors_used), 'Используй красный цвет (t.color("red"))!'
assert len(__turtle__.segments) >= 3, 'У треугольника должно быть 3 стороны!'
assert len(__turtle__.unique_angles()) >= 3, 'У треугольника 3 разных направления сторон (поворот 120°)!'`,
      solutionCode: `import turtle

window = turtle.Screen()
t = turtle.Turtle()
t.color("red")
t.begin_fill()
t.forward(120)
t.left(120)
t.forward(120)
t.left(120)
t.forward(120)
t.end_fill()
window.mainloop()`,
    },
    {
      id: 'z1-t6',
      moduleId: 'z1',
      title: 'Телепортация без следа',
      difficulty: 'medium',
      category: 'art',
      isMath: true,
      xp: 50,
      runtime: 'turtle',
      description:
        'Нарисуй **две отдельные** параллельные линии на разной высоте: первую от `(-100, 40)` до `(100, 40)`, а вторую от `(-100, -40)` до `(100, -40)` — так, чтобы между ними НЕ было соединяющей лишней черты! Используй `penup()`, `goto()` и `pendown()`.',
      expectedOutputExample: 'Две ровные горизонтальные линии (сверху и снизу) без лишней линии между ними.',
      starterCode: `import turtle

t = turtle.Turtle()
t.pensize(4)
t.color("blue")
# Подними перо, переместись в (-100, 40) и нарисуй первую линию,
# затем подними перо и нарисуй вторую линию ниже!
`,
      hints: [
        'Перед каждым перелётом вызывай `t.penup()`, потом `t.goto(x, y)`, потом `t.pendown()`.',
        'Между точками `(100, 40)` и `(-100, -40)` перо обязательно должно быть поднято!',
      ],
      testMode: 'python',
      testCode: `assert __turtle__.pen_up_count >= 1, 'Используй t.penup(), чтобы перелететь без лишней линии!'
assert __turtle__.goto_count >= 2, 'Используй t.goto(x, y) для перемещения по координатам!'
assert len(__turtle__.segments) == 2, f'Должно быть ровно 2 отдельные линии без лишних следов (сейчас отрезков: {len(__turtle__.segments)})!'
ys = [abs(s['y1'] - s['y2']) for s in __turtle__.segments]
assert all(dy < 5 for dy in ys), 'Обе линии должны быть горизонтальными!'
assert abs(__turtle__.segments[0]['y1'] - __turtle__.segments[1]['y1']) >= 30, 'Линии должны быть на разной высоте!'`,
      solutionCode: `import turtle

window = turtle.Screen()
t = turtle.Turtle()
t.pensize(4)
t.color("blue")

t.penup()
t.goto(-100, 40)
t.pendown()
t.goto(100, 40)

t.penup()
t.goto(-100, -40)
t.pendown()
t.goto(100, -40)

window.mainloop()`,
    },
    {
      id: 'z1-t7',
      moduleId: 'z1',
      title: 'Прицел на координатах (0, 0)',
      difficulty: 'medium',
      category: 'math',
      isMath: true,
      xp: 55,
      runtime: 'turtle',
      description:
        'Нарисуй прицел-крест ровно в центре экрана `(0, 0)` с помощью `penup()`, `goto()`, `pendown()`:\n1) Горизонтальная линия от `(-100, 0)` до `(100, 0)`\n2) Вертикальная линия от `(0, -100)` до `(0, 100)`\n3) Красная точка в центре `(0, 0)` командой `t.dot(14, "red")`.',
      expectedOutputExample: 'Ровный крест через (0, 0) без лишних диагональных линий и красная точка в центре.',
      starterCode: `import turtle

window = turtle.Screen()
window.bgcolor("black")
t = turtle.Turtle()
t.color("lime")
t.pensize(2)
# Нарисуй оси прицела и центральную точку!
`,
      hints: [
        'Первая линия: `t.penup(); t.goto(-100, 0); t.pendown(); t.goto(100, 0)`.',
        'Вторая линия: `t.penup(); t.goto(0, -100); t.pendown(); t.goto(0, 100)`.',
        'В центре: `t.penup(); t.goto(0, 0); t.dot(14, "red")`.',
      ],
      testMode: 'python',
      testCode: `assert __turtle__.pen_up_count >= 2, 'Поднимай перо перед каждым перемещением!'
assert len(__turtle__.segments) == 2, f'Нужно ровно 2 пересекающиеся линии (сейчас {len(__turtle__.segments)})!'
assert len(__turtle__.dots) >= 1, 'Поставь точку в центре с помощью t.dot(14, "red")!'
assert len(__turtle__.unique_angles()) == 2, 'Одна линия должна быть горизонтальной, а вторая — вертикальной!'`,
      solutionCode: `import turtle

window = turtle.Screen()
window.bgcolor("black")
t = turtle.Turtle()
t.color("lime")
t.pensize(2)

t.penup()
t.goto(-100, 0)
t.pendown()
t.goto(100, 0)

t.penup()
t.goto(0, -100)
t.pendown()
t.goto(0, 100)

t.penup()
t.goto(0, 0)
t.dot(14, "red")

window.mainloop()`,
    },
    {
      id: 'z1-t8',
      moduleId: 'z1',
      title: 'Светофор на координатах',
      difficulty: 'medium',
      category: 'art',
      isMath: false,
      xp: 60,
      runtime: 'turtle',
      description:
        'Нарисуй светофор из трёх сигналов с помощью `penup()`, `goto(0, y)` и `dot(45, color)` (или `circle`):\n- Сверху `(0, 60)` — красный (`"red"`)\n- Посередине `(0, 0)` — жёлтый (`"yellow"`)\n- Снизу `(0, -60)` — зелёный (`"lime"` или `"green"`)',
      expectedOutputExample: 'Три цветных круга светофора друг под другом (красный, жёлтый, зелёный) без лишних линий.',
      starterCode: `import turtle

window = turtle.Screen()
window.bgcolor("#222222")
t = turtle.Turtle()
t.hideturtle()
# Нарисуй 3 сигнала светофора с помощью penup, goto и dot!
`,
      hints: [
        'Подними перо один раз в самом начале (`t.penup()`), тогда между кругами не будет лишних линий!',
        'Для каждого цвета: `t.goto(0, 60)` и `t.dot(45, "red")` (потом для 0 и -60).',
      ],
      testMode: 'python',
      testCode: `colors = __turtle__.colors_used
has_red = any('red' in c or c.startswith('#ff0') for c in colors)
has_yellow = any('yellow' in c or 'gold' in c or 'orange' in c for c in colors)
has_green = any('green' in c or 'lime' in c for c in colors)
assert has_red and has_yellow and has_green, 'На светофоре должны быть красный, жёлтый и зелёный цвета!'
assert len(__turtle__.dots) >= 3 or len(__turtle__.polygons) >= 3, 'Нарисуй 3 цветных сигнала (через dot() или закрашенные circle())!'`,
      solutionCode: `import turtle

window = turtle.Screen()
window.bgcolor("#222222")
t = turtle.Turtle()
t.hideturtle()
t.penup()

t.goto(0, 60)
t.dot(45, "red")

t.goto(0, 0)
t.dot(45, "yellow")

t.goto(0, -60)
t.dot(45, "lime")

window.mainloop()`,
    },
    {
      id: 'z1-t9',
      moduleId: 'z1',
      title: 'Флаг-триколор ★',
      difficulty: 'hard',
      isStarred: true,
      category: 'art',
      isMath: true,
      xp: 80,
      runtime: 'turtle',
      description:
        'Особая задача со звёздочкой!\nНарисуй на тёмном фоне флаг из **3 цветных полос** (три закрашенных прямоугольника друг под другом, например белый, синий и красный). Между полосами не должно быть лишних «перечёркивающих» линий — пользуйся `penup()` и `goto()`!',
      expectedOutputExample: 'Три аккуратные закрашенные цветные полосы флага на тёмном фоне.',
      starterCode: `import turtle

window = turtle.Screen()
window.bgcolor("#1a1a2e")
t = turtle.Turtle()
t.speed(0)

# Нарисуй 3 закрашенных прямоугольника разного цвета!
`,
      hints: [
        'Полоса 1: `goto(-90, 60)`, размер 180×40, цвет `"white"`.',
        'Полоса 2: `goto(-90, 20)`, размер 180×40, цвет `"blue"`.',
        'Полоса 3: `goto(-90, -20)`, размер 180×40, цвет `"red"`.',
      ],
      testMode: 'python',
      testCode: `assert len(__turtle__.polygons) >= 3, f'Нужно 3 закрашенные полосы (сейчас закрашено фигур: {len(__turtle__.polygons)})!'
fill_colors = {p['fillColor'].lower() for p in __turtle__.polygons}
assert len(fill_colors) >= 3, 'Все 3 полосы флага должны быть разного цвета!'
assert __turtle__.pen_up_count >= 2, 'Используй penup() при переходе между полосами!'`,
      solutionCode: `import turtle

window = turtle.Screen()
window.bgcolor("#1a1a2e")
t = turtle.Turtle()
t.speed(0)

# Белая полоса
t.penup()
t.goto(-90, 20)
t.pendown()
t.color("white")
t.begin_fill()
t.forward(180); t.left(90); t.forward(40); t.left(90)
t.forward(180); t.left(90); t.forward(40); t.left(90)
t.end_fill()

# Синяя полоса
t.penup()
t.goto(-90, -20)
t.pendown()
t.color("blue")
t.begin_fill()
t.forward(180); t.left(90); t.forward(40); t.left(90)
t.forward(180); t.left(90); t.forward(40); t.left(90)
t.end_fill()

# Красная полоса
t.penup()
t.goto(-90, -60)
t.pendown()
t.color("red")
t.begin_fill()
t.forward(180); t.left(90); t.forward(40); t.left(90)
t.forward(180); t.left(90); t.forward(40); t.left(90)
t.end_fill()

t.hideturtle()
window.mainloop()`,
    },
    {
      id: 'z1-t10',
      moduleId: 'z1',
      title: 'Проект урока: «Цветной домик» ★',
      difficulty: 'hard',
      isStarred: true,
      category: 'art',
      isMath: true,
      xp: 100,
      runtime: 'turtle',
      description:
        'Итоговый проект Урока 1!\nПострой проект **«Цветной домик»** на красивом тёмном фоне:\n1. Задай тёмный фон экрана (`window.bgcolor("black")` или `"#1a1a2e"`).\n2. Нарисуй **синий квадрат** (стены дома, закрашенный `begin_fill`/`end_fill`).\n3. Подними перо (`penup()`), переместись точно на верхний край стен (`goto(...)`) и опусти перо (`pendown()`).\n4. Дорисуй **красную треугольную крышу** (закрашенную `begin_fill`/`end_fill`).',
      expectedOutputExample: 'Тёмный фон, синий квадрат-стены и красная треугольная крыша ровно сверху без лишних линий!',
      starterCode: `import turtle

window = turtle.Screen()
window.bgcolor("#1a1a2e")
t = turtle.Turtle()
t.speed(0)

# Шаг 1: Синие стены (квадрат)

# Шаг 2: Поднять перо и переместиться на крышу

# Шаг 3: Красная треугольная крыша

window.mainloop()
`,
      hints: [
        'Удобные координаты для стен: начни с `t.penup(); t.goto(-60, -70); t.pendown()` и рисуй квадрат 120×120.',
        'Тогда верхний левый угол стен будет ровно в точке `(-60, 50)`! Перелети туда с `penup()` и нарисуй треугольник со стороной 120 и поворотами `left(120)`.',
        'Не забудь цвета: синий (`"blue"` или `"dodgerblue"`) для стен и красный (`"red"`) для крыши!',
      ],
      testMode: 'python',
      testCode: `assert __turtle__.bg_color.lower() not in ('white', '#fff', '#ffffff', ''), 'Задай красивый тёмный фон экрана (например, window.bgcolor("#1a1a2e"))!'
assert len(__turtle__.polygons) >= 2, f'Нужно минимум 2 закрашенные фигуры (стены и крыша), сейчас: {len(__turtle__.polygons)}!'
assert __turtle__.pen_up_count >= 1, 'Подними хвост (penup) перед перелётом к крыше!'
fill_colors = [p['fillColor'].lower() for p in __turtle__.polygons]
has_blue = any('blue' in c or 'cyan' in c or 'navy' in c or c.startswith('#0') or c.startswith('#1') or c.startswith('#2') for c in fill_colors)
has_red = any('red' in c or 'crimson' in c or 'tomato' in c or c.startswith('#f') or c.startswith('#e') or c.startswith('#d') or c.startswith('#c') for c in fill_colors)
assert has_blue, 'Стены домика должны быть синими (например, t.color("blue"))!'
assert has_red, 'Крыша домика должна быть красной (например, t.color("red"))!'`,
      solutionCode: `import turtle

window = turtle.Screen()
window.bgcolor("#1a1a2e")
t = turtle.Turtle()
t.speed(0)

# Синий квадрат (стены)
t.penup()
t.goto(-60, -70)
t.pendown()
t.color("dodgerblue")
t.begin_fill()
t.forward(120)
t.left(90)
t.forward(120)
t.left(90)
t.forward(120)
t.left(90)
t.forward(120)
t.left(90)
t.end_fill()

# Перелетаем наверх к крыше
t.penup()
t.goto(-60, 50)
t.pendown()

# Красная треугольная крыша
t.color("red")
t.begin_fill()
t.forward(120)
t.left(120)
t.forward(120)
t.left(120)
t.forward(120)
t.end_fill()

t.hideturtle()
window.mainloop()`,
    },
  ],
  exam: {
    id: 'exam-z1',
    moduleId: 'z1',
    title: 'Контрольная работа №1 (Zero): Алгоритмика и Turtle',
    description: 'Проверяем знание линейного алгоритма, координатной сетки (X, Y), цветов, заливки и управления пером Черепашки!',
    durationMinutes: 25,
    xpReward: 180,
    questions: [
      {
        id: 'ez1-q1',
        moduleId: 'z1',
        question: 'Какая команда создаёт окно для рисования в модуле turtle?',
        options: ['turtle.Screen()', 'turtle.Window()', 'turtle.Canvas()', 'turtle.Start()'],
        correctIndex: 0,
        explanation: 'Окно экрана создаётся конструктором `turtle.Screen()`.',
        category: 'logic',
        xp: 0,
      },
      {
        id: 'ez1-q2',
        moduleId: 'z1',
        question: 'Где окажется Черепашка после `t.goto(0, -100)`?',
        options: ['Ровно ниже центра на 100 пикселей', 'Правее центра на 100 пикселей', 'Выше центра на 100 пикселей', 'Левее центра на 100 пикселей'],
        correctIndex: 0,
        explanation: 'X = 0 означает центр по горизонтали, Y = -100 — на 100 пикселей вниз.',
        category: 'math',
        xp: 0,
      },
      {
        id: 'ez1-q3',
        moduleId: 'z1',
        question: 'Что сделает команда `t.penup()`?',
        options: ['Поднимет перо, чтобы перемещаться без следа', 'Опустит перо', 'Сотрёт экран', 'Повернёт Черепашку вверх'],
        correctIndex: 0,
        explanation: '`penup()` поднимает перо над холстом.',
        category: 'art',
        xp: 0,
      },
      {
        id: 'ez1-q4',
        moduleId: 'z1',
        question: 'На какой угол поворачивают Черепашку при рисовании равностороннего треугольника?',
        options: ['120°', '60°', '90°', '180°'],
        correctIndex: 0,
        explanation: 'Внешний угол равностороннего треугольника — 360 / 3 = 120°.',
        category: 'math',
        xp: 0,
      },
      {
        id: 'ez1-q5',
        moduleId: 'z1',
        question: 'Какая пара команд нужна для заливки фигуры цветом?',
        options: ['begin_fill() и end_fill()', 'fill_start() и fill_end()', 'color_on() и color_off()', 'paint() и close()'],
        correctIndex: 0,
        explanation: 'Заливка всегда обрамляется `begin_fill()` и `end_fill()`.',
        category: 'art',
        xp: 0,
      },
      {
        id: 'ez1-q6',
        moduleId: 'z1',
        question: 'Какая команда меняет толщину линии Черепашки?',
        options: ['t.pensize(5)', 't.line(5)', 't.big(5)', 't.fat(5)'],
        correctIndex: 0,
        explanation: '`pensize()` (или `width()`) задаёт толщину линии.',
        category: 'art',
        xp: 0,
      },
      {
        id: 'ez1-q7',
        moduleId: 'z1',
        question: 'В какую сторону смотрит Черепашка сразу после создания?',
        options: ['Вправо (0°)', 'Вверх (90°)', 'Влево (180°)', 'Вниз (270°)'],
        correctIndex: 0,
        explanation: 'По умолчанию Черепашка всегда смотрит направо (восток, 0°).',
        category: 'logic',
        xp: 0,
      },
      {
        id: 'ez1-q8',
        moduleId: 'z1',
        question: 'Если Черепашка нарисовала синий квадрат, как перенести её наверх для крыши без лишней черты?',
        options: [
          'penup() → goto(x, y) → pendown()',
          'goto(x, y) → penup()',
          'color("black") → goto(x, y)',
          'clear() → goto(x, y)',
        ],
        correctIndex: 0,
        explanation: 'Сначала поднимаем перо (`penup`), телепортируемся (`goto`), затем снова опускаем (`pendown`).',
        category: 'logic',
        xp: 0,
      },
    ],
    tasks: [
      {
        id: 'ez1-t1',
        moduleId: 'z1',
        title: 'Зелёный закрашенный квадрат',
        difficulty: 'easy',
        category: 'art',
        isMath: true,
        xp: 0,
        runtime: 'turtle',
        description: 'Нарисуй на чёрном фоне закрашенный зелёный квадрат со стороной от 80 пикселей.',
        expectedOutputExample: 'Чёрный фон и закрашенный зелёный квадрат.',
        starterCode: `import turtle

window = turtle.Screen()
# Напиши код ниже
`,
        hints: [],
        testMode: 'python',
        testCode: `assert __turtle__.bg_color.lower() not in ('white', '#fff', '#ffffff', ''), 'Задай чёрный/тёмный фон!'
assert len(__turtle__.polygons) >= 1, 'Закрась квадрат через begin_fill() и end_fill()!'
assert any('green' in c or 'lime' in c for c in __turtle__.colors_used), 'Используй зелёный цвет!'
minx, miny, maxx, maxy = __turtle__.bbox()
assert (maxx - minx) >= 70 and (maxy - miny) >= 70, 'Сделай квадрат не меньше 80×80!'`,
        solutionCode: `import turtle
window = turtle.Screen()
window.bgcolor("black")
t = turtle.Turtle()
t.color("lime")
t.begin_fill()
t.forward(100); t.left(90)
t.forward(100); t.left(90)
t.forward(100); t.left(90)
t.forward(100); t.left(90)
t.end_fill()
window.mainloop()`,
      },
      {
        id: 'ez1-t2',
        moduleId: 'z1',
        title: 'Два столба по координатам',
        difficulty: 'medium',
        category: 'art',
        isMath: true,
        xp: 0,
        runtime: 'turtle',
        description: 'Нарисуй 2 отдельные вертикальные линии: одну слева (x = -80) и одну справа (x = 80), длиной по 100 пикселей, без соединяющей линии между ними.',
        expectedOutputExample: 'Две отдельные вертикальные линии слева и справа.',
        starterCode: `import turtle

t = turtle.Turtle()
# Используй penup(), goto() и pendown()
`,
        hints: [],
        testMode: 'python',
        testCode: `assert __turtle__.pen_up_count >= 1, 'Используй penup()!'
assert len(__turtle__.segments) == 2, 'Должно быть ровно 2 отдельные вертикальные линии!'
assert all(abs(s['x1'] - s['x2']) < 5 for s in __turtle__.segments), 'Обе линии должны быть вертикальными!'
assert abs(__turtle__.segments[0]['x1'] - __turtle__.segments[1]['x1']) >= 60, 'Расположи линии слева и справа друг от друга!'`,
        solutionCode: `import turtle
t = turtle.Turtle()
t.pensize(4)
t.penup(); t.goto(-80, -50); t.pendown(); t.goto(-80, 50)
t.penup(); t.goto(80, -50); t.pendown(); t.goto(80, 50)`,
      },
      {
        id: 'ez1-t3',
        moduleId: 'z1',
        title: 'Ракета (корпус + треугольный нос)',
        difficulty: 'hard',
        category: 'art',
        isMath: true,
        xp: 0,
        runtime: 'turtle',
        description: 'Нарисуй на тёмном фоне 2 закрашенные фигуры разных цветов с использованием `penup()` и `goto()`: прямоугольный корпус и треугольный нос сверху.',
        expectedOutputExample: 'Тёмный фон, закрашенный корпус и цветной треугольный нос сверху.',
        starterCode: `import turtle

window = turtle.Screen()
window.bgcolor("black")
t = turtle.Turtle()
# Нарисуй корпус и нос ракеты
`,
        hints: [],
        testMode: 'python',
        testCode: `assert len(__turtle__.polygons) >= 2, 'Должно быть минимум 2 закрашенные фигуры!'
assert __turtle__.pen_up_count >= 1, 'Используй penup() при переходе к носу!'
assert len({p['fillColor'].lower() for p in __turtle__.polygons}) >= 2, 'Корпус и нос должны быть разного цвета!'`,
        solutionCode: `import turtle
window = turtle.Screen()
window.bgcolor("black")
t = turtle.Turtle()
t.penup(); t.goto(-30, -80); t.pendown()
t.color("silver")
t.begin_fill()
t.forward(60); t.left(90); t.forward(120); t.left(90)
t.forward(60); t.left(90); t.forward(120); t.left(90)
t.end_fill()
t.penup(); t.goto(-30, 40); t.pendown()
t.color("red")
t.begin_fill()
t.forward(60); t.left(120); t.forward(60); t.left(120); t.forward(60)
t.end_fill()
window.mainloop()`,
      },
    ],
  },
};
