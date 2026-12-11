/* Offline-compatible calculator bundle. Generated from keys.js, display.js, engine.js, and main.js. */

const KEY_ROWS = [
  [
    { id: "shift", primary: "SHIFT", color: "orange", action: "shift" },
    { id: "alpha", primary: "ALPHA", color: "red", action: "alpha" },
    { id: "mode", primary: "MODE", secondary: "SETUP", action: "mode", width: 2 },
    { id: "on", primary: "ON", color: "dark", action: "ac" },
    { id: "calc", primary: "CALC", action: "calc" },
    { id: "solve", primary: "SOLVE", action: "solve" }
  ],
  [
    { id: "inv", primary: "x⁻¹", action: "insert", value: "inv(" },
    { id: "log", primary: "log", action: "insert", value: "log(" },
    { id: "ln", primary: "ln", action: "insert", value: "ln(" },
    { id: "sin", primary: "sin", action: "insert", value: "sin(" },
    { id: "cos", primary: "cos", action: "insert", value: "cos(" },
    { id: "tan", primary: "tan", action: "insert", value: "tan(" }
  ],
  [
    { id: "sqrt", primary: "√", action: "insert", value: "sqrt(" },
    { id: "square", primary: "x²", action: "square" },
    { id: "cube", primary: "x³", action: "cube" },
    { id: "power", primary: "x^y", action: "insert", value: "^" },
    { id: "pi", primary: "π", action: "insert", value: "π" },
    { id: "econst", primary: "e", action: "insert", value: "e" }
  ],
  [
    { id: "asin", primary: "sin⁻¹", action: "insert", value: "asin(" },
    { id: "acos", primary: "cos⁻¹", action: "insert", value: "acos(" },
    { id: "atan", primary: "tan⁻¹", action: "insert", value: "atan(" },
    { id: "drg", primary: "DRG", action: "toggleAngle" },
    { id: "lparen", primary: "(", action: "insert", value: "(" },
    { id: "rparen", primary: ")", action: "insert", value: ")" }
  ],
  [
    { id: "fact", primary: "x!", action: "factorial" },
    { id: "seven", primary: "7", action: "insert", value: "7" },
    { id: "eight", primary: "8", action: "insert", value: "8" },
    { id: "nine", primary: "9", action: "insert", value: "9" },
    { id: "del", primary: "DEL", action: "delete" },
    { id: "ac", primary: "AC", action: "clear" }
  ],
  [
    { id: "powerKey", primary: "^", action: "insert", value: "^" },
    { id: "four", primary: "4", action: "insert", value: "4" },
    { id: "five", primary: "5", action: "insert", value: "5" },
    { id: "six", primary: "6", action: "insert", value: "6" },
    { id: "multiply", primary: "×", action: "insert", value: "×" },
    { id: "divide", primary: "÷", action: "insert", value: "÷" }
  ],
  [
    { id: "ans", primary: "Ans", action: "insert", value: "Ans" },
    { id: "one", primary: "1", action: "insert", value: "1" },
    { id: "two", primary: "2", action: "insert", value: "2" },
    { id: "three", primary: "3", action: "insert", value: "3" },
    { id: "add", primary: "+", action: "insert", value: "+" },
    { id: "subtract", primary: "−", action: "insert", value: "−" }
  ],
  [
    { id: "memory", primary: "M", action: "insert", value: "M" },
    { id: "zero", primary: "0", action: "insert", value: "0" },
    { id: "decimal", primary: ".", action: "insert", value: "." },
    { id: "exp", primary: "EXP", action: "insert", value: "E" },
    { id: "comma", primary: ",", action: "insert", value: "," },
    { id: "equals", primary: "=", color: "dark", action: "equals" }
  ],
  [
    { id: "left", primary: "◄", action: "left" },
    { id: "right", primary: "►", action: "right" },
    { id: "up", primary: "▲", action: "up" },
    { id: "down", primary: "▼", action: "down" },
    { id: "neg", primary: "(-)", action: "negate" },
    { id: "store", primary: "STO", action: "store" }
  ]
];

