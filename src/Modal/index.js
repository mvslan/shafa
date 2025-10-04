import React, { useRef } from 'react'
import EditModal from './EditModal'
import { Button } from 'antd'
import useNextModal from './useModal'

const Modal = () => {
    const { nextModal, context, content } = useNextModal()
    const handleClick = () => {
        nextModal.confirm()
    }

    return (
        <>
            {context}
            {content}
            <Button onClick={handleClick}>点击</Button>
            {/* <EditModal ref={editModalRef} onOk={onOk} onCancel={onCancel} /> */}
        </>
    )
}

export default Modal
