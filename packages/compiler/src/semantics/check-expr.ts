import type { MethodSpec } from "./builtin-methods"
import { STRING_METHODS, builtinMembersHint } from "./builtin-methods"
import type { Reporter } from "../reporter"
import type { Expr } from "../syntax/ast"
import type { Range } from "../syntax/tokens"
import type { ClassInfo, Scope, Symbol } from "./scope"
import { BUILTIN_FUNCTIONS } from "./scope"
import { pathOf, union, whenFalse, whenTrue } from "./narrowing"
import { similarName } from "./similar-name"
import { EMPTY_ARRAY, NULL_TYPE, elementType, isArray, isAssignable, isClassType, isNullable, isNumeric, nonNull, typeLabel } from "./types"
import type { Type } from "./types"

type Node<K extends Expr["kind"]> = Extract<Expr, { kind: K }>

const ARITHMETIC: ReadonlySet<string> = new Set(["-", "*", "%"])
const ORDERING: ReadonlySet<string> = new Set(["<", "<=", ">", ">="])

/** 式の型を調べる。調べた型は types に記録する（Python 生成が使う）。 */
export class ExprChecker {
  readonly types = new Map<Expr, Type>()
  /** int の値を float の場所に入れる式（Python では float(...) への変換が要る） */
  readonly widened = new Set<Expr>()
  /** 0 以上と分かっている添字の式（Python では、負の数を検査しなくてよい） */
  readonly safeIndexes = new Set<Expr>()

  constructor(private readonly reporter: Reporter) {}

  /**
   * 値として使う式の型（値を返さない呼び出しは null になる）。
   * 空の配列 [] は、型が決まる場所（allowEmpty）でだけ使える。
   */
  valueType(expr: Expr, scope: Scope, allowEmpty = false): Type {
    const type = this.typeOf(expr, scope)
    if (type === EMPTY_ARRAY && !allowEmpty) {
      this.reporter.report("K0314", expr.range)
      return this.fail(expr)
    }
    return type
  }

  /** null かもしれない値は、このまま使えない（K0330）。使えるなら型をそのまま返す。 */
  nonNullType(expr: Expr, type: Type): Type {
    if (!isNullable(type)) return type
    this.reporter.report("K0330", expr.range, { type })
    return this.fail(expr)
  }

  /**
   * 値を expected の型の場所に入れられるか調べ、だめなら K0301 を出す。
   * 配列リテラルは要素ごとに調べるので、[1, 2] を float[] に入れられる。
   */
  checkAssignable(expr: Expr, scope: Scope, expected: Type): Type {
    const target = nonNull(expected)
    if (expected !== "error" && expr.kind === "array" && isArray(target)) {
      const element = elementType(target)
      const results = expr.elements.map((e) => this.checkAssignable(e, scope, element))
      const type = results.includes("error") ? "error" : expected
      this.types.set(expr, type)
      return type
    }
    const actual = this.valueType(expr, scope, true)
    if (expected !== "error" && actual !== "error" && !isAssignable(expected, actual)) {
      const callee = actual === NULL_TYPE && expr.kind === "call" ? calleeName(expr) : undefined
      this.reporter.report("K0301", expr.range, { expected, actual: typeLabel(actual), ...(callee === undefined ? {} : { callee }) })
      return this.fail(expr)
    }
    if (target === "float" && actual === "int") this.widened.add(expr)
    return actual
  }

  /** 画面に出せる値の型（配列は、要素が出せるものなら出せる。オブジェクトは出せない）。print・to_string・補間で使う。 */
  displayType(expr: Expr, scope: Scope): Type {
    const type = this.valueType(expr, scope)
    if (isDisplayable(type)) return type
    this.reporter.report("K0313", expr.range, { what: isArray(nonNull(type)) ? "オブジェクトの入った配列" : "オブジェクト" })
    return this.fail(expr)
  }

