import { Reporter } from "../reporter"
import type { ClassDecl, Expr, FunctionDecl, Param, Program, Stmt } from "../syntax/ast"
import { lex } from "../syntax/lexer"
import { parse } from "../syntax/parser"
import type { Range } from "../syntax/tokens"
import { check } from "./check"
import type { Type } from "./types"
import { childrenOf } from "./walk"

/** 名前に付ける印。mutable は書き換えられる値（変数・引数・フィールド）、function は関数・メソッド。 */
export interface NameMark {
  /** UTF-16 オフセット（end は含まない） */
  readonly start: number
  readonly end: number
  readonly kind: "mutable" | "function"
}

type Binding = "mutable" | "fixed"
type Global = Binding | "function" | "class"
type Locals = ReadonlyMap<string, Binding>

interface Context {
  readonly globals: ReadonlyMap<string, Global>
  readonly classes: ReadonlyMap<string, ClassDecl>
  readonly types: ReadonlyMap<Expr, Type>
  readonly marks: NameMark[]
}

/**
 * 名前の宣言と使っている所のうち、書き換えられる値と、関数・メソッドの位置を返す。
 * 名前は、スコープに沿って解決する（同じ名前でも、別の関数の変数は別のもの）。
 * 書き方に間違いがあっても、読み取れた範囲で返す。
 */
export function nameMarks(source: string): readonly NameMark[] {
  try {
    const { program } = parse(lex(source).tokens, source)
    const types = check(program, new Reporter(source)).types
    return collectMarks(program, types)
  } catch {
    return []
  }
}

function collectMarks(program: Program, types: ReadonlyMap<Expr, Type>): readonly NameMark[] {
  const globals = new Map<string, Global>()
  const classes = new Map<string, ClassDecl>()
  for (const item of program.items) {
    if (item.kind === "var") globals.set(item.name, item.mutable ? "mutable" : "fixed")
    else if (item.kind === "function") globals.set(item.name, "function")
    else {
      globals.set(item.name, "class")
      classes.set(item.name, item)
    }
  }
  const ctx: Context = { globals, classes, types, marks: [] }
  for (const item of program.items) {
    if (item.kind === "var") {
      if (item.mutable) mark(ctx, item.nameRange, "mutable")
      walkExpr(item.init, new Map(), ctx)
    } else if (item.kind === "function") {
      walkFunction(item, ctx)
    } else {
      walkClass(item, ctx)
    }
  }
  return ctx.marks
}

function mark(ctx: Context, range: Range, kind: NameMark["kind"]): void {
  ctx.marks.push({ start: range.start, end: range.end, kind })
}

function walkClass(decl: ClassDecl, ctx: Context): void {
  for (const member of decl.members) {
    if (member.kind === "field") {
      mark(ctx, member.nameRange, "mutable")
      if (member.init !== undefined) walkExpr(member.init, new Map(), ctx)
    } else if (member.kind === "method") {
      walkFunction(member.fn, ctx)
    } else {
      walkCallable(member.params, member.body, ctx)
    }
  }
}

function walkFunction(fn: FunctionDecl, ctx: Context): void {
  mark(ctx, fn.nameRange, "function")
  walkCallable(fn.params, fn.body, ctx)
}

/** 引数は、関数の中で書き換えられる（コンパイラも代入を許す）ので、変数と同じ印にする */
function walkCallable(params: readonly Param[], body: readonly Stmt[], ctx: Context): void {
  const locals = new Map<string, Binding>(params.map((param) => [param.name, "mutable"]))
  params.forEach((param) => mark(ctx, param.nameRange, "mutable"))
  walkBlock(body, locals, ctx)
}

function walkBlock(stmts: readonly Stmt[], outer: Locals, ctx: Context): void {
  let locals = outer
  for (const stmt of stmts) locals = walkStmt(stmt, locals, ctx)
}

/** 文を調べ、次の文から見える名前の表を返す（宣言した名前は、同じブロックの後ろでだけ使える） */
function walkStmt(stmt: Stmt, locals: Locals, ctx: Context): Locals {
  switch (stmt.kind) {
    case "var":
      walkExpr(stmt.init, locals, ctx)
      if (stmt.mutable) mark(ctx, stmt.nameRange, "mutable")
      return new Map([...locals, [stmt.name, stmt.mutable ? "mutable" : "fixed"]])
    case "exprStmt":
      walkExpr(stmt.expr, locals, ctx)
      return locals
    case "assign":
      walkExpr(stmt.target, locals, ctx)
      walkExpr(stmt.value, locals, ctx)
      return locals
    case "if":
      for (const branch of stmt.branches) {
        walkExpr(branch.condition, locals, ctx)
        walkBlock(branch.body, locals, ctx)
      }
      if (stmt.otherwise !== undefined) walkBlock(stmt.otherwise, locals, ctx)
      return locals
    case "while":
      walkExpr(stmt.condition, locals, ctx)
      walkBlock(stmt.body, locals, ctx)
      return locals
    case "times":
      walkExpr(stmt.count, locals, ctx)
      walkBlock(stmt.body, new Map([...locals, [stmt.name, "fixed"]]), ctx)
      return locals
    case "foreach":
      walkExpr(stmt.iterable, locals, ctx)
      walkBlock(stmt.body, new Map([...locals, [stmt.name, "fixed"]]), ctx)
      return locals
    case "return":
      if (stmt.value !== undefined) walkExpr(stmt.value, locals, ctx)
      return locals
    default:
      return locals
  }
}

function walkExpr(expr: Expr, locals: Locals, ctx: Context): void {
  if (expr.kind === "ident") {
    const bound = locals.get(expr.name) ?? ctx.globals.get(expr.name)
    if (bound === "mutable") mark(ctx, expr.range, "mutable")
    else if (bound === "function") mark(ctx, expr.range, "function")
    return
  }
  if (expr.kind === "member") markMember(expr, ctx)
  childrenOf(expr).forEach((child) => walkExpr(child, locals, ctx))
}

/** `オブジェクト.名前` の名前が、そのクラスのフィールドかメソッドなら印を付ける（型は検査の結果から引く） */
function markMember(expr: Extract<Expr, { kind: "member" }>, ctx: Context): void {
  const type = ctx.types.get(expr.object)
  const decl = type === undefined ? undefined : ctx.classes.get(type.replace(/\?$/, ""))
  if (decl === undefined) return
  for (const member of decl.members) {
    if (member.kind === "field" && member.name === expr.name) mark(ctx, expr.nameRange, "mutable")
    else if (member.kind === "method" && member.fn.name === expr.name) mark(ctx, expr.nameRange, "function")
  }
}
