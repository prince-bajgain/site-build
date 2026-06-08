import { useAppSelector } from "@/store/hooks";

export default function RestroPrintLayout() {
    const user = useAppSelector((state) => state.authentication.user);
    return (
        <div className="p-6 bg-white text-xs text-gray-900">
            <header className="mb-4 flex items-start justify-between border-b border-gray-200 pb-3">
                <div>
                    {user && (
                        <div className="mb-2 text-[10px] leading-tight text-gray-700">
                            <div className="text-[11px] font-semibold">{user?.full_name}</div>
                            <div>{user?.email}</div>
                        </div>
                    )}
                    <h1 className="text-base font-semibold">Restaurant Print Layout</h1>
                </div>
                <div className="text-right text-[10px] text-gray-600">
                    <div>Printed on: {new Date().toLocaleString()}</div>
                </div>
            </header>

            <section className="mb-4 rounded border border-gray-200 p-3 text-[11px]">
                <h2 className="mb-2 text-[12px] font-semibold text-gray-800">User Information</h2>
                <div className="grid grid-cols-1 gap-y-1 sm:grid-cols-2">
                    <div>
                        <span className="font-medium text-gray-600">Full Name: </span>
                        <span className="text-gray-900">{user?.full_name}</span>
                    </div>
                    <div>
                        <span className="font-medium text-gray-600">Email: </span>
                        <span className="text-gray-900">{user?.email}</span>
                    </div>
                </div>
            </section>


            <footer className="mt-6 border-t border-gray-200 pt-3 text-center text-[9px] text-gray-500">
                {user && <div className="mb-1">{user.full_name}</div>}
            </footer>
        </div>
    );
}