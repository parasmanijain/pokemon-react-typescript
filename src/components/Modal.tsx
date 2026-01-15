import { createPortal } from "react-dom";
import clsx from "clsx";
import type { ReactNode, Ref } from "react";

export interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children: ReactNode;
    width?: string;
    position?: "center" | "left" | "right";
}

export const Modal = ({
    isOpen,
    onClose,
    title,
    children,
    width = "w-[80vw]",
    position = "center",
    ...props
}: ModalProps & { ref?: Ref<HTMLDialogElement> }) => {
    if (!isOpen) return null; // Don't render anything if closed

    const positionClasses = clsx({
        "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2": position === "center",
        "top-0 left-0 h-full": position === "left",
        "top-0 right-0 h-full": position === "right",
    });

    const modalClasses = clsx(
        "fixed bg-white shadow-xl z-50 transition-transform duration-300 ease-in-out overflow-hidden max-w-[80vw] rounded-lg",
        width,
        positionClasses,
        "opacity-100 scale-100"
    );

    return createPortal(
        <>
            {/* Overlay */}
            <div
                onClick={onClose}
                className="fixed inset-0 bg-black/40 z-40 transition-opacity duration-300"
            />

            {/* Modal */}
            <dialog ref={props.ref} className={modalClasses} open>
                <div className="flex flex-col max-h-[80vh]">
                    {/* Header */}
                    <div className="flex items-center justify-between p-4 border-b flex-shrink-0">
                        {title && <h2 className="text-lg font-semibold">{title}</h2>}
                        <button
                            onClick={onClose}
                            className="text-gray-500 hover:text-gray-800"
                        >
                            ✕
                        </button>
                    </div>

                    {/* Scrollable content */}
                    <div className="p-4 overflow-y-auto">{children}</div>
                </div>
            </dialog>
        </>,
        document.getElementById("modal")! // Portal target
    );
};
