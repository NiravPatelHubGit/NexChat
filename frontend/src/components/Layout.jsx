import Sidebar from "./Sidebar";

const Layout = ({ children, showSidebar = false }) => {
    return (
        <div className="h-screen overflow-hidden">

            <div className="flex h-screen">

                {/* SIDEBAR (fixed inside flex, never moves) */}
                {showSidebar && (
                    <div className="shrink-0 h-screen">
                        <Sidebar className="hide-scrollbar" />
                    </div>
                )}

                {/* MAIN CONTENT (ONLY THIS SCROLLS) */}
                <div className="flex-1 h-screen overflow-y-auto hide-scrollbar">
                    {children}
                </div>

            </div>

        </div>
    );
};

export default Layout;