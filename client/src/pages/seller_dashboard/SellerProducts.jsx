import React, { useState, useEffect } from "react";
import Spinner from "../../components/loading/Spinner";
import { notify } from "../../utils/helper/notification";
import { useDispatch } from "react-redux";
import { editProductDetails } from "../../redux/actions";
import { Link, useNavigate } from "react-router-dom";
import TableSkeleton from "../../components/skeleton/TableSkeleton";
import EmptyStateText from "../../components/empty_state/EmptyStateText";
import Heading from "../../components/heading/Heading";
import useProducts from "../../hooks/products/useProducts";

function SellerProducts() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { getSellerProducts, deleteProduct } = useProducts();

  const [isDeleting, setIsDeleting] = useState(false);
  const [data, setData] = useState([]);
  const [isDataUpdated, setIsDataUpdated] = useState(false);
  const [isDataFetching, setIsDataFetching] = useState(true);
  const [indexOfProduct, setIndexOfProduct] = useState(-1);

  const handleDelete = async (productId, index) => {
    if (!isDeleting) {
      setIndexOfProduct(index);
      setIsDeleting(true);
      await deleteProduct(productId);
      setIsDataUpdated(true);
      setIndexOfProduct(-1);
      setIsDeleting(false);
    } else {
      notify("Please wait", "info");
    }
  };

  const getProducts = async () => {
    try {
      let productData = await getSellerProducts();

      console.log("PRODUCT DATA:", productData);

      if (!productData) {
        setData([]);
      } else {
        setData(productData);
      }

      setIsDataFetching(false);
    } catch (error) {
      console.log("Error fetching products:", error);
      setData([]);
      setIsDataFetching(false);
    }
  };

  useEffect(() => {
    setIsDataUpdated(false);
    getProducts();
  }, [isDataUpdated]);

  return (
    <>
      <Heading text={"Your Products"} textAlign="text-left" />

      <div className="w-full flex flex-col gap-2 md:flex-row items-center justify-between px-4">
        <div className="mt-1 relative w-full md:w-96">
          <input
            type="text"
            className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-cyan-600 focus:border-cyan-600 block w-full p-2.5"
            placeholder="Search for products (Coming soon)"
          />
        </div>

        <Link to="add" className="w-full md:w-fit text-center">
          <div className="text-md py-2 px-4 text-white rounded cursor-pointer bg-sky-700">
            Add Product
          </div>
        </Link>
      </div>

      <div className="flex flex-col overflow-x-auto w-full">
        <div className="min-w-full py-2">
          {isDataFetching ? (
            <TableSkeleton />
          ) : data?.length === 0 ? (
            <EmptyStateText text="No products found. Add your products!" />
          ) : (
            <table className="text-center text-sm font-light w-full">
              <thead className="border-b font-medium bg-gray-100">
                <tr>
                  <th>#</th>
                  <th>Image</th>
                  <th>Category</th>
                  <th>Product Name</th>
                  <th>Shelf Life</th>
                  <th>Quantity Left</th>
                  <th>Location</th>
                  <th>Delivery Radius</th>
                  <th>Min Order Qty</th>
                  <th>Measuring Unit</th>
                  <th>Price/Unit</th>
                  <th>Description</th>
                  <th>Operation</th>
                </tr>
              </thead>

              <tbody>
                {data?.map((item, index) => {
                  const coords = item?.location?.coordinates || [];
                  const longitude = coords[0];
                  const latitude = coords[1];

                  return (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td>
                        <img src={item?.image} alt="img" width="50" />
                      </td>
                      <td>{item?.category}</td>
                      <td>{item?.name}</td>
                      <td>{item?.shelfLife}</td>
                      <td>
                        {item?.quantity}
                        {item?.measuringUnit ? ` ${item?.measuringUnit}` : ""}
                      </td>
                      <td>
                        {latitude != null && longitude != null
                          ? `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`
                          : "N/A"}
                      </td>
                      <td>{item?.deliveryRadius ? `${item.deliveryRadius} km` : "N/A"}</td>
                      <td>
                        {item?.minimumOrderQuantity}
                        {item?.measuringUnit ? ` ${item.measuringUnit}` : ""}
                      </td>
                      <td>{item?.measuringUnit}</td>
                      <td>
                        {item?.pricePerUnit != null
                          ? `Rs. ${item.pricePerUnit}/${item?.measuringUnit || "unit"}`
                          : "N/A"}
                      </td>
                      <td>{item?.description || "-"}</td>
                      <td>
                      <button
                        onClick={() => {
                          dispatch(editProductDetails(item));
                          navigate("edit");
                        }}
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(item?._id, index)}
                      >
                        {indexOfProduct === index ? (
                          <Spinner width="w-5" color="#ffffff" />
                        ) : (
                          "Delete"
                        )}
                      </button>
                    </td>
                  </tr>
                );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  );
}

export default SellerProducts;