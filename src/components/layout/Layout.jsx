import { Outlet } from 'react-router-dom';
import SideNav from './SideNav';

export default function Layout() {
    return (
        <div className="flex h-screen w-screen overflow-hidden bg-steam-blue-dark font-sans">
            <SideNav />
            <div className="flex-1 flex flex-col overflow-y-auto bg-steam-blue-dark scrollbar-dark">
                <Outlet />
            </div>
        </div>
    );
}
