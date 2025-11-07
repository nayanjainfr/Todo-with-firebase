export const inputAndButtonStyles = {
  width: "100%",
  minHeight: "48px",
  borderRadius: "123px",
  fontWeight: 500,
  backgroundColor: "white",
  fontFamily: '"Plus Jakarta Sans", sans-serif',

  "& .MuiOutlinedInput-root": {
    borderRadius: "123px",
    paddingLeft: "12px",
    paddingRight: "8px",
    "& fieldset": {
      borderColor: "#dcdcdc",
    },
    "&:hover fieldset": {
      borderColor: "#6C63FF",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#6C63FF",
      borderWidth: "2px",
    },
  },
  "& .MuiInputBase-input": {
    padding: "12px 0",
  },
};

export const buttonStyles = {
  borderRadius: "35px",
  height: "48px",
  fontWeight: 700,
  fontSize: "16px",
  fontFamily: '"Plus Jakarta Sans", sans-serif',
  textTransform: "none",
  backgroundColor: "#6C63FF",
  "&:hover": {
    backgroundColor: "#5a4bd3",
  },
};
