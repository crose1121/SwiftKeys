import React from "react";

type NavLink = {
    label: string;
    href: string;
};

type NavigationBarProps = {
    title?: string;
    links?: NavLink[];
    className?: string;
};

const NavigationBar: React.FC<NavigationBarProps> = ({
    title = "App",
    links = [],
    className = "",
}) => {
    return (
        <nav className={className} aria-label="Main navigation">
            <div className="nav-brand">{title}</div>
            {links.length > 0 && (
                <ul className="nav-links">
                    {links.map((link) => (
                        <li key={link.href}>
                            <a href={link.href}>{link.label}</a>
                        </li>
                    ))}
                </ul>
            )}
        </nav>
    );
};

export default NavigationBar;