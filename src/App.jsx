import { useState } from 'react';
import './App.css';
import InputBar from './components/InputBar';
import CardImage from './components/CardImage';

function App() {
    const [products, setProducts] = useState([
        {
            id: 1,
            productName: 'Apple',
            price: 25,
            imageUrl:
                'data:image/jpeg;base64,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',
        },
    ]);

    return (
        <div className='w-full h-screen flex'>
            <div className='bg-amber-200 w-[70%] h-full p-5'>
                <InputBar />
                <CardImage products={products} />
            </div>
            <div className='bg-amber-300 w-[30%] h-full'></div>
        </div>
    );
}

export default App;
