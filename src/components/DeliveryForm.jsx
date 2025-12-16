import { useState } from 'react';
import Button from './Button';
import './DeliveryForm.css';

/**
 * Delivery information form
 * Simple, stacked form fields with large inputs for easy touch
 *
 * Props:
 * - deliveryInfo: Current delivery info state
 * - onUpdateInfo: Callback to update delivery info fields
 * - onSubmit: Callback when form is submitted
 * - onBack: Callback to return to order summary
 */
function DeliveryForm({ deliveryInfo, onUpdateInfo, onSubmit, onBack }) {
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!deliveryInfo.name.trim()) {
      newErrors.name = 'Please enter your name';
    }

    if (!deliveryInfo.phone.trim()) {
      newErrors.phone = 'Please enter your phone number';
    } else if (!/^[\d\s\-\(\)]+$/.test(deliveryInfo.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!deliveryInfo.address.trim()) {
      newErrors.address = 'Please enter your delivery address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit();
    }
  };

  const handleChange = (field) => (e) => {
    onUpdateInfo(field, e.target.value);
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  return (
    <div className="delivery-form screen fade-in">
      {/* Header */}
      <header className="page-header">
        <h1 className="page-title">Where Should We Deliver?</h1>
        <p className="page-subtitle">Enter your delivery details below</p>
      </header>

      {/* Form */}
      <form onSubmit={handleSubmit} className="form" noValidate>
        {/* Full Name */}
        <div className="form-group">
          <label htmlFor="name" className="form-label">
            Full Name <span className="required">*</span>
          </label>
          <input
            type="text"
            id="name"
            className={`form-input ${errors.name ? 'form-input--error' : ''}`}
            value={deliveryInfo.name}
            onChange={handleChange('name')}
            placeholder="Enter your full name"
            autoComplete="name"
            aria-required="true"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && (
            <p id="name-error" className="error-message" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        {/* Phone Number */}
        <div className="form-group">
          <label htmlFor="phone" className="form-label">
            Phone Number <span className="required">*</span>
          </label>
          <input
            type="tel"
            id="phone"
            className={`form-input ${errors.phone ? 'form-input--error' : ''}`}
            value={deliveryInfo.phone}
            onChange={handleChange('phone')}
            placeholder="(555) 123-4567"
            autoComplete="tel"
            aria-required="true"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
          />
          {errors.phone && (
            <p id="phone-error" className="error-message" role="alert">
              {errors.phone}
            </p>
          )}
          <p className="helper-text">We'll call if we have questions about your order</p>
        </div>

        {/* Delivery Address */}
        <div className="form-group">
          <label htmlFor="address" className="form-label">
            Delivery Address <span className="required">*</span>
          </label>
          <input
            type="text"
            id="address"
            className={`form-input ${errors.address ? 'form-input--error' : ''}`}
            value={deliveryInfo.address}
            onChange={handleChange('address')}
            placeholder="123 Main St, Apt 4, City, State"
            autoComplete="street-address"
            aria-required="true"
            aria-invalid={!!errors.address}
            aria-describedby={errors.address ? 'address-error' : undefined}
          />
          {errors.address && (
            <p id="address-error" className="error-message" role="alert">
              {errors.address}
            </p>
          )}
        </div>

        {/* Delivery Notes (Optional) */}
        <div className="form-group">
          <label htmlFor="notes" className="form-label">
            Delivery Notes <span className="optional">(optional)</span>
          </label>
          <textarea
            id="notes"
            className="form-input"
            value={deliveryInfo.notes}
            onChange={handleChange('notes')}
            placeholder="Gate code, leave at door, ring doorbell, etc."
            rows={3}
          />
        </div>

        {/* Action buttons */}
        <div className="form-actions">
          <Button type="button" variant="outline" onClick={onBack}>
            Back to Order
          </Button>
          <Button type="submit">
            Place Order
          </Button>
        </div>
      </form>
    </div>
  );
}

export default DeliveryForm;