const KEYBOARD_MAP = {
  "0": "zero",
  "1": "one",
  "2": "two",
  "3": "three",
  "4": "four",
  "5": "five",
  "6": "six",
  "7": "seven",
  "8": "eight",
  "9": "nine",
  ".": "decimal",
  ",": "comma",
  "+": "add",
  "-": "subtract",
  "*": "multiply",
  "x": "multiply",
  "X": "multiply",
  "/": "divide",
  "^": "powerKey",
  "(": "lparen",
  ")": "rparen",
  "[": "lparen",
  "]": "rparen",
  "Enter": "equals",
  "Return": "equals",
  "Backspace": "del",
  "Delete": "del",
  "Escape": "ac",
  "ArrowLeft": "left",
  "ArrowRight": "right",
  "ArrowUp": "up",
  "ArrowDown": "down"
};


const LCD_BACKGROUND = "#cdeccb";
const LCD_BORDER = "#9fb89d";
const TEXT_COLOR = "#142214";
const FAINT_TEXT = "#516452";

class Display {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.pixelRatio = window.devicePixelRatio || 1;
    this.lastState = {
      expression: "",
      cursorOffset: 0,
      result: "",
      angleMode: "DEG",
      status: "",
      shift: false,
      alpha: false
    };
    this.resize = this.resize.bind(this);
    window.addEventListener("resize", this.resize);
    this.resize();
  }

  resize() {
    const ratio = window.devicePixelRatio || 1;
    this.pixelRatio = ratio;
    const rect = this.canvas.getBoundingClientRect();
    const width = rect.width || this.canvas.width;
    const height = rect.height || this.canvas.height;
    this.canvas.width = Math.round(width * ratio);
    this.canvas.height = Math.round(height * ratio);
    this.ctx.setTransform(1, 0, 0, 1, 0, 0);
    this.ctx.scale(ratio, ratio);
    this.render(this.lastState);
  }

  render(state) {
    if (!state) return;
    this.lastState = { ...this.lastState, ...state };
    const ctx = this.ctx;
    const width = this.canvas.width / this.pixelRatio;
    const height = this.canvas.height / this.pixelRatio;

    ctx.clearRect(0, 0, width, height);

    ctx.fillStyle = LCD_BACKGROUND;
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = LCD_BORDER;
    ctx.lineWidth = 3;
    ctx.strokeRect(1.5, 1.5, width - 3, height - 3);

    this.drawStatusBar(ctx, width);
    this.drawExpression(ctx, width);
    this.drawResult(ctx, width, height);
  }

  drawStatusBar(ctx, width) {
    const { angleMode, status, shift, alpha } = this.lastState;
    ctx.fillStyle = FAINT_TEXT;
    ctx.font = "14px 'Calculator', monospace";
    ctx.fillText(angleMode, 14, 20);

    const indicators = [];
    if (shift) indicators.push("SHIFT");
    if (alpha) indicators.push("ALPHA");
    if (status) indicators.push(status);
    if (indicators.length) {
      const text = indicators.join("  ");
      const textWidth = ctx.measureText(text).width;
      ctx.fillText(text, width - textWidth - 14, 20);
    }
  }

  drawExpression(ctx, width) {
    const { expression, cursorOffset } = this.lastState;
    const displayExpression = expression || "0";
    ctx.fillStyle = TEXT_COLOR;
    ctx.font = "26px 'Calculator', monospace";
    const padding = 16;
    const y = 58;

    this.wrapText(ctx, displayExpression, padding, y, width - padding * 2);

    const cursorX = padding + ctx.measureText(displayExpression.slice(0, cursorOffset)).width;
    ctx.fillStyle = TEXT_COLOR;
    ctx.fillRect(cursorX, y + 6, 2, 26);
  }

  drawResult(ctx, width, height) {
    const { result } = this.lastState;
    if (!result) return;
    ctx.fillStyle = TEXT_COLOR;
    ctx.font = "34px 'Calculator', monospace";
    const padding = 16;
    const textWidth = ctx.measureText(result).width;
    ctx.fillText(result, width - textWidth - padding, height - 22);
  }

  wrapText(ctx, text, x, y, maxWidth) {
    if (ctx.measureText(text).width <= maxWidth) {
      ctx.fillText(text, x, y);
      return;
    }
    let currentX = x;
    for (const char of text) {
      const widthChar = ctx.measureText(char).width;
      if (currentX + widthChar > x + maxWidth) {
        y += 26;
        currentX = x;
      }
      ctx.fillText(char, currentX, y);
      currentX += widthChar;
    }
  }
}


