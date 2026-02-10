interface HeaderProps {
    title?: string;
    showLogo?: boolean;
}

const Header = ({ title = 'Half-Life', showLogo = true }: HeaderProps) => {
    return (
        <header className="bg-white shadow-sm border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-3">
                {showLogo && (
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-gradient-to-br to-orange-500 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-xl">HL</span>
                        </div>
                    </div>
                )}
                <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
            </div>
        </header>
    );
};

export default Header;
