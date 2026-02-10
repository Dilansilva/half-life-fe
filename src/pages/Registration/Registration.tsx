import { useState } from 'react';
import { Button } from 'antd';
import CustomInput from '../../components/common/Input/CustomInput';
import CustomDropdown from '../../components/common/Dropdown/CustomDropdown';

interface RegistrationFormData {
    name: string;
    email: string;
    address: string;
    password: string;
    userRole: string;
}

const Registration = () => {
    const [formData, setFormData] = useState<RegistrationFormData>({
        name: '',
        email: '',
        address: '',
        password: '',
        userRole: ''
    });

    const userRoleItems = [
        { label: 'normal user', value: 'normal' },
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

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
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
                        >
                            Submit
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Registration;

