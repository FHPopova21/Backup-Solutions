"use client";

import { useRef, useState } from "react";
import type { ComponentType } from "react";
import type { ServiceId } from "@/lib/company";

interface QuoteRequestModalProps {
    label?: string;
    className?: string;
    defaultService?: ServiceId;
}

interface DialogProps {
    defaultService?: ServiceId;
    isOpen: boolean;
    onClose: () => void;
}

type DialogComponent = ComponentType<DialogProps>;

export default function QuoteRequestModal({
    label = "Поискай оферта",
    className = "rounded-lg bg-brand-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary",
    defaultService,
}: QuoteRequestModalProps) {
    const triggerRef = useRef<HTMLButtonElement>(null);
    const [isOpen, setIsOpen] = useState(false);
    const [Dialog, setDialog] = useState<DialogComponent | null>(null);

    const openDialog = async () => {
        setIsOpen(true);
        if (!Dialog) {
            const dialogModule = await import("./QuoteRequestModalDialog");
            setDialog(() => dialogModule.default);
        }
    };

    const closeDialog = () => {
        setIsOpen(false);
        triggerRef.current?.focus();
    };

    return (
        <>
            <button
                ref={triggerRef}
                type="button"
                onClick={openDialog}
                className={className}
            >
                {label}
            </button>
            {Dialog && (
                <Dialog
                    defaultService={defaultService}
                    isOpen={isOpen}
                    onClose={closeDialog}
                />
            )}
        </>
    );
}
