type NavLink = {
  label: string;
  href: string;
};

type NavigationBarProps = {
  title?: string;
  links?: NavLink[];
  className?: string;
};

export { NavLink, NavigationBarProps };
