import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import ReactPaginate from 'react-paginate';
import Card from '../Components/Card'
import { useSelector } from 'react-redux';

const Pagination = ({ itemsPerPage }) => {

   const products = useSelector((state) => state.Allproducts.value)

    const items = products

  function Items({ currentItems }) {
  return (
    <>
      {currentItems &&
        currentItems.map((item,idx) => (
             <Card 
                key={idx}
                id={item.id}
                productDetails={item}
                img={item.thumbnail}
                title={item.title}
                price={Math.floor(item.price / ( 1- item.discountPercentage / 100))}
                discountprice={item.price}
                discountpercent={item.discountPercentage}
                review={item.reviews.length}
                />
        ))}
    </>
  );
}


  const [itemOffset, setItemOffset] = useState(0);
  const endOffset = itemOffset + itemsPerPage;
  const currentItems = items.slice(itemOffset, endOffset);
  const pageCount = Math.ceil(items.length / itemsPerPage);
  const handlePageClick = (event) => {
    const newOffset = (event.selected * itemsPerPage) % items.length;
    setItemOffset(newOffset);
  };

  return (
           <>
      <Items currentItems={currentItems} />
      <ReactPaginate
        breakLabel="..."
        nextLabel=""
        onPageChange={handlePageClick}
        pageRangeDisplayed={5}
        pageCount={pageCount}
        previousLabel=""
        renderOnZeroPageCount={null}
        className='flex gap-5 text-white absolute bottom-[-120px] left-[-30px]'
        pageClassName='bg-black py-.5 px-6.25 cursor-pointer'
      />
    </>
  )
}

export default Pagination
