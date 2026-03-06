import { useState } from 'react';
import { Card, CardHeader, CardBody, Input, Button, Link } from "@nextui-org/react";
import { Mail, Lock, User as UserIcon, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '../api/client';

export default function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');
        try {
            await api.post('/auth/register', { name, email, password });
            navigate('/login');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen p-4 bg-gradient-to-br from-gray-900 to-black">
            <Card className="w-full max-w-md p-4 bg-gray-900/50 backdrop-blur-xl border border-gray-800 shadow-2xl">
                <CardHeader className="flex flex-col gap-1 items-center pb-8 text-center">
                    <div className="w-12 h-12 bg-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/50 mb-4 animate-bounce">
                        <UserIcon className="text-white" size={24} />
                    </div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-600">
                        Create Account
                    </h1>
                    <p className="text-gray-400 text-sm">Join us and start organizing your day</p>
                </CardHeader>
                <CardBody>
                    <form onSubmit={handleRegister} className="flex flex-col gap-4">
                        <Input
                            type="text"
                            label="Full Name"
                            placeholder="John Doe"
                            labelPlacement="outside"
                            startContent={<UserIcon className="text-gray-500" size={18} />}
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            variant="bordered"
                            isRequired
                        />
                        <Input
                            type="email"
                            label="Email"
                            placeholder="name@example.com"
                            labelPlacement="outside"
                            startContent={<Mail className="text-gray-500" size={18} />}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            variant="bordered"
                            isRequired
                        />
                        <Input
                            type="password"
                            label="Password"
                            placeholder="••••••••"
                            labelPlacement="outside"
                            startContent={<Lock className="text-gray-500" size={18} />}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            variant="bordered"
                            isRequired
                        />
                        {error && <p className="text-red-500 text-xs text-center">{error}</p>}
                        <Button
                            type="submit"
                            color="secondary"
                            className="font-semibold h-12 mt-4 bg-purple-600 hover:bg-purple-700"
                            isLoading={isLoading}
                            isDisabled={isLoading}
                            spinner={<Loader2 className="animate-spin" size={20} />}
                        >
                            Sign Up
                        </Button>
                        <p className="text-center text-sm text-gray-400 mt-4">
                            Already have an account?{" "}
                            <Link href="/login" size="sm" className="font-semibold text-purple-400">
                                Sign in
                            </Link>
                        </p>
                    </form>
                </CardBody>
            </Card>
        </div>
    );
}
