import { useState, useEffect } from 'react';
import {
    Button,
    Input,
    Card,
    CardBody,
    Checkbox,
    Chip,
    User,
    Dropdown,
    DropdownTrigger,
    DropdownMenu,
    DropdownItem,
    Modal,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter,
    useDisclosure,
    Textarea
} from "@nextui-org/react";
import {
    Plus,
    LogOut,
    Trash2,
    Edit3,
    Search,
    CheckCircle2,
    Circle,
    LayoutGrid,
    Loader2
} from 'lucide-react';
import api from '../api/client';

export default function Dashboard({ setAuth }) {
    const [tasks, setTasks] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [newTask, setNewTask] = useState({ title: '', description: '' });
    const [editingTask, setEditingTask] = useState(null);
    const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure();

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const { data } = await api.get('/tasks');
            setTasks(data);
        } catch (err) {
            console.error('Error fetching tasks', err);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCreateTask = async () => {
        if (!newTask.title) return;
        try {
            const { data } = await api.post('/tasks', newTask);
            setTasks([data, ...tasks]);
            setNewTask({ title: '', description: '' });
            onClose();
        } catch (err) {
            console.error('Error creating task', err);
        }
    };

    const handleToggleComplete = async (task) => {
        try {
            const { data } = await api.put(`/tasks/${task.id}`, { completed: !task.completed });
            setTasks(tasks.map(t => t.id === task.id ? data : t));
        } catch (err) {
            console.error('Error updating task', err);
        }
    };

    const handleDeleteTask = async (id) => {
        try {
            await api.delete(`/tasks/${id}`);
            setTasks(tasks.filter(t => t.id !== id));
        } catch (err) {
            console.error('Error deleting task', err);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        setAuth(false);
    };

    const filteredTasks = tasks.filter(t =>
        t.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-[#050505] text-gray-200 font-sans">
            {/* Header */}
            <nav className="sticky top-0 z-50 bg-[#050505]/80 backdrop-blur-md border-b border-gray-800 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                        <LayoutGrid className="text-white" size={22} />
                    </div>
                    <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500 hidden sm:block">
                        ZenTask
                    </h1>
                </div>

                <div className="flex items-center gap-4">
                    <Input
                        classNames={{
                            base: "max-w-full sm:max-w-[15rem] h-10",
                            mainWrapper: "h-full",
                            input: "text-small",
                            inputWrapper: "h-full font-normal text-default-500 bg-default-400/20 dark:bg-default-500/20 border border-gray-800",
                        }}
                        placeholder="Search tasks..."
                        size="sm"
                        startContent={<Search size={18} />}
                        type="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <Dropdown placement="bottom-end">
                        <DropdownTrigger>
                            <User
                                as="button"
                                avatarProps={{
                                    isBordered: true,
                                    src: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
                                    className: "w-8 h-8"
                                }}
                                className="transition-transform"
                                name="Felix"
                            />
                        </DropdownTrigger>
                        <DropdownMenu aria-label="User Actions" variant="flat">
                            <DropdownItem key="logout" color="danger" startContent={<LogOut size={16} />} onClick={handleLogout}>
                                Log Out
                            </DropdownItem>
                        </DropdownMenu>
                    </Dropdown>
                </div>
            </nav>

            {/* Main Content */}
            <main className="max-w-4xl mx-auto p-6">
                <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4">
                    <div>
                        <h2 className="text-3xl font-bold text-white tracking-tight">Today's Focus</h2>
                        <p className="text-gray-500 text-sm mt-1">
                            You have {tasks.filter(t => !t.completed).length} pending tasks
                        </p>
                    </div>
                    <Button
                        color="primary"
                        endContent={<Plus size={20} />}
                        className="font-bold h-12 px-6 bg-blue-600 shadow-xl shadow-blue-600/20"
                        onPress={onOpen}
                    >
                        New Task
                    </Button>
                </div>

                {isLoading ? (
                    <div className="flex justify-center items-center py-20">
                        <Loader2 className="animate-spin text-blue-500" size={40} />
                    </div>
                ) : (
                    <div className="grid gap-4">
                        {filteredTasks.length === 0 ? (
                            <div className="text-center py-20 bg-gray-900/20 rounded-3xl border border-dashed border-gray-800">
                                <CheckCircle2 className="mx-auto text-gray-700 mb-4" size={48} />
                                <p className="text-gray-500 font-medium">No tasks found. Time to relax!</p>
                            </div>
                        ) : (
                            filteredTasks.map(task => (
                                <Card
                                    key={task.id}
                                    className={`border border-gray-800 bg-[#0A0A0A] hover:bg-[#111] transition-all duration-300 ${task.completed ? 'opacity-60' : ''}`}
                                    shadow="none"
                                >
                                    <CardBody className="flex flex-row items-center gap-4 p-4">
                                        <button
                                            onClick={() => handleToggleComplete(task)}
                                            className="transition-transform active:scale-90"
                                        >
                                            {task.completed ? (
                                                <CheckCircle2 className="text-green-500" size={26} />
                                            ) : (
                                                <Circle className="text-gray-600" size={26} />
                                            )}
                                        </button>

                                        <div className="flex-1 min-w-0">
                                            <h3 className={`font-semibold text-lg truncate ${task.completed ? 'line-through text-gray-600' : 'text-gray-100'}`}>
                                                {task.title}
                                            </h3>
                                            {task.description && (
                                                <p className={`text-sm truncate ${task.completed ? 'text-gray-700' : 'text-gray-500'}`}>
                                                    {task.description}
                                                </p>
                                            )}
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <Button isIconOnly variant="light" color="danger" size="sm" onClick={() => handleDeleteTask(task.id)}>
                                                <Trash2 size={18} />
                                            </Button>
                                        </div>
                                    </CardBody>
                                </Card>
                            ))
                        )}
                    </div>
                )}
            </main>

            {/* Create Modal */}
            <Modal
                isOpen={isOpen}
                onOpenChange={onOpenChange}
                placement="center"
                backdrop="blur"
                classNames={{
                    base: "bg-gray-950 border border-gray-800 shadow-2xl",
                    header: "border-b border-gray-900",
                    footer: "border-t border-gray-900",
                }}
            >
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1 text-white">Add New Task</ModalHeader>
                            <ModalBody>
                                <Input
                                    autoFocus
                                    label="Title"
                                    placeholder="What needs to be done?"
                                    variant="bordered"
                                    value={newTask.title}
                                    onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                                    className="text-white"
                                />
                                <Textarea
                                    label="Description"
                                    placeholder="Add some details (optional)..."
                                    variant="bordered"
                                    value={newTask.description}
                                    onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                                    className="text-white"
                                />
                            </ModalBody>
                            <ModalFooter>
                                <Button color="danger" variant="flat" onPress={onClose}>
                                    Cancel
                                </Button>
                                <Button color="primary" className="bg-blue-600 font-bold" onPress={handleCreateTask}>
                                    Create Task
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>
        </div>
    );
}
