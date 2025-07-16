import React from 'react'
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField
} from '@mui/material'

const DialogComponent = ({
  open,
  title,
  value,
  onChange,
  onSubmit,
  onClose,
  cancelText = 'Cancel',
  submitText = 'ADD',
}) => {
  return (
    <Dialog open={open} onClose={onClose} keepMounted>
      <DialogTitle sx={{ textAlign: 'center', fontWeight: 'bold' }}>
        {title}
      </DialogTitle>

      <form onSubmit={onSubmit}>
        <DialogContent>
          <TextField
            fullWidth
            value={value}
            onChange={onChange}
            placeholder="Input your todo..."
            variant="outlined"
            sx={{ mt: 1 }}
          />
        </DialogContent>

        <DialogActions sx={{ justifyContent: 'space-between', px: 3, pb: 2 }}>
          <Button onClick={onClose} variant="outlined">
            {cancelText}
          </Button>
          <Button type="submit" variant="contained">
            {submitText}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  )
}

export default DialogComponent