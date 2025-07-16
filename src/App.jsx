import React, { useState } from "react";
import {
  Container,
  Typography,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  TextField,
  Checkbox,
} from "@mui/material";
import SpeedDialIcon from "@mui/material/SpeedDialIcon";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import empty from "../public/emptyimg.svg";
import DialogComponent from "./components/DialogComponent";
import SearchBox from "./components/SearchBox";

export default function App() {
  const [open, setOpen] = useState(false);
  const [todos, setTodos] = useState([{ text: "default", completed: false }]);
  const [inputValue, setInputValue] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [clickedID, setClickedID] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const handleOpenDialog = () => setOpen(true);
  const handleCloseDialog = () => {
    setInputValue("");
    setOpen(false);
    setIsEditing(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      const arr = todos.map((todo, i) => {
        if (clickedID === i) {
          return { text: inputValue, completed: false };
        } else {
          return todo;
        }
      });
      setTodos(arr);
      handleCloseDialog(true);
    } else {
      setTodos([...todos, { text: inputValue, completed: false }]);
      setInputValue("");
      handleCloseDialog();
    }
  };

  const handleDelete = (index) => {
    const arr = todos.filter((todo, i) => i != index);
    setTodos(arr);
  };

  const handleEdit = (todo, i) => {
    setIsEditing(true);
    setOpen(true);
    setInputValue(todo.text);
    setClickedID(i);
  };

  const handleCheckbox = (index) => {
    const arr = [...todos];
    arr[index].completed = !arr[index].completed;
    setTodos(arr);
  };

  const filteredTodos = todos.filter((todo) =>
    todo.text.toLowerCase().startsWith(searchQuery.toLowerCase())
  );

  return (
    <Container maxWidth="sm">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" component="h1" sx={{ mb: 2 }}>
          TODO LIST
        </Typography>

        <Box sx={{display: "flex", gap:"8px"}}>
          <SearchBox
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          /><IconButton
            sx={{ backgroundColor: "#6C63FF", color: "white" }}
            onClick={handleOpenDialog}
          >
            <SpeedDialIcon />
          </IconButton>
        </Box>

        <Box>
          {filteredTodos.length > 0 ? (
            filteredTodos.map((todo, i) => (
              <Box
                key={i}
                display="flex"
                alignItems="center"
                justifyContent="space-between"
                sx={{
                  mb: 1,
                  borderBottom: "1px solid #ccc",
                  py: 1,
                }}
              >
                <Box display="flex" alignItems="center">
                  <Checkbox
                    checked={todo.completed}
                    onChange={() => handleCheckbox(i)}
                    sx={{
                      color: "#6C63FF",
                      "&.Mui-checked": {
                        color: "#6C63FF",
                      },
                    }}
                  />
                  <Typography
                    variant="body1"
                    sx={{
                      textDecoration: todo.completed ? "line-through" : "none",
                      color: todo.completed ? "grey" : "black",
                      fontWeight: todo.completed ? "normal" : "bold",
                    }}
                  >
                    {todo.text}
                  </Typography>
                </Box>
                <Box>
                  <IconButton onClick={() => handleEdit(todo, i)}>
                    <EditIcon fontSize="small" />
                  </IconButton>
                  <IconButton onClick={() => handleDelete(i)}>
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </Box>
              </Box>
            ))
          ) : (
            <Box textAlign="center" mt={4}>
              <img src={empty} alt="No Todos" style={{ opacity: 0.7 }} />
              <h1>Empty...</h1>
            </Box>
          )}
        </Box>

        <DialogComponent
          open={open}
          title={isEditing ? "EDIT TODO" : "ADD NEW TODO"}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onClose={handleCloseDialog}
          onSubmit={handleSubmit}
          submitText={isEditing ? "UPDATE" : "ADD"}
          cancelText="cancel"
        />
      
      </Box>
    </Container>
  );
}
