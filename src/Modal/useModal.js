import React, { useState, useRef } from 'react'
import { Modal } from 'antd'

const useModal = () => {
    const [modal, context] = Modal.useModal()
    const [visible, setVisible] = useState(false)
    const modalPropsRef = useRef({})

    const nextModal = {
        // 已有，直接用
        confirm: (props) => {
            return modal.confirm(props)
        },
        // 自行封装
        open: (props) => {
            modalPropsRef.current = props
            setVisible(true)
        },
    }

    const modalRender = () => {
        if (!visible) return null
        return <Modal {...modalPropsRef.current} visible={visible} />
    }

    return { nextModal, context, content: modalRender() }
}

export default useModal
