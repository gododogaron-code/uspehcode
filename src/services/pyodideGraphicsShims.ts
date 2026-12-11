/**
 * Pure-Python browser shims for `turtle` and `tkinter` inside Pyodide.
 *
 * They install real Python modules into `sys.modules['turtle']`,
 * `sys.modules['tkinter']`, and `sys.modules['tkinter.messagebox']` so kids
 * can write standard Python code (`import turtle`, `import tkinter as tk`),
 * see live graphics/GUIs directly inside UspehCode, interact with arrow keys
 * and buttons, and have their tasks verified automatically.
 */

export const PYTHON_GRAPHICS_SHIMS = `
import sys, math, json, types

# ==============================================================================
# 1. TURTLE BROWSER ENGINE (sys.modules['turtle'])
# ==============================================================================
class _UspehTurtleState:
    def __init__(self):
        self.reset_all()

    def reset_all(self):
        self.active = False
        self.width = 520
        self.height = 400
        self.bg_color = "white"
        self.title = "Python Turtle Graphics"
        self.segments = []
        self.polygons = []
        self.dots = []
        self.texts = []
        self.stamps = []
        self.turtles = []
        self.key_bindings = {}
        self.colors_used = set()
        self.pen_up_count = 0
        self.goto_count = 0
        self._default_turtle = None
        self._screen = None

    def mark_active(self):
        self.active = True

    def total_length(self):
        total = 0.0
        for s in self.segments:
            total += math.hypot(s["x2"] - s["x1"], s["y2"] - s["y1"])
        return total

    def bbox(self):
        xs = []
        ys = []
        for s in self.segments:
            xs.extend([s["x1"], s["x2"]])
            ys.extend([s["y1"], s["y2"]])
        for p in self.polygons:
            for pt in p["points"]:
                xs.append(pt[0])
                ys.append(pt[1])
        for d in self.dots:
            xs.append(d["x"])
            ys.append(d["y"])
        if not xs:
            return (0.0, 0.0, 0.0, 0.0)
        return (min(xs), min(ys), max(xs), max(ys))

    def unique_angles(self):
        angs = set()
        for s in self.segments:
            dx = s["x2"] - s["x1"]
            dy = s["y2"] - s["y1"]
            if math.hypot(dx, dy) > 1.0:
                a = round(math.degrees(math.atan2(dy, dx)) % 180.0 / 5.0) * 5
                angs.add(a % 180)
        return angs

    def press_key(self, key):
        k = _norm_turtle_key(key)
        fn = self.key_bindings.get(k)
        if fn is None:
            fn = self.key_bindings.get(str(key))
        if fn is None:
            fn = self.key_bindings.get(str(key).lower())
        if callable(fn):
            fn()
            return True
        return False

    def to_dict(self):
        return {
            "active": self.active,
            "width": self.width,
            "height": self.height,
            "bgColor": self.bg_color,
            "title": self.title,
            "segments": self.segments[-4000:],
            "polygons": self.polygons[-500:],
            "dots": self.dots[-1000:],
            "texts": self.texts[-200:],
            "stamps": self.stamps[-500:],
            "turtles": [t._to_actor() for t in self.turtles],
            "keyBindings": sorted(list(self.key_bindings.keys())),
        }

def _norm_color(c, default="black"):
    if c is None:
        return default
    if isinstance(c, (tuple, list)) and len(c) == 3:
        r, g, b = c
        if max(r, g, b) <= 1.0:
            r, g, b = int(r * 255), int(g * 255), int(b * 255)
        return f"#{int(r):02x}{int(g):02x}{int(b):02x}"
    return str(c).strip() or default

def _norm_turtle_key(key):
    s = str(key).strip()
    mapping = {
        "arrowup": "Up", "up": "Up",
        "arrowdown": "Down", "down": "Down",
        "arrowleft": "Left", "left": "Left",
        "arrowright": "Right", "right": "Right",
        " ": "space", "space": "space",
        "enter": "Return", "return": "Return",
    }
    low = s.lower()
    if low in mapping:
        return mapping[low]
    return s

_TURTLE_STATE = _UspehTurtleState()

class _UspehScreen:
    def __init__(self):
        _TURTLE_STATE.mark_active()
        _TURTLE_STATE._screen = self

    def bgcolor(self, *args):
        _TURTLE_STATE.mark_active()
        if not args:
            return _TURTLE_STATE.bg_color
        c = _norm_color(args[0] if len(args) == 1 else args, "white")
        _TURTLE_STATE.bg_color = c
        return c

    def setup(self, width=520, height=400, startx=None, starty=None):
        _TURTLE_STATE.mark_active()
        if isinstance(width, (int, float)) and width > 50:
            _TURTLE_STATE.width = int(min(900, max(240, width)))
        if isinstance(height, (int, float)) and height > 50:
            _TURTLE_STATE.height = int(min(700, max(200, height)))

    def screensize(self, canvwidth=None, canvheight=None, bg=None):
        if canvwidth or canvheight:
            self.setup(canvwidth or _TURTLE_STATE.width, canvheight or _TURTLE_STATE.height)
        if bg:
            self.bgcolor(bg)
        return (_TURTLE_STATE.width, _TURTLE_STATE.height)

    def title(self, titlestring=""):
        _TURTLE_STATE.mark_active()
        _TURTLE_STATE.title = str(titlestring)

    def tracer(self, n=None, delay=None):
        _TURTLE_STATE.mark_active()

    def update(self):
        _TURTLE_STATE.mark_active()

    def listen(self, xdummy=None, ydummy=None):
        _TURTLE_STATE.mark_active()

    def onkey(self, fun, key):
        _TURTLE_STATE.mark_active()
        k = _norm_turtle_key(key)
        if fun is None:
            _TURTLE_STATE.key_bindings.pop(k, None)
        else:
            _TURTLE_STATE.key_bindings[k] = fun

    onkeypress = onkey
    onkeyrelease = onkey

    def onclick(self, fun, btn=1, add=None):
        _TURTLE_STATE.mark_active()

    def ontimer(self, fun, t=0):
        _TURTLE_STATE.mark_active()

    def clear(self):
        _TURTLE_STATE.segments.clear()
        _TURTLE_STATE.polygons.clear()
        _TURTLE_STATE.dots.clear()
        _TURTLE_STATE.texts.clear()
        _TURTLE_STATE.stamps.clear()

    clearscreen = clear

    def reset(self):
        self.clear()
        _TURTLE_STATE.bg_color = "white"
        for t in _TURTLE_STATE.turtles:
            t.reset()

    resetscreen = reset

    def mainloop(self):
        _TURTLE_STATE.mark_active()

    done = mainloop
    exitonclick = mainloop
    bye = mainloop

class _UspehTurtle:
    def __init__(self, shape="classic", undobuffersize=1000, visible=True):
        _TURTLE_STATE.mark_active()
        self._id = len(_TURTLE_STATE.turtles) + 1
        self._x = 0.0
        self._y = 0.0
        self._heading = 0.0
        self._pen_down = True
        self._pen_color = "black"
        self._fill_color = "black"
        self._pen_size = 2
        self._shape = shape or "classic"
        self._visible = bool(visible)
        self._speed = 6
        self._size_x = 1.0
        self._size_y = 1.0
        self._filling = False
        self._fill_points = []
        _TURTLE_STATE.turtles.append(self)

    def _to_actor(self):
        return {
            "id": self._id,
            "x": round(self._x, 2),
            "y": round(self._y, 2),
            "heading": round(self._heading, 2),
            "shape": self._shape,
            "penColor": self._pen_color,
            "fillColor": self._fill_color,
            "visible": self._visible,
            "sizeX": self._size_x,
            "sizeY": self._size_y,
        }

    def _move_to(self, nx, ny):
        nx = float(nx)
        ny = float(ny)
        if self._pen_down:
            _TURTLE_STATE.segments.append({
                "x1": round(self._x, 2),
                "y1": round(self._y, 2),
                "x2": round(nx, 2),
                "y2": round(ny, 2),
                "color": self._pen_color,
                "width": self._pen_size,
            })
            _TURTLE_STATE.colors_used.add(self._pen_color.lower())
        self._x = nx
        self._y = ny
        if self._filling:
            self._fill_points.append([round(nx, 2), round(ny, 2)])

    def forward(self, distance):
        rad = math.radians(self._heading)
        self._move_to(self._x + float(distance) * math.cos(rad), self._y + float(distance) * math.sin(rad))
    fd = forward

    def backward(self, distance):
        self.forward(-float(distance))
    bk = backward
    back = backward

    def left(self, angle):
        self._heading = (self._heading + float(angle)) % 360.0
    lt = left

    def right(self, angle):
        self._heading = (self._heading - float(angle)) % 360.0
    rt = right

    def goto(self, x, y=None):
        if y is None and isinstance(x, (tuple, list)):
            nx, ny = x[0], x[1]
        else:
            nx, ny = x, (0 if y is None else y)
        _TURTLE_STATE.goto_count += 1
        self._move_to(nx, ny)
    setpos = goto
    setposition = goto

    def setx(self, x):
        self._move_to(x, self._y)

    def sety(self, y):
        self._move_to(self._x, y)

    def home(self):
        self._move_to(0.0, 0.0)
        self._heading = 0.0

    def setheading(self, to_angle):
        self._heading = float(to_angle) % 360.0
    seth = setheading

    def heading(self):
        return self._heading

    def xcor(self):
        return round(self._x, 4)

    def ycor(self):
        return round(self._y, 4)

    def pos(self):
        return (self.xcor(), self.ycor())
    position = pos

    def distance(self, x, y=None):
        if isinstance(x, _UspehTurtle):
            tx, ty = x._x, x._y
        elif y is None and isinstance(x, (tuple, list)):
            tx, ty = float(x[0]), float(x[1])
        else:
            tx, ty = float(x), float(y or 0)
        return math.hypot(self._x - tx, self._y - ty)

    def penup(self):
        if self._pen_down:
            _TURTLE_STATE.pen_up_count += 1
        self._pen_down = False
    pu = penup
    up = penup

    def pendown(self):
        self._pen_down = True
    pd = pendown
    down = pendown

    def isdown(self):
        return self._pen_down

    def pensize(self, width=None):
        if width is None:
            return self._pen_size
        self._pen_size = max(1, float(width))
    width = pensize

    def pencolor(self, *args):
        if not args:
            return self._pen_color
        c = _norm_color(args[0] if len(args) == 1 else args, self._pen_color)
        self._pen_color = c
        _TURTLE_STATE.colors_used.add(c.lower())
        return c

    def fillcolor(self, *args):
        if not args:
            return self._fill_color
        c = _norm_color(args[0] if len(args) == 1 else args, self._fill_color)
        self._fill_color = c
        _TURTLE_STATE.colors_used.add(c.lower())
        return c

    def color(self, *args):
        if not args:
            return (self._pen_color, self._fill_color)
        if len(args) == 1:
            c = _norm_color(args[0], self._pen_color)
            self._pen_color = c
            self._fill_color = c
            _TURTLE_STATE.colors_used.add(c.lower())
        elif len(args) == 2:
            self.pencolor(args[0])
            self.fillcolor(args[1])
        elif len(args) == 3:
            c = _norm_color(args, self._pen_color)
            self._pen_color = c
            self._fill_color = c
            _TURTLE_STATE.colors_used.add(c.lower())

    def begin_fill(self):
        self._filling = True
        self._fill_points = [[round(self._x, 2), round(self._y, 2)]]

    def end_fill(self):
        if self._filling and len(self._fill_points) >= 3:
            _TURTLE_STATE.polygons.append({
                "points": list(self._fill_points),
                "fillColor": self._fill_color,
            })
            _TURTLE_STATE.colors_used.add(self._fill_color.lower())
        self._filling = False
        self._fill_points = []

    def circle(self, radius, extent=None, steps=None):
        radius = float(radius)
        ext = 360.0 if extent is None else float(extent)
        if steps is None:
            steps = max(12, min(72, int(abs(ext) / 10.0) + 12))
        steps = max(3, int(steps))
        step_angle = ext / steps
        chord = 2.0 * abs(radius) * math.sin(math.radians(abs(step_angle) / 2.0))
        sign = 1.0 if radius >= 0 else -1.0
        if ext < 0:
            sign = -sign
            chord = -chord
        for _ in range(steps):
            self.left(sign * abs(step_angle) / 2.0)
            self.forward(chord)
            self.left(sign * abs(step_angle) / 2.0)

    def dot(self, size=None, *color):
        c = _norm_color(color[0] if len(color) == 1 else (color if color else None), self._pen_color)
        sz = float(size) if size is not None else max(self._pen_size + 4, 2 * self._pen_size)
        _TURTLE_STATE.dots.append({
            "x": round(self._x, 2),
            "y": round(self._y, 2),
            "size": sz,
            "color": c,
        })
        _TURTLE_STATE.colors_used.add(c.lower())

    def shape(self, name=None):
        if name is None:
            return self._shape
        self._shape = str(name).lower()
        return self._shape

    def shapesize(self, stretch_wid=None, stretch_len=None, outline=None):
        if stretch_wid is not None:
            self._size_y = float(stretch_wid)
        if stretch_len is not None:
            self._size_x = float(stretch_len)
        return (self._size_y, self._size_x, outline or 1)
    turtlesize = shapesize

    def speed(self, speed=None):
        if speed is None:
            return self._speed
        self._speed = speed

    def hideturtle(self):
        self._visible = False
    ht = hideturtle

    def showturtle(self):
        self._visible = True
    st = showturtle

    def isvisible(self):
        return self._visible

    def write(self, arg, move=False, align="left", font=("Arial", 16, "normal")):
        font_size = 16
        if isinstance(font, (tuple, list)) and len(font) >= 2:
            try:
                font_size = int(font[1])
            except Exception:
                font_size = 16
        _TURTLE_STATE.texts.append({
            "x": round(self._x, 2),
            "y": round(self._y, 2),
            "text": str(arg),
            "color": self._pen_color,
            "align": str(align),
            "fontSize": font_size,
        })

    def stamp(self):
        _TURTLE_STATE.stamps.append({
            "x": round(self._x, 2),
            "y": round(self._y, 2),
            "heading": round(self._heading, 2),
            "shape": self._shape,
            "color": self._fill_color,
            "sizeX": self._size_x,
            "sizeY": self._size_y,
        })
        return len(_TURTLE_STATE.stamps)

    def clear(self):
        _TURTLE_STATE.segments.clear()
        _TURTLE_STATE.polygons.clear()
        _TURTLE_STATE.dots.clear()
        _TURTLE_STATE.texts.clear()
        _TURTLE_STATE.stamps.clear()

    def reset(self):
        self.clear()
        self._x = 0.0
        self._y = 0.0
        self._heading = 0.0
        self._pen_down = True

    def undo(self):
        if _TURTLE_STATE.segments:
            _TURTLE_STATE.segments.pop()

def _get_default_screen():
    if _TURTLE_STATE._screen is None:
        _UspehScreen()
    return _TURTLE_STATE._screen

def _get_default_turtle():
    if _TURTLE_STATE._default_turtle is None:
        _TURTLE_STATE._default_turtle = _UspehTurtle()
    return _TURTLE_STATE._default_turtle

def _install_turtle_module():
    _TURTLE_STATE.reset_all()
    mod = types.ModuleType("turtle")
    mod.Screen = lambda: _get_default_screen()
    mod.Turtle = _UspehTurtle
    mod.Pen = _UspehTurtle
    mod.RawTurtle = _UspehTurtle

    for name in [
        "bgcolor", "setup", "screensize", "title", "tracer", "update",
        "listen", "onkey", "onkeypress", "onkeyrelease", "onclick", "ontimer",
        "clearscreen", "resetscreen", "mainloop", "done", "exitonclick", "bye"
    ]:
        setattr(mod, name, (lambda n: lambda *a, **kw: getattr(_get_default_screen(), n)(*a, **kw))(name))

    for name in [
        "forward", "fd", "backward", "bk", "back", "left", "lt", "right", "rt",
        "goto", "setpos", "setposition", "setx", "sety", "home", "setheading", "seth",
        "heading", "xcor", "ycor", "pos", "position", "distance",
        "penup", "pu", "up", "pendown", "pd", "down", "isdown",
        "pensize", "width", "pencolor", "fillcolor", "color",
        "begin_fill", "end_fill", "circle", "dot", "shape", "shapesize", "turtlesize",
        "speed", "hideturtle", "ht", "showturtle", "st", "isvisible",
        "write", "stamp", "clear", "reset", "undo"
    ]:
        setattr(mod, name, (lambda n: lambda *a, **kw: getattr(_get_default_turtle(), n)(*a, **kw))(name))

    sys.modules["turtle"] = mod

# ==============================================================================
# 2. TKINTER BROWSER ENGINE (sys.modules['tkinter'])
# ==============================================================================
class _UspehTkState:
    def __init__(self):
        self.reset_all()

    def reset_all(self):
        self.active = False
        self.root = None
        self.widgets = []
        self.widgets_by_id = {}
        self.message_boxes = []
        self._next_id = 1

    def next_id(self, prefix="w"):
        i = self._next_id
        self._next_id += 1
        return f"{prefix}_{i}"

    def by_kind(self, kind):
        return [w for w in self.widgets if w._kind == kind]

    def texts(self):
        out = []
        for w in self.widgets:
            txt = w._resolve_text()
            if txt:
                out.append(str(txt))
        return out

    def set_entry(self, idx_or_widget, value):
        if isinstance(idx_or_widget, int):
            entries = self.by_kind("Entry")
            if 0 <= idx_or_widget < len(entries):
                entries[idx_or_widget]._set_value(str(value))
                return True
            return False
        if isinstance(idx_or_widget, _TkWidget):
            idx_or_widget._set_value(str(value))
            return True
        return False

    def click_button(self, idx_or_text=0):
        btns = self.by_kind("Button")
        target = None
        if isinstance(idx_or_text, int):
            if 0 <= idx_or_text < len(btns):
                target = btns[idx_or_text]
        elif isinstance(idx_or_text, str):
            low = idx_or_text.lower()
            for b in btns:
                if low in str(b._resolve_text()).lower():
                    target = b
                    break
        elif isinstance(idx_or_text, _TkWidget):
            target = idx_or_text
        if target is not None:
            return target.invoke()
        return False

    def toggle_check(self, idx=0):
        checks = self.by_kind("Checkbutton")
        if 0 <= idx < len(checks):
            checks[idx]._toggle()
            return True
        return False

    def canvas_items(self):
        items = []
        for c in self.by_kind("Canvas"):
            items.extend(c._canvas_items)
        return items

    def to_dict(self):
        title = "tk"
        width = 420
        height = 300
        bg = "#f0f0f0"
        if self.root is not None:
            title = self.root._title
            width = self.root._width
            height = self.root._height
            bg = str(self.root._props.get("bg", self.root._props.get("background", "#f0f0f0")))
        return {
            "active": self.active,
            "title": title,
            "width": width,
            "height": height,
            "bg": bg,
            "widgets": [w._to_dict() for w in self.widgets if w._kind != "Tk" and not w._destroyed],
            "messageBoxes": list(self.message_boxes[-20:]),
        }

_TK_STATE = _UspehTkState()

class _TkVar:
    def __init__(self, master=None, value="", name=None):
        self._val = value

    def get(self):
        return self._val

    def set(self, value):
        self._val = value

class _TkStringVar(_TkVar):
    def __init__(self, master=None, value="", name=None):
        super().__init__(master, str(value), name)
    def set(self, value):
        self._val = str(value)

class _TkIntVar(_TkVar):
    def __init__(self, master=None, value=0, name=None):
        super().__init__(master, int(value), name)
    def set(self, value):
        try:
            self._val = int(value)
        except Exception:
            self._val = 0

class _TkDoubleVar(_TkVar):
    def __init__(self, master=None, value=0.0, name=None):
        super().__init__(master, float(value), name)
    def set(self, value):
        try:
            self._val = float(value)
        except Exception:
            self._val = 0.0

class _TkBooleanVar(_TkVar):
    def __init__(self, master=None, value=False, name=None):
        super().__init__(master, bool(value), name)
    def set(self, value):
        self._val = bool(value)

class _TkWidget:
    def __init__(self, kind, master=None, **kwargs):
        _TK_STATE.active = True
        self._id = _TK_STATE.next_id(kind.lower())
        self._kind = kind
        self._master = master if master is not None else _TK_STATE.root
        self._props = {}
        self._command = None
        self._textvariable = None
        self._variable = None
        self._layout = None
        self._destroyed = False
        self._value = ""
        self._items = []
        self._canvas_items = []
        self._canvas_next_id = 1
        self._bindings = {}
        _TK_STATE.widgets.append(self)
        _TK_STATE.widgets_by_id[self._id] = self
        if kwargs:
            self.configure(**kwargs)

    def configure(self, cnf=None, **kwargs):
        if isinstance(cnf, dict):
            kwargs = {**cnf, **kwargs}
        for k, v in kwargs.items():
            if k == "command":
                self._command = v
            elif k == "textvariable":
                self._textvariable = v
            elif k == "variable":
                self._variable = v
            elif k == "from_":
                self._props["from"] = v
            else:
                self._props[k] = v
        if "background" in self._props and "bg" not in self._props:
            self._props["bg"] = self._props["background"]
        if "foreground" in self._props and "fg" not in self._props:
            self._props["fg"] = self._props["foreground"]
    config = configure

    def cget(self, key):
        if key == "text":
            return self._resolve_text()
        return self._props.get(key, "")

    def __setitem__(self, key, val):
        self.configure(**{key: val})

    def __getitem__(self, key):
        return self.cget(key)

    def _resolve_text(self):
        if self._textvariable is not None:
            return str(self._textvariable.get())
        return str(self._props.get("text", ""))

    def _set_value(self, val):
        self._value = str(val)
        if self._textvariable is not None:
            self._textvariable.set(self._value)

    def _toggle(self):
        if self._variable is not None:
            cur = self._variable.get()
            if isinstance(self._variable, _TkBooleanVar):
                self._variable.set(not bool(cur))
            else:
                self._variable.set(0 if cur else 1)
        else:
            self._props["checked"] = not bool(self._props.get("checked", False))
        if callable(self._command):
            self._command()

    def invoke(self):
        if callable(self._command):
            self._command()
            return True
        return False

    def pack(self, **kwargs):
        self._layout = {
            "manager": "pack",
            "side": kwargs.get("side", "top"),
            "padx": int(kwargs["padx"][0] if isinstance(kwargs.get("padx"), tuple) else kwargs.get("padx", 4)),
            "pady": int(kwargs["pady"][0] if isinstance(kwargs.get("pady"), tuple) else kwargs.get("pady", 4)),
            "fill": kwargs.get("fill", "none"),
            "anchor": kwargs.get("anchor", "center"),
        }
        return self

    def grid(self, **kwargs):
        self._layout = {
            "manager": "grid",
            "row": int(kwargs.get("row", 0)),
            "column": int(kwargs.get("column", 0)),
            "columnspan": int(kwargs.get("columnspan", 1)),
            "padx": int(kwargs["padx"][0] if isinstance(kwargs.get("padx"), tuple) else kwargs.get("padx", 4)),
            "pady": int(kwargs["pady"][0] if isinstance(kwargs.get("pady"), tuple) else kwargs.get("pady", 4)),
        }
        return self

    def place(self, **kwargs):
        self._layout = {
            "manager": "place",
            "x": int(kwargs.get("x", 0)),
            "y": int(kwargs.get("y", 0)),
        }
        return self

    def bind(self, sequence, func=None, add=None):
        if callable(func):
            self._bindings[str(sequence)] = func

    def destroy(self):
        self._destroyed = True

    def update(self):
        pass

    def after(self, ms, func=None, *args):
        pass

    # Entry / Text / Scale / Listbox helpers
    def get(self, *args):
        if self._kind == "Entry":
            if self._textvariable is not None:
                return str(self._textvariable.get())
            return self._value
        if self._kind == "Text":
            return self._value
        if self._kind == "Scale":
            if self._variable is not None:
                return self._variable.get()
            return self._props.get("value", self._props.get("from", 0))
        if self._kind == "Listbox":
            if args and isinstance(args[0], int) and 0 <= args[0] < len(self._items):
                return self._items[args[0]]
            return tuple(self._items)
        return self._resolve_text()

    def insert(self, index, text):
        if self._kind == "Listbox":
            if index == "end" or index == "END":
                self._items.append(str(text))
            else:
                try:
                    self._items.insert(int(index), str(text))
                except Exception:
                    self._items.append(str(text))
            return
        cur = self.get() if self._kind in ("Entry", "Text") else self._value
        s = str(text)
        if index == 0 or index == "1.0":
            self._set_value(s + str(cur))
        else:
            self._set_value(str(cur) + s)

    def delete(self, first, last=None):
        if self._kind == "Canvas":
            if first == "all":
                self._canvas_items.clear()
            else:
                self._canvas_items = [it for it in self._canvas_items if it["id"] != first]
            return
        if self._kind == "Listbox":
            if last == "end" or last == "END":
                self._items.clear()
            else:
                try:
                    self._items.pop(int(first))
                except Exception:
                    pass
            return
        self._set_value("")

    def size(self):
        return len(self._items)

    def set(self, value):
        if self._kind == "Scale":
            self._props["value"] = value
            if self._variable is not None:
                self._variable.set(value)

    # Canvas methods
    def _add_canvas_item(self, kind, coords, kwargs):
        cid = self._canvas_next_id
        self._canvas_next_id += 1
        flat = []
        for c in coords:
            if isinstance(c, (list, tuple)):
                flat.extend([float(v) for v in c])
            else:
                flat.append(float(c))
        item = {
            "id": cid,
            "kind": kind,
            "coords": flat,
            "fill": kwargs.get("fill", ""),
            "outline": kwargs.get("outline", "black" if kind in ("rectangle", "oval", "polygon") else ""),
            "width": float(kwargs.get("width", 1)),
            "text": str(kwargs.get("text", "")),
            "font": str(kwargs.get("font", "")),
        }
        self._canvas_items.append(item)
        return cid

    def create_rectangle(self, *coords, **kwargs):
        return self._add_canvas_item("rectangle", coords, kwargs)

    def create_oval(self, *coords, **kwargs):
        return self._add_canvas_item("oval", coords, kwargs)

    def create_line(self, *coords, **kwargs):
        return self._add_canvas_item("line", coords, kwargs)

    def create_text(self, *coords, **kwargs):
        return self._add_canvas_item("text", coords, kwargs)

    def create_polygon(self, *coords, **kwargs):
        return self._add_canvas_item("polygon", coords, kwargs)

    def itemconfig(self, item_id, **kwargs):
        for it in self._canvas_items:
            if it["id"] == item_id:
                for k, v in kwargs.items():
                    if k in ("fill", "outline", "text", "font"):
                        it[k] = str(v)
                    elif k == "width":
                        it[k] = float(v)
    itemconfigure = itemconfig

    def move(self, item_id, dx, dy):
        for it in self._canvas_items:
            if it["id"] == item_id:
                for i in range(0, len(it["coords"]), 2):
                    it["coords"][i] += float(dx)
                    if i + 1 < len(it["coords"]):
                        it["coords"][i + 1] += float(dy)

    def coords(self, item_id, *new_coords):
        for it in self._canvas_items:
            if it["id"] == item_id:
                if new_coords:
                    it["coords"] = [float(v) for v in new_coords]
                return list(it["coords"])
        return []

    def _to_dict(self):
        props = {}
        for k, v in self._props.items():
            if isinstance(v, (str, int, float, bool)):
                props[k] = v
            elif isinstance(v, (tuple, list)):
                props[k] = [str(x) for x in v]
        props["text"] = self._resolve_text()
        if self._kind in ("Entry", "Text"):
            props["value"] = self.get()
        if self._kind == "Checkbutton":
            if self._variable is not None:
                props["checked"] = bool(self._variable.get())
            else:
                props["checked"] = bool(self._props.get("checked", False))
        if self._kind == "Scale":
            props["value"] = self.get()
        if self._kind == "Listbox":
            props["items"] = list(self._items)
        node = {
            "id": self._id,
            "kind": self._kind,
            "parentId": self._master._id if (self._master is not None and self._master._kind != "Tk") else None,
            "layout": self._layout,
            "props": props,
            "hasCommand": callable(self._command),
        }
        if self._kind == "Canvas":
            node["canvasItems"] = list(self._canvas_items)
        return node

class _TkRoot(_TkWidget):
    def __init__(self, screenName=None, baseName=None, className="Tk", **kwargs):
        self._title = "tk"
        self._width = 420
        self._height = 300
        super().__init__("Tk", None, **kwargs)
        _TK_STATE.root = self

    def title(self, string=None):
        if string is None:
            return self._title
        self._title = str(string)

    def geometry(self, newGeometry=None):
        if newGeometry is None:
            return f"{self._width}x{self._height}"
        s = str(newGeometry).split("+")[0].split("-")[0]
        if "x" in s.lower():
            parts = s.lower().split("x")
            try:
                self._width = max(200, min(800, int(parts[0])))
                self._height = max(140, min(650, int(parts[1])))
            except Exception:
                pass

    def resizable(self, width=None, height=None):
        pass

    def mainloop(self, n=0):
        _TK_STATE.active = True

    def quit(self):
        pass

def _install_tkinter_module():
    _TK_STATE.reset_all()
    tk_mod = types.ModuleType("tkinter")
    mb_mod = types.ModuleType("tkinter.messagebox")

    def _mb_push(kind, title="", message="", **kwargs):
        _TK_STATE.active = True
        _TK_STATE.message_boxes.append({
            "kind": kind,
            "title": str(title),
            "message": str(message),
        })
        return "ok" if kind != "yesno" else True

    mb_mod.showinfo = lambda title="", message="", **kw: _mb_push("info", title, message, **kw)
    mb_mod.showwarning = lambda title="", message="", **kw: _mb_push("warning", title, message, **kw)
    mb_mod.showerror = lambda title="", message="", **kw: _mb_push("error", title, message, **kw)
    mb_mod.askyesno = lambda title="", message="", **kw: _mb_push("yesno", title, message, **kw)
    mb_mod.askokcancel = mb_mod.askyesno

    tk_mod.Tk = _TkRoot
    tk_mod.Toplevel = _TkRoot
    for wname in [
        "Frame", "Label", "Button", "Entry", "Text",
        "Checkbutton", "Radiobutton", "Scale", "Listbox", "Canvas"
    ]:
        setattr(tk_mod, wname, (lambda k: lambda master=None, **kw: _TkWidget(k, master, **kw))(wname))

    tk_mod.StringVar = _TkStringVar
    tk_mod.IntVar = _TkIntVar
    tk_mod.DoubleVar = _TkDoubleVar
    tk_mod.BooleanVar = _TkBooleanVar
    tk_mod.messagebox = mb_mod

    for const in [
        "LEFT", "RIGHT", "TOP", "BOTTOM", "BOTH", "X", "Y", "NONE",
        "END", "NORMAL", "DISABLED", "ACTIVE", "HORIZONTAL", "VERTICAL",
        "CENTER", "N", "S", "E", "W", "NE", "NW", "SE", "SW",
        "SUNKEN", "RAISED", "FLAT", "RIDGE", "GROOVE", "SOLID", "WORD", "CHAR"
    ]:
        setattr(tk_mod, const, const.lower())

    sys.modules["tkinter"] = tk_mod
    sys.modules["tkinter.messagebox"] = mb_mod
`;
