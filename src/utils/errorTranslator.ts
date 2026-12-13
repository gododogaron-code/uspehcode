export interface FriendlyError {
  title: string;
  explanation: string;
  hint: string;
  rawError: string;
}

export function translatePythonError(raw: string): FriendlyError {
  const cleanRaw = raw.trim();

  if (cleanRaw.includes('SyntaxError')) {
    if (cleanRaw.includes('unterminated string literal') || cleanRaw.includes('EOL while scanning string')) {
      return {
        title: 'Ошибка текста (не закрыта кавычка)',
        explanation: 'Ты открыл кавычку для текста, но забыл закрыть её такой же кавычкой в конце.',
        hint: 'Проверь, что у каждой фразы есть кавычки с обеих сторон, например: "Привет!"',
        rawError: cleanRaw,
      };
    }
    if (cleanRaw.includes('was never closed') || cleanRaw.includes('unexpected EOF')) {
      return {
        title: 'Забыта закрывающая скобка',
        explanation: 'Какая-то скобка "(" или "[" была открыта, но не закрыта.',
        hint: 'Посчитай открывающие и закрывающие скобки — их должно быть поровну!',
        rawError: cleanRaw,
      };
    }
    if (cleanRaw.includes("expected ':'")) {
      return {
        title: 'Забыто двоеточие ":"',
        explanation: 'После команд if, elif, else, for, while или def обязательно нужно ставить двоеточие.',
        hint: 'Поставь знак ":" в конце строки с условием, циклом или функцией.',
        rawError: cleanRaw,
      };
    }
    return {
      title: 'Синтаксическая ошибка (SyntaxError)',
      explanation: 'Python не смог понять запись команды — где-то опечатка, лишний или пропущенный знак.',
      hint: 'Проверь скобки, кавычки, двоеточия и правильность написания команд.',
      rawError: cleanRaw,
    };
  }

  if (cleanRaw.includes('IndentationError') || cleanRaw.includes('TabError')) {
    return {
      title: 'Ошибка отступов (IndentationError)',
      explanation: 'В Python очень важны пробелы в начале строки! Внутри if, for, while и def нужен отступ в 4 пробела.',
      hint: 'Используй кнопку [Tab] или 4 пробела в начале строк внутри блока, а обычные строки начинай с самого края.',
      rawError: cleanRaw,
    };
  }

  if (cleanRaw.includes('NameError')) {
    const match = cleanRaw.match(/name '([^']+)' is not defined/);
    const name = match ? match[1] : 'переменная';
    return {
      title: `Неизвестное имя: «${name}» (NameError)`,
      explanation: `Python не знает, что такое «${name}». Возможно, ты опечатался или забыл создать эту переменную раньше.`,
      hint: `Если «${name}» — это просто текст, возьми его в кавычки: "${name}". А если переменная — проверь буквы (большие и маленькие важны!).`,
      rawError: cleanRaw,
    };
  }

  if (cleanRaw.includes('TypeError')) {
    if (cleanRaw.includes('can only concatenate str')) {
      return {
        title: 'Нельзя сложить текст и число напрямую (TypeError)',
        explanation: 'Ты пытаешься склеить строку (текст) и число знаком "+". Python не понимает, считать или склеивать.',
        hint: 'Преврати число в текст с помощью str(число) или используй f-строку: f"Мне {age} лет".',
        rawError: cleanRaw,
      };
    }
    return {
      title: 'Ошибка типов данных (TypeError)',
      explanation: 'Ты пытаешься выполнить действие с неподходящими типами данных (например, умножить текст на текст).',
      hint: 'Проверь, где у тебя числа (int), а где строки (str).',
      rawError: cleanRaw,
    };
  }

  if (cleanRaw.includes('ZeroDivisionError')) {
    return {
      title: 'Деление на ноль! (ZeroDivisionError)',
      explanation: 'Даже суперкомпьютеры и Python не умеют делить на 0.',
      hint: 'Проверь делитель — он не должен быть равен 0.',
      rawError: cleanRaw,
    };
  }

  if (cleanRaw.includes('IndexError')) {
    return {
      title: 'Выход за границы списка (IndexError)',
      explanation: 'Ты пытаешься взять элемент по номеру, которого нет в списке или строке.',
      hint: 'Помни: нумерация в Python начинается с 0! Если в списке 3 элемента, их номера: 0, 1 и 2.',
      rawError: cleanRaw,
    };
  }

  if (cleanRaw.includes('ValueError')) {
    return {
      title: 'Неподходящее значение (ValueError)',
      explanation: 'Команда получила значение, которое не может обработать (например, int("привет")).',
      hint: 'Проверь, какие данные передаются в функцию.',
      rawError: cleanRaw,
    };
  }

  if (cleanRaw.includes('AttributeError')) {
    const match = cleanRaw.match(/has no attribute '([^']+)'/);
    const attr = match ? match[1] : 'команда';
    return {
      title: `Неизвестная команда «.${attr}» (AttributeError)`,
      explanation: `У этого объекта нет команды «${attr}». Скорее всего, в названии метода есть опечатка (например, forword вместо forward).`,
      hint: `Проверь точное написание команды «.${attr}()» по буквам в шпаргалке!`,
      rawError: cleanRaw,
    };
  }

  if (
    cleanRaw.includes('Pyodide') ||
    cleanRaw.includes('CDN') ||
    cleanRaw.includes('Failed to fetch') ||
    cleanRaw.includes('WebAssembly') ||
    cleanRaw.includes('Load failed') ||
    cleanRaw.includes('NetworkError')
  ) {
    return {
      title: 'Не удалось загрузить компилятор Python',
      explanation: 'Браузер не смог скачать движок Python (Pyodide) из сети — возможно, интернет прервался или заблокирован CDN.',
      hint: 'Нажми «Запустить» ещё раз или обнови страницу (F5). Если проблема повторяется — проверь подключение к интернету.',
      rawError: cleanRaw,
    };
  }

  if (cleanRaw.includes('KeyError')) {
    return {
      title: 'Ключ не найден в словаре (KeyError)',
      explanation: 'В словаре нет такого ключа, который ты запрашиваешь.',
      hint: 'Проверь точное написание ключа в кавычках.',
      rawError: cleanRaw,
    };
  }

  if (cleanRaw.includes('AssertionError')) {
    const match = cleanRaw.match(/AssertionError:\s*(.+)/);
    return {
      title: 'Тест не пройден',
      explanation: match ? match[1] : 'Результат работы программы отличается от того, что ожидалось в задаче.',
      hint: 'Внимательно перечитай условие и сравни свой вывод с примером.',
      rawError: cleanRaw,
    };
  }

  if (cleanRaw.includes('RecursionError') || cleanRaw.includes('Слишком долгий цикл')) {
    return {
      title: 'Бесконечный цикл!',
      explanation: 'Программа зациклилась и повторяла одно и то же слишком много раз.',
      hint: 'В цикле while обязательно меняй переменную условия, чтобы цикл когда-нибудь остановился!',
      rawError: cleanRaw,
    };
  }

  return {
    title: 'Произошла ошибка в программе',
    explanation: 'Python остановил выполнение, потому что встретил проблему в коде.',
    hint: 'Посмотри номер строки внизу сообщения и проверь код рядом с ней.',
    rawError: cleanRaw,
  };
}
