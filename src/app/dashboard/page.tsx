'use client';

import { Typography, Row, Col, Card, Button, Tag, Space } from 'antd';
import { ShoppingCartOutlined } from '@ant-design/icons';
import { useCart, Product } from '@/context/CartContext';
import { useRouter } from 'next/navigation';

const { Title, Text, Paragraph } = Typography;

const MOCK_PRODUCTS: Product[] = [
    {
        id: 1,
        name: "AeroTune Wireless Headphones",
        price: 249,
        category: "Electronics",
        description: "Experience studio-quality sound with active noise cancellation and 40-hour battery life.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600"
    },
    {
        id: 2,
        name: "Zenith Mechanical Keyboard",
        price: 189,
        category: "Peripherals",
        description: "Ultra-responsive switches with custom RGB lighting and brushed aluminum top plate.",
        image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=600"
    },
    {
        id: 3,
        name: "FocusLens 4K Webcam",
        price: 129,
        category: "Electronics",
        description: "Pro-level streaming with auto-focus and dual noise-reducing microphones.",
        image: "https://images.unsplash.com/photo-1588508065123-287b28e013da?auto=format&fit=crop&q=80&w=600"
    },
    {
        id: 4,
        name: "HydroFlow Smart Bottle",
        price: 45,
        category: "Lifestyle",
        description: "Stay hydrated with LED reminders and integrated water purification system.",
        image: "https://images.unsplash.com/photo-1602143307185-844475455127?auto=format&fit=crop&q=80&w=600"
    },
    {
        id: 5,
        name: "PixelVision Monitor Stand",
        price: 89,
        category: "Office",
        description: "Ergonomic wooden stand with integrated USB-C docking station and phone charger.",
        image: "https://images.unsplash.com/photo-1544006659-f0b21f04cb1d?auto=format&fit=crop&q=80&w=600"
    },
    {
        id: 6,
        name: "NovaBeam Desk Lamp",
        price: 65,
        category: "Office",
        description: "Smart lighting with adjustable color temperature and gesture control.",
        image: "https://images.unsplash.com/photo-1534073828943-f801091bb270?auto=format&fit=crop&q=80&w=600"
    }
];

const DashboardPage = () => {
    const { addToCart } = useCart();
    const router = useRouter();

    const handleBuyNow = (product: Product) => {
        addToCart(product);
        router.push('/cart');
    };

    return (
        <div>
            <div style={{ marginBottom: '32px' }}>
                <Title level={2}>Featured Products</Title>
                <Text type="secondary">Explore our latest selection of premium gadgets and tech.</Text>
            </div>

            <Row gutter={[24, 24]}>
                {MOCK_PRODUCTS.map(product => (
                    <Col xs={24} sm={12} lg={8} key={product.id}>
                        <Card
                            hoverable
                            cover={
                                <div style={{ height: 240, overflow: 'hidden', position: 'relative' }}>
                                    <img
                                        alt={product.name}
                                        src={product.image}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                    <Tag color="blue" style={{ position: 'absolute', top: 12, left: 12 }}>
                                        {product.category}
                                    </Tag>
                                </div>
                            }
                            actions={[
                                <Button
                                    type="text"
                                    icon={<ShoppingCartOutlined />}
                                    onClick={() => addToCart(product)}
                                    key="add"
                                >
                                    Add
                                </Button>,
                                <Button
                                    type="text"
                                    icon={null}
                                    onClick={() => handleBuyNow(product)}
                                    key="buy"
                                    style={{ color: '#1677ff' }}
                                >
                                    Buy Now
                                </Button>
                            ]}
                            styles={{ body: { padding: '20px' } }}
                        >
                            <Space orientation="vertical" size={4} style={{ width: '100%' }}>
                                <Title level={4} style={{ margin: 0 }}>{product.name}</Title>
                                <Paragraph type="secondary" ellipsis={{ rows: 2 }} style={{ margin: 0 }}>
                                    {product.description}
                                </Paragraph>
                                <Title level={3} style={{ margin: '8px 0 0' }}>
                                    ${product.price.toLocaleString()}
                                </Title>
                            </Space>
                        </Card>
                    </Col>
                ))}
            </Row>
        </div>
    );
};

export default DashboardPage;