  typeOf(expr: Expr, scope: Scope): Type {
    const type = this.compute(expr, scope)
    this.types.set(expr, type)
    return type
  }

  private fail(expr: Expr): Type {
    this.types.set(expr, "error")
    return "error"
  }

  private compute(expr: Expr, scope: Scope): Type {
    switch (expr.kind) {
      case "int":
        return "int"
      case "float":
        return "float"
      case "string":
        return "string"
      case "bool":
        return "boolean"
      case "null":
        return NULL_TYPE
      case "template":
        for (const part of expr.parts) {
          if (part.kind === "expr") this.displayType(part.expr, scope)
        }
        return "string"
      case "ident":
        return this.identType(expr.name, expr, scope)
      case "paren":
        return this.typeOf(expr.inner, scope)
      case "unary":
        return this.unaryType(expr, scope)
      case "binary":
        return this.binaryType(expr, scope)
      case "array":
        return this.arrayType(expr, scope)
      case "index":
        return this.indexType(expr, scope)
      case "member": {
        const type = this.memberType(expr, scope)
        const path = pathOf(expr)
        return path !== undefined && scope.narrowed?.has(path) === true ? nonNull(type) : type
      }
      case "self":
        return this.selfType(expr, scope)
      case "new":
        return this.newType(expr, scope)
      case "call":
        return this.callType(expr, scope)
    }
  }

  private binaryType(expr: Node<"binary">, scope: Scope): Type {
    const left = this.valueType(expr.left, scope)
    // x != null and ... の右側では x は null でない（or なら x == null or ... の右側）
    const known = expr.op === "and" ? whenTrue(expr.left) : expr.op === "or" ? whenFalse(expr.left) : new Set<string>()
    const rightScope = known.size === 0 ? scope : { ...scope, narrowed: union(scope.narrowed ?? new Set(), known) }
    const right = this.valueType(expr.right, rightScope)
    return this.combine(expr.op, left, right, expr.left, expr.right, expr.range)
  }

  private selfType(expr: Expr, scope: Scope): Type {
    if (scope.cls !== undefined) return scope.cls.name
    this.reporter.report("K0404", expr.range)
    return "error"
  }

  private classOf(type: Type, scope: Scope): ClassInfo | undefined {
    const symbol = scope.globals.get(type)
    return symbol?.kind === "class" ? symbol.info : undefined
  }

  /** private のメンバは、同じクラスの中からだけ使える。 */
  private canAccess(access: "public" | "private", info: ClassInfo, scope: Scope): boolean {
    return access === "public" || scope.cls?.name === info.name
  }

  private newType(expr: Node<"new">, scope: Scope): Type {
    const symbol = scope.globals.get(expr.className)
    if (symbol?.kind !== "class") {
      expr.args.forEach((arg) => this.valueType(arg, scope, true))
      this.reporter.report("K0201", expr.classRange, { name: expr.className })
      return "error"
    }
    if (expr.range.start < symbol.info.start) {
      this.reporter.report("K0403", expr.classRange, { name: expr.className })
      return "error"
    }
    if (scope.visibleBefore !== undefined) {
      this.reporter.report("K0323", expr.range, { name: expr.className })
      return "error"
    }
    this.checkArgs(expr.className, expr.args, symbol.info.ctorParams, expr.range, scope)
    return expr.className
  }

  /** 引数の数と型を調べる（int は float の引数に渡せる）。 */
  private checkArgs(name: string, args: readonly Expr[], params: readonly Type[], range: Range, scope: Scope): void {
    if (args.length !== params.length) {
      args.forEach((arg) => this.valueType(arg, scope, true))
      this.reporter.report("K0305", range, { name, expected: String(params.length), actual: String(args.length) })
      return
    }
    args.forEach((arg, i) => this.checkAssignable(arg, scope, params[i] ?? "error"))
  }

