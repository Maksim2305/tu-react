import { classNames } from "@/shared/lib/classNames/classNames";
import cls from "./ThemeSwitcher.module.scss";
import { ButtonHTMLAttributes, FC } from "react";
import { useTheme } from "@/app/provider/themeProvider";
// import LightIcon from '@/shared/assets/icons/light-mode-svgrepo-com.svg';
// import DarktIcon from '@/shared/assets/icons/dark-mode-svgrepo-com.svg';

interface ThemeSwitcherProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
}

export const ThemeSwitcher: FC<ThemeSwitcherProps> = (props) => {
  const { className } = props;

  const { toggleTheme } = useTheme();

  return (
    <button
      className={classNames(cls.themeSwitcher, {}, [className])}
      onClick={toggleTheme}
    >
      Toggle
    </button>
  );
};
