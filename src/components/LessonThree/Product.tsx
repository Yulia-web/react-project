function Product({name, price}: {name: string, price: number}) {
    return (
        <>
            <p>Товар: {name}, ціна: {price} грн</p>
        </>
    );
}

export default Product;