  private identType(name: string, expr: Expr, scope: Scope): Type {
    const local = scope.locals.get(name)
    if (local !== undefined) return scope.narrowed?.has(name) === true ? nonNull(local.type) : local.type
    const global = scope.globals.get(name)
    if (global?.kind === "variable") {
      if (scope.visibleBefore !== undefined && global.order >= scope.visibleBefore) {
        this.reporter.report("K0203", expr.range, { name })
        return "error"
      }
      if (scope.visibleBefore !== undefined && global.mutable) {
        this.reporter.report("K0206", expr.range, { name })
        return "error"
      }
      return global.type
    }
    if (global?.kind === "function" || isBuiltin(name)) {
      this.reporter.report("K0309", expr.range, { name })
      return "error"
    }
    if (global?.kind === "class") {
      this.reporter.report("K0309", expr.range, { name, what: "クラス" })
      return "error"
    }
    this.reporter.report("K0201", expr.range, { name, suggestion: suggestionFor(name, scope) })
    return "error"
  }

  private unaryType(expr: Node<"unary">, scope: Scope): Type {
    const operand = this.nonNullType(expr.operand, this.valueType(expr.operand, scope))
    if (operand === "error") return "error"
    const ok = expr.op === "not" ? operand === "boolean" : isNumeric(operand)
    if (ok) return operand
    this.reporter.report("K0303", expr.range, { op: expr.op, left: operand })
    return "error"
  }

  /** 二項演算（複合代入の展開後も含む）の型。使えない組み合わせなら診断を出して "error"。 */
  combine(op: string, left: Type, right: Type, leftExpr: Expr, rightExpr: Expr, range: Range): Type {
    if (left === "error" || right === "error") return "error"
    if (op !== "==" && op !== "!=") {
      const l = this.nonNullType(leftExpr, left)
      const r = this.nonNullType(rightExpr, right)
      if (l === "error" || r === "error") return "error"
    }
    const result = binaryResult(op, left, right)
    if (result !== undefined) return result
    if (op === "+" && (left === "string") !== (right === "string")) {
      const [number, numberType] = left === "string" ? [rightExpr, right] : [leftExpr, left]
      if (isNumeric(numberType)) {
        this.reporter.report("K0302", number.range, { actual: numberType })
        return "error"
      }
    }
    this.reporter.report("K0303", range, { op, left: typeLabel(left), right: typeLabel(right) })
    return "error"
  }

  private arrayType(expr: Node<"array">, scope: Scope): Type {
    const types = expr.elements.map((element) => this.valueType(element, scope))
    if (types.includes("error")) return "error"
    // null が混ざっていれば、要素の型は T? にする
    const hasNull = types.includes(NULL_TYPE)
    const values = types.filter((type) => type !== NULL_TYPE)
    const [first] = values
    if (first === undefined) return types.length === 0 ? EMPTY_ARRAY : `${NULL_TYPE}[]`
    // int と float が混ざっていれば float の配列にする
    let common: Type = first
    for (const [i, type] of values.entries()) {
      if (type === common) continue
      if (isNumeric(type) && isNumeric(common)) {
        common = "float"
        continue
      }
      this.reporter.report("K0301", expr.elements[i]?.range ?? expr.range, { expected: common, actual: type })
      return "error"
    }
    return `${common}${hasNull && !isNullable(common) ? "?" : ""}[]`
  }

  private indexType(expr: Node<"index">, scope: Scope): Type {
    const base = this.nonNullType(expr.target, this.valueType(expr.target, scope))
    this.checkIndex(expr.index, scope)
    if (base === "error") return "error"
    if (base === "string") return "string"
    if (isArray(base)) return elementType(base)
    this.reporter.report("K0319", expr.target.range, { type: base })
    return "error"
  }

  /** 添字は int で、負の数のリテラルは書けない。位置の引数（remove_at）でも使う。 */
  checkIndex(index: Expr, scope: Scope, what = "添字"): void {
    const type = this.nonNullType(index, this.valueType(index, scope))
    if (type !== "error" && type !== "int") {
      this.reporter.report("K0306", index.range, { what, expected: "int", actual: type })
    } else if (index.kind === "unary" && index.op === "-" && index.operand.kind === "int") {
      this.reporter.report("K0315", index.range)
    }
    if (isNonNegative(index, scope, this.types)) this.safeIndexes.add(index)
  }

