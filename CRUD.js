import { useState } from "react";

function CRUD(){
    const [items, setItems]=useState();
    const[ newItem, setNewItem]=useState('');
    const[editingIndex, setEditingIndex]=useState();
    const[editingValue, setEditingValue]=useState('');

    const addItem=()=>{
        if(newItem.trim() !==''){
            setItems([items,newItem]);
            setNewItem('');
        }
    };

    const updateItem=(index)=>{
        const updateItem=[items];
        updateItem[index]=editingValue;
        setItems(updateItem);
        setEditingIndex(null);
        setEditingValue('');
    };

    const deleteItem=(index)=>{
        const filteredItem=items.filter((_,i)=> i !==index);
        setItems(filteredItem);

    };

    return(
        <div style = {{padding:'20px'}}>
        <h2> React CRUD Example </h2>
        <input
        type="text"
        placeholder="Enter new Items"
        value={newItem}
        onChange={(e)=>setNewItem(e.target.value)}
        />
        <button onClick={addItem}>Add</button>
     <ul>
        {items.map((items,index)=>(
            <li key={index}>
                {editingIndex===index?(
                    <>
                    <input
                    type="text"
                    value={editingValue}
                    onChange={(e)=>setEditingValue(e.target.value)}
                    />
                    <button onClick={()=>updateItem(index)}>Save</button>
                    </>
                ):(
                    <>
                    {items}
                    <button onClick={()=>{setEditingIndex(index);
                        setEditingValue(items);
                    }}>Edit</button>
                 <button onClick={()=>deleteItem(index)}>delete</button>
</>
)};
</li>
))}
</ul>

        </div>
    );

    }


export default CRUD;