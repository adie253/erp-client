import React, { useState } from 'react';
import Navbar from './Navbar';
import {
  Container,
  Paper,
  Box,
  Typography,
  TextField,
  Button,
  MenuItem,
  FormControlLabel,
  Checkbox,
  Table,
  TableBody,
  TableRow,
  TableCell,
} from '@mui/material';

const genders = ['Male', 'Female', 'Other'];
const religions = ['Hindu', 'Muslim', 'Christian', 'Sikh', 'Other'];
const nationalities = ['Indian', 'Other'];

const Admission = () => {
  const [form, setForm] = useState({
    schoolName: '',
    studentId: '',
    apaarId: '',
    uDiseId: '',
    generalRegisterNo: '',
    aadharCardNo: '',
    entryClass: '',
    dob: '',
    dateOfAdmission: '',
    gender: '',
    firstName: '',
    fathersName: '',
    sirName: '',
    mothersName: '',
    dobWords: '',
    placeOfBirth: '',
    religion: '',
    nationality: '',
    mothertung: '',
    bplStatus: false,
    parentFullName: '',
    address: '',
    mobileNumber: '',
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Submit logic here
    console.log(form);
  };

  return (
    <>
      <Navbar />
      <Container maxWidth="md">
        <Box mt={6}>
          <Paper elevation={4} sx={{ p: 4, borderRadius: 4 }}>
            <Typography variant="h5" fontWeight="bold" align="center" gutterBottom>
              Admission Form
            </Typography>
            <form onSubmit={handleSubmit}>
              <Table>
                <TableBody>
                  <TableRow>
                    <TableCell>School Name</TableCell>
                    <TableCell>
                      <TextField
                        name="schoolName"
                        value={form.schoolName}
                        onChange={handleChange}
                        fullWidth
                        required
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Student ID</TableCell>
                    <TableCell>
                      <TextField
                        name="studentId"
                        value={form.studentId}
                        onChange={handleChange}
                        fullWidth
                        required
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>APAAR ID</TableCell>
                    <TableCell>
                      <TextField
                        name="apaarId"
                        value={form.apaarId}
                        onChange={handleChange}
                        fullWidth
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>U-DISE ID</TableCell>
                    <TableCell>
                      <TextField
                        name="uDiseId"
                        value={form.uDiseId}
                        onChange={handleChange}
                        fullWidth
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>General Register No.</TableCell>
                    <TableCell>
                      <TextField
                        name="generalRegisterNo"
                        value={form.generalRegisterNo}
                        onChange={handleChange}
                        fullWidth
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Aadhar Card Number</TableCell>
                    <TableCell>
                      <TextField
                        name="aadharCardNo"
                        value={form.aadharCardNo}
                        onChange={handleChange}
                        fullWidth
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Entry Class</TableCell>
                    <TableCell>
                      <TextField
                        name="entryClass"
                        value={form.entryClass}
                        onChange={handleChange}
                        fullWidth
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Date of Birth</TableCell>
                    <TableCell>
                      <TextField
                        name="dob"
                        type="date"
                        value={form.dob}
                        onChange={handleChange}
                        fullWidth
                        InputLabelProps={{ shrink: true }}
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Date of Admission</TableCell>
                    <TableCell>
                      <TextField
                        name="dateOfAdmission"
                        type="date"
                        value={form.dateOfAdmission}
                        onChange={handleChange}
                        fullWidth
                        InputLabelProps={{ shrink: true }}
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Gender</TableCell>
                    <TableCell>
                      <TextField
                        select
                        name="gender"
                        value={form.gender}
                        onChange={handleChange}
                        fullWidth
                      >
                        {genders.map((g) => (
                          <MenuItem key={g} value={g}>{g}</MenuItem>
                        ))}
                      </TextField>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>First Name</TableCell>
                    <TableCell>
                      <TextField
                        name="firstName"
                        value={form.firstName}
                        onChange={handleChange}
                        fullWidth
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Father's Name</TableCell>
                    <TableCell>
                      <TextField
                        name="fathersName"
                        value={form.fathersName}
                        onChange={handleChange}
                        fullWidth
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Sirname</TableCell>
                    <TableCell>
                      <TextField
                        name="sirName"
                        value={form.sirName}
                        onChange={handleChange}
                        fullWidth
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Mother's Name</TableCell>
                    <TableCell>
                      <TextField
                        name="mothersName"
                        value={form.mothersName}
                        onChange={handleChange}
                        fullWidth
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Date of Birth (in words)</TableCell>
                    <TableCell>
                      <TextField
                        name="dobWords"
                        value={form.dobWords}
                        onChange={handleChange}
                        fullWidth
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Place of Birth</TableCell>
                    <TableCell>
                      <TextField
                        name="placeOfBirth"
                        value={form.placeOfBirth}
                        onChange={handleChange}
                        fullWidth
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Religion</TableCell>
                    <TableCell>
                      <TextField
                        select
                        name="religion"
                        value={form.religion}
                        onChange={handleChange}
                        fullWidth
                      >
                        {religions.map((r) => (
                          <MenuItem key={r} value={r}>{r}</MenuItem>
                        ))}
                      </TextField>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Nationality</TableCell>
                    <TableCell>
                      <TextField
                        select
                        name="nationality"
                        value={form.nationality}
                        onChange={handleChange}
                        fullWidth
                      >
                        {nationalities.map((n) => (
                          <MenuItem key={n} value={n}>{n}</MenuItem>
                        ))}
                      </TextField>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Mother Tongue</TableCell>
                    <TableCell>
                      <TextField
                        name="mothertung"
                        value={form.mothertung}
                        onChange={handleChange}
                        fullWidth
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>BPL Status</TableCell>
                    <TableCell>
                      <FormControlLabel
                        control={
                          <Checkbox
                            checked={form.bplStatus}
                            onChange={handleChange}
                            name="bplStatus"
                          />
                        }
                        label="Yes"
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Parent Full Name</TableCell>
                    <TableCell>
                      <TextField
                        name="parentFullName"
                        value={form.parentFullName}
                        onChange={handleChange}
                        fullWidth
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Address</TableCell>
                    <TableCell>
                      <TextField
                        name="address"
                        value={form.address}
                        onChange={handleChange}
                        fullWidth
                        multiline
                        rows={2}
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Mobile Number</TableCell>
                    <TableCell>
                      <TextField
                        name="mobileNumber"
                        value={form.mobileNumber}
                        onChange={handleChange}
                        fullWidth
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell colSpan={2} align="center">
                      <Box mt={2}>
                        <Button type="submit" variant="contained" color="primary">
                          Submit Admission
                        </Button>
                      </Box>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </form>
          </Paper>
        </Box>
      </Container>
    </>
  );
};

export default Admission;