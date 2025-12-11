import { Route, Routes } from 'react-router-dom'
import Auth from './Auth'
import Dashboard from './Dashboard'

const Index = () => {
    return (
        <>
            <Routes>
                <Route path='/*' element={<Dashboard />} />
                <Route path='auth/*' element={<Auth />} />
            </Routes>
        </>
    )
}

export default Index