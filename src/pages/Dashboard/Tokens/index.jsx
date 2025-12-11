import { Route, Routes } from 'react-router-dom'
import Generate from './Generate'
import TokenListAndAppointment from './TokenListAndAppointment'
import PatientRegistration from './PatientRegisteration'
import RegisteredPatients from './RegisteredPatients'

const Token = () => {
    return (
        <>
            <Routes>
                <Route path='today' element={<TokenListAndAppointment />} />
                <Route path='generate-token' element={<Generate />} />
                <Route path='registered-patients' element={<RegisteredPatients />} />
                <Route path='registered-patients/:id' element={<PatientRegistration />} />
            </Routes>
        </>
    )
}

export default Token