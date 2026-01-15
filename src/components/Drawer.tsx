import React from "react";
import clsx from "clsx";

export type DrawerPosition = "left" | "right";

interface DrawerProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children: React.ReactNode;
    width?: string;
    position?: DrawerPosition;
}

export function Drawer({
    isOpen,
    onClose,
    title,
    children,
    width = "w-96",
    position = "right",
}: DrawerProps) {
    const drawerClasses = clsx(
        "fixed top-0 h-full bg-white shadow-xl z-50 transition-transform duration-300 ease-in-out",
        width,
        // position classes
        {
            "translate-x-0 right-0": isOpen && position === "right",
            "translate-x-0 left-0": isOpen && position === "left",
            "translate-x-full right-0": !isOpen && position === "right",
            "-translate-x-full left-0": !isOpen && position === "left",
        }
    );

    return (
        <>
            {/* Overlay */}
            {isOpen && (
                <div
                    onClick={onClose}
                    className="fixed inset-0 bg-black/40 z-40"
                />
            )}

            {/* Drawer */}
            <div className={drawerClasses}>
                <div className="flex items-center justify-between p-4 border-b">
                    <h2 className="text-lg font-semibold">{title}</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-gray-800"
                    >
                        ✕
                    </button>
                </div>

                <div className="p-4 overflow-y-auto h-full">{children}</div>
            </div>
        </>
    );
}
