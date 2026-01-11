import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { ArrowRight } from 'lucide-react';

const Register = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        try {
            const response = await axios.post('http://localhost:5000/api/auth/register', { username, password });
            login(response.data.token, response.data.user);
            navigate('/');
        } catch (err: any) {
            setError(err.response?.data?.error || 'Failed to register');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#050505] text-white font-[family-name:var(--font-evaan)] relative overflow-hidden">

            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-gray-800/20 via-[#000000] to-[#000000]"></div>
                <div className="absolute -bottom-[20%] -right-[10%] w-[70vw] h-[70vw] bg-white/5 blur-[120px] rounded-full mix-blend-overlay"></div>
                <div className="absolute top-[10%] left-[10%] w-[40vw] h-[40vw] bg-white/5 blur-[100px] rounded-full mix-blend-overlay"></div>
            </div>

            <div className="w-full max-w-7xl py-12 px-12 relative z-10">
                <div className="mb-10 text-center">
                    <h1 className="text-6xl font-light tracking-widest uppercase mb-2 text-white/90">Initialize</h1>
                    <div className="h-[1px] w-20 bg-white/30 mx-auto"></div>
                    <p className="mt-4 text-sm font-medium tracking-[0.4em] text-gray-500 uppercase">Create New Identity</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-10">
                    <div className="space-y-8">
                        <div className="group relative">
                            <input
                                type="text"
                                required
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="block w-full px-0 py-3 bg-transparent border-b border-white/20 text-white placeholder-transparent focus:outline-none focus:border-white/60 transition-colors duration-300 peer"
                                placeholder="Username"
                                id="username"
                            />
                            <label
                                htmlFor="username"
                                className="absolute left-0 -top-3.5 text-xs text-gray-500 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-white/80 peer-focus:text-xs"
                            >
                                Username
                            </label>
                        </div>

                        <div className="group relative">
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="block w-full px-0 py-3 bg-transparent border-b border-white/20 text-white placeholder-transparent focus:outline-none focus:border-white/60 transition-colors duration-300 peer"
                                placeholder="Password"
                                id="password"
                            />
                            <label
                                htmlFor="password"
                                className="absolute left-0 -top-3.5 text-xs text-gray-500 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-white/80 peer-focus:text-xs"
                            >
                                Password
                            </label>
                        </div>
                    </div>

                    {error && (
                        <div className="text-red-400 text-xs tracking-wide text-center bg-red-900/10 py-2 border border-red-900/20">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full flex items-center justify-between py-4 px-6 bg-white/5 border border-white/10 hover:bg-white/10 text-white transition-all duration-300 group"
                    >
                        <span className="text-sm font-medium tracking-widest uppercase">{isLoading ? 'Processing...' : 'Create Account'}</span>
                        <ArrowRight className={`w-4 h-4 text-white/50 group-hover:text-white group-hover:translate-x-1 transition-all ${isLoading ? 'opacity-0' : ''}`} />
                    </button>

                    <div className="text-center pt-4">
                        <p className="text-xs text-gray-600">
                            EXISTING USER? {' '}
                            <Link to="/login" className="text-white/70 hover:text-white underline decoration-white/30 hover:decoration-white transition-all">
                                ACCESS SYSTEM
                            </Link>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;
