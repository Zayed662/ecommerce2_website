import React from 'react';

function ProductDetailsLoading() {
  return (
    <div className='loading-Item'>
      <div className="item-details">
        <div className="container">
          <div className="images-item skeleton"> </div>

          <div className="details-item">
            <h5 className=' loading-TextDetailsItem  skeleton'></h5>
            <h5 className=' loading-TextDetailsItem  skeleton'></h5>
            <h5 className=' loading-TextDetailsItem  skeleton'></h5>
            <h5 className=' loading-TextDetailsItem  skeleton'></h5>
            <h5 className=' loading-TextDetailsItem  skeleton'></h5>
             <h5 className=' loading-TextDetailsItem  skeleton'></h5>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailsLoading;
