
import Flex from "./Flex"
import { FaStar } from "react-icons/fa";
import { CiHeart } from "react-icons/ci";
import { BsEye } from "react-icons/bs";
import { useNavigate } from "react-router";
import { Rate } from 'antd';
import { useDispatch, useSelector } from "react-redux";
import { CartReducer, SubTotalReducer } from "../ProductSlices/ProductSlices";
import { HeartReducer } from "../ProductSlices/ProductSlices";
import { ToastContainer, toast, Bounce } from 'react-toastify';



const Card = ({ img, title, discountprice, price, discountpercent, review, id, productDetails }) => {



    let navigate = useNavigate();
    let dispatch = useDispatch();

    const data = useSelector((state) => state.Allproducts.cart);


    console.log(data)


    function handleproductDetails() {
        navigate(`/productdetails/${id}`)
    }

    const notify = (matchitem) => {
        matchitem == undefined ?
         toast.success('succesfully add to cart', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
                transition: Bounce,
            }) :
               toast.warn('Already Added to cart', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                transition: Bounce,
            }) 
           
     
    }

    const handleAddToCart = () => {
        dispatch(CartReducer({ ...productDetails, quan: 1 }))
        let matchitem = data.find((item) => item.id === id)
        notify(matchitem)
        dispatch(SubTotalReducer())
    }

    const handleHeart = () => {
        dispatch(HeartReducer())
    }


    return (
        <>
            <div className="w-[270px] h-[350px]   group " >
                <div className="relative overflow-hidden">
                    <img src={img} alt="" onClick={handleproductDetails} />
                    <div className="absolute top-0 left-0 w-full">
                        <h2 className="bg-primary font-pops text-xs py-1 px-3 inline text-white rounded-[5px] absolute top-3 left-3">-{discountpercent}%</h2>
                        <div className="absolute top-3 right-3 h-[76px]  ">
                            <div className="w-[34px] h-[34px] bg-white rounded-full flex pl-1 items-center  ">
                                <CiHeart onClick={handleHeart} className="w-[24px] h-[24px] cursor-pointer hover:bg-primary " />
                            </div>
                            <div className="w-[34px] h-[34px] bg-white rounded-full flex pl-1 items-center mt-[8px]">
                                <BsEye className="w-[24px] h-[24px]" />

                            </div>

                        </div>
                    </div>
                    <div onClick={handleAddToCart} className="cursor-pointer font-pops font-medium bg-black text-white py-2 text-center w-full absolute -bottom-10 group-hover:bottom-0 duration-150 ease-in-out ">
                        <button className="cursor-pointer">Add to cart</button>
                    </div>
                </div>

                <h2 className="font-pops text-[18px] tracking-[0.5px] font-semibold mt-4">{title}</h2>
                <Flex className="flex gap-3 font-[Poppins] text-[16px] font-medium mt-2">
                    <h3 className="text-[#db4444]">${discountprice}</h3>
                    <h3 className="text-[#7f7f7f] line-through">${price}</h3>
                </Flex>

                <div className="flex gap-1 items-center mt-2">
                    <Rate allowHalf defaultValue={review} />
                    <p className="ml-2 text-[#7f7f7f] text-[14px] font-semibold">({review})</p>
                </div>
            </div>

        </>
    )
}

export default Card
