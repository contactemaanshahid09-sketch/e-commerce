import React from 'react'
import './DescriptionBox.css'

const DescriptionBox = () => {
  return (
    <div className='descriptionbox'>
        <div className="descriptionbox-navigator">
            <div className="descriptionbox-nav-box">Description</div>
            <div className="descriptionbox-nav-box fade">Reviews (122) </div>
        </div>
        <div className="descriptionbox-description">
            <p>An e-commerce website is an online storefront where businesses sell products or services directly 
                to customers over the internet, offering convenience by allowing purchases from anywhere at any 
                time. These digital platforms function as the online equivalent of a physical store, featuring 
                elements like product catalogs, secure payment systems, customer reviews, and order tracking to 
                facilitate the entire shopping experience.
            </p>
            <p>Key advantages include reaching a global audience and providing 24/7 operation, allowing businesses 
                to expand their customer base and sales opportunities without the limitations of geographical 
                boundaries.</p>
        </div>
      
    </div>
  )
}

export default DescriptionBox 
