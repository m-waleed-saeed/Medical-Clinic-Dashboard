import { Route, Routes } from 'react-router-dom'
import Home from './Home'
import Appointments from './Appointments'
import Tokens from './Tokens'
import Profile from './Profile'
import Reports from './Reports'
const DashboardRoutes = () => {
    return (
        <>
            <Routes>
                <Route path='/dashboard' element={<Home />} />
                <Route path='/appointments' element={<Appointments />} />
                <Route path='/tokens/*' element={<Tokens />} />
                <Route path='/reports/*' element={<Reports />} />
                <Route path='/profile' element={<Profile />} />
            </Routes>
        </>
    )
}

export default DashboardRoutes