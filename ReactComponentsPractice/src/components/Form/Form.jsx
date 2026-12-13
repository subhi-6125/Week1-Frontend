
import "./Form.css";
import Button from "../Button/Button";

function Form({ onAddProduct }) {
  const handleSubmit = (event) => {
    event.preventDefault();

    const product = {
      name: event.target.name.value,
      price: event.target.price.value,
      category: event.target.category.value,
    };

    onAddProduct(product);
    event.target.reset();
  };

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <h2>Add New Product</h2>

      <input
        type="text"
        name="name"
        placeholder="Product Name"
        required
      />

      <input
        type="number"
        name="price"
        placeholder="Product Price"
        min="1"
        required
      />

      <input
        type="text"
        name="category"
        placeholder="Product Category"
        required
      />

      <Button label="Add Product" />
    </form>
  );
}

export default Form;
