import { RetroLoadingBar } from "../RetroLoading"

export const BootScreen = () => {
    return (
        <div className="flex flex-col items-center gap-6 animate-pulse">
            <h1 className="text-3xl font-bold tracking-widest text-green-400"
            >SYSTEM BOOT SEQUENCE</h1>

            <div className="w-96">
                <RetroLoadingBar />
            </div>

            <p className="text-sm opacity-70">Loading Kernel Modules...</p>
        </div>
    )
}