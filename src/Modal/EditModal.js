import React, { useRef, useImperativeHandle, useState, forwardRef } from 'react'
import { Modal } from 'antd'

const EditModal = forwardRef((props, ref) => {
    const [visible, setVisible] = useState(false)
    const modalPropsRef = useRef({})
    console.log(11, ref)

    useImperativeHandle(ref, () => {
        return {
            open: () => {
                modalPropsRef.current = props
                setVisible(true)
            },
            close: () => {
                console.log('cancel')
                setVisible(false)
            },
        }
    })
    return (
        <Modal
            visible={visible}
            onCancel={modalPropsRef.current?.onCancel}
            onOK={modalPropsRef.current?.onOk}
        />
    )
})

export default EditModal
