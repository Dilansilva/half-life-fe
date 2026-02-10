import { useState } from 'react';
import { Button, message } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
import CustomInput from '../../components/common/Input/CustomInput';
import { login } from '../../services/authService';

interface LoginFormData {
    email: string;
    password: string;
}

const Login = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [formData, setFormData] = useState<LoginFormData>({
        email: '',
        password: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string>('');

    // Get the intended destination from location state
    const from = (location.state as { from?: string })?.from || '/';

    const handleChange = (field: keyof LoginFormData) => (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData(prev => ({
            ...prev,
            [field]: e.target.value
        }));
        // Clear error when user starts typing
        if (error) setError('');
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const result = await login(formData.email, formData.password);

        setLoading(false);

        if (result.success) {
            message.success('Login successful!');
            // Redirect to intended destination or home page
            navigate(from, { replace: true });
        } else {
            setError(result.error || 'Login failed. Please try again.');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
            <div className="w-full max-w-md bg-white rounded-lg shadow-md p-8">
                <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
                    SIGN IN
                </h1>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <CustomInput
                        label="Email"
                        type="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange('email')}
                        required
                    />

                    <CustomInput
                        label="Password"
                        type="password"
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={handleChange('password')}
                        required
                    />

                    {error && (
                        <div className="text-red-500 text-sm text-center">
                            {error}
                        </div>
                    )}

                    <Button
                        type="primary"
                        htmlType="submit"
                        className="w-full mt-6"
                        size="large"
                        loading={loading}
                        disabled={loading}
                    >
                        {loading ? 'Signing in...' : 'Submit'}
                    </Button>

                    <div className="text-center mt-4">
                        <span className="text-gray-600">Don't have an account? </span>
                        <Button
                            type="link"
                            onClick={() => navigate('/registration')}
                            className="p-0"
                        >
                            Sign up here
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;
