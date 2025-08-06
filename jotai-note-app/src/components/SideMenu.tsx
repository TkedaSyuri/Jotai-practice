import {  useAtomValue } from "jotai"
import { notesAtom } from "../store"




function SideMenu() {
  const notes = useAtomValue(notesAtom)
  return (
    <div>
      
    </div>
  )
}

export default SideMenu