const DEFAULT_MESSAGE_DURATION = 1800;
const FUNCTION_NAMES = new Set([
  "sin",
  "cos",
  "tan",
  "asin",
  "acos",
  "atan",
  "sqrt",
  "log",
  "ln",
  "inv"
]);

const CONSTANT_FACTORIES = {
  Ans: (ctx) => ctx.ans ?? 0,
  ans: (ctx) => ctx.ans ?? 0,
  M: (ctx) => ctx.memory ?? 0,
  m: (ctx) => ctx.memory ?? 0,
  π: () => Math.PI,
  pi: () => Math.PI,
  e: () => Math.E
};

class CalculatorEngine {
  constructor() {
    this.tokens = [];
    this.cursor = 0;
    this.ans = 0;
    this.memory = 0;
    this.angleMode = "DEG";
    this.result = "";
    this.statusMessage = "";
    this.statusTimeout = null;
    this.shiftActive = false;
    this.alphaActive = false;
    this.history = [];
    this.historyIndex = -1;
  }

  resetAll() {
    this.tokens = [];
    this.cursor = 0;
    this.result = "";
    this.clearStatus();
  }

  clearStatus() {
    this.statusMessage = "";
  }

  setStatus(message, duration = DEFAULT_MESSAGE_DURATION) {
    this.statusMessage = message;
    if (this.statusTimeout) {
      clearTimeout(this.statusTimeout);
    }
    this.statusTimeout = setTimeout(() => {
      this.statusMessage = "";
    }, duration);
  }

  insertToken(value) {
    if (!value) return;
    this.tokens.splice(this.cursor, 0, value);
    this.cursor += 1;
    this.consumeShiftAlpha();
  }

  insertTokens(values) {
    if (!values || values.length === 0) return;
    values.forEach((token, index) => {
      this.tokens.splice(this.cursor + index, 0, token);
    });
    this.cursor += values.length;
    this.consumeShiftAlpha();
  }

  deleteLeft() {
    if (this.cursor === 0) return;
    this.tokens.splice(this.cursor - 1, 1);
    this.cursor -= 1;
    this.consumeShiftAlpha();
  }

  moveCursorLeft() {
    if (this.cursor > 0) {
      this.cursor -= 1;
    }
  }

  moveCursorRight() {
    if (this.cursor < this.tokens.length) {
      this.cursor += 1;
    }
  }

  clearExpression() {
    this.resetAll();
    this.setStatus("All Clear", 1200);
  }

  applySquare() {
    if (this.tokens.length === 0) return;
    this.insertTokens(["^", "2"]);
  }

  applyCube() {
    if (this.tokens.length === 0) return;
    this.insertTokens(["^", "3"]);
  }

  applyFactorial() {
    if (this.tokens.length === 0) return;
    this.insertToken("!");
  }

  toggleAngleMode() {
    this.angleMode = this.angleMode === "DEG" ? "RAD" : "DEG";
    this.setStatus(`${this.angleMode} mode`, 1500);
  }

  toggleShift() {
    this.shiftActive = true;
    this.alphaActive = false;
    this.setStatus("SHIFT", 1500);
  }

  toggleAlpha() {
    this.alphaActive = true;
    this.shiftActive = false;
    this.setStatus("ALPHA", 1500);
  }

  consumeShiftAlpha() {
    this.shiftActive = false;
    this.alphaActive = false;
  }

  negate() {
    this.insertToken("−");
  }

