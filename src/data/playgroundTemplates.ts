import { PlaygroundTemplate } from '../types';

export const PLAYGROUND_TEMPLATES: PlaygroundTemplate[] = [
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
