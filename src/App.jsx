import React,{useState} from 'react'
import explorer from './data/folderData'
import Folder from './components/Folder.jsx'
import useTraverseTree from './hooks/use-traverse-tree.jsx'
const App = () => {
  const [expolorerData, setExplorerData] = useState(explorer)
  const {insertNode} = useTraverseTree();
  const handleInsertNode = (folderId, item, isFolder) =>{
    const finalTree = insertNode(explorer,folderId, item, isFolder)
    setExplorerData({...finalTree})
  }
  console.log(expolorerData)
  return (
    <div>
      This is App
      <Folder handleInsertNode={handleInsertNode} explorer={expolorerData}/>
    </div>
  )
}

export default App
