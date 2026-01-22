import React, { useState } from 'react'

const Folder = ({handleInsertNode , explorer }) => {
    //console.log(explorer)
    const [expand, setExpand] = useState(false)
    const [showInput, setShowInput] = useState({
      visible:false,
      isFolder:null
    })
    const handleNewFolderorFile = (e , isthisFolder)=>{
      e.stopPropagation()
      setExpand(true)
      setShowInput({
        visible:true,
        isFolder:isthisFolder
      })
      console.log(showInput)
    }
    const onAddFolder = (e)=>{
      if(e.keyCode == 13 && e.target.value){
        handleInsertNode(explorer.id, e.target.value, showInput.isFolder)
        setShowInput({...showInput, visible:false})
      }
    }
  if (explorer.isFolder)
  return (
    <div>
      
      <div className='folder' onClick={()=>setExpand(!expand)}>
        <span>📁{explorer.name}</span>
        <div>
          <button onClick={(e)=>handleNewFolderorFile(e,true)}>Folder *</button>
          <button onClick={(e)=>handleNewFolderorFile(e,false)}>File +</button>
        </div>
      </div>
      
      
      {expand && <div className='exp-items'>
        {
          showInput.visible && (
            <div className='inputContainer'> 
              <span>{showInput.isFolder ?"📁":"📃"}</span>
              <input onKeyDown={onAddFolder} onBlur={()=>setShowInput({...showInput,visible:false})} className='inputContainer_input' autoFocus/>
            </div>
          )
        }
        {explorer.items.map((exp)=>{
        return (
          <Folder handleInsertNode={handleInsertNode} key={exp.id} explorer={exp}/>
        )
      })}</div>}
    </div>
  )
  else{
    return <span className='file'>📃{explorer.name}</span>
  }
}

export default Folder
