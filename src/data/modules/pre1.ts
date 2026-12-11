import { LearningModule } from '../../types';

export const preModule1: LearningModule = {
  id: 'pb1',
  courseId: 'pre-beginner',
  number: 1,
  title: 'Первое окно и базовые виджеты (Tkinter)',
  subtitle: 'Модуль 1: что такое GUI, создание окна tk.Tk(), заголовок, размеры, Label, Button и pack()',
  icon: 'computer',
  accentColor: '#C586C0',
  theory: [
    {
      id: 'pb1-th1',
      title: 'Что такое GUI и библиотека Tkinter?',
      summary: 'Переходим от чёрной консоли к настоящим оконным программам с кнопками!',
      content: [
        '**GUI** (Graphical User Interface) — это графический интерфейс: окна, кнопки, поля ввода и картинки, как в играх и программах на компьютере.',
        'В Python уже встроена стандартная библиотека для создания оконных приложений — **`tkinter`**. Обычно её подключают коротким именем: `import tkinter as tk`.',
        'Главное окно программы создаётся одной строкой: `root = tk.Tk()`. Затем ему задают заголовок `root.title("...")`, размер `root.geometry("400x260")` и цвет фона `root.configure(bg="#1e1e2e")`. В самом конце пишут `root.mainloop()`, чтобы окно ждало действий пользователя.',
      ],
      cheatSheet: [
        { code: 'import tkinter as tk', meaning: 'Подключить библиотеку Tkinter с коротким именем tk' },
        { code: 'root = tk.Tk()', meaning: 'Создать главное окно программы' },
        { code: 'root.title("Моя игра")', meaning: 'Задать текст в заголовке окна' },
        { code: 'root.geometry("400x260")', meaning: 'Установить ширину 400 и высоту 260 пикселей' },
        { code: 'root.configure(bg="navy")', meaning: 'Задать цвет фона окна' },
        { code: 'root.mainloop()', meaning: 'Запустить главный цикл окна' },
      ],
      example: {
        title: 'Первое настоящее окно Tkinter',
        code: `import tkinter as tk

root = tk.Tk()
root.title("Моя первая программа")
root.geometry("380x200")
root.configure(bg="#1e293b")

title = tk.Label(root, text="Привет, Tkinter!", fg="#38bdf8", bg="#1e293b", font=("Arial", 18, "bold"))
title.pack(pady=30)

root.mainloop()`,
        explanation: 'Нажми «Запустить пример» — прямо под кодом появится настоящее окно Tkinter!',
      },
      tip: 'В `root.geometry("400x300")` между числами стоит английская буква `x` (икс), а не русская `х`!',
    },
    {
      id: 'pb1-th2',
      title: 'Виджет Label — текст, цвета и шрифты',
      summary: 'Учимся размещать красивые надписи и оформлять интерфейс',
      content: [
        'Все элементы внутри окна называются **виджетами** (widgets). Самый популярный виджет — **`tk.Label`** (текстовая метка).',
        'Первым параметром всегда указывают родителя (`root`), а дальше — настройки через знак `=`: `text="Привет!"`, `fg="white"` (цвет букв), `bg="black"` (цвет фона метки), `font=("Arial", 16, "bold")`.',
        '**Очень важно!** Мало создать виджет — его нужно ещё **разместить в окне** командой `.pack()`. Без `.pack()` виджет останется невидимым!',
      ],
      cheatSheet: [
        { code: 'tk.Label(root, text="Привет")', meaning: 'Создать текстовую метку' },
        { code: 'fg="yellow", bg="black"', meaning: 'fg — цвет текста, bg — цвет фона' },
        { code: 'font=("Arial", 16, "bold")', meaning: 'Шрифт, размер и жирность текста' },
        { code: 'label.pack(pady=10)', meaning: 'Показать виджет с отступом сверху/снизу 10px' },
      ],
      example: {
        title: 'Визитка программиста из трёх Label',
        code: `import tkinter as tk

root = tk.Tk()
root.title("Визитка")
root.geometry("360x220")
root.configure(bg="#0f172a")

tk.Label(root, text="USPEHCODE ID", fg="#facc15", bg="#0f172a", font=("Arial", 16, "bold")).pack(pady=10)
tk.Label(root, text="Программист Python", fg="#4ade80", bg="#0f172a", font=("Arial", 13)).pack(pady=5)
tk.Label(root, text="Статус: Готов к проектам!", fg="white", bg="#0f172a").pack(pady=5)

root.mainloop()`,
        explanation: 'Каждая метка `pack()` автоматически встаёт аккуратно друг под другом по центру.',
      },
      tip: 'Запомни цвета: `fg` (foreground) — это цвет букв, а `bg` (background) — это цвет фона!',
    },
    {
      id: 'pb1-th3',
      title: 'Виджет Button — создаём кнопки',
      summary: 'Добавляем кнопки и управляем их расположением через pack(side=...)',
      content: [
        'Чтобы пользователь мог нажимать на элементы управления, создают виджет **`tk.Button(root, text="Нажми меня!")`**.',
        'У кнопки такие же настройки оформления, как у `Label`: `text`, `bg`, `fg`, `font`, `width` (ширина в символах).',
        'По умолчанию `.pack()` складывает виджеты сверху вниз (`side="top"`). Но если передать `side="left"` или `side="right"`, кнопки встанут **в один ряд**!',
      ],
      cheatSheet: [
        { code: 'tk.Button(root, text="Старт")', meaning: 'Создать кнопку с надписью «Старт»' },
        { code: 'width=15', meaning: 'Задать ширину кнопки' },
        { code: 'btn.pack(pady=8)', meaning: 'Разместить кнопку с вертикальным отступом' },
        { code: 'btn.pack(side="left", padx=6)', meaning: 'Выстроить кнопки в ряд слева направо' },
      ],
      example: {
        title: 'Главное меню ретро-игры',
        code: `import tkinter as tk

root = tk.Tk()
root.title("Space Runner 1989")
root.geometry("360x240")
root.configure(bg="black")

tk.Label(root, text="SPACE RUNNER", fg="#00ff88", bg="black", font=("Arial", 20, "bold")).pack(pady=16)
tk.Button(root, text="НАЧАТЬ ИГРУ", bg="#16a34a", fg="white", width=18, font=("Arial", 12, "bold")).pack(pady=5)
tk.Button(root, text="НАСТРОЙКИ", bg="#2563eb", fg="white", width=18).pack(pady=5)
tk.Button(root, text="ВЫХОД", bg="#dc2626", fg="white", width=18).pack(pady=5)

root.mainloop()`,
        explanation: 'Всего 10 строк — и перед нами стильный стартовый экран игры!',
      },
      tip: 'Если виджет не появился в окне — проверь, не забыл ли ты вызвать `.pack()`!',
    },
  ],
  quizzes: [
    {
      id: 'pb1-q1',
      moduleId: 'pb1',
      question: 'Как обычно подключают библиотеку Tkinter в начале программы?',
      options: ['import tkinter as tk', 'import window as tk', 'include tkinter', 'load tk'],
      correctIndex: 0,
      explanation: 'Сокращение `import tkinter as tk` — стандарт среди Python-разработчиков.',
      category: 'logic',
      xp: 15,
    },
    {
      id: 'pb1-q2',
      moduleId: 'pb1',
      question: 'Какая команда создаёт главное окно приложения в Tkinter?',
      options: ['root = tk.Tk()', 'root = tk.Window()', 'root = tk.Screen()', 'root = tk.App()'],
      correctIndex: 0,
      explanation: 'Главное окно создаётся классом `tk.Tk()` (с большой буквы T и маленькой k).',
      category: 'logic',
      xp: 15,
    },
    {
      id: 'pb1-q3',
      moduleId: 'pb1',
      question: 'Ребёнок создал метку `lbl = tk.Label(root, text="Привет")`, но окно пустое. Что он забыл?',
      options: ['Вызвать lbl.pack()', 'Написать print(lbl)', 'Добавить bg="white"', 'Указать geometry()'],
      correctIndex: 0,
      explanation: 'Без упаковщика (`.pack()`, `.grid()` или `.place()`) виджет не отображается в окне!',
      category: 'logic',
      xp: 15,
    },
    {
      id: 'pb1-q4',
      moduleId: 'pb1',
      question: 'За что отвечает параметр `fg` у `Label` и `Button`?',
      options: ['За цвет текста (букв)', 'За цвет фона окна', 'За размер шрифта', 'За толщину рамки'],
      correctIndex: 0,
      explanation: '`fg` (foreground) — цвет текста, а `bg` (background) — цвет фона.',
      category: 'art',
      xp: 15,
    },
    {
      id: 'pb1-q5',
      moduleId: 'pb1',
      question: 'Какая строка правильно задаёт размер окна 400 на 300 пикселей?',
      options: ['root.geometry("400x300")', 'root.size(400, 300)', 'root.geometry(400, 300)', 'root.width(400)'],
      correctIndex: 0,
      explanation: '`geometry()` принимает строку формата `"ширинаxвысота"`, например `"400x300"`.',
      category: 'strings',
      xp: 15,
    },
    {
      id: 'pb1-q6',
      moduleId: 'pb1',
      question: 'Какой виджет используется для создания кликабельной кнопки?',
      options: ['tk.Button', 'tk.Click', 'tk.Label', 'tk.Press'],
      correctIndex: 0,
      explanation: 'Кнопки в Tkinter создаются с помощью `tk.Button(...)`.',
      category: 'logic',
      xp: 15,
    },
    {
      id: 'pb1-q7',
      moduleId: 'pb1',
      question: 'Как задать заголовок окна «Супер Чат»?',
      options: ['root.title("Супер Чат")', 'root.name("Супер Чат")', 'root.header("Супер Чат")', 'tk.title("Супер Чат")'],
      correctIndex: 0,
      explanation: 'Заголовок окна устанавливается методом `root.title("...")`.',
      category: 'strings',
      xp: 15,
    },
    {
      id: 'pb1-q8',
      moduleId: 'pb1',
      question: 'Что делает аргумент `pady=15` внутри `label.pack(pady=15)`?',
      options: [
        'Добавляет отступ 15 пикселей сверху и снизу от виджета',
        'Делает шрифт размером 15',
        'Повторяет виджет 15 раз',
        'Поворачивает виджет на 15 градусов',
      ],
      correctIndex: 0,
      explanation: '`pady` задаёт вертикальные внешние отступы, а `padx` — горизонтальные.',
      category: 'art',
      xp: 15,
    },
    {
      id: 'pb1-q9',
      moduleId: 'pb1',
      question: 'Какой командой меняют цвет фона главного окна `root`?',
      options: ['root.configure(bg="black")', 'root.bgcolor("black")', 'root.color("black")', 'root.fill("black")'],
      correctIndex: 0,
      explanation: 'У окна `Tk` цвет фона задаётся через `root.configure(bg=...)` или `root.config(bg=...)`.',
      category: 'art',
      xp: 15,
    },
    {
      id: 'pb1-q10',
      moduleId: 'pb1',
      question: 'Зачем в конце программы Tkinter вызывают `root.mainloop()`?',
      options: [
        'Чтобы запустить цикл обработки окна и ждать кликов пользователя',
        'Чтобы закрыть окно',
        'Чтобы очистить все виджеты',
        'Чтобы распечатать код в консоль',
      ],
      correctIndex: 0,
      explanation: '`mainloop()` держит окно открытым и обрабатывает все нажатия кнопок и клавиш.',
      category: 'logic',
      xp: 15,
    },
  ],
  tasks: [
    {
      id: 'pb1-t1',
      moduleId: 'pb1',
      title: 'Моё первое окно Tkinter',
      difficulty: 'easy',
      category: 'logic',
      isMath: false,
      xp: 35,
      runtime: 'tkinter',
      description:
        'Создай окно `root = tk.Tk()`, задай ему заголовок `"Мой первый GUI"` (или любой свой заголовок, не стандартный `"tk"`), размер `"360x200"` и добавь внутри одну метку `Label` с текстом `"Привет, мир!"` (не забудь `.pack()`!).',
      expectedOutputExample: 'Окно Tkinter с твоим заголовком и надписью «Привет, мир!» внутри.',
      starterCode: `import tkinter as tk

root = tk.Tk()
# Задай title, geometry и добавь Label с .pack()!

root.mainloop()
`,
      hints: [
        'Заголовок: `root.title("Мой первый GUI")`, размер: `root.geometry("360x200")`.',
        'Метка: `tk.Label(root, text="Привет, мир!").pack(pady=20)`.',
      ],
      testMode: 'python',
      testCode: `assert __tk__.active and __tk__.root is not None, 'Создай главное окно root = tk.Tk()!'
assert __tk__.root._title != 'tk' and len(__tk__.root._title.strip()) > 0, 'Измени заголовок окна с помощью root.title(...)!'
labels = __tk__.by_kind('Label')
assert len(labels) >= 1 and labels[0]._layout is not None, 'Создай хотя бы одну метку tk.Label(...) и размести её через .pack()!'
assert any('привет' in l._resolve_text().lower() for l in labels), 'Напиши в Label приветствие («Привет, мир!»)!'`,
      solutionCode: `import tkinter as tk

root = tk.Tk()
root.title("Мой первый GUI")
root.geometry("360x200")

lbl = tk.Label(root, text="Привет, мир!", font=("Arial", 16, "bold"))
lbl.pack(pady=30)

root.mainloop()`,
    },
    {
      id: 'pb1-t2',
      moduleId: 'pb1',
      title: 'Тёмная визитка программиста',
      difficulty: 'easy',
      category: 'art',
      isMath: false,
      xp: 45,
      runtime: 'tkinter',
      description:
        'Оформи красивую тёмную визитку: задай тёмный фон окна (`root.configure(bg="#111827")` или `"black"`), а внутри размести минимум **3 метки `Label`** (например: твоё имя, звание «Юный программист», любимый язык «Python») со светлым текстом (`fg="white"` / `"cyan"`).',
      expectedOutputExample: 'Тёмное окно-визитка с 3 цветными текстовыми строками.',
      starterCode: `import tkinter as tk

root = tk.Tk()
root.title("Визитка")
root.geometry("360x220")
# Задай тёмный фон и добавь 3 Label!

root.mainloop()
`,
      hints: [
        'Фон окна: `root.configure(bg="#111827")`.',
        'Каждой метке тоже задай `bg="#111827"` и светлый `fg="#38bdf8"`, чтобы не было белых прямоугольников вокруг букв.',
      ],
      testMode: 'python',
      testCode: `assert __tk__.root is not None, 'Создай окно tk.Tk()!'
bg = str(__tk__.root._props.get('bg', '#f0f0f0')).lower()
assert bg not in ('#f0f0f0', 'white', '#fff', '#ffffff', ''), 'Задай тёмный или цветной фон окна через root.configure(bg=...)!'
labels = [w for w in __tk__.by_kind('Label') if w._layout is not None]
assert len(labels) >= 3, f'Размести минимум 3 метки Label с помощью .pack() (сейчас: {len(labels)})!'`,
      solutionCode: `import tkinter as tk

root = tk.Tk()
root.title("Визитка программиста")
root.geometry("360x220")
root.configure(bg="#111827")

tk.Label(root, text="Иван — Программист", fg="#38bdf8", bg="#111827", font=("Arial", 16, "bold")).pack(pady=10)
tk.Label(root, text="Курс: Pre-Beginner (Tkinter)", fg="#4ade80", bg="#111827", font=("Arial", 12)).pack(pady=5)
tk.Label(root, text="Язык: Python 3", fg="white", bg="#111827", font=("Arial", 12)).pack(pady=5)

root.mainloop()`,
    },
    {
      id: 'pb1-t3',
      moduleId: 'pb1',
      title: 'Кнопка запуска ракеты',
      difficulty: 'easy',
      category: 'games',
      isMath: false,
      xp: 45,
      runtime: 'tkinter',
      description:
        'Создай пульт управления ракетой: окно с заголовком `"Космодром"`, заголовок `Label` `"Ракета готова!"` и яркую кнопку `Button` с текстом `"ПУСК!"` (красную или зелёную).',
      expectedOutputExample: 'Окно «Космодром» с надписью и яркой кнопкой «ПУСК!».',
      starterCode: `import tkinter as tk

root = tk.Tk()
# Собери пульт с Label и Button "ПУСК!"

root.mainloop()
`,
      hints: [
        'Кнопка: `tk.Button(root, text="ПУСК!", bg="red", fg="white", font=("Arial", 14, "bold")).pack(pady=15)`.',
      ],
      testMode: 'python',
      testCode: `labels = [w for w in __tk__.by_kind('Label') if w._layout is not None]
buttons = [w for w in __tk__.by_kind('Button') if w._layout is not None]
assert len(labels) >= 1, 'Добавь метку Label и вызови .pack()!'
assert len(buttons) >= 1, 'Добавь кнопку tk.Button(...) и вызови .pack()!'
assert any('пуск' in b._resolve_text().lower() for b in buttons), 'На кнопке должно быть слово «ПУСК!»!'`,
      solutionCode: `import tkinter as tk

root = tk.Tk()
root.title("Космодром")
root.geometry("340x200")
root.configure(bg="#0f172a")

tk.Label(root, text="Ракета готова!", fg="#facc15", bg="#0f172a", font=("Arial", 16, "bold")).pack(pady=18)
tk.Button(root, text="ПУСК!", bg="#dc2626", fg="white", width=14, font=("Arial", 14, "bold")).pack(pady=10)

root.mainloop()`,
    },
    {
      id: 'pb1-t4',
      moduleId: 'pb1',
      title: 'Светофор из трёх кнопок',
      difficulty: 'easy',
      category: 'art',
      isMath: false,
      xp: 50,
      runtime: 'tkinter',
      description:
        'Создай окно с **тремя цветными кнопками** разных цветов (`bg`): `"Красный"` (`bg="red"`), `"Жёлтый"` (`bg="yellow"`) и `"Зелёный"` (`bg="green"`).',
      expectedOutputExample: 'Три разноцветные кнопки светофора внутри окна Tkinter.',
      starterCode: `import tkinter as tk

root = tk.Tk()
root.title("Светофор")
root.geometry("300x220")
# Создай 3 кнопки разных цветов!

root.mainloop()
`,
      hints: [
        'Три вызова `tk.Button(root, text=..., bg=..., width=14).pack(pady=6)`.',
      ],
      testMode: 'python',
      testCode: `buttons = [w for w in __tk__.by_kind('Button') if w._layout is not None]
assert len(buttons) >= 3, f'Нужно минимум 3 кнопки (сейчас {len(buttons)})!'
bgs = {str(b._props.get('bg', '')).lower() for b in buttons if b._props.get('bg')}
assert len(bgs) >= 3, 'Задай всем 3 кнопкам разные цвета через bg=...'`,
      solutionCode: `import tkinter as tk

root = tk.Tk()
root.title("Светофор")
root.geometry("300x220")
root.configure(bg="#222222")

tk.Button(root, text="Красный", bg="red", fg="white", width=14).pack(pady=8)
tk.Button(root, text="Жёлтый", bg="yellow", fg="black", width=14).pack(pady=8)
tk.Button(root, text="Зелёный", bg="green", fg="white", width=14).pack(pady=8)

root.mainloop()`,
    },
    {
      id: 'pb1-t5',
      moduleId: 'pb1',
      title: 'Две кнопки в один ряд (side="left")',
      difficulty: 'medium',
      category: 'art',
      isMath: false,
      xp: 55,
      runtime: 'tkinter',
      description:
        'Размести в окне **две кнопки в один горизонтальный ряд** (`"Да"` и `"Нет"`), передав в `.pack()` аргумент `side="left"` (и `padx=10`)!',
      expectedOutputExample: 'Две кнопки «Да» и «Нет», стоящие рядом слева направо.',
      starterCode: `import tkinter as tk

root = tk.Tk()
root.title("Выбор")
root.geometry("320x150")
# Размести кнопки «Да» и «Нет» в один ряд с side="left"!

root.mainloop()
`,
      hints: [
        '`tk.Button(root, text="Да", bg="green", fg="white", width=10).pack(side="left", padx=10)` и так же для `"Нет"`.',
      ],
      testMode: 'python',
      testCode: `buttons = [w for w in __tk__.by_kind('Button') if w._layout is not None]
assert len(buttons) >= 2, 'Создай минимум 2 кнопки!'
assert all(b._layout.get('side') in ('left', 'right') for b in buttons), 'Передай side="left" в .pack(side="left") для обеих кнопок!'`,
      solutionCode: `import tkinter as tk

root = tk.Tk()
root.title("Выбор")
root.geometry("320x150")

tk.Button(root, text="Да", bg="#16a34a", fg="white", width=10).pack(side="left", padx=10)
tk.Button(root, text="Нет", bg="#dc2626", fg="white", width=10).pack(side="left", padx=10)

root.mainloop()`,
    },
    {
      id: 'pb1-t6',
      moduleId: 'pb1',
      title: 'Карточка персонажа RPG',
      difficulty: 'medium',
      category: 'games',
      isMath: false,
      xp: 60,
      runtime: 'tkinter',
      description:
        'Собери окно-карточку игрового персонажа: заголовок окна `"Герой"`, минимум **4 метки `Label`** (Имя, Класс, Здоровье HP, Сила) и **1 кнопку** `"В бой!"`.',
      expectedOutputExample: 'Стильная карточка героя с характеристиками и кнопкой «В бой!».',
      starterCode: `import tkinter as tk

root = tk.Tk()
# Собери карточку персонажа: 4 Label + 1 Button!

root.mainloop()
`,
      hints: [
        'Используй `tk.Label(...)` для имени, класса, HP и силы, а снизу `tk.Button(root, text="В бой!")`.',
      ],
      testMode: 'python',
      testCode: `labels = [w for w in __tk__.by_kind('Label') if w._layout is not None]
buttons = [w for w in __tk__.by_kind('Button') if w._layout is not None]
assert len(labels) >= 4, f'Нужно минимум 4 метки характеристик (сейчас {len(labels)})!'
assert len(buttons) >= 1, 'Добавь кнопку «В бой!»!'`,
      solutionCode: `import tkinter as tk

root = tk.Tk()
root.title("Герой")
root.geometry("360x260")
root.configure(bg="#1e1b4b")

tk.Label(root, text="РЫЦАРЬ КОДА", fg="#facc15", bg="#1e1b4b", font=("Arial", 18, "bold")).pack(pady=8)
tk.Label(root, text="Класс: Паладин Python", fg="#93c5fd", bg="#1e1b4b").pack(pady=3)
tk.Label(root, text="HP: 100 / 100", fg="#4ade80", bg="#1e1b4b").pack(pady=3)
tk.Label(root, text="Сила: 25", fg="#f87171", bg="#1e1b4b").pack(pady=3)
tk.Button(root, text="В бой!", bg="#ea580c", fg="white", width=16, font=("Arial", 12, "bold")).pack(pady=14)

root.mainloop()`,
    },
    {
      id: 'pb1-t7',
      moduleId: 'pb1',
      title: 'Главное меню видеоигры ★',
      difficulty: 'hard',
      isStarred: true,
      category: 'games',
      isMath: false,
      xp: 80,
      runtime: 'tkinter',
      description:
        'Особая задача со звёздочкой!\nСоздай стильное **Главное меню** своей ретро-игры:\n- Тёмный фон окна и непустой заголовок `root.title(...)`\n- Крупное название игры (`Label` с `font=("Arial", 18, "bold")` или крупнее)\n- Подзаголовок-слоган (`Label`)\n- Минимум **3 кнопки меню** (`"Играть"`, `"Рекорды"`, `"Выход"`), раскрашенные в разные цвета!',
      expectedOutputExample: 'Красивый стартовый экран игры с названием, слоганом и 3 цветными кнопками.',
      starterCode: `import tkinter as tk

root = tk.Tk()
# Собери главное меню своей игры!

root.mainloop()
`,
      hints: [
        'Используй `root.configure(bg="black")`, 2 `Label` и 3 `Button` с разными `bg=...` и `.pack(pady=6)`.',
      ],
      testMode: 'python',
      testCode: `assert __tk__.root is not None and __tk__.root._title != 'tk', 'Задай заголовок окна root.title(...)!'
bg = str(__tk__.root._props.get('bg', '#f0f0f0')).lower()
assert bg not in ('#f0f0f0', 'white', '#fff', '#ffffff', ''), 'Сделай тёмный/цветной фон игры!'
labels = [w for w in __tk__.by_kind('Label') if w._layout is not None]
buttons = [w for w in __tk__.by_kind('Button') if w._layout is not None]
assert len(labels) >= 2, 'Добавь название игры и подзаголовок (2 Label)!'
assert len(buttons) >= 3, 'Добавь минимум 3 кнопки меню!'
bgs = {str(b._props.get('bg', '')).lower() for b in buttons if b._props.get('bg')}
assert len(bgs) >= 2, 'Раскрась кнопки в разные цвета!'`,
      solutionCode: `import tkinter as tk

root = tk.Tk()
root.title("Pixel Quest 1991")
root.geometry("380x280")
root.configure(bg="#0a0a1a")

tk.Label(root, text="PIXEL QUEST", fg="#00f5d4", bg="#0a0a1a", font=("Arial", 22, "bold")).pack(pady=10)
tk.Label(root, text="Великое приключение на Python", fg="#facc15", bg="#0a0a1a", font=("Arial", 11)).pack(pady=4)

tk.Button(root, text="ИГРАТЬ", bg="#16a34a", fg="white", width=18, font=("Arial", 12, "bold")).pack(pady=6)
tk.Button(root, text="РЕКОРДЫ", bg="#2563eb", fg="white", width=18, font=("Arial", 12, "bold")).pack(pady=6)
tk.Button(root, text="ВЫХОД", bg="#dc2626", fg="white", width=18, font=("Arial", 12, "bold")).pack(pady=6)

root.mainloop()`,
    },
    {
      id: 'pb1-t8',
      moduleId: 'pb1',
      title: 'Цифровой бейдж астронавта ★',
      difficulty: 'hard',
      isStarred: true,
      category: 'art',
      isMath: false,
      xp: 85,
      runtime: 'tkinter',
      description:
        'Особая задача со звёздочкой!\nСоздай окно размером не меньше `360x260` с заголовком `"Пропуск на МКС"`. Размести внутри минимум **3 текстовые метки** с данными астронавта и **2 кнопки** (`"Подтвердить"`, `"Отмена"`) с отступами и контрастным оформлением.',
      expectedOutputExample: 'Оформленный цифровой бейдж астронавта с 3 строками данных и 2 кнопками.',
      starterCode: `import tkinter as tk

root = tk.Tk()
# Сделай пропуск на МКС!

root.mainloop()
`,
      hints: [
        'Укажи `root.geometry("380x270")` и `root.title("Пропуск на МКС")`.',
        'Добавь 3 `Label` и 2 `Button` и размести их через `.pack()`.',
      ],
      testMode: 'python',
      testCode: `assert __tk__.root is not None, 'Создай окно tk.Tk()!'
assert __tk__.root._width >= 340 and __tk__.root._height >= 240, 'Задай размер окна минимум 360x260 через geometry()!'
assert 'мкс' in __tk__.root._title.lower() or 'пропуск' in __tk__.root._title.lower(), 'Назови окно «Пропуск на МКС»!'
labels = [w for w in __tk__.by_kind('Label') if w._layout is not None]
buttons = [w for w in __tk__.by_kind('Button') if w._layout is not None]
assert len(labels) >= 3 and len(buttons) >= 2, 'Нужно минимум 3 Label и 2 Button!'`,
      solutionCode: `import tkinter as tk

root = tk.Tk()
root.title("Пропуск на МКС")
root.geometry("380x270")
root.configure(bg="#0c1445")

tk.Label(root, text="ПРОПУСК НА МКС", fg="#38bdf8", bg="#0c1445", font=("Arial", 18, "bold")).pack(pady=10)
tk.Label(root, text="Астронавт: Алексей", fg="white", bg="#0c1445", font=("Arial", 13)).pack(pady=4)
tk.Label(root, text="Уровень допуска: АЛЬФА", fg="#4ade80", bg="#0c1445", font=("Arial", 12, "bold")).pack(pady=4)

tk.Button(root, text="Подтвердить", bg="#16a34a", fg="white", width=16).pack(pady=6)
tk.Button(root, text="Отмена", bg="#64748b", fg="white", width=16).pack(pady=4)

root.mainloop()`,
    },
  ],
  exam: {
    id: 'exam-pb1',
    moduleId: 'pb1',
    title: 'Контрольная работа №1 (Pre-Beginner): Первые окна Tkinter',
    description: 'Проверяем создание окон tk.Tk(), настройку title/geometry/bg и размещение виджетов Label и Button!',
    durationMinutes: 25,
    xpReward: 180,
    questions: [
      {
        id: 'epb1-q1',
        moduleId: 'pb1',
        question: 'Как расшифровывается GUI?',
        options: ['Графический интерфейс пользователя', 'Главный урок интернета', 'Генератор уникальных игр', 'Группа учебных инструкций'],
        correctIndex: 0,
        explanation: 'GUI — Graphical User Interface (графический интерфейс с окнами и кнопками).',
        category: 'logic',
        xp: 0,
      },
      {
        id: 'epb1-q2',
        moduleId: 'pb1',
        question: 'Какая команда создаёт главное окно Tkinter?',
        options: ['tk.Tk()', 'tk.Main()', 'tk.Form()', 'tk.Box()'],
        correctIndex: 0,
        explanation: '`tk.Tk()` создаёт корневое окно программы.',
        category: 'logic',
        xp: 0,
      },
      {
        id: 'epb1-q3',
        moduleId: 'pb1',
        question: 'За что отвечает параметр `bg` у виджета?',
        options: ['Цвет фона', 'Цвет букв', 'Размер шрифта', 'Отступ слева'],
        correctIndex: 0,
        explanation: '`bg` (background) задаёт цвет фона, а `fg` — цвет текста.',
        category: 'art',
        xp: 0,
      },
      {
        id: 'epb1-q4',
        moduleId: 'pb1',
        question: 'Какой метод обязателен, чтобы созданный `Label` появился в окне?',
        options: ['.pack()', '.show()', '.print()', '.draw()'],
        correctIndex: 0,
        explanation: 'Упаковщик `.pack()` (или `.grid()` / `.place()`) размещает виджет внутри окна.',
        category: 'logic',
        xp: 0,
      },
      {
        id: 'epb1-q5',
        moduleId: 'pb1',
        question: 'Как задать ширину окна 500 и высоту 350?',
        options: ['root.geometry("500x350")', 'root.geometry(500, 350)', 'root.size("500x350")', 'root.rect(500, 350)'],
        correctIndex: 0,
        explanation: 'Метод `geometry` принимает строку `"ширинаxвысота"`.',
        category: 'strings',
        xp: 0,
      },
      {
        id: 'epb1-q6',
        moduleId: 'pb1',
        question: 'Какой аргумент в `.pack()` выстраивает кнопки в один ряд слева направо?',
        options: ['side="left"', 'row=1', 'align="row"', 'horizontal=True'],
        correctIndex: 0,
        explanation: '`pack(side="left")` прижимает виджеты к левому краю в одну строку.',
        category: 'art',
        xp: 0,
      },
      {
        id: 'epb1-q7',
        moduleId: 'pb1',
        question: 'Какой виджет выводит статическую надпись?',
        options: ['tk.Label', 'tk.Button', 'tk.Title', 'tk.Write'],
        correctIndex: 0,
        explanation: '`tk.Label` предназначен для отображения текста.',
        category: 'logic',
        xp: 0,
      },
      {
        id: 'epb1-q8',
        moduleId: 'pb1',
        question: 'Какую строку ставят в самом конце программы на Tkinter?',
        options: ['root.mainloop()', 'root.end()', 'tk.stop()', 'root.close()'],
        correctIndex: 0,
        explanation: '`root.mainloop()` запускает главный цикл событий окна.',
        category: 'logic',
        xp: 0,
      },
    ],
    tasks: [
      {
        id: 'epb1-t1',
        moduleId: 'pb1',
        title: 'Окно «Школа кода»',
        difficulty: 'easy',
        category: 'logic',
        isMath: false,
        xp: 0,
        runtime: 'tkinter',
        description: 'Создай окно с заголовком `"Школа кода"`, размером `"360x200"` и меткой `Label` `"Добро пожаловать!"`.',
        expectedOutputExample: 'Окно «Школа кода» с надписью «Добро пожаловать!».',
        starterCode: `import tkinter as tk
# Напиши код ниже
`,
        hints: [],
        testMode: 'python',
        testCode: `assert __tk__.root is not None and 'школа' in __tk__.root._title.lower(), 'Задай заголовок «Школа кода»!'
labels = [w for w in __tk__.by_kind('Label') if w._layout is not None]
assert len(labels) >= 1 and any('добро' in l._resolve_text().lower() for l in labels), 'Добавь Label «Добро пожаловать!»!'`,
        solutionCode: `import tkinter as tk
root = tk.Tk()
root.title("Школа кода")
root.geometry("360x200")
tk.Label(root, text="Добро пожаловать!", font=("Arial", 16, "bold")).pack(pady=30)
root.mainloop()`,
      },
      {
        id: 'epb1-t2',
        moduleId: 'pb1',
        title: 'Две цветные кнопки',
        difficulty: 'medium',
        category: 'art',
        isMath: false,
        xp: 0,
        runtime: 'tkinter',
        description: 'Создай окно с тёмным фоном и двумя кнопками разных цветов: `"Старт"` и `"Стоп"`.',
        expectedOutputExample: 'Тёмное окно с кнопками «Старт» и «Стоп» разных цветов.',
        starterCode: `import tkinter as tk
# Тёмный фон + 2 цветные кнопки
`,
        hints: [],
        testMode: 'python',
        testCode: `buttons = [w for w in __tk__.by_kind('Button') if w._layout is not None]
assert len(buttons) >= 2, 'Нужно минимум 2 кнопки!'
texts = ' '.join(b._resolve_text().lower() for b in buttons)
assert 'старт' in texts and 'стоп' in texts, 'Назови кнопки «Старт» и «Стоп»!'`,
        solutionCode: `import tkinter as tk
root = tk.Tk()
root.title("Пульт")
root.configure(bg="black")
tk.Button(root, text="Старт", bg="green", fg="white", width=12).pack(pady=8)
tk.Button(root, text="Стоп", bg="red", fg="white", width=12).pack(pady=8)
root.mainloop()`,
      },
      {
        id: 'epb1-t3',
        moduleId: 'pb1',
        title: 'Мини-афиша кино',
        difficulty: 'hard',
        category: 'art',
        isMath: false,
        xp: 0,
        runtime: 'tkinter',
        description: 'Создай окно-афишу с заголовком, цветным фоном, 3 метками `Label` (название фильма, время сеанса, зал) и кнопкой `"Купить билет"`.',
        expectedOutputExample: 'Цветная афиша с 3 метками и кнопкой «Купить билет».',
        starterCode: `import tkinter as tk
# Сделай окно-афишу!
`,
        hints: [],
        testMode: 'python',
        testCode: `labels = [w for w in __tk__.by_kind('Label') if w._layout is not None]
buttons = [w for w in __tk__.by_kind('Button') if w._layout is not None]
assert len(labels) >= 3, 'Нужно минимум 3 метки Label!'
assert len(buttons) >= 1 and any('билет' in b._resolve_text().lower() for b in buttons), 'Добавь кнопку «Купить билет»!'`,
        solutionCode: `import tkinter as tk
root = tk.Tk()
root.title("Кинотеатр")
root.geometry("360x240")
root.configure(bg="#1e1b4b")
tk.Label(root, text="КОСМИЧЕСКИЙ ПИТОН", fg="#facc15", bg="#1e1b4b", font=("Arial", 16, "bold")).pack(pady=8)
tk.Label(root, text="Сеанс: 18:30", fg="white", bg="#1e1b4b").pack(pady=4)
tk.Label(root, text="Зал №1", fg="#38bdf8", bg="#1e1b4b").pack(pady=4)
tk.Button(root, text="Купить билет", bg="#16a34a", fg="white", width=16).pack(pady=12)
root.mainloop()`,
      },
    ],
  },
};
