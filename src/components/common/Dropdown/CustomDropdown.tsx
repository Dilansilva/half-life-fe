import { Select } from 'antd';
import type { SelectProps } from 'antd';

interface DropdownItem {
    label: string;
    value: string | number;
}

interface CustomDropdownProps extends Omit<SelectProps, 'options'> {
    label?: string;
    error?: string;
    items: DropdownItem[];
    containerClassName?: string;
    labelClassName?: string;
    errorClassName?: string;
}

const CustomDropdown = (props: CustomDropdownProps) => {
    const {
        label,
        error,
        items,
        containerClassName = '',
        labelClassName = '',
        errorClassName = '',
        className = '',
        ...rest
    } = props;

    return (
        <div className={`flex flex-col ${containerClassName}`}>
            {label && (
                <label className={`text-left text-sm font-medium text-gray-700 ${labelClassName}`}>
                    {label}
                </label>
            )}
            <Select
                className={`w-full ${className}`}
                options={items}
                {...rest}
            />
            {error && (
                <span className={`text-sm text-red-500 ${errorClassName}`}>
                    {error}
                </span>
            )}
        </div>
    );
};

export default CustomDropdown;
