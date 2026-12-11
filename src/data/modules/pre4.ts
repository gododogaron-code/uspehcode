import { LearningModule } from '../../types';

export const preModule4: LearningModule = {
  id: 'pb4',
  courseId: 'pre-beginner',
  number: 4,
  title: 'Холст Canvas и итоговые GUI-проекты',
  subtitle: 'Модуль 4: рисование и анимация на tk.Canvas + итоговые приложения: Светофор, Кликер, Викторина и Калькулятор',
  icon: 'trophy',
  accentColor: '#DCDCAA',
  theory: [
    {
      id: 'pb4-th1',
      title: 'Холст tk.Canvas — рисуем геометрию внутри окна!',
      summary: 'Координаты Canvas (от левого верхнего угла) и создание прямоугольников, кругов и линий',
      content: [
        'В Tkinter есть мощный графический виджет **`tk.Canvas`** — настоящий холст для рисования прямо внутри оконного приложения!',
        '**Важное отличие от `turtle`**: у `Canvas` точка `(0, 0)` находится в **левом верхнем углу** холста! Ось X идёт вправо, а ось Y — **вниз**.',
        'Фигуры рисуются по координатам левого верхнего `(x1, y1)` и правого нижнего `(x2, y2)` углов: `canvas.create_rectangle(x1, y1, x2, y2, fill="blue")`, `canvas.create_oval(...)`, `canvas.create_line(...)`, `canvas.create_text(...)`.',
      ],
      cheatSheet: [
        { code: 'c = tk.Canvas(root, width=300, height=200, bg="black")', meaning: 'Создать холст 300×200' },
        { code: 'c.create_rectangle(20, 20, 120, 90, fill="blue")', meaning: 'Нарисовать прямоугольник' },
        { code: 'c.create_oval(50, 50, 110, 110, fill="yellow")', meaning: 'Нарисовать круг или овал' },
        { code: 'c.create_line(0, 0, 300, 200, fill="lime", width=3)', meaning: 'Провести линию' },
        { code: 'c.create_text(150, 30, text="Привет!", fill="white")', meaning: 'Написать текст на холсте' },
      ],
      example: {
        title: 'Смайлик на tk.Canvas',
        code: `import tkinter as tk

root = tk.Tk()
root.title("Холст Canvas")
root.geometry("340x250")

c = tk.Canvas(root, width=280, height=190, bg="#0f172a")
c.pack(pady=12)

# Жёлтое лицо
c.create_oval(80, 30, 200, 150, fill="#facc15", outline="white", width=2)
# Глаза
c.create_oval(110, 65, 126, 81, fill="black")
c.create_oval(154, 65, 170, 81, fill="black")
# Улыбка
c.create_line(115, 115, 140, 130, 165, 115, fill="black", width=4)
c.create_text(140, 172, text="TKINTER CANVAS!", fill="#38bdf8")

root.mainloop()`,
        explanation: 'Запусти пример — на холсте Canvas мгновенно появится улыбающийся смайлик!',
      },
      tip: 'Каждая команда `create_...` возвращает числовой **ID фигуры** (например `ball = c.create_oval(...)`), чтобы потом её двигать или перекрашивать!',
    },
    {
      id: 'pb4-th2',
      title: 'Оживляем Canvas: itemconfig() и move()',
      summary: 'Перекрашиваем светофор и двигаем объекты кнопками прямо на холсте!',
      content: [
        'Если сохранить ID нарисованной фигуры в переменную (`box = c.create_rectangle(20, 60, 60, 100, fill="cyan")`), ею можно управлять в любой момент!',
        'Команда **`c.move(box, dx, dy)`** мгновенно сдвигает фигуру на `dx` пикселей по горизонтали и `dy` по вертикали!',
        'А команда **`c.itemconfig(lamp, fill="red")`** меняет цвет фигуры на лету — так легко сделать живой светофор или мигающий индикатор!',
      ],
      cheatSheet: [
        { code: 'ball = c.create_oval(20, 50, 60, 90, fill="cyan")', meaning: 'Сохранить ID фигуры в переменную ball' },
        { code: 'c.move(ball, 20, 0)', meaning: 'Сдвинуть фигуру на 20px вправо' },
        { code: 'c.itemconfig(ball, fill="lime")', meaning: 'Поменять цвет заливки фигуры на лету' },
        { code: 'c.delete("all")', meaning: 'Очистить весь холст целиком' },
      ],
      example: {
        title: 'Управляемый робот на Canvas (нажимай кнопки!)',
        code: `import tkinter as tk

root = tk.Tk()
root.title("Робот на Canvas")
root.geometry("340x250")

c = tk.Canvas(root, width=280, height=150, bg="#111827")
c.pack(pady=8)

robot = c.create_rectangle(120, 55, 160, 95, fill="#00f5d4", outline="white", width=2)

bar = tk.Frame(root)
bar.pack(pady=6)

tk.Button(bar, text="◀ Влево", command=lambda: c.move(robot, -25, 0)).pack(side="left", padx=6)
tk.Button(bar, text="Вправо ▶", command=lambda: c.move(robot, 25, 0)).pack(side="left", padx=6)
tk.Button(bar, text="Покрасить", bg="#ec4899", fg="white", command=lambda: c.itemconfig(robot, fill="#facc15")).pack(side="left", padx=6)

root.mainloop()`,
        explanation: 'Понажимай кнопки ◀ и ▶ в окне — бирюзовый робот реально катается по холсту!',
      },
      tip: 'Для коротких действий в кнопках удобно писать `command=lambda: c.move(robot, 25, 0)`!',
    },
    {
      id: 'pb4-th3',
      title: 'Архитектура полноценного GUI-приложения',
      summary: 'Как объединить Entry, Button, Label, Frame, grid и Canvas в настоящую программу',
      content: [
        'Теперь у тебя есть **все инструменты** разработчика оконных приложений на Python (`Tkinter`)!',
        'Чтобы собрать большое приложение (Калькулятор, Кликер с магазином улучшений или Викторину), следуй плану из 3 шагов:',
        '1. **Данные (состояние)**: заведи переменные в начале (`coins = 0`, `power = 1` или список вопросов).',
        '2. **Интерфейс (виджеты)**: размести экран вывода (`Label`/`Entry`), холст (`Canvas`) и кнопки (`Button` в `Frame` или `grid`).',
        '3. **Логика (функции)**: напиши функции-обработчики и привяжи их к `command=...` — и твоя программа оживёт!',
      ],
      cheatSheet: [
        { code: 'Состояние (переменные)', meaning: 'Очки, уровень, индекс вопроса, сила клика' },
        { code: 'Виджеты (UI)', meaning: 'Label, Entry, Button, Checkbutton, Canvas, Frame' },
        { code: 'События (command)', meaning: 'Функции, обновляющие состояние и интерфейс через config()' },
      ],
      example: {
        title: 'Мини-приложение: Кликер с улучшением',
        code: `import tkinter as tk

root = tk.Tk()
root.title("Космо-Кликер")
root.geometry("340x230")
root.configure(bg="#0f172a")

coins = 0
power = 1

lbl = tk.Label(root, text="Монеты: 0 (сила +1)", fg="#facc15", bg="#0f172a", font=("Arial", 14, "bold"))
lbl.pack(pady=16)

def mine():
    global coins
    coins += power
    lbl.config(text=f"Монеты: {coins} (сила +{power})")

def upgrade():
    global coins, power
    if coins >= 5:
        coins -= 5
        power += 1
        lbl.config(text=f"Монеты: {coins} (сила +{power})")

tk.Button(root, text="Добыть монеты", bg="#16a34a", fg="white", width=18, command=mine).pack(pady=6)
tk.Button(root, text="Улучшить (+1 за 5 мон.)", bg="#7c3aed", fg="white", width=22, command=upgrade).pack(pady=6)

root.mainloop()`,
        explanation: 'Нажми «Добыть монеты» 5 раз, потом купи улучшение — теперь каждый клик даёт уже +2 монеты!',
      },
      tip: 'Ты прошёл весь путь от пустого окна до полноценных программ с графикой и логикой — вперёд к финальным проектам!',
    },
  ],
  quizzes: [
    {
      id: 'pb4-q1',
      moduleId: 'pb4',
      question: 'Где находится точка `(0, 0)` на холсте `tk.Canvas`?',
      options: ['В левом верхнем углу', 'В центре холста', 'В левом нижнем углу', 'В правом нижнем углу'],
      correctIndex: 0,
      explanation: 'В отличие от `turtle` (где центр 0,0), у `tk.Canvas` начало координат всегда в левом верхнем углу.',
      category: 'math',
      xp: 15,
    },
    {
      id: 'pb4-q2',
      moduleId: 'pb4',
      question: 'В какую сторону растёт координата `Y` на `tk.Canvas`?',
      options: ['Вниз', 'Вверх', 'Вправо', 'Влево'],
      correctIndex: 0,
      explanation: 'На `Canvas` ось Y направлена сверху вниз (чем больше Y, тем ниже точка).',
      category: 'math',
      xp: 15,
    },
    {
      id: 'pb4-q3',
      moduleId: 'pb4',
      question: 'Какой метод рисует круг или овал на `Canvas`?',
      options: ['canvas.create_oval(x1, y1, x2, y2)', 'canvas.create_circle(r)', 'canvas.circle(x, y)', 'canvas.draw_round()'],
      correctIndex: 0,
      explanation: 'Круги и овалы рисуются методом `create_oval(x1, y1, x2, y2)` (круг — когда ширина равна высоте).',
      category: 'art',
      xp: 15,
    },
    {
      id: 'pb4-q4',
      moduleId: 'pb4',
      question: 'Какой командой сдвинуть фигуру `box` на холсте `c` на 20 пикселей вправо?',
      options: ['c.move(box, 20, 0)', 'c.goto(box, 20, 0)', 'box.forward(20)', 'c.shift(20)'],
      correctIndex: 0,
      explanation: '`c.move(item_id, dx, dy)` сдвигает фигуру на `(dx, dy)` пикселей.',
      category: 'games',
      xp: 15,
    },
    {
      id: 'pb4-q5',
      moduleId: 'pb4',
      question: 'Как поменять цвет уже нарисованной фигуры `lamp` на зелёный?',
      options: ['c.itemconfig(lamp, fill="green")', 'lamp.color("green")', 'c.color(lamp, "green")', 'c.paint(lamp, "green")'],
      correctIndex: 0,
      explanation: 'Метод `c.itemconfig(item_id, fill=...)` изменяет параметры существующей фигуры на холсте.',
      category: 'art',
      xp: 20,
    },
    {
      id: 'pb4-q6',
      moduleId: 'pb4',
      question: 'Что возвращает `box = c.create_rectangle(10, 10, 50, 50)`?',
      options: ['Уникальный номер (ID) нарисованной фигуры', 'Ширину фигуры', 'Строку "rectangle"', 'None'],
      correctIndex: 0,
      explanation: 'Этот ID нужен для последующих вызовов `move()`, `itemconfig()` и `delete()`.',
      category: 'logic',
      xp: 15,
    },
    {
      id: 'pb4-q7',
      moduleId: 'pb4',
      question: 'Как полностью очистить холст `c` от всех нарисованных фигур?',
      options: ['c.delete("all")', 'c.clear()', 'c.reset()', 'c.erase()'],
      correctIndex: 0,
      explanation: 'Вызов `c.delete("all")` удаляет все элементы с холста Canvas.',
      category: 'logic',
      xp: 15,
    },
    {
      id: 'pb4-q8',
      moduleId: 'pb4',
      question: 'Какая команда рисует прямоугольник от `(20, 30)` до `(120, 80)` синего цвета?',
      options: [
        'c.create_rectangle(20, 30, 120, 80, fill="blue")',
        'c.rect(20, 30, 120, 80, "blue")',
        'c.box(20, 30, 100, 50)',
        'c.draw_square("blue")',
      ],
      correctIndex: 0,
      explanation: 'Прямоугольник рисуется через `create_rectangle(x1, y1, x2, y2, fill=...)`.',
      category: 'art',
      xp: 15,
    },
    {
      id: 'pb4-q9',
      moduleId: 'pb4',
      question: 'Какой метод добавляет текстовую надпись прямо внутрь холста `Canvas`?',
      options: ['c.create_text(x, y, text="...")', 'c.write("...")', 'c.label("...")', 'c.print("...")'],
      correctIndex: 0,
      explanation: '`create_text(x, y, text=..., fill=...)` рисует текст на холсте.',
      category: 'art',
      xp: 15,
    },
    {
      id: 'pb4-q10',
      moduleId: 'pb4',
      question: 'В чём главное преимущество `lambda:` в `tk.Button(root, text="▶", command=lambda: c.move(hero, 20, 0))`?',
      options: [
        'Позволяет передать команду с аргументами прямо в кнопку, не вызывая её сразу',
        'Делает кнопку в 2 раза ярче',
        'Ускоряет Python в 10 раз',
        'Отключает проверку ошибок',
      ],
      correctIndex: 0,
      explanation: '`lambda:` создаёт мини-функцию на месте, которая выполнится только при клике.',
      category: 'logic',
      xp: 20,
    },
  ],
  tasks: [
    {
      id: 'pb4-t1',
      moduleId: 'pb4',
      title: 'Домик на холсте tk.Canvas',
      difficulty: 'easy',
      category: 'art',
      isMath: true,
      xp: 55,
      runtime: 'tkinter',
      description:
        'Создай холст `c = tk.Canvas(root, width=280, height=200, bg="#0f172a")` и нарисуй на нём минимум **3 фигуры**:\n- Стены дома (`create_rectangle`)\n- Крышу или окно (`create_polygon` / `create_rectangle`)\n- Солнышко (`create_oval` жёлтого цвета)!',
      expectedOutputExample: 'Красивый домик с солнышком на холсте Canvas.',
      starterCode: `import tkinter as tk

root = tk.Tk()
root.title("Домик на Canvas")
root.geometry("320x240")

c = tk.Canvas(root, width=280, height=200, bg="#0f172a")
c.pack(pady=10)

# Нарисуй стены, крышу/окно и жёлтое солнышко (минимум 3 фигуры)!

root.mainloop()
`,
      hints: [
        'Стены: `c.create_rectangle(90, 100, 190, 180, fill="dodgerblue")`.',
        'Крыша: `c.create_polygon(80, 100, 140, 45, 200, 100, fill="red")`.',
        'Солнце: `c.create_oval(210, 20, 255, 65, fill="yellow")`.',
      ],
      testMode: 'python',
      testCode: `items = __tk__.canvas_items()
assert len(items) >= 3, f'Нарисуй на Canvas минимум 3 фигуры (сейчас: {len(items)})!'
kinds = {it['kind'] for it in items}
assert 'rectangle' in kinds and 'oval' in kinds, 'Используй хотя бы один create_rectangle и один create_oval!'`,
      solutionCode: `import tkinter as tk

root = tk.Tk()
root.title("Домик на Canvas")
root.geometry("320x240")

c = tk.Canvas(root, width=280, height=200, bg="#0f172a")
c.pack(pady=10)

c.create_rectangle(90, 100, 190, 180, fill="dodgerblue", outline="white")
c.create_polygon(80, 100, 140, 45, 200, 100, fill="red", outline="white")
c.create_rectangle(125, 125, 155, 155, fill="yellow")
c.create_oval(210, 20, 255, 65, fill="yellow", outline="orange")

root.mainloop()`,
    },
    {
      id: 'pb4-t2',
      moduleId: 'pb4',
      title: 'Живой светофор на Canvas',
      difficulty: 'medium',
      category: 'art',
      isMath: false,
      xp: 70,
      runtime: 'tkinter',
      description:
        'Создай холст `Canvas` с круглой лампой `lamp = c.create_oval(90, 30, 170, 110, fill="gray")`. Добавь **3 кнопки**: `"Красный"`, `"Жёлтый"`, `"Зелёный"`, которые перекрашивают лампу с помощью `c.itemconfig(lamp, fill=...)`!',
      expectedOutputExample: 'Нажатие на кнопки мгновенно зажигает красный, жёлтый или зелёный свет на Canvas!',
      starterCode: `import tkinter as tk

root = tk.Tk()
root.title("Светофор Canvas")
root.geometry("320x240")

c = tk.Canvas(root, width=260, height=130, bg="#111827")
c.pack(pady=8)
lamp = c.create_oval(90, 25, 170, 105, fill="gray", outline="white", width=2)

# Создай 3 кнопки, перекрашивающие lamp через c.itemconfig!

root.mainloop()
`,
      hints: [
        '`tk.Button(root, text="Красный", command=lambda: c.itemconfig(lamp, fill="red")).pack(side="left", padx=6)` — и так же для `"yellow"` и `"lime"` (или `"green"`).',
      ],
      testMode: 'python',
      testCode: `assert len(__tk__.by_kind('Canvas')) >= 1 and len(__tk__.canvas_items()) >= 1, 'Нужен Canvas с фигурой лампы!'
assert len(__tk__.by_kind('Button')) >= 3, 'Создай 3 кнопки: Красный, Жёлтый, Зелёный!'
__tk__.click_button('красн')
f1 = str(__tk__.canvas_items()[0]['fill']).lower()
__tk__.click_button('зел')
f2 = str(__tk__.canvas_items()[0]['fill']).lower()
assert f1 != f2 and ('red' in f1 or f1.startswith('#f') or f1.startswith('#d')) and ('green' in f2 or 'lime' in f2 or f2.startswith('#2') or f2.startswith('#1') or f2.startswith('#4')), 'Кнопки должны перекрашивать лампу на Canvas через itemconfig!'`,
      solutionCode: `import tkinter as tk

root = tk.Tk()
root.title("Светофор Canvas")
root.geometry("320x240")

c = tk.Canvas(root, width=260, height=130, bg="#111827")
c.pack(pady=8)
lamp = c.create_oval(90, 25, 170, 105, fill="gray", outline="white", width=2)

bar = tk.Frame(root)
bar.pack(pady=6)
tk.Button(bar, text="Красный", bg="red", fg="white", command=lambda: c.itemconfig(lamp, fill="red")).pack(side="left", padx=4)
tk.Button(bar, text="Жёлтый", bg="yellow", fg="black", command=lambda: c.itemconfig(lamp, fill="yellow")).pack(side="left", padx=4)
tk.Button(bar, text="Зелёный", bg="green", fg="white", command=lambda: c.itemconfig(lamp, fill="lime")).pack(side="left", padx=4)

root.mainloop()`,
    },
    {
      id: 'pb4-t3',
      moduleId: 'pb4',
      title: 'Движение робота кнопками (c.move)',
      difficulty: 'medium',
      category: 'games',
      isMath: true,
      xp: 75,
      runtime: 'tkinter',
      description:
        'Нарисуй на `Canvas` квадратного робота `hero = c.create_rectangle(100, 60, 140, 100, fill="cyan")` и добавь **2 кнопки**: `"Влево"` (сдвигает на `-20` по X) и `"Вправо"` (сдвигает на `+20` по X) через `c.move(...)`!',
      expectedOutputExample: 'Кнопки «Влево» и «Вправо» двигают робота по холсту Canvas!',
      starterCode: `import tkinter as tk

root = tk.Tk()
root.title("Робот")
root.geometry("320x230")

c = tk.Canvas(root, width=260, height=140, bg="#0f172a")
c.pack(pady=8)
hero = c.create_rectangle(110, 50, 150, 90, fill="#00f5d4")

# Добавь кнопки «Влево» и «Вправо» с c.move(hero, ...)!

root.mainloop()
`,
      hints: [
        'Вправо: `c.move(hero, 20, 0)`, Влево: `c.move(hero, -20, 0)`.',
      ],
      testMode: 'python',
      testCode: `items = __tk__.canvas_items()
assert len(items) >= 1, 'Нарисуй робота на Canvas!'
x0 = items[0]['coords'][0]
__tk__.click_button('вправо')
x1 = __tk__.canvas_items()[0]['coords'][0]
assert x1 > x0, 'Кнопка «Вправо» должна увеличивать X робота (c.move(hero, 20, 0))!'
__tk__.click_button('влево')
x2 = __tk__.canvas_items()[0]['coords'][0]
assert x2 < x1, 'Кнопка «Влево» должна уменьшать X робота (c.move(hero, -20, 0))!'`,
      solutionCode: `import tkinter as tk

root = tk.Tk()
root.title("Робот")
root.geometry("320x230")

c = tk.Canvas(root, width=260, height=140, bg="#0f172a")
c.pack(pady=8)
hero = c.create_rectangle(110, 50, 150, 90, fill="#00f5d4")

bar = tk.Frame(root)
bar.pack(pady=6)
tk.Button(bar, text="◀ Влево", command=lambda: c.move(hero, -20, 0)).pack(side="left", padx=8)
tk.Button(bar, text="Вправо ▶", command=lambda: c.move(hero, 20, 0)).pack(side="left", padx=8)

root.mainloop()`,
    },
    {
      id: 'pb4-t4',
      moduleId: 'pb4',
      title: 'Мини-проект: Супер-Кликер с апгрейдом ★',
      difficulty: 'hard',
      isStarred: true,
      category: 'games',
      isMath: true,
      xp: 110,
      runtime: 'tkinter',
      description:
        'Итоговый проект №1!\nСобери **Супер-Кликер с магазином улучшений**:\n- Изначально `coins = 0`, `power = 1`.\n- Кнопка `"Клик"` прибавляет `power` к `coins` и обновляет метку.\n- Кнопка `"Улучшить"` стоит `5` монет: если `coins >= 5`, списывает 5 монет и увеличивает `power` на `+1` (теперь каждый клик приносит `+2`, потом `+3` и т.д.!).',
      expectedOutputExample: '5 кликов → 5 монет → покупка «Улучшить» → 0 монет, следующий клик даёт уже 2 монеты!',
      starterCode: `import tkinter as tk

root = tk.Tk()
root.title("Супер-Кликер")
root.geometry("340x230")
root.configure(bg="#0f172a")

coins = 0
power = 1

# Метка счёта, кнопка «Клик» и кнопка «Улучшить» (за 5 монет)!

root.mainloop()
`,
      hints: [
        'В `upgrade()` проверь `if coins >= 5: coins -= 5; power += 1` и обнови метку.',
      ],
      testMode: 'python',
      testCode: `assert len(__tk__.by_kind('Button')) >= 2, 'Нужны кнопки «Клик» и «Улучшить»!'
for _ in range(5):
    __tk__.click_button('клик')
t5 = ' '.join(l._resolve_text() for l in __tk__.by_kind('Label'))
assert '5' in t5, f'После 5 кликов должно быть 5 монет (сейчас: "{t5}")!'
__tk__.click_button('улучш')
__tk__.click_button('клик')
t_up = ' '.join(l._resolve_text() for l in __tk__.by_kind('Label'))
assert '2' in t_up, f'После покупки улучшения за 5 монет один клик должен дать 2 монеты (сейчас: "{t_up}")!'`,
      solutionCode: `import tkinter as tk

root = tk.Tk()
root.title("Супер-Кликер")
root.geometry("340x230")
root.configure(bg="#0f172a")

coins = 0
power = 1

lbl = tk.Label(root, text="Монеты: 0 | Сила: +1", fg="#facc15", bg="#0f172a", font=("Arial", 14, "bold"))
lbl.pack(pady=16)

def do_click():
    global coins
    coins += power
    lbl.config(text=f"Монеты: {coins} | Сила: +{power}")

def do_upgrade():
    global coins, power
    if coins >= 5:
        coins -= 5
        power += 1
        lbl.config(text=f"Монеты: {coins} | Сила: +{power}")

tk.Button(root, text="Клик", bg="#16a34a", fg="white", width=18, font=("Arial", 12, "bold"), command=do_click).pack(pady=6)
tk.Button(root, text="Улучшить (5 мон.)", bg="#7c3aed", fg="white", width=18, command=do_upgrade).pack(pady=6)

root.mainloop()`,
    },
    {
      id: 'pb4-t5',
      moduleId: 'pb4',
      title: 'Мини-проект: Интерактивная Викторина ★',
      difficulty: 'hard',
      isStarred: true,
      category: 'games',
      isMath: false,
      xp: 115,
      runtime: 'tkinter',
      description:
        'Итоговый проект №2!\nСделай оконную **Викторину** по Python:\n- Метка вопроса: `"Какая команда выводит текст в Python?"`\n- **3 кнопки-ответа**: `"print()"`, `"show()"`, `"write()"`\n- При нажатии правильного ответа (`"print()"`) метка результата пишет `"Верно!"` (зелёным) или всплывает `messagebox.showinfo`, а при нажатии неверного — `"Неверно, попробуй ещё!"` (красным)!',
      expectedOutputExample: 'Настоящая карточка викторины с мгновенной проверкой правильного и неверного ответа!',
      starterCode: `import tkinter as tk

root = tk.Tk()
root.title("Python Викторина")
root.geometry("360x240")

# Вопрос, 3 кнопки ("print()", "show()", "write()") и метка ответа!

root.mainloop()
`,
      hints: [
        'Сделай функцию `check(ans)`: если `ans == "print()"` → `res.config(text="Верно!", fg="green")`, иначе `"Неверно!"`.',
      ],
      testMode: 'python',
      testCode: `assert len(__tk__.by_kind('Button')) >= 3, 'Нужно минимум 3 кнопки-варианта!'
__tk__.click_button('show')
t_bad = ' '.join(l._resolve_text().lower() for l in __tk__.by_kind('Label')) + ' ' + ' '.join(m['message'].lower() for m in __tk__.message_boxes)
assert 'невер' in t_bad or 'ошиб' in t_bad or 'нет' in t_bad, 'При нажатии "show()" должно сообщить, что ответ неверный!'
__tk__.click_button('print')
t_ok = ' '.join(l._resolve_text().lower() for l in __tk__.by_kind('Label')) + ' ' + ' '.join(m['message'].lower() for m in __tk__.message_boxes)
assert 'верно' in t_ok or 'молод' in t_ok or 'правил' in t_ok, 'При нажатии "print()" должно похвалить («Верно!»)!'`,
      solutionCode: `import tkinter as tk

root = tk.Tk()
root.title("Python Викторина")
root.geometry("360x240")
root.configure(bg="#111827")

tk.Label(root, text="Какая команда выводит текст в Python?", fg="white", bg="#111827", font=("Arial", 12, "bold")).pack(pady=12)

res = tk.Label(root, text="Выбери ответ:", fg="#facc15", bg="#111827", font=("Arial", 13, "bold"))

def check(ans):
    if ans == "print()":
        res.config(text="Верно! Молодец!", fg="#4ade80")
    else:
        res.config(text="Неверно, попробуй ещё!", fg="#f87171")

tk.Button(root, text="print()", width=16, command=lambda: check("print()")).pack(pady=4)
tk.Button(root, text="show()", width=16, command=lambda: check("show()")).pack(pady=4)
tk.Button(root, text="write()", width=16, command=lambda: check("write()")).pack(pady=4)
res.pack(pady=10)
root.mainloop()`,
    },
    {
      id: 'pb4-t6',
      moduleId: 'pb4',
      title: 'ФИНАЛЬНЫЙ ПРОЕКТ: Мини-Калькулятор на Tkinter ★',
      difficulty: 'hard',
      isStarred: true,
      category: 'math',
      isMath: true,
      xp: 150,
      runtime: 'tkinter',
      description:
        'ГЛАВНЫЙ ПРОЕКТ КУРСА PRE-BEGINNER!\nСоздай полноценный **Мини-Калькулятор** на 4 действия:\n1. Два поля ввода `Entry` для чисел `a` и `b`.\n2. **4 кнопки операций** (удобно сложить в `Frame` или `grid`): `"+"`, `"-"`, `"*"`, `"/"`.\n3. Метка результата, которая правильно считает все 4 операции (а при делении на 0 пишет `"На ноль делить нельзя!"` без ошибки)!',
      expectedOutputExample: 'Рабочий оконный калькулятор с +, -, *, / и защитой от деления на 0!',
      starterCode: `import tkinter as tk

root = tk.Tk()
root.title("Калькулятор UspehCode")
root.geometry("340x250")

# 2 поля Entry, 4 кнопки (+, -, *, /) и метка результата!

root.mainloop()
`,
      hints: [
        'Сделай одну общую функцию `calc(op)`, которая читает `a = float(e1.get())`, `b = float(e2.get())` и через `if / elif` считает `+`, `-`, `*`, `/`!',
        'При делении проверь `if b == 0: out.config(text="На ноль делить нельзя!")`.',
      ],
      testMode: 'python',
      testCode: `assert len(__tk__.by_kind('Entry')) >= 2, 'Нужны 2 поля ввода Entry!'
assert len(__tk__.by_kind('Button')) >= 4, 'Нужны 4 кнопки операций: +, -, *, /!'
__tk__.set_entry(0, '20'); __tk__.set_entry(1, '5')
__tk__.click_button('+')
assert '25' in ' '.join(l._resolve_text() for l in __tk__.by_kind('Label')), '20 + 5 должно быть 25!'
__tk__.click_button('-')
assert '15' in ' '.join(l._resolve_text() for l in __tk__.by_kind('Label')), '20 - 5 должно быть 15!'
__tk__.click_button('*')
assert '100' in ' '.join(l._resolve_text() for l in __tk__.by_kind('Label')), '20 * 5 должно быть 100!'
__tk__.click_button('/')
assert '4' in ' '.join(l._resolve_text() for l in __tk__.by_kind('Label')), '20 / 5 должно быть 4!'`,
      solutionCode: `import tkinter as tk

root = tk.Tk()
root.title("Калькулятор UspehCode")
root.geometry("340x250")
root.configure(bg="#1e293b")

tk.Label(root, text="КАЛЬКУЛЯТОР", fg="#38bdf8", bg="#1e293b", font=("Arial", 16, "bold")).pack(pady=8)

e1 = tk.Entry(root, width=16); e1.pack(pady=4)
e2 = tk.Entry(root, width=16); e2.pack(pady=4)

out = tk.Label(root, text="Ответ: 0", fg="#4ade80", bg="#1e293b", font=("Arial", 15, "bold"))

def calc(op):
    try:
        a = float(e1.get())
        b = float(e2.get())
        if op == "+": res = a + b
        elif op == "-": res = a - b
        elif op == "*": res = a * b
        elif op == "/":
            if b == 0:
                out.config(text="На ноль делить нельзя!", fg="#f87171")
                return
            res = a / b
        if res == int(res):
            res = int(res)
        out.config(text=f"Ответ: {res}", fg="#4ade80")
    except ValueError:
        out.config(text="Введи числа!", fg="#f87171")

bar = tk.Frame(root, bg="#1e293b")
bar.pack(pady=10)
for sym in ["+", "-", "*", "/"]:
    tk.Button(bar, text=sym, width=4, bg="#2563eb", fg="white", font=("Arial", 13, "bold"), command=lambda s=sym: calc(s)).pack(side="left", padx=4)

out.pack(pady=8)
root.mainloop()`,
    },
  ],
  exam: {
    id: 'exam-pb4',
    moduleId: 'pb4',
    title: 'Финальный экзамен курса Pre-Beginner: Tkinter GUI',
    description: 'Итоговая проверка всего курса Pre-Beginner: окна, виджеты, события command, Entry, grid, Checkbutton, messagebox и Canvas!',
    durationMinutes: 25,
    xpReward: 280,
    questions: [
      {
        id: 'epb4-q1',
        moduleId: 'pb4',
        question: 'Какой командой создают главное окно Tkinter?',
        options: ['root = tk.Tk()', 'root = tk.Screen()', 'root = tk.Window()', 'root = tk.GUI()'],
        correctIndex: 0,
        explanation: 'Главное окно создаётся через `tk.Tk()`.',
        category: 'logic',
        xp: 0,
      },
      {
        id: 'epb4-q2',
        moduleId: 'pb4',
        question: 'Какой метод читает введённый пользователем текст из `Entry`?',
        options: ['entry.get()', 'entry.read()', 'entry.text()', 'entry.scan()'],
        correctIndex: 0,
        explanation: 'Метод `.get()` возвращает строку из `Entry`.',
        category: 'strings',
        xp: 0,
      },
      {
        id: 'epb4-q3',
        moduleId: 'pb4',
        question: 'Как обновить текст метки `lbl` изнутри функции кнопки?',
        options: ['lbl.config(text="Новый")', 'lbl.text = "Новый"', 'lbl.update("Новый")', 'lbl.write("Новый")'],
        correctIndex: 0,
        explanation: '`lbl.config(text=...)` меняет текст метки на лету.',
        category: 'logic',
        xp: 0,
      },
      {
        id: 'epb4-q4',
        moduleId: 'pb4',
        question: 'Какой упаковщик размещает виджеты по таблице `row` и `column`?',
        options: ['.grid()', '.pack()', '.table()', '.align()'],
        correctIndex: 0,
        explanation: '`.grid(row=..., column=...)` раскладывает виджеты в табличной сетке.',
        category: 'art',
        xp: 0,
      },
      {
        id: 'epb4-q5',
        moduleId: 'pb4',
        question: 'Где на холсте `tk.Canvas` находится точка `(0, 0)`?',
        options: ['В левом верхнем углу', 'В центре', 'В правом нижнем углу', 'В левом нижнем углу'],
        correctIndex: 0,
        explanation: 'У `Canvas` координаты начинаются в левом верхнем углу.',
        category: 'math',
        xp: 0,
      },
      {
        id: 'epb4-q6',
        moduleId: 'pb4',
        question: 'Какой метод сдвигает нарисованную на `Canvas` фигуру `hero` на 15px вниз?',
        options: ['c.move(hero, 0, 15)', 'c.move(hero, 0, -15)', 'c.move(hero, 15, 0)', 'hero.down(15)'],
        correctIndex: 0,
        explanation: 'На `Canvas` ось Y направлена вниз, поэтому `+15` сдвигает вниз.',
        category: 'math',
        xp: 0,
      },
      {
        id: 'epb4-q7',
        moduleId: 'pb4',
        question: 'Как перекрасить уже созданный круг `lamp` на `Canvas` в жёлтый цвет?',
        options: ['c.itemconfig(lamp, fill="yellow")', 'lamp.config(bg="yellow")', 'c.color("yellow")', 'lamp.fill("yellow")'],
        correctIndex: 0,
        explanation: '`c.itemconfig(item_id, fill=...)` изменяет цвет элемента холста.',
        category: 'art',
        xp: 0,
      },
      {
        id: 'epb4-q8',
        moduleId: 'pb4',
        question: 'Какая функция показывает информационное всплывающее окно?',
        options: ['messagebox.showinfo(...)', 'tk.alert(...)', 'root.popup(...)', 'messagebox.print(...)'],
        correctIndex: 0,
        explanation: '`messagebox.showinfo(title, message)` показывает диалог.',
        category: 'logic',
        xp: 0,
      },
      {
        id: 'epb4-q9',
        moduleId: 'pb4',
        question: 'Какой виджет используется для флажка (галочки)?',
        options: ['tk.Checkbutton', 'tk.Toggle', 'tk.Option', 'tk.Radio'],
        correctIndex: 0,
        explanation: 'Флажок создаётся виджетом `tk.Checkbutton`.',
        category: 'logic',
        xp: 0,
      },
      {
        id: 'epb4-q10',
        moduleId: 'pb4',
        question: 'Зачем в кнопках пишут `command=lambda: calc("+")`?',
        options: [
          'Чтобы передать аргумент "+" в функцию calc и вызвать её только при клике',
          'Чтобы заблокировать кнопку',
          'Чтобы сложить два окна',
          'Чтобы изменить шрифт',
        ],
        correctIndex: 0,
        explanation: '`lambda:` откладывает вызов `calc("+")` до момента нажатия кнопки.',
        category: 'logic',
        xp: 0,
      },
    ],
    tasks: [
      {
        id: 'epb4-t1',
        moduleId: 'pb4',
        title: 'Круг и прямоугольник на Canvas',
        difficulty: 'easy',
        category: 'art',
        isMath: false,
        xp: 0,
        runtime: 'tkinter',
        description: 'Создай `Canvas` и нарисуй на нём минимум 1 прямоугольник (`create_rectangle`) и 1 круг (`create_oval`).',
        expectedOutputExample: 'Прямоугольник и круг на холсте Canvas.',
        starterCode: `import tkinter as tk
root = tk.Tk()
# Canvas + rectangle + oval
`,
        hints: [],
        testMode: 'python',
        testCode: `kinds = {it['kind'] for it in __tk__.canvas_items()}
assert 'rectangle' in kinds and 'oval' in kinds, 'Нарисуй на Canvas и прямоугольник, и круг!'`,
        solutionCode: `import tkinter as tk
root = tk.Tk()
c = tk.Canvas(root, width=260, height=160, bg="black")
c.pack(pady=8)
c.create_rectangle(30, 40, 110, 120, fill="blue")
c.create_oval(140, 40, 220, 120, fill="yellow")
root.mainloop()`,
      },
      {
        id: 'epb4-t2',
        moduleId: 'pb4',
        title: 'Кнопка сдвига фигуры на Canvas',
        difficulty: 'medium',
        category: 'games',
        isMath: true,
        xp: 0,
        runtime: 'tkinter',
        description: 'Нарисуй на `Canvas` овал `ball` и добавь кнопку `"Двигать"`, которая сдвигает его вправо на 25px командой `c.move(ball, 25, 0)`.',
        expectedOutputExample: 'Клик по кнопке «Двигать» сдвигает шар вправо.',
        starterCode: `import tkinter as tk
root = tk.Tk()
c = tk.Canvas(root, width=260, height=120, bg="black")
c.pack()
ball = c.create_oval(20, 40, 60, 80, fill="lime")
# Добавь кнопку с c.move
`,
        hints: [],
        testMode: 'python',
        testCode: `x0 = __tk__.canvas_items()[0]['coords'][0]
__tk__.click_button(0)
x1 = __tk__.canvas_items()[0]['coords'][0]
assert x1 > x0, 'Кнопка должна сдвигать фигуру вправо через c.move(...)!'`,
        solutionCode: `import tkinter as tk
root = tk.Tk()
c = tk.Canvas(root, width=260, height=120, bg="black")
c.pack(pady=6)
ball = c.create_oval(20, 40, 60, 80, fill="lime")
tk.Button(root, text="Двигать", command=lambda: c.move(ball, 25, 0)).pack(pady=6)
root.mainloop()`,
      },
      {
        id: 'epb4-t3',
        moduleId: 'pb4',
        title: 'Мини-умножитель двух полей',
        difficulty: 'hard',
        category: 'math',
        isMath: true,
        xp: 0,
        runtime: 'tkinter',
        description: 'Создай 2 поля `Entry`, кнопку `"Умножить"` и метку результата, которая выводит произведение двух чисел.',
        expectedOutputExample: 'Ввод 7 и 8 + клик → 56.',
        starterCode: `import tkinter as tk
root = tk.Tk()
# 2 Entry, кнопка «Умножить» и Label результата
`,
        hints: [],
        testMode: 'python',
        testCode: `__tk__.set_entry(0, '7'); __tk__.set_entry(1, '8'); __tk__.click_button(0)
assert '56' in ' '.join(l._resolve_text() for l in __tk__.by_kind('Label')), '7 * 8 = 56!'`,
        solutionCode: `import tkinter as tk
root = tk.Tk()
e1 = tk.Entry(root); e1.pack(pady=4)
e2 = tk.Entry(root); e2.pack(pady=4)
out = tk.Label(root, text="0")
def mul(): out.config(text=str(int(e1.get()) * int(e2.get())))
tk.Button(root, text="Умножить", command=mul).pack(pady=6)
out.pack(pady=6)
root.mainloop()`,
      },
    ],
  },
};
