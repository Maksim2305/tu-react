import { classNames } from "@/shared/lib/classNames/classNames";
import cls from "./ThemeSwitcher.module.scss";
import { Theme, useTheme } from "@/app/provider/themeProvider";
import LightIcon from '@/shared/assets/icons/light-mode-svgrepo-com.svg';
import DarkIcon from '@/shared/assets/icons/dark-mode-svgrepo-com.svg';
import { AppButton, AppButtonTheme } from "../AppButton/AppButton";

interface ThemeSwitcherProps {
  className?: string;
}

export const ThemeSwitcher = (props: ThemeSwitcherProps) => {
  const { className } = props;

  const { toggleTheme, theme } = useTheme();

  return (
    <AppButton
      className={classNames(cls.themeSwitcher, {}, [className])}
      theme={AppButtonTheme.CLEAR}
      onClick={toggleTheme}
    >
      { theme === Theme.DARK ? <LightIcon /> : <DarkIcon />} 
    </AppButton>
  );
};
