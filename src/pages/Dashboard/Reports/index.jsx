import React from 'react'
import { Route, Routes } from 'react-router-dom'
import DailyBilling from './Daily'

const Reports = () => {
    return (
        <>
            <Routes>
                <Route path='daily-billing' element={<DailyBilling/>} />
            </Routes>
        </>
    )
}

export default Reports