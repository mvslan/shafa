import React, { useEffect } from 'react'
import Son from './son'

const Father = () => {
    useEffect(() => {
        console.log('father gogogo')
        return () => {
            console.log('father out')
        }
    })
    return (
        <div>
            father
            <div>
                <Son />
            </div>
        </div>
    )
}

export default Father
