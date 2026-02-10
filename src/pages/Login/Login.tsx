import { useState } from 'react';
import { Button } from 'antd';
import CustomInput from '../../components/common/Input/CustomInput';

interface LoginFormData {
    email: string;
    password: string;
}

const Login = () => {
    const [formData, setFormData] = useState<LoginFormData>({
        email: '',
        password: ''
    });

    const handleChange = (field: keyof LoginFormData) => (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData(prev => ({
            ...prev,
            [field]: e.target.value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Login submitted:', formData);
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

                    <Button
                        type="primary"
                        htmlType="submit"
                        className="w-full mt-6"
                        size="large"
                    >
                        Submit
                    </Button>
                </form>
            </div>
        </div>
    );
};

export default Login;
