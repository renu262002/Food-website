import React from 'react';
import '../src/Adminpage.css';
import { useForm } from 'react-hook-form';

function Adminpage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const uploadFile = async (file) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "darshan");

    try {
      const response = await fetch("https://api.cloudinary.com/v1_1/dzblzw7ll/image/upload", {
        method: "POST",
        body: formData,
      });

      const cloudinaryData = await response.json();
      return cloudinaryData.secure_url;
    } catch (error) {
      console.error("Cloudinary upload failed:", error);
      return null;
    }
  };

  const onSubmit = async (data) => {
    try {
      const file = data.productimg[0];
      const imageUrl = await uploadFile(file);

      if (!imageUrl) {
        alert("Image upload failed");
        return;
      }

      const response = await fetch("http://localhost:8000/admindetail/createadminpage", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productname: data.productname,
          productprice: data.productprice,
          productdescription: data.productdescription,
          productimg: imageUrl,
          category: data.category,
        }),
      });

      const result = await response.json();
      console.log("Admin Response:", result);

      if (response.ok) {
        alert("Product added successfully!");
      } else {
        alert(result.message || "Failed to create product.");
      }
    } catch (err) {
      console.error("Submit error:", err);
      alert("Something went wrong. Try again.");
    }
  };

  return (
    <div className='admin-page-container'>
      <div className='admin-form-card'>
        <h2>Add a New Product</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <label className='form-label'>
            Product Name:
          </label>
          <input className='form-input' {...register("productname", { required: "Product name is required" })} />
          {errors.productname && <span className="error-message">{errors.productname.message}</span>}

          <label className='form-label'>
            Product Price:
          </label>
          <input className='form-input'  {...register("productprice", { required: "Product price is required" })} />
          {errors.productprice && <span className="error-message">{errors.productprice.message}</span>}

         

          <label className='form-label'>
            Category:
          </label>
          <input className='form-input' {...register("category", { required: "Category is required" })} />
          {errors.category && <span className="error-message">{errors.category.message}</span>}

          <label className='form-label'>
            Product Image:
          </label>
          <input className='form-input-file' type='file' {...register("productimg", { required: "Product image is required" })} />
          {errors.productimg && <span className="error-message">{errors.productimg.message}</span>}
          
          <button className='submit-button' type="submit">Add Product</button>
        </form>
      </div>
    </div>
  );
}

export default Adminpage;