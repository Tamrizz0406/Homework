import React from 'react';
import { Box, Container, Typography, Button, Link, Avatar } from '@mui/material';

import logo from '../assets/img/logo.png';
import nftCards from '../assets/img/NFT Cards.png';
import userProfile from '../assets/img/User Profile.png';

export default function UserList() {
  return (
    <Box 
      sx={{ 
        minHeight: '100vh', 
        backgroundColor: '#0A0516', 
        color: '#ffffff', 
        fontFamily: 'sans-serif',
        position: 'relative',
        overflowX: 'hidden'
      }}
    >
      

      <Container maxWidth="lg">
        <Box 
          component="header" 
          sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between', 
            py: 3, 
            position: 'relative', 
            zIndex: 10 
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, cursor: 'pointer' }}>
            <Box component="img" src={logo} alt="Logo" sx={{ height: 36, width: 'auto', objectFit: 'contain' }} />
            <Typography variant="h5" sx={{ fontWeight: 900, tracking: '0.1em', color: '#fff' }}>
              HIHAMI
            </Typography>
          </Box>

          <Box 
            component="nav" 
            sx={{ 
              display: { xs: 'none', md: 'flex' }, 
              alignItems: 'center', 
              gap: 4, 
              backgroundColor: 'rgba(19, 11, 36, 0.6)', 
              backdropFilter: 'blur(10px)', 
              border: '1px solid rgba(255, 255, 255, 0.05)', 
              borderRadius: '50px', 
              px: 5, 
              py: 1.5,
              boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
            }}
          >
            <Link href="#explore" underline="none" sx={{ color: '#fff', fontSize: '13px', fontWeight: 600, letterSpacing: '0.05em' }}>EXPLORE</Link>
            <Link href="#trending" underline="none" sx={{ color: '#8e8a9f', fontSize: '13px', fontWeight: 600, letterSpacing: '0.05em', '&:hover': { color: '#fff' } }}>TRENDING NFTs</Link>
            <Link href="#auctioned" underline="none" sx={{ color: '#8e8a9f', fontSize: '13px', fontWeight: 600, letterSpacing: '0.05em', '&:hover': { color: '#fff' } }}>AUCTIONED NFTs</Link>
            <Link href="#influencers" underline="none" sx={{ color: '#8e8a9f', fontSize: '13px', fontWeight: 600, letterSpacing: '0.05em', '&:hover': { color: '#fff' } }}>INFLUENCERS</Link>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Button 
              variant="contained" 
              sx={{ 
                background: 'linear-gradient(90deg, #A124B9 0%, #8619A1 100%)', 
                textTransform: 'none', 
                fontWeight: 600, 
                fontSize: '14px', 
                px: 3, 
                py: 1.2, 
                borderRadius: '2px',
                boxShadow: '0 0 20px rgba(161, 36, 185, 0.3)',
                position: 'relative',
                '&:hover': {
                  background: 'linear-gradient(90deg, #b930d4 0%, #9920b6 100%)',
                },
                '&::before, &::after': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  width: '2px',
                  height: '100%',
                  backgroundColor: '#d846fa',
                },
                '&::before': { left: 0 },
                '&::after': { right: 0 }
              }}
            >
              Connect Wallet
            </Button>
            
            <Avatar 
              src={userProfile} 
              alt="User" 
              sx={{ 
                width: 40, 
                height: 40, 
                border: '1px solid rgba(161, 36, 185, 0.5)', 
                cursor: 'pointer',
                '&:hover': { borderColor: '#b930d4' }
              }} 
            />
          </Box>
        </Box>
      </Container>

      <Container maxWidth="lg" sx={{ pt: { xs: 6, md: 10 }, pb: 10, position: 'relative', zIndex: 10 }}>
        <Box 
          sx={{ 
            display: 'grid', 
            gridTemplateColumns: { xs: '1fr', lg: '7fr 5fr' }, 
            gap: 6, 
            alignItems: 'center' 
          }}
        >
          <Box sx={{ textAlign: { xs: 'center', lg: 'left' } }}>
            <Typography 
              variant="h2" 
              component="h1" 
              sx={{ 
                fontWeight: 900, 
                lineHeight: 1.15, 
                letterSpacing: '0.02em',
                textTransform: 'uppercase',
                fontSize: { xs: '38px', sm: '50px', md: '56px' },
                mb: 3
              }}
            >
              Explore, Create <br />
              and Sell your NFT’s <br />
              on Shihami
            </Typography>

            <Typography 
              variant="body1" 
              sx={{ 
                color: '#9a95b0', 
                fontWeight: 300, 
                fontSize: '16px', 
                letterSpacing: '0.05em', 
                mb: 5,
                maxWidth: '500px',
                mx: { xs: 'auto', lg: 0 }
              }}
            >
              Shihami Is The World’s First And Largest NFT/Avatar Marketplace
            </Typography>

            <Box sx={{ display: 'flex', gap: 3, justifyContent: { xs: 'center', lg: 'flex-start' }, flexWrap: 'wrap' }}>
              <Button 
                variant="contained" 
                sx={{ 
                  backgroundColor: '#9327A3', 
                  color: '#fff', 
                  borderRadius: '0px', 
                  px: 4, 
                  py: 1.8, 
                  fontSize: '13px', 
                  fontWeight: 600, 
                  letterSpacing: '0.1em',
                  boxShadow: '0 4px 20px rgba(147, 39, 163, 0.4)',
                  position: 'relative',
                  '&:hover': { backgroundColor: '#aa34bc' },
                  '&::before, &::after': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    width: '3px',
                    height: '100%',
                    backgroundColor: '#e259f5',
                  },
                  '&::before': { left: 0 },
                  '&::after': { right: 0 }
                }}
              >
                Explore More
              </Button>

              <Button 
                variant="outlined" 
                sx={{ 
                  borderColor: '#3b1d5a', 
                  color: '#fff', 
                  borderRadius: '0px', 
                  px: 5, 
                  py: 1.8, 
                  fontSize: '13px', 
                  fontWeight: 600, 
                  letterSpacing: '0.1em',
                  position: 'relative',
                  '&:hover': { borderColor: '#5c2f8a', backgroundColor: 'rgba(255,255,255,0.02)' },
                  '&::before, &::after': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    width: '2px',
                    height: '100%',
                    backgroundColor: 'rgba(147, 39, 163, 0.4)',
                  },
                  '&::before': { left: 0 },
                  '&::after': { right: 0 }
                }}
              >
                Create
              </Button>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <Box 
              component="img" 
              src={nftCards} 
              alt="NFT Cards Showcase" 
              sx={{ 
                width: '100%', 
                maxWidth: { xs: '420px', lg: 'none' }, 
                height: 'auto', 
                objectFit: 'contain',
                filter: 'drop-shadow(0px 20px 40px rgba(0,0,0,0.7))',
                transition: 'transform 0.3s ease',
                '&:hover': { transform: 'scale(1.02)' }
              }} 
            />
          </Box>
        </Box>
      </Container>

    </Box>
  );
}