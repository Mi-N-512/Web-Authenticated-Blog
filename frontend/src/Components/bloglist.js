import { useEffect, useState } from "react";
import axios from "../api";

const BlogList = () => {
    const [blogs, setBlogs] = useState([])
    const [editBlog, setEditBlog] = useState(null)
    const [updateTitle, setUpdateTitle] = useState('')
    const [updateContent, setUpdateContent] = useState('')
    Array.isArray(blogs)

    // Get blogs.
    useEffect(() => {
        axios.get('/blogs')
            .then(response => {
                setBlogs(response.data)
            })
            .catch(error => {
                console.error('Failed to collect blogs.', error);
                alert("Something went wrong.");
            });
    }, [])

    // Delete blog.
    const handleDelete = async (id) => {
        try {
            const token = localStorage.getItem('token');
            await axios.delete(`/deleteblog/${id}`, { headers: { Authorization: `Bearer ${token}` } });
            setBlogs(blogs.filter(blog => blog._id !== id));
        }
        catch (error) {
            console.error('Failed to delete a blog.', error);
            alert("Something went wrong.");
        }
    }

    // Start editing blog.
    const handleEdit = (blog) => {
        setEditBlog(blog);
        setUpdateTitle(blog.title);
        setUpdateContent(blog.content);
    }

    // Cancel editing blog.
    const handleCancel = () => {
        setEditBlog(null);
        setUpdateTitle('');
        setUpdateContent('');
    }

    // Update blog.
    const handleUpdate = async (id) => {
        try {
            const token = localStorage.getItem('token');
            const response = await axios.put(`/updateblog/${id}`, {
                title: updateTitle,
                content: updateContent
            }, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });
            if (response.status === 200 || response.status === 201) {
                setBlogs(
                    blogs.map(
                        blog => blog._id === id ? {
                            ...blog, title: updateTitle, content: updateContent
                        } : blog
                    )
                );
                setEditBlog(null);
            }
        } catch (error) {
            console.error('Failed to update a blog.', error);
            alert("Something went wrong.");
        }
    }

    return (
        <div>
            {blogs.map(blog => (
                <div key={blog._id}>
                    {editBlog === blog ? (
                        <form onSubmit={(e) => {
                            e.preventDefault(); handleUpdate(blog._id);
                        }}>
                            <input type="text" value={updateTitle} onChange={(e) => setUpdateTitle(e.target.value)} />
                            <input type="text" value={updateContent} onChange={(e) => setUpdateContent(e.target.value)} />
                            <button type="submit">Update</button>
                            <button onClick={() => setEditBlog(null)}>Cancel</button>
                        </form>
                    ) : (
                        <div>
                            <h2>{blog.title}</h2>
                            <p>{blog.content}</p>
                            <button onClick={() => handleEdit(blog)}>Edit</button>
                            <button onClick={() => handleDelete(blog._id)}>Delete</button>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}

export default BlogList