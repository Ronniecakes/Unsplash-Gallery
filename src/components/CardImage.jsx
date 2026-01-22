function CardImage({ products }) {
    return (
        <div className='w-[200px] bg-red-200 p-2'>
            {products.map((product, index) => (
                <div>
                    <img
                        className='object-cover w-full h-full'
                        src={product.imageUrl}
                        alt={product.productName}
                    />
                </div>
            ))}
            <div>
                <div className='flex justify-between'>
                    <p>Apple</p>
                    <p>#1</p>
                </div>
                <p>$99</p>
            </div>
            <button className='flex ml-auto px-3 py-2 border rounded-lg cursor-pointer'>
                Add to cart
            </button>
        </div>
    );
}
export default CardImage;
