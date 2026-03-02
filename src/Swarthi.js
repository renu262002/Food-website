import React from 'react';
import '../src/Swathi.css';
import { Row,Col } from 'react-bootstrap';

function Swarthi() {
   const items=[
    {
        id:1,
        title:'red',
        des:'red is warning color',
    },
    {
        id:2,
        title:'red',
        des:'red is warning color',
    },
    {
        id:2,
        title:'red',
        des:'red is warning color',
    }
   ]
  return (
    <div className='gg'>
        <Row>
           {items.map((item)=>(
            <Col lg={4} key={item.id}>
              <div>
                <h1>{item.title}</h1>
                <p>{item.des}</p>
              </div>
            </Col>
           ))}
        </Row>
        
    </div>
  )
}

export default Swarthi;