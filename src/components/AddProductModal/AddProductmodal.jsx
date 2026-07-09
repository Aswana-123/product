import React, { useState } from "react";
import "./AddProductModal.css";

function AddProductModal({ isOpen, onClose, onAddProduct }) {
  const [formData, setFormData] = useState({
    title: "",
    price: "",
    category: "",
    image: "",
    description: "",
  });

  const [errors, setErrors] = useState({});

  if (!isOpen) return null;

  const validate = () => {
    let newErrors = {};

    if (!formData.title.trim())
      newErrors.title = "Title is required";

    if (!formData.price)
      newErrors.price = "Price is required";
    else if (Number(formData.price) <= 0)
      newErrors.price = "Price must be greater than 0";

    if (!formData.category)
      newErrors.category = "Category is required";

    if (!formData.image.trim())
      newErrors.image = "Image URL is required";

    if (!formData.description.trim())
      newErrors.description = "Description is required";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    const newProduct = {
      id: Date.now(),
      ...formData,
      price: Number(formData.price),
      rating: {
        rate: 5,
        count: 0,
      },
    };

    onAddProduct(newProduct);

    setFormData({
      title: "",
      price: "",
      category: "",
      image: "",
      description: "",
    });

    setErrors({});
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Add Product</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Product Title"
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
          />
          <span className="error">{errors.title}</span>

          <input
            type="number"
            placeholder="Price"
            value={formData.price}
            onChange={(e) =>
              setFormData({ ...formData, price: e.target.value })
            }
          />
          <span className="error">{errors.price}</span>

          <select
            value={formData.category}
            onChange={(e) =>
              setFormData({ ...formData, category: e.target.value })
            }
          >
            <option value="">Select Category</option>
            <option value="electronics">Electronics</option>
            <option value="jewelery">Jewellery</option>
            <option value="men's clothing">Men's Clothing</option>
            <option value="women's clothing">Women's Clothing</option>
          </select>
          <span className="error">{errors.category}</span>

          <input
            type="text"
            placeholder="Image URL"
            value={formData.image}
            onChange={(e) =>
              setFormData({ ...formData, image: e.target.value })
            }
          />
          <span className="error">{errors.image}</span>

          <textarea
            placeholder="Description"
            rows="4"
            value={formData.description}
            onChange={(e) =>
              setFormData({
                ...formData,
                description: e.target.value,
              })
            }
          />
          <span className="error">{errors.description}</span>

          <div className="modal-buttons">
            <button
              type="button"
              className="cancel-btn"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save-btn"
            >
              Add Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddProductModal;