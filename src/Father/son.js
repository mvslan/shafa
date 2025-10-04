import React, { useEffect } from 'react'

const Son = () => {
    useEffect(() => {
        console.log('Son gogogo')
        return () => {
            console.log('Son out')
        }
    })
    return <div>son</div>
}

export default Son