  /** .length（メソッドの呼び出しは callType が扱う）。 */
  private memberType(expr: Node<"member">, scope: Scope): Type {
    const base = this.nonNullType(expr.object, this.valueType(expr.object, scope))
    if (base === "error") return "error"
    if (expr.name === "length" && (base === "string" || isArray(base))) return "int"
    const info = this.classOf(base, scope)
    if (info === undefined) {
      this.reporter.report("K0317", expr.nameRange, { type: base, name: expr.name, hint: builtinMembersHint(base) })
      return "error"
    }
    return this.classFieldType(expr, info, scope)
  }

  private classFieldType(expr: Node<"member">, info: ClassInfo, scope: Scope): Type {
    const field = info.fields.get(expr.name)
    if (field === undefined) {
      if (info.methods.has(expr.name)) {
        this.reporter.report("K0309", expr.nameRange, { name: expr.name, what: "メソッド" })
      } else {
        this.reporter.report("K0317", expr.nameRange, { type: info.name, name: expr.name, hint: "フィールドとメソッドの名前を見直してください" })
      }
      return "error"
    }
    if (!this.canAccess(field.access, info, scope)) {
      this.reporter.report("K0401", expr.nameRange, { name: expr.name })
      return "error"
    }
    return field.type
  }

  private callType(expr: Node<"call">, scope: Scope): Type {
    const callee = expr.callee
    if (callee.kind === "member") return this.methodCall(expr, callee, scope)
    if (callee.kind !== "ident") {
      this.reporter.report("K0308", callee.range, { name: "この式" })
      return "error"
    }
    const name = callee.name
    const global = scope.globals.get(name)
    if (scope.locals.has(name) || global?.kind === "variable") {
      this.reporter.report("K0308", callee.range, { name })
      return "error"
    }
    if (name === "print" || name === "to_string") return this.builtinCall(name, expr, scope)
    if (BUILTIN_FUNCTIONS.has(name)) return this.convertCall(name, expr, scope)
    if (global?.kind === "function") return this.userCall(name, expr, global, scope)
    if (global?.kind === "class") {
      expr.args.forEach((arg) => this.valueType(arg, scope, true))
      this.reporter.report("K0309", callee.range, { name, what: "クラス" })
      return "error"
    }
    this.reporter.report("K0201", callee.range, { name, suggestion: suggestionFor(name, scope) })
    return "error"
  }

  /** 自分で作った関数の呼び出し。引数は型を確かめ、int は float の引数に渡せる。 */
  private userCall(
    name: string,
    expr: Node<"call">,
    fn: Extract<Symbol, { kind: "function" }>,
    scope: Scope,
  ): Type {
    if (name === "main") {
      this.reporter.report("K0205", expr.range)
      return "error"
    }
    if (scope.visibleBefore !== undefined) {
      this.reporter.report("K0323", expr.range, { name })
      return "error"
    }
    this.checkArgs(name, expr.args, fn.params, expr.range, scope)
    return fn.returnType
  }

  private builtinCall(name: "print" | "to_string", expr: Node<"call">, scope: Scope): Type {
    const argTypes = expr.args.map((arg) => this.displayType(arg, scope))
    if (expr.args.length !== 1) {
      this.reporter.report("K0305", expr.range, { name, expected: "1", actual: String(expr.args.length) })
      return "error"
    }
    if (argTypes[0] === "error") return "error"
    return name === "print" ? NULL_TYPE : "string"
  }

