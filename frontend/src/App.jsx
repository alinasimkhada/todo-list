
import { useEffect, useState } from 'react';
import api, { setAuthToken } from './services/api';

function App() {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState('');

    const [isLogin, setIsLogin] = useState(true);
    const [loading, setLoading] = useState(false);
    const [tasksLoading, setTasksLoading] = useState(false);
    const [notification, setNotification] = useState('');

    const [tasks, setTasks] = useState([]);
    const [editingTask, setEditingTask] = useState(null);

    const [authForm, setAuthForm] = useState({
        name: '',
        email: '',
        password: ''
    });

    const [taskForm, setTaskForm] = useState({
        title: '',
        description: '',
        dueDate: ''
    });

    const showNotification = (message) => {
        setNotification(message);
    };

    const handleAuthChange = (e) => {
        setAuthForm({
            ...authForm,
            [e.target.name]: e.target.value
        });
    };

    // Handle signup and login
    const handleAuthSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setNotification('');

        try {
            const endpoint = isLogin ? '/auth/login' : '/auth/signup';
            const response = await api.post(endpoint, authForm);

            if (isLogin) {
                const { token: newToken, user: userData } = response.data;

                setAuthToken(newToken);
                setToken(newToken);
                setUser(userData);

                showNotification('Login successful!');
            } else {
                showNotification(
                    'Account created successfully. Please log in.'
                );

                setIsLogin(true);
                setAuthForm({
                    name: '',
                    email: authForm.email,
                    password: ''
                });
            }
        } catch (error) {
            showNotification(
                error.response?.data?.message ||
                'Something went wrong. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    // Fetch tasks belonging to the logged-in user
    const fetchTasks = async () => {
        setTasksLoading(true);

        try {
            const response = await api.get('/tasks');
            setTasks(response.data);
        } catch (error) {
            showNotification(
                error.response?.data?.message ||
                'Unable to load tasks.'
            );
        } finally {
            setTasksLoading(false);
        }
    };

    useEffect(() => {
        if (token && user) {
            fetchTasks();
        }
    }, [token, user]);

    const handleTaskChange = (e) => {
        setTaskForm({
            ...taskForm,
            [e.target.name]: e.target.value
        });
    };

    // Create or update a task
    const handleTaskSubmit = async (e) => {
        e.preventDefault();

        if (!taskForm.title.trim()) {
            showNotification('Please enter a task title.');
            return;
        }

        setLoading(true);

        const taskData = {
            ...taskForm,
            title: taskForm.title.trim()
        };

        if (!taskData.dueDate) {
            delete taskData.dueDate;
        }

        try {
            if (editingTask) {
                const response = await api.put(
                    `/tasks/${editingTask._id}`,
                    taskData
                );

                setTasks((previousTasks) =>
                    previousTasks.map((task) =>
                        task._id === editingTask._id
                            ? response.data.task
                            : task
                    )
                );

                showNotification('Task updated successfully!');
            } else {
                const response = await api.post('/tasks', taskData);

                setTasks((previousTasks) => [
                    response.data.task,
                    ...previousTasks
                ]);

                showNotification('Task created successfully!');
            }

            setTaskForm({
                title: '',
                description: '',
                dueDate: ''
            });

            setEditingTask(null);
        } catch (error) {
            showNotification(
                error.response?.data?.message ||
                'Unable to save task.'
            );
        } finally {
            setLoading(false);
        }
    };

    // Select a task for editing
    const handleEdit = (task) => {
        setEditingTask(task);

        setTaskForm({
            title: task.title,
            description: task.description || '',
            dueDate: task.dueDate
                ? task.dueDate.slice(0, 10)
                : ''
        });

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    // Mark a task as completed or pending using PATCH
    const handleToggleComplete = async (task) => {
        try {
            const response = await api.patch(
                `/tasks/${task._id}`,
                {
                    isCompleted: !task.isCompleted
                }
            );

            setTasks((previousTasks) =>
                previousTasks.map((item) =>
                    item._id === task._id
                        ? response.data.task
                        : item
                )
            );

            showNotification('Task status updated!');
        } catch (error) {
            showNotification(
                error.response?.data?.message ||
                'Unable to update task status.'
            );
        }
    };

    // Delete a task after server confirmation
    const handleDelete = async (taskId) => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this task?'
        );

        if (!confirmed) return;

        try {
            await api.delete(`/tasks/${taskId}`);

            setTasks((previousTasks) =>
                previousTasks.filter((task) => task._id !== taskId)
            );

            showNotification('Task deleted successfully!');
        } catch (error) {
            showNotification(
                error.response?.data?.message ||
                'Unable to delete task.'
            );
        }
    };

    const cancelEdit = () => {
        setEditingTask(null);

        setTaskForm({
            title: '',
            description: '',
            dueDate: ''
        });
    };

    // Logout
    const handleLogout = () => {
        setAuthToken(null);
        setToken('');
        setUser(null);
        setTasks([]);
        setEditingTask(null);

        setIsLogin(true);

        setAuthForm({
            name: '',
            email: '',
            password: ''
        });

        showNotification('You have logged out successfully.');
    };

    const completedTasks = tasks.filter(
        (task) => task.isCompleted
    ).length;

    const pendingTasks = tasks.length - completedTasks;

    // Login and signup screen
    if (!token || !user) {
        return (
            <div className="app">
                <header className="header">
                    <h1>TaskFlow</h1>
                    <p>Organize your day, one task at a time.</p>
                </header>

                <main className="auth-container">
                    <div className="auth-card">
                        <h2>
                            {isLogin ? 'Welcome Back!' : 'Create Account'}
                        </h2>

                        <p>
                            {isLogin
                                ? 'Log in to manage your tasks.'
                                : 'Sign up to get started.'}
                        </p>

                        {notification && (
                            <div className="notification">
                                {notification}
                            </div>
                        )}

                        <form onSubmit={handleAuthSubmit}>
                            {!isLogin && (
                                <label>
                                    Full Name
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Enter your name"
                                        value={authForm.name}
                                        onChange={handleAuthChange}
                                        required
                                    />
                                </label>
                            )}

                            <label>
                                Email Address
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    value={authForm.email}
                                    onChange={handleAuthChange}
                                    required
                                />
                            </label>

                            <label>
                                Password
                                <input
                                    type="password"
                                    name="password"
                                    placeholder="Enter your password"
                                    value={authForm.password}
                                    onChange={handleAuthChange}
                                    minLength="6"
                                    required
                                />
                            </label>

                            <button type="submit" disabled={loading}>
                                {loading
                                    ? 'Please wait...'
                                    : isLogin
                                        ? 'Log In'
                                        : 'Sign Up'}
                            </button>
                        </form>

                        <p className="switch-text">
                            {isLogin
                                ? "Don't have an account?"
                                : 'Already have an account?'}

                            <button
                                type="button"
                                className="switch-button"
                                onClick={() => {
                                    setIsLogin(!isLogin);
                                    setNotification('');
                                }}
                            >
                                {isLogin ? 'Sign Up' : 'Log In'}
                            </button>
                        </p>
                    </div>
                </main>

                <footer>
                    <p>© 2026 TaskFlow. All rights reserved.</p>
                </footer>
            </div>
        );
    }

    // Protected task dashboard
    return (
        <div className="dashboard">
            <header className="dashboard-header">
                <div>
                    <h1>TaskFlow</h1>
                    <p>Your personal task manager</p>
                </div>

                <div className="user-info">
                    <span>Welcome, {user.name}</span>
                    <button onClick={handleLogout}>
                        Log Out
                    </button>
                </div>
            </header>

            <main className="dashboard-content">
                {notification && (
                    <div className="notification">
                        {notification}
                    </div>
                )}

                <section className="welcome-section">
                    <h2>My Dashboard</h2>
                    <p>Keep track of your daily tasks and progress.</p>
                </section>

                <section className="stats-container">
                    <div className="stat-card">
                        <h3>{tasks.length}</h3>
                        <p>Total Tasks</p>
                    </div>

                    <div className="stat-card">
                        <h3>{pendingTasks}</h3>
                        <p>Pending Tasks</p>
                    </div>

                    <div className="stat-card">
                        <h3>{completedTasks}</h3>
                        <p>Completed Tasks</p>
                    </div>
                </section>

                <section className="task-form-section">
                    <h2>
                        {editingTask ? 'Edit Task' : 'Add a New Task'}
                    </h2>

                    <form onSubmit={handleTaskSubmit}>
                        <label>
                            Task Title
                            <input
                                type="text"
                                name="title"
                                placeholder="Enter task title"
                                value={taskForm.title}
                                onChange={handleTaskChange}
                                maxLength="100"
                                required
                            />
                        </label>

                        <label>
                            Description
                            <textarea
                                name="description"
                                placeholder="Enter task description"
                                value={taskForm.description}
                                onChange={handleTaskChange}
                            />
                        </label>

                        <label>
                            Due Date
                            <input
                                type="date"
                                name="dueDate"
                                value={taskForm.dueDate}
                                onChange={handleTaskChange}
                            />
                        </label>

                        <div className="form-actions">
                            <button type="submit" disabled={loading}>
                                {loading
                                    ? 'Saving...'
                                    : editingTask
                                        ? 'Update Task'
                                        : 'Add Task'}
                            </button>

                            {editingTask && (
                                <button
                                    type="button"
                                    className="cancel-button"
                                    onClick={cancelEdit}
                                >
                                    Cancel
                                </button>
                            )}
                        </div>
                    </form>
                </section>

                <section className="tasks-section">
                    <h2>My Tasks</h2>

                    {tasksLoading ? (
                        <div className="task-list">
                            {[1, 2, 3].map((item) => (
                                <div
                                    className="task-card skeleton-card"
                                    key={item}
                                >
                                    <div className="skeleton skeleton-title"></div>
                                    <div className="skeleton skeleton-description"></div>
                                    <div className="skeleton skeleton-button"></div>
                                </div>
                            ))}
                        </div>
                    ) : tasks.length === 0 ? (
                        <p className="empty-message">
                            No tasks yet. Add your first task above!
                        </p>
                    ) : (
                        <div className="task-list">
                            {tasks.map((task) => (
                                <article
                                    className={`task-card ${
                                        task.isCompleted ? 'completed' : ''
                                    }`}
                                    key={task._id}
                                >
                                    <div className="task-details">
                                        <h3>{task.title}</h3>

                                        {task.description && (
                                            <p>{task.description}</p>
                                        )}

                                        {task.dueDate && (
                                            <small>
                                                Due:{' '}
                                                {new Date(
                                                    task.dueDate
                                                ).toLocaleDateString()}
                                            </small>
                                        )}

                                        <span
                                            className={
                                                task.isCompleted
                                                    ? 'status completed-status'
                                                    : 'status pending-status'
                                            }
                                        >
                                            {task.isCompleted
                                                ? 'Completed'
                                                : 'Pending'}
                                        </span>
                                    </div>

                                    <div className="task-actions">
                                        <button
                                            className="complete-button"
                                            onClick={() =>
                                                handleToggleComplete(task)
                                            }
                                        >
                                            {task.isCompleted
                                                ? 'Mark Pending'
                                                : 'Complete'}
                                        </button>

                                        <button
                                            className="edit-button"
                                            onClick={() => handleEdit(task)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="delete-button"
                                            onClick={() =>
                                                handleDelete(task._id)
                                            }
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>
            </main>

            <footer>
                <p>© 2026 TaskFlow. All rights reserved.</p>
            </footer>
        </div>
    );
}

export default App;
