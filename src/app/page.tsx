"use client";
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Container,
  Grid,
  IconButton,
  InputBase,
  List,
  ListItem,
  ListItemText,
  Paper,
  Stack,
  Toolbar,
  Typography,
  Divider,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import HomeIcon from "@mui/icons-material/Home";
import SupervisorAccountIcon from "@mui/icons-material/SupervisorAccount";
import WorkIcon from "@mui/icons-material/Work";
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import RepeatIcon from '@mui/icons-material/Repeat';
import SendIcon from '@mui/icons-material/Send';
import { useState } from "react";
import ClickAwayListener from "@mui/material/ClickAwayListener";

export default function HomePage() {
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  return (
    <Box>
      <AppBar position="static" color="default" elevation={0}>
        <Toolbar>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2, mr: 2 }}>
            <Avatar alt="Logo" sx={{ width: 32, height: 32 }} />
            <Typography variant="h6" component="div">
              LinkedIn
            </Typography>
          </Box>

          <Box sx={{ flexGrow: 1, display: "flex", alignItems: "center" }}>
            {/* Desktop search (md+) */}
            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                alignItems: "center",
                bgcolor: "#eef3f8",
                px: 1,
                borderRadius: 1,
              }}
            >
              <SearchIcon />
              <InputBase placeholder="Search" sx={{ ml: 1 }} />
            </Box>

            {/* Mobile search icon */}
            <IconButton
              sx={{ display: { xs: "flex", md: "none" } }}
              onClick={() => setMobileSearchOpen(true)}
            >
              <SearchIcon />
            </IconButton>
          </Box>


          <Stack direction="row" spacing={1} alignItems="center">
            <IconButton aria-label="home">
              <HomeIcon />
            </IconButton>
            <IconButton aria-label="network">
              <SupervisorAccountIcon />
            </IconButton>
            <IconButton aria-label="jobs">
              <WorkIcon />
            </IconButton>
            <Avatar alt="You" sx={{ width: 32, height: 32, display: { xs: "none", md: "block" }, textAlign: "center" }} />
          </Stack>
        </Toolbar>
      </AppBar>

      {mobileSearchOpen && (
        <ClickAwayListener onClickAway={() => setMobileSearchOpen(false)}>
          <Box
            sx={{
              position: "fixed",
              top: 64, // AppBar height
              left: 0,
              right: 0,
              zIndex: 1200,
              bgcolor: "#fff",
              px: 2,
              py: 1,
              display: { xs: "block", md: "none" },
              boxShadow: 2,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                bgcolor: "#eef3f8",
                px: 1,
                borderRadius: 1,
              }}
            >
              <SearchIcon />
              <InputBase
                autoFocus
                fullWidth
                placeholder="Search"
                sx={{ ml: 1 }}
              />
            </Box>
          </Box>
        </ClickAwayListener>
      )}


      <Container maxWidth="lg" sx={{ mt: 3 }}>
        <Grid container spacing={2}>

          {/* LEFT COLUMN: profile / nav */}
          <Grid
            item
            xs={12}
            sm={6}
            md={6}
            lg={3}
             sx={{
              position: { sm: "sticky" },
              top: { sm: 80 }, // height of AppBar
            }}
          >
            <Stack spacing={2}>
              <Paper sx={{ p: 2 }}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar sx={{ width: 56, height: 56 }} />
                  <Box>
                    <Typography variant="h6">Himanshi Rawat</Typography>
                    <Typography variant="body2">Web Developer</Typography>
                  </Box>
                </Stack>
                <Divider sx={{ my: 2 }} />
                <List disablePadding>
                  <ListItem disablePadding>
                    <ListItemText primary="Profile" />
                  </ListItem>
                  <ListItem disablePadding>
                    <ListItemText primary="Analytics" />
                  </ListItem>
                </List>
              </Paper>

              <Paper sx={{ p: 2 }}>
                <Typography variant="body2">Saved items</Typography>
                <Typography variant="body2">Groups</Typography>
                <Typography variant="body2">Events</Typography>
              </Paper>
            </Stack>
          </Grid>

          {/* CENTER: main feed */}
          <Grid
            item
            xs={12}
            md={6}
            sm={6}
            sx={{
              height: { sm: "calc(100vh - 80px)" },
              overflowY: { sm: "auto" },
            }}
          >
            <Stack spacing={2}>
              {/* Composer */}
              <Paper sx={{ p: 2 }}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar />
                  <InputBase fullWidth placeholder="Start a post" />
                </Stack>
                <Divider sx={{ my: 2 }} />
                <Stack direction="row" spacing={1}>
                  <Button variant="text">Photo</Button>
                  <Button variant="text">Video</Button>
                  <Button variant="text">Write article</Button>
                </Stack>
              </Paper>

              {/* Posts */}
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((id) => (
                <Paper key={id} sx={{ p: 2 }}>
                  <Stack spacing={1}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Avatar />
                      <Box>
                        <Typography variant="subtitle1">Rashmi Singh</Typography>
                        <Typography variant="caption">1d • Edited</Typography>
                      </Box>
                    </Stack>
                    <Typography variant="body2">
                      This is a sample post content to illustrate the feed layout using Material UI default theme.
                    </Typography>
                    <Divider />
                    <Stack direction="row" spacing={1} alignItems="center">
                      {/* full buttons with icons on sm+ */}
                      <Box sx={{ display: { xs: 'none', lg: 'flex' }, gap: 1 }}>
                        <Button variant="text" startIcon={<ThumbUpIcon />}>Like</Button>
                        <Button variant="text" startIcon={<ChatBubbleOutlineIcon />}>Comment</Button>
                        <Button variant="text" startIcon={<RepeatIcon />}>Repost</Button>
                        <Button variant="text" startIcon={<SendIcon />}>Send</Button>
                      </Box>

                      {/* icon-only buttons on xs */}
                      <Box sx={{ display: { xs: 'flex', lg: 'none' }, gap: 5 }}>
                        <IconButton aria-label="like"><ThumbUpIcon /></IconButton>
                        <IconButton aria-label="comment"><ChatBubbleOutlineIcon /></IconButton>
                        <IconButton aria-label="repost"><RepeatIcon /></IconButton>
                        <IconButton aria-label="send"><SendIcon /></IconButton>
                      </Box>
                    </Stack>
                  </Stack>
                </Paper>
              ))}

              {/* RIGHT: news / suggestions */}
          <Grid
            item
            
            sx={{ display: { xs: "block", lg: "none" } }}
          >
            <Stack spacing={2}>
              <Paper sx={{ p: 2 }}>
                <Typography variant="h6">LinkedIn News</Typography>
                <List disablePadding>
                  <ListItem disablePadding>
                    <ListItemText primary="MEA to evacuate Indians from Iran" secondary="1d ago • 4,980 readers" />
                  </ListItem>
                  <ListItem disablePadding>
                    <ListItemText primary="Tiger Global's Flipkart exit taxable" secondary="1d ago • 1,943 readers" />
                  </ListItem>
                </List>
              </Paper>

              <Paper sx={{ p: 2 }}>
                <Typography variant="body2">Today’s puzzle games</Typography>
                <List disablePadding>
                  <ListItem disablePadding>
                    <ListItemText primary="Zip #306" />
                  </ListItem>
                  <ListItem disablePadding>
                    <ListItemText primary="Mini Sudoku #159" />
                  </ListItem>
                </List>
              </Paper>
            </Stack>
          </Grid>
            </Stack>
          </Grid>

          {/* RIGHT: news / suggestions */}
          <Grid
            item
            xs={12}
            md={3}
            sm={6}
            sx={{ display: { xs: "none", lg: "block" } }}
          >
            <Stack spacing={2}>
              <Paper sx={{ p: 2 }}>
                <Typography variant="h6">LinkedIn News</Typography>
                <List disablePadding>
                  <ListItem disablePadding>
                    <ListItemText primary="MEA to evacuate Indians from Iran" secondary="1d ago • 4,980 readers" />
                  </ListItem>
                  <ListItem disablePadding>
                    <ListItemText primary="Tiger Global's Flipkart exit taxable" secondary="1d ago • 1,943 readers" />
                  </ListItem>
                </List>
              </Paper>

              <Paper sx={{ p: 2 }}>
                <Typography variant="body2">Today’s puzzle games</Typography>
                <List disablePadding>
                  <ListItem disablePadding>
                    <ListItemText primary="Zip #306" />
                  </ListItem>
                  <ListItem disablePadding>
                    <ListItemText primary="Mini Sudoku #159" />
                  </ListItem>
                </List>
              </Paper>
            </Stack>
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
}
