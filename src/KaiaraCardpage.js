import React from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';

function KaiaraCardpage() {

    const cardImages=[
        {id:1,
         image:"https://images.pexels.com/photos/2113994/pexels-photo-2113994.jpeg?cs=srgb&dl=pexels-joey-nguy%E1%BB%85n-2113994.jpg&fm=jpg",
         title:'modernwatch',
         des:"Words to describe a watch encompass a wide range of qualities and features. From classic and elegant to modern",


        },
        {id:2,
         image:"https://images.pexels.com/photos/2113994/pexels-photo-2113994.jpeg?cs=srgb&dl=pexels-joey-nguy%E1%BB%85n-2113994.jpg&fm=jpg",
         title:'modernwatch',
         des:"Words to describe a watch encompass a wide range of qualities and features. From classic and elegant to modern",
         

        },
        {id:3,
         image:"https://images.pexels.com/photos/2113994/pexels-photo-2113994.jpeg?cs=srgb&dl=pexels-joey-nguy%E1%BB%85n-2113994.jpg&fm=jpg",
         title:'modernwatch',
         des:"Words to describe a watch encompass a wide range of qualities and features. From classic and elegant to modern",
         

        },
        {id:4,
         image:"https://images.pexels.com/photos/2113994/pexels-photo-2113994.jpeg?cs=srgb&dl=pexels-joey-nguy%E1%BB%85n-2113994.jpg&fm=jpg",
         title:'modernwatch',
         des:"Words to describe a watch encompass a wide range of qualities and features. From classic and elegant to modern",
         

        },
        {id:5,
         image:"https://images.pexels.com/photos/2113994/pexels-photo-2113994.jpeg?cs=srgb&dl=pexels-joey-nguy%E1%BB%85n-2113994.jpg&fm=jpg",
         title:'modernwatch',
         des:"Words to describe a watch encompass a wide range of qualities and features. From classic and elegant to modern",
         

        },
        {id:6,
         image:"https://images.pexels.com/photos/2113994/pexels-photo-2113994.jpeg?cs=srgb&dl=pexels-joey-nguy%E1%BB%85n-2113994.jpg&fm=jpg",
         title:'modernwatch',
         des:"Words to describe a watch encompass a wide range of qualities and features. From classic and elegant to modern",
         

        },
       
        {id:7,
         image:"https://images.pexels.com/photos/2113994/pexels-photo-2113994.jpeg?cs=srgb&dl=pexels-joey-nguy%E1%BB%85n-2113994.jpg&fm=jpg",
         title:'modernwatch',
         des:"Words to describe a watch encompass a wide range of qualities and features. From classic and elegant to modern",
         

        },
        {id:8,
         image:"https://images.pexels.com/photos/2113994/pexels-photo-2113994.jpeg?cs=srgb&dl=pexels-joey-nguy%E1%BB%85n-2113994.jpg&fm=jpg",
         title:'modernwatch',
         des:"Words to describe a watch encompass a wide range of qualities and features. From classic and elegant to modern",
         

        },
    ]
  return (
    <div className='p-5'>
        <h4 className='mt-5'>Cart Page</h4>
        <Container>
        <Row>
            {cardImages.map((items)=>(
                <Col key={items.id} lg={3}>
                    <Card style={{ width: '18rem',marginTop:'20px' }}>
                     <Card.Img variant="top" src={items.image} />
                      <Card.Body>
                        <Card.Title>{items.title}</Card.Title>
                        <Card.Text>{items.des}</Card.Text>
                        <Button variant='primary' style={{fontWeight:'bold'}}>Add to cart</Button>
                      </Card.Body>
                    </Card>
                </Col>
            ))}
        </Row>
         </Container>
    
    
    </div>

  )
}

export default KaiaraCardpage