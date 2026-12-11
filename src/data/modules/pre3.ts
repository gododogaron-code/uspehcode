import { LearningModule } from '../../types';

export const preModule3: LearningModule = {
  id: 'pb3',
  courseId: 'pre-beginner',
  number: 3,
  title: 'Сетка grid, флажки и окна сообщений',
  subtitle: 'Модуль 3: табличная раскладка grid(), контейнеры Frame, Checkbutton, Scale и messagebox',
  icon: 'box',
  accentColor: '#9CDCFE',
  theory: [
    {
      id: 'pb3-th1',
      title: 'Табличная раскладка .grid(row, column)',
      summary: 'Как аккуратно разложить виджеты по строкам и столбцам, как в калькуляторе или форме входа',
      content: [
        'Упаковщик `.pack()` складывает виджеты стопкой, но для форм входа и калькуляторов гораздо удобнее **табличная сетка `.grid()`**!',
        'Мы просто указываем номер строки `row` и номер столбца `column` (счёт начинается с нуля!): например, `row=0, column=0` — левый верхний угол, `row=0, column=1` — справа от него.',
        'А чтобы кнопка или заголовок растянулись сразу на 2 столбца, добавляют `columnspan=2`.',
      ],
      cheatSheet: [
        { code: 'lbl.grid(row=0, column=0)', meaning: 'Поставить в 0-ю строку, 0-й столбец' },
        { code: 'entry.grid(row=0, column=1)', meaning: 'Поставить справа от метки в той же строке' },
        { code: 'btn.grid(row=2, column=0, columnspan=2)', meaning: 'Растянуть кнопку на 2 столбца' },
      ],
      example: {
        title: 'Аккуратная форма входа на .grid()',
        code: `import tkinter as tk

root = tk.Tk()
root.title("Вход в систему")
root.geometry("340x180")

tk.Label(root, text="Логин:").grid(row=0, column=0, padx=8, pady=8)
login_e = tk.Entry(root, width=18)
login_e.grid(row=0, column=1, padx=8, pady=8)

tk.Label(root, text="Пароль:").grid(row=1, column=0, padx=8, pady=8)
pass_e = tk.Entry(root, width=18)
pass_e.grid(row=1, column=1, padx=8, pady=8)

tk.Button(root, text="Войти", bg="#2563eb", fg="white", width=16).grid(row=2, column=0, columnspan=2, pady=10)

root.mainloop()`,
        explanation: 'Смотри, как ровно стоят подписи слева, а поля ввода справа — благодаря grid()!',
      },
      tip: 'Внутри одного контейнера (например `root`) нельзя смешивать `.pack()` и `.grid()` одновременно — выбирай что-то одно (или клади их в разные `Frame`)!',
    },
    {
      id: 'pb3-th2',
      title: 'Флажки Checkbutton, переменные IntVar и ползунок Scale',
      summary: 'Делаем настройки, галочки и выбор параметров как в настоящих программах',
      content: [
        'Чтобы дать пользователю выбрать «Да/Нет» (включить звук, добавить сыр в пиццу, выбрать сложный режим), используют флажок **`tk.Checkbutton`**!',
        'Состояние галочки хранится в специальной переменной Tkinter: **`var = tk.IntVar()`** (0 — снята, 1 — отмечена) или `tk.BooleanVar()`. Связываем её с флажком: `tk.Checkbutton(root, text="Звук", variable=var)`.',
        'Узнать, стоит ли галочка, легко через `var.get()`! А для плавного выбора числа от `0` до `100` отлично подходит ползунок **`tk.Scale(root, from_=0, to=100, orient="horizontal")`**.',
      ],
      cheatSheet: [
        { code: 'sound_var = tk.IntVar()', meaning: 'Создать переменную для состояния галочки (0 или 1)' },
        { code: 'tk.Checkbutton(root, text="Звук", variable=sound_var)', meaning: 'Создать флажок-галочку' },
        { code: 'sound_var.get()', meaning: 'Узнать состояние галочки (1 — включена, 0 — нет)' },
        { code: 'tk.Scale(root, from_=0, to=100)', meaning: 'Создать ползунок от 0 до 100' },
      ],
      example: {
        title: 'Конструктор пиццы с Checkbutton',
        code: `import tkinter as tk

root = tk.Tk()
root.title("Пиццерия Python")
root.geometry("340x230")

cheese = tk.IntVar()
pepperoni = tk.IntVar()

tk.Label(root, text="Базовая пицца: 300 руб.", font=("Arial", 13, "bold")).pack(pady=6)
tk.Checkbutton(root, text="Двойной сыр (+50 руб.)", variable=cheese).pack(pady=3)
tk.Checkbutton(root, text="Пепперони (+100 руб.)", variable=pepperoni).pack(pady=3)

total_lbl = tk.Label(root, text="Итого: 300 руб.", fg="#16a34a", font=("Arial", 14, "bold"))

def calc():
    price = 300 + cheese.get() * 50 + pepperoni.get() * 100
    total_lbl.config(text=f"Итого: {price} руб.")

tk.Button(root, text="Посчитать заказ", bg="#ea580c", fg="white", command=calc).pack(pady=8)
total_lbl.pack(pady=6)
root.mainloop()`,
        explanation: 'Поставь галочки прямо в окне и нажми «Посчитать заказ» — цена пересчитается мгновенно!',
      },
      tip: 'В `tk.Scale` параметр начала диапазона называется `from_` (с подчёркиванием!), потому что обычное слово `from` занято в Python!',
    },
    {
      id: 'pb3-th3',
      title: 'Всплывающие диалоги messagebox и контейнеры Frame',
      summary: 'Показываем красивые сообщения пользователю и группируем элементы в блоки',
      content: [
        'Для важных уведомлений и предупреждений в Tkinter есть модуль **`messagebox`**: подключаем `from tkinter import messagebox`.',
        'Он умеет показывать три вида окошек: `messagebox.showinfo("Заголовок", "Текст")`, `messagebox.showwarning(...)` и `messagebox.showerror(...)`.',
        'А виджет **`tk.Frame(root)`** — это невидимая коробочка-контейнер. Внутри `Frame` можно собрать ряд кнопок (например через `grid`), а сам `Frame` положить в окно через `pack()`!',
      ],
      cheatSheet: [
        { code: 'from tkinter import messagebox', meaning: 'Подключить модуль всплывающих окон' },
        { code: 'messagebox.showinfo("Ура!", "Победа!")', meaning: 'Показать информационное сообщение' },
        { code: 'messagebox.showwarning("Внимание", "...")', meaning: 'Показать предупреждение' },
        { code: 'frame = tk.Frame(root)', meaning: 'Создать контейнер-группу для виджетов' },
      ],
      example: {
        title: 'Проверка секретного кода с messagebox',
        code: `import tkinter as tk
from tkinter import messagebox

root = tk.Tk()
root.title("Сейф")
root.geometry("340x190")

tk.Label(root, text="Введи секретный код (1234):").pack(pady=8)
code_e = tk.Entry(root, width=16)
code_e.pack(pady=5)

def check_code():
    if code_e.get() == "1234":
        messagebox.showinfo("Сейф открыт", "Добро пожаловать, агент!")
    else:
        messagebox.showwarning("Ошибка", "Неверный код доступа!")

tk.Button(root, text="Открыть сейф", bg="#2563eb", fg="white", command=check_code).pack(pady=10)
root.mainloop()`,
        explanation: 'Попробуй ввести 1234 (или другой код) и нажми кнопку — увидишь всплывающее сообщение messagebox!',
      },
      tip: '`messagebox` особенно полезен, когда нужно сообщить о победе, ошибке ввода или подтверждении заказа.',
    },
  ],
  quizzes: [
    {
      id: 'pb3-q1',
      moduleId: 'pb3',
      question: 'С какого числа начинается нумерация строк (`row`) и столбцов (`column`) в `.grid()`?',
      options: ['С 0', 'С 1', 'С -1', 'С буквы A'],
      correctIndex: 0,
      explanation: 'Как и в списках Python, в `.grid()` счёт строк и столбцов начинается с нуля (`row=0, column=0`).',
      category: 'logic',
      xp: 15,
    },
    {
      id: 'pb3-q2',
      moduleId: 'pb3',
      question: 'Как растянуть кнопку в `.grid()` сразу на 2 столбца?',
      options: ['columnspan=2', 'width=2', 'span=2', 'cols=2'],
      correctIndex: 0,
      explanation: 'Параметр `columnspan=2` объединяет 2 соседних столбца для виджета.',
      category: 'art',
      xp: 15,
    },
    {
      id: 'pb3-q3',
      moduleId: 'pb3',
      question: 'Какой виджет создаёт флажок (галочку), который можно включать и выключать?',
      options: ['tk.Checkbutton', 'tk.Checkbox', 'tk.Toggle', 'tk.Tick'],
      correctIndex: 0,
      explanation: 'В Tkinter галочка называется `tk.Checkbutton`.',
      category: 'logic',
      xp: 15,
    },
    {
      id: 'pb3-q4',
      moduleId: 'pb3',
      question: 'Какой класс переменной Tkinter хранит 0 или 1 для `Checkbutton`?',
      options: ['tk.IntVar()', 'tk.NumVar()', 'tk.CheckVar()', 'tk.BitVar()'],
      correctIndex: 0,
      explanation: '`tk.IntVar()` (или `tk.BooleanVar()`) связывается с `Checkbutton` через `variable=...`.',
      category: 'logic',
      xp: 15,
    },
    {
      id: 'pb3-q5',
      moduleId: 'pb3',
      question: 'Какая функция показывает информационное всплывающее окно?',
      options: [
        'messagebox.showinfo("Заголовок", "Текст")',
        'messagebox.alert("Текст")',
        'tk.popup("Текст")',
        'root.message("Текст")',
      ],
      correctIndex: 0,
      explanation: '`messagebox.showinfo(title, message)` выводит диалог с информацией.',
      category: 'strings',
      xp: 15,
    },
    {
      id: 'pb3-q6',
      moduleId: 'pb3',
      question: 'Зачем в Tkinter нужен виджет `tk.Frame`?',
      options: [
        'Чтобы группировать несколько виджетов в отдельный блок-контейнер',
        'Чтобы рисовать картинки',
        'Чтобы закрывать программу',
        'Чтобы вводить пароль',
      ],
      correctIndex: 0,
      explanation: '`Frame` — это контейнер, позволяющий удобно организовывать сложный интерфейс и комбинировать `pack` с `grid`.',
      category: 'art',
      xp: 15,
    },
    {
      id: 'pb3-q7',
      moduleId: 'pb3',
      question: 'Почему в `tk.Scale(root, from_=0, to=100)` после `from` стоит подчёркивание?',
      options: [
        'Потому что слово from — зарезервированное ключевое слово Python',
        'Это просто опечатка',
        'Так ползунок становится вертикальным',
        'Без подчёркивания числа будут отрицательными',
      ],
      correctIndex: 0,
      explanation: 'Слово `from` используется в `from tkinter import ...`, поэтому параметр назвали `from_`.',
      category: 'logic',
      xp: 20,
    },
    {
      id: 'pb3-q8',
      moduleId: 'pb3',
      question: 'Можно ли в одном и том же окне `root` (без `Frame`) одновременно положить одну кнопку через `.pack()`, а другую через `.grid()`?',
      options: [
        'Нет, в одном контейнере нельзя смешивать pack и grid',
        'Да, это всегда работает идеально',
        'Можно, только если кнопок меньше 5',
        'Можно только в тёмной теме',
      ],
      correctIndex: 0,
      explanation: 'В одном родителе используют либо только `pack`, либо только `grid` (а для комбинации создают `Frame`).',
      category: 'logic',
      xp: 20,
    },
    {
      id: 'pb3-q9',
      moduleId: 'pb3',
      question: 'Что вернёт `var.get()`, если флажок `Checkbutton` с `var = tk.IntVar()` сейчас отмечен?',
      options: ['1', '"yes"', '100', 'None'],
      correctIndex: 0,
      explanation: 'У отмеченного `IntVar` значение равно `1`, у снятого — `0`.',
      category: 'math',
      xp: 15,
    },
    {
      id: 'pb3-q10',
      moduleId: 'pb3',
      question: 'Какой функцией показать предупреждение об ошибке ввода в `messagebox`?',
      options: ['messagebox.showwarning(...) или showerror(...)', 'messagebox.bad(...)', 'messagebox.fail(...)', 'tk.warning(...)'],
      correctIndex: 0,
      explanation: 'Для предупреждений и ошибок используют `showwarning` и `showerror`.',
      category: 'logic',
      xp: 15,
    },
  ],
  tasks: [
    {
      id: 'pb3-t1',
      moduleId: 'pb3',
      title: 'Клавиатура 2×2 на сетке .grid()',
      difficulty: 'easy',
      category: 'art',
      isMath: false,
      xp: 45,
      runtime: 'tkinter',
      description:
        'Расположи **4 кнопки** (`"1"`, `"2"`, `"3"`, `"4"`) квадратом 2×2 с помощью `.grid(row=..., column=...)`: две в строке `0` и две в строке `1`!',
      expectedOutputExample: 'Ровная сетка 2×2 из четырёх кнопок 1, 2, 3, 4.',
      starterCode: `import tkinter as tk

root = tk.Tk()
root.title("Сетка 2x2")
root.geometry("260x180")

# Размести 4 кнопки через .grid(row=..., column=...)!

root.mainloop()
`,
      hints: [
        'Строка 0: `(row=0, column=0)` и `(row=0, column=1)`. Строка 1: `(row=1, column=0)` и `(row=1, column=1)`.',
      ],
      testMode: 'python',
      testCode: `btns = [w for w in __tk__.by_kind('Button') if w._layout and w._layout.get('manager') == 'grid']
assert len(btns) >= 4, f'Размести минимум 4 кнопки через .grid() (сейчас: {len(btns)})!'
rows = {b._layout.get('row') for b in btns}
cols = {b._layout.get('column') for b in btns}
assert len(rows) >= 2 and len(cols) >= 2, 'Должно быть минимум 2 строки (row=0,1) и 2 столбца (column=0,1)!'`,
      solutionCode: `import tkinter as tk

root = tk.Tk()
root.title("Сетка 2x2")
root.geometry("260x180")

tk.Button(root, text="1", width=8).grid(row=0, column=0, padx=6, pady=6)
tk.Button(root, text="2", width=8).grid(row=0, column=1, padx=6, pady=6)
tk.Button(root, text="3", width=8).grid(row=1, column=0, padx=6, pady=6)
tk.Button(root, text="4", width=8).grid(row=1, column=1, padx=6, pady=6)

root.mainloop()`,
    },
    {
      id: 'pb3-t2',
      moduleId: 'pb3',
      title: 'Форма регистрации на .grid()',
      difficulty: 'easy',
      category: 'logic',
      isMath: false,
      xp: 50,
      runtime: 'tkinter',
      description:
        'Собери форму на `.grid()`: строка 0 — метка `"Имя:"` + `Entry`, строка 1 — метка `"Город:"` + `Entry`, строка 2 — кнопка `"Готово"` (растянутая на 2 столбца `columnspan=2`).',
      expectedOutputExample: 'Аккуратная форма из 2 строк ввода и широкой кнопки «Готово».',
      starterCode: `import tkinter as tk

root = tk.Tk()
root.title("Анкета")
root.geometry("340x190")

# Собери анкету через .grid()!

root.mainloop()
`,
      hints: [
        '`tk.Label(root, text="Имя:").grid(row=0, column=0)`, `tk.Entry(root).grid(row=0, column=1)` и так же для `row=1`.',
        'Кнопка: `.grid(row=2, column=0, columnspan=2)`.',
      ],
      testMode: 'python',
      testCode: `entries = [w for w in __tk__.by_kind('Entry') if w._layout and w._layout.get('manager') == 'grid']
labels = [w for w in __tk__.by_kind('Label') if w._layout and w._layout.get('manager') == 'grid']
btns = [w for w in __tk__.by_kind('Button') if w._layout and w._layout.get('manager') == 'grid']
assert len(entries) >= 2 and len(labels) >= 2 and len(btns) >= 1, 'Размести 2 Label, 2 Entry и 1 Button через .grid()!'`,
      solutionCode: `import tkinter as tk

root = tk.Tk()
root.title("Анкета")
root.geometry("340x190")

tk.Label(root, text="Имя:").grid(row=0, column=0, padx=6, pady=6)
e1 = tk.Entry(root, width=18); e1.grid(row=0, column=1, padx=6, pady=6)

tk.Label(root, text="Город:").grid(row=1, column=0, padx=6, pady=6)
e2 = tk.Entry(root, width=18); e2.grid(row=1, column=1, padx=6, pady=6)

tk.Button(root, text="Готово", bg="#16a34a", fg="white", width=16).grid(row=2, column=0, columnspan=2, pady=10)
root.mainloop()`,
    },
    {
      id: 'pb3-t3',
      moduleId: 'pb3',
      title: 'Уведомление через messagebox',
      difficulty: 'easy',
      category: 'strings',
      isMath: false,
      xp: 55,
      runtime: 'tkinter',
      description:
        'Подключи `from tkinter import messagebox`. Создай кнопку `"Показать секрет"`. При нажатии должно появляться окно `messagebox.showinfo("Секрет", "Ты супер-программист!")`!',
      expectedOutputExample: 'Нажатие кнопки вызывает всплывающее окно messagebox.showinfo.',
      starterCode: `import tkinter as tk
from tkinter import messagebox

root = tk.Tk()
root.title("Секрет")
root.geometry("300x160")

# Создай функцию с messagebox.showinfo(...) и кнопку!

root.mainloop()
`,
      hints: [
        'В функции: `messagebox.showinfo("Секрет", "Ты супер-программист!")`.',
      ],
      testMode: 'python',
      testCode: `assert len(__tk__.by_kind('Button')) >= 1, 'Создай кнопку!'
__tk__.click_button(0)
assert len(__tk__.message_boxes) >= 1, 'При нажатии кнопки нужно вызвать messagebox.showinfo(...)!'`,
      solutionCode: `import tkinter as tk
from tkinter import messagebox

root = tk.Tk()
root.title("Секрет")
root.geometry("300x160")

def show_secret():
    messagebox.showinfo("Секрет", "Ты супер-программист!")

tk.Button(root, text="Показать секрет", bg="#7c3aed", fg="white", command=show_secret).pack(pady=30)
root.mainloop()`,
    },
    {
      id: 'pb3-t4',
      moduleId: 'pb3',
      title: 'Проверка пароля с messagebox',
      difficulty: 'medium',
      category: 'logic',
      isMath: false,
      xp: 65,
      runtime: 'tkinter',
      description:
        'Создай поле `Entry` и кнопку `"Проверить"`. Если введён пароль `"python"`, вызови `messagebox.showinfo("Успех", "Доступ разрешён!")`, иначе — `messagebox.showerror("Ошибка", "Неверный пароль!")` (или `showwarning`).',
      expectedOutputExample: 'Пароль «python» → showinfo, любой другой → showerror/showwarning.',
      starterCode: `import tkinter as tk
from tkinter import messagebox

root = tk.Tk()
root.title("Проверка пароля")
root.geometry("340x180")

# Entry + Button + проверка пароля "python" через messagebox!

root.mainloop()
`,
      hints: [
        'Проверь `if entry.get() == "python": messagebox.showinfo(...) else: messagebox.showerror(...)`.',
      ],
      testMode: 'python',
      testCode: `__tk__.set_entry(0, 'wrong')
__tk__.click_button(0)
assert len(__tk__.message_boxes) >= 1 and __tk__.message_boxes[-1]['kind'] in ('error', 'warning'), 'На неверный пароль покажи showerror или showwarning!'
__tk__.set_entry(0, 'python')
__tk__.click_button(0)
assert __tk__.message_boxes[-1]['kind'] == 'info', 'На правильный пароль "python" покажи messagebox.showinfo!'`,
      solutionCode: `import tkinter as tk
from tkinter import messagebox

root = tk.Tk()
root.title("Проверка пароля")
root.geometry("340x180")

tk.Label(root, text="Введи пароль:").pack(pady=6)
entry = tk.Entry(root, width=18)
entry.pack(pady=5)

def check():
    if entry.get() == "python":
        messagebox.showinfo("Успех", "Доступ разрешён!")
    else:
        messagebox.showerror("Ошибка", "Неверный пароль!")

tk.Button(root, text="Проверить", bg="#2563eb", fg="white", command=check).pack(pady=10)
root.mainloop()`,
    },
    {
      id: 'pb3-t5',
      moduleId: 'pb3',
      title: 'Галочка Checkbutton — Включить турбо',
      difficulty: 'medium',
      category: 'games',
      isMath: false,
      xp: 65,
      runtime: 'tkinter',
      description:
        'Создай переменную `turbo = tk.IntVar()`, флажок `Checkbutton` `"Турбо-режим"`, кнопку `"Проверить"` и метку статуса. Когда галочка НЕ стоит — после нажатия метка пишет `"Обычный режим"`, а когда галочка поставлена (`turbo.get() == 1`) — метка пишет `"ТУРБО ВКЛЮЧЁН!"`!',
      expectedOutputExample: 'Галочка меняет режим после нажатия кнопки: Обычный ↔ ТУРБО ВКЛЮЧЁН!',
      starterCode: `import tkinter as tk

root = tk.Tk()
root.title("Настройки болида")
root.geometry("340x200")

turbo = tk.IntVar()
# Checkbutton, Button и Label статуса!

root.mainloop()
`,
      hints: [
        'Свяжи галочку: `tk.Checkbutton(root, text="Турбо-режим", variable=turbo).pack(pady=6)`.',
        'В функции проверь `if turbo.get() == 1: lbl.config(text="ТУРБО ВКЛЮЧЁН!") else: lbl.config(text="Обычный режим")`.',
      ],
      testMode: 'python',
      testCode: `assert len(__tk__.by_kind('Checkbutton')) >= 1, 'Создай флажок tk.Checkbutton(...)!'
__tk__.click_button(0)
t0 = ' '.join(l._resolve_text().lower() for l in __tk__.by_kind('Label'))
assert 'обыч' in t0, f'Без галочки метка должна писать «Обычный режим» (сейчас: "{t0}")!'
__tk__.toggle_check(0)
__tk__.click_button(0)
t1 = ' '.join(l._resolve_text().lower() for l in __tk__.by_kind('Label'))
assert 'турбо' in t1, f'С включённой галочкой метка должна писать «ТУРБО ВКЛЮЧЁН!» (сейчас: "{t1}")!'`,
      solutionCode: `import tkinter as tk

root = tk.Tk()
root.title("Настройки болида")
root.geometry("340x200")

turbo = tk.IntVar()
tk.Checkbutton(root, text="Турбо-режим", variable=turbo).pack(pady=8)
status = tk.Label(root, text="Обычный режим", font=("Arial", 13, "bold"))

def check():
    if turbo.get() == 1:
        status.config(text="ТУРБО ВКЛЮЧЁН!", fg="#dc2626")
    else:
        status.config(text="Обычный режим", fg="#111111")

tk.Button(root, text="Проверить", bg="#2563eb", fg="white", command=check).pack(pady=8)
status.pack(pady=8)
root.mainloop()`,
    },
    {
      id: 'pb3-t6',
      moduleId: 'pb3',
      title: 'Регулятор громкости на Scale',
      difficulty: 'medium',
      category: 'art',
      isMath: true,
      xp: 65,
      runtime: 'tkinter',
      description:
        'Создай ползунок `tk.Scale(root, from_=0, to=100, orient="horizontal")`, кнопку `"Показать громкость"` и метку `Label`. При нажатии кнопки метка должна выводить текущее значение ползунка `scale.get()` (например `"Громкость: 50"`).',
      expectedOutputExample: 'Ползунок 0..100 + кнопка показывают выбранную громкость в метке.',
      starterCode: `import tkinter as tk

root = tk.Tk()
root.title("Громкость")
root.geometry("340x200")

# Создай Scale, Button и Label!

root.mainloop()
`,
      hints: [
        'Ползунок: `vol = tk.Scale(root, from_=0, to=100, orient="horizontal"); vol.set(50); vol.pack(pady=8)`.',
        'В функции: `lbl.config(text=f"Громкость: {vol.get()}")`.',
      ],
      testMode: 'python',
      testCode: `scales = __tk__.by_kind('Scale')
assert len(scales) >= 1, 'Создай ползунок tk.Scale(...)!'
scales[0].set(75)
__tk__.click_button(0)
texts = ' '.join(l._resolve_text() for l in __tk__.by_kind('Label'))
assert '75' in texts, f'Когда ползунок на 75, метка должна вывести 75 (сейчас: "{texts}")!'`,
      solutionCode: `import tkinter as tk

root = tk.Tk()
root.title("Громкость")
root.geometry("340x200")

vol = tk.Scale(root, from_=0, to=100, orient="horizontal")
vol.set(50)
vol.pack(pady=10)

out = tk.Label(root, text="Громкость: 50", font=("Arial", 14, "bold"))

def show_vol():
    out.config(text=f"Громкость: {vol.get()}")

tk.Button(root, text="Показать громкость", bg="#2563eb", fg="white", command=show_vol).pack(pady=8)
out.pack(pady=8)
root.mainloop()`,
    },
    {
      id: 'pb3-t7',
      moduleId: 'pb3',
      title: 'Конструктор пиццы ★',
      difficulty: 'hard',
      isStarred: true,
      category: 'math',
      isMath: true,
      xp: 90,
      runtime: 'tkinter',
      description:
        'Особая задача со звёздочкой!\nСоздай калькулятор пиццы: базовая цена `300`. Добавь **два флажка `Checkbutton`**:\n1) «Сыр (+50)»\n2) «Грибы (+70)»\nПри нажатии на кнопку `"Посчитать"` метка должна показывать точную итоговую сумму (`300`, `350`, `370` или `420`)!',
      expectedOutputExample: 'Галочки добавляют +50 и +70 к базовым 300 рублям, кнопка считает итог!',
      starterCode: `import tkinter as tk

root = tk.Tk()
root.title("Пиццерия")
root.geometry("340x230")

# Два IntVar, два Checkbutton (+50 и +70), кнопка и метка суммы!

root.mainloop()
`,
      hints: [
        'Формула: `total = 300 + cheese.get() * 50 + mush.get() * 70`.',
      ],
      testMode: 'python',
      testCode: `assert len(__tk__.by_kind('Checkbutton')) >= 2, 'Нужно 2 флажка Checkbutton!'
__tk__.click_button(0)
assert '300' in ' '.join(l._resolve_text() for l in __tk__.by_kind('Label')), 'Без добавок цена должна быть 300!'
__tk__.toggle_check(0)
__tk__.click_button(0)
assert '350' in ' '.join(l._resolve_text() for l in __tk__.by_kind('Label')), 'С первой добавкой (+50) цена должна быть 350!'
__tk__.toggle_check(1)
__tk__.click_button(0)
assert '420' in ' '.join(l._resolve_text() for l in __tk__.by_kind('Label')), 'С обеими добавками (+50 и +70) цена должна быть 420!'`,
      solutionCode: `import tkinter as tk

root = tk.Tk()
root.title("Пиццерия")
root.geometry("340x230")

v1 = tk.IntVar()
v2 = tk.IntVar()

tk.Label(root, text="Базовая пицца: 300 руб.", font=("Arial", 13, "bold")).pack(pady=6)
tk.Checkbutton(root, text="Сыр (+50)", variable=v1).pack(pady=4)
tk.Checkbutton(root, text="Грибы (+70)", variable=v2).pack(pady=4)

out = tk.Label(root, text="Итого: 300", font=("Arial", 14, "bold"), fg="#16a34a")

def calc():
    total = 300 + v1.get() * 50 + v2.get() * 70
    out.config(text=f"Итого: {total} руб.")

tk.Button(root, text="Посчитать", bg="#ea580c", fg="white", command=calc).pack(pady=8)
out.pack(pady=6)
root.mainloop()`,
    },
    {
      id: 'pb3-t8',
      moduleId: 'pb3',
      title: 'Панель настроек на Frame + messagebox ★',
      difficulty: 'hard',
      isStarred: true,
      category: 'games',
      isMath: false,
      xp: 95,
      runtime: 'tkinter',
      description:
        'Особая задача со звёздочкой!\nСоздай окно «Настройки игры», в котором:\n1. Создан контейнер `frame = tk.Frame(root)` (размещён через `.pack()`).\n2. Внутри `frame` лежат минимум **2 флажка `Checkbutton`** (например, «Звук» и «Музыка»).\n3. Кнопка `"Сохранить"` показывает `messagebox.showinfo("Сохранено", ...)` с информацией о настройках!',
      expectedOutputExample: 'Окно настроек с контейнером Frame, двумя галочками и уведомлением при сохранении.',
      starterCode: `import tkinter as tk
from tkinter import messagebox

root = tk.Tk()
root.title("Настройки игры")
root.geometry("360x220")

# Создай Frame, внутри 2 Checkbutton, и кнопку «Сохранить» с messagebox.showinfo!

root.mainloop()
`,
      hints: [
        'Передай `frame` первым аргументом в `tk.Checkbutton(frame, text="Звук", variable=v1).pack()`.',
      ],
      testMode: 'python',
      testCode: `frames = [w for w in __tk__.by_kind('Frame') if w._layout is not None]
assert len(frames) >= 1, 'Создай контейнер tk.Frame(root) и размести его!'
checks = __tk__.by_kind('Checkbutton')
assert len(checks) >= 2, 'Добавь минимум 2 Checkbutton внутри Frame!'
__tk__.click_button(0)
assert len(__tk__.message_boxes) >= 1, 'Кнопка «Сохранить» должна показывать messagebox.showinfo(...)!'`,
      solutionCode: `import tkinter as tk
from tkinter import messagebox

root = tk.Tk()
root.title("Настройки игры")
root.geometry("360x220")

tk.Label(root, text="НАСТРОЙКИ ИГРЫ", font=("Arial", 15, "bold")).pack(pady=8)

frame = tk.Frame(root, bg="#e2e8f0")
frame.pack(pady=6)

v_sound = tk.IntVar(value=1)
v_music = tk.IntVar(value=0)
tk.Checkbutton(frame, text="Звуковые эффекты", variable=v_sound).pack(pady=3)
tk.Checkbutton(frame, text="Фоновая музыка", variable=v_music).pack(pady=3)

def save_settings():
    messagebox.showinfo("Сохранено", f"Звук: {v_sound.get()}, Музыка: {v_music.get()}")

tk.Button(root, text="Сохранить", bg="#16a34a", fg="white", command=save_settings).pack(pady=10)
root.mainloop()`,
    },
  ],
  exam: {
    id: 'exam-pb3',
    moduleId: 'pb3',
    title: 'Контрольная работа №3 (Pre-Beginner): Grid, флажки и диалоги',
    description: 'Проверяем раскладку grid(), контейнеры Frame, Checkbutton + IntVar, Scale и всплывающие окна messagebox!',
    durationMinutes: 25,
    xpReward: 210,
    questions: [
      {
        id: 'epb3-q1',
        moduleId: 'pb3',
        question: 'Как расположить метку в строке 1 и столбце 2 с помощью сетки?',
        options: ['lbl.grid(row=1, column=2)', 'lbl.pack(row=1, column=2)', 'lbl.grid(1, 2)', 'lbl.table(1, 2)'],
        correctIndex: 0,
        explanation: 'Метод `.grid()` принимает именованные параметры `row` и `column`.',
        category: 'logic',
        xp: 0,
      },
      {
        id: 'epb3-q2',
        moduleId: 'pb3',
        question: 'Какой параметр растягивает виджет на 3 столбца в `.grid()`?',
        options: ['columnspan=3', 'colwidth=3', 'columns=3', 'span=3'],
        correctIndex: 0,
        explanation: '`columnspan` задаёт количество объединяемых столбцов.',
        category: 'art',
        xp: 0,
      },
      {
        id: 'epb3-q3',
        moduleId: 'pb3',
        question: 'Какой виджет создаёт флажок-галочку?',
        options: ['tk.Checkbutton', 'tk.TickButton', 'tk.Switch', 'tk.Flag'],
        correctIndex: 0,
        explanation: 'Галочка создаётся классом `tk.Checkbutton`.',
        category: 'logic',
        xp: 0,
      },
      {
        id: 'epb3-q4',
        moduleId: 'pb3',
        question: 'Как подключить модуль всплывающих сообщений Tkinter?',
        options: ['from tkinter import messagebox', 'import msgbox', 'from tk import alert', 'import tkinter.alert'],
        correctIndex: 0,
        explanation: 'Правильный импорт: `from tkinter import messagebox`.',
        category: 'logic',
        xp: 0,
      },
      {
        id: 'epb3-q5',
        moduleId: 'pb3',
        question: 'Что вернёт `var.get()` у `IntVar()`, если галочка снята?',
        options: ['0', '1', '""', '-1'],
        correctIndex: 0,
        explanation: 'Снятая галочка = `0`, отмеченная = `1`.',
        category: 'math',
        xp: 0,
      },
      {
        id: 'epb3-q6',
        moduleId: 'pb3',
        question: 'Какой виджет служит контейнером-рамкой для группировки других виджетов?',
        options: ['tk.Frame', 'tk.Group', 'tk.Div', 'tk.Box'],
        correctIndex: 0,
        explanation: '`tk.Frame` группирует дочерние виджеты.',
        category: 'art',
        xp: 0,
      },
      {
        id: 'epb3-q7',
        moduleId: 'pb3',
        question: 'Какой параметр задаёт минимальное значение у ползунка `tk.Scale`?',
        options: ['from_=0', 'min=0', 'start=0', 'begin=0'],
        correctIndex: 0,
        explanation: 'У `Scale` границы задаются как `from_=0, to=100`.',
        category: 'logic',
        xp: 0,
      },
      {
        id: 'epb3-q8',
        moduleId: 'pb3',
        question: 'Что покажет `messagebox.showerror("Ошибка", "Пустое поле")`?',
        options: [
          'Всплывающее окно об ошибке с заголовком «Ошибка» и текстом «Пустое поле»',
          'Закроет Python',
          'Очистит все поля Entry',
          'Напечатает текст в консоль',
        ],
        correctIndex: 0,
        explanation: '`showerror` выводит диалоговое окно ошибки.',
        category: 'strings',
        xp: 0,
      },
    ],
    tasks: [
      {
        id: 'epb3-t1',
        moduleId: 'pb3',
        title: 'Сетка 2×2 из меток',
        difficulty: 'easy',
        category: 'art',
        isMath: false,
        xp: 0,
        runtime: 'tkinter',
        description: 'Размести 4 метки `Label` сеткой 2×2 с помощью `.grid(row=..., column=...)`.',
        expectedOutputExample: 'Таблица 2×2 из четырёх меток Label.',
        starterCode: `import tkinter as tk
root = tk.Tk()
# 4 Label в сетке 2x2
`,
        hints: [],
        testMode: 'python',
        testCode: `lbls = [w for w in __tk__.by_kind('Label') if w._layout and w._layout.get('manager') == 'grid']
assert len(lbls) >= 4, 'Нужно 4 метки через .grid()!'
assert len({w._layout.get('row') for w in lbls}) >= 2 and len({w._layout.get('column') for w in lbls}) >= 2, 'Сделай 2 строки и 2 столбца!'`,
        solutionCode: `import tkinter as tk
root = tk.Tk()
tk.Label(root, text="A1").grid(row=0, column=0, padx=6, pady=6)
tk.Label(root, text="B1").grid(row=0, column=1, padx=6, pady=6)
tk.Label(root, text="A2").grid(row=1, column=0, padx=6, pady=6)
tk.Label(root, text="B2").grid(row=1, column=1, padx=6, pady=6)
root.mainloop()`,
      },
      {
        id: 'epb3-t2',
        moduleId: 'pb3',
        title: 'Диалог приветствия',
        difficulty: 'medium',
        category: 'strings',
        isMath: false,
        xp: 0,
        runtime: 'tkinter',
        description: 'Создай `Entry` и кнопку `"Сказать"`. По нажатию покажи `messagebox.showinfo("Привет", ...)` с текстом, который ввели в `Entry`!',
        expectedOutputExample: 'Ввод имени + кнопка → всплывает messagebox.showinfo с этим именем.',
        starterCode: `import tkinter as tk
from tkinter import messagebox
root = tk.Tk()
# Entry + Button + messagebox.showinfo
`,
        hints: [],
        testMode: 'python',
        testCode: `__tk__.set_entry(0, 'Макс'); __tk__.click_button(0)
assert len(__tk__.message_boxes) >= 1 and 'Макс' in __tk__.message_boxes[-1]['message'], 'В окне showinfo должно быть имя из Entry!'`,
        solutionCode: `import tkinter as tk
from tkinter import messagebox
root = tk.Tk()
e = tk.Entry(root); e.pack(pady=8)
def hi(): messagebox.showinfo("Привет", f"Привет, {e.get()}!")
tk.Button(root, text="Сказать", command=hi).pack(pady=8)
root.mainloop()`,
      },
      {
        id: 'epb3-t3',
        moduleId: 'pb3',
        title: 'Скидка по галочке',
        difficulty: 'hard',
        category: 'math',
        isMath: true,
        xp: 0,
        runtime: 'tkinter',
        description: 'Товар стоит `500`. Есть `Checkbutton` «Есть скидка (-100)», кнопка `"Цена"` и метка. Без галочки кнопка показывает `500`, с галочкой — `400`!',
        expectedOutputExample: 'Без галочки 500, с галочкой 400.',
        starterCode: `import tkinter as tk
root = tk.Tk()
# Checkbutton + IntVar + Button + Label
`,
        hints: [],
        testMode: 'python',
        testCode: `__tk__.click_button(0)
assert '500' in ' '.join(l._resolve_text() for l in __tk__.by_kind('Label')), 'Без скидки должно быть 500!'
__tk__.toggle_check(0); __tk__.click_button(0)
assert '400' in ' '.join(l._resolve_text() for l in __tk__.by_kind('Label')), 'Со скидкой должно быть 400!'`,
        solutionCode: `import tkinter as tk
root = tk.Tk()
disc = tk.IntVar()
tk.Checkbutton(root, text="Есть скидка (-100)", variable=disc).pack(pady=6)
out = tk.Label(root, text="500")
def show(): out.config(text=str(500 - disc.get() * 100))
tk.Button(root, text="Цена", command=show).pack(pady=6)
out.pack(pady=6)
root.mainloop()`,
      },
    ],
  },
};
