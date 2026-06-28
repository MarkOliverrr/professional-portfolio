import { MdDarkMode, MdLightMode } from "react-icons/md";
import { Switch } from "@headlessui/react";
import { useTheme } from "@/hooks/use-theme";

const ToggleMode = () => {
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className="inline-flex items-center ml-1.5 lg:ml-2 shrink-0">
      <Switch
        checked={isDark}
        onChange={() => setTheme(isDark ? "light" : "dark")}
        className="group inline-flex h-5 w-10 xl:h-6 xl:w-11 items-center rounded-full bg-gray-200 transition data-checked:bg-gray-800 dark:bg-gray-700 cursor-pointer"
      >
        <span className="size-3 xl:size-4 translate-x-1 rounded-full bg-white transition group-data-checked:translate-x-6 flex items-center justify-center shadow-sm">
          {isDark ? (
            <MdDarkMode className="size-2.5 xl:size-3 text-gray-700" />
          ) : (
            <MdLightMode className="size-2.5 xl:size-3 text-yellow-500" />
          )}
        </span>
      </Switch>
    </div>
  );
};

export default ToggleMode;
