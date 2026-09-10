import { useEffect, useState } from "react";
import axios from "../api";
import { useNavigate } from "react-router-dom";

const AddBlog = () => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const navigate = useNavigate();

    const handleAddBlog = (e) => {
        e.preventDefault();

        axios.post('/addblog', {
            title,
            content
        }
            , { headers: { 'Authorization': `Bearer ` + localStorage.getItem('token') } }
        )
            .then(response => {

                alert(response.data.result)
                navigate('/blogs')
            })
            .catch(error => {
                console.error('Signup error.', error)
                alert('Something went wrong.')
                navigate('/blogs')
            })
    }

    return (
        <form onSubmit={handleAddBlog}>
            <div>
                <label>Title:</label>
                <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>
            <div>
                <label>Content:</label>
                <input type="text" value={content} onChange={(e) => setContent(e.target.value)} />
            </div>
            <div>
                <button type="submit">Add Blog</button>
            </div>
        </form>
    )
}

export default AddBlog