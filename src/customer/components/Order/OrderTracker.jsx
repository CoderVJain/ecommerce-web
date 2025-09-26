import { Stepper, Step, StepLabel } from '@mui/material';
import React from 'react';

const steps = [
  'Placed',
  'Order Confirmed',
  'Shipped',
  'Out of Delivery',
  'Delivered'
];

const OrderTracker = ({ activeStep }) => {
  return (
    <div className="w-full max-w-lg mx-auto p-4">
      <Stepper activeStep={activeStep} alternativeLabel>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
    </div>
  );
};

export default OrderTracker;