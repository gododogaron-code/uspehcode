import { LearningModule } from '../../types';

export const zeroModule4: LearningModule = {
  id: 'z4',
  courseId: 'zero',
  number: 4,
  title: 'Итоговая игра: «Побег из Лабиринта»',
  subtitle: 'Урок 4: собираем полноценную 2D-игру с красными стенами, «взрывом», зелёным порталом и экраном ПОБЕДЫ!',
  icon: 'trophy',
  accentColor: '#DCDCAA',
  theory: [
    {
      id: 'z4-th1',
      title: 'Архитектура 2D-игры «Побег из Лабиринта»',
      summary: 'Из каких частей состоит наша первая настоящая игра на Python',
      content: [
        'Поздравляем — ты дошёл до финального модуля курса **Zero**! Сейчас мы объединим всё, что выучили в Уроках 1–3, в настоящую интерактивную 2D-игру **«Побег из Лабиринта»**.',
        'Как устроена игра (точно по нашему учебному плану):',
        '1. **Тёмный экран** (`window.bgcolor("#0d1117")`), чтобы неоновые цвета светились ярко.',
        '2. **Аватар игрока** в левом углу (`(-200, -130)`) — **бирюзовая Черепашка** (`shape("turtle")`, `color("#00f5d4")`).',
        '3. **Препятствия** — список **красных прямоугольных стен** `walls = [(x, y, w, h), ...]`.',
        '4. **Цель** — **зелёный круг-портал** в противоположном углу (`(190, 120)`).',
      ],
      cheatSheet: [
        { code: 'START_X, START_Y = -200, -130', meaning: 'Стартовая позиция игрока в левом углу' },
        { code: 'walls = [(x, y, w, h), ...]', meaning: 'Список всех красных прямоугольных стен' },
        { code: 'portal.goto(190, 120)', meaning: 'Позиция зелёного круга-портала' },
      ],
      example: {
        title: 'Сцена лабиринта из списка стен',
        code: `import turtle

window = turtle.Screen()
window.bgcolor("#0d1117")
window.title("Побег из Лабиринта")

walls = [
    (-130, -160, 30, 230),
    (-20, -70, 30, 230),
    (90, -160, 30, 230),
]

drawer = turtle.Turtle()
drawer.hideturtle()
drawer.speed(0)

for (x, y, w, h) in walls:
    drawer.penup()
    drawer.goto(x, y)
    drawer.pendown()
    drawer.color("red")
    drawer.begin_fill()
    for _ in range(2):
        drawer.forward(w)
        drawer.left(90)
        drawer.forward(h)
        drawer.left(90)
    drawer.end_fill()

window.mainloop()`,
        explanation: 'Хранить стены в одном списке `walls` очень удобно: тот же список используется и для рисования, и для проверки столкновений!',
      },
      tip: 'Если хранить стены в списке `walls = [(x, y, w, h), ...]`, то добавить новую стену — дело одной строчки!',
    },
    {
      id: 'z4-th2',
      title: 'Проверка столкновения со стеной и «взрыв»',
      summary: 'Как определить, что Черепашка коснулась красного прямоугольника, и вернуть её на старт',
      content: [
        'Пусть стена задана левым нижним углом `(x, y)`, шириной `w` и высотой `h`. Значит, по горизонтали стена занимает отрезок от `x` до `x + w`, а по вертикали — от `y` до `y + h`.',
        'У Черепашки тоже есть размер (примерно 10 пикселей радиуса `pad = 10`). Поэтому игрок касается стены, если его координаты `(px, py)` попали внутрь прямоугольника:',
        '`if x - 10 <= px <= x + w + 10 and y - 10 <= py <= y + h + 10:`',
        'Как только условие сработало — происходит **«взрыв»**: мы рисуем красную/оранжевую вспышку (или мигаем цветом) и мгновенно телепортируем Черепашку на старт `player.goto(START_X, START_Y)`!',
      ],
      cheatSheet: [
        { code: 'px, py = player.xcor(), player.ycor()', meaning: 'Получить координаты игрока' },
        { code: 'x - 10 <= px <= x + w + 10', meaning: 'Проверка попадания по горизонтали' },
        { code: 'y - 10 <= py <= y + h + 10', meaning: 'Проверка попадания по вертикали' },
        { code: 'player.goto(START_X, START_Y)', meaning: 'Мгновенная телепортация на старт!' },
      ],
      example: {
        title: 'Функция проверки всех стен из списка',
        code: `walls = [(-130, -160, 30, 230), (-20, -70, 30, 230)]

def hit_wall(px, py):
    for (x, y, w, h) in walls:
        if x - 10 <= px <= x + w + 10 and y - 10 <= py <= y + h + 10:
            return True
    return False

print("В точке (-115, 0) стена?", hit_wall(-115, 0))
print("В точке (-200, -130) стена?", hit_wall(-200, -130))`,
        explanation: 'Цикл `for` за доли миллисекунды проверяет все стены в списке и сразу возвращает `True`, если игрок задел хоть одну.',
      },
      tip: 'Функция `hit_wall(px, py)` делает игровой код чистым и понятным — её легко вызывать после каждого шага!',
    },
    {
      id: 'z4-th3',
      title: 'Финиш, остановка игры (game_over) и экран «ПОБЕДА!»',
      summary: 'Как правильно остановить управление после победы и показать победную надпись',
      content: [
        'В хорошей игре после победы персонаж должен **остановиться** — нажатия стрелочек больше не должны его двигать.',
        'Для этого заводят логическую переменную-флаг: `game_over = False`. В самом начале каждой функции движения пишут одну строку: `if game_over: return`!',
        'Когда `player.distance(portal) < 30`, мы ставим `game_over = True`, меняем цвет фона (`window.bgcolor("#0b3d20")`) и пишем по центру крупную надпись: `banner.write("ПОБЕДА!", align="center", font=("Arial", 32, "bold"))`!',
      ],
      cheatSheet: [
        { code: 'game_over = False', meaning: 'Флаг: идёт ли сейчас игра' },
        { code: 'if game_over: return', meaning: 'Остановить движение после победы' },
        { code: 'window.bgcolor("#0b3d20")', meaning: 'Праздничная смена цвета экрана' },
        { code: 'banner.write("ПОБЕДА!", ...)', meaning: 'Крупная надпись ПОБЕДА! в центре экрана' },
      ],
      example: {
        title: 'Полная игра «Побег из Лабиринта» (можно играть прямо здесь!)',
        code: `import turtle

window = turtle.Screen()
window.bgcolor("#0d1117")
window.title("Побег из Лабиринта")

START_X, START_Y = -200, -130
game_over = False

walls = [
    (-130, -180, 30, 260),
    (-20, -80, 30, 260),
    (90, -180, 30, 260),
]

drawer = turtle.Turtle()
drawer.hideturtle()
drawer.speed(0)
for (x, y, w, h) in walls:
    drawer.penup(); drawer.goto(x, y); drawer.pendown()
    drawer.color("#ef4444")
    drawer.begin_fill()
    for _ in range(2):
        drawer.forward(w); drawer.left(90); drawer.forward(h); drawer.left(90)
    drawer.end_fill()

portal = turtle.Turtle()
portal.shape("circle"); portal.color("#22c55e"); portal.shapesize(2, 2)
portal.penup(); portal.goto(190, 120)

player = turtle.Turtle()
player.shape("turtle"); player.color("#00f5d4"); player.shapesize(1.3, 1.3)
player.penup(); player.goto(START_X, START_Y)

def check_game():
    global game_over
    px, py = player.xcor(), player.ycor()
    for (x, y, w, h) in walls:
        if x - 10 <= px <= x + w + 10 and y - 10 <= py <= y + h + 10:
            player.dot(28, "orange")
            player.goto(START_X, START_Y)
            return
    if player.distance(portal) < 32:
        game_over = True
        window.bgcolor("#064e3b")
        drawer.penup(); drawer.goto(0, 0); drawer.color("#facc15")
        drawer.write("ПОБЕДА!", align="center", font=("Arial", 32, "bold"))

def move(dx, dy, angle):
    if game_over:
        return
    nx = max(-240, min(240, player.xcor() + dx))
    ny = max(-180, min(180, player.ycor() + dy))
    player.setheading(angle)
    player.goto(nx, ny)
    check_game()

window.listen()
window.onkey(lambda: move(0, 25, 90), "Up")
window.onkey(lambda: move(0, -25, 270), "Down")
window.onkey(lambda: move(-25, 0, 180), "Left")
window.onkey(lambda: move(25, 0, 0), "Right")
window.mainloop()`,
        explanation: 'Запусти и попробуй пройти лабиринт стрелочками! Коснись красной стены — увидишь вспышку «взрыва» и телепорт на старт!',
      },
      tip: 'Обрати внимание, как чисто сработала общая функция `move(dx, dy, angle)` — вместо 4 длинных копий кода!',
    },
  ],
  quizzes: [
    {
      id: 'z4-q1',
      moduleId: 'z4',
      question: 'Зачем в игре «Побег из Лабиринта» нужна переменная `game_over = False`?',
      options: [
        'Чтобы остановить управление Черепашкой после победы',
        'Чтобы ускорить Черепашку',
        'Чтобы удалить все стены',
        'Чтобы включить звук',
      ],
      correctIndex: 0,
      explanation: 'Когда `game_over` становится `True`, строка `if game_over: return` блокирует дальнейшие шаги.',
      category: 'games',
      xp: 15,
    },
    {
      id: 'z4-q2',
      moduleId: 'z4',
      question: 'Почему все стены удобно хранить в списке `walls = [(x, y, w, h), ...]`?',
      options: [
        'Один список сразу используется и для рисования, и для проверки столкновений в цикле for',
        'Без списка `turtle` не умеет рисовать красный цвет',
        'Список делает стены невидимыми',
        'В Python нельзя нарисовать больше одной стены без списка',
      ],
      correctIndex: 0,
      explanation: 'Цикл `for (x, y, w, h) in walls:` избавляет от дублирования кода и позволяет легко добавлять новые уровни.',
      category: 'logic',
      xp: 20,
    },
    {
      id: 'z4-q3',
      moduleId: 'z4',
      question: 'Стена имеет левый нижний угол `x = 100`, ширину `w = 30`. Какой диапазон X занимает эта стена?',
      options: ['От 100 до 130', 'От 70 до 100', 'От 100 до 30', 'От 0 до 130'],
      correctIndex: 0,
      explanation: 'Начало в 100, ширина 30 вправо → правый край находится в `100 + 30 = 130`.',
      category: 'math',
      xp: 15,
    },
    {
      id: 'z4-q4',
      moduleId: 'z4',
      question: 'Что происходит по правилам игры, когда Черепашка касается красной стены?',
      options: [
        'Срабатывает «взрыв» и игрок мгновенно телепортируется на стартовую позицию',
        'Стена исчезает',
        'Экран становится зелёным и появляется «ПОБЕДА!»',
        'Черепашка становится красной и идёт дальше',
      ],
      correctIndex: 0,
      explanation: 'Касание препятствия возвращает игрока на `START_X, START_Y` — приходится проходить лабиринт аккуратно!',
      category: 'games',
      xp: 15,
    },
    {
      id: 'z4-q5',
      moduleId: 'z4',
      question: 'Зачем внутри функции `check_game()` писать `global game_over`?',
      options: [
        'Чтобы изменить внешнюю переменную `game_over` изнутри функции',
        'Чтобы сделать переменную невидимой',
        'Чтобы перевести игру на весь экран',
        'Чтобы запустить цикл заново',
      ],
      correctIndex: 0,
      explanation: 'Без `global game_over` присваивание внутри функции создало бы новую локальную переменную вместо изменения игровой.',
      category: 'logic',
      xp: 20,
    },
    {
      id: 'z4-q6',
      moduleId: 'z4',
      question: 'Что сделает код `nx = max(-240, min(240, player.xcor() + dx))`?',
      options: [
        'Удержит координату X игрока строго в пределах от -240 до 240',
        'Всегда поставит игрока в точку 240',
        'Телепортирует игрока в случайную точку',
        'Увеличит скорость в 240 раз',
      ],
      correctIndex: 0,
      explanation: 'Комбинация `max(минимум, min(максимум, значение))` — классический приём clamp для границ экрана.',
      category: 'math',
      xp: 20,
    },
    {
      id: 'z4-q7',
      moduleId: 'z4',
      question: 'Почему при проверке столкновения с прямоугольником часто добавляют запас `pad = 10` (`x - 10 <= px <= x + w + 10`)?',
      options: [
        'Потому что у самой Черепашки есть размер корпуса, а не только 1 точка в центре',
        'Чтобы Черепашка шла на 10 пикселей быстрее',
        'Чтобы стены стали синими',
        'Это обязательное правило синтаксиса Python',
      ],
      correctIndex: 0,
      explanation: 'Запас (hitbox padding) учитывает радиус тела Черепашки, чтобы столкновение срабатывало ровно в момент касания краем.',
      category: 'games',
      xp: 20,
    },
    {
      id: 'z4-q8',
      moduleId: 'z4',
      question: 'Что выведет надпись «ПОБЕДА!» точно по центру холста?',
      options: [
        'drawer.goto(0, 0); drawer.write("ПОБЕДА!", align="center", font=("Arial", 32, "bold"))',
        'print("ПОБЕДА!")',
        'window.title("ПОБЕДА!")',
        'player.color("ПОБЕДА!")',
      ],
      correctIndex: 0,
      explanation: '`goto(0, 0)` ставит перо в центр, а `align="center"` выравнивает надпись ровно посередине.',
      category: 'art',
      xp: 15,
    },
    {
      id: 'z4-q9',
      moduleId: 'z4',
      question: 'Что делает `return` внутри `if game_over: return`?',
      options: [
        'Мгновенно завершает выполнение функции, не выполняя строки ниже',
        'Перезапускает игру с начала',
        'Закрывает браузер',
        'Повторяет функцию 2 раза',
      ],
      correctIndex: 0,
      explanation: '`return` немедленно выходит из функции — поэтому движения после окончания игры не происходит.',
      category: 'logic',
      xp: 15,
    },
    {
      id: 'z4-q10',
      moduleId: 'z4',
      question: 'Какая комбинация элементов образует нашу итоговую игру «Побег из Лабиринта»?',
      options: [
        'Тёмный экран, красные стены, зелёный круг-портал, бирюзовая Черепашка и стрелки',
        'Белый экран и один чёрный треугольник',
        'Только текстовый вывод через print()',
        'Одна бесконечная спираль без управления',
      ],
      correctIndex: 0,
      explanation: 'Именно эти 5 компонентов делают игру яркой, понятной и увлекательной!',
      category: 'games',
      xp: 15,
    },
  ],
  tasks: [
    {
      id: 'z4-t1',
      moduleId: 'z4',
      title: 'Этап 1: Тёмная арена и бирюзовая Черепашка',
      difficulty: 'easy',
      category: 'games',
      isMath: false,
      xp: 50,
      runtime: 'turtle',
      description:
        'Начинаем собирать «Побег из Лабиринта»!\n1. Задай тёмный фон экрана (`#0d1117` или `black`) и заголовок `window.title("Побег из Лабиринта")`.\n2. Создай игрока `player` — бирюзовая (`"#00f5d4"` или `"cyan"` / `"turquoise"`) Черепашка (`shape("turtle")`) с поднятым пером в левом нижнем углу (`x <= -150`, `y <= -80`).',
      expectedOutputExample: 'Тёмный экран, в левом нижнем углу ждёт старта бирюзовая Черепашка.',
      starterCode: `import turtle

window = turtle.Screen()
# Задай фон, заголовок и создай игрока player в левом углу!
`,
      hints: [
        'Фон: `window.bgcolor("#0d1117")`, заголовок: `window.title("Побег из Лабиринта")`.',
        'Игрок: `player.shape("turtle")`, `player.color("#00f5d4")`, `player.penup()`, `player.goto(-200, -130)`.',
      ],
      testMode: 'python',
      testCode: `assert __turtle__.bg_color.lower() not in ('white', '#fff', '#ffffff', ''), 'Сделай тёмный фон экрана!'
turtles = [t for t in __turtle__.turtles if t._shape == 'turtle']
assert len(turtles) >= 1, 'Создай игрока с формой shape("turtle")!'
p = turtles[0]
assert p._x <= -140 and p._y <= -70, f'Поставь игрока в левый нижний угол (сейчас {int(p._x)}, {int(p._y)})!'
assert not p._pen_down, 'Подними перо игрока командой player.penup()!'`,
      solutionCode: `import turtle

window = turtle.Screen()
window.bgcolor("#0d1117")
window.title("Побег из Лабиринта")

player = turtle.Turtle()
player.shape("turtle")
player.color("#00f5d4")
player.shapesize(1.3, 1.3)
player.penup()
player.goto(-200, -130)

window.mainloop()`,
    },
    {
      id: 'z4-t2',
      moduleId: 'z4',
      title: 'Этап 2: Красные стены лабиринта и зелёный портал',
      difficulty: 'medium',
      category: 'games',
      isMath: true,
      xp: 65,
      runtime: 'turtle',
      description:
        'Построй карту лабиринта на тёмном экране:\n1. Создай список минимум из **3 красных прямоугольных стен** `walls = [(x, y, w, h), ...]` и нарисуй их закрашенными в цикле `for`.\n2. Создай **зелёный круг-портал** (`shape("circle")`, цвет `"lime"` или `"green"`) в правой части экрана (`x >= 140`).',
      expectedOutputExample: 'Тёмный экран, 3 красные стены лабиринта и зелёный круг-портал справа.',
      starterCode: `import turtle

window = turtle.Screen()
window.bgcolor("#0d1117")

walls = [
    (-130, -170, 30, 240),
    (-20, -70, 30, 240),
    (90, -170, 30, 240),
]

# Нарисуй стены из списка walls и создай зелёный портал!
`,
      hints: [
        'В цикле `for (x, y, w, h) in walls:` нарисуй закрашенный красный прямоугольник.',
        'Создай `portal = turtle.Turtle()`, `portal.shape("circle")`, `portal.color("lime")`, `portal.shapesize(2, 2)`, `portal.penup()`, `portal.goto(190, 120)`.',
      ],
      testMode: 'python',
      testCode: `assert len(__turtle__.polygons) >= 3, f'Нужно минимум 3 закрашенные красные стены (сейчас {len(__turtle__.polygons)})!'
assert any('red' in p['fillColor'].lower() or p['fillColor'].lower().startswith('#ef') or p['fillColor'].lower().startswith('#ff') for p in __turtle__.polygons), 'Стены должны быть красными!'
circles = [t for t in __turtle__.turtles if t._shape == 'circle']
assert len(circles) >= 1, 'Создай зелёный портал с формой shape("circle")!'
assert circles[0]._x >= 130, 'Поставь портал в правой части экрана (x >= 140)!'`,
      solutionCode: `import turtle

window = turtle.Screen()
window.bgcolor("#0d1117")

walls = [
    (-130, -170, 30, 240),
    (-20, -70, 30, 240),
    (90, -170, 30, 240),
]

drawer = turtle.Turtle()
drawer.hideturtle()
drawer.speed(0)
for (x, y, w, h) in walls:
    drawer.penup(); drawer.goto(x, y); drawer.pendown()
    drawer.color("#ef4444")
    drawer.begin_fill()
    for _ in range(2):
        drawer.forward(w); drawer.left(90); drawer.forward(h); drawer.left(90)
    drawer.end_fill()

portal = turtle.Turtle()
portal.shape("circle")
portal.color("lime")
portal.shapesize(2, 2)
portal.penup()
portal.goto(190, 120)

window.mainloop()`,
    },
    {
      id: 'z4-t3',
      moduleId: 'z4',
      title: 'Этап 3: Функция столкновения с прямоугольной стеной',
      difficulty: 'medium',
      category: 'logic',
      isMath: true,
      xp: 70,
      runtime: 'console',
      description:
        'Напиши и проверь главную математическую функцию нашей игры — `hit_wall(px, py, walls)`!\nОна принимает координаты игрока `(px, py)` и список стен `walls` вида `(x, y, w, h)`. Функция должна вернуть `True`, если точка `(px, py)` попала внутрь любой стены (с запасом `10` пикселей по краям: `x - 10 <= px <= x + w + 10` и `y - 10 <= py <= y + h + 10`), иначе `False`!',
      expectedOutputExample: 'True\nFalse',
      starterCode: `def hit_wall(px, py, walls):
    # Проверь каждую стену (x, y, w, h) в списке walls
    return False

test_walls = [(-130, -170, 30, 240), (90, -170, 30, 240)]
print(hit_wall(-115, 0, test_walls))
print(hit_wall(-200, -130, test_walls))
`,
      hints: [
        'Внутри: `for (x, y, w, h) in walls:` и условие `if x - 10 <= px <= x + w + 10 and y - 10 <= py <= y + h + 10: return True`.',
        'После цикла верни `return False`.',
      ],
      testMode: 'python',
      testCode: `w = [(-130, -170, 30, 240), (90, -170, 30, 240)]
assert hit_wall(-115, 0, w) is True, 'Точка (-115, 0) внутри первой стены — должно вернуть True!'
assert hit_wall(105, -50, w) is True, 'Точка (105, -50) внутри второй стены — должно вернуть True!'
assert hit_wall(-200, -130, w) is False, 'Точка (-200, -130) свободна — должно вернуть False!'
assert hit_wall(0, 0, w) is False, 'Точка (0, 0) свободна — должно вернуть False!'`,
      solutionCode: `def hit_wall(px, py, walls):
    for (x, y, w, h) in walls:
        if x - 10 <= px <= x + w + 10 and y - 10 <= py <= y + h + 10:
            return True
    return False

test_walls = [(-130, -170, 30, 240), (90, -170, 30, 240)]
print(hit_wall(-115, 0, test_walls))
print(hit_wall(-200, -130, test_walls))`,
    },
    {
      id: 'z4-t4',
      moduleId: 'z4',
      title: 'Этап 4: «Взрыв» и телепорт при касании стены',
      difficulty: 'medium',
      category: 'games',
      isMath: true,
      xp: 80,
      runtime: 'turtle',
      description:
        'Бирюзовый игрок стартует в `(-180, 0)`, а впереди стоит красная стена `(-80, -120, 30, 240)`. Привяжи стрелку `"Right"` (шаг 25px). Как только игрок задевает стену, нарисуй оранжевую точку-«взрыв» (`player.dot(26, "orange")`) и мгновенно телепортируй игрока обратно на `(-180, 0)`!',
      expectedOutputExample: 'Игрок идёт вправо, врезается в красную стену → вспышка «взрыва» и телепорт на (-180, 0)!',
      starterCode: `import turtle

window = turtle.Screen()
window.bgcolor("#0d1117")
START_X, START_Y = -180, 0
walls = [(-80, -120, 30, 240)]

drawer = turtle.Turtle()
drawer.hideturtle(); drawer.speed(0)
for (x, y, w, h) in walls:
    drawer.penup(); drawer.goto(x, y); drawer.pendown()
    drawer.color("red"); drawer.begin_fill()
    for _ in range(2):
        drawer.forward(w); drawer.left(90); drawer.forward(h); drawer.left(90)
    drawer.end_fill()

player = turtle.Turtle()
player.shape("turtle"); player.color("#00f5d4"); player.penup()
player.goto(START_X, START_Y)

# Напиши движение вправо по "Right" с проверкой столкновения и «взрывом»!
`,
      hints: [
        'Внутри `go_right()`: сдвинь `player.setx(player.xcor() + 25)`.',
        'Проверь каждую стену `(x, y, w, h)` в `walls`: если `x - 10 <= player.xcor() <= x + w + 10 and y - 10 <= player.ycor() <= y + h + 10:`, то `player.dot(26, "orange")` и `player.goto(START_X, START_Y)`.',
      ],
      testMode: 'python',
      testCode: `assert 'Right' in __turtle__.key_bindings, 'Привяжи клавишу "Right"!'
p = [t for t in __turtle__.turtles if t._shape == 'turtle'][0]
teleported = False
for _ in range(8):
    before = p._x
    __turtle__.press_key('Right')
    if p._x < before - 30:
        teleported = True
        break
assert teleported, 'При касании красной стены игрок должен телепортироваться назад на старт (-180, 0)!'
assert len(__turtle__.dots) >= 1, 'Добавь эффект «взрыва» командой player.dot(26, "orange")!'`,
      solutionCode: `import turtle

window = turtle.Screen()
window.bgcolor("#0d1117")
START_X, START_Y = -180, 0
walls = [(-80, -120, 30, 240)]

drawer = turtle.Turtle()
drawer.hideturtle(); drawer.speed(0)
for (x, y, w, h) in walls:
    drawer.penup(); drawer.goto(x, y); drawer.pendown()
    drawer.color("red"); drawer.begin_fill()
    for _ in range(2):
        drawer.forward(w); drawer.left(90); drawer.forward(h); drawer.left(90)
    drawer.end_fill()

player = turtle.Turtle()
player.shape("turtle"); player.color("#00f5d4"); player.penup()
player.goto(START_X, START_Y)

def go_right():
    player.setx(player.xcor() + 25)
    px, py = player.xcor(), player.ycor()
    for (x, y, w, h) in walls:
        if x - 10 <= px <= x + w + 10 and y - 10 <= py <= y + h + 10:
            player.dot(26, "orange")
            player.goto(START_X, START_Y)

window.listen()
window.onkey(go_right, "Right")
window.mainloop()`,
    },
    {
      id: 'z4-t5',
      moduleId: 'z4',
      title: 'Этап 5: Экран «ПОБЕДА!» и остановка игры',
      difficulty: 'medium',
      category: 'games',
      isMath: false,
      xp: 85,
      runtime: 'turtle',
      description:
        'Игрок стартует в `(0, 0)`, а зелёный портал стоит в `(75, 0)`. При нажатии `"Right"` игрок шагает на `25px`. Когда он достигает портала (`distance < 30`):\n1. Ставится `game_over = True` — дальнейшие нажатия `"Right"` больше НЕ двигают игрока!\n2. Экран меняет цвет (`window.bgcolor("#064e3b")`).\n3. Появляется крупная надпись `"ПОБЕДА!"`.',
      expectedOutputExample: '3 шага вправо → смена фона, надпись «ПОБЕДА!» и остановка движения.',
      starterCode: `import turtle

window = turtle.Screen()
window.bgcolor("#0d1117")
game_over = False

portal = turtle.Turtle()
portal.shape("circle"); portal.color("lime"); portal.shapesize(2, 2)
portal.penup(); portal.goto(75, 0)

player = turtle.Turtle()
player.shape("turtle"); player.color("#00f5d4"); player.penup()

# Напиши движение по "Right", проверку победы и блокировку через game_over!
`,
      hints: [
        'В начале `go_right()`: `global game_over` и `if game_over: return`.',
        'При `player.distance(portal) < 30`: `game_over = True`, `window.bgcolor("#064e3b")`, `player.write("ПОБЕДА!", align="center", font=("Arial", 28, "bold"))`.',
      ],
      testMode: 'python',
      testCode: `assert 'Right' in __turtle__.key_bindings, 'Привяжи "Right"!'
p = [t for t in __turtle__.turtles if t._shape == 'turtle'][0]
bg0 = __turtle__.bg_color.lower()
for _ in range(4):
    __turtle__.press_key('Right')
assert __turtle__.bg_color.lower() != bg0, 'Экран должен поменять цвет при победе!'
assert any('победа' in t['text'].lower() for t in __turtle__.texts), 'Напиши крупно «ПОБЕДА!»!'
x_after_win = p._x
__turtle__.press_key('Right')
__turtle__.press_key('Right')
assert p._x == x_after_win, 'После победы игра должна остановиться (используй флаг game_over = True)!'`,
      solutionCode: `import turtle

window = turtle.Screen()
window.bgcolor("#0d1117")
game_over = False

portal = turtle.Turtle()
portal.shape("circle"); portal.color("lime"); portal.shapesize(2, 2)
portal.penup(); portal.goto(75, 0)

player = turtle.Turtle()
player.shape("turtle"); player.color("#00f5d4"); player.penup()

def go_right():
    global game_over
    if game_over:
        return
    player.setx(player.xcor() + 25)
    if player.distance(portal) < 30:
        game_over = True
        window.bgcolor("#064e3b")
        player.write("ПОБЕДА!", align="center", font=("Arial", 28, "bold"))

window.listen()
window.onkey(go_right, "Right")
window.mainloop()`,
    },
    {
      id: 'z4-t6',
      moduleId: 'z4',
      title: 'ФИНАЛЬНЫЙ ПРОЕКТ: 2D-игра «Побег из Лабиринта» ★',
      difficulty: 'hard',
      isStarred: true,
      category: 'games',
      isMath: true,
      xp: 150,
      runtime: 'turtle',
      description:
        'ГЛАВНЫЙ ПРОЕКТ КУРСА ZERO!\nСобери полную интерактивную 2D-игру **«Побег из Лабиринта»** целиком:\n- Тёмный экран (`window.bgcolor("#0d1117")`)\n- Бирюзовая Черепашка (`shape("turtle")`) в левом углу (`(-200, -130)`)\n- Минимум **3 красные прямоугольные стены** в списке `walls`\n- **Зелёный круг-портал** (`shape("circle")`) в правом углу (`(190, 120)`)\n- Управление на все 4 стрелки (`Up`, `Down`, `Left`, `Right`)\n- Касание красной стены → «взрыв» и телепортация на старт\n- Касание зелёного портала → смена цвета экрана, остановка игры (`game_over = True`) и надпись **«ПОБЕДА!»**.\n\nПосле проверки обязательно сыграй в свою игру сам прямо на экране!',
      expectedOutputExample: 'Полноценная игра «Побег из Лабиринта» — можно управлять стрелками, обходить красные стены и дойти до портала!',
      starterCode: `import turtle

window = turtle.Screen()
window.bgcolor("#0d1117")
window.title("Побег из Лабиринта")

START_X, START_Y = -200, -130
game_over = False

walls = [
    (-130, -180, 30, 260),
    (-20, -80, 30, 260),
    (90, -180, 30, 260),
]

# 1. Нарисуй красные стены из списка walls

# 2. Создай зелёный круг-портал в (190, 120)

# 3. Создай бирюзовую Черепашку-игрока в (START_X, START_Y)

# 4. Напиши проверку стен («взрыв» + старт) и портала («ПОБЕДА!» + остановка)

# 5. Привяжи 4 стрелки Up, Down, Left, Right!

window.mainloop()
`,
      hints: [
        'Используй общую функцию `move(dx, dy, angle)` и проверяй `if game_over: return` в её начале.',
        'Для стен проверяй `x - 10 <= px <= x + w + 10 and y - 10 <= py <= y + h + 10` — при попадании ставь `player.dot(28, "orange")` и `player.goto(START_X, START_Y)`.',
        'Для портала проверяй `player.distance(portal) < 32` — меняй фон `window.bgcolor("#064e3b")`, ставь `game_over = True` и пиши `write("ПОБЕДА!", align="center", font=("Arial", 32, "bold"))`.',
      ],
      testMode: 'python',
      testCode: `assert __turtle__.bg_color.lower() not in ('white', '#fff', '#ffffff', ''), 'Задай тёмный фон арены!'
assert len(__turtle__.polygons) >= 3, 'Нарисуй минимум 3 закрашенные красные стены!'
for k in ('Up', 'Down', 'Left', 'Right'):
    assert k in __turtle__.key_bindings, f'Привяжи клавишу "{k}"!'
players = [t for t in __turtle__.turtles if t._shape == 'turtle']
portals = [t for t in __turtle__.turtles if t._shape == 'circle']
assert len(players) >= 1 and len(portals) >= 1, 'Нужны и Черепашка-игрок (turtle), и круг-портал (circle)!'
p = players[0]
portal = portals[0]
start_x = p._x
# Проверяем движение
__turtle__.press_key('Up')
assert p._y != -130 or p._x != start_x, 'Стрелка Up должна двигать игрока!'
# Телепортируем игрока рядом с порталом и шагаем к нему — проверяем победу!
p.goto(portal._x - 20, portal._y)
bg_before = __turtle__.bg_color.lower()
__turtle__.press_key('Right')
assert __turtle__.bg_color.lower() != bg_before, 'При достижении портала экран должен сменить цвет!'
assert any('победа' in t['text'].lower() for t in __turtle__.texts), 'При победе должна появиться надпись «ПОБЕДА!»!'`,
      solutionCode: `import turtle

window = turtle.Screen()
window.bgcolor("#0d1117")
window.title("Побег из Лабиринта")

START_X, START_Y = -200, -130
game_over = False

walls = [
    (-130, -180, 30, 260),
    (-20, -80, 30, 260),
    (90, -180, 30, 260),
]

drawer = turtle.Turtle()
drawer.hideturtle()
drawer.speed(0)
for (x, y, w, h) in walls:
    drawer.penup(); drawer.goto(x, y); drawer.pendown()
    drawer.color("#ef4444")
    drawer.begin_fill()
    for _ in range(2):
        drawer.forward(w); drawer.left(90); drawer.forward(h); drawer.left(90)
    drawer.end_fill()

portal = turtle.Turtle()
portal.shape("circle")
portal.color("#22c55e")
portal.shapesize(2, 2)
portal.penup()
portal.goto(190, 120)

player = turtle.Turtle()
player.shape("turtle")
player.color("#00f5d4")
player.shapesize(1.3, 1.3)
player.penup()
player.goto(START_X, START_Y)

def check_game():
    global game_over
    px, py = player.xcor(), player.ycor()
    for (x, y, w, h) in walls:
        if x - 10 <= px <= x + w + 10 and y - 10 <= py <= y + h + 10:
            player.dot(28, "orange")
            player.goto(START_X, START_Y)
            return
    if player.distance(portal) < 32:
        game_over = True
        window.bgcolor("#064e3b")
        drawer.penup(); drawer.goto(0, 0); drawer.color("#facc15")
        drawer.write("ПОБЕДА!", align="center", font=("Arial", 32, "bold"))

def move(dx, dy, angle):
    if game_over:
        return
    nx = max(-240, min(240, player.xcor() + dx))
    ny = max(-180, min(180, player.ycor() + dy))
    player.setheading(angle)
    player.goto(nx, ny)
    check_game()

window.listen()
window.onkey(lambda: move(0, 25, 90), "Up")
window.onkey(lambda: move(0, -25, 270), "Down")
window.onkey(lambda: move(-25, 0, 180), "Left")
window.onkey(lambda: move(25, 0, 0), "Right")
window.mainloop()`,
    },
  ],
  exam: {
    id: 'exam-z4',
    moduleId: 'z4',
    title: 'Финальный экзамен курса Zero: Turtle и 2D-игры',
    description: 'Итоговая проверка всего курса Zero (Модуль Turtle): алгоритмы, координаты, циклы, списки, функции и игровая логика!',
    durationMinutes: 25,
    xpReward: 280,
    questions: [
      {
        id: 'ez4-q1',
        moduleId: 'z4',
        question: 'Какая команда поднимает перо, чтобы Черепашка не оставляла следа?',
        options: ['player.penup()', 'player.pendown()', 'player.hide()', 'player.clear()'],
        correctIndex: 0,
        explanation: '`penup()` отключает рисование следа.',
        category: 'art',
        xp: 0,
      },
      {
        id: 'ez4-q2',
        moduleId: 'z4',
        question: 'Какой угол поворота нужен в цикле `for i in range(3):`, чтобы нарисовать треугольную крышу?',
        options: ['120°', '60°', '90°', '45°'],
        correctIndex: 0,
        explanation: '360 / 3 = 120°.',
        category: 'math',
        xp: 0,
      },
      {
        id: 'ez4-q3',
        moduleId: 'z4',
        question: 'Как перебирать 4 цвета из списка `colors` по кругу в цикле на 100 шагов?',
        options: ['colors[i % 4]', 'colors[i * 4]', 'colors[4]', 'colors[i + 4]'],
        correctIndex: 0,
        explanation: 'Остаток `i % 4` всегда даёт индекс 0, 1, 2 или 3.',
        category: 'math',
        xp: 0,
      },
      {
        id: 'ez4-q4',
        moduleId: 'z4',
        question: 'Что нужно написать, чтобы окно начало реагировать на клавиши `onkey`?',
        options: ['window.listen()', 'window.play()', 'window.read()', 'player.listen()'],
        correctIndex: 0,
        explanation: '`window.listen()` включает прослушивание клавиатуры.',
        category: 'games',
        xp: 0,
      },
      {
        id: 'ez4-q5',
        moduleId: 'z4',
        question: 'Какой метод измеряет расстояние между игроком и зелёным порталом?',
        options: ['player.distance(portal)', 'player.length(portal)', 'player.range(portal)', 'portal.gap(player)'],
        correctIndex: 0,
        explanation: '`distance()` возвращает точное расстояние в пикселях.',
        category: 'games',
        xp: 0,
      },
      {
        id: 'ez4-q6',
        moduleId: 'z4',
        question: 'Зачем в функции движения в начале проверяют `if game_over: return`?',
        options: [
          'Чтобы после победы Черепашка перестала двигаться',
          'Чтобы Черепашка телепортировалась на старт',
          'Чтобы стереть стены',
          'Чтобы увеличить размер экрана',
        ],
        correctIndex: 0,
        explanation: '`return` прерывает выполнение шага, останавливая игру.',
        category: 'logic',
        xp: 0,
      },
      {
        id: 'ez4-q7',
        moduleId: 'z4',
        question: 'Стена задана как `(50, -40, 20, 100)` (`x, y, w, h`). Какая у неё верхняя координата Y?',
        options: ['60', '100', '-140', '70'],
        correctIndex: 0,
        explanation: 'Нижний край y = -40, высота h = 100 → верхний край `-40 + 100 = 60`.',
        category: 'math',
        xp: 0,
      },
      {
        id: 'ez4-q8',
        moduleId: 'z4',
        question: 'Как задать Черепашке бирюзовый цвет и форму настоящей Черепашки?',
        options: [
          'player.shape("turtle"); player.color("#00f5d4")',
          'player.skin("turtle"); player.paint("cyan")',
          'window.shape("turtle"); window.bgcolor("cyan")',
          'turtle.make("turtle", "cyan")',
        ],
        correctIndex: 0,
        explanation: 'Форма задаётся через `shape()`, а цвет — через `color()`.',
        category: 'art',
        xp: 0,
      },
      {
        id: 'ez4-q9',
        moduleId: 'z4',
        question: 'Что произойдёт, если в `window.onkey(go_left(), "Left")` случайно поставить скобки `()`?',
        options: [
          'Функция вызовется 1 раз сразу, а кнопка «Влево» работать не будет',
          'Черепашка пойдёт в два раза быстрее',
          'Игра выиграет сама',
          'Ничего страшного, всё будет работать одинаково',
        ],
        correctIndex: 0,
        explanation: 'В `onkey` всегда передаётся ссылка на функцию без скобок: `window.onkey(go_left, "Left")`.',
        category: 'logic',
        xp: 0,
      },
      {
        id: 'ez4-q10',
        moduleId: 'z4',
        question: 'Какой командой нарисовать вспышку «взрыва» в текущей точке Черепашки?',
        options: ['player.dot(28, "orange")', 'player.boom(28)', 'window.dot("orange")', 'player.explode()'],
        correctIndex: 0,
        explanation: '`player.dot(размер, цвет)` мгновенно рисует цветной круг-вспышку в точке Черепашки.',
        category: 'art',
        xp: 0,
      },
    ],
    tasks: [
      {
        id: 'ez4-t1',
        moduleId: 'z4',
        title: 'Спираль на 36 шагов с 3 цветами',
        difficulty: 'easy',
        category: 'art',
        isMath: true,
        xp: 0,
        runtime: 'turtle',
        description: 'Нарисуй на чёрном фоне растущую спираль (минимум 36 шагов, минимум 3 цвета, шаг растёт через переменную `step`).',
        expectedOutputExample: 'Трёхцветная растущая спираль на чёрном фоне.',
        starterCode: `import turtle

window = turtle.Screen()
window.bgcolor("black")
t = turtle.Turtle()
t.speed(0)
# Нарисуй спираль!
`,
        hints: [],
        testMode: 'python',
        testCode: `assert 'for ' in __source__, 'Используй цикл for!'
assert len(__turtle__.segments) >= 36, 'Нужно минимум 36 отрезков!'
assert len({s['color'].lower() for s in __turtle__.segments}) >= 3, 'Используй минимум 3 цвета!'`,
        solutionCode: `import turtle
window = turtle.Screen()
window.bgcolor("black")
t = turtle.Turtle()
t.speed(0)
colors = ["cyan", "magenta", "yellow"]
step = 5
for i in range(40):
    t.color(colors[i % 3])
    t.forward(step)
    t.left(60)
    step = step + 4
window.mainloop()`,
      },
      {
        id: 'ez4-t2',
        moduleId: 'z4',
        title: 'Две стены и зелёный портал',
        difficulty: 'medium',
        category: 'games',
        isMath: true,
        xp: 0,
        runtime: 'turtle',
        description: 'Нарисуй на тёмном фоне 2 закрашенные красные стены и поставь зелёный круг-портал (`shape("circle")`).',
        expectedOutputExample: 'Тёмная арена с 2 красными стенами и зелёным порталом.',
        starterCode: `import turtle

window = turtle.Screen()
window.bgcolor("#0d1117")
# Нарисуй 2 красные стены и поставь зелёный портал!
`,
        hints: [],
        testMode: 'python',
        testCode: `assert len(__turtle__.polygons) >= 2, 'Нужно минимум 2 закрашенные стены!'
circles = [t for t in __turtle__.turtles if t._shape == 'circle']
assert len(circles) >= 1, 'Создай портал с формой shape("circle")!'`,
        solutionCode: `import turtle
window = turtle.Screen()
window.bgcolor("#0d1117")
d = turtle.Turtle(); d.hideturtle(); d.speed(0)
for (x, y, w, h) in [(-100, -80, 30, 160), (40, -60, 30, 160)]:
    d.penup(); d.goto(x, y); d.pendown(); d.color("red"); d.begin_fill()
    for _ in range(2):
        d.forward(w); d.left(90); d.forward(h); d.left(90)
    d.end_fill()
portal = turtle.Turtle(); portal.shape("circle"); portal.color("lime"); portal.shapesize(2, 2); portal.penup(); portal.goto(160, 80)
window.mainloop()`,
      },
      {
        id: 'ez4-t3',
        moduleId: 'z4',
        title: 'Мини-лабиринт с победой',
        difficulty: 'hard',
        category: 'games',
        isMath: true,
        xp: 0,
        runtime: 'turtle',
        description: 'Игрок (turtle) в `(0, 0)`, зелёный портал (circle) в `(60, 0)`. Сделай шаг вправо по `"Right"` (20px). При `distance < 25` смени фон экрана, напиши `"ПОБЕДА!"` и заблокируй движение флагом `game_over = True`.',
        expectedOutputExample: 'Игрок доходит до портала → смена фона, надпись «ПОБЕДА!» и остановка.',
        starterCode: `import turtle

window = turtle.Screen()
window.bgcolor("#0d1117")
game_over = False

portal = turtle.Turtle()
portal.shape("circle"); portal.color("lime"); portal.penup(); portal.goto(60, 0)
player = turtle.Turtle()
player.shape("turtle"); player.color("#00f5d4"); player.penup()
# Напиши управление и условие победы!
`,
        hints: [],
        testMode: 'python',
        testCode: `assert 'Right' in __turtle__.key_bindings, 'Привяжи "Right"!'
p = [t for t in __turtle__.turtles if t._shape == 'turtle'][0]
bg0 = __turtle__.bg_color.lower()
for _ in range(4):
    __turtle__.press_key('Right')
assert __turtle__.bg_color.lower() != bg0, 'Смени цвет фона при победе!'
assert any('победа' in t['text'].lower() for t in __turtle__.texts), 'Напиши «ПОБЕДА!»!'
x_win = p._x
__turtle__.press_key('Right')
assert p._x == x_win, 'Останови движение флагом game_over = True!'`,
        solutionCode: `import turtle
window = turtle.Screen()
window.bgcolor("#0d1117")
game_over = False
portal = turtle.Turtle(); portal.shape("circle"); portal.color("lime"); portal.penup(); portal.goto(60, 0)
player = turtle.Turtle(); player.shape("turtle"); player.color("#00f5d4"); player.penup()
def go():
    global game_over
    if game_over:
        return
    player.setx(player.xcor() + 20)
    if player.distance(portal) < 25:
        game_over = True
        window.bgcolor("darkgreen")
        player.write("ПОБЕДА!", align="center", font=("Arial", 24, "bold"))
window.listen()
window.onkey(go, "Right")
window.mainloop()`,
      },
    ],
  },
};
