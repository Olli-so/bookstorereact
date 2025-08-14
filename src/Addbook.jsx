
import { useState } from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';

function AddTodo(props) {
  const [open, setOpen] = useState(false);
  const [book, setBook] = useState({author: '',isbn: '',price: '',title: '',year: ''})

  const openDialog = () => {
    setOpen(true);
  }

  const closeDialog = () => {
    setOpen(false);
  }

  const inputChanged = (event) => {
    setBook({...book, [event.target.name]: event.target.value})
  }

  const saveDialog = () => {
    props.addTodo(book)
    handleClose()
  }

  return(
    <>
      <Dialog open={open}>
        <DialogTitle>New book</DialogTitle>
        <DialogContent>
        </DialogContent>
        <DialogActions>
          <Button color="primary" onClick={closeDialog}>Cancel</Button>
          <Button color="primary" onClick={saveDialog}>Save</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default AddTodo;