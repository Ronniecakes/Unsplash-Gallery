function InputBar() {
    return (
        <div className='*:border space-x-5 *:px-3 *:py-2 *:rounded-lg'>
            <input placeholder='Product Name' type='text' />
            <input placeholder='Price' type='number' />
            <input placeholder='Image Url' type='text' />
            <button className='cursor-pointer'>Submit</button>
        </div>
    );
}
export default InputBar;
