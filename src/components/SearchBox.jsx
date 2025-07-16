// components/SearchBox.jsx
import React from 'react';
import { TextField, InputAdornment } from '@mui/material';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';

const SearchBox = ({ value, onChange }) => {
  return (
    <TextField
      fullWidth
      size="small"
      placeholder="Search note..."
      value={value}
      onChange={onChange}
      variant="outlined"
      sx={{
        '& .MuiOutlinedInput-root': {
          borderRadius: '8px',
          color: '#6C63FF',
          fontWeight: '500',
        },
      }}
      InputProps={{
        endAdornment: (
          <InputAdornment position="end">
            <SearchOutlinedIcon sx={{ color: '#6C63FF' }} />
          </InputAdornment>
        ),
      }}
    />
  );
};

export default SearchBox;
