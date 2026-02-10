import { useState } from 'react';
import { Button, message } from 'antd';
import { useNavigate } from 'react-router-dom';
import CustomInput from '../../components/common/Input/CustomInput';
import CustomDropdown from '../../components/common/Dropdown/CustomDropdown';
import { register, login } from '../../services/authService';

interface RegistrationFormData {
    name: string;
    email: string;
    address: string;
    password: string;
    userRole: string;
}

const Registration = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState<RegistrationFormData>({
        name: '',
        email: '',
        address: '',
        password: '',
        userRole: ''
    });

    const userRoleItems = [
        { label: 'normal user', value: 'user' },
        { label: 'admin user', value: 'admin' },
    ];

    const handleChange = (field: keyof RegistrationFormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({
            ...prev,
            [field]: e.target.value
        }));
    };

    const handleDropdownChange = (field: keyof RegistrationFormData) => (value: string) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.userRole) {
            message.error('Please select a user role');
            return;
        }

        setLoading(true);
        const result = await register(
            formData.name,
            formData.email,
            formData.address,
            formData.password,
            formData.userRole
        );

        if (result.success) {
            // Auto-login after successful registration
            const loginResult = await login(formData.email, formData.password);

            if (loginResult.success) {
                message.success('Registration successful!');
                navigate('/');
            } else {
                message.success('Registration successful! Please login.');
                navigate('/login');
            }
        } else {
            message.error(result.error || 'Registration failed');
        }

        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-gray-50">

            <div className="flex items-center justify-center p-4 pt-8">
                <div className="w-full max-w-md bg-white rounded-lg shadow-md p-8">
                    <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
                        SIGN UP
                    </h1>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <CustomInput
                            label="Name"
                            type="text"
                            placeholder="Enter your name"
                            value={formData.name}
                            onChange={handleChange('name')}
                            required
                        />

                        <CustomInput
                            label="Email"
                            type="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange('email')}
                            required
                        />

                        <CustomInput
                            label="Address"
                            type="textarea"
                            placeholder="Enter your address"
                            value={formData.address}
                            onChange={handleChange('address')}
                            rows={3}
                            required
                        />

                        <CustomDropdown
                            label="User Role"
                            items={userRoleItems}
                            placeholder="Select your user role"
                            value={formData.userRole}
                            onChange={handleDropdownChange('userRole')}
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
                            loading={loading}
                        >
                            Submit
                        </Button>

                        <div className="text-center mt-4">
                            <span className="text-gray-600">Already have an account? </span>
                            <Button
                                type="link"
                                onClick={() => navigate('/login')}
                                className="p-0"
                            >
                                Login here
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Registration;

