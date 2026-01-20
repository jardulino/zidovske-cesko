import { locations } from "./locations";
import { Map } from "./map";

export default function Home() {
    return (
        <div className="flex flex-col min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
            <main className="flex min-h-screen w-full grow flex-col items-center justify-between py-8 px-8 bg-white dark:bg-black sm:items-start">
                <div
                    className="min-h-[400px] h-full w-full"
                    style={{
                        height: "2000px",
                        maxHeight: "calc(100vh - calc(var(--spacing) * 16))",
                    }}
                >
                    <Map locations={locations} />
                </div>
            </main>
        </div>
    );
}