  handleStore() {
    try {
      const value = evaluateExpression(this.tokens.join(""), {
        ans: this.ans,
        memory: this.memory,
        angleMode: this.angleMode
      });
      if (Number.isFinite(value)) {
        this.memory = value;
        this.setStatus("Stored", 1200);
      } else {
        this.setStatus("Store Err", 1200);
      }
    } catch (error) {
      this.setStatus("Store Err", 1200);
    }
  }

  insertAns() {
    this.insertToken("Ans");
  }

  insertMemory() {
    this.insertToken("M");
  }

  replay(direction) {
    if (this.history.length === 0) {
      this.setStatus("No Replay", 1200);
      return;
    }
    if (direction < 0) {
      if (this.historyIndex < this.history.length - 1) {
        this.historyIndex += 1;
        const entry = this.history[this.history.length - 1 - this.historyIndex];
        this.tokens = [...entry.tokens];
        this.cursor = this.tokens.length;
        this.result = entry.result;
      }
    } else if (direction > 0) {
      if (this.historyIndex > 0) {
        this.historyIndex -= 1;
        const entry = this.history[this.history.length - 1 - this.historyIndex];
        this.tokens = [...entry.tokens];
        this.cursor = this.tokens.length;
        this.result = entry.result;
      } else if (this.historyIndex === 0) {
        this.historyIndex = -1;
        this.tokens = [];
        this.cursor = 0;
        this.result = "";
      }
    }
  }

  pushHistory(tokens, result) {
    this.history.push({ tokens: [...tokens], result });
    if (this.history.length > 50) {
      this.history.shift();
    }
    this.historyIndex = -1;
  }

  evaluate() {
    const expression = this.tokens.join("");
    if (!expression) {
      this.result = "0";
      return;
    }
    try {
      const value = evaluateExpression(expression, {
        ans: this.ans,
        memory: this.memory,
        angleMode: this.angleMode
      });
      if (!Number.isFinite(value)) {
        throw new Error("Invalid number");
      }
      const formatted = this.formatResult(value);
      this.result = formatted;
      this.ans = value;
      this.pushHistory(this.tokens, formatted);
    } catch (error) {
      this.result = "Error";
      this.setStatus("Math Error", 1500);
    }
  }

  formatResult(value) {
    if (!Number.isFinite(value)) {
      return "Error";
    }
    const absValue = Math.abs(value);
    if (absValue !== 0 && (absValue >= 1e10 || absValue < 1e-9)) {
      return value.toExponential(8);
    }
    const precise = Number.parseFloat(value.toPrecision(9));
    return `${precise}`;
  }

  getState() {
    const expression = this.tokens.join("");
    const cursorOffset = this.tokens.slice(0, this.cursor).join("").length;
    return {
      tokens: [...this.tokens],
      expression,
      cursorIndex: this.cursor,
      cursorOffset,
      result: this.result,
      angleMode: this.angleMode,
      status: this.statusMessage,
      shift: this.shiftActive,
      alpha: this.alphaActive
    };
  }
}

function evaluateExpression(expression, context) {
  const tokenizer = new Tokenizer(expression, context);
  const tokens = tokenizer.tokenize();
  const parser = new Parser(tokens);
  const rpn = parser.toRPN();
  const evaluator = new Evaluator(rpn, context);
  return evaluator.compute();
}

class Tokenizer {
  constructor(expression, context) {
    this.expression = expression;
    this.context = context;
    this.index = 0;
    this.length = expression.length;
    this.tokens = [];
    this.previousType = null;
  }

