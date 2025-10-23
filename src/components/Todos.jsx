import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeTodo, editTodo } from '../features/todo/todoSlice'

function Todos() {
  const todos = useSelector((state) => state.todos)
  const dispatch = useDispatch()

  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState("")
  const [currentId, setCurrentId] = useState(null)

  const handleEdit = (todo) => {
    setIsEditing(true)
    setCurrentId(todo.id)
    setEditText(todo.text)
  }

  const handleSave = () => {
    if (!editText.trim()) return
    dispatch(editTodo({ id: currentId, newText: editText }))
    setIsEditing(false)
    setEditText("")
    setCurrentId(null)
  }

  return (
    <div className="mt-8 max-w-2xl mx-auto px-4">
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
        Your Todos
      </h2>

      <ul className="space-y-4">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="flex flex-col sm:flex-row justify-between items-center bg-gray-900 text-gray-100 px-5 py-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-200"
          >
            {isEditing && currentId === todo.id ? (
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                className="flex-1 w-full bg-gray-800 text-gray-100 border border-gray-700 rounded-lg px-3 py-2 mb-3 sm:mb-0 focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            ) : (
              <span className="break-words w-full sm:w-auto">{todo.text}</span>
            )}

            <div className="flex items-center gap-2 mt-3 sm:mt-0">
              {isEditing && currentId === todo.id ? (
                <>
                  <button
                    onClick={handleSave}
                    className="bg-green-500 ml-2 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-all duration-200"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setIsEditing(false)}
                    className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-all duration-200"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => handleEdit(todo)}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-all duration-200"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => dispatch(removeTodo(todo.id))}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-all duration-200"
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Todos
