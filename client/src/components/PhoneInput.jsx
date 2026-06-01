import { useEffect, useRef } from 'react';
import intlTelInput from 'intl-tel-input';
import 'intl-tel-input/build/css/intlTelInput.css';

export default function PhoneInput({ value, onChange, id, required }) {
  const inputRef = useRef(null);
  const itiRef = useRef(null);

  useEffect(() => {
    if (inputRef.current && !itiRef.current) {
      itiRef.current = intlTelInput(inputRef.current, {
        initialCountry: 'us',
        preferredCountries: ['us', 'gb', 'ca', 'au'],
        separateDialCode: true,
        utilsScript: 'https://cdn.jsdelivr.net/npm/intl-tel-input@24.0.0/build/js/utils.js'
      });
    }

    return () => {
      if (itiRef.current) {
        itiRef.current.destroy();
        itiRef.current = null;
      }
    };
  }, []);

  const handleChange = () => {
    if (itiRef.current) {
      const number = itiRef.current.getNumber();
      onChange(number);
    }
  };

  return (
    <input
      ref={inputRef}
      id={id}
      type="tel"
      required={required}
      onChange={handleChange}
      onBlur={handleChange}
      style={{
        width: '100%',
        padding: '8px 12px',
        fontSize: '14px',
        border: '1px solid #ccc',
        borderRadius: '4px',
        boxSizing: 'border-box'
      }}
    />
  );
}
