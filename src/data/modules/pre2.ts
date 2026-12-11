import { LearningModule } from '../../types';

export const preModule2: LearningModule = {
  id: 'pb2',
  courseId: 'pre-beginner',
  number: 2,
  title: 'Кнопки, поля ввода и живые события',
  subtitle: 'Модуль 2: оживляем кнопки через command=, читаем текст из Entry.get() и меняем виджеты через config()',
  icon: 'bolt',
  accentColor: '#4EC9B0',
  theory: [
    {
      id: 'pb2-th1',
      title: 'Оживляем кнопку: command и label.config()',
      summary: 'Как заставить кнопку выполнять функцию и менять текст в окне прямо на глазах',
      content: [
        'В первом модуле кнопки были просто картинками. Чтобы кнопка **действовала**, ей передают параметр **`command=имя_функции`** (как и в `turtle.onkey`, **без круглых скобок**!).',
        'А чтобы поменять текст или цвет уже созданной метки `Label`, используют метод **`label.config(text="Новый текст!", fg="lime")`**!',
        'Запусти пример ниже и **нажми на кнопку прямо в окне Tkinter** — текст мгновенно изменится!',
      ],
      cheatSheet: [
        { code: 'def on_click(): ...', meaning: 'Функция, которая сработает при клике' },
        { code: 'tk.Button(root, text="Жми", command=on_click)', meaning: 'Привязать функцию к кнопке (БЕЗ скобок!)' },
        { code: 'label.config(text="Ура!", fg="green")', meaning: 'Изменить текст и цвет метки на лету' },
      ],
      example: {
        title: 'Живая кнопка-счётчик кликов (покликай прямо в окне!)',
        code: `import tkinter as tk

root = tk.Tk()
root.title("Кликер v1.0")
root.geometry("340x200")
root.configure(bg="#111827")

clicks = 0

def add_click():
    global clicks
    clicks = clicks + 1
    counter_label.config(text=f"Кликов: {clicks}")

counter_label = tk.Label(root, text="Кликов: 0", fg="#4ade80", bg="#111827", font=("Arial", 20, "bold"))
counter_label.pack(pady=20)

tk.Button(root, text="КЛИК +1", bg="#2563eb", fg="white", font=("Arial", 14, "bold"), command=add_click).pack(pady=10)

root.mainloop()`,
        explanation: 'Каждый клик по кнопке вызывает add_click(), увеличивает переменную clicks и обновляет counter_label!',
      },
      tip: 'Если переменная (например `clicks`) создана вне функции, а ты меняешь её внутри, обязательно напиши в первой строке функции `global clicks`!',
    },
    {
      id: 'pb2-th2',
      title: 'Поле ввода Entry и метод .get()',
      summary: 'Как спросить у пользователя имя или число прямо в графическом окне',
      content: [
        'В консоли мы спрашивали пользователя через `input()`, а в оконных программах для этого существует виджет **`tk.Entry(root)`** — однострочное текстовое поле!',
        'Чтобы прочитать всё, что пользователь напечатал в поле, вызывают метод **`entry.get()`**. Он всегда возвращает строку (`str`).',
        'Можно даже очистить поле после нажатия: `entry.delete(0, tk.END)`!',
      ],
      cheatSheet: [
        { code: 'entry = tk.Entry(root, width=20)', meaning: 'Создать поле для ввода текста' },
        { code: 'text = entry.get()', meaning: 'Прочитать введённый текст (строку)' },
        { code: 'num = int(entry.get())', meaning: 'Превратить введённый текст в целое число' },
        { code: 'entry.delete(0, tk.END)', meaning: 'Очистить поле ввода' },
      ],
      example: {
        title: 'Интерактивное приветствие по имени',
        code: `import tkinter as tk

root = tk.Tk()
root.title("Приветствие")
root.geometry("360x220")

tk.Label(root, text="Введи своё имя:", font=("Arial", 12, "bold")).pack(pady=8)
name_entry = tk.Entry(root, width=22, font=("Arial", 13))
name_entry.pack(pady=5)

result = tk.Label(root, text="...", fg="#000080", font=("Arial", 14, "bold"))

def say_hello():
    name = name_entry.get()
    result.config(text=f"Привет, {name}!")

tk.Button(root, text="Поздороваться", bg="#16a34a", fg="white", command=say_hello).pack(pady=8)
result.pack(pady=8)

root.mainloop()`,
        explanation: 'Запусти пример, впиши своё имя прямо в белое поле внутри окна Tkinter и нажми кнопку «Поздороваться»!',
      },
      tip: 'Не пиши `entry = tk.Entry(root).pack()` в одну строку! Метод `.pack()` возвращает `None`, и потом `entry.get()` выдаст ошибку. Всегда разделяй на две строки!',
    },
    {
      id: 'pb2-th3',
      title: 'Вычисления в окне: int() и защита try / except',
      summary: 'Делаем оконные калькуляторы и конвертеры, которые не падают от опечаток',
      content: [
        'Поскольку `entry.get()` всегда возвращает **строку** (например `"15"`), перед математикой её нужно превратить в число с помощью `int(entry.get())` или `float(entry.get())`.',
        'А если пользователь случайно ввёл буквы вместо числа? Чтобы программа не сломалась с ошибкой `ValueError`, оборачиваем вычисление в **`try: ... except ValueError:`** и красиво пишем в метке `"Введи число!"`.',
      ],
      cheatSheet: [
        { code: 'a = int(entry1.get())', meaning: 'Преобразовать текст из поля в целое число' },
        { code: 'try: ... except ValueError:', meaning: 'Безопасно поймать ошибку, если ввели не число' },
        { code: 'res.config(text=f"Сумма: {a + b}")', meaning: 'Вывести результат расчёта в окно' },
      ],
      example: {
        title: 'Оконный удвоитель чисел',
        code: `import tkinter as tk

root = tk.Tk()
root.title("Удвоитель")
root.geometry("340x210")

tk.Label(root, text="Введи число:").pack(pady=6)
num_entry = tk.Entry(root, width=16)
num_entry.pack(pady=4)

out = tk.Label(root, text="Результат: ?", font=("Arial", 14, "bold"), fg="#000080")

def calc():
    try:
        n = int(num_entry.get())
        out.config(text=f"Результат: {n * 2}")
    except ValueError:
        out.config(text="Ошибка: введи число!")

tk.Button(root, text="Умножить на 2", bg="#2563eb", fg="white", command=calc).pack(pady=8)
out.pack(pady=8)
root.mainloop()`,
        explanation: 'Попробуй ввести число (например 25), а потом буквы — увидишь, как аккуратно работает try/except!',
      },
      tip: 'Для двух чисел просто создай два поля `e1 = tk.Entry(root)` и `e2 = tk.Entry(root)`!',
    },
  ],
  quizzes: [
    {
      id: 'pb2-q1',
      moduleId: 'pb2',
      question: 'Как правильно привязать функцию `greet` к кнопке?',
      options: [
        'tk.Button(root, text="Жми", command=greet)',
        'tk.Button(root, text="Жми", command=greet())',
        'tk.Button(root, text="Жми", click=greet)',
        'tk.Button(root, text="Жми", onpress=greet)',
      ],
      correctIndex: 0,
      explanation: 'Используется параметр `command=greet` строго БЕЗ круглых скобок.',
      category: 'logic',
      xp: 15,
    },
    {
      id: 'pb2-q2',
      moduleId: 'pb2',
      question: 'Какой метод читает текст, который пользователь ввёл в поле `Entry`?',
      options: ['entry.get()', 'entry.read()', 'entry.input()', 'entry.text()'],
      correctIndex: 0,
      explanation: 'Метод `.get()` возвращает текущую строку из поля `Entry`.',
      category: 'strings',
      xp: 15,
    },
    {
      id: 'pb2-q3',
      moduleId: 'pb2',
      question: 'Почему строка `e = tk.Entry(root).pack()` приводит к ошибке при вызове `e.get()`?',
      options: [
        'Потому что .pack() возвращает None, и в переменной e оказывается None',
        'Потому что Entry нельзя упаковывать через pack()',
        'Потому что переменная не может называться одной буквой e',
        'Потому что нужно писать Pack() с большой буквы',
      ],
      correctIndex: 0,
      explanation: 'Правильно всегда в 2 строки: `e = tk.Entry(root)`, а затем `e.pack()`.',
      category: 'logic',
      xp: 20,
    },
    {
      id: 'pb2-q4',
      moduleId: 'pb2',
      question: 'Каким методом изменить текст уже созданной метки `lbl` после нажатия кнопки?',
      options: ['lbl.config(text="Готово!")', 'lbl.set_text("Готово!")', 'lbl.change("Готово!")', 'lbl.write("Готово!")'],
      correctIndex: 0,
      explanation: 'Метод `.config(...)` (или `.configure(...)`) обновляет любые свойства виджета на лету.',
      category: 'logic',
      xp: 15,
    },
    {
      id: 'pb2-q5',
      moduleId: 'pb2',
      question: 'Что вернёт `entry.get()`, если пользователь ввёл в поле число `42`?',
      options: ['Строку "42"', 'Целое число 42', 'Список [4, 2]', 'True'],
      correctIndex: 0,
      explanation: 'Поле ввода всегда возвращает строку (`str`), для вычислений нужно `int(entry.get())`.',
      category: 'strings',
      xp: 15,
    },
    {
      id: 'pb2-q6',
      moduleId: 'pb2',
      question: 'Зачем в кликере внутри функции `add_click()` пишут `global score`?',
      options: [
        'Чтобы можно было увеличивать внешнюю переменную score внутри функции',
        'Чтобы сделать кнопку шире на весь экран',
        'Чтобы сохранить результат в интернет',
        'Чтобы score стал строкой',
      ],
      correctIndex: 0,
      explanation: 'Ключевое слово `global` разрешает функции изменять глобальную переменную.',
      category: 'logic',
      xp: 15,
    },
    {
      id: 'pb2-q7',
      moduleId: 'pb2',
      question: 'Какой метод очищает всё содержимое поля `entry`?',
      options: ['entry.delete(0, tk.END)', 'entry.clear()', 'entry.empty()', 'entry.remove()'],
      correctIndex: 0,
      explanation: '`entry.delete(0, tk.END)` удаляет символы с самого начала (0) до конца (`tk.END`).',
      category: 'strings',
      xp: 15,
    },
    {
      id: 'pb2-q8',
      moduleId: 'pb2',
      question: 'Какую ошибку поймает `except ValueError:`, если в числовое поле ввели `"привет"` и вызвали `int(...)`?',
      options: [
        'Ошибку преобразования текста в число',
        'Ошибку отсутствия кнопки',
        'Ошибку деления на ноль',
        'Ошибку отступов',
      ],
      correctIndex: 0,
      explanation: '`int("привет")` вызывает `ValueError`, которую удобно перехватить через `try / except`.',
      category: 'logic',
      xp: 15,
    },
    {
      id: 'pb2-q9',
      moduleId: 'pb2',
      question: 'Можно ли одной кнопкой поменять цвет фона всего окна `root`?',
      options: [
        'Да, вызвав root.configure(bg="navy") внутри функции кнопки',
        'Нет, фон окна задаётся только один раз при старте',
        'Только если удалить все кнопки',
        'Только в модуле turtle',
      ],
      correctIndex: 0,
      explanation: 'Любое свойство окна, включая `bg`, можно менять в любой момент через `root.configure(bg=...)`.',
      category: 'art',
      xp: 15,
    },
    {
      id: 'pb2-q10',
      moduleId: 'pb2',
      question: 'Какой виджет подходит для ввода пользователем своего имени?',
      options: ['tk.Entry', 'tk.Label', 'tk.Button', 'tk.Canvas'],
      correctIndex: 0,
      explanation: '`tk.Entry` — это поле для однострочного ввода текста.',
      category: 'logic',
      xp: 15,
    },
  ],
  tasks: [
    {
      id: 'pb2-t1',
      moduleId: 'pb2',
      title: 'Волшебная кнопка',
      difficulty: 'easy',
      category: 'logic',
      isMath: false,
      xp: 45,
      runtime: 'tkinter',
      description:
        'Создай метку `Label` с начальным текстом `"Нажми кнопку!"` и кнопку `Button`. При нажатии на кнопку текст метки должен поменяться на `"Магия сработала!"` (с помощью `command=...` и `label.config(text=...)`).',
      expectedOutputExample: 'Клик по кнопке мгновенно меняет текст на «Магия сработала!».',
      starterCode: `import tkinter as tk

root = tk.Tk()
root.title("Волшебная кнопка")
root.geometry("340x180")

label = tk.Label(root, text="Нажми кнопку!", font=("Arial", 14, "bold"))
label.pack(pady=20)

# Напиши функцию и создай кнопку с command=...

root.mainloop()
`,
      hints: [
        'Функция: `def magic(): label.config(text="Магия сработала!")`.',
        'Кнопка: `tk.Button(root, text="Колдовать", command=magic).pack(pady=10)`.',
      ],
      testMode: 'python',
      testCode: `assert len(__tk__.by_kind('Button')) >= 1, 'Создай кнопку Button!'
assert len(__tk__.by_kind('Label')) >= 1, 'Создай метку Label!'
__tk__.click_button(0)
assert any('магия' in l._resolve_text().lower() for l in __tk__.by_kind('Label')), 'После нажатия на кнопку текст Label должен измениться на «Магия сработала!»!'`,
      solutionCode: `import tkinter as tk

root = tk.Tk()
root.title("Волшебная кнопка")
root.geometry("340x180")

label = tk.Label(root, text="Нажми кнопку!", font=("Arial", 14, "bold"))
label.pack(pady=20)

def magic():
    label.config(text="Магия сработала!", fg="#16a34a")

tk.Button(root, text="Колдовать", bg="#7c3aed", fg="white", command=magic).pack(pady=10)
root.mainloop()`,
    },
    {
      id: 'pb2-t2',
      moduleId: 'pb2',
      title: 'Мини-кликер (+1)',
      difficulty: 'easy',
      category: 'games',
      isMath: true,
      xp: 55,
      runtime: 'tkinter',
      description:
        'Сделай свой первый **Кликер**! На экране метка показывает `"0"`, а кнопка при каждом нажатии увеличивает счётчик на `+1` и обновляет текст метки (например, после 3 кликов в метке должно быть число `3`).',
      expectedOutputExample: 'Каждый клик по кнопке увеличивает число на экране: 0 → 1 → 2 → 3...',
      starterCode: `import tkinter as tk

root = tk.Tk()
root.title("Кликер")
root.geometry("320x190")

count = 0
score_lbl = tk.Label(root, text="0", font=("Arial", 22, "bold"))
score_lbl.pack(pady=16)

# Напиши функцию клика (не забудь global count!) и кнопку!

root.mainloop()
`,
      hints: [
        'В функции: `global count`, затем `count += 1` и `score_lbl.config(text=str(count))`.',
      ],
      testMode: 'python',
      testCode: `assert len(__tk__.by_kind('Button')) >= 1, 'Создай кнопку клика!'
__tk__.click_button(0)
__tk__.click_button(0)
__tk__.click_button(0)
texts = ' '.join(l._resolve_text() for l in __tk__.by_kind('Label'))
assert '3' in texts, f'После 3 нажатий на кнопку в метке должно появиться число 3 (сейчас: "{texts}")!'`,
      solutionCode: `import tkinter as tk

root = tk.Tk()
root.title("Кликер")
root.geometry("320x190")

count = 0
score_lbl = tk.Label(root, text="0", font=("Arial", 22, "bold"), fg="#000080")
score_lbl.pack(pady=16)

def on_click():
    global count
    count += 1
    score_lbl.config(text=f"Кликов: {count}")

tk.Button(root, text="+1 КЛИК", bg="#16a34a", fg="white", font=("Arial", 13, "bold"), command=on_click).pack(pady=10)
root.mainloop()`,
    },
    {
      id: 'pb2-t3',
      moduleId: 'pb2',
      title: 'Генератор приветствий с Entry',
      difficulty: 'easy',
      category: 'strings',
      isMath: false,
      xp: 55,
      runtime: 'tkinter',
      description:
        'Создай поле ввода `Entry`, кнопку `"Поздороваться"` и метку `Label` для ответа. Когда пользователь вводит имя (например `"Алиса"`) и нажимает кнопку, в метке должно появиться `"Привет, Алиса!"`!',
      expectedOutputExample: 'Ввод «Алиса» + клик → метка показывает «Привет, Алиса!».',
      starterCode: `import tkinter as tk

root = tk.Tk()
root.title("Приветствие")
root.geometry("350x200")

# Создай Entry, Button и Label для ответа!

root.mainloop()
`,
      hints: [
        'Создавай `entry = tk.Entry(root)` и `entry.pack()` на РАЗНЫХ строках!',
        'В функции кнопки: `name = entry.get()` и `res.config(text=f"Привет, {name}!")`.',
      ],
      testMode: 'python',
      testCode: `assert len(__tk__.by_kind('Entry')) >= 1, 'Добавь поле ввода tk.Entry(root)!'
assert len(__tk__.by_kind('Button')) >= 1, 'Добавь кнопку Button!'
__tk__.set_entry(0, 'Алиса')
__tk__.click_button(0)
texts = ' '.join(l._resolve_text() for l in __tk__.by_kind('Label'))
assert 'Алиса' in texts and 'привет' in texts.lower(), f'После ввода "Алиса" и клика в метке должно появиться «Привет, Алиса!» (сейчас: "{texts}")!'`,
      solutionCode: `import tkinter as tk

root = tk.Tk()
root.title("Приветствие")
root.geometry("350x200")

tk.Label(root, text="Как тебя зовут?").pack(pady=6)
entry = tk.Entry(root, width=20)
entry.pack(pady=5)

out = tk.Label(root, text="", font=("Arial", 14, "bold"), fg="#000080")

def greet():
    out.config(text=f"Привет, {entry.get()}!")

tk.Button(root, text="Поздороваться", bg="#2563eb", fg="white", command=greet).pack(pady=8)
out.pack(pady=8)
root.mainloop()`,
    },
    {
      id: 'pb2-t4',
      moduleId: 'pb2',
      title: 'Переключатель «День / Ночь»',
      difficulty: 'medium',
      category: 'art',
      isMath: false,
      xp: 60,
      runtime: 'tkinter',
      description:
        'Создай окно с двумя кнопками: `"Ночь"` (меняет фон окна на тёмный `"#111827"` или `"black"`) и `"День"` (меняет фон окна на светлый `"white"` или `"#f8fafc"`).',
      expectedOutputExample: 'Кнопки «Ночь» и «День» мгновенно меняют тему окна Tkinter!',
      starterCode: `import tkinter as tk

root = tk.Tk()
root.title("День / Ночь")
root.geometry("320x180")

# Создай функции set_night и set_day и привяжи их к двум кнопкам!

root.mainloop()
`,
      hints: [
        'В функциях вызывай `root.configure(bg="#111827")` и `root.configure(bg="white")`.',
      ],
      testMode: 'python',
      testCode: `assert len(__tk__.by_kind('Button')) >= 2, 'Создай 2 кнопки: «Ночь» и «День»!'
__tk__.click_button('ночь')
bg_night = str(__tk__.root._props.get('bg', '')).lower()
__tk__.click_button('день')
bg_day = str(__tk__.root._props.get('bg', '')).lower()
assert bg_night != bg_day and bg_night != '', 'Кнопки «Ночь» и «День» должны менять цвет фона окна root!'`,
      solutionCode: `import tkinter as tk

root = tk.Tk()
root.title("День / Ночь")
root.geometry("320x180")

def set_night():
    root.configure(bg="#111827")

def set_day():
    root.configure(bg="white")

tk.Button(root, text="Ночь", bg="#1e293b", fg="white", width=12, command=set_night).pack(pady=10)
tk.Button(root, text="День", bg="#fde047", fg="black", width=12, command=set_day).pack(pady=10)
root.mainloop()`,
    },
    {
      id: 'pb2-t5',
      moduleId: 'pb2',
      title: 'Умножатор на 10',
      difficulty: 'medium',
      category: 'math',
      isMath: true,
      xp: 60,
      runtime: 'tkinter',
      description:
        'Создай поле `Entry`, кнопку `"Умножить на 10"` и метку результата. При вводе числа (например `7`) и клике по кнопке в метке должен показаться ответ `70`!',
      expectedOutputExample: 'Ввод 7 + клик → метка показывает 70.',
      starterCode: `import tkinter as tk

root = tk.Tk()
root.title("Умножатор x10")
root.geometry("340x200")

# Создай Entry, Button и Label!

root.mainloop()
`,
      hints: [
        'Не забудь перевести строку в число: `n = int(entry.get())`, затем `res = n * 10`.',
      ],
      testMode: 'python',
      testCode: `assert len(__tk__.by_kind('Entry')) >= 1 and len(__tk__.by_kind('Button')) >= 1, 'Нужны Entry и Button!'
__tk__.set_entry(0, '7')
__tk__.click_button(0)
t1 = ' '.join(l._resolve_text() for l in __tk__.by_kind('Label'))
assert '70' in t1, f'Для 7 ожидалось 70, получилось: "{t1}"'
__tk__.set_entry(0, '15')
__tk__.click_button(0)
t2 = ' '.join(l._resolve_text() for l in __tk__.by_kind('Label'))
assert '150' in t2, f'Для 15 ожидалось 150, получилось: "{t2}"'`,
      solutionCode: `import tkinter as tk

root = tk.Tk()
root.title("Умножатор x10")
root.geometry("340x200")

entry = tk.Entry(root, width=16)
entry.pack(pady=10)

out = tk.Label(root, text="Ответ: ?", font=("Arial", 15, "bold"))

def calc():
    n = int(entry.get())
    out.config(text=f"Ответ: {n * 10}")

tk.Button(root, text="Умножить на 10", bg="#2563eb", fg="white", command=calc).pack(pady=8)
out.pack(pady=8)
root.mainloop()`,
    },
    {
      id: 'pb2-t6',
      moduleId: 'pb2',
      title: 'Сумматор двух полей',
      difficulty: 'medium',
      category: 'math',
      isMath: true,
      xp: 70,
      runtime: 'tkinter',
      description:
        'Создай **два поля `Entry`** для двух чисел, кнопку `"Сложить"` и метку для результата. При вводе, например, `12` и `30` и нажатии кнопки метка должна вывести `42`!',
      expectedOutputExample: 'Два поля ввода (12 и 30) + кнопка «Сложить» → в метке появляется 42.',
      starterCode: `import tkinter as tk

root = tk.Tk()
root.title("Сумматор")
root.geometry("340x230")

# Создай 2 Entry, кнопку «Сложить» и Label результата!

root.mainloop()
`,
      hints: [
        'Прочитай оба поля: `a = int(e1.get())`, `b = int(e2.get())`, и выведи `a + b` в метку.',
      ],
      testMode: 'python',
      testCode: `assert len(__tk__.by_kind('Entry')) >= 2, 'Нужно 2 поля ввода Entry!'
__tk__.set_entry(0, '12')
__tk__.set_entry(1, '30')
__tk__.click_button(0)
t1 = ' '.join(l._resolve_text() for l in __tk__.by_kind('Label'))
assert '42' in t1, f'Для 12 + 30 ожидалось 42, получилось: "{t1}"'
__tk__.set_entry(0, '100')
__tk__.set_entry(1, '25')
__tk__.click_button(0)
t2 = ' '.join(l._resolve_text() for l in __tk__.by_kind('Label'))
assert '125' in t2, f'Для 100 + 25 ожидалось 125, получилось: "{t2}"'`,
      solutionCode: `import tkinter as tk

root = tk.Tk()
root.title("Сумматор")
root.geometry("340x230")

e1 = tk.Entry(root, width=14); e1.pack(pady=6)
e2 = tk.Entry(root, width=14); e2.pack(pady=6)
out = tk.Label(root, text="Сумма: ?", font=("Arial", 15, "bold"))

def add_nums():
    a = int(e1.get())
    b = int(e2.get())
    out.config(text=f"Сумма: {a + b}")

tk.Button(root, text="Сложить", bg="#16a34a", fg="white", command=add_nums).pack(pady=8)
out.pack(pady=8)
root.mainloop()`,
    },
    {
      id: 'pb2-t7',
      moduleId: 'pb2',
      title: 'Конвертер минут в секунды ★',
      difficulty: 'hard',
      isStarred: true,
      category: 'math',
      isMath: true,
      xp: 85,
      runtime: 'tkinter',
      description:
        'Особая задача со звёздочкой!\nСоздай оконный конвертер времени: пользователь вводит количество **минут** в `Entry`, нажимает `"Перевести"`, и программа показывает, сколько это **секунд** (`минут * 60`). Если ввели не число — программа НЕ должна падать, а должна написать `"Ошибка"` в метке (`try / except ValueError`)!',
      expectedOutputExample: 'Ввод 5 → 300 секунд; ввод «abc» → аккуратная надпись «Ошибка» без вылета.',
      starterCode: `import tkinter as tk

root = tk.Tk()
root.title("Конвертер времени")
root.geometry("360x210")

# Сделай конвертер минут в секунды с защитой try/except!

root.mainloop()
`,
      hints: [
        'Используй `try: m = int(entry.get()); out.config(text=f"{m * 60} сек.") except ValueError: out.config(text="Ошибка: введи число!")`.',
      ],
      testMode: 'python',
      testCode: `assert len(__tk__.by_kind('Entry')) >= 1 and len(__tk__.by_kind('Button')) >= 1, 'Нужны Entry и Button!'
__tk__.set_entry(0, '5')
__tk__.click_button(0)
t1 = ' '.join(l._resolve_text() for l in __tk__.by_kind('Label'))
assert '300' in t1, f'5 минут = 300 секунд (сейчас: "{t1}")'
__tk__.set_entry(0, 'abc')
__tk__.click_button(0)
t2 = ' '.join(l._resolve_text().lower() for l in __tk__.by_kind('Label'))
assert 'ошиб' in t2 or 'числ' in t2, 'При вводе букв "abc" программа должна вывести «Ошибка» через try/except!'`,
      solutionCode: `import tkinter as tk

root = tk.Tk()
root.title("Конвертер времени")
root.geometry("360x210")

tk.Label(root, text="Введи минуты:").pack(pady=6)
entry = tk.Entry(root, width=16)
entry.pack(pady=5)
out = tk.Label(root, text="0 сек.", font=("Arial", 15, "bold"), fg="#000080")

def convert():
    try:
        m = int(entry.get())
        out.config(text=f"{m * 60} сек.", fg="#16a34a")
    except ValueError:
        out.config(text="Ошибка: введи число!", fg="#dc2626")

tk.Button(root, text="Перевести", bg="#2563eb", fg="white", command=convert).pack(pady=8)
out.pack(pady=8)
root.mainloop()`,
    },
    {
      id: 'pb2-t8',
      moduleId: 'pb2',
      title: 'Двухкнопочный счётчик (+1 и Сброс) ★',
      difficulty: 'hard',
      isStarred: true,
      category: 'games',
      isMath: true,
      xp: 90,
      runtime: 'tkinter',
      description:
        'Особая задача со звёздочкой!\nСоздай счётчик с **тремя кнопками**: `"+1"`, `"+5"` и `"Сброс"` (обнуляет счётчик в `0`). Метка всегда показывает актуальное число!',
      expectedOutputExample: 'Кнопки +1, +5 и Сброс мгновенно управляют счётом на табло!',
      starterCode: `import tkinter as tk

root = tk.Tk()
root.title("Табло очков")
root.geometry("360x220")

# Переменная score, метка и 3 кнопки: +1, +5, Сброс!

root.mainloop()
`,
      hints: [
        'Сделай 3 функции: `add_one()`, `add_five()`, `reset_score()` (в каждой не забудь `global score`).',
      ],
      testMode: 'python',
      testCode: `assert len(__tk__.by_kind('Button')) >= 3, 'Нужно 3 кнопки: +1, +5 и Сброс!'
__tk__.click_button('+1')
__tk__.click_button('+5')
t1 = ' '.join(l._resolve_text() for l in __tk__.by_kind('Label'))
assert '6' in t1, f'После нажатия +1 и +5 должно получиться 6 (сейчас: "{t1}")!'
__tk__.click_button('сброс')
t2 = ' '.join(l._resolve_text() for l in __tk__.by_kind('Label'))
assert '0' in t2, f'После нажатия «Сброс» счёт должен вернуться в 0 (сейчас: "{t2}")!'`,
      solutionCode: `import tkinter as tk

root = tk.Tk()
root.title("Табло очков")
root.geometry("360x220")

score = 0
lbl = tk.Label(root, text="Очки: 0", font=("Arial", 20, "bold"), fg="#000080")
lbl.pack(pady=14)

def add_one():
    global score
    score += 1
    lbl.config(text=f"Очки: {score}")

def add_five():
    global score
    score += 5
    lbl.config(text=f"Очки: {score}")

def reset():
    global score
    score = 0
    lbl.config(text=f"Очки: {score}")

tk.Button(root, text="+1", bg="#16a34a", fg="white", width=10, command=add_one).pack(pady=4)
tk.Button(root, text="+5", bg="#2563eb", fg="white", width=10, command=add_five).pack(pady=4)
tk.Button(root, text="Сброс", bg="#dc2626", fg="white", width=10, command=reset).pack(pady=4)
root.mainloop()`,
    },
  ],
  exam: {
    id: 'exam-pb2',
    moduleId: 'pb2',
    title: 'Контрольная работа №2 (Pre-Beginner): События и Entry',
    description: 'Проверяем обработку кликов command=, чтение данных из Entry.get() и обновление виджетов через config()!',
    durationMinutes: 25,
    xpReward: 200,
    questions: [
      {
        id: 'epb2-q1',
        moduleId: 'pb2',
        question: 'Какой параметр задаёт функцию-обработчик для кнопки `tk.Button`?',
        options: ['command=func', 'action=func', 'onclick=func', 'run=func'],
        correctIndex: 0,
        explanation: 'Обработчик нажатия кнопки всегда задаётся через `command=`.',
        category: 'logic',
        xp: 0,
      },
      {
        id: 'epb2-q2',
        moduleId: 'pb2',
        question: 'Как прочитать текст из поля ввода `e = tk.Entry(root)`?',
        options: ['e.get()', 'e.text()', 'e.value()', 'input(e)'],
        correctIndex: 0,
        explanation: 'Метод `.get()` возвращает введённый пользователем текст.',
        category: 'strings',
        xp: 0,
      },
      {
        id: 'epb2-q3',
        moduleId: 'pb2',
        question: 'Какой метод обновляет текст метки `lbl` во время работы программы?',
        options: ['lbl.config(text="Новый")', 'lbl.rename("Новый")', 'lbl.edit("Новый")', 'lbl.print("Новый")'],
        correctIndex: 0,
        explanation: '`lbl.config(...)` изменяет свойства виджета динамически.',
        category: 'logic',
        xp: 0,
      },
      {
        id: 'epb2-q4',
        moduleId: 'pb2',
        question: 'Что нужно сделать с результатом `e.get()`, чтобы прибавить к нему число `10`?',
        options: ['int(e.get()) + 10', 'e.get() + 10', 'str(e.get()) + 10', 'num(e.get()) + 10'],
        correctIndex: 0,
        explanation: '`e.get()` — строка, поэтому её нужно превратить в число через `int(...)`.',
        category: 'math',
        xp: 0,
      },
      {
        id: 'epb2-q5',
        moduleId: 'pb2',
        question: 'Что будет, если написать `tk.Button(root, text="ОК", command=go())` со скобками?',
        options: [
          'Функция go() выполнится сразу при создании окна, а кнопка не будет работать',
          'Кнопка станет нажиматься в 2 раза быстрее',
          'Окно не откроется',
          'Ничего не изменится',
        ],
        correctIndex: 0,
        explanation: 'Передавать в `command` нужно имя функции БЕЗ скобок: `command=go`.',
        category: 'logic',
        xp: 0,
      },
      {
        id: 'epb2-q6',
        moduleId: 'pb2',
        question: 'Зачем в обработчике кнопки пишут `global count` перед `count = count + 1`?',
        options: [
          'Чтобы изменить внешнюю переменную count',
          'Чтобы очистить поле ввода',
          'Чтобы закрыть окно',
          'Чтобы создать новую кнопку',
        ],
        correctIndex: 0,
        explanation: '`global` даёт доступ на изменение глобальной переменной изнутри функции.',
        category: 'logic',
        xp: 0,
      },
      {
        id: 'epb2-q7',
        moduleId: 'pb2',
        question: 'Какая конструкция защитит калькулятор от падения, если пользователь введёт буквы вместо числа?',
        options: ['try: ... except ValueError:', 'if error:', 'safe int():', 'catch number:'],
        correctIndex: 0,
        explanation: 'Блок `try / except ValueError:` перехватывает ошибку преобразования строки в число.',
        category: 'logic',
        xp: 0,
      },
      {
        id: 'epb2-q8',
        moduleId: 'pb2',
        question: 'Как очистить поле ввода `e` целиком?',
        options: ['e.delete(0, tk.END)', 'e.clear()', 'e.reset()', 'e.set("")'],
        correctIndex: 0,
        explanation: '`e.delete(0, tk.END)` удаляет весь текст из `Entry`.',
        category: 'strings',
        xp: 0,
      },
    ],
    tasks: [
      {
        id: 'epb2-t1',
        moduleId: 'pb2',
        title: 'Кнопка-переключатель статуса',
        difficulty: 'easy',
        category: 'logic',
        isMath: false,
        xp: 0,
        runtime: 'tkinter',
        description: 'Создай метку `"Выключено"` и кнопку. После клика по кнопке метка должна поменять текст на `"Включено!"`.',
        expectedOutputExample: 'Клик по кнопке меняет «Выключено» на «Включено!».',
        starterCode: `import tkinter as tk
root = tk.Tk()
# Напиши код ниже
`,
        hints: [],
        testMode: 'python',
        testCode: `assert len(__tk__.by_kind('Button')) >= 1 and len(__tk__.by_kind('Label')) >= 1, 'Нужны Label и Button!'
__tk__.click_button(0)
assert any('включено' in l._resolve_text().lower() for l in __tk__.by_kind('Label')), 'После клика метка должна стать «Включено!»!'`,
        solutionCode: `import tkinter as tk
root = tk.Tk()
lbl = tk.Label(root, text="Выключено")
lbl.pack(pady=10)
def turn_on(): lbl.config(text="Включено!")
tk.Button(root, text="Включить", command=turn_on).pack(pady=10)
root.mainloop()`,
      },
      {
        id: 'epb2-t2',
        moduleId: 'pb2',
        title: 'Квадрат числа в окне',
        difficulty: 'medium',
        category: 'math',
        isMath: true,
        xp: 0,
        runtime: 'tkinter',
        description: 'Создай поле `Entry`, кнопку `"В квадрат"` и метку. При вводе числа `n` (например `9`) и клике по кнопке в метке должно появиться `n * n` (`81`).',
        expectedOutputExample: 'Ввод 9 + клик → 81.',
        starterCode: `import tkinter as tk
root = tk.Tk()
# Поле ввода, кнопка и метка ответа
`,
        hints: [],
        testMode: 'python',
        testCode: `__tk__.set_entry(0, '9'); __tk__.click_button(0)
assert '81' in ' '.join(l._resolve_text() for l in __tk__.by_kind('Label')), 'Для 9 ожидалось 81!'
__tk__.set_entry(0, '6'); __tk__.click_button(0)
assert '36' in ' '.join(l._resolve_text() for l in __tk__.by_kind('Label')), 'Для 6 ожидалось 36!'`,
        solutionCode: `import tkinter as tk
root = tk.Tk()
e = tk.Entry(root); e.pack(pady=8)
out = tk.Label(root, text="0")
def sq():
    n = int(e.get())
    out.config(text=str(n * n))
tk.Button(root, text="В квадрат", command=sq).pack(pady=6)
out.pack(pady=8)
root.mainloop()`,
      },
      {
        id: 'epb2-t3',
        moduleId: 'pb2',
        title: 'Вычитатель двух чисел',
        difficulty: 'hard',
        category: 'math',
        isMath: true,
        xp: 0,
        runtime: 'tkinter',
        description: 'Создай 2 поля `Entry`, кнопку `"Вычесть"` и метку результата, которая выводит разность `первое - второе`.',
        expectedOutputExample: 'Ввод 50 и 18 + клик → 32.',
        starterCode: `import tkinter as tk
root = tk.Tk()
# Два поля ввода, кнопка и метка разности
`,
        hints: [],
        testMode: 'python',
        testCode: `assert len(__tk__.by_kind('Entry')) >= 2, 'Нужно 2 поля Entry!'
__tk__.set_entry(0, '50'); __tk__.set_entry(1, '18'); __tk__.click_button(0)
assert '32' in ' '.join(l._resolve_text() for l in __tk__.by_kind('Label')), '50 - 18 = 32!'`,
        solutionCode: `import tkinter as tk
root = tk.Tk()
e1 = tk.Entry(root); e1.pack(pady=5)
e2 = tk.Entry(root); e2.pack(pady=5)
out = tk.Label(root, text="0")
def sub():
    out.config(text=str(int(e1.get()) - int(e2.get())))
tk.Button(root, text="Вычесть", command=sub).pack(pady=6)
out.pack(pady=6)
root.mainloop()`,
      },
    ],
  },
};
