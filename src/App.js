import './App.css'
import { Input, InputNumber, Button, Table, Modal, Space, Typography } from 'antd'
import { useEffect, useState, useMemo } from 'react'
import { PlusOutlined, DeleteOutlined, ReloadOutlined } from '@ant-design/icons'
import React from 'react'

const { Text } = Typography;

function App() {
    // 数据状态
    const [dataSource, setDataSource] = useState([]);
    const [lastRefreshTime, setLastRefreshTime] = useState(null);
    const [refreshModalVisible, setRefreshModalVisible] = useState(false);

    // 从本地存储加载数据
    useEffect(() => {
        const savedData = localStorage.getItem('shafaData');
        const savedTime = localStorage.getItem('lastRefreshTime');
        
        if (savedData) {
            setDataSource(JSON.parse(savedData));
        }
        
        if (savedTime) {
            setLastRefreshTime(savedTime);
        }
    }, []);

    // 保存数据到本地存储
    useEffect(() => {
        if (dataSource.length > 0) {
            localStorage.setItem('shafaData', JSON.stringify(dataSource));
        }
    }, [dataSource]);

    // 计算总结列的值
    const calculateSummary = (record) => {
        // 布套总结 = 布套剩余 + 布套今日做的 - 成品入库
        const clothSummary = (record.clothRemaining || 0) + (record.clothToday || 0) - (record.productIn || 0);
        
        // 木架总结 = 木架剩余 + 木架今日做的 - 成品入库
        const frameSummary = (record.frameRemaining || 0) + (record.frameToday || 0) - (record.productIn || 0);
        
        // 成品总结 = 成品剩余 + 成品入库 - 成品出库
        const productSummary = (record.productRemaining || 0) + (record.productIn || 0) - (record.productOut || 0);
        
        return {
            clothSummary,
            frameSummary,
            productSummary
        };
    };

    // 处理数据变更
    const handleDataChange = (key, value, record, field) => {
        const newData = [...dataSource];
        const index = newData.findIndex(item => item.key === record.key);
        
        if (index > -1) {
            const item = { ...newData[index] };
            item[field] = value;
            newData[index] = item;
            setDataSource(newData);
        }
    };

    // 添加新行
    const handleAdd = () => {
        const newKey = dataSource.length > 0 ? Math.max(...dataSource.map(item => parseInt(item.key))) + 1 : 1;
        const newRow = {
            key: newKey.toString(),
            model: ``,
            clothRemaining: 0,
            clothToday: 0,
            frameRemaining: 0,
            frameToday: 0,
            productRemaining: 0,
            productIn: 0,
            productOut: 0
        };
        
        setDataSource([...dataSource, newRow]);
    };

    // 删除行
    const handleDelete = (key) => {
        setDataSource(dataSource.filter(item => item.key !== key));
    };

    // 处理刷新按钮点击
    const handleRefreshClick = () => {
        setRefreshModalVisible(true);
    };

    // 确认刷新数据
    const confirmRefresh = () => {
        const newData = dataSource.map(record => {
            const { clothSummary, frameSummary, productSummary } = calculateSummary(record);
            
            return {
                ...record,
                clothRemaining: clothSummary,
                clothToday: 0,
                frameRemaining: frameSummary,
                frameToday: 0,
                productRemaining: productSummary,
                productIn: 0,
                productOut: 0,
                productToday: 0
            };
        });
        
        setDataSource(newData);
        const currentTime = new Date().toLocaleString();
        setLastRefreshTime(currentTime);
        localStorage.setItem('lastRefreshTime', currentTime);
        setRefreshModalVisible(false);
    };

    // 表格列定义
    const columns = [
        {
            title: '型号',
            dataIndex: 'model',
            key: 'model',
            render: (text, record) => (
                <Input
                    value={text}
                    onChange={(e) => handleDataChange(record.key, e.target.value, record, 'model')}
                />
            )
        },
        {
            title: '布套',
            children: [
                {
                    title: '剩余',
                    dataIndex: 'clothRemaining',
                    key: 'clothRemaining',
                    render: (text, record) => (
                        <InputNumber
                            value={text}
                            onChange={(value) => handleDataChange(record.key, value, record, 'clothRemaining')}
                        />
                    )
                },
                {
                    title: '今日做的',
                    dataIndex: 'clothToday',
                    key: 'clothToday',
                    render: (text, record) => (
                        <InputNumber
                            value={text}
                            onChange={(value) => handleDataChange(record.key, value, record, 'clothToday')}
                        />
                    )
                },
                {
                    title: '总结',
                    dataIndex: 'clothSummary',
                    key: 'clothSummary',
                    render: (_, record) => {
                        const { clothSummary } = calculateSummary(record);
                        return <Text style={{ color: 'red' }}>{clothSummary}</Text>;
                    }
                }
            ]
        },
        {
            title: '木架',
            children: [
                {
                    title: '剩余',
                    dataIndex: 'frameRemaining',
                    key: 'frameRemaining',
                    render: (text, record) => (
                        <InputNumber
                            value={text}
                            onChange={(value) => handleDataChange(record.key, value, record, 'frameRemaining')}
                        />
                    )
                },
                {
                    title: '今日做的',
                    dataIndex: 'frameToday',
                    key: 'frameToday',
                    render: (text, record) => (
                        <InputNumber
                            value={text}
                            onChange={(value) => handleDataChange(record.key, value, record, 'frameToday')}
                        />
                    )
                },
                {
                    title: '总结',
                    dataIndex: 'frameSummary',
                    key: 'frameSummary',
                    render: (_, record) => {
                        const { frameSummary } = calculateSummary(record);
                        return <Text style={{ color: 'red' }}>{frameSummary}</Text>;
                    }
                }
            ]
        },
        {
            title: '成品',
            children: [
                {
                    title: '剩余',
                    dataIndex: 'productRemaining',
                    key: 'productRemaining',
                    render: (text, record) => (
                        <InputNumber
                            value={text}
                            onChange={(value) => handleDataChange(record.key, value, record, 'productRemaining')}
                        />
                    )
                },
                {
                    title: '入库',
                    dataIndex: 'productIn',
                    key: 'productIn',
                    render: (text, record) => (
                        <InputNumber
                            value={text}
                            onChange={(value) => handleDataChange(record.key, value, record, 'productIn')}
                        />
                    )
                },
                {
                    title: '出库',
                    dataIndex: 'productOut',
                    key: 'productOut',
                    render: (text, record) => (
                        <InputNumber
                            value={text}
                            onChange={(value) => handleDataChange(record.key, value, record, 'productOut')}
                        />
                    )
                },

                {
                    title: '总结',
                    dataIndex: 'productSummary',
                    key: 'productSummary',
                    render: (_, record) => {
                        const { productSummary } = calculateSummary(record);
                        return <Text style={{ color: 'red' }}>{productSummary}</Text>;
                    }
                }
            ]
        },
        {
            title: '操作',
            key: 'action',
            render: (_, record) => (
                <Space size="middle">
                    <Button 
                        type="primary" 
                        icon={<PlusOutlined />} 
                        onClick={handleAdd}
                    />
                    <Button 
                        danger 
                        icon={<DeleteOutlined />} 
                        onClick={() => handleDelete(record.key)}
                    />
                </Space>
            )
        }
    ];

    return (
        <div className="App">
            <div style={{ padding: '20px' }}>
                <h1 style={{ textAlign: 'center', marginBottom: '20px' }}>沙发数据管理系统</h1>
                <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Button 
                        type="primary" 
                        icon={<PlusOutlined />} 
                        onClick={handleAdd}
                        style={{ marginRight: '20px' }}
                    >
                        新增
                    </Button>
                    <Button 
                        type="primary" 
                        icon={<ReloadOutlined />} 
                        onClick={handleRefreshClick}
                        style={{ marginRight: '10px' }}
                    >
                        刷新数据
                    </Button>
                    {lastRefreshTime && (
                        <Text>上次刷新数据时间: {lastRefreshTime}</Text>
                    )}
                </div>
                
                <Table 
                    dataSource={dataSource} 
                    columns={columns} 
                    bordered 
                    pagination={false}
                    scroll={{ x: 'max-content' }}
                />
                
                <Modal
                    title="确认刷新"
                    open={refreshModalVisible}
                    onOk={confirmRefresh}
                    onCancel={() => setRefreshModalVisible(false)}
                >
                    <p>是否刷新昨天数据？</p>
                </Modal>
            </div>
        </div>
    );
}

export default App