  tokenize() {
    while (this.index < this.length) {
      const rawChar = this.expression[this.index];
      const char = normalizeSymbol(rawChar);
      if (/\s/.test(char)) {
        this.index += 1;
        continue;
      }
      if (isDigit(char) || char === ".") {
        this.tokens.push({ type: "number", value: this.readNumber() });
        this.previousType = "number";
        continue;
      }
      if (isLetter(char)) {
        const identifier = this.readIdentifier();
        const constantFactory = CONSTANT_FACTORIES[identifier];
        if (constantFactory) {
          const value = constantFactory(this.context);
          this.tokens.push({ type: "number", value });
          this.previousType = "number";
        } else {
          const normalizedIdentifier = identifier.toLowerCase();
          if (!FUNCTION_NAMES.has(normalizedIdentifier)) {
            throw new Error(`Unknown function ${identifier}`);
          }
          this.tokens.push({ type: "function", value: normalizedIdentifier });
          this.previousType = "function";
        }
        continue;
      }
      if (char === "-" && this.shouldTreatAsUnary()) {
        this.tokens.push({ type: "number", value: 0 });
        this.tokens.push({ type: "operator", value: "-" });
        this.previousType = "operator";
        this.index += 1;
        continue;
      }
      if ("+-*/^".includes(char)) {
        this.tokens.push({ type: "operator", value: char });
        this.previousType = "operator";
        this.index += 1;
        continue;
      }
      if (char === "(") {
        this.tokens.push({ type: "leftParen", value: char });
        this.previousType = "leftParen";
        this.index += 1;
        continue;
      }
      if (char === ")") {
        this.tokens.push({ type: "rightParen", value: char });
        this.previousType = "rightParen";
        this.index += 1;
        continue;
      }
      if (char === ",") {
        this.tokens.push({ type: "comma", value: char });
        this.previousType = "comma";
        this.index += 1;
        continue;
      }
      if (char === "!") {
        this.tokens.push({ type: "operator", value: "!" });
        this.previousType = "operator";
        this.index += 1;
        continue;
      }
      throw new Error(`Unexpected character ${rawChar}`);
    }
    return this.tokens;
  }

  readNumber() {
    const start = this.index;
    while (this.index < this.length && /[0-9.]/.test(this.expression[this.index])) {
      this.index += 1;
    }
    if (this.index < this.length && (this.expression[this.index] === "E" || this.expression[this.index] === "e")) {
      this.index += 1;
      if (this.expression[this.index] === "+" || this.expression[this.index] === "-") {
        this.index += 1;
      }
      while (this.index < this.length && /[0-9]/.test(this.expression[this.index])) {
        this.index += 1;
      }
    }
    const slice = this.expression.slice(start, this.index);
    return Number(slice);
  }

  readIdentifier() {
    const start = this.index;
    while (this.index < this.length && isIdentifierChar(this.expression[this.index])) {
      this.index += 1;
    }
    const raw = this.expression.slice(start, this.index);
    return canonicalIdentifier(raw);
  }

  shouldTreatAsUnary() {
    return (
      this.previousType === null ||
      this.previousType === "operator" ||
      this.previousType === "leftParen" ||
      this.previousType === "comma"
    );
  }
}

class Parser {
  constructor(tokens) {
    this.tokens = tokens;
  }

  toRPN() {
    const output = [];
    const stack = [];
    for (const token of this.tokens) {
      switch (token.type) {
        case "number":
          output.push(token);
          break;
        case "function":
          stack.push(token);
          break;
        case "operator": {
          const op1 = operatorInfo(token.value);
          if (!op1) {
            throw new Error(`Unknown operator ${token.value}`);
          }
          while (stack.length) {
            const top = stack[stack.length - 1];
            if (top.type === "function") {
              output.push(stack.pop());
              continue;
            }
            if (top.type === "operator") {
              const op2 = operatorInfo(top.value);
              if (!op2) break;
              const shouldPop =
                (op1.associativity === "left" && op1.precedence <= op2.precedence) ||
                (op1.associativity === "right" && op1.precedence < op2.precedence);
              if (shouldPop) {
                output.push(stack.pop());
                continue;
              }
            }
            break;
          }
          stack.push({ type: "operator", value: token.value });
          break;
        }
        case "comma": {
          while (stack.length && stack[stack.length - 1].type !== "leftParen") {
            output.push(stack.pop());
          }
          break;
        }
        case "leftParen":
          stack.push(token);
          break;
        case "rightParen": {
          while (stack.length && stack[stack.length - 1].type !== "leftParen") {
            output.push(stack.pop());
          }
          if (!stack.length) {
            throw new Error("Mismatched parentheses");
          }
          stack.pop();
          if (stack.length && stack[stack.length - 1].type === "function") {
            output.push(stack.pop());
          }
          break;
        }
        default:
          throw new Error(`Unhandled token type ${token.type}`);
      }
    }
    while (stack.length) {
      const token = stack.pop();
      if (token.type === "leftParen" || token.type === "rightParen") {
        throw new Error("Mismatched parentheses");
      }
      output.push(token);
    }
    return output;
  }
}

