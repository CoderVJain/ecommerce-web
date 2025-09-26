"use client"

import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { getUser } from "../../../State/Auth/authSlice"

// MUI imports
import {
  Card,
  CardContent,
  CardHeader,
  Typography,
  Grid,
  Button,
  Divider,
  List,
  ListItem,
  ListItemText,
  Box
} from "@mui/material"

export default function Profile() {
  const { jwt, user } = useSelector((store) => store.auth)
  const dispatch = useDispatch()

  useEffect(() => {
    if (jwt) {
      dispatch(getUser(jwt))
    }
  }, [jwt, dispatch])

  if (!user) {
    return (
      <Typography align="center" sx={{ py: 5 }}>
        Loading profile...
      </Typography>
    )
  }

  return (
    <Box sx={{ p: 4 }}>
      <Grid container spacing={3}>
        {/* Profile Info */}
        <Grid item xs={12} md={6}>
          <Card elevation={3} sx={{ borderRadius: 3 }}>
            <CardHeader
              title={
                <Typography variant="h6" fontWeight="bold">
                  Profile Information
                </Typography>
              }
            />
            <Divider />
            <CardContent>
              <Typography><strong>Name:</strong> {user.firstName} {user.lastName}</Typography>
              <Typography><strong>Email:</strong> {user.email}</Typography>
              <Typography><strong>Mobile:</strong> {user.mobile}</Typography>
              <Typography><strong>Role:</strong> {user.role}</Typography>
              <Typography>
                <strong>Joined:</strong> {new Date(user.createdAt).toLocaleDateString()}
              </Typography>
              <Box mt={2}>
                <Button variant="contained" color="primary">Edit Profile</Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Addresses */}
        <Grid item xs={12} md={6}>
          <Card elevation={3} sx={{ borderRadius: 3 }}>
            <CardHeader
              title={
                <Typography variant="h6" fontWeight="bold">
                  Saved Addresses
                </Typography>
              }
            />
            <Divider />
            <CardContent>
              {user.address && user.address.length > 0 ? (
                <List>
                  {user.address.map((addr, idx) => (
                    <ListItem key={idx} sx={{ borderBottom: "1px solid #eee" }}>
                      <ListItemText
                        primary={`${addr.city}`}
                        secondary={`${addr.state} - ${addr.zipCode}, India`}
                      />
                    </ListItem>
                  ))}
                </List>
              ) : (
                <Typography color="text.secondary">No addresses added yet.</Typography>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Payment Info */}
        <Grid item xs={12}>
          <Card elevation={3} sx={{ borderRadius: 3 }}>
            <CardHeader
              title={
                <Typography variant="h6" fontWeight="bold">
                  Payment Information
                </Typography>
              }
            />
            <Divider />
            <CardContent>
              {user.paymentInformation && user.paymentInformation.length > 0 ? (
                <List>
                  {user.paymentInformation.map((pay, idx) => (
                    <ListItem key={idx} sx={{ borderBottom: "1px solid #eee" }}>
                      <ListItemText
                        primary={`Card Holder: ${pay.cardHolder}`}
                        secondary={
                          <>
                            <Typography component="span">
                              <strong>Card Number:</strong> **** **** **** {pay.cardNumber.slice(-4)}
                            </Typography>
                            <br />
                            <Typography component="span">
                              <strong>Expiry:</strong> {pay.expiryMonth}/{pay.expiryYear}
                            </Typography>
                          </>
                        }
                      />
                    </ListItem>
                  ))}
                </List>
              ) : (
                <Typography color="text.secondary">No payment methods saved.</Typography>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}
