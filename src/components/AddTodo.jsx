import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from '../features/todo/todoSlice'

function AddTodo() {
  const [input, setInput] = useState('')
  const dispatch = useDispatch()

  const addTodoHandler = (e) => {
    e.preventDefault()
    if (!input.trim()) return
    dispatch(addTodo(input))
    setInput('')
  }

  return (
    <form
      onSubmit={addTodoHandler}
      className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-12"
    >
      <input
        type="text"
        className="w-full sm:w-auto flex-1 bg-gray-800 rounded-lg border border-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-700 text-gray-100 py-3 px-4 text-base transition-all duration-200 outline-none"
        placeholder="Enter a new Todo..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button
        type="submit"
        className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-200 shadow-lg"
      >
        Add Todo
      </button>
    </form>
  )
}

export default AddTodo
