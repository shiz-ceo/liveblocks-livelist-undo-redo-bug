import { useMutation, useStorage, useUndo } from "@liveblocks/react";


export function CollaborativeApp() {
  const elements = useStorage((root) => root.elements);
  const addElement = useMutation(({ storage }, index: number, text: string) => {
    storage.get("elements").insert(text, index);
  }, []);

  const createInitialElements = useMutation(({ storage }) => {
    storage.get("elements").push("element-1")
    storage.get("elements").push("element-2")
    storage.get("elements").push("element-4")
    storage.get("elements").insert("element-3", 2)
  }, [])

  const moveThirdElement = useMutation(({ storage }) => {
    storage.get("elements").move(2, 0)
  }, [])

  const undo = useUndo();

  if (typeof elements === "undefined") return <>Loading</>

  return (
    <div className="container">
      <>
        <span> Actions </span>
        <button onClick={createInitialElements}>Create New Elements (Any client)</button>
        <button onClick={moveThirdElement}>Move third element (Client A)</button>
        <button onClick={() => {addElement(3, "element-5")}}>Insert element at third position (Client B)</button>
        <button onClick={undo}>Undo move operation (Client A)</button>
      </>
      <span> Render LiveList </span>
      <ul>
        {elements?.map(e => <li>{e}</li>)}
      </ul>
    </div>
  )
}