'use client';

import { Typography, List, Button, Card, Row, Col, Divider, Space, Empty } from 'antd';
import { DeleteOutlined, ShoppingCartOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const { Title, Text } = Typography;

const CartPage = () => {
    const { cart, removeFromCart, cartTotal, clearCart } = useCart();
    const router = useRouter();

    if (cart.length === 0) {
        return (
            <div style={{ padding: '64px 0', textAlign: 'center' }}>
                <Empty
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                    description={
                        <Space orientation="vertical">
                            <Text type="secondary">Your cart is empty</Text>
                            <Button type="primary" onClick={() => router.push('/dashboard')}>
                                Go Shopping
                            </Button>
                        </Space>
                    }
                />
            </div>
        );
    }

    return (
        <div>
            <div style={{ marginBottom: '32px' }}>
                <Space>
                    <Button icon={<ArrowLeftOutlined />} onClick={() => router.push('/dashboard')} type="text" />
                    <Title level={2} style={{ margin: 0 }}>Shopping Cart</Title>
                </Space>
            </div>

            <Row gutter={24}>
                <Col xs={24} lg={16}>
                    <List
                        itemLayout="horizontal"
                        dataSource={cart}
                        renderItem={item => (
                            <Card style={{ marginBottom: 16 }} styles={{ body: { padding: 16 } }}>
                                <Row align="middle" gutter={16}>
                                    <Col span={4}>
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            style={{ width: '100%', borderRadius: 8 }}
                                        />
                                    </Col>
                                    <Col span={10}>
                                        <Title level={4} style={{ margin: 0 }}>{item.name}</Title>
                                        <Text type="secondary">{item.category}</Text>
                                    </Col>
                                    <Col span={4} style={{ textAlign: 'right' }}>
                                        <Text strong>${item.price.toLocaleString()}</Text>
                                        <br />
                                        <Text type="secondary">qty: {item.quantity}</Text>
                                    </Col>
                                    <Col span={6} style={{ textAlign: 'right' }}>
                                        <Button
                                            danger
                                            type="text"
                                            icon={<DeleteOutlined />}
                                            onClick={() => removeFromCart(item.id)}
                                        >
                                            Remove
                                        </Button>
                                    </Col>
                                </Row>
                            </Card>
                        )}
                    />
                    <Button onClick={clearCart} type="text" danger style={{ marginTop: 16 }}>
                        Clear Cart
                    </Button>
                </Col>

                <Col xs={24} lg={8}>
                    <Card title="Order Summary" bordered={false} style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                        <Space orientation="vertical" style={{ width: '100%' }} size="middle">
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <Text type="secondary">Subtotal</Text>
                                <Text strong>${cartTotal.toLocaleString()}</Text>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <Text type="secondary">Shipping</Text>
                                <Text strong>Free</Text>
                            </div>
                            <Divider style={{ margin: '12px 0' }} />
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <Title level={4} style={{ margin: 0 }}>Total</Title>
                                <Title level={4} style={{ margin: 0, color: '#1677ff' }}>
                                    ${cartTotal.toLocaleString()}
                                </Title>
                            </div>
                            <Button type="primary" size="large" block style={{ marginTop: 16 }}>
                                Checkout
                            </Button>
                        </Space>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default CartPage;
