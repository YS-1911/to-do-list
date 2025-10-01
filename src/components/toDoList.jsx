import React from 'react';
import All from './all';
import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { useEffect } from 'react';

/***************************
 * A component that displays a to do list
 * with the ability to add and remove items
 * and mark items as completed
 ***************************/
const ToDoList = () => {
    /***************************
     * List state to manage the to do list items
     ****************************/
    const [list, setList] = useState([])


    // Load data once on mount
    useEffect(() => {
        const savedList = localStorage.getItem("my-todo-list");
        if (savedList) {
            try {
                setList(JSON.parse(savedList));
            } catch (err) {
                console.error("❌ Error parsing localStorage data:", err);
                setList([]); // fallback to empty array
            }
        }
    }, []);


    // Save data only if list has items


    /*****************************
    * Filter state to manage the current filter (all, complete, uncomplete)
    * Default is 'all'
    ****************************/
    const [filter, setFilter] = useState('all')

    const filteredlist = list.filter((item) => {
        if (filter === 'all') {
            return true
        } if (filter === 'complete') {
            return item.complete
        } if (filter === 'uncomplete') {
            return !item.complete
        }
    })


    /***************************
     * Handles the add button click event by adding a new item to the list and resetting the input value
     **************************/
    const [inputValue, setInputValue] = useState('')
    function handleAddclick() {
        if (inputValue.trim() === '') return;
        const newlist = {
            id: uuidv4(),
            title: inputValue,
            desc: "",
            complete: false,
        }
        setList([...list, newlist])
        setInputValue('')
        localStorage.setItem("my-todo-list", JSON.stringify([...list, newlist]));
    }

    return (
        <div>
            <div className="h-screen  w-full flex items-center justify-center bg-gradient-to-b backdrop-blur-3xl from-blue-400 to-blue-200" >
                <div className="w-72   md:w-96 p-3 gap-3 h-auto flex flex-col items-center justify-center rounded-2xl backdrop-blur-3xl  bg-white/5 border-black border-[1px]">
                    <div className="w-full flex flex-col gap-1  ">
                        <h1 className='text-3xl text-center font-bold text-blue-900 '>To Do List</h1>
                        <hr className='w-full border-1 border-black' />
                    </div>
                    <div className="flex flex-row-reverse gap-4   px-4 py-2  items-center justify-center">
                        <button onClick={() => setFilter('all')} className='text-extrabold cursor-pointer bg-black text-white rounded-md px-2 py-1  hover:scale-105'>All</button>
                        <button onClick={() => setFilter('complete')} className='text-extrabold cursor-pointer bg-black text-white rounded-md px-2 py-1 hover:scale-105'>Complete</button>
                        <button onClick={() => setFilter('uncomplete')} className='text-extrabold cursor-pointer bg-black text-white rounded-md  px-2 py-1 hover:scale-105'>Uncomplete</button>
                    </div>
                    <div className=" w-full my-scroll  overflow-y-auto flex flex-col gap-2 max-h-96 px-2  ">
                        <All list={filteredlist} setList={setList} />
                    </div>
                    <div className="w-full flex flex-row-reverse gap-2" >
                        <input value={inputValue} onChange={(e) => setInputValue(e.target.value)} type="text" placeholder='Add a new item' className='w-full p-2 rounded-md border-1 border-black focus:outline-none ' />
                        <button onClick={handleAddclick} className='bg-black text-white px-4   rounded-xl cursor-pointer hover:scale-105 '>Add</button>
                    </div>
                    <hr className='w-full border border-gray-400' />
                    <div className="">
                        <p className='text-sm text-black text-center'>Made with ❤️ Yousssef mohamed</p>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default ToDoList;
