import React from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Box,
} from "@mui/material";

const DialogComponent = ({
  open,
  title,
  value,
  onChange,
  onSubmit,
  onClose,
  placeholder,
  cancelText = "Cancel",
  submitText = "ADD",
}) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      keepMounted
      PaperProps={{
        sx: {
          width: "500px",
          height: "289px",
          flexShrink: 0,
          borderRadius: "16px",
          backgroundColor: "#F7F7F7",
          p: 2,
          position: "relative",
        },
      }}
    >
      <DialogTitle
        sx={{
          textAlign: "center",
          pb: 1,
          fontFamily: "Kanit",
          fontSize: "24px",
          fontStyle: "normal",
          fontWeight: "500",
          textTransform: "uppercase",
        }}
      >
        {title}
      </DialogTitle>

      <form onSubmit={onSubmit} style={{ height: "100%" }}>
        <DialogContent sx={{ pb: 8 }}>
          <TextField
            fullWidth
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            variant="outlined"
            sx={{ mt: 1 }}
          />
        </DialogContent>

    
        <Box
          sx={{
            position: "absolute",
            bottom: 16,
            left: 24,
          }}
        >
          <Button onClick={onClose} variant="outlined">
            {cancelText}
          </Button>
        </Box>

        <Box
          sx={{
            position: "absolute",
            bottom: 16,
            right: 24,
          }}
        >
          <Button type="submit" variant="contained">
            {submitText}
          </Button>
        </Box>
      </form>
    </Dialog>
  );
};

export default DialogComponent;
