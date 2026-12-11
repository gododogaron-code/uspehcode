import { PlaygroundTemplate } from '../types';

export const PLAYGROUND_TEMPLATES: PlaygroundTemplate[] = [
  {
    id: 'turtle-spiral',
    title: 'Космическая спираль (Turtle)',
    category: 'Zero: Turtle',
    description: 'Эталонный проект из курса Zero — неоновая 100-витковая спираль!',
    code: `import turtle

window = turtle.Screen()
window.bgcolor("black")
window.title("Космическая спираль")
spiral = turtle.Turtle()
spiral.speed(0)

colors = ["#ff007f", "#00f5d4", "#7b2cbf", "#ffee32"]
step = 5

for i in range(100):
    spiral.color(colors[i % 4])
    spiral.forward(step)
    spiral.left(45)
    step = step + 4

window.mainloop()
`,
  },
  {
    id: 'turtle-maze',
    title: 'Побег из Лабиринта (Turtle 2D)',
    category: 'Zero: Turtle',
    description: 'Итоговая 2D-игра курса Zero — управляй стрелочками и дойди до зелёного портала!',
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
window.mainloop()
`,
  },
  {
    id: 'tkinter-clicker',
    title: 'Космо-Кликер (Tkinter GUI)',
    category: 'Pre-Beginner: Tkinter',
    description: 'Живое оконное приложение Tkinter — нажимай кнопки прямо в окне!',
    code: `import tkinter as tk

root = tk.Tk()
root.title("Космо-Кликер")
root.geometry("340x230")
root.configure(bg="#0f172a")

coins = 0
power = 1

lbl = tk.Label(root, text="Монеты: 0 | Сила: +1", fg="#facc15", bg="#0f172a", font=("Arial", 14, "bold"))
lbl.pack(pady=16)

def mine():
    global coins
    coins += power
    lbl.config(text=f"Монеты: {coins} | Сила: +{power}")

def upgrade():
    global coins, power
    if coins >= 5:
        coins -= 5
        power += 1
        lbl.config(text=f"Монеты: {coins} | Сила: +{power}")

tk.Button(root, text="Добыть монеты", bg="#16a34a", fg="white", width=18, font=("Arial", 12, "bold"), command=mine).pack(pady=6)
tk.Button(root, text="Улучшить (+1 за 5 мон.)", bg="#7c3aed", fg="white", width=22, command=upgrade).pack(pady=6)
root.mainloop()
`,
  },
  {
    id: 'interactive-input',
    title: 'Интерактивный чат с input()',
    category: 'Ввод данных',
    description: 'Нажми «Запустить» и вводи ответы прямо в консоли справа!',
    code: `# Нажми «Запустить код» и отвечай прямо в консоли справа!
name = input("Как тебя зовут? ")
age = int(input("Сколько тебе лет? "))

print(f"Привет, {name}!")
print(f"Через 5 лет тебе будет {age + 5} лет!")
print("*" * 20)
`,
  },
  {
    id: 'welcome',
    title: 'Приветствие и ASCII-робот',
    category: 'Без математики',
    description: 'Рисуем ретро-робота и знакомимся с консолью',
    code: `# Добро пожаловать в свободную Песочницу UspehCode!
print("  [ o_o ]  ")
print(" /|     |\\\\ ")
print("  |_____|  ")
print("   |   |   ")
print()
name = "Программист"
print(f"Привет, {name}! Измени этот код и нажми Запустить!")
`,
  },
  {
    id: 'tree',
    title: 'Новогодняя ёлочка',
    category: 'ASCII-арт',
    description: 'Цикл for рисует красивую пирамиду из звёзд',
    code: `# Рисуем большую ёлку циклом!
height = 8
for i in range(1, height + 1):
    spaces = " " * (height - i)
    stars = "*" * (2 * i - 1)
    print(spaces + stars)
print(" " * (height - 1) + "|")
`,
  },
  {
    id: 'nickname',
    title: 'Генератор супер-ников',
    category: 'Игры (без математики)',
    description: 'Случайный выбор крутого прозвища из списков',
    code: `import random

adjectives = ["Кибер", "Турбо", "Космо", "Мега", "Пиксель", "Ниндзя"]
animals = ["Кот", "Дракон", "Лис", "Робот", "Тигр", "Панда"]

print("=== ГЕНЕРАТОР НИКОВ 98 ===")
for i in range(5):
    nick = random.choice(adjectives) + random.choice(animals) + str(random.randint(10, 99))
    print(f"{i + 1}. {nick}")
`,
  },
  {
    id: 'mult-table',
    title: 'Таблица умножения',
    category: 'Математика',
    description: 'Быстро печатаем таблицу умножения для любого числа',
    code: `# Поменяй число n на любое другое!
n = 9
print(f"=== Таблица умножения на {n} ===")
for i in range(1, 11):
    print(f"{n} x {i:2} = {n * i}")
`,
  },
  {
    id: 'age-days',
    title: 'Сколько дней ты живёшь?',
    category: 'Математика',
    description: 'Считаем возраст в днях, часах и минутах',
    code: `# Впиши свой возраст вместо 10
age = 10
days = age * 365
hours = days * 24
minutes = hours * 60

print(f"Возраст: {age} лет")
print(f"Это примерно {days} дней,")
print(f"или {hours} часов,")
print(f"или целых {minutes} минут!")
`,
  },
  {
    id: 'cipher',
    title: 'Секретный шифр Цезаря',
    category: 'Шифры и строки',
    description: 'Зашифровываем тайное сообщение для друзей',
    code: `alphabet = "абвгдеёжзийклмнопрстуфхцчшщъыьэюя"
message = "привет друг"
shift = 3
secret = ""

for ch in message:
    if ch in alphabet:
        pos = alphabet.index(ch)
        new_pos = (pos + shift) % len(alphabet)
        secret += alphabet[new_pos]
    else:
        secret += ch

print("Обычный текст:", message)
print("Секретный шифр:", secret)
`,
  },
  {
    id: 'ascii-maze',
    title: 'Лабиринт 1989 (Псевдографика)',
    category: 'Игры 80-х',
    description: 'Настоящая ретро-игра без модулей: собирай $ и доберись до выхода E (w/a/s/d)',
    code: `# ЛАБИРИНТ 1989 — игра с псевдографикой (без модулей!)
# @ - ты, # - стена, $ - монета, E - выход
grid = [
    list("#########"),
    list("#@..#..$#"),
    list("#.#.#.#.#"),
    list("#.$...#.#"),
    list("###.###.#"),
    list("#$....#E#"),
    list("#########"),
]

px, py = 1, 1
coins = 0
steps = 0

while True:
    print(f"=== МОНЕТЫ: {coins}/3 | ХОДЫ: {steps} ===")
    for row in grid:
        print("".join(row))
    move = input("Ход (w/a/s/d, q-выход): ").strip().lower()
    if move == "q":
        print("Игра завершена!")
        break

    nx, ny = px, py
    if move == "w": ny -= 1
    elif move == "s": ny += 1
    elif move == "a": nx -= 1
    elif move == "d": nx += 1
    else:
        print("Используй клавиши w, a, s, d!")
        continue

    cell = grid[ny][nx]
    if cell == "#":
        print("Бум! Там стена!")
        continue

    if cell == "$":
        coins += 1
        print("Нашёл монету! +1 $")

    if cell == "E":
        if coins == 3:
            print(f"ПОБЕДА! Ты прошёл лабиринт за {steps + 1} ходов!")
            break
        else:
            print(f"Выход закрыт! Собери все 3 монеты (сейчас {coins}/3).")
            continue

    grid[py][px] = "."
    px, py = nx, ny
    grid[py][px] = "@"
    steps += 1
`,
  },
];
