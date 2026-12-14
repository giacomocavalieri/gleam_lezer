import { styleTags, tags } from "@lezer/highlight";
import * as extra from "./extra_tags";

export const gleamHighlight = styleTags({
  "pub opaque erlang javascript type fn case todo panic as": tags.keyword,
  "DocComment ModuleComment": tags.docComment,
  "LineComment": tags.comment,
  "String": tags.string,
  "Integer": tags.integer,
  "Float": tags.float,

  "ModuleFunction/Identifier": tags.function(tags.name),
  "ParameterLabel/Identifier": tags.labelName,
  "Identifier": tags.name,
  "TypeIdentifier": tags.typeName,
  "FunctionName Called": tags.function,
  "Label": tags.labelName,

  "Discard": extra.discard,

  "ArithOp": tags.arithmeticOperator,
  "LogicOp": tags.logicOperator,
  "ConcatOp": tags.operator,
  "CompareOp": tags.compareOperator,

  "( )": tags.paren,
  "[ ]": tags.squareBracket,
  "{ }": tags.brace,
});
