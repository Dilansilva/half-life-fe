import { Input } from 'antd';
import type { InputProps, GetProps } from 'antd';

const { TextArea, Password } = Input;

type TextAreaProps = GetProps<typeof Input.TextArea>;

interface BaseCustomInputProps {
    label?: string;
    error?: string;
    containerClassName?: string;
    labelClassName?: string;
    errorClassName?: string;
}

interface TextInputProps extends BaseCustomInputProps, Omit<InputProps, 'type'> {
    type?: 'text' | 'password' | 'number' | 'email';
}

interface TextAreaInputProps extends BaseCustomInputProps, Omit<TextAreaProps, 'type'> {
    type: 'textarea';
}

type CustomInputProps = TextInputProps | TextAreaInputProps;

const CustomInput = (props: CustomInputProps) => {
    const {
        type = 'text',
        label,
        error,
        containerClassName = '',
        labelClassName = '',
        errorClassName = '',
        className = '',
        ...rest
    } = props;

    const renderInput = () => {
        const baseClassName = `w-full ${className}`;

        switch (type) {
            case 'password':
                return <Password className={baseClassName} {...(rest as Omit<InputProps, 'type'>)} />;

            case 'number':
                return (
                    <Input
                        type="number"
                        className={baseClassName}
                        {...(rest as Omit<InputProps, 'type'>)}
                    />
                );

            case 'email':
                return (
                    <Input
                        type="email"
                        className={baseClassName}
                        {...(rest as Omit<InputProps, 'type'>)}
                    />
                );

            case 'textarea':
                return (
                    <TextArea
                        className={baseClassName}
                        {...(rest as Omit<TextAreaProps, 'type'>)}
                    />
                );

            case 'text':
            default:
                return <Input className={baseClassName} {...(rest as Omit<InputProps, 'type'>)} />;
        }
    };

    return (
        <div className={`flex flex-col ${containerClassName}`}>
            {label && (
                <label className={`text-left text-sm font-medium text-gray-700 ${labelClassName}`}>
                    {label}
                </label>
            )}
            {renderInput()}
            {error && (
                <span className={`text-sm text-red-500 ${errorClassName}`}>
                    {error}
                </span>
            )}
        </div>
    );
};

export default CustomInput;
