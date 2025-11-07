import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Box,
  IconButton,
  Checkbox,
} from "@mui/material";
import SpeedDialIcon from "@mui/material/SpeedDialIcon";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import empty from "../../public/emptyimg.svg";
import DialogComponent from "../components/DialogComponent";
import SearchBox from "../components/SearchBox";
import { db, auth } from "../config";
import { onAuthStateChanged } from "firebase/auth";
import {
  collection,
  addDoc,
  doc,
  deleteDoc,
  updateDoc,
  onSnapshot,
  query,
  where,
  orderBy,
} from "firebase/firestore";

export default function Todos() {
  const [user, setUser] = useState(null);
  const [open, setOpen] = useState(false);
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [clickedID, setClickedID] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!user) {
      setLoading(true);
      setTodos([]);
      return;
    }
    setLoading(true);
    const q = query(
      collection(db, "todos"),
      where("uid", "==", user.uid),
      orderBy("createdAt", "desc")
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setTodos(
        snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
      );
      setLoading(false);
    });
    return unsubscribe;
  }, [user]);

  const handleOpenDialog = () => setOpen(true);
  const handleCloseDialog = () => {
    setInputValue("");
    setOpen(false);
    setIsEditing(false);
    setClickedID(null);
  };

  // Add or update
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    if (isEditing && clickedID) {
      await updateDoc(doc(db, "todos", clickedID), {
        text: inputValue,
        completed: false,
      });
      handleCloseDialog();
    } else {
      await addDoc(collection(db, "todos"), {
        text: inputValue,
        completed: false,
        uid: auth.currentUser.uid,
        createdAt: new Date(),
      });
      setInputValue("");
      handleCloseDialog();
    }
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "todos", id));
  };

  const handleEdit = (todo) => {
    setIsEditing(true);
    setOpen(true);
    setInputValue(todo.text);
    setClickedID(todo.id);
  };

  // Toggle completed in Firestore
  const handleCheckbox = async (todo) => {
    await updateDoc(doc(db, "todos", todo.id), {
      completed: !todo.completed,
    });
  };

  const filteredTodos = todos.filter((todo) =>
    todo.text.toLowerCase().startsWith(searchQuery.toLowerCase())
  );

  return (
    <Container maxWidth="sm">
      <Box sx={{ my: 4 }}>
        <Typography
          variant="h4"
          component="h1"
          sx={{
            mb: 2,
            textAlign: "center",
            color: "black",
            fontFamily: "Kanit",
            fontSize: "26px",
            fontStyle: "normal",
            fontWeight: 500,
            lineHeight: "normal",
          }}
        >
          TODO LIST
        </Typography>
        <Box sx={{ display: "flex", gap: "8px" }}>
          <SearchBox
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <IconButton
            onClick={handleOpenDialog}
            sx={{
              backgroundColor: "#6C63FF",
              color: "white",
              ":hover": {
                backgroundColor: "#6C63FF",
              },
            }}
          >
            <SpeedDialIcon />
          </IconButton>
        </Box>
        <Box>
          {loading ? (
            <Typography align="center" sx={{ mt: 4 }}>
              Loading...
            </Typography>
          ) : filteredTodos.length > 0 ? (
            filteredTodos.map((todo) => (
              <Box
                key={todo.id}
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
                    onChange={() => handleCheckbox(todo)}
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
                  <IconButton onClick={() => handleEdit(todo)}>
                    <EditIcon fontSize="small" />
                  </IconButton>
                  <IconButton onClick={() => handleDelete(todo.id)}>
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
          placeholder="Input your todo..."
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