  private classMethodCall(expr: Node<"call">, callee: Node<"member">, info: ClassInfo, scope: Scope): Type {
    const method = info.methods.get(callee.name)
    if (method === undefined) {
      expr.args.forEach((arg) => this.valueType(arg, scope, true))
      const isField = info.fields.has(callee.name)
      if (isField) this.reporter.report("K0308", callee.nameRange, { name: callee.name })
      else this.reporter.report("K0317", callee.nameRange, { type: info.name, name: callee.name, hint: "フィールドとメソッドの名前を見直してください" })
      return "error"
    }
    if (!this.canAccess(method.access, info, scope)) {
      expr.args.forEach((arg) => this.valueType(arg, scope, true))
      this.reporter.report("K0401", callee.nameRange, { name: callee.name })
      return "error"
    }
    this.checkArgs(callee.name, expr.args, method.params, expr.range, scope)
    return method.returnType
  }

  /** input / to_int / to_float / div / random。 */
  private convertCall(name: string, expr: Node<"call">, scope: Scope): Type {
    const spec = FIXED_BUILTINS[name]
    if (spec === undefined) return "error"
    const actual = expr.args.map((arg) => this.nonNullType(arg, this.valueType(arg, scope)))
    if (expr.args.length !== spec.accepts.length) {
      this.reporter.report("K0305", expr.range, { name, expected: String(spec.accepts.length), actual: String(expr.args.length) })
      return spec.returns
    }
    spec.accepts.forEach((types, i) => {
      const type = actual[i] ?? "error"
      const arg = expr.args[i]
      if (type !== "error" && arg !== undefined && !types.includes(type)) {
        this.reporter.report("K0301", arg.range, { expected: types.join(" か "), actual: typeLabel(type) })
      }
    })
    return spec.returns
  }

  /** 引数の数と型が決まっている組み込みのメソッド（string のメソッド、配列の contains / join）。 */
  private fixedMethodCall(expr: Node<"call">, callee: Node<"member">, spec: MethodSpec, scope: Scope): Type {
    if (expr.args.length !== spec.params.length) {
      expr.args.forEach((a) => this.valueType(a, scope, true))
      this.reporter.report("K0305", expr.range, { name: callee.name, expected: String(spec.params.length), actual: String(expr.args.length) })
      return spec.returns
    }
    expr.args.forEach((arg, i) => this.checkAssignable(arg, scope, spec.params[i] ?? "error"))
    return spec.returns
  }

  /** a.push(x) と a.remove_at(i)。 */
  private methodCall(expr: Node<"call">, callee: Node<"member">, scope: Scope): Type {
    const base = this.nonNullType(callee.object, this.valueType(callee.object, scope))
    if (base === "error") {
      expr.args.forEach((arg) => this.valueType(arg, scope, true))
      return "error"
    }
    const info = this.classOf(base, scope)
    if (info !== undefined) return this.classMethodCall(expr, callee, info, scope)
    const method = callee.name
    if (base === "string" && STRING_METHODS[method] !== undefined) return this.fixedMethodCall(expr, callee, STRING_METHODS[method], scope)
    if (isArray(base) && method === "contains") return this.fixedMethodCall(expr, callee, { params: [elementType(base)], returns: "boolean", python: () => "" }, scope)
    if (base === "string[]" && method === "join") return this.fixedMethodCall(expr, callee, { params: ["string"], returns: "string", python: () => "" }, scope)
    if (!isArray(base) || (method !== "push" && method !== "remove_at")) {
      this.reporter.report("K0317", callee.nameRange, { type: base, name: method, hint: builtinMembersHint(base) })
      return "error"
    }
    const [arg] = expr.args
    if (arg === undefined || expr.args.length !== 1) {
      expr.args.forEach((a) => this.valueType(a, scope, true))
      this.reporter.report("K0305", expr.range, { name: method, expected: "1", actual: String(expr.args.length) })
      return "error"
    }
    if (method === "remove_at") {
      this.checkIndex(arg, scope, "位置")
      return NULL_TYPE
    }
    this.checkAssignable(arg, scope, elementType(base))
    return NULL_TYPE
  }
}

