import React, { useEffect } from "react";
import { TextField, Button, Grid } from "@mui/material";
import AddressCard from "../AddressCard/AddressCard";
import { useDispatch, useSelector } from "react-redux";
import { createOrder } from "../../../State/Order/orderSlice";
import { getAddresses, saveAddress } from "../../../State/Address/addressSlice";
import { useNavigate } from "react-router-dom";

const AddDeliveryForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { order } = useSelector((store) => store.order);
  const { addresses, loading } = useSelector((store) => store.address);

  // Fetch addresses on mount
  useEffect(() => {
    dispatch(getAddresses());
  }, [dispatch]);

  // Handle selecting an existing address
  const handleExistingAddressSubmit = (address) => {
    if (!address) return;
    dispatch(createOrder({ address, navigate }));
  };

  // Handle submitting new address from form
  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    const address = {
      firstName: data.get("firstName"),
      lastName: data.get("lastName"),
      streetAddress: data.get("address"),
      city: data.get("city"),
      state: data.get("state"),
      zipCode: data.get("zip"),
      mobile: data.get("phoneNumber"),
    };

    // Save address in Redux and backend
    dispatch(saveAddress(address));
    dispatch(createOrder({ address, navigate }));
  };

  return (
    <div className="w-full p-6">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* LEFT SIDE - Existing Addresses */}
        <div className="w-full lg:w-5/12 border rounded-xl shadow-md p-4">
          {loading && <p>Loading addresses...</p>}
          {!loading && addresses.length === 0 && <p>No saved addresses found.</p>}
          {!loading &&
            addresses.map((addr) => (
              <div key={addr.id} className="mb-4">
                <AddressCard address={addr} />
                <Button
                  variant="contained"
                  className="!bg-purple-600 !hover:bg-purple-700 !rounded-xl !mt-2"
                  onClick={() => handleExistingAddressSubmit(addr)}
                >
                  DELIVER HERE
                </Button>
              </div>
            ))}

          {/* If an order already exists, show selected shipping address */}
          {order?.shippingAddress && (
            <div className="mt-4">
              <h3 className="font-semibold mb-2">Selected Address:</h3>
              <AddressCard address={order.shippingAddress} />
              <Button
                variant="contained"
                className="!bg-purple-600 !hover:bg-purple-700 !rounded-xl !mt-2"
                onClick={() => handleExistingAddressSubmit(order.shippingAddress)}
              >
                DELIVER HERE
              </Button>
            </div>
          )}
        </div>

        {/* RIGHT SIDE - New Address Form */}
        <div className="w-full lg:w-7/12 border rounded-xl shadow-md p-6">
          <form onSubmit={handleSubmit}>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField name="firstName" label="First Name" fullWidth required />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField name="lastName" label="Last Name" fullWidth required />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  name="address"
                  label="Address"
                  fullWidth
                  required
                  multiline
                  rows={4}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField name="city" label="City" fullWidth required />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField name="state" label="State / Province / Region" fullWidth required />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField name="zip" label="Zip / Postal Code" fullWidth required />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField name="phoneNumber" label="Phone Number" fullWidth required />
              </Grid>
              <Button
                variant="contained"
                fullWidth
                className="!bg-purple-600 !hover:bg-purple-700 !rounded-xl !mt-6"
                type="submit"
              >
                DELIVER HERE
              </Button>
            </Grid>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddDeliveryForm;