class Evaluator {
  constructor(rpn, context) {
    this.rpn = rpn;
    this.context = context;
  }

  compute() {
    const stack = [];
    for (const token of this.rpn) {
      if (token.type === "number") {
        stack.push(token.value);
        continue;
      }
      if (token.type === "operator") {
        if (token.value === "!") {
          const operand = stack.pop();
          stack.push(factorial(operand));
          continue;
        }
        const b = stack.pop();
        const a = stack.pop();
        switch (token.value) {
          case "+":
            stack.push(a + b);
            break;
          case "-":
            stack.push(a - b);
            break;
          case "*":
            stack.push(a * b);
            break;
          case "/":
            stack.push(a / b);
            break;
          case "^":
            stack.push(Math.pow(a, b));
            break;
          default:
            throw new Error(`Unknown operator ${token.value}`);
        }
        continue;
      }
      if (token.type === "function") {
        const operand = stack.pop();
        stack.push(applyFunction(token.value, operand, this.context));
        continue;
      }
      throw new Error(`Unexpected token type ${token.type}`);
    }
    if (stack.length !== 1) {
      throw new Error("Invalid expression");
    }
    return stack[0];
  }
}

function operatorInfo(symbol) {
  switch (symbol) {
    case "+":
    case "-":
      return { precedence: 2, associativity: "left" };
    case "*":
    case "/":
      return { precedence: 3, associativity: "left" };
    case "^":
      return { precedence: 4, associativity: "right" };
    case "!":
      return { precedence: 5, associativity: "left" };
    default:
      return null;
  }
}

function applyFunction(name, operand, context) {
  switch (name) {
    case "sin":
      return Math.sin(applyAngle(operand, context.angleMode));
    case "cos":
      return Math.cos(applyAngle(operand, context.angleMode));
    case "tan":
      return Math.tan(applyAngle(operand, context.angleMode));
    case "asin":
      return revertAngle(Math.asin(operand), context.angleMode);
    case "acos":
      return revertAngle(Math.acos(operand), context.angleMode);
    case "atan":
      return revertAngle(Math.atan(operand), context.angleMode);
    case "ln":
      return Math.log(operand);
    case "log":
      return Math.log10(operand);
    case "sqrt":
      return Math.sqrt(operand);
    case "inv":
      return 1 / operand;
    default:
      throw new Error(`Unknown function ${name}`);
  }
}

function applyAngle(value, mode) {
  if (mode === "DEG") {
    return (value * Math.PI) / 180;
  }
  return value;
}

function revertAngle(value, mode) {
  if (mode === "DEG") {
    return (value * 180) / Math.PI;
  }
  return value;
}

function factorial(value) {
  if (value < 0) {
    throw new Error("Factorial negative");
  }
  if (!Number.isInteger(value)) {
    throw new Error("Factorial decimal");
  }
  let result = 1;
  for (let i = 2; i <= value; i += 1) {
    result *= i;
  }
  return result;
}

function normalizeSymbol(char) {
  switch (char) {
    case "×":
      return "*";
    case "÷":
      return "/";
    case "−":
      return "-";
    default:
      return char;
  }
}

function canonicalIdentifier(identifier) {
  const trimmed = identifier.trim();
  if (CONSTANT_FACTORIES[trimmed]) {
    return trimmed;
  }
  return trimmed.toLowerCase();
}

