import React, { useEffect, useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

function Home() {
    const [todos, setTodos] = useState([]);
    const [error, setError] = useState(true);
    const [loading, setLoading] = useState(true);
    const [newTodo, setNewTodo] = useState("");

  const navigateTo = useNavigate();
    // run on page reload 
    useEffect(() => {

        const fetchTodo = async () => {
            try {
                const response = await axios.get(import.meta.env.VITE_FETCH, { withCredentials: true, headers: { "Content-Type": "application/json", }, });
                // console.log(response.data.allTodos);
                setTodos(response.data.allTodos);
                setError(null);
            } catch (error) {
                setError("Failed to fetch todos");
            } finally {
                setLoading(false);
            }


        }

        fetchTodo();
    }, []); // [] empty bracket means it runs only once at the time of page reloads

    const createTodo = async () => {
        if (!newTodo) return
        try {

            const response = await axios.post(import.meta.env.VITE_CREATE, { text: newTodo }, { withCredentials: true })
            // console.log(response);
            setTodos([...todos, response.data.todo]); // update todo here so no need to trigger use effect
            setNewTodo("");
        } catch (error) {
            setError("Failed to create Todo");
        }

    }

    const updateTodo = async (id) => {
        const todo = todos.find(t => t._id === id);
        try {

            const response = await axios.put(`${import.meta.env.VITE_UPDATE}/${id}`, { ...todo, completed: !JSON.parse(todo.completed), }, { withCredentials: true, });
            setTodos(todos.map((t) => (t._id === id ? response.data.todo : t))); // update todo here so no need to trigger use effect
            // console.log(response.data);


        } catch (error) {
            setError("Failed to find Todo status");
        }

    }

    const deleteTodo = async (id) => {
        const todo = todos.find(t => t._id === id);
        try {
            await axios.delete(`${import.meta.env.VITE_DELETE}/${id}`, { withCredentials: true, });
            setTodos(todos.filter(t => t._id !== id)); // update todo here so no need to trigger use effect


        } catch (error) {
            setError("Failed to delete Todo");
        }

    }

    const logout = async () => {
        try {
            await axios.get(import.meta.env.VITE_LOGOUT, {withCredentials:true});
            toast.success("user logged out successfully");
            localStorage.removeItem('jwt');
            navigateTo('/login');
        } catch (error) {
            toast.error("Error while logging out")
        }
    }
    const remainingTodo = todos.filter((t) => !JSON.parse(t.completed)).length;
    return (
        <div className="my-10 bg-gray-100 max-w-lg lg:max-w-xl rounded-lg shadow-lg mx-8 sm:mx-auto p-6">
            <h1 className='text-2xl font-bold text-center'>Todo App</h1>

            <div className="flex mb-4">
                <input type="text" value={newTodo} onChange={(e) => setNewTodo(e.target.value)} className="grow p-2 border rounded-l-md focus:outline-none" placeholder="Add a new Todo" />
                <button type="submit" onClick={createTodo} className="bg-blue-600 border rounded-r-md text-white py-2 px-4 hover:bg-blue-900 duration-200">Submit</button>
            </div>
            {
                loading ? (<div className='text-center justify-center'><span className='text-gray-500'>Loading...</span></div>) : error ? (<div className='text-center text-red-600 font-semibold'>{error}</div>) : (

                    <ul className='space-y-2'>
                        {/* <li className='flex items-center justify-between p-3 bg-gray-100 rounded-md'>
                    <div className='flex items-center '>
                        <input type="checkbox" className='mr-2' />
                        <span className='text-gray-500'>Hello</span>
                    </div>
                    <button className='text-red-500 hover:text-red-800 duration-200'>Delete</button>
                </li> */}
                        {
                            todos.map((todo, index) => (
                                <li key={todo._id} className='flex items-center justify-between p-3 bg-gray-100 rounded-md'>
                                    <div className='flex items-center '>
                                        <input type="checkbox" checked={JSON.parse(todo.completed)} onChange={() => updateTodo(todo._id)} className='mr-2' />
                                        <span className={`font-semibold ${JSON.parse(todo.completed) ? "line-through text-gray-500 " : " text-gray-800"} `}>{todo.text}</span>
                                    </div>
                                    <button className='text-red-500 hover:text-red-800 duration-200' onClick={() => deleteTodo(todo._id)}>Delete</button>
                                </li>
                            ))
                        }
                    </ul>
                )
            }

            <p className='mt-4 text-sm text-center text-gray-700'>{remainingTodo} remaining todos</p>
            <button
                onClick={ () => logout()}
                className='mt-6 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-800 duration-300 mx-auto block'
            >
                Logout
            </button>

        </div>
    )
}

export default Home