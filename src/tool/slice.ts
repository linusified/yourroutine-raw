export type ObjectRef<Id extends string=string> = { id: Id }
export type ObjectRefDerived<Id extends string=string> = Record<string|number|symbol, unknown> & ObjectRef<Id>
export type NonObjectRefOf<T extends ObjectRef> = Omit<T, "id">
export function toObjectRef<Obj extends Record<string|number|symbol, unknown> & ObjectRef>(obj:Obj):ObjectRef<Obj["id"]>{
  return {id:obj.id}
}