function isDigit(char) {
  return /[0-9]/.test(char);
}

function isLetter(char) {
  return /[A-Za-zπ]/.test(char);
}

function isIdentifierChar(char) {
  return /[A-Za-zπ]/.test(char);
}


const keypad = document.getElementById("keypad");
const canvas = document.getElementById("lcd");

const display = new Display(canvas);
const engine = new CalculatorEngine();
const buttons = new Map();

function createKeyElement(definition) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "keypad__key";
  button.dataset.keyId = definition.id;
  if (definition.color) {
    button.dataset.color = definition.color;
  }
  if (definition.width) {
    button.style.gridColumn = `span ${definition.width}`;
  }

  if (definition.secondary) {
    const secondary = document.createElement("span");
    secondary.className = "key__secondary";
    secondary.textContent = definition.secondary;
    button.appendChild(secondary);
  }

  const primary = document.createElement("span");
  primary.className = "key__primary";
  primary.textContent = definition.primary;
  button.appendChild(primary);

  if (definition.tertiary) {
    const tertiary = document.createElement("span");
    tertiary.className = "key__tertiary";
    tertiary.textContent = definition.tertiary;
    button.appendChild(tertiary);
  }

  button.addEventListener("pointerdown", (event) => {
    button.setPointerCapture?.(event.pointerId);
    button.classList.add("is-pressed");
  });

  const release = (event) => {
    if (event?.pointerId !== undefined) {
      button.releasePointerCapture?.(event.pointerId);
    }
    button.classList.remove("is-pressed");
  };
  button.addEventListener("pointerup", release);
  button.addEventListener("pointercancel", release);
  button.addEventListener("pointerleave", release);

  button.addEventListener("click", () => {
    handleAction(definition);
  });

  return button;
}

function renderKeypad() {
  KEY_ROWS.forEach((row) => {
    row.forEach((definition) => {
      const element = createKeyElement(definition);
      keypad.appendChild(element);
      buttons.set(definition.id, { definition, element });
    });
  });
}

function handleAction(definition) {
  switch (definition.action) {
    case "insert":
      engine.insertToken(definition.value);
      break;
    case "square":
      engine.applySquare();
      break;
    case "cube":
      engine.applyCube();
      break;
    case "factorial":
      engine.applyFactorial();
      break;
    case "toggleAngle":
      engine.toggleAngleMode();
      break;
    case "shift":
      engine.toggleShift();
      break;
    case "alpha":
      engine.toggleAlpha();
      break;
    case "delete":
      engine.deleteLeft();
      break;
    case "clear":
    case "ac":
      engine.clearExpression();
      break;
    case "equals":
      engine.evaluate();
      break;
    case "left":
      engine.moveCursorLeft();
      break;
    case "right":
      engine.moveCursorRight();
      break;
    case "up":
      engine.replay(-1);
      break;
    case "down":
      engine.replay(1);
      break;
    case "negate":
      engine.negate();
      break;
    case "store":
      engine.handleStore();
      break;
    case "calc":
      engine.setStatus("CALC stub", 1200);
      break;
    case "solve":
      engine.setStatus("SOLVE stub", 1200);
      break;
    case "mode":
      engine.setStatus("MODE stub", 1200);
      break;
    default:
      break;
  }
  refresh();
}

function refresh() {
  display.render(engine.getState());
}

function highlightKey(keyId) {
  const entry = buttons.get(keyId);
  if (!entry) return;
  entry.element.classList.add("is-pressed");
  handleAction(entry.definition);
}

function releaseKey(keyId) {
  const entry = buttons.get(keyId);
  if (!entry) return;
  entry.element.classList.remove("is-pressed");
}

document.addEventListener("keydown", (event) => {
  const keyId = KEYBOARD_MAP[event.key];
  if (!keyId) return;
  event.preventDefault();
  highlightKey(keyId);
});

document.addEventListener("keyup", (event) => {
  const keyId = KEYBOARD_MAP[event.key];
  if (!keyId) return;
  releaseKey(keyId);
});

renderKeypad();
refresh();