function isBuiltin(name: string): boolean {
  return BUILTIN_FUNCTIONS.has(name)
}

/** 引数が決まっている組み込み関数。accepts は各引数で受け付ける型（どれか 1 つ）。 */
const FIXED_BUILTINS: Readonly<Record<string, { accepts: readonly (readonly Type[])[]; returns: Type }>> = {
  input: { accepts: [], returns: "string" },
  to_int: { accepts: [["string", "float", "int"]], returns: "int" },
  to_float: { accepts: [["string", "int", "float"]], returns: "float" },
  div: { accepts: [["int"], ["int"]], returns: "int" },
  random: { accepts: [["int"], ["int"]], returns: "int" },
}

/** 画面に出せる型か。配列は、中身をたどって、オブジェクトが入っていなければ出せる。 */
function isDisplayable(type: Type): boolean {
  const base = nonNull(type)
  if (isArray(base)) return isDisplayable(elementType(base))
  return !isClassType(base)
}

/** 値が 0 以上だと、式の形だけから言えるか。言えない添字は、実行時に負の数を検査する。 */
function isNonNegative(expr: Expr, scope: Scope, types: ReadonlyMap<Expr, Type>): boolean {
  switch (expr.kind) {
    case "int":
      return true
    case "ident":
      return scope.locals.get(expr.name)?.nonNegative === true
    case "paren":
      return isNonNegative(expr.inner, scope, types)
    case "member": {
      // 配列・文字列の length だけ（クラスのフィールドの length は負になりうる）
      const type = types.get(expr.object)
      return expr.name === "length" && type !== undefined && (type === "string" || isArray(type))
    }
    case "binary":
      if (expr.op === "+" || expr.op === "*") return isNonNegative(expr.left, scope, types) && isNonNegative(expr.right, scope, types)
      // 正の数で割った余りは、Python では 0 以上になる
      return expr.op === "%" && expr.right.kind === "int" && expr.right.text !== "0"
    default:
      return false
  }
}

function calleeName(expr: Extract<Expr, { kind: "call" }>): string {
  return expr.callee.kind === "ident" || expr.callee.kind === "member" ? expr.callee.name : "この関数"
}

/** 二項演算の結果の型。その組み合わせが使えなければ undefined。 */
function binaryResult(op: string, left: Type, right: Type): Type | undefined {
  const bothNumeric = isNumeric(left) && isNumeric(right)
  const widest: Type = left === "float" || right === "float" ? "float" : "int"
  if (op === "and" || op === "or") return left === "boolean" && right === "boolean" ? "boolean" : undefined
  if (op === "==" || op === "!=") return equalityResult(left, right)
  if (ORDERING.has(op)) return bothNumeric || (left === "string" && right === "string") ? "boolean" : undefined
  if (op === "+") return left === "string" && right === "string" ? "string" : bothNumeric ? widest : undefined
  if (op === "/") return bothNumeric ? "float" : undefined
  if (ARITHMETIC.has(op)) return bothNumeric ? widest : undefined
  return undefined
}

/** == と != の結果。null とは T? の値としか比べられない。T? と T は T どうしとして比べる。 */
function equalityResult(left: Type, right: Type): Type | undefined {
  if (left === NULL_TYPE || right === NULL_TYPE) {
    const other = left === NULL_TYPE ? right : left
    return other === NULL_TYPE || isNullable(other) ? "boolean" : undefined
  }
  const [l, r] = [nonNull(left), nonNull(right)]
  return (isNumeric(l) && isNumeric(r)) || l === r ? "boolean" : undefined
}

/** 見つからない名前に、綴りが近い、使える名前（ローカル・トップレベル・組み込み関数）を探す。 */
function suggestionFor(name: string, scope: Scope): string {
  return similarName(name, [...scope.locals.keys(), ...scope.globals.keys(), ...BUILTIN_FUNCTIONS]) ?? ""
}
