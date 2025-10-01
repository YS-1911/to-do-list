import React from 'react';
import { Button, Dialog, DialogPanel, DialogTitle } from '@headlessui/react'
import { useState } from 'react'



const All = ({ list, setList }) => {

    /*********************************** 
    => Toggles the complete state of a to do list item
    ************************************/
    function toggleComplete(id) {
        setList(list.map(item =>
            item.id === id
                ? { ...item, complete: !item.complete }
                : item
        ));
        localStorage.setItem("my-todo-list", JSON.stringify(list.map(item =>
            item.id === id
                ? { ...item, complete: !item.complete }
                : item
        )));
    }


    /*********************************** 
     * Deletes a to do list item
     * id - the id of the item to delete
     ************************************/
    function deleteItem(id) {
        setList(list.filter(item => item.id !== id));
        localStorage.setItem("my-todo-list", JSON.stringify(list.filter(item => item.id !== id)));
    }

    /***********************************
     * Dialog state to manage the open/close state of the dialog
     * Default is false (closed)
     * ***********************************/
    let [isOpen, setIsOpen] = useState(false)
    let [editId, setEditId] = useState(null)   // عشان نعرف بنعدل أنهي item
    let [editTitle, setEditTitle] = useState("")
    let [editDesc, setEditDesc] = useState("")

    function open(item) {
        setEditId(item.id)
        setEditTitle(item.title)
        setEditDesc(item.desc)
        setIsOpen(true)
    }

    function close() {
        setIsOpen(false)
        setEditId(null)
    }

    function saveChanges() {
        setList(list.map(item =>
            item.id === editId
                ? { ...item, title: editTitle, desc: editDesc }
                : item
        ));
        close()
        localStorage.setItem("my-todo-list", JSON.stringify(list.map(item =>
            item.id === editId
                ? { ...item, title: editTitle, desc: editDesc }
                : item
        )));
    }

    return (
        <>
            {
                list.map((item) => {
                    return (
                        <div key={item.id} className="w-full p-2  bg-blue-600 rounded-xl flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <button onClick={() => deleteItem(item.id)} className=''>
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 text-white hover:scale-110 cursor-pointer border-2 border-red-600 rounded-full p-1">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                                    </svg>
                                </button>
                                <button className='' onClick={() => open(item)} >
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 text-white hover:scale-110 border-2 border-blue-900 rounded-full p-1 cursor-pointer">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                                    </svg>
                                </button>

                                <button onClick={() => toggleComplete(item.id)} className=''>
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`size-6  text-white hover:scale-110 cursor-pointer border-2 border-white rounded-full p-1 ${item.complete ? 'bg-green-600' : ''}`}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                                    </svg>
                                </button>
                            </div>
                            <div className="flex flex-col gap-2 ">
                                <h2 className='text-xl text-end font-medium text-white '>  <span className='text-red-600'>*</span> {item.title} </h2>
                                <p className='text-sm text-end text-white'>  {item.desc}  </p>
                            </div>
                        </div>

                    )
                })
            }

            {/* dialog */}
            <Dialog open={isOpen} as="div" className="relative z-10 focus:outline-none" onClose={close} __demoMode>
                <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
                    <div className="flex min-h-full items-center justify-center p-4">
                        <DialogPanel
                            transition
                            className="w-full max-w-md rounded-xl bg-white/5 p-6 backdrop-blur-3xl duration-300 ease-out data-closed:transform-[scale(95%)] data-closed:opacity-0"
                        >
                            <DialogTitle as="h3" className="text-base/7 font-medium text-white">
                                edit item
                            </DialogTitle>
                            <input type="text" className='mt-4 w-full rounded-md bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/50 focus:bg-white/10' value={editTitle}
                                onChange={(e) => setEditTitle(e.target.value)} />
                            <div className="mt-4">
                                <Button
                                    className="inline-flex items-center gap-2 rounded-md bg-gray-700 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-inner shadow-white/10 focus:not-data-focus:outline-none data-focus:outline data-focus:outline-white data-hover:bg-gray-600 data-open:bg-gray-700"
                                    onClick={close}
                                >
                                    close
                                </Button>
                                <Button
                                    className=" mx-2 inline-flex items-center gap-2 rounded-md bg-gray-700 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-inner shadow-white/10 focus:not-data-focus:outline-none data-focus:outline data-focus:outline-white data-hover:bg-gray-600 data-open:bg-gray-700"
                                    onClick={saveChanges}
                                >
                                    save changes
                                </Button>
                            </div>
                        </DialogPanel>
                    </div>
                </div>
            </Dialog>

        </>
    );
}

export default All;




