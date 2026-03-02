import React, { useEffect, useState } from "react";
import "../src/Header.css";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { useLocation, useNavigate } from "react-router";
import { MdMenu, MdClose } from "react-icons/md";
import Carousel from "react-bootstrap/Carousel";
import { FaFacebook, FaInstagramSquare, FaTwitterSquare } from "react-icons/fa";
import axios from "axios";
import { UserOutlined } from "@ant-design/icons";
import { Avatar } from "antd";
import { Row, Col, Button } from "react-bootstrap";
import { Dropdown, Menu } from "antd";
import { ImSpoonKnife } from "react-icons/im";
import { useForm } from  'react-hook-form';
import { FaCartArrowDown } from "react-icons/fa";
import Card from "react-bootstrap/Card";
import Alert from 'react-bootstrap/Alert';
function Header() {
  
  const [alert, setAlert] = useState({ message: '', type: null });
   const {
         register,
         handleSubmit,
       
       } = useForm()
     
     const onSubmit = async (data) => {
      
    try {
      const res = await fetch("http://localhost:8000/contactdetail/createContacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });

      const result = await res.json();
      console.log("res", result);

      if (res.ok) {
        
       
       setAlert({ message: 'Send successfully!', type: 'success' });

      

        
      
        
      } else {
        console.log("Send failed:", result.message);
      
        setAlert({ message: 'Send failed. Please try again.', type: 'danger' });
      }

      setTimeout(() => {
        setAlert({ message: '', type: null });
      }, 3000);

    } catch (error) {
      console.log("Send  failed due to network or server error:", error);
    
      setAlert({ message: 'Network error. Please try again.', type: 'danger' });
      
      setTimeout(() => {
        setAlert({ message: '', type: null });
      }, 3000);
    }
  };


  
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActive] = useState("chicken");
  const [data, setData] = useState([]);
  const [items, setItem] = useState();
  
const AddtoCart = async (item) => {
  try {
    const userId = localStorage.getItem("id");
    await axios.post(`http://localhost:8000/cartdetails/add/${userId}`, {
      userId,
      productId: item._id
    });
    alert("Added to cart!");
  } catch (err) {
    console.log("Cart error", err);
  }
};

const goToCartPage = async () => {
  try {
    const userId = localStorage.getItem("id");
    console.log("added to cart")
    const res = await axios.get(`http://localhost:8000/cartdetails/users/${userId}`);
    navigate("/addtocart", { state: res.data.cart });

  } catch (err) {
    console.log("Fetch cart error", err);
  }
};




  console.log("items", items);

  const categories = ["chicken", "shawrma and pizza", "desserts"];
  const item = localStorage.getItem("token");
  const id = localStorage.getItem("id");
  console.log("item", item);

  useEffect(() => {
    fetchData();
    datafetch();
  }, []);

  const fetchData = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8000/admindetail/getalladmindetails"
      );
      setData(response?.data?.data);
    } catch (err) {
      console.error(err);
    }
  };
  const datafetch = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8000/admindetail/getonedetail/${id}`
      );
      setItem(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };
  const handleLogout = () => {
    localStorage.removeItem("token");
  
    window.location.reload();
    
  };

  const handleToggle = () => {
    setMenuOpen(true);
  };

  const handleClose = () => {
    setMenuOpen(false);
  };

  const filteredImages = data.filter((item) => item.category === activeTab);

  const menu = (
    <Menu>
      <Menu.Item key="profile">
        <h4> Profile</h4>
      </Menu.Item>
      <Menu.Item key="logout">
        <button onClick={handleLogout}>Logout</button>
      </Menu.Item>
    </Menu>
  );

  return (
    <div className="bg-image">
      <Navbar expand="lg" className="nav-header fixed-top">
        <Container>
          <div className="heading">
            <h1
              style={{
                color: "yellow",
                fontSize: "20px",
                fontWeight: "bold",
                marginTop: "10px",
              }}
            >
              bestFood
            </h1>
            <ImSpoonKnife
              size={30}
              style={{ color: "white", marginTop: "10px", marginLeft: "10px" }}
            />
          </div>

          <div className="mobile-menu-toggle">
            <button onClick={handleToggle} className="toggle-btn">
              <MdMenu size={30} />
            </button>
          </div>

          <Navbar.Collapse
            id="basic-navbar-nav"
            style={{ display: menuOpen ? "block" : "none" }}
          >
            <div className="mobiletoggle">
              <button onClick={handleClose} className="close-btn">
                <MdClose size={30} />
              </button>
            </div>

            <div className="heading-bar">
              <Nav>
                <Nav.Link
                  href="#header"
                  className={`bar-links ${
                    location.hash === "#header" ? "activate" : ""
                  }`}
                >
                  Home
                </Nav.Link>
                <Nav.Link
                  href="#about-us"
                  className={`bar-links ${
                    location.hash === "#about-us" ? "activate" : ""
                  }`}
                >
                  About
                </Nav.Link>
                <Nav.Link
                  href="#products"
                  className={`bar-links ${
                    location.hash === "#products" ? "activate" : ""
                  }`}
                >
                  Menu
                </Nav.Link>
               
                 <Nav.Link
                  href="/orderlist"
                  className={`bar-links ${
                    location.pathname === "/orderlist" ? "activate" : ""
                  }`}
                >
                  OrderList
                </Nav.Link>
                 <Nav.Link
                  href="#contactus"
                  className={`bar-links ${
                    location.hash === "#contactus" ? "activate" : ""
                  }`}
                >
                  Contact Us
                </Nav.Link>
              </Nav>
            </div>

            {item ? (
              <Dropdown
                overlay={menu}
                placement="bottomCenter"
                trigger={["click"]}
              >
                <div
                  style={{
                    display: "flex",

                    alignItems: "center",
                  }}
                >
                  <button
                    style={{
                      border: "none",
                      background: "transparent",
                      cursor: "pointer",
                    }}
                  >
                    <Avatar size={60} icon={<UserOutlined />} />
                    {items && (
                      <div className="d-flex">
                      <h5  className='fs-8'style={{ color: "white", marginTop: "5px" }}>
                        {items.fname} 
                      </h5>
                      <h5  className='fs-8 ms-2'style={{ color: "white", marginTop: "5px" }}>
                        {items.lname} 
                      </h5>
                      </div>
                    )}
                  </button>

                  <button
                    style={{
                      padding: "10px",

                      marginLeft: "20px",
                      marginTop: "5px",
                    }}
                    onClick={goToCartPage}
                  >
                    <FaCartArrowDown size={30} />
                  </button>
                </div>
              </Dropdown>
            ) : (
              <div className="login" style={{ width: "35%" }}>
                <button
                  className="login-btn"
                  onClick={() => navigate("/loginpages")}
                >
                  Login
                </button>
                <button
                  className="sign-btn"
                  onClick={() => navigate("/signupage")}
                >
                  Sign Up
                </button>
              </div>
            )}
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <div id="header">
        <Carousel>
          <Carousel.Item>
            <img
              className="images1"
              alt="none"
              src="https://themewagon.github.io/eatery/images/slider-image2.jpg"
            />
            <Carousel.Caption className="carsol1">
              <h1>Authentic Indian Cuisine</h1>
              <p>
                Spice up your taste buds with aromatic curries, sizzling
                tandoori, and traditional biryanis straight from India..
              </p>
              <button className="btn1">Taste India</button>
            </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item>
            <img
              className="images1"
              alt="none"
              src="https://themewagon.github.io/eatery/images/slider-image3.jpg"
            />
            <Carousel.Caption className="carsol1">
              <h1>Savor Chinese Street Food</h1>
              <p>
                Relish hot noodles, crispy spring rolls, and flavorful
                stir-fries bursting with Asian spices
              </p>
              <button className="btn1">Try China</button>
            </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item>
            <img
              className="images1"
              alt="none"
              src="https://themewagon.github.io/eatery/images/slider-image1.jpg"
            />
            <Carousel.Caption className="carsol1">
              <h1>Flavors of Italy</h1>
              <p>
                Enjoy wood-fired pizzas, creamy pastas, and cheesy delights
                inspired by Italian tradition.
              </p>
              <button className="btn1">Explore Italy</button>
            </Carousel.Caption>
          </Carousel.Item>
        </Carousel>
      </div>

      <div id="about-us" style={{ paddingBottom: "30px" }}>
        <Container>
          <h2 style={{ textAlign: "left", marginTop: "5%" }}>
            Welcome to our BestFood{" "}
            <span>
              {" "}
              <ImSpoonKnife
                size={30}
                style={{ color: "red", marginLeft: "10px" }}
              />
            </span>
          </h2>
          <div style={{ width: "100%" }} className="d-flex">
            <p
              style={{
                color: "black",
                textAlign: "left",
                fontSize: "20px",
                marginTop: "50px",
              }}
            >
              On her way she met a copy. The copy warned the Little Blind Text,
              that where it came from it would have been rewritten a thousand
              times and everything that was left from its origin would be the
              word "and" and the Little Blind Text should turn around and return
              to its own, safe country. But nothing the copy said could convince
              her and so it didn’t take long until a few insidious Copy Writers
              ambushed her, made her drunk with Longe and Parole and dragged her
              into their agency, where they abused her for their.
            </p>
            <img
              className="about-image"
              alt="none"
              style={{ marginLeft: "20%" }}
              src="https://themewagon.github.io/pizza/images/about.jpg"
            />
          </div>
        </Container>
      </div>

      <div
        id="products"
        style={{ textAlign: "center", margin: "30px 0", paddingBottom: "50px" }}
      >
        {categories.map((catego) => (
          <button
            key={catego}
            onClick={() => setActive(catego)}
            style={{
              margin: "30px 10px",
              padding: "10px 20px",
              borderRadius: "10px",
              border: "none",
              backgroundColor: activeTab === catego ? "#0d6efd" : "#e0e0e0",
              color: activeTab === catego ? "#fff" : "#000",
              fontWeight: "bold",
            }}
          >
            {catego}
          </button>
        ))}

        <Container>
          <Row >
            {Array.isArray(data) &&
              filteredImages.map((item) => (
                <Col lg={4} key={item.id} style={{marginTop:'20px'}}>
                  <Card style={{ width: "18rem" }} className="productdetails">
                    <Card.Img  variant="top" src={item.productimage} />
                    <Card.Body>
                      <Card.Title>{item.productname}</Card.Title>
                      <Card.Text>
                      {item.productprice}
                      </Card.Text>
                <Button className="cir" onClick={() => AddtoCart(item)}>
                      Add to cart
                    </Button>
                    </Card.Body>
                  </Card>

                  

                    
                      
                
                </Col>
              ))}
          </Row>
        </Container>
      </div>
  <div id="contactus">
      {alert.type && (
  <div className="toast-container">
    <Alert variant={alert.type}>{alert.message}</Alert>
  </div>
      )}
  <Container>
    <h3 className="contact-title">Contact Information</h3>
    <Row className="justify-content-center">
      <Col lg={4} className="mb-4">
        <div className="contact-info-card">
          <p>322 A ,Thadagam Main Road ,Opposite to GCT College</p>
          <p>Phone Number: 786435278</p>
          <p>Email: ranuga262004@gmail.com</p>
          <p>Website: www.bestFood.com</p>
          <div className="social-icons">
            <h2 className="social-title">Contact us</h2>
            <FaFacebook size={40} />
            <FaInstagramSquare size={40} />
            <FaTwitterSquare size={40} />
          </div>
        </div>
      </Col>
      <Col lg={6}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <label className="form-labels">
            Your Name
          </label>
          <input className="form-input" {...register("name", { required: true })} />
          <label className="form-labels">
            Email
          </label>
          <input className="form-input" {...register("email", { required: true })} />
          <label className="form-labels">
            Subject
          </label>
          <input className="form-input" {...register("subject", { required: true })} />
          <label className="form-labels">
            Message
          </label>
          <textarea className="form-textarea" {...register("message", { required: true })} />
          <Button type="submit" className="form-btn">Send message</Button>

        </form>
      </Col>
    </Row>
  </Container>
</div>
    </div>
  );
}

export default Header;
