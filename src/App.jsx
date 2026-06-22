import React, { useEffect, useState } from 'react'
import { Card } from 'antd';
const { Meta } = Card;

export default function App() {
    const [data, setData] = useState([]);
    useEffect(() => {
        fetch('https://dummyjson.com/products')
            .then((res) => res.json())
            .then((res) => {
                const resData = res;
                setData(resData.products);
            });
    }, []);

    return (
        <div>

            {data.map((i) => {
                return (
                    <Card
                        hoverable
                        variant="borderless"
                        style={{ width: 240 }}
                        cover={<img draggable={false} alt="example" src={i.images[0]} />}
                    >
                        <Meta title="Europe Street beat" description="www.instagram.com" />
                    </Card>
                );
            })}
        </div>
    );
}
