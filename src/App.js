import './App.css'
import { Select, Input, InputNumber, Form, Button, Table, Upload } from 'antd'
import { useEffect, useState } from 'react'
import { CloseOutlined } from '@ant-design/icons'
import _ from 'lodash'

const obj = {
    'LS210-10': 92.8,
    'LS210-7': 52.8,
    'XK8235-1': 3.6,
}

function App() {
    const columns = [
        {
            title: '姓名',
            dataIndex: 'name',
            key: 'name',
            render: (text, record) => (
                <Input onChange={(e) => handleChange(e.target.value, record, 'name')}></Input>
            ),
        },
        {
            title: '岗位',
            dataIndex: 'station',
            key: 'station',
            render: (text, record) => (
                <Input onChange={(e) => handleChange(e.target.value, record, 'station')}></Input>
            ),
        },
        {
            title: '型号',
            dataIndex: 'type',
            key: 'type',
            render: (text, record) => (
                <Input onChange={(e) => handleChange(e.target.value, record, 'type')}></Input>
            ),
        },
        {
            title: '单价',
            dataIndex: 'price',
            key: 'price',
            render: (text) => (
                <InputNumber
                    onClick={handleChange}
                    style={{ width: 120 }}
                    suffix="元/件"></InputNumber>
            ),
        },
        {
            title: '数量',
            dataIndex: 'number',
            key: 'number',
            render: (text) => <InputNumber suffix="件"></InputNumber>,
        },
        {
            title: '金额',
            dataIndex: 'money',
            key: 'money',
            render: (text, record) => {
                console.log(11, text, record)
                return <InputNumber disabled suffix="元"></InputNumber>
            },
        },
        {
            title: '日期',
            dataIndex: 'date',
            key: 'date',
            render: (text) => <Input></Input>,
        },
        {
            title: '操作起来',
            fixed: 'right',
            width: 160,
            render: (text, record) => (
                <div>
                    <a onClick={() => handleDelete(text, record)}>删除</a>
                </div>
            ),
        },
    ]

    const [data, setData] = useState([
        {
            key: 0,
        },
    ])

    const handleAdd = () => {
        const num = data.length
        const _data = _.cloneDeep(data)
        _data.push({
            key: num,
        })
        setData(_data)
    }

    const handleChange = (text, record, key) => {
        const _data = _.cloneDeep(data)

        const _record = _data.find((item) => item.key === record.key)
        _record[key] = text
    }

    const handleDelete = (text, record) => {
        const _data = _.cloneDeep(data).filter((item) => {
            return item.key !== record.key
        })
        setData(_data)
    }

    const handleSubmit = () => {
        console.log(11, data)
    }

    const props = {
        name: 'file',
        // action: 'https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload',
        action: 'http://localhost:3000/formFile',
        headers: {
            authorization: 'authorization-text',
        },
    }

    const [fileList, setFileList] = useState([
        {
            name: 'file00',
        },
    ])

    return (
        <div className="App">
            <header className="App-header">
                <Upload {...props} fileList={fileList}>
                    <Button>点击提交</Button>
                </Upload>
                <div className="button">
                    <Button className="button1" type="primary" onClick={handleAdd}>
                        增加
                    </Button>
                    <Button type="dashed" onClick={handleSubmit}>
                        提交数据
                    </Button>
                </div>

                <Table columns={columns} dataSource={data} />
            </header>
        </div>
    )
}

export default App
