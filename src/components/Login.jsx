import React, { useState } from 'react'
import Navbar from './Navbar'
import { Container, Box, TextField, Button, Typography, Paper } from '@mui/material'

const Login = () => {
  const [form, setForm] = useState({ username: '', password: '' })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle login logic here
    console.log(form)
  }

  return (
    <>
      <Navbar />
      <Container maxWidth="sm">
        <Box mt={8}>
          <Paper elevation={5} sx={{ p: 4, borderRadius:4 }} >
            <Typography sx={{ p:2, fontWeight:'bold' }} variant="h4"  align="center" gutterBottom>
              Login
            </Typography>
            <form onSubmit={handleSubmit}>
              <TextField
                label="Username"
                name="username"
                value={form.username}
                onChange={handleChange}
                fullWidth
                margin="normal"
                required
              />
              <TextField
                label="Password"
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                fullWidth
                margin="normal"
                required
              />
              <Button
                type="submit"
                variant="contained"
                color="primary"
                fullWidth
                sx={{ mt: 2 }}
              >
                Login
              </Button>
            </form>
              <Typography aligh='center' sx={{mt:4, fontSize:16, opacity:'70%'}}>If you don't have an account, please contact the admin!</Typography>
          </Paper>
        </Box>
      </Container>
    </>
  )
}

export default Login