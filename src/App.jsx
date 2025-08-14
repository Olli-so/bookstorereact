import { useEffect, useState } from 'react'
import './App.css'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import TextField from '@mui/material/TextField';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import SaveIcon from '@mui/icons-material/Save';
import { DataGrid } from '@mui/x-data-grid';
import { Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';

function App() {
  // MAKE BOOKS STATE ARRAY 
  const [books, setBooks] = useState([])
  const [open, setOpen] = useState(false);
  const [book, setBook] = useState({author: '',isbn: '',price: '',title: '',year: ''})

  // FETCH BOOKS TO ARRAY
  //  - MAKE SURE ID IS HANDLED 
  const fetchBooks = () => {
    fetch('https://bookstore-15ca2-default-rtdb.europe-west1.firebasedatabase.app/books/.json')
    .then(response => response.json())
    .then(data => addIDs(data))
    .catch(err => console.error(err))
  }

  const addIDs = (data) => {
    if(!data) return setBooks([])
    const Keys = Object.keys(data)
    const valueKeys = Object.values(data).map((book, index) => 
      Object.defineProperty(book, 'id', {value: Keys[index]}))
    setBooks(valueKeys)
  }
  //  - CALL FETCH USING USEEFFECT
  useEffect(() => {
    fetchBooks()
  }, [])

  // CREATE ADD BOOK FUNCTIONALITY USING DIALOG
  //  - CHECK FIREBASE IF BOOK ADDED 
   const addBook = (newBook) => {
    fetch('https://bookstore-15ca2-default-rtdb.europe-west1.firebasedatabase.app/books/.json', {
      method: 'POST', body: JSON.stringify(newBook)
    })
    .then(response => fetchBooks())
    .catch(err => console.error(err))
  }

  // CREATE DELETE BOOK FUNCTIONALITY
  //  - RENDER ICON EACH ROW FOR DELETION
  //    - RENDER BUTTON IN ID ROW, HIDE ID, UNSORTABLE/FILTERABLE
  const deleteBook = (id) => {
    fetch(`https://bookstore-15ca2-default-rtdb.europe-west1.firebasedatabase.app/books/${id}.json`, {
      method: 'DELETE',
    })
    .then(response => fetchBooks())
    .catch(err => console.error(err))
    //console.log('test')
  }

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
    addBook(book)
    closeDialog()
  }


  // CREATE UI FOR DISPLAYING BOOKS 
  //  - DEFINE COLUMNS (ADD REMOVE BUTTON LATER) 
  const columns = [
    {field: 'title', headerName: 'Title', align: 'center', width: 200},
    {field: 'author', headerName: 'Author', align: 'center', width: 200},
    {field: 'year', headerName: 'Year', align: 'center'},
    {field: 'isbn', headerName: 'Isbn', align: 'center', width: 200},
    {field: 'price', headerName: 'Price', align: 'center'},
    {
      field: 'id',
      headerName: '',
      sortable: false,
      filterable: false,
      hideable: false, 
      disableColumnMenu: true,
      align: 'center',
      renderCell: (params) => (
          <IconButton
            color="error"
            sx={{ borderRadius: 0}}
            edge="end"
            onClick={() => deleteBook(params.value)}> 
            <DeleteIcon></DeleteIcon>
          </IconButton>
        )
    }
  ] 
  return (
    <>
    <AppBar position="static">
      <Toolbar>
        <Typography variant='h4' sx={{textShadow: 10}}>
          Bookstore
        </Typography>
        <Button 
        sx={{border: 2, fontWeight: 'bold', color: 'white', marginLeft: 'auto'}}
        startIcon={<SaveIcon/>}
        onClick={openDialog}>Add book</Button>
      </Toolbar>
    </AppBar>
    <Dialog open={open}>
      <DialogTitle>New book</DialogTitle>
      <DialogContent>
        <TextField name='author' label='Author' value={book.author} onChange={inputChanged}></TextField>
        <TextField name='isbn' label='isbn' value={book.isbn} onChange={inputChanged}></TextField>
        <TextField name='price' label='price' value={book.price} onChange={inputChanged}></TextField>
        <TextField name='title' label='title' value={book.title} onChange={inputChanged}></TextField>
        <TextField name='year' label='year' value={book.year} onChange={inputChanged}></TextField>
      </DialogContent>
      <DialogActions>
        <Button color="primary" onClick={closeDialog}>Cancel</Button>
        <Button color="primary" onClick={saveDialog}>Save</Button>
      </DialogActions>
    </Dialog>
    <DataGrid 
    sx={{
      borderRadius: 0
    }}
    columns={columns}
    rows={books}
    disableRowSelectionOnClick>
    </DataGrid>
    </>
  )
}

export default App
