'use client'
import React, { useState } from 'react'
import { Calendar } from '../ui/calendar'
import { DateRange } from 'react-day-picker'


function BookingCalender() {
    const dateNow = new Date()
    const defaultSelected = {
        from: undefined,
        to: undefined
    }
    const [range, setRange] = useState<DateRange | undefined>(defaultSelected)
    return (
        <Calendar
            mode='range'
            id='test'
            selected={range}
            onSelect={setRange}
            disabled={dateNow}
            defaultMonth={dateNow}
        />
    )
}

export default BookingCalender