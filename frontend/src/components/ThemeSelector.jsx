import { PaletteIcon, CheckIcon } from "lucide-react";
import { useThemeStore } from "../pages/useThemeStore";
import { THEMES } from "../constants/Themes";

const ThemeSelector = () => {
    const { theme, setTheme } = useThemeStore();

    return (
        <div className="dropdown dropdown-top dropdown-end">
            <button tabIndex={0} className="btn btn-circle btn-ghost hover:bg-base-200 transition-all">
                <PaletteIcon size={20} />
            </button>
            <div tabIndex={0} className="dropdown-content mb-3 w-64 rounded-2xl bg-base-100 shadow-2xl border border-base-300 overflow-hidden">
                <div className="px-4 py-3 border-b border-base-300">
                    <h2 className="font-semibold text-base">Choose Theme</h2>
                    <p className="text-xs opacity-60">
                        Personalize your Streamify experience
                    </p>
                </div>

                <div className="max-h-72 overflow-y-auto p-2">
                    {THEMES.map((themeOption) => (
                        <button key={themeOption.name} onClick={() => setTheme(themeOption.name)} className={`w-full flex items-center justify-between rounded-xl px-3 py-3 transition-all ${theme === themeOption.name ? "bg-primary text-primary-content" : "hover:bg-base-200"}`}>
                            <div className="flex flex-col items-start">
                                <span className="font-medium">
                                    {themeOption.label}
                                </span>
                                <div className="flex gap-1 mt-1">
                                    {themeOption.colors.map((color, index) => (
                                        <span key={index} className="w-3 h-3 rounded-full border border-base-300" style={{ backgroundColor: color }} />
                                    ))}
                                </div>
                            </div>
                            {theme === themeOption.name && (
                                <CheckIcon size={18} />
                            )}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ThemeSelector;