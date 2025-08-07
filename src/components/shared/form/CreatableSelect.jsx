import { Controller } from 'react-hook-form';
import ReactCreatableSelect from 'react-select/creatable';

export default function CreatableSelect({
  form,
  name,
  placeholder,
  options,
  ...props
}) {
  return (
    <Controller
      name={name}
      control={form.control}
      render={({ field }) => (
        <ReactCreatableSelect
          {...field}
          isMulti
          isClearable
          isSearchable
          className="react-select-container"
          classNamePrefix="react-select"
          placeholder={placeholder || 'Select options'}
          styles={{
            control: (base) => ({
              ...base,
              background: '#091820',
              borderColor: 'rgba(255,255,255,0.2)',
              borderRadius: '0.375rem',
              padding: '0.25rem',
              '&:hover': {
                borderColor: 'rgba(255,255,255,0.2)',
              },
              '&:focus-within': {
                borderColor: 'white',
                boxShadow: '0 0 0 0.1px rgba(255,255,255,0.8)',
              },
            }),
            menu: (base) => ({
              ...base,
              background: '#091820',
              color: 'white',
              opacity: 0.95,
              zIndex: 9999, // Added high z-index
              position: 'absolute', // Ensure menu is positioned above other elements
            }),
            menuPortal: (base) => ({
              // Added menuPortal styles
              ...base,
              zIndex: 9999,
            }),
            option: (base, state) => ({
              ...base,
              background: state.isFocused ? 'rgba(255,255,255,0.2)' : '#091820',
              '&:hover': {
                background: 'rgba(255,255,255,0.2)',
              },
              opacity: 0.95,
              cursor: 'pointer', // Added cursor pointer
            }),
            multiValue: (base) => ({
              ...base,
              background: 'rgba(255,255,255,0.2)',
              opacity: 0.95,
            }),
            multiValueLabel: (base) => ({
              ...base,
              color: 'white',
            }),
            input: (base) => ({
              ...base,
              color: 'white',
            }),
          }}
          menuPortalTarget={document.body} // Added menu portal target
          options={options}
          {...props}
        />
      )}
    />
  );